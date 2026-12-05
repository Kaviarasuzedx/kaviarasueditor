import type { CSSProperties } from "react";

export function WorkflowArtwork() {
  return (
    <svg
      className="workflow-svg"
      viewBox="0 0 1250 630"
      role="group"
      aria-label="Illustrative ComfyUI image generation workflow based on supplied reference"
    >
      <defs>
        <pattern id="wfGrid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M24 0H0V24" fill="none" stroke="#343434" opacity=".45" />
        </pattern>
      </defs>
      <rect width="1250" height="630" fill="#191919" />
      <rect width="1250" height="630" fill="url(#wfGrid)" />
      <g className="wf-frame" data-x="18" data-y="20" data-w="222" data-h="420" tabIndex={0}>
        <rect className="wf-group" x="18" y="20" width="222" height="420" />
        <rect x="18" y="20" width="222" height="27" fill="#38596c" opacity=".65" />
        <text className="wf-group-title" x="26" y="39">{"Step 1 — Load models"}</text>
      </g>
      <g className="wf-frame" data-x="18" data-y="451" data-w="222" data-h="161" tabIndex={0}>
        <rect className="wf-group" x="18" y="451" width="222" height="161" />
        <rect x="18" y="451" width="222" height="27" fill="#38596c" opacity=".65" />
        <text className="wf-group-title" x="26" y="470">{"Step 2 — Image size"}</text>
      </g>
      <g className="wf-frame" data-x="251" data-y="20" data-w="288" data-h="420" tabIndex={0}>
        <rect className="wf-group" x="251" y="20" width="288" height="420" />
        <rect x="251" y="20" width="288" height="27" fill="#38596c" opacity=".65" />
        <text className="wf-group-title" x="259" y="39">{"Step 3 — Prompt"}</text>
      </g>
      <path className="wf-wire" d="M224 101 C407.70000000000005 101,374.29999999999995 96,558 96" stroke="#b4a0dc" />
      <path
        className="wf-pulse"
        d="M224 101 C407.70000000000005 101,374.29999999999995 96,558 96"
        stroke="#b4a0dc"
        style={{ animationDelay: "0s" }}
      />
      <path className="wf-wire" d="M224 228 C259 228,231 99,266 99" stroke="#e9cd4c" />
      <path className="wf-pulse" d="M224 228 C259 228,231 99,266 99" stroke="#e9cd4c" style={{ animationDelay: "0s" }} />
      <path className="wf-wire" d="M224 356 C535.3 356,478.7 117,790 117" stroke="#ee7779" />
      <path
        className="wf-pulse"
        d="M224 356 C535.3 356,478.7 117,790 117"
        stroke="#ee7779"
        style={{ animationDelay: "0.4s" }}
      />
      <path className="wf-wire" d="M524 99 C559 99,523 251,558 251" stroke="#eda645" />
      <path className="wf-pulse" d="M524 99 C559 99,523 251,558 251" stroke="#eda645" style={{ animationDelay: "1s" }} />
      <path className="wf-wire" d="M524 99 C597.7 99,316.3 378,390 378" stroke="#eda645" />
      <path className="wf-pulse" d="M524 99 C597.7 99,316.3 378,390 378" stroke="#eda645" style={{ animationDelay: "1.2s" }} />
      <path className="wf-wire" d="M524 401 C559 401,523 275,558 275" stroke="#eda645" />
      <path className="wf-pulse" d="M524 401 C559 401,523 275,558 275" stroke="#eda645" style={{ animationDelay: "1.4s" }} />
      <path className="wf-wire" d="M224 511 C407.70000000000005 511,374.29999999999995 299,558 299" stroke="#e299dc" />
      <path
        className="wf-pulse"
        d="M224 511 C407.70000000000005 511,374.29999999999995 299,558 299"
        stroke="#e299dc"
        style={{ animationDelay: "0.5s" }}
      />
      <path className="wf-wire" d="M767 96 C881.95 96,443.05 227,558 227" stroke="#b4a0dc" />
      <path
        className="wf-pulse"
        d="M767 96 C881.95 96,443.05 227,558 227"
        stroke="#b4a0dc"
        style={{ animationDelay: "1.5s" }}
      />
      <path className="wf-wire" d="M767 227 C802 227,755 93,790 93" stroke="#e299dc" />
      <path className="wf-pulse" d="M767 227 C802 227,755 93,790 93" stroke="#e299dc" style={{ animationDelay: "2.5s" }} />
      <path className="wf-wire" d="M954 93 C1044.2 93,699.8 210,790 210" stroke="#6bbde8" />
      <path
        className="wf-pulse"
        d="M954 93 C1044.2 93,699.8 210,790 210"
        stroke="#6bbde8"
        style={{ animationDelay: "3.5s" }}
      />
      <g transform="translate(30 62)">
        <rect
          className="wf-node wf-node-active"
          style={{ "--delay": "0s" } as CSSProperties}
          width="194"
          height="117"
          rx="9"
        />
        <path d="M0 29V9Q0 0 9 0H185Q194 0 194 9V29Z" fill="#191a1b" />
        <text x="11" y="19" fill="#8c8d90" fontSize="13">{"⌄"}</text>
        <text className="wf-title" x="28" y="19">{"Load Diffusion Model"}</text>
        <text className="wf-label" x="12" y="73">{"unet_name"}</text>
        <rect className="wf-field" x="83.42" y="60" width="100.57999999999998" height="21" rx="4" />
        <text className="wf-value" x="89.42" y="74">{"z_image_turbo…"}</text>
        <circle cx="194" cy="39" r="4.5" fill="#b4a0dc" />
        <text className="wf-label" x="184" y="43" textAnchor="end">{"MODEL"}</text>
      </g>
      <g transform="translate(30 189)">
        <rect
          className="wf-node wf-node-active"
          style={{ "--delay": "0.2s" } as CSSProperties}
          width="194"
          height="117"
          rx="9"
        />
        <path d="M0 29V9Q0 0 9 0H185Q194 0 194 9V29Z" fill="#191a1b" />
        <text x="11" y="19" fill="#8c8d90" fontSize="13">{"⌄"}</text>
        <text className="wf-title" x="28" y="19">{"Load CLIP"}</text>
        <text className="wf-label" x="12" y="73">{"clip_name"}</text>
        <rect className="wf-field" x="83.42" y="60" width="100.57999999999998" height="21" rx="4" />
        <text className="wf-value" x="89.42" y="74">{"qwen_3_4b…"}</text>
        <text className="wf-label" x="12" y="98">{"type"}</text>
        <rect className="wf-field" x="83.42" y="85" width="100.57999999999998" height="21" rx="4" />
        <text className="wf-value" x="89.42" y="99">{"lumina2"}</text>
        <circle cx="194" cy="39" r="4.5" fill="#e9cd4c" />
        <text className="wf-label" x="184" y="43" textAnchor="end">{"CLIP"}</text>
      </g>
      <g transform="translate(30 317)">
        <rect
          className="wf-node wf-node-active"
          style={{ "--delay": "0.4s" } as CSSProperties}
          width="194"
          height="107"
          rx="9"
        />
        <path d="M0 29V9Q0 0 9 0H185Q194 0 194 9V29Z" fill="#191a1b" />
        <text x="11" y="19" fill="#8c8d90" fontSize="13">{"⌄"}</text>
        <text className="wf-title" x="28" y="19">{"Load VAE"}</text>
        <text className="wf-label" x="12" y="75">{"vae_name"}</text>
        <rect className="wf-field" x="83.42" y="62" width="100.57999999999998" height="21" rx="4" />
        <text className="wf-value" x="89.42" y="76">{"ae.safetensors"}</text>
        <circle cx="194" cy="39" r="4.5" fill="#ee7779" />
        <text className="wf-label" x="184" y="43" textAnchor="end">{"VAE"}</text>
      </g>
      <g transform="translate(30 472)">
        <rect
          className="wf-node wf-node-active"
          style={{ "--delay": "0.6s" } as CSSProperties}
          width="194"
          height="128"
          rx="9"
        />
        <path d="M0 29V9Q0 0 9 0H185Q194 0 194 9V29Z" fill="#191a1b" />
        <text x="11" y="19" fill="#8c8d90" fontSize="13">{"⌄"}</text>
        <text className="wf-title" x="28" y="19">{"EmptySD3LatentImage"}</text>
        <text className="wf-label" x="12" y="65">{"width"}</text>
        <rect className="wf-field" x="83.42" y="52" width="100.57999999999998" height="21" rx="4" />
        <text className="wf-value" x="89.42" y="66">{"1024"}</text>
        <text className="wf-label" x="12" y="89">{"height"}</text>
        <rect className="wf-field" x="83.42" y="76" width="100.57999999999998" height="21" rx="4" />
        <text className="wf-value" x="89.42" y="90">{"1024"}</text>
        <text className="wf-label" x="12" y="113">{"batch_size"}</text>
        <rect className="wf-field" x="83.42" y="100" width="100.57999999999998" height="21" rx="4" />
        <text className="wf-value" x="89.42" y="114">{"1"}</text>
        <circle cx="194" cy="39" r="4.5" fill="#e299dc" />
        <text className="wf-label" x="184" y="43" textAnchor="end">{"LATENT"}</text>
      </g>
      <g transform="translate(266 61)">
        <rect
          className="wf-node wf-node-active"
          style={{ "--delay": "1s" } as CSSProperties}
          width="258"
          height="265"
          rx="9"
        />
        <path d="M0 29V9Q0 0 9 0H249Q258 0 258 9V29Z" fill="#191a1b" />
        <text x="11" y="19" fill="#8c8d90" fontSize="13">{"⌄"}</text>
        <text className="wf-title" x="28" y="19">{"CLIP Text Encode (Prompt)"}</text>
        <circle cx="0" cy="38" r="4.5" fill="#e9cd4c" />
        <text className="wf-label" x="10" y="42" textAnchor="start">{"clip"}</text>
        <circle cx="258" cy="38" r="4.5" fill="#eda645" />
        <text className="wf-label" x="248" y="42" textAnchor="end">{"CONDITIONING"}</text>
        <rect x="11" y="58" width="236" height="193" rx="5" fill="#303133" />
        <text x="20" y="76" className="wf-label">{"text"}</text>
        <text className="wf-value" x="20" y="95">
          <tspan x="20">{"Latina female with thick wavy"}</tspan>
          <tspan x="20" dy="15">{"hair, harbor boats and pastel"}</tspan>
          <tspan x="20" dy="15">{"houses behind. Breezy seaside"}</tspan>
          <tspan x="20" dy="15">{"light, warm tones, cinematic"}</tspan>
          <tspan x="20" dy="15">{"close-up."}</tspan>
        </text>
      </g>
      <g transform="translate(390 339)">
        <rect
          className="wf-node wf-node-active"
          style={{ "--delay": "1.5s" } as CSSProperties}
          width="134"
          height="87"
          rx="9"
        />
        <path d="M0 29V9Q0 0 9 0H125Q134 0 134 9V29Z" fill="#191a1b" />
        <text x="11" y="19" fill="#8c8d90" fontSize="13">{"⌄"}</text>
        <text className="wf-title" x="28" y="19">{"ConditioningZeroOut"}</text>
        <circle cx="0" cy="39" r="4.5" fill="#eda645" />
        <text className="wf-label" x="10" y="43" textAnchor="start">{"conditioning"}</text>
        <circle cx="134" cy="62" r="4.5" fill="#eda645" />
        <text className="wf-label" x="124" y="66" textAnchor="end" />
      </g>
      <g transform="translate(558 57)">
        <rect
          className="wf-node wf-node-active"
          style={{ "--delay": "2s" } as CSSProperties}
          width="209"
          height="104"
          rx="9"
        />
        <path d="M0 29V9Q0 0 9 0H200Q209 0 209 9V29Z" fill="#191a1b" />
        <text x="11" y="19" fill="#8c8d90" fontSize="13">{"⌄"}</text>
        <text className="wf-title" x="28" y="19">{"ModelSamplingAuraFlow"}</text>
        <text className="wf-label" x="12" y="75">{"shift"}</text>
        <rect className="wf-field" x="89.87" y="62" width="109.13" height="21" rx="4" />
        <text className="wf-value" x="95.87" y="76">{"3.00"}</text>
        <circle cx="0" cy="39" r="4.5" fill="#b4a0dc" />
        <text className="wf-label" x="10" y="43" textAnchor="start">{"model"}</text>
        <circle cx="209" cy="39" r="4.5" fill="#b4a0dc" />
        <text className="wf-label" x="199" y="43" textAnchor="end">{"MODEL"}</text>
      </g>
      <g transform="translate(558 188)">
        <rect
          className="wf-node wf-node-active"
          style={{ "--delay": "3s" } as CSSProperties}
          width="209"
          height="290"
          rx="9"
        />
        <path d="M0 29V9Q0 0 9 0H200Q209 0 209 9V29Z" fill="#191a1b" />
        <text x="11" y="19" fill="#8c8d90" fontSize="13">{"⌄"}</text>
        <text className="wf-title" x="28" y="19">{"KSampler"}</text>
        <text className="wf-label" x="12" y="145">{"seed"}</text>
        <rect className="wf-field" x="89.87" y="132" width="109.13" height="21" rx="4" />
        <text className="wf-value" x="95.87" y="146">{"489141012…"}</text>
        <text className="wf-label" x="12" y="169">{"steps"}</text>
        <rect className="wf-field" x="89.87" y="156" width="109.13" height="21" rx="4" />
        <text className="wf-value" x="95.87" y="170">{"8"}</text>
        <text className="wf-label" x="12" y="193">{"cfg"}</text>
        <rect className="wf-field" x="89.87" y="180" width="109.13" height="21" rx="4" />
        <text className="wf-value" x="95.87" y="194">{"1.0"}</text>
        <text className="wf-label" x="12" y="217">{"sampler"}</text>
        <rect className="wf-field" x="89.87" y="204" width="109.13" height="21" rx="4" />
        <text className="wf-value" x="95.87" y="218">{"res_multistep"}</text>
        <text className="wf-label" x="12" y="241">{"scheduler"}</text>
        <rect className="wf-field" x="89.87" y="228" width="109.13" height="21" rx="4" />
        <text className="wf-value" x="95.87" y="242">{"simple"}</text>
        <text className="wf-label" x="12" y="265">{"denoise"}</text>
        <rect className="wf-field" x="89.87" y="252" width="109.13" height="21" rx="4" />
        <text className="wf-value" x="95.87" y="266">{"1.00"}</text>
        <circle cx="0" cy="39" r="4.5" fill="#b4a0dc" />
        <text className="wf-label" x="10" y="43" textAnchor="start">{"model"}</text>
        <circle cx="0" cy="63" r="4.5" fill="#eda645" />
        <text className="wf-label" x="10" y="67" textAnchor="start">{"positive"}</text>
        <circle cx="0" cy="87" r="4.5" fill="#eda645" />
        <text className="wf-label" x="10" y="91" textAnchor="start">{"negative"}</text>
        <circle cx="0" cy="111" r="4.5" fill="#e299dc" />
        <text className="wf-label" x="10" y="115" textAnchor="start">{"latent_image"}</text>
        <circle cx="209" cy="39" r="4.5" fill="#e299dc" />
        <text className="wf-label" x="199" y="43" textAnchor="end">{"LATENT"}</text>
      </g>
      <g transform="translate(790 54)">
        <rect className="wf-node wf-node-active" style={{ "--delay": "6s" } as CSSProperties} width="164" height="91" rx="9" />
        <path d="M0 29V9Q0 0 9 0H155Q164 0 164 9V29Z" fill="#191a1b" />
        <text x="11" y="19" fill="#8c8d90" fontSize="13">{"⌄"}</text>
        <text className="wf-title" x="28" y="19">{"VAE Decode"}</text>
        <circle cx="0" cy="39" r="4.5" fill="#e299dc" />
        <text className="wf-label" x="10" y="43" textAnchor="start">{"samples"}</text>
        <circle cx="0" cy="63" r="4.5" fill="#ee7779" />
        <text className="wf-label" x="10" y="67" textAnchor="start">{"vae"}</text>
        <circle cx="164" cy="39" r="4.5" fill="#6bbde8" />
        <text className="wf-label" x="154" y="43" textAnchor="end">{"IMAGE"}</text>
      </g>
      <g transform="translate(790 171)">
        <rect
          className="wf-node wf-node-active"
          style={{ "--delay": "8s" } as CSSProperties}
          width="442"
          height="427"
          rx="9"
        />
        <path d="M0 29V9Q0 0 9 0H433Q442 0 442 9V29Z" fill="#191a1b" />
        <text x="11" y="19" fill="#8c8d90" fontSize="13">{"⌄"}</text>
        <text className="wf-title" x="28" y="19">{"Save Image"}</text>
        <text className="wf-label" x="12" y="73">{"filename_prefix"}</text>
        <rect className="wf-field" x="190.06" y="60" width="241.93999999999997" height="21" rx="4" />
        <text className="wf-value" x="196.06" y="74">{"z-image-turbo"}</text>
        <circle cx="0" cy="39" r="4.5" fill="#6bbde8" />
        <text className="wf-label" x="10" y="43" textAnchor="start">{"images"}</text>
        <image
          href="/ai-technology/workflow-preview.webp"
          x="71"
          y="91"
          width="300"
          height="300"
          preserveAspectRatio="xMidYMid slice"
        />
        <text className="wf-label" x="221" y="409" textAnchor="middle">{"1024 × 1024 · reference output"}</text>
      </g>
    </svg>
  );
}
