"use client";

import { useEffect, useRef } from "react";
import { Reveal } from "@/components/sections/Reveal";
import { WorkflowArtwork } from "./WorkflowArtwork";

type WorkflowObject = {
  element: SVGGElement;
  startX: number;
  startY: number;
  x: number;
  y: number;
  scale: number;
  kind: "node" | "frame";
  width: number;
  height: number;
};

type Port = { node: WorkflowObject; x: number; y: number };
type Drag = { id: number; x: number; y: number; startX: number; startY: number; item?: WorkflowObject; scale?: number };

const viewWidth = 1250;
const viewHeight = 630;
const arrows: Record<string, [number, number]> = {
  ArrowLeft: [-10, 0], ArrowRight: [10, 0], ArrowUp: [0, -10], ArrowDown: [0, 10],
};

function numbers(value: string | null) {
  return value?.match(/-?[\d.]+/g)?.map(Number) ?? [];
}

export function Workflow() {
  const shellRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const shell = shellRef.current;
    const viewport = shell?.querySelector<HTMLDivElement>(".workflow-scroll");
    const graph = viewport?.querySelector<SVGSVGElement>(".workflow-svg");
    const minus = shell?.querySelector<HTMLButtonElement>("#nodeMinus");
    const plus = shell?.querySelector<HTMLButtonElement>("#nodePlus");
    const sizeLabel = shell?.querySelector<HTMLOutputElement>("#nodeSize");
    const reset = shell?.querySelector<HTMLButtonElement>("#wfReset");
    if (!viewport || !graph || !minus || !plus || !sizeLabel || !reset) return;

    const listeners = new AbortController();
    const options = { signal: listeners.signal };
    const nodes: WorkflowObject[] = [];
    const frames: WorkflowObject[] = [];
    const ports: Port[] = [];
    const handles: SVGRectElement[] = [];

    for (const element of graph.querySelectorAll<SVGGElement>(":scope > g")) {
      const rect = element.querySelector<SVGRectElement>(":scope > .wf-node, :scope > .wf-group");
      if (!rect) continue;
      const [x = 0, y = 0] = numbers(element.getAttribute("transform"));
      const width = Number(rect.getAttribute("width"));
      const height = Number(rect.getAttribute("height"));
      const kind = rect.classList.contains("wf-node") ? "node" : "frame";
      const item: WorkflowObject = { element, startX: x, startY: y, x, y, scale: 1, kind, width, height };
      const label = element.querySelector(".wf-title, .wf-group-title")?.textContent;
      element.setAttribute("tabindex", "0");
      element.setAttribute("role", "group");
      element.setAttribute("aria-label", `${label}. Drag or use arrow keys to move.`);
      if (kind === "frame") {
        frames.push(item);
        continue;
      }
      nodes.push(item);
      element.classList.add("wf-movable");
      for (const circle of element.querySelectorAll(":scope > circle")) {
        ports.push({ node: item, x: Number(circle.getAttribute("cx")), y: Number(circle.getAttribute("cy")) });
      }

      const handle = document.createElementNS("http://www.w3.org/2000/svg", "rect");
      handle.setAttribute("x", String(width - 19));
      handle.setAttribute("y", String(height - 19));
      handle.setAttribute("width", "18");
      handle.setAttribute("height", "18");
      handle.setAttribute("rx", "3");
      handle.setAttribute("class", "node-resize-handle");
      handle.setAttribute("aria-label", "Drag to resize this node");
      element.append(handle);
      handles.push(handle);
    }

    const objects = [...nodes, ...frames];
    const wires = Array.from(graph.querySelectorAll<SVGPathElement>(".wf-wire")).flatMap((wire) => {
      const points = numbers(wire.getAttribute("d"));
      const start = nearestPort(points[0], points[1]);
      const end = nearestPort(points.at(-2)!, points.at(-1)!);
      return start && end ? [{ wire, pulse: wire.nextElementSibling, start, end }] : [];
    });
    let selected: WorkflowObject | undefined;
    let drag: Drag | undefined;
    let panX = 0;
    let panY = 0;
    let fitScale = 1;

    function nearestPort(x: number, y: number) {
      let nearest: Port | undefined;
      let bestDistance = Infinity;
      for (const port of ports) {
        const distance = Math.hypot(port.node.startX + port.x - x, port.node.startY + port.y - y);
        if (distance < bestDistance) {
          nearest = port;
          bestDistance = distance;
        }
      }
      return nearest;
    }

    function updateWires() {
      for (const { wire, pulse, start, end } of wires) {
        const ax = start.node.x + start.x * start.node.scale;
        const ay = start.node.y + start.y * start.node.scale;
        const bx = end.node.x + end.x * end.node.scale;
        const by = end.node.y + end.y * end.node.scale;
        const bend = Math.max(35, Math.abs(bx - ax) * .55);
        const path = `M${ax} ${ay} C${ax + bend} ${ay},${bx - bend} ${by},${bx} ${by}`;
        wire.setAttribute("d", path);
        pulse?.setAttribute("d", path);
      }
    }

    function applyView() {
      if (graph) graph.style.transform = `translate(${panX}px, ${panY}px) scale(${fitScale})`;
    }

    function fitView() {
      if (!viewport) return;
      const { clientWidth: width, clientHeight: height } = viewport;
      if (!width || !height) return;
      fitScale = Math.min(width / viewWidth, height / viewHeight);
      panX = (width - viewWidth * fitScale) / 2;
      panY = (height - viewHeight * fitScale) / 2;
      applyView();
    }

    function move(item: WorkflowObject, x: number, y: number) {
      item.x = x;
      item.y = y;
      item.element.setAttribute("transform", `translate(${x} ${y}) scale(${item.scale})`);
    }

    function syncSizeControls() {
      if (!minus || !plus || !sizeLabel) return;
      const scale = selected?.kind === "node" ? selected.scale : undefined;
      minus.disabled = scale === undefined || scale <= .5;
      plus.disabled = scale === undefined || scale >= 1.8;
      sizeLabel.value = scale === undefined ? "—" : `${Math.round(scale * 100)}%`;
    }

    function select(item?: WorkflowObject) {
      selected?.element.classList.remove("selected");
      selected = item;
      item?.element.classList.add("selected");
      syncSizeControls();
    }

    function resize(item: WorkflowObject | undefined, scale: number) {
      if (!item || item.kind !== "node") return;
      item.scale = Math.max(.5, Math.min(1.8, scale));
      move(item, item.x, item.y);
      updateWires();
      syncSizeControls();
    }

    function hit(target: EventTarget | null) {
      return target instanceof Node ? objects.find(({ element }) => element.contains(target)) : undefined;
    }

    viewport.addEventListener("pointerdown", (event) => {
      if (event.button !== 0 || drag) return;
      const item = hit(event.target);
      select(item);
      (item?.element ?? viewport).focus({ preventScroll: true });
      const isHandle = event.target instanceof Element && event.target.classList.contains("node-resize-handle");
      drag = {
        id: event.pointerId, x: event.clientX, y: event.clientY,
        startX: item?.x ?? panX, startY: item?.y ?? panY, item,
        scale: isHandle ? item?.scale : undefined,
      };
      viewport.setPointerCapture(event.pointerId);
      viewport.classList.add("dragging");
      event.preventDefault();
    }, options);
    viewport.addEventListener("pointermove", (event) => {
      if (!drag || drag.id !== event.pointerId) return;
      const dx = event.clientX - drag.x;
      const dy = event.clientY - drag.y;
      if (drag.item) {
        const { item, scale } = drag;
        if (scale !== undefined) {
          const gain = (dx * item.width + dy * item.height) / (item.width ** 2 + item.height ** 2);
          resize(item, scale + gain / fitScale);
        } else {
          move(item, drag.startX + dx / fitScale, drag.startY + dy / fitScale);
          updateWires();
        }
      } else {
        panX = drag.startX + dx;
        panY = drag.startY + dy;
        applyView();
      }
    }, options);
    function endDrag(event: PointerEvent) {
      if (drag?.id !== event.pointerId) return;
      drag = undefined;
      viewport?.classList.remove("dragging");
    }
    for (const event of ["pointerup", "pointercancel", "lostpointercapture"] as const) {
      viewport.addEventListener(event, endDrag, options);
    }
    viewport.addEventListener("wheel", (event) => {
      if (!event.altKey) return;
      const item = hit(event.target);
      if (item?.kind !== "node") return;
      event.preventDefault();
      event.stopPropagation();
      select(item);
      resize(item, item.scale * Math.exp(-event.deltaY * .002));
    }, { ...options, passive: false });
    viewport.addEventListener("keydown", (event) => {
      const direction = arrows[event.key];
      if (!direction || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      const [dx, dy] = direction;
      const item = hit(event.target);
      event.preventDefault();
      if (item) {
        select(item);
        move(item, item.x + dx, item.y + dy);
        updateWires();
      } else {
        panX += dx;
        panY += dy;
        applyView();
      }
    }, options);
    graph.addEventListener("focusin", (event) => select(hit(event.target)), options);
    minus.addEventListener("click", () => resize(selected, (selected?.scale ?? 1) - .1), options);
    plus.addEventListener("click", () => resize(selected, (selected?.scale ?? 1) + .1), options);
    reset.addEventListener("click", () => {
      for (const item of objects) {
        item.scale = 1;
        move(item, item.startX, item.startY);
      }
      updateWires();
      select();
      fitView();
    }, options);

    const observer = new ResizeObserver(fitView);
    observer.observe(viewport);
    fitView();

    return () => {
      listeners.abort();
      observer.disconnect();
      for (const handle of handles) handle.remove();
      for (const { element } of objects) element.classList.remove("selected");
    };
  }, []);

  return (
    <section data-scroll-section className="border-b border-stroke py-12 sm:py-16" aria-labelledby="ai-workflow-title">
      <div className="site-container">
        <Reveal className="mb-8 sm:mb-10">
          <p className="eyebrow mb-5">Process architecture</p>
          <h2 id="ai-workflow-title" className="section-title">From idea to <span className="text-accent">intelligence.</span></h2>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-secondary sm:text-base">
            A node-based image generation workflow, from model loading and prompt conditioning to sampling, decoding and final output.
          </p>
        </Reveal>
        <div ref={shellRef} className="workflow-shell rounded-card">
          <div className="workflow-toolbar">
            <b>● &nbsp; NODE WORKFLOW / Z-IMAGE TURBO</b>
            <span>Reference-based demonstration &nbsp; · &nbsp; 1024 × 1024</span>
          </div>
          <div className="wf-controls">
            <span>Drag nodes or group headers · Drag the gold corner or use Alt + scroll to resize</span>
            <div>
              <span className="node-size-controls">
                Node size <button id="nodeMinus" type="button" disabled aria-label="Shrink selected node">−</button>
                <output id="nodeSize">—</output>
                <button id="nodePlus" type="button" disabled aria-label="Enlarge selected node">+</button>
              </span>
              <button id="wfReset" type="button">Reset nodes</button>
            </div>
          </div>
          <div className="workflow-scroll" role="region" tabIndex={0} aria-label="Workflow canvas. Drag the background or use arrow keys to pan.">
            <WorkflowArtwork />
          </div>
          <div className="workflow-bottom">
            <span>SIMULATED EXECUTION</span>
            <svg width="130" height="6" viewBox="0 0 130 6" aria-hidden="true">
              <rect width="130" height="6" rx="3" fill="#393630" />
              <rect className="wf-progress" width="130" height="6" rx="3" fill="#eac34b" />
            </svg>
            <span>MODEL → CONDITIONING → SAMPLE → DECODE → SAVE</span>
          </div>
        </div>
        <p className="mt-3 text-xs leading-6 text-secondary">The connections and execution are a simulation. The output preview comes from the workflow reference.</p>
      </div>
    </section>
  );
}
