import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <main id="top" className="flex-1">

      
      <section className="bg-light-surface border-b border-light-outline-variant py-section-sm lg:py-section-lg">
        <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-2xl items-center">
          
          <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
            <div className="flex items-center gap-gutter-sm">
              
              <span role="status" className="inline-flex items-center px-2.5 py-1 rounded-sm bg-light-surface-subtle border border-light-outline-variant text-light-on-surface-muted font-mono text-mono-sm">
                <span>01 · EXECUTIVE BRIEFING</span>
              </span>
            </div>

            <div className="flex flex-col gap-gutter-md">
              <h1 className="font-display text-display-xl-mobile md:text-display-xl text-primary text-balance">EI First. AI Next.</h1>

              <p className="font-headline text-headline-md text-secondary text-balance">
                AI can be powerful. But does your organisation have the intelligence to make it work?
              </p>
            </div>

            <div className="flex flex-col gap-gutter-md max-w-prose">
              <p className="font-body text-body-lg text-light-on-surface-secondary text-pretty">
                EIH helps organisations make the knowledge already embedded in their people, processes and systems structured, accessible and usable by both people and AI.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
              
              <Link to="/start-a-conversation" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-charcoal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-teal transition-colors duration-state-change">
                <span>Start a Conversation</span>
              </Link>

              
              <Link to="/understand-ei" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded border border-light-outline-variant bg-light-surface text-light-on-surface font-label text-label-lg hover:bg-light-surface-subtle hover:border-light-outline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-teal transition-colors duration-state-change">
                <span>Understand Enterprise Intelligence</span>
              </Link>
            </div>
          </div>

          
          <div className="lg:col-span-6">
            <figure className="bg-light-surface-subtle border border-light-outline-variant rounded-lg p-gutter-lg md:p-gutter-xl">
              
              <svg viewBox="0 0 560 440" className="hidden md:block w-full h-auto" role="img" aria-labelledby="hero-diagram-title">
                <title id="hero-diagram-title">Architectural diagram showing Knowledge, People, and Platforms as three foundations, with Knowledge engineered into Enterprise Intelligence to power AI and business outcomes</title>
                <defs>
                  <pattern id="eng-grid" width="24" height="24" patternunits="userSpaceOnUse">
                    <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#E7EBF0" strokeWidth="0.75"></path>
                  </pattern>
                </defs>
                <rect width="560" height="440" fill="url(#eng-grid)" rx="6"></rect>

                
                <rect x="40" y="24" width="480" height="68" rx="6" fill="#FFFFFF" stroke="#14243A" strokeWidth="1.5"></rect>
                <text x="60" y="50" fill="#14243A" fontFamily="Manrope, sans-serif" fontSize="14" fontWeight="700">Business Outcomes</text>
                <text x="60" y="72" fill="#535F70" fontFamily="Inter, sans-serif" fontSize="12">Better Decisions · More Dependable Automation · Reusable IP</text>
                <rect x="424" y="40" width="80" height="24" rx="4" fill="#EAF1FF" stroke="#3977B8" strokeWidth="1"></rect>
                <text x="464" y="56" textAnchor="middle" fill="#1A61A0" fontFamily="IBM Plex Mono, monospace" fontSize="10" fontWeight="500">OUTCOMES</text>

                
                <line x1="160" y1="126" x2="160" y2="98" stroke="#3977B8" strokeWidth="1.75"></line>
                <polygon points="160,92 155,102 165,102" fill="#3977B8"></polygon>
                <line x1="280" y1="126" x2="280" y2="98" stroke="#3977B8" strokeWidth="1.75"></line>
                <polygon points="280,92 275,102 285,102" fill="#3977B8"></polygon>
                <line x1="400" y1="126" x2="400" y2="98" stroke="#3977B8" strokeWidth="1.75"></line>
                <polygon points="400,92 395,102 405,102" fill="#3977B8"></polygon>

                
                <rect x="40" y="126" width="480" height="64" rx="6" fill="#EAF1FF" stroke="#3977B8" strokeWidth="1.5"></rect>
                <text x="60" y="152" fill="#14243A" fontFamily="Manrope, sans-serif" fontSize="14" fontWeight="700">Artificial Intelligence — The Catalyst</text>
                <text x="60" y="174" fill="#202B38" fontFamily="Inter, sans-serif" fontSize="12">Reasoning · Prediction · Generation · Automation</text>
                <rect x="414" y="142" width="90" height="24" rx="4" fill="#1A61A0"></rect>
                <text x="459" y="158" textAnchor="middle" fill="#FFFFFF" fontFamily="IBM Plex Mono, monospace" fontSize="10" fontWeight="500">CATALYST</text>

                
                <line x1="115" y1="226" x2="115" y2="196" stroke="#16A6A1" strokeWidth="1.75"></line>
                <polygon points="115,190 110,200 120,200" fill="#16A6A1"></polygon>
                <line x1="280" y1="306" x2="280" y2="196" stroke="#14243A" strokeWidth="1.5"></line>
                <polygon points="280,190 275,200 285,200" fill="#14243A"></polygon>
                <line x1="445" y1="306" x2="445" y2="196" stroke="#14243A" strokeWidth="1.5"></line>
                <polygon points="445,190 440,200 450,200" fill="#14243A"></polygon>

                
                <rect x="40" y="226" width="160" height="58" rx="6" fill="#14243A"></rect>
                <rect x="40" y="226" width="5" height="58" rx="2" fill="#16A6A1"></rect>
                <text x="54" y="249" fill="#16A6A1" fontFamily="IBM Plex Mono, monospace" fontSize="9" fontWeight="500">ENGINEERED ASSET</text>
                <text x="54" y="268" fill="#FFFFFF" fontFamily="Manrope, sans-serif" fontSize="12.5" fontWeight="700">Enterprise Intelligence</text>

                
                <line x1="115" y1="306" x2="115" y2="290" stroke="#16A6A1" strokeWidth="1.75"></line>
                <polygon points="115,284 110,294 120,294" fill="#16A6A1"></polygon>

                
                <rect x="40" y="308" width="150" height="104" rx="6" fill="#FFFFFF" stroke="#16A6A1" strokeWidth="1.75"></rect>
                <text x="54" y="330" fill="#006A66" fontFamily="IBM Plex Mono, monospace" fontSize="9" fontWeight="500">FOUNDATION 01</text>
                <text x="54" y="352" fill="#14243A" fontFamily="Manrope, sans-serif" fontSize="14" fontWeight="700">Knowledge</text>
                <text x="54" y="372" fill="#535F70" fontFamily="Inter, sans-serif" fontSize="11">Business rules,</text>
                <text x="54" y="388" fill="#535F70" fontFamily="Inter, sans-serif" fontSize="11">processes &amp; IP</text>

                <rect x="205" y="308" width="150" height="104" rx="6" fill="#FFFFFF" stroke="#14243A" strokeWidth="1.5"></rect>
                <text x="219" y="330" fill="#535F70" fontFamily="IBM Plex Mono, monospace" fontSize="9" fontWeight="500">FOUNDATION 02</text>
                <text x="219" y="352" fill="#14243A" fontFamily="Manrope, sans-serif" fontSize="14" fontWeight="700">People</text>
                <text x="219" y="372" fill="#535F70" fontFamily="Inter, sans-serif" fontSize="11">Systems thinking</text>
                <text x="219" y="388" fill="#535F70" fontFamily="Inter, sans-serif" fontSize="11">&amp; engineering skill</text>

                <rect x="370" y="308" width="150" height="104" rx="6" fill="#FFFFFF" stroke="#14243A" strokeWidth="1.5"></rect>
                <text x="384" y="330" fill="#535F70" fontFamily="IBM Plex Mono, monospace" fontSize="9" fontWeight="500">FOUNDATION 03</text>
                <text x="384" y="352" fill="#14243A" fontFamily="Manrope, sans-serif" fontSize="14" fontWeight="700">Platforms</text>
                <text x="384" y="372" fill="#535F70" fontFamily="Inter, sans-serif" fontSize="11">Technology to</text>
                <text x="384" y="388" fill="#535F70" fontFamily="Inter, sans-serif" fontSize="11">operationalise EI</text>
              </svg>

              
              <div className="md:hidden flex flex-col gap-gutter-sm" role="img" aria-label="Simplified vertical model showing Knowledge, People, and Platforms supporting Enterprise Intelligence, AI Catalyst, and Business Outcomes">
                <div className="bg-light-surface border border-light-outline-variant rounded p-gutter-md">
                  <span className="font-mono text-mono-xs text-tertiary block mb-0.5">OUTCOMES</span>
                  <p className="font-headline text-label-lg text-primary">Business Outcomes</p>
                  <p className="font-body text-body-sm text-light-on-surface-muted">Better decisions, more dependable automation &amp; reusable IP</p>
                </div>

                <div className="flex justify-center" aria-hidden="true">
                  <span className="material-symbols-outlined text-tertiary text-[20px]">arrow_upward</span>
                </div>

                <div className="bg-secondary-blue-tint border border-tertiary rounded p-gutter-md">
                  <span className="font-mono text-mono-xs text-tertiary block mb-0.5">CATALYST</span>
                  <p className="font-headline text-label-lg text-primary">Artificial Intelligence</p>
                  <p className="font-body text-body-sm text-light-on-surface-secondary">Accelerates reasoning, generation &amp; automation</p>
                </div>

                <div className="flex justify-center" aria-hidden="true">
                  <span className="material-symbols-outlined text-secondary text-[20px]">arrow_upward</span>
                </div>

                <div className="bg-dark-surface text-dark-on-surface rounded p-gutter-md border-l-4 border-accent-teal">
                  <span className="font-mono text-mono-xs text-accent-teal block mb-0.5">ENGINEERED FROM KNOWLEDGE</span>
                  <p className="font-headline text-label-lg text-dark-on-surface">Enterprise Intelligence</p>
                  <p className="font-body text-body-sm text-dark-on-surface-muted">Structured, connected &amp; usable business knowledge</p>
                </div>

                <div className="grid grid-cols-3 gap-gutter-xs pt-1">
                  <div className="bg-light-surface border border-secondary rounded p-2.5 text-center">
                    <p className="font-label text-label-md text-primary font-semibold">Knowledge</p>
                    <p className="font-body text-body-sm text-light-on-surface-muted text-[12px] leading-tight mt-0.5">Rules &amp; IP</p>
                  </div>
                  <div className="bg-light-surface border border-light-outline-variant rounded p-2.5 text-center">
                    <p className="font-label text-label-md text-primary font-semibold">People</p>
                    <p className="font-body text-body-sm text-light-on-surface-muted text-[12px] leading-tight mt-0.5">Engineering skill</p>
                  </div>
                  <div className="bg-light-surface border border-light-outline-variant rounded p-2.5 text-center">
                    <p className="font-label text-label-md text-primary font-semibold">Platforms</p>
                    <p className="font-body text-body-sm text-light-on-surface-muted text-[12px] leading-tight mt-0.5">AI &amp; tech stack</p>
                  </div>
                </div>
              </div>

              <figcaption className="mt-gutter-md flex items-center justify-between gap-gutter-md text-light-on-surface-muted font-mono text-mono-sm">
                <span>FIG 01 · THREE FOUNDATIONS · ONE INTELLIGENT ENTERPRISE</span>
                <span className="hidden sm:inline">EI FIRST · AI NEXT</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      
      <section id="paradox" className="bg-light-surface-subtle border-b border-light-outline-variant py-section-sm lg:py-section-lg">
        <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-2xl">
          
          <div className="max-w-3xl flex flex-col gap-gutter-md">
            <span className="font-mono text-mono-sm text-secondary uppercase">02 · THE PROBLEM</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
              You have AI. But does AI understand your business?
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-muted text-pretty">
              AI-first approaches can create early value. But scaling them across complex business operations becomes difficult when organisational knowledge, business rules and dependencies remain fragmented.
            </p>
          </div>

          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl items-stretch">
            
            <div className="bg-light-surface border border-light-outline-variant rounded-md p-gutter-xl flex flex-col justify-between gap-gutter-lg">
              <div className="flex flex-col gap-gutter-md">
                <div className="flex items-center justify-between gap-gutter-sm border-b border-light-outline-variant pb-gutter-md">
                  <div>
                    <span className="font-mono text-mono-sm text-tertiary block mb-1">OUTSIDE-IN APPROACH</span>
                    <h3 className="font-headline text-headline-md text-primary">Current AI-first deployment</h3>
                  </div>
                  <span className="material-symbols-outlined text-tertiary text-[28px]" aria-hidden="true">layers</span>
                </div>

                <ul className="flex flex-col gap-gutter-sm font-body text-body-md text-light-on-surface-secondary">
                  <li className="flex items-center gap-gutter-sm"><span className="w-1.5 h-1.5 rounded-full bg-tertiary shrink-0"></span>Adopt AI platforms, copilots and foundation models</li>
                  <li className="flex items-center gap-gutter-sm"><span className="w-1.5 h-1.5 rounded-full bg-tertiary shrink-0"></span>Connect raw, unstructured enterprise documents</li>
                  <li className="flex items-center gap-gutter-sm"><span className="w-1.5 h-1.5 rounded-full bg-tertiary shrink-0"></span>Build automation without shared business rules</li>
                  <li className="flex items-center gap-gutter-sm"><span className="w-1.5 h-1.5 rounded-full bg-tertiary shrink-0"></span>Scale workflows atop incomplete business context</li>
                </ul>
              </div>

              
              <div className="bg-light-surface-subtle border border-light-outline-variant rounded p-gutter-md">
                <svg viewBox="0 0 420 110" className="w-full h-auto" role="img" aria-label="AI layer resting on an incomplete foundation">
                  <rect x="20" y="10" width="380" height="36" rx="4" fill="#EAF1FF" stroke="#3977B8" strokeWidth="1.25"></rect>
                  <text x="210" y="33" textAnchor="middle" fill="#14243A" fontFamily="Manrope, sans-serif" fontSize="12" fontWeight="600">AI Platforms · Copilots · Automated Workflows</text>
                  <line x1="80" y1="46" x2="80" y2="66" stroke="#687586" strokeWidth="1.25" strokeDasharray="3 3"></line>
                  <line x1="210" y1="46" x2="210" y2="66" stroke="#687586" strokeWidth="1.25" strokeDasharray="3 3"></line>
                  <line x1="340" y1="46" x2="340" y2="66" stroke="#687586" strokeWidth="1.25" strokeDasharray="3 3"></line>
                  <rect x="20" y="68" width="105" height="28" rx="3" fill="#FFFFFF" stroke="#687586" strokeWidth="1" strokeDasharray="4 3"></rect>
                  <text x="72" y="86" textAnchor="middle" fill="#535F70" fontFamily="IBM Plex Mono, monospace" fontSize="10">SILOED DOCS</text>
                  <rect x="158" y="68" width="105" height="28" rx="3" fill="#FFFFFF" stroke="#687586" strokeWidth="1" strokeDasharray="4 3"></rect>
                  <text x="210" y="86" textAnchor="middle" fill="#535F70" fontFamily="IBM Plex Mono, monospace" fontSize="10">TACIT RULES</text>
                  <rect x="295" y="68" width="105" height="28" rx="3" fill="#FFFFFF" stroke="#687586" strokeWidth="1" strokeDasharray="4 3"></rect>
                  <text x="347" y="86" textAnchor="middle" fill="#535F70" fontFamily="IBM Plex Mono, monospace" fontSize="10">CONTEXT GAPS</text>
                </svg>
              </div>
            </div>

            
            <div className="bg-light-surface border border-light-outline-variant rounded-md p-gutter-xl flex flex-col justify-between gap-gutter-lg">
              <div className="flex flex-col gap-gutter-md">
                <div className="flex items-center justify-between gap-gutter-sm border-b border-light-outline-variant pb-gutter-md">
                  <div>
                    <span className="font-mono text-mono-sm text-secondary block mb-1">THE MISSING PREREQUISITE</span>
                    <h3 className="font-headline text-headline-md text-primary">Unstructured institutional foundation</h3>
                  </div>
                  <span className="material-symbols-outlined text-secondary text-[28px]" aria-hidden="true">foundation</span>
                </div>

                <ul className="flex flex-col gap-gutter-sm font-body text-body-md text-light-on-surface-secondary">
                  <li className="flex items-center gap-gutter-sm"><span className="w-1.5 h-1.5 rounded-full bg-secondary shrink-0"></span>Organisational knowledge scattered across teams</li>
                  <li className="flex items-center gap-gutter-sm"><span className="w-1.5 h-1.5 rounded-full bg-secondary shrink-0"></span>Domain expertise locked in individual memory</li>
                  <li className="flex items-center gap-gutter-sm"><span className="w-1.5 h-1.5 rounded-full bg-secondary shrink-0"></span>Undocumented business rules and exceptions</li>
                  <li className="flex items-center gap-gutter-sm"><span className="w-1.5 h-1.5 rounded-full bg-secondary shrink-0"></span>Implicit relationships across core systems</li>
                </ul>
              </div>

              
              <div className="bg-light-surface-subtle border border-light-outline-variant rounded p-gutter-md">
                <svg viewBox="0 0 420 110" className="w-full h-auto" role="img" aria-label="Fragmented organisational knowledge elements">
                  <rect x="18" y="14" width="112" height="32" rx="4" fill="#FFFFFF" stroke="#687586" strokeWidth="1"></rect>
                  <text x="74" y="34" textAnchor="middle" fill="#14243A" fontFamily="Inter, sans-serif" fontSize="11" fontWeight="500">Domain Expertise</text>
                  <rect x="154" y="24" width="112" height="32" rx="4" fill="#FFFFFF" stroke="#687586" strokeWidth="1"></rect>
                  <text x="210" y="44" textAnchor="middle" fill="#14243A" fontFamily="Inter, sans-serif" fontSize="11" fontWeight="500">Business Rules</text>
                  <rect x="290" y="12" width="112" height="32" rx="4" fill="#FFFFFF" stroke="#687586" strokeWidth="1"></rect>
                  <text x="346" y="32" textAnchor="middle" fill="#14243A" fontFamily="Inter, sans-serif" fontSize="11" fontWeight="500">Process Logic</text>
                  <rect x="44" y="64" width="124" height="32" rx="4" fill="#FFFFFF" stroke="#687586" strokeWidth="1"></rect>
                  <text x="106" y="84" textAnchor="middle" fill="#14243A" fontFamily="Inter, sans-serif" fontSize="11" fontWeight="500">System Logic</text>
                  <rect x="240" y="66" width="136" height="32" rx="4" fill="#FFFFFF" stroke="#687586" strokeWidth="1"></rect>
                  <text x="308" y="86" textAnchor="middle" fill="#14243A" fontFamily="Inter, sans-serif" fontSize="11" fontWeight="500">People Capabilities</text>
                </svg>
              </div>
            </div>
          </div>

          
          <div className="bg-light-surface border border-light-outline-variant rounded-md px-gutter-xl py-gutter-lg flex flex-col md:flex-row md:items-center justify-between gap-gutter-md">
            <p className="font-headline text-headline-sm text-primary text-pretty">
              The challenge is not simply adopting AI. It is building the organisational foundation required to use AI effectively.
            </p>
            <Link to="/understand-ei" className="inline-flex items-center gap-1 font-label text-label-lg text-secondary hover:text-primary shrink-0 transition-colors duration-state-change">
              <span>Explore the AI vs EI Gap</span>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_forward</span>
            </Link>
          </div>
        </div>
      </section>

      
      <section id="foundation" className="bg-light-surface border-b border-light-outline-variant py-section-sm lg:py-section-lg">
        <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-2xl">
          <div className="max-w-3xl flex flex-col gap-gutter-md">
            <span className="font-mono text-mono-sm text-secondary uppercase">03 · THE FOUNDATION</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
              Three foundations. One intelligent enterprise.
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-muted text-pretty">
              Artificial Intelligence is a catalyst. Its impact depends on three foundations—Knowledge, People and Platforms—with Enterprise Intelligence engineered by transforming organisational knowledge into a structured, connected and usable asset.
            </p>
          </div>

          
          <figure className="bg-light-surface-subtle border border-light-outline-variant rounded-lg p-gutter-lg md:p-gutter-2xl">
            <div className="flex flex-col gap-gutter-lg">
              
              <div className="bg-light-surface border border-light-outline-variant rounded-md p-gutter-lg">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-gutter-md mb-gutter-md">
                  <span className="font-mono text-mono-sm text-light-on-surface-muted">ENTERPRISE VALUE · INTENDED OUTCOMES</span>
                  <span className="font-body text-body-sm text-light-on-surface-muted">Sustainable, governed business performance</span>
                </div>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-md">
                  <div className="bg-light-surface-subtle border border-light-outline-variant rounded px-gutter-md py-3 font-label text-label-lg text-primary text-center">Better Decisions</div>
                  <div className="bg-light-surface-subtle border border-light-outline-variant rounded px-gutter-md py-3 font-label text-label-lg text-primary text-center">More Dependable Automation</div>
                  <div className="bg-light-surface-subtle border border-light-outline-variant rounded px-gutter-md py-3 font-label text-label-lg text-primary text-center">Reusable Engineering IP</div>
                  <div className="bg-light-surface-subtle border border-light-outline-variant rounded px-gutter-md py-3 font-label text-label-lg text-primary text-center">Organisational Scalability</div>
                </div>
              </div>

              
              <div className="flex justify-around items-center py-1" aria-hidden="true">
                <span className="material-symbols-outlined text-tertiary text-[24px]">arrow_upward</span>
                <span className="material-symbols-outlined text-tertiary text-[24px]">arrow_upward</span>
                <span className="material-symbols-outlined text-tertiary text-[24px]">arrow_upward</span>
              </div>

              
              <div className="bg-secondary-blue-tint border border-tertiary rounded-md p-gutter-lg">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-md">
                  <div>
                    <span className="font-mono text-mono-sm text-tertiary block mb-1">CATALYST LAYER · NOT A STANDALONE FOUNDATION</span>
                    <h3 className="font-headline text-headline-md text-primary">Artificial Intelligence — The Catalyst</h3>
                  </div>
                  <div className="flex flex-wrap gap-gutter-sm">
                    <span className="px-3 py-1 rounded bg-light-surface border border-tertiary font-mono text-mono-sm text-tertiary">Reasoning</span>
                    <span className="px-3 py-1 rounded bg-light-surface border border-tertiary font-mono text-mono-sm text-tertiary">Prediction</span>
                    <span className="px-3 py-1 rounded bg-light-surface border border-tertiary font-mono text-mono-sm text-tertiary">Generation</span>
                    <span className="px-3 py-1 rounded bg-light-surface border border-tertiary font-mono text-mono-sm text-tertiary">Automation</span>
                    <span className="px-3 py-1 rounded bg-light-surface border border-tertiary font-mono text-mono-sm text-tertiary">Orchestration</span>
                  </div>
                </div>
              </div>

              
              <div className="grid grid-cols-3 gap-gutter-lg text-center py-1" aria-hidden="true">
                <div className="flex justify-center"><span className="material-symbols-outlined text-secondary text-[24px]">arrow_upward</span></div>
                <div className="flex justify-center"><span className="material-symbols-outlined text-secondary text-[24px]">arrow_upward</span></div>
                <div className="flex justify-center"><span className="material-symbols-outlined text-secondary text-[24px]">arrow_upward</span></div>
              </div>

              
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg items-stretch">
                
                <div className="bg-dark-surface text-dark-on-surface rounded-md p-gutter-xl flex flex-col justify-between gap-gutter-md border-t-4 border-accent-teal">
                  <div className="flex flex-col gap-gutter-md">
                    <div>
                      <span className="font-mono text-mono-sm text-accent-teal block mb-1">FOUNDATION 01</span>
                      <h3 className="font-headline text-headline-sm text-dark-on-surface">Knowledge</h3>
                    </div>
                    <p className="font-body text-body-sm text-dark-on-surface-muted">
                      The organisation's intellectual capital, business rules, processes and institutional memory.
                    </p>
                  </div>
                  <div className="bg-dark-surface-elevated border border-accent-teal rounded px-gutter-md py-3">
                    <span className="font-mono text-mono-xs text-accent-teal block mb-0.5">ENGINEERED CAPABILITY</span>
                    <span className="font-label text-label-md text-dark-on-surface">Transformed into Enterprise Intelligence</span>
                  </div>
                </div>

                
                <div className="bg-light-surface border border-light-outline-variant rounded-md p-gutter-xl flex flex-col justify-between gap-gutter-md border-t-4 border-primary">
                  <div className="flex flex-col gap-gutter-md">
                    <div>
                      <span className="font-mono text-mono-sm text-secondary block mb-1">FOUNDATION 02</span>
                      <h3 className="font-headline text-headline-sm text-primary">People</h3>
                    </div>
                    <p className="font-body text-body-sm text-light-on-surface-muted">
                      The capability to understand, model and engineer complex systems—moving beyond basic AI tool usage.
                    </p>
                  </div>
                  <Link to="/people-transformation" className="inline-flex items-center gap-1 font-label text-label-md text-secondary hover:text-primary transition-colors duration-state-change">
                    <span>Explore People Transformation</span>
                    <span className="material-symbols-outlined text-[16px]" aria-hidden="true">arrow_forward</span>
                  </Link>
                </div>

                
                <div className="bg-light-surface border border-light-outline-variant rounded-md p-gutter-xl flex flex-col justify-between gap-gutter-md border-t-4 border-primary">
                  <div className="flex flex-col gap-gutter-md">
                    <div>
                      <span className="font-mono text-mono-sm text-secondary block mb-1">FOUNDATION 03</span>
                      <h3 className="font-headline text-headline-sm text-primary">Platforms</h3>
                    </div>
                    <p className="font-body text-body-sm text-light-on-surface-muted">
                      The technology architecture, integration, governance and AI platforms required to operationalise intelligence at scale.
                    </p>
                  </div>
                  <Link to="/engineer-ei" className="inline-flex items-center gap-1 font-label text-label-md text-secondary hover:text-primary transition-colors duration-state-change">
                    <span>Explore Engineer EI</span>
                    <span className="material-symbols-outlined text-[16px]" aria-hidden="true">arrow_forward</span>
                  </Link>
                </div>
              </div>
            </div>

            <figcaption className="mt-gutter-lg pt-gutter-md border-t border-light-outline-variant flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm">
              <span className="font-body text-body-sm text-light-on-surface-secondary">
                AI amplifies organisational capability. Enterprise Intelligence provides the knowledge foundation.
              </span>
              <span className="font-mono text-mono-sm text-light-on-surface-muted shrink-0">FIG 02 · EI FOUNDATION MODEL</span>
            </figcaption>
          </figure>
        </div>
      </section>

      
      <section id="hidden-intelligence" className="bg-light-surface-subtle border-b border-light-outline-variant py-section-sm lg:py-section-lg">
        <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-2xl">
          <div className="max-w-3xl flex flex-col gap-gutter-md">
            <span className="font-mono text-mono-sm text-secondary uppercase">04 · WHERE INTELLIGENCE LIVES</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
              Your organisation knows more than its systems can tell you.
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-muted text-pretty">
              Decades of domain expertise and operational wisdom already exist inside your business—scattered across five sources that are rarely connected or structured for reuse.
            </p>
          </div>

          
          <figure className="bg-light-surface border border-light-outline-variant rounded-lg p-gutter-lg md:p-gutter-2xl">
            <div className="mb-gutter-lg pb-gutter-md border-b border-light-outline-variant flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm">
              <p className="font-headline text-headline-sm text-primary">Scattered organisational knowledge → Structured Enterprise Intelligence.</p>
              <span className="font-mono text-mono-xs text-secondary shrink-0">5 SOURCES → 1 ASSET</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
              
              <div className="lg:col-span-5 flex flex-col gap-gutter-xs">
                <div className="border border-light-outline-variant bg-light-surface-subtle rounded px-gutter-md py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-0.5 sm:gap-gutter-md">
                  <div className="flex items-center gap-gutter-sm">
                    <span className="material-symbols-outlined text-primary text-[18px]" aria-hidden="true">groups</span>
                    <h3 className="font-headline text-label-lg text-primary">1. People</h3>
                  </div>
                  <span className="font-body text-body-sm text-light-on-surface-muted sm:text-right pl-6 sm:pl-0">Domain experts &amp; leaders</span>
                </div>

                <div className="border border-light-outline-variant bg-light-surface-subtle rounded px-gutter-md py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-0.5 sm:gap-gutter-md">
                  <div className="flex items-center gap-gutter-sm">
                    <span className="material-symbols-outlined text-primary text-[18px]" aria-hidden="true">description</span>
                    <h3 className="font-headline text-label-lg text-primary">2. Documents</h3>
                  </div>
                  <span className="font-body text-body-sm text-light-on-surface-muted sm:text-right pl-6 sm:pl-0">Policies, manuals &amp; specs</span>
                </div>

                <div className="border border-light-outline-variant bg-light-surface-subtle rounded px-gutter-md py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-0.5 sm:gap-gutter-md">
                  <div className="flex items-center gap-gutter-sm">
                    <span className="material-symbols-outlined text-primary text-[18px]" aria-hidden="true">account_tree</span>
                    <h3 className="font-headline text-label-lg text-primary">3. Processes</h3>
                  </div>
                  <span className="font-body text-body-sm text-light-on-surface-muted sm:text-right pl-6 sm:pl-0">Workflows &amp; decision rules</span>
                </div>

                <div className="border border-light-outline-variant bg-light-surface-subtle rounded px-gutter-md py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-0.5 sm:gap-gutter-md">
                  <div className="flex items-center gap-gutter-sm">
                    <span className="material-symbols-outlined text-primary text-[18px]" aria-hidden="true">dns</span>
                    <h3 className="font-headline text-label-lg text-primary">4. Systems</h3>
                  </div>
                  <span className="font-body text-body-sm text-light-on-surface-muted sm:text-right pl-6 sm:pl-0">Core apps &amp; platforms</span>
                </div>

                <div className="border border-light-outline-variant bg-light-surface-subtle rounded px-gutter-md py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-0.5 sm:gap-gutter-md">
                  <div className="flex items-center gap-gutter-sm">
                    <span className="material-symbols-outlined text-primary text-[18px]" aria-hidden="true">code_blocks</span>
                    <h3 className="font-headline text-label-lg text-primary">5. Engineering Artefacts</h3>
                  </div>
                  <span className="font-body text-body-sm text-light-on-surface-muted sm:text-right pl-6 sm:pl-0">Architectures &amp; code</span>
                </div>
              </div>

              
              <div className="lg:col-span-2 flex flex-col items-center justify-center gap-gutter-sm py-gutter-sm">
                <span className="font-mono text-mono-sm text-secondary text-center">DISCOVER<br />STRUCTURE<br />OPERATIONALISE</span>
                <span className="material-symbols-outlined text-secondary text-[32px] lg:hidden" aria-hidden="true">arrow_downward</span>
                <span className="material-symbols-outlined text-secondary text-[32px] hidden lg:inline-block" aria-hidden="true">arrow_forward</span>
              </div>

              
              <div className="lg:col-span-5 bg-dark-surface text-dark-on-surface rounded-md p-gutter-xl flex flex-col gap-gutter-md border border-dark-outline">
                <div>
                  <span className="font-mono text-mono-sm text-accent-teal block mb-1">ENGINEERED KNOWLEDGE ASSET</span>
                  <h3 className="font-headline text-headline-md text-dark-on-surface">Structured Enterprise Intelligence</h3>
                </div>

                <ul className="flex flex-col gap-gutter-sm font-body text-body-sm text-dark-on-surface-muted">
                  <li className="flex items-center gap-gutter-sm"><span className="w-1.5 h-1.5 rounded-full bg-accent-teal shrink-0"></span>Shared business definitions and explicit rules</li>
                  <li className="flex items-center gap-gutter-sm"><span className="w-1.5 h-1.5 rounded-full bg-accent-teal shrink-0"></span>Connected view across processes and systems</li>
                  <li className="flex items-center gap-gutter-sm"><span className="w-1.5 h-1.5 rounded-full bg-accent-teal shrink-0"></span>Governed and reusable by both people and AI</li>
                </ul>

                <p className="font-body text-body-sm text-dark-on-surface border-t border-dark-outline pt-gutter-md">
                  Organisations rarely lack knowledge. They lack a systematic way to turn it into a shared asset.
                </p>
              </div>
            </div>
            <figcaption className="mt-gutter-lg pt-gutter-md border-t border-light-outline-variant flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm text-light-on-surface-muted font-mono text-mono-sm">
              <span>FIG 03 · FROM SCATTERED SOURCES TO ENTERPRISE INTELLIGENCE</span>
              <Link to="/science-behind-ei" className="inline-flex items-center gap-1 font-label text-label-md text-secondary hover:text-primary transition-colors duration-state-change">
                <span>Why capturing this knowledge is hard</span>
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">arrow_forward</span>
              </Link>
            </figcaption>
          </figure>
        </div>
      </section>

      
      <section id="engineering" className="bg-light-surface border-b border-light-outline-variant py-section-sm lg:py-section-lg">
        <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-2xl">
          <div className="max-w-3xl flex flex-col gap-gutter-md">
            <span className="font-mono text-mono-sm text-secondary uppercase">05 · WHAT WE ENGINEER</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
              From scattered knowledge to Enterprise Intelligence.
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-muted text-pretty">
              EIH works with your teams in three clear stages—turning institutional knowledge into a structured foundation that people and AI can rely on.
            </p>
          </div>

          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg items-stretch">
            <div className="bg-light-surface-subtle border border-light-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between">
                <span className="font-mono text-mono-sm text-secondary">01 · DISCOVER</span>
                <span className="material-symbols-outlined text-secondary text-[24px]" aria-hidden="true">search</span>
              </div>
              <h3 className="font-headline text-headline-md text-primary">Discover</h3>
              <p className="font-body text-body-md text-light-on-surface-muted text-pretty">
                Surface the critical domain knowledge, business rules and system logic currently held across key experts, documents and workflows.
              </p>
            </div>

            <div className="bg-accent-teal-tint border border-secondary rounded-md p-gutter-xl flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between">
                <span className="font-mono text-mono-sm text-secondary">02 · STRUCTURE</span>
                <span className="material-symbols-outlined text-secondary text-[24px]" aria-hidden="true">schema</span>
              </div>
              <h3 className="font-headline text-headline-md text-primary">Structure</h3>
              <p className="font-body text-body-md text-light-on-surface-secondary text-pretty">
                Organise concepts, relationships, constraints and decision logic into a clear, connected and governed representation of how your business works.
              </p>
            </div>

            <div className="bg-dark-surface text-dark-on-surface rounded-md p-gutter-xl flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between">
                <span className="font-mono text-mono-sm text-accent-teal">03 · OPERATIONALISE</span>
                <span className="material-symbols-outlined text-accent-teal text-[24px]" aria-hidden="true">deployed_code</span>
              </div>
              <h3 className="font-headline text-headline-md text-dark-on-surface">Operationalise</h3>
              <p className="font-body text-body-md text-dark-on-surface-muted text-pretty">
                Make Enterprise Intelligence accessible across teams, platforms and AI workflows—supported by the engineering capability to sustain it.
              </p>
            </div>
          </div>

          
          <div className="bg-light-surface-subtle border border-light-outline-variant rounded-lg p-gutter-xl flex flex-col gap-gutter-lg">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm border-b border-light-outline-variant pb-gutter-md">
              <div>
                <span className="font-mono text-mono-sm text-secondary block mb-1">TECHNICAL DEPTH ON DEMAND</span>
                <h3 className="font-headline text-headline-sm text-primary">Explore the thinking and engineering behind EIH</h3>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
              <Link to="/science-behind-ei" className="group bg-light-surface border border-light-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md hover:border-secondary transition-colors duration-state-change">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-mono text-mono-xs text-secondary">THE SCIENCE</span>
                  <h4 className="font-headline text-headline-sm text-primary group-hover:text-secondary transition-colors duration-state-change">The Science Behind EI</h4>
                  <p className="font-body text-body-sm text-light-on-surface-muted">Why capturing and modelling organisational knowledge is a distinct engineering challenge.</p>
                </div>
                <span className="inline-flex items-center gap-1 font-label text-label-md text-secondary">Read more <span className="material-symbols-outlined text-[16px]" aria-hidden="true">arrow_forward</span></span>
              </Link>

              <Link to="/structured-context-engineering" className="group bg-light-surface border border-light-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md hover:border-secondary transition-colors duration-state-change">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-mono text-mono-xs text-secondary">THE METHODOLOGY</span>
                  <h4 className="font-headline text-headline-sm text-primary group-hover:text-secondary transition-colors duration-state-change">Structured Context Engineering</h4>
                  <p className="font-body text-body-sm text-light-on-surface-muted">How EIH systematically extracts, models, validates and governs enterprise context.</p>
                </div>
                <span className="inline-flex items-center gap-1 font-label text-label-md text-secondary">Read more <span className="material-symbols-outlined text-[16px]" aria-hidden="true">arrow_forward</span></span>
              </Link>

              <Link to="/people-transformation" className="group bg-light-surface border border-light-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md hover:border-secondary transition-colors duration-state-change">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-mono text-mono-xs text-secondary">THE CAPABILITY</span>
                  <h4 className="font-headline text-headline-sm text-primary group-hover:text-secondary transition-colors duration-state-change">People Transformation</h4>
                  <p className="font-body text-body-sm text-light-on-surface-muted">Developing systems thinking and AI-era engineering capability across your organisation.</p>
                </div>
                <span className="inline-flex items-center gap-1 font-label text-label-md text-secondary">Read more <span className="material-symbols-outlined text-[16px]" aria-hidden="true">arrow_forward</span></span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      
      <section id="outcomes" className="bg-light-surface-subtle border-b border-light-outline-variant py-section-sm lg:py-section-lg">
        <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-2xl">
          <div className="max-w-3xl flex flex-col gap-gutter-md">
            <span className="font-mono text-mono-sm text-secondary uppercase">06 · THE VALUE</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
              What becomes possible?
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-muted text-pretty">
              When organisational intelligence becomes structured and reusable, your business builds on what it already knows rather than repeatedly rediscovering it.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
            
            <article className="bg-light-surface border border-light-outline-variant rounded-md p-gutter-xl flex flex-col justify-between gap-gutter-md h-full">
              <header className="flex items-start justify-between gap-gutter-md">
                <div>
                  <span className="font-mono text-mono-sm text-secondary block mb-1">OUTCOME 01</span>
                  <h3 className="font-headline text-headline-md text-primary">Better Decisions</h3>
                </div>
                <span className="material-symbols-outlined text-secondary text-[28px]" aria-hidden="true">analytics</span>
              </header>
              <p className="font-body text-body-md text-light-on-surface-muted text-pretty">
                Support executive and operational decisions with direct access to structured organisational knowledge, explicit business rules and traceable evidence.
              </p>
            </article>

            
            <article className="bg-light-surface border border-light-outline-variant rounded-md p-gutter-xl flex flex-col justify-between gap-gutter-md h-full">
              <header className="flex items-start justify-between gap-gutter-md">
                <div>
                  <span className="font-mono text-mono-sm text-secondary block mb-1">OUTCOME 02</span>
                  <h3 className="font-headline text-headline-md text-primary">More Dependable Automation</h3>
                </div>
                <span className="material-symbols-outlined text-secondary text-[28px]" aria-hidden="true">precision_manufacturing</span>
              </header>
              <p className="font-body text-body-md text-light-on-surface-muted text-pretty">
                Ground AI and automated workflows in governed business context and rules rather than isolated prompts and fragmented documents.
              </p>
            </article>

            
            <article className="bg-light-surface border border-light-outline-variant rounded-md p-gutter-xl flex flex-col justify-between gap-gutter-md h-full">
              <header className="flex items-start justify-between gap-gutter-md">
                <div>
                  <span className="font-mono text-mono-sm text-secondary block mb-1">OUTCOME 03</span>
                  <h3 className="font-headline text-headline-md text-primary">Reusable Engineering IP</h3>
                </div>
                <span className="material-symbols-outlined text-secondary text-[28px]" aria-hidden="true">architecture</span>
              </header>
              <p className="font-body text-body-md text-light-on-surface-muted text-pretty">
                Preserve and reuse domain knowledge, architectural decisions and solution patterns across teams and initiatives.
              </p>
            </article>

            
            <article className="bg-light-surface border border-light-outline-variant rounded-md p-gutter-xl flex flex-col justify-between gap-gutter-md h-full">
              <header className="flex items-start justify-between gap-gutter-md">
                <div>
                  <span className="font-mono text-mono-sm text-secondary block mb-1">OUTCOME 04</span>
                  <h3 className="font-headline text-headline-md text-primary">Organisational Scalability</h3>
                </div>
                <span className="material-symbols-outlined text-secondary text-[28px]" aria-hidden="true">hub</span>
              </header>
              <p className="font-body text-body-md text-light-on-surface-muted text-pretty">
                Reduce over-reliance on individual experts and make institutional knowledge consistently accessible across the enterprise.
              </p>
            </article>
          </div>
        </div>
      </section>

      
      <section id="closing" className="bg-dark-surface text-dark-on-surface py-section-sm lg:py-section-lg">
        <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin">
          <div className="max-w-3xl flex flex-col gap-gutter-lg">
            <span className="font-mono text-mono-sm text-accent-teal uppercase">07 · EXECUTIVE REFLECTION</span>

            <h2 className="font-headline text-headline-lg-mobile md:text-display-lg text-dark-on-surface text-balance">
              Before investing further in AI, examine the intelligence behind your organisation.
            </h2>

            <p className="font-headline text-headline-md text-accent-teal text-balance">
              How much of your organisation's intelligence is actually available to your people, systems and AI?
            </p>

            <p className="font-body text-body-lg text-dark-on-surface-muted text-pretty">
              Enterprise Intelligence Hub helps organisations discover, structure and operationalise their institutional knowledge, develop engineering-minded teams and build the foundation for meaningful AI adoption.
            </p>

            <div className="border-l-2 border-accent-teal pl-gutter-md py-1">
              <p className="font-headline text-headline-sm text-dark-on-surface">EI First. AI Next.</p>
              <p className="font-body text-body-md text-dark-on-surface-muted">Enterprise Intelligence is the Foundation. AI is the Catalyst.</p>
            </div>

            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
              <Link to="/start-a-conversation" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-accent-teal-dark text-on-secondary font-label text-label-lg hover:bg-accent-teal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-teal transition-colors duration-state-change">
                <span>Start a Conversation</span>
              </Link>

              <Link to="/understand-ei" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded border border-dark-outline bg-dark-surface-elevated text-dark-on-surface font-label text-label-lg hover:border-accent-teal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-teal transition-colors duration-state-change">
                <span>Understand Enterprise Intelligence</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}
