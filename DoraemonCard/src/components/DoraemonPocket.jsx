import React from "react";

const DoraemonPocket = ({ onOpenScreen }) => {
  return (
    <button
      type="button"
      onClick={onOpenScreen}
      className="group relative flex flex-col items-center cursor-pointer focus:outline-none active:scale-95 transition-transform duration-200"
    >
      <div className="relative w-72 sm:w-84 rounded-3xl p-[3px] overflow-hidden shadow-[0_0_45px_rgba(56,189,248,0.45)] group-hover:shadow-[0_0_65px_rgba(56,189,248,0.85)] transition-shadow duration-300">
        <div
          className="gadget-border-spin absolute -inset-[50%] pointer-events-none"
          style={{
            background:
              "conic-gradient(from 0deg, transparent 0%, #38bdf8 25%, transparent 50%, #0284c7 75%, transparent 100%)",
          }}
        />

        <div className="relative w-full bg-zinc-950 rounded-[21px] p-5 flex flex-col items-center">
          <div className="w-56 h-56 sm:w-64 sm:h-64 flex items-center justify-center">
            <svg
              viewBox="0 0 260 260"
              className="gadget-shake w-full h-full drop-shadow-[0_12px_20px_rgba(0,150,214,0.4)]"
            >
              <defs>
                <radialGradient id="doraBlue" cx="35%" cy="30%" r="70%">
                  <stop offset="0%" stopColor="#38bdf8" />
                  <stop offset="60%" stopColor="#0284c7" />
                  <stop offset="100%" stopColor="#0369a1" />
                </radialGradient>
                <radialGradient id="bellGold" cx="35%" cy="35%" r="70%">
                  <stop offset="0%" stopColor="#fef08a" />
                  <stop offset="60%" stopColor="#eab308" />
                  <stop offset="100%" stopColor="#a16207" />
                </radialGradient>
              </defs>

              <circle
                cx="130"
                cy="112"
                r="88"
                fill="url(#doraBlue)"
                stroke="#0f172a"
                strokeWidth="4"
              />
              <ellipse
                cx="130"
                cy="126"
                rx="74"
                ry="68"
                fill="#ffffff"
                stroke="#0f172a"
                strokeWidth="3.5"
              />

              <ellipse
                cx="111"
                cy="70"
                rx="18"
                ry="23"
                fill="#ffffff"
                stroke="#0f172a"
                strokeWidth="3.5"
              />
              <ellipse
                cx="149"
                cy="70"
                rx="18"
                ry="23"
                fill="#ffffff"
                stroke="#0f172a"
                strokeWidth="3.5"
              />
              <circle cx="117" cy="72" r="6" fill="#0f172a" />
              <circle cx="143" cy="72" r="6" fill="#0f172a" />
              <circle cx="119" cy="70" r="2.2" fill="#ffffff" />
              <circle cx="141" cy="70" r="2.2" fill="#ffffff" />

              <circle
                cx="130"
                cy="95"
                r="12"
                fill="#ef4444"
                stroke="#0f172a"
                strokeWidth="3.5"
              />
              <circle cx="126" cy="91" r="3.5" fill="#ffffff" />

              <line
                x1="130"
                y1="107"
                x2="130"
                y2="148"
                stroke="#0f172a"
                strokeWidth="3.5"
              />
              <path
                d="M 78 134 Q 130 176 182 134"
                fill="none"
                stroke="#0f172a"
                strokeWidth="3.5"
                strokeLinecap="round"
              />

              <line
                x1="66"
                y1="102"
                x2="104"
                y2="110"
                stroke="#0f172a"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <line
                x1="62"
                y1="118"
                x2="102"
                y2="118"
                stroke="#0f172a"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <line
                x1="68"
                y1="134"
                x2="104"
                y2="126"
                stroke="#0f172a"
                strokeWidth="3"
                strokeLinecap="round"
              />

              <line
                x1="194"
                y1="102"
                x2="156"
                y2="110"
                stroke="#0f172a"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <line
                x1="198"
                y1="118"
                x2="158"
                y2="118"
                stroke="#0f172a"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <line
                x1="192"
                y1="134"
                x2="156"
                y2="126"
                stroke="#0f172a"
                strokeWidth="3"
                strokeLinecap="round"
              />

              <rect
                x="64"
                y="182"
                width="132"
                height="14"
                rx="7"
                fill="#dc2626"
                stroke="#0f172a"
                strokeWidth="3.5"
              />

              <path
                d="M 76 196 H 184 A 54 50 0 0 1 76 196 Z"
                fill="#ffffff"
                stroke="#0f172a"
                strokeWidth="3.5"
              />
              <path
                d="M 92 204 H 168 A 38 34 0 0 1 92 204 Z"
                fill="#e0f2fe"
                stroke="#0f172a"
                strokeWidth="3"
              />

              <circle
                cx="130"
                cy="193"
                r="15"
                fill="url(#bellGold)"
                stroke="#0f172a"
                strokeWidth="3.5"
              />
              <line
                x1="116"
                y1="189"
                x2="144"
                y2="189"
                stroke="#0f172a"
                strokeWidth="2.5"
              />
              <circle cx="130" cy="196" r="3.5" fill="#0f172a" />
              <line
                x1="130"
                y1="199"
                x2="130"
                y2="206"
                stroke="#0f172a"
                strokeWidth="2.5"
              />
            </svg>
          </div>

          <span className="mt-3 px-5 py-2 rounded-full bg-sky-500/20 border border-sky-400 text-xs sm:text-sm font-mono font-extrabold text-sky-300 tracking-wider animate-pulse">
            TAP DORAEMON TO OPEN
          </span>
        </div>
      </div>
    </button>
  );
};

export default DoraemonPocket;
