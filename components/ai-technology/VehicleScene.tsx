export function VehicleScene() {
  return (
    <svg className="vehicle-scene" viewBox="0 0 640 400" aria-hidden="true">
      <defs>
        <linearGradient id="vsky" x2="0" y2="1">
          <stop stopColor="#181d20" />
          <stop offset="1" stopColor="#666052" />
        </linearGradient>
        <linearGradient id="vpaint" x2="0" y2="1">
          <stop stopColor="#f4d683" />
          <stop offset=".48" stopColor="#b58a32" />
          <stop offset="1" stopColor="#655020" />
        </linearGradient>
        <linearGradient id="carGlass18" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#87999e" />
          <stop offset=".42" stopColor="#35444a" />
          <stop offset="1" stopColor="#151c20" />
        </linearGradient>
        <pattern id="vgrid" width="25" height="25" patternUnits="userSpaceOnUse">
          <path d="M25 0H0V25" fill="none" stroke="#d5b75e" opacity=".09" />
        </pattern>
      </defs>
      <rect width="640" height="400" fill="url(#vsky)" />
      <path d="M0 205L80 128 150 180 245 105 350 205 455 135 640 210V400H0Z" fill="#303633" />
      <path d="M0 235L640 235V400H0Z" fill="#20231f" />
      <path d="M0 248H640V352H0Z" fill="#383a35" />
      <path d="M0 250H640M0 350H640" stroke="#777466" strokeWidth="2" />
      <path className="vehicle-lane" d="M-100 320H740" stroke="#b7a77a" strokeWidth="3" strokeDasharray="36 28" />
      <rect width="640" height="400" fill="url(#vgrid)" />
      <g className="vehicle-run">
        <ellipse cx="102" cy="300" rx="99" ry="9" fill="#080909" opacity=".7" />
        <path
          d="M9 268 L13 250 Q16 246 26 244 L51 240 L73 219 Q80 211 94 211 L127 211 Q144 212 162 234 L175 240 L190 244 Q199 247 200 258 L201 276 Q198 284 188 284 H183 Q182 263 162 263 Q141 263 139 284 H67 Q66 263 45 263 Q23 263 23 284 H15 Q6 281 6 274Z"
          fill="url(#vpaint)"
          stroke="#d8b66b"
          strokeWidth=".8"
        />
        <path
          d="M13 250 L26 246 L53 243 L73 222 Q81 214 94 214 H126 Q141 215 159 237 L173 242 L190 247"
          fill="none"
          stroke="#ffebba"
          strokeWidth="1.7"
          opacity=".65"
        />
        <path
          d="M59 241 L79 222 Q84 218 94 218 H103 L102 240Z M110 218 H126 Q139 219 154 239 H109Z"
          fill="url(#carGlass18)"
          stroke="#2a3032"
          strokeWidth="1.5"
        />
        <path d="M82 220L64 238 M118 220L144 237" stroke="#c4d1d1" opacity=".35" strokeWidth="2" />
        <path d="M105 244 L104 278 M61 245 L68 263 L69 278 M153 243 L139 267" stroke="#66501f" fill="none" strokeWidth=".9" />
        <path d="M71 251 H137 M15 259 Q103 249 188 253" stroke="#f2d99a" opacity=".42" fill="none" />
        <path d="M94 249h9 M137 249h8" stroke="#38342b" strokeWidth="2" strokeLinecap="round" />
        <path d="M151 238 L163 239 L165 244 L153 245Z" fill="#b79244" stroke="#5d4823" />
        <path d="M12 249 L27 248 L29 254 L12 257Z" fill="#7b1b1a" stroke="#d55243" />
        <path d="M13 251L25 251" stroke="#ff6051" strokeWidth="2" />
        <path d="M177 246 L195 250 L198 256 L182 255Z" fill="#e4e8df" stroke="#676f6b" />
        <path d="M181 249L194 252" stroke="#fff7d9" strokeWidth="2.2" />
        <path d="M191 260 L200 260 L200 271 L190 270Z" fill="#242623" />
        <path d="M192 262H199M192 265H199M192 268H199" stroke="#8c897d" strokeWidth=".65" />
        <path d="M7 269 H23 M184 273 H200 M69 279 H137" stroke="#242624" strokeWidth="5" />
        <path d="M8 278H21M185 279H197" stroke="#a6a49a" strokeWidth="1.6" />
        <path d="M8 283H17" stroke="#9f9f94" strokeWidth="3" strokeLinecap="round" />
        <g transform="translate(45 283)">
          <g className="vehicle-wheel">
            <circle r="17" fill="#101212" stroke="#555" strokeWidth="3" />
            <circle r="12" fill="#535957" stroke="#a4aaa4" strokeWidth="1" />
            <circle r="9" fill="#252a29" />
            <path d="M-9 0H9M0 -9V9M-6 -6L6 6M-6 6L6 -6" stroke="#b9b9ad" strokeWidth="2" />
            <circle r="3" fill="#d8b755" />
          </g>
        </g>
        <g transform="translate(161 283)">
          <g className="vehicle-wheel">
            <circle r="17" fill="#101212" stroke="#555" strokeWidth="3" />
            <circle r="12" fill="#535957" stroke="#a4aaa4" strokeWidth="1" />
            <circle r="9" fill="#252a29" />
            <path d="M-9 0H9M0 -9V9M-6 -6L6 6M-6 6L6 -6" stroke="#b9b9ad" strokeWidth="2" />
            <circle r="3" fill="#d8b755" />
          </g>
        </g>
        <rect x="2" y="208" width="201" height="96" fill="none" stroke="#edc75c" strokeDasharray="5 4" />
        <path d="M2 226V208H20M185 208H203V226M2 286V304H20M185 304H203V286" stroke="#f9d66e" strokeWidth="2.5" fill="none" />
        <rect x="2" y="187" width="153" height="21" rx="2" fill="#eac34b" />
        <text x="9" y="201" fill="#171717" fontSize="10" fontFamily="monospace">{"VEHICLE 01 / TRACKED"}</text>
      </g>
      <g fontFamily="monospace" fontSize="11" fill="#eac34b">
        <text x="18" y="26">{"COMPUTER VISION / SIMULATION"}</text>
        <text x="18" y="44" fill="#c5c1b6">{"OBJECT TRACKING • TEMPORAL ANALYSIS"}</text>
      </g>
      <g transform="translate(432 60)" fontFamily="monospace" fontSize="11">
        <rect width="190" height="91" rx="5" fill="#151816" stroke="#70613c" />
        <text x="12" y="20" fill="#eac34b">{"VISION QA / DEMO"}</text>
        <text x="12" y="42" fill="#ddd">{"Object: vehicle"}</text>
        <text x="12" y="60" fill="#ddd">{"Tracking: simulated"}</text>
        <text x="12" y="78" fill="#ddd">{"Mode: continuous"}</text>
      </g>
      <path className="vehicle-scan" d="M0 0H640" stroke="#eac34b" opacity=".35" />
      <rect y="365" width="640" height="35" fill="#111" opacity=".9" />
      <text x="18" y="387" fontFamily="monospace" fontSize="11" fill="#eac34b">{"ILLUSTRATIVE ANIMATION / NOT LIVE MODEL OUTPUT"}</text>
    </svg>
  );
}
