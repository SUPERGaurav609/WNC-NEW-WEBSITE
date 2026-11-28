export default function RecognizedByBest() {
  const recognitions = [
    {
      id: 1,
      title: "Global Winner Award",
      badge: (
        <svg viewBox="0 0 100 100" className="w-full h-full" fill="none">
          <circle cx="50" cy="50" r="46" fill="#fff" stroke="#f97316" strokeWidth="3" strokeDasharray="4 2" />
          <circle cx="50" cy="42" r="22" fill="#fff7ed" stroke="#ea580c" strokeWidth="2" />
          <path d="M42 42L48 48L58 36" stroke="#ea580c" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <text x="50" y="74" textAnchor="middle" fontSize="9" fontWeight="900" fill="#c2410c" letterSpacing="0.5">
            WINNER
          </text>
          <text x="50" y="84" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#78716c">
            2024
          </text>
        </svg>
      ),
    },
    {
      id: 2,
      title: "Expertise Best Agency",
      badge: (
        <svg viewBox="0 0 100 100" className="w-full h-full" fill="none">
          <circle cx="50" cy="50" r="46" fill="#fff" stroke="#10b981" strokeWidth="1.5" />
          {/* Laurel Wreath */}
          <path d="M28 50C28 65 38 75 50 78C62 75 72 65 72 50C72 35 62 25 50 22C38 25 28 35 28 50Z" stroke="#059669" strokeWidth="2" strokeDasharray="3 3" />
          <circle cx="50" cy="42" r="10" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
          <text x="50" y="45" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#047857">
            ★
          </text>
          <text x="50" y="60" textAnchor="middle" fontSize="8" fontWeight="900" fill="#065f46" letterSpacing="0.5">
            EXPERTISE
          </text>
          <text x="50" y="70" textAnchor="middle" fontSize="6.5" fontWeight="semibold" fill="#047857">
            TOP RATED
          </text>
        </svg>
      ),
    },
    {
      id: 3,
      title: "Clutch Top Agency",
      badge: (
        <svg viewBox="0 0 100 100" className="w-full h-full" fill="none">
          <circle cx="50" cy="50" r="46" fill="#fff" stroke="#e2e8f0" strokeWidth="2" />
          <text x="50" y="32" textAnchor="middle" fontSize="12" fill="#ef4444">
            ★★★★★
          </text>
          <path d="M42 38H58L62 56L50 64L38 56L42 38Z" fill="#1e293b" />
          <circle cx="50" cy="48" r="5" fill="#f8fafc" />
          <text x="50" y="78" textAnchor="middle" fontSize="7.5" fontWeight="900" fill="#0f172a" letterSpacing="0.5">
            CLUTCH
          </text>
          <text x="50" y="86" textAnchor="middle" fontSize="6" fontWeight="bold" fill="#64748b">
            LEADER
          </text>
        </svg>
      ),
    },
    {
      id: 4,
      title: "Digital Media Awards",
      badge: (
        <svg viewBox="0 0 100 100" className="w-full h-full" fill="none">
          <circle cx="50" cy="50" r="46" fill="#fff" stroke="#06b6d4" strokeWidth="2" />
          <circle cx="50" cy="50" r="38" stroke="#0891b2" strokeWidth="1" strokeDasharray="4 4" />
          <text x="50" y="42" textAnchor="middle" fontSize="7.5" fontWeight="900" fill="#0e7490" letterSpacing="0.5">
            DIGITAL
          </text>
          <text x="50" y="52" textAnchor="middle" fontSize="8" fontWeight="900" fill="#0891b2" letterSpacing="0.5">
            MEDIA
          </text>
          <text x="50" y="62" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#0e7490">
            AWARDS
          </text>
        </svg>
      ),
    },
    {
      id: 5,
      title: "DesignRush Accredited",
      badge: (
        <svg viewBox="0 0 100 100" className="w-full h-full" fill="none">
          <circle cx="50" cy="50" r="46" fill="#fff" stroke="#2563eb" strokeWidth="2" />
          <rect x="22" y="38" width="56" height="24" rx="4" fill="#1e40af" />
          <text x="50" y="53" textAnchor="middle" fontSize="8.5" fontWeight="900" fill="#fff" letterSpacing="0.8">
            DESIGNRUSH
          </text>
          <text x="50" y="75" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#1e40af">
            TOP AGENCY
          </text>
        </svg>
      ),
    },
    {
      id: 6,
      title: "Top Developers Verified",
      badge: (
        <svg viewBox="0 0 100 100" className="w-full h-full" fill="none">
          <circle cx="50" cy="50" r="46" fill="#fff" stroke="#0284c7" strokeWidth="2" />
          <rect x="28" y="40" width="16" height="16" rx="3" fill="#0284c7" />
          <text x="36" y="52" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#fff">
            D
          </text>
          <text x="58" y="47" textAnchor="start" fontSize="6.5" fontWeight="bold" fill="#0f172a">
            Top
          </text>
          <text x="58" y="55" textAnchor="start" fontSize="6.5" fontWeight="bold" fill="#0284c7">
            Developers
          </text>
          <text x="50" y="74" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#64748b">
            VERIFIED 2024
          </text>
        </svg>
      ),
    },
    {
      id: 7,
      title: "Tech Behemoths Recognized",
      badge: (
        <svg viewBox="0 0 100 100" className="w-full h-full" fill="none">
          <circle cx="50" cy="50" r="46" fill="#fff" stroke="#3b82f6" strokeWidth="2" />
          <path d="M36 36H44V64H36Z" fill="#2563eb" />
          <path d="M46 42H64V48H46Z" fill="#2563eb" />
          <path d="M46 52H64V58H46Z" fill="#2563eb" />
          <text x="50" y="75" textAnchor="middle" fontSize="6.5" fontWeight="900" fill="#1e3a8a">
            TECH BEHEMOTHS
          </text>
        </svg>
      ),
    },
    {
      id: 8,
      title: "Top Rated Agency",
      badge: (
        <svg viewBox="0 0 100 100" className="w-full h-full" fill="none">
          <circle cx="50" cy="50" r="46" fill="#fff" stroke="#d97706" strokeWidth="2" />
          <circle cx="50" cy="50" r="38" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="3 3" />
          <text x="50" y="38" textAnchor="middle" fontSize="6.5" fontWeight="bold" fill="#b45309">
            TOP RATED
          </text>
          <path d="M34 50H66L62 62L50 68L38 62L34 50Z" fill="#d97706" />
          <text x="50" y="60" textAnchor="middle" fontSize="7.5" fontWeight="bold" fill="#fff">
            QATAR
          </text>
          <text x="50" y="79" textAnchor="middle" fontSize="6.5" fontWeight="bold" fill="#78350f">
            2024
          </text>
        </svg>
      ),
    },
    {
      id: 9,
      title: "Global Marketing Excellence",
      badge: (
        <svg viewBox="0 0 100 100" className="w-full h-full" fill="none">
          <circle cx="50" cy="50" r="46" fill="#fff" stroke="#0284c7" strokeWidth="2" />
          {/* Blue Ribbon Seal */}
          <circle cx="50" cy="44" r="20" fill="#0284c7" />
          <circle cx="50" cy="44" r="16" stroke="#fff" strokeWidth="1.5" strokeDasharray="2 2" />
          <text x="50" y="42" textAnchor="middle" fontSize="6" fontWeight="bold" fill="#fff">
            TOP RATED
          </text>
          <text x="50" y="50" textAnchor="middle" fontSize="5" fontWeight="bold" fill="#e0f2fe">
            SOFTWARE
          </text>
          <path d="M42 60L46 76L50 72L54 76L58 60Z" fill="#0369a1" />
          <text x="50" y="88" textAnchor="middle" fontSize="6" fontWeight="bold" fill="#0369a1">
            EXCELLENCE
          </text>
        </svg>
      ),
    },
  ];

  return (
    <section className="py-12 sm:py-16 md:py-20 bg-[#faf8f5] relative overflow-hidden border-y border-gray-100">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-[0.025] bg-[radial-gradient(#111827_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none"></div>

      <div className="w-full max-w-[1550px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-16 relative z-10">
        
        {/* CENTERED HEADING */}
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#111827] tracking-tight">
            Recognized by The Best
          </h2>
        </div>

        {/* CIRCULAR BADGES ROW */}
        <div className="flex items-center justify-center gap-3 sm:gap-5 md:gap-6 lg:gap-7 flex-wrap px-2">
          {recognitions.map((item) => (
            <div
              key={item.id}
              title={item.title}
              className="
                group relative w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 lg:w-26 lg:h-26
                rounded-full bg-white shadow-sm hover:shadow-xl border border-gray-100
                flex items-center justify-center p-2.5 sm:p-3
                hover:scale-110 hover:-translate-y-1 transition-all duration-300
                cursor-pointer select-none
              "
            >
              <div className="w-full h-full flex items-center justify-center">
                {item.badge}
              </div>

              {/* Hover Tooltip */}
              <div
                className="
                  absolute bottom-full mb-2 px-2.5 py-1
                  bg-gray-900 text-white text-[11px] font-semibold
                  rounded-md shadow-lg whitespace-nowrap
                  opacity-0 group-hover:opacity-100 pointer-events-none
                  transition-opacity duration-200 z-20
                "
              >
                {item.title}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
