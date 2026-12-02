export function HeroCloudVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[740px] select-none bg-transparent">
      {/* Soft Warm Orange Halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[48%] top-[48%] h-[104%] w-[112%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[68px]"
        style={{
          background:
            'radial-gradient(ellipse at 54% 46%, rgba(249,115,22,0.46) 0%, rgba(234,123,36,0.26) 35%, rgba(194,65,12,0.1) 56%, transparent 74%)',
        }}
      />
      {/* Complementary Electric-Blue Ambient Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[42%] top-[52%] h-[96%] w-[102%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[54px]"
        style={{
          background:
            'radial-gradient(circle at 38% 52%, rgba(14,165,233,0.45) 0%, rgba(37,99,235,0.28) 40%, rgba(14,165,233,0.09) 62%, transparent 76%)',
        }}
      />

      {/* Core Luminous Cloud + 3D Server Towers + Pedestal + Orbital Ring SVG */}
      <div className="hero-cloud-float relative">
        <svg
          viewBox="56 64 448 344"
          className="h-auto w-full overflow-visible"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Glowing 3D cloud infrastructure with illuminated enterprise server racks, pedestal, and orbital light ring"
        >
          <defs>
            {/* Soft Glow Filters */}
            <filter id="glowBlue" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="8" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="glowStrong" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="14" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="glowSoft" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="floorBlur" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="10" />
            </filter>

            {/* Cloud Body Gradients */}
            <radialGradient id="cloudBodyGrad" cx="44%" cy="42%" r="60%">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.46" />
              <stop offset="48%" stopColor="#1D4ED8" stopOpacity="0.34" />
              <stop offset="78%" stopColor="#0C1F42" stopOpacity="0.62" />
              <stop offset="100%" stopColor="#EA7B24" stopOpacity="0.22" />
            </radialGradient>

            {/* Cloud Specular Rim Gradient: Cyan Left/Top -> Warm Amber/Orange Right */}
            <linearGradient id="cloudRimGrad" x1="115" y1="150" x2="435" y2="230" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#7DD3FC" />
              <stop offset="38%" stopColor="#38BDF8" />
              <stop offset="60%" stopColor="#E0F2FE" />
              <stop offset="78%" stopColor="#FDBA74" />
              <stop offset="100%" stopColor="#F97316" />
            </linearGradient>

            {/* Cloud Outer Halo */}
            <linearGradient id="cloudHaloGrad" x1="120" y1="120" x2="440" y2="260" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0EA5E9" stopOpacity="0.7" />
              <stop offset="52%" stopColor="#38BDF8" stopOpacity="0.85" />
              <stop offset="76%" stopColor="#FB923C" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#EA580C" stopOpacity="0.55" />
            </linearGradient>

            {/* Orbital Ring Gradients */}
            <linearGradient id="orbitFrontGrad" x1="80" y1="210" x2="480" y2="270" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FDBA74" stopOpacity="0.75" />
              <stop offset="22%" stopColor="#38BDF8" stopOpacity="0.95" />
              <stop offset="56%" stopColor="#BAE6FD" stopOpacity="0.95" />
              <stop offset="82%" stopColor="#F97316" stopOpacity="1" />
              <stop offset="100%" stopColor="#FED7AA" stopOpacity="0.95" />
            </linearGradient>

            <linearGradient id="orbitBackGrad" x1="80" y1="190" x2="480" y2="240" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FB923C" stopOpacity="0.75" />
              <stop offset="50%" stopColor="#38BDF8" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#F97316" stopOpacity="0.8" />
            </linearGradient>

            {/* Server Rack Surfaces */}
            <linearGradient id="rackFrontDark" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#16335F" />
              <stop offset="50%" stopColor="#0A1B38" />
              <stop offset="100%" stopColor="#071329" />
            </linearGradient>
            <linearGradient id="rackSideDark" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0D2245" />
              <stop offset="100%" stopColor="#040C1C" />
            </linearGradient>
            <linearGradient id="rackTopGlow" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#7DD3FC" />
              <stop offset="100%" stopColor="#2563EB" />
            </linearGradient>
            <linearGradient id="rackBaseBeam" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0" />
              <stop offset="65%" stopColor="#38BDF8" stopOpacity="0.42" />
              <stop offset="100%" stopColor="#BAE6FD" stopOpacity="0.9" />
            </linearGradient>

            {/* Pedestal Gradients */}
            <linearGradient id="pedestalRim" x1="150" y1="335" x2="410" y2="335" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0EA5E9" />
              <stop offset="20%" stopColor="#1E3A8A" />
              <stop offset="50%" stopColor="#0F254A" />
              <stop offset="80%" stopColor="#1E3A8A" />
              <stop offset="100%" stopColor="#0EA5E9" />
            </linearGradient>
            <linearGradient id="pedestalTop" x1="160" y1="315" x2="400" y2="350" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.55" />
              <stop offset="50%" stopColor="#0EA5E9" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.55" />
            </linearGradient>
          </defs>

          {/* ========== FLOOR REFLECTIONS UNDER PEDESTAL ========== */}
          <g filter="url(#floorBlur)" opacity="0.85">
            <ellipse cx="280" cy="378" rx="145" ry="26" fill="#0EA5E9" opacity="0.22" />
            <ellipse cx="215" cy="390" rx="34" ry="18" fill="#F97316" opacity="0.48" />
            <ellipse cx="344" cy="390" rx="34" ry="18" fill="#F97316" opacity="0.48" />
            <ellipse cx="280" cy="382" rx="68" ry="14" fill="#38BDF8" opacity="0.42" />
          </g>

          {/* Outer Floor Tech Rings */}
          <ellipse cx="280" cy="368" rx="158" ry="26" stroke="#38BDF8" strokeOpacity="0.2" strokeWidth="1" />
          <ellipse cx="280" cy="368" rx="134" ry="21" stroke="#38BDF8" strokeOpacity="0.38" strokeWidth="1.2" />

          {/* ========== BACK HALF OF ORBITAL RING ========== */}
          <path
            d="M 80 218 C 92 178 190 162 294 176 C 398 190 476 226 468 262"
            stroke="url(#orbitBackGrad)"
            strokeWidth="2.4"
            strokeLinecap="round"
            filter="url(#glowSoft)"
            opacity="0.72"
          />

          {/* ========== LUMINOUS 3D CLOUD SILHOUETTE ========== */}
          <g>
            {/* Outer Soft Glow Halo */}
            <path
              d="M 188 308 H 370 C 414 308 446 278 446 238 C 446 202 420 174 386 169 C 378 118 334 82 280 82 C 234 82 195 109 180 150 C 142 154 114 185 114 224 C 114 272 146 308 188 308 Z"
              fill="url(#cloudBodyGrad)"
              stroke="url(#cloudHaloGrad)"
              strokeWidth="9"
              filter="url(#glowStrong)"
              opacity="0.52"
            />
            {/* Main Volumetric Cloud Body */}
            <path
              d="M 188 308 H 370 C 414 308 446 278 446 238 C 446 202 420 174 386 169 C 378 118 334 82 280 82 C 234 82 195 109 180 150 C 142 154 114 185 114 224 C 114 272 146 308 188 308 Z"
              fill="url(#cloudBodyGrad)"
              stroke="url(#cloudRimGrad)"
              strokeWidth="2.8"
            />
            {/* Inner Upper-Left Cyan Specular Arc */}
            <path
              d="M 198 152 C 212 114 244 93 280 93 C 314 93 343 111 359 138"
              stroke="#E0F2FE"
              strokeOpacity="0.82"
              strokeWidth="3.5"
              strokeLinecap="round"
              filter="url(#glowSoft)"
            />
            {/* Inner Upper-Right Warm Orange Rim Arc */}
            <path
              d="M 326 101 C 357 115 376 142 382 174 C 412 179 434 202 436 232"
              stroke="#FDBA74"
              strokeOpacity="0.85"
              strokeWidth="3"
              strokeLinecap="round"
              filter="url(#glowSoft)"
            />
            {/* Left Lobe Specular Rim */}
            <path
              d="M 125 224 C 125 190 150 164 182 160"
              stroke="#7DD3FC"
              strokeOpacity="0.85"
              strokeWidth="2.8"
              strokeLinecap="round"
              filter="url(#glowSoft)"
            />
          </g>

          {/* ========== CIRCULAR ILLUMINATED PEDESTAL BASE ========== */}
          <g>
            {/* Cylindrical Base Wall */}
            <path
              d="M 164 334 V 356 C 164 370 216 380 280 380 C 344 380 396 370 396 356 V 334 Z"
              fill="url(#pedestalRim)"
              stroke="#38BDF8"
              strokeOpacity="0.65"
              strokeWidth="1.4"
            />
            {/* Pedestal Top Surface */}
            <ellipse
              cx="280"
              cy="334"
              rx="116"
              ry="22"
              fill="#071834"
              stroke="#7DD3FC"
              strokeWidth="1.8"
            />
            <ellipse
              cx="280"
              cy="334"
              rx="102"
              ry="17"
              fill="url(#pedestalTop)"
              stroke="#38BDF8"
              strokeOpacity="0.65"
              strokeWidth="1.2"
            />
            {/* Inner Bright Core Under Racks */}
            <ellipse cx="280" cy="332" rx="74" ry="12" fill="#38BDF8" opacity="0.45" filter="url(#glowSoft)" />

            {/* Lower Bright Cyan Rim */}
            <path
              d="M 164 356 C 164 370 216 380 280 380 C 344 380 396 370 396 356"
              stroke="#7DD3FC"
              strokeWidth="2"
              filter="url(#glowSoft)"
            />

            {/* Glowing Warm Orange Accent Bars on Pedestal Front */}
            <path
              d="M 200 358 Q 218 363 236 364"
              stroke="#FDBA74"
              strokeWidth="4.5"
              strokeLinecap="round"
              filter="url(#glowBlue)"
            />
            <path
              d="M 202 358 Q 218 363 234 364"
              stroke="#FFF7ED"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <path
              d="M 324 364 Q 342 363 360 358"
              stroke="#FDBA74"
              strokeWidth="4.5"
              strokeLinecap="round"
              filter="url(#glowBlue)"
            />
            <path
              d="M 326 364 Q 342 363 358 358"
              stroke="#FFF7ED"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </g>

          {/* ========== 3 ILLUMINATED 3D SERVER RACK TOWERS ========== */}
          <g>
            {/* Left Server Tower */}
            <g>
              <polygon points="186,214 226,204 226,326 186,320" fill="url(#rackFrontDark)" stroke="#38BDF8" strokeOpacity="0.55" strokeWidth="1" />
              <polygon points="226,204 244,210 244,324 226,326" fill="url(#rackSideDark)" stroke="#1E3A8A" strokeWidth="0.9" />
              <polygon points="186,214 206,200 244,210 226,204" fill="#1E40AF" opacity="0.85" />
              {[224, 236, 248, 260, 272, 284, 296, 308].map((y, idx) => (
                <g key={`left-slot-${idx}`}>
                  <line x1="193" y1={y} x2="219" y2={y - 5} stroke="#0EA5E9" strokeOpacity={idx % 2 === 0 ? 0.65 : 0.32} strokeWidth="2.5" strokeLinecap="round" />
                  <circle cx="195" cy={y - 0.5} r="1.4" fill={idx % 3 === 0 ? '#FDBA74' : '#7DD3FC'} />
                </g>
              ))}
            </g>

            {/* Right Server Tower */}
            <g>
              <polygon points="318,210 358,218 358,322 318,328" fill="url(#rackFrontDark)" stroke="#38BDF8" strokeOpacity="0.45" strokeWidth="1" />
              <polygon points="304,216 318,210 318,328 304,324" fill="url(#rackSideDark)" stroke="#1E3A8A" strokeWidth="0.9" />
              {[224, 236, 248, 260, 272, 284, 296, 308].map((y, idx) => (
                <g key={`right-slot-${idx}`}>
                  <line x1="324" y1={y} x2="351" y2={y + 4.5} stroke="#38BDF8" strokeOpacity={idx % 2 === 0 ? 0.52 : 0.25} strokeWidth="2.4" strokeLinecap="round" />
                  <circle cx="349" cy={y + 4} r="1.3" fill={idx % 3 === 1 ? '#FDBA74' : '#38BDF8'} />
                </g>
              ))}
            </g>

            {/* Center Primary Hero Server Tower (Tallest & Brightest) */}
            <g>
              <rect x="234" y="294" width="90" height="40" fill="url(#rackBaseBeam)" filter="url(#glowSoft)" />
              <polygon
                points="232,188 286,174 286,334 232,328"
                fill="url(#rackFrontDark)"
                stroke="#7DD3FC"
                strokeOpacity="0.85"
                strokeWidth="1.4"
              />
              <polygon
                points="286,174 326,184 326,330 286,334"
                fill="url(#rackSideDark)"
                stroke="#38BDF8"
                strokeOpacity="0.55"
                strokeWidth="1.2"
              />
              <polygon
                points="232,188 272,170 326,184 286,174"
                fill="url(#rackTopGlow)"
                opacity="0.92"
              />
              <line x1="286" y1="174" x2="286" y2="334" stroke="#E0F2FE" strokeWidth="2" filter="url(#glowSoft)" />

              {[198, 211, 224, 237, 250, 263, 276, 289, 302, 315].map((y, idx) => (
                <g key={`center-slot-${idx}`}>
                  <line
                    x1="240"
                    y1={y}
                    x2="278"
                    y2={y - 8}
                    stroke="#38BDF8"
                    strokeOpacity={idx % 2 === 0 ? 0.85 : 0.45}
                    strokeWidth="3.2"
                    strokeLinecap="round"
                  />
                  <circle cx="243" cy={y - 0.6} r="1.7" fill="#E0F2FE" />
                  <circle cx="250" cy={y - 2} r="1.4" fill={idx === 2 || idx === 6 ? '#FDBA74' : '#38BDF8'} />
                  <line
                    x1="294"
                    y1={y - 6}
                    x2="318"
                    y2={y}
                    stroke="#38BDF8"
                    strokeOpacity="0.28"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </g>
              ))}
            </g>
          </g>

          {/* ========== FRONT HALF OF GLOWING ORBITAL RING ========== */}
          <g>
            <path
              d="M 80 218 C 72 256 154 294 268 308 C 382 322 460 298 468 262"
              stroke="url(#orbitFrontGrad)"
              strokeWidth="6"
              strokeLinecap="round"
              filter="url(#glowBlue)"
              opacity="0.65"
            />
            <path
              d="M 80 218 C 72 256 154 294 268 308 C 382 322 460 298 468 262"
              stroke="url(#orbitFrontGrad)"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <path
              d="M 80 218 C 72 256 154 294 268 308 C 382 322 460 298 468 262"
              stroke="#FFFFFF"
              strokeOpacity="0.7"
              strokeWidth="1.5"
              strokeLinecap="round"
              className="svg-flow"
            />
          </g>
        </svg>
      </div>
    </div>
  );
}
