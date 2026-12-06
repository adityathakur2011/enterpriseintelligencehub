import { Link } from 'react-router-dom';

export default function ScienceBehindEIPage() {
  return (
    <main id="top" className="flex-1">

      
      <section className="bg-light-surface border-b border-light-outline-variant py-section-sm lg:py-section-lg">
        <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          
          <nav aria-label="Breadcrumb" className="flex items-center gap-gutter-xs font-mono text-mono-sm text-light-on-surface-muted">
            <Link to="/" className="hover:text-secondary">Home</Link>
            <span aria-hidden="true">/</span>
            <span className="text-primary">The Science Behind EI</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-2xl items-center">
            
            <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
              <div className="flex items-center gap-gutter-sm">
                <span role="status" className="inline-flex items-center px-2.5 py-1 rounded-sm bg-light-surface-subtle border border-light-outline-variant text-light-on-surface-muted font-mono text-mono-sm">
                  <span>THE SCIENCE BEHIND EI · SIX CHALLENGES</span>
                </span>
              </div>

              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-primary text-balance">Why AI Needs More Than Data. It Needs to Understand Your Enterprise.</h1>

              <div className="flex flex-col gap-gutter-md max-w-prose">
                <p className="font-body text-body-lg text-light-on-surface-secondary text-pretty">
                  AI can reason, generate and automate. But applying those capabilities to a complex organisation requires an understanding of its domain, processes, business rules, dependencies and decisions.
                </p>
                <p className="font-body text-body-md text-light-on-surface-muted text-pretty">
                  That understanding cannot be assumed. It must be engineered.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
                <a href="#challenge-01" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-charcoal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-teal transition-colors duration-state-change">
                  <span>Follow the Six-Part Argument</span>
                </a>

                <Link to="/engineer-ei" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded border border-light-outline-variant bg-light-surface text-light-on-surface font-label text-label-lg hover:bg-light-surface-subtle hover:border-light-outline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-teal transition-colors duration-state-change">
                  <span>Explore Engineering EI</span>
                </Link>
              </div>
            </div>

            
            <div className="lg:col-span-6">
              <figure className="bg-light-surface-subtle border border-light-outline-variant rounded-lg p-gutter-lg md:p-gutter-xl">
                
                <svg viewBox="0 0 560 320" className="hidden md:block w-full h-auto" role="img" aria-labelledby="science-hero-title">
                  <title id="science-hero-title">Diagram showing fragmented organisational knowledge engineered into Enterprise Intelligence, which grounds AI systems</title>
                  <defs>
                    <pattern id="sci-grid" width="24" height="24" patternunits="userSpaceOnUse">
                      <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#E7EBF0" strokeWidth="0.75"></path>
                    </pattern>
                  </defs>
                  <rect width="560" height="320" fill="url(#sci-grid)" rx="6"></rect>

                  
                  <rect x="24" y="34" width="144" height="252" rx="6" fill="#FFFFFF" stroke="#687586" strokeWidth="1.25" strokeDasharray="4 3"></rect>
                  <text x="96" y="58" textAnchor="middle" fill="#535F70" fontFamily="IBM Plex Mono, monospace" fontSize="10" fontWeight="500">FRAGMENTED</text>
                  <rect x="38" y="74" width="116" height="34" rx="4" fill="#F7F8FA" stroke="#E7EBF0"></rect>
                  <text x="96" y="95" textAnchor="middle" fill="#14243A" fontFamily="Inter, sans-serif" fontSize="11">People &amp; Tacit Rules</text>
                  <rect x="38" y="118" width="116" height="34" rx="4" fill="#F7F8FA" stroke="#E7EBF0"></rect>
                  <text x="96" y="139" textAnchor="middle" fill="#14243A" fontFamily="Inter, sans-serif" fontSize="11">Docs &amp; Processes</text>
                  <rect x="38" y="162" width="116" height="34" rx="4" fill="#F7F8FA" stroke="#E7EBF0"></rect>
                  <text x="96" y="183" textAnchor="middle" fill="#14243A" fontFamily="Inter, sans-serif" fontSize="11">Systems &amp; Code</text>
                  <rect x="38" y="206" width="116" height="34" rx="4" fill="#F7F8FA" stroke="#E7EBF0"></rect>
                  <text x="96" y="227" textAnchor="middle" fill="#14243A" fontFamily="Inter, sans-serif" fontSize="11">Hidden Decisions</text>

                  
                  <line x1="172" y1="160" x2="204" y2="160" stroke="#16A6A1" strokeWidth="2"></line>
                  <polygon points="210,160 200,155 200,165" fill="#16A6A1"></polygon>

                  
                  <rect x="214" y="54" width="160" height="212" rx="6" fill="#14243A"></rect>
                  <text x="294" y="82" textAnchor="middle" fill="#16A6A1" fontFamily="IBM Plex Mono, monospace" fontSize="10" fontWeight="500">ENGINEERED ASSET</text>
                  <text x="294" y="106" textAnchor="middle" fill="#FFFFFF" fontFamily="Manrope, sans-serif" fontSize="14" fontWeight="700">Enterprise</text>
                  <text x="294" y="124" textAnchor="middle" fill="#FFFFFF" fontFamily="Manrope, sans-serif" fontSize="14" fontWeight="700">Intelligence</text>
                  <line x1="234" y1="142" x2="354" y2="142" stroke="#38475F" strokeWidth="1"></line>
                  <text x="294" y="164" textAnchor="middle" fill="#BAC8DB" fontFamily="Inter, sans-serif" fontSize="11">Explicit Concepts</text>
                  <text x="294" y="184" textAnchor="middle" fill="#BAC8DB" fontFamily="Inter, sans-serif" fontSize="11">Connected Rules</text>
                  <text x="294" y="204" textAnchor="middle" fill="#BAC8DB" fontFamily="Inter, sans-serif" fontSize="11">System Dependencies</text>
                  <text x="294" y="224" textAnchor="middle" fill="#BAC8DB" fontFamily="Inter, sans-serif" fontSize="11">Governed Context</text>

                  
                  <line x1="378" y1="160" x2="410" y2="160" stroke="#3977B8" strokeWidth="2"></line>
                  <polygon points="416,160 406,155 406,165" fill="#3977B8"></polygon>

                  
                  <rect x="420" y="74" width="116" height="172" rx="6" fill="#EAF1FF" stroke="#3977B8" strokeWidth="1.5"></rect>
                  <text x="478" y="102" textAnchor="middle" fill="#1A61A0" fontFamily="IBM Plex Mono, monospace" fontSize="10" fontWeight="500">CATALYST</text>
                  <text x="478" y="128" textAnchor="middle" fill="#14243A" fontFamily="Manrope, sans-serif" fontSize="14" fontWeight="700">AI Systems</text>
                  <text x="478" y="156" textAnchor="middle" fill="#202B38" fontFamily="Inter, sans-serif" fontSize="11">Reasoning</text>
                  <text x="478" y="176" textAnchor="middle" fill="#202B38" fontFamily="Inter, sans-serif" fontSize="11">Scenario Search</text>
                  <text x="478" y="196" textAnchor="middle" fill="#202B38" fontFamily="Inter, sans-serif" fontSize="11">Decision Support</text>
                  <text x="478" y="216" textAnchor="middle" fill="#202B38" fontFamily="Inter, sans-serif" fontSize="11">Automation</text>
                </svg>

                
                <div className="md:hidden flex flex-col gap-gutter-sm">
                  <div className="bg-light-surface border border-light-outline-variant rounded p-gutter-md">
                    <span className="font-mono text-mono-xs text-light-on-surface-muted block mb-0.5">01 · STARTING POINT</span>
                    <p className="font-headline text-label-lg text-primary">Fragmented Organisational Knowledge</p>
                    <p className="font-body text-body-sm text-light-on-surface-muted">People, documents, processes, systems and hidden decisions</p>
                  </div>
                  <div className="flex justify-center" aria-hidden="true"><span className="material-symbols-outlined text-secondary text-[20px]">arrow_downward</span></div>
                  <div className="bg-dark-surface text-dark-on-surface rounded p-gutter-md">
                    <span className="font-mono text-mono-xs text-accent-teal block mb-0.5">02 · ENGINEERED ASSET</span>
                    <p className="font-headline text-label-lg text-dark-on-surface">Enterprise Intelligence</p>
                    <p className="font-body text-body-sm text-dark-on-surface-muted">Explicit concepts, connected rules, dependencies and governed context</p>
                  </div>
                  <div className="flex justify-center" aria-hidden="true"><span className="material-symbols-outlined text-tertiary text-[20px]">arrow_downward</span></div>
                  <div className="bg-secondary-blue-tint border border-tertiary rounded p-gutter-md">
                    <span className="font-mono text-mono-xs text-tertiary block mb-0.5">03 · CATALYST</span>
                    <p className="font-headline text-label-lg text-primary">AI &amp; Agentic Systems</p>
                    <p className="font-body text-body-sm text-light-on-surface-secondary">Grounded reasoning, decision support and dependable automation</p>
                  </div>
                </div>

                <figcaption className="mt-gutter-md flex items-center justify-between gap-gutter-md text-light-on-surface-muted font-mono text-mono-sm">
                  <span>FIG 01 · ONE CONNECTED ARGUMENT</span>
                  <span className="hidden sm:inline">SIX CHALLENGES</span>
                </figcaption>
              </figure>
            </div>
          </div>

          
          <div className="bg-light-surface-subtle border border-light-outline-variant rounded-md p-gutter-md">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-gutter-sm">
              <a href="#challenge-01" className="bg-light-surface border border-light-outline-variant rounded px-3 py-2 hover:border-secondary transition-colors duration-state-change">
                <span className="font-mono text-mono-xs text-secondary block">01</span>
                <span className="font-label text-label-md text-primary">Single Frame of Vision</span>
              </a>
              <a href="#challenge-02" className="bg-light-surface border border-light-outline-variant rounded px-3 py-2 hover:border-secondary transition-colors duration-state-change">
                <span className="font-mono text-mono-xs text-secondary block">02</span>
                <span className="font-label text-label-md text-primary">Combinatorial Complexity</span>
              </a>
              <a href="#challenge-03" className="bg-light-surface border border-light-outline-variant rounded px-3 py-2 hover:border-secondary transition-colors duration-state-change">
                <span className="font-mono text-mono-xs text-secondary block">03</span>
                <span className="font-label text-label-md text-primary">The IP Paradox</span>
              </a>
              <a href="#challenge-04" className="bg-light-surface border border-light-outline-variant rounded px-3 py-2 hover:border-secondary transition-colors duration-state-change">
                <span className="font-mono text-mono-xs text-secondary block">04</span>
                <span className="font-label text-label-md text-primary">Context Extraction</span>
              </a>
              <a href="#challenge-05" className="bg-light-surface border border-light-outline-variant rounded px-3 py-2 hover:border-secondary transition-colors duration-state-change">
                <span className="font-mono text-mono-xs text-secondary block">05</span>
                <span className="font-label text-label-md text-primary">Context Modelling</span>
              </a>
              <a href="#challenge-06" className="bg-light-surface border border-light-outline-variant rounded px-3 py-2 hover:border-secondary transition-colors duration-state-change">
                <span className="font-mono text-mono-xs text-secondary block">06</span>
                <span className="font-label text-label-md text-primary">Structured Context</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      
      <section id="challenge-01" className="bg-light-surface-subtle border-b border-light-outline-variant py-section-sm lg:py-section-lg">
        <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-2xl items-start">
            
            <div className="lg:col-span-6 flex flex-col gap-gutter-md">
              <span className="font-mono text-mono-sm text-secondary uppercase">01 · HUMAN COGNITIVE LIMITS</span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
                No individual can hold an entire complex system in view.
              </h2>
              <p className="font-body text-body-lg text-light-on-surface-secondary text-pretty">
                An experienced professional may understand a large part of a system through years of work. Yet human attention and working memory operate within a limited frame: focusing on one part pushes other dependencies and behaviours outside immediate attention.
              </p>

              
              <div className="bg-light-surface border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-xs">
                <span className="font-mono text-mono-xs text-secondary">REAL-WORLD EXAMPLE · OIL WELL COMMISSIONING</span>
                <p className="font-body text-body-md text-light-on-surface-muted text-pretty">
                  Consider an experienced oil-industry foreman commissioning an oil well. He understands the operation deeply, yet cannot be expected to recall and articulate every relationship, safety dependency, and edge-case scenario simultaneously. The limit is human cognition—not the person's expertise.
                </p>
              </div>

              
              <div className="bg-accent-teal-tint border border-secondary rounded-md p-gutter-lg">
                <span className="font-mono text-mono-xs text-secondary block mb-1">BUSINESS IMPLICATION</span>
                <p className="font-body text-body-md text-primary font-medium text-pretty">
                  Enterprise knowledge cannot depend exclusively on what individuals can remember or explain in the moment. It must be externalised into explicit models.
                </p>
              </div>
            </div>

            
            <div className="lg:col-span-6">
              <figure className="bg-light-surface border border-light-outline-variant rounded-lg p-gutter-lg md:p-gutter-xl">
                
                <svg viewBox="0 0 520 340" className="hidden sm:block w-full h-auto" role="img" aria-labelledby="frame-vision-title">
                  <title id="frame-vision-title">A complex system of interconnected nodes with a single highlighted viewing window showing only a small subset at one time</title>
                  <rect width="520" height="340" fill="#F7F8FA" rx="6"></rect>

                  
                  <g stroke="#CBD5E1" strokeWidth="1.25">
                    <line x1="80" y1="60" x2="180" y2="110"></line><line x1="80" y1="60" x2="90" y2="170"></line>
                    <line x1="90" y1="170" x2="180" y2="110"></line><line x1="90" y1="170" x2="110" y2="270"></line>
                    <line x1="110" y1="270" x2="230" y2="250"></line><line x1="230" y1="250" x2="340" y2="270"></line>
                    <line x1="340" y1="270" x2="430" y2="220"></line><line x1="430" y1="220" x2="420" y2="110"></line>
                    <line x1="420" y1="110" x2="320" y2="65"></line><line x1="320" y1="65" x2="180" y2="110"></line>
                  </g>
                  <g fill="#E7EBF0" stroke="#94A3B8" strokeWidth="1">
                    <circle cx="80" cy="60" r="18"></circle><circle cx="90" cy="170" r="18"></circle>
                    <circle cx="110" cy="270" r="18"></circle><circle cx="230" cy="250" r="18"></circle>
                    <circle cx="340" cy="270" r="18"></circle><circle cx="430" cy="220" r="18"></circle>
                    <circle cx="420" cy="110" r="18"></circle><circle cx="320" cy="65" r="18"></circle>
                  </g>
                  <text x="80" y="64" textAnchor="middle" fill="#687586" fontFamily="IBM Plex Mono, monospace" fontSize="9">VALVE</text>
                  <text x="90" y="174" textAnchor="middle" fill="#687586" fontFamily="IBM Plex Mono, monospace" fontSize="9">SAFETY</text>
                  <text x="110" y="274" textAnchor="middle" fill="#687586" fontFamily="IBM Plex Mono, monospace" fontSize="9">SENSOR</text>
                  <text x="230" y="254" textAnchor="middle" fill="#687586" fontFamily="IBM Plex Mono, monospace" fontSize="9">PERMIT</text>
                  <text x="340" y="274" textAnchor="middle" fill="#687586" fontFamily="IBM Plex Mono, monospace" fontSize="9">CREW</text>
                  <text x="430" y="224" textAnchor="middle" fill="#687586" fontFamily="IBM Plex Mono, monospace" fontSize="9">LOG</text>
                  <text x="420" y="114" textAnchor="middle" fill="#687586" fontFamily="IBM Plex Mono, monospace" fontSize="9">TEST</text>
                  <text x="320" y="69" textAnchor="middle" fill="#687586" fontFamily="IBM Plex Mono, monospace" fontSize="9">RULE</text>

                  
                  <rect x="148" y="84" width="212" height="126" rx="8" fill="#FFFFFF" fillOpacity="0.94" stroke="#16A6A1" strokeWidth="2.5"></rect>
                  <text x="162" y="106" fill="#006A66" fontFamily="IBM Plex Mono, monospace" fontSize="10" fontWeight="500">SINGLE FRAME OF VISION</text>
                  <line x1="205" y1="150" x2="305" y2="150" stroke="#14243A" strokeWidth="2"></line>
                  <circle cx="205" cy="150" r="24" fill="#14243A"></circle>
                  <text x="205" y="154" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="10" fontWeight="600">Step A</text>
                  <circle cx="305" cy="150" r="24" fill="#16A6A1"></circle>
                  <text x="305" y="154" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="10" fontWeight="600">Step B</text>
                  <text x="254" y="195" textAnchor="middle" fill="#535F70" fontFamily="Inter, sans-serif" fontSize="11">Only immediate relationships stay in focus</text>
                </svg>

                
                <div className="sm:hidden flex flex-col gap-gutter-sm">
                  <div className="bg-light-surface-subtle border border-secondary rounded p-gutter-md">
                    <span className="font-mono text-mono-xs text-secondary block mb-1">IN IMMEDIATE ATTENTION</span>
                    <p className="font-headline text-label-lg text-primary">Step A → Step B</p>
                    <p className="font-body text-body-sm text-light-on-surface-secondary">Only a small slice of the system fits in working memory at once.</p>
                  </div>
                  <div className="bg-light-surface-subtle border border-light-outline-variant rounded p-gutter-md">
                    <span className="font-mono text-mono-xs text-light-on-surface-muted block mb-1">OUTSIDE IMMEDIATE VIEW</span>
                    <p className="font-body text-body-sm text-light-on-surface-muted">Downstream valves, safety rules, permits, crew handoffs, sensors and edge cases remain out of sight unless explicitly modelled.</p>
                  </div>
                </div>

                <figcaption className="mt-gutter-md pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between text-light-on-surface-muted font-mono text-mono-xs">
                  <span>FIG 02 · LIMITED WORKING MEMORY FRAME</span>
                  <span>CHALLENGE 01</span>
                </figcaption>
              </figure>
            </div>
          </div>

          
          <details className="bg-light-surface border border-light-outline-variant rounded-md p-gutter-lg">
            <summary className="flex items-center justify-between gap-gutter-md cursor-pointer list-none font-label text-label-lg text-primary hover:text-secondary">
              <span>Technical depth: Why working memory limits undermine interview-only discovery</span>
              <span className="material-symbols-outlined text-[20px] text-secondary" aria-hidden="true">expand_more</span>
            </summary>
            <div className="pt-gutter-md mt-gutter-md border-t border-light-outline-variant grid grid-cols-1 md:grid-cols-2 gap-gutter-lg font-body text-body-sm text-light-on-surface-muted">
              <p>
                In complex operations, experts rely on pattern recognition built over years. When asked to describe a workflow in a meeting or workshop, they naturally narrate the primary path they are currently thinking about—leaving conditional branches, rare exceptions, and cross-team dependencies unmentioned.
              </p>
              <p>
                Externalising knowledge into shared visual and structural models removes the burden on recall. It lets teams inspect the whole system together, spot missing links, and validate edge cases systematically.
              </p>
            </div>
          </details>
        </div>
      </section>

      
      <section id="challenge-02" className="bg-light-surface border-b border-light-outline-variant py-section-sm lg:py-section-lg">
        <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="max-w-3xl flex flex-col gap-gutter-md">
            <span className="font-mono text-mono-sm text-secondary uppercase">02 · SYSTEM COMPLEXITY</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
              The number of possible scenarios grows as business dimensions interact.
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-secondary text-pretty">
              Even when each part of a business looks straightforward on its own, combinations multiply rapidly across products, customer types, states and rules. Writing 20–30 manual user stories does not establish systematic coverage.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
            
            <div className="lg:col-span-6 flex flex-col justify-between gap-gutter-lg">
              <div className="bg-light-surface-subtle border border-light-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-md">
                <span className="font-mono text-mono-xs text-secondary">REAL-WORLD EXAMPLE · RAILWAY RESERVATION</span>
                <p className="font-body text-body-md text-light-on-surface-secondary">
                  A single railway reservation system must coordinate interacting business dimensions:
                </p>
                <div className="flex flex-wrap gap-gutter-xs">
                  <span className="px-2.5 py-1 rounded bg-light-surface border border-light-outline-variant font-mono text-mono-xs text-primary">Ticket types</span>
                  <span className="px-2.5 py-1 rounded bg-light-surface border border-light-outline-variant font-mono text-mono-xs text-primary">Train types</span>
                  <span className="px-2.5 py-1 rounded bg-light-surface border border-light-outline-variant font-mono text-mono-xs text-primary">Coaches</span>
                  <span className="px-2.5 py-1 rounded bg-light-surface border border-light-outline-variant font-mono text-mono-xs text-primary">Berths</span>
                  <span className="px-2.5 py-1 rounded bg-light-surface border border-light-outline-variant font-mono text-mono-xs text-primary">Passenger categories</span>
                  <span className="px-2.5 py-1 rounded bg-light-surface border border-light-outline-variant font-mono text-mono-xs text-primary">Booking-user roles</span>
                  <span className="px-2.5 py-1 rounded bg-light-surface border border-light-outline-variant font-mono text-mono-xs text-primary">Routes</span>
                  <span className="px-2.5 py-1 rounded bg-light-surface border border-light-outline-variant font-mono text-mono-xs text-primary">Booking states</span>
                  <span className="px-2.5 py-1 rounded bg-light-surface border border-light-outline-variant font-mono text-mono-xs text-primary">Payment states</span>
                </div>

                
                <div className="bg-dark-surface text-dark-on-surface rounded p-gutter-lg flex flex-col gap-gutter-xs mt-1">
                  <span className="font-mono text-mono-xs text-accent-teal">THEORETICAL COMBINATION SPACE (12 DIMENSIONS × 5 TYPES)</span>
                  <p className="font-display text-headline-lg text-dark-on-surface tabular-nums">5¹² = 244,140,625</p>
                  <p className="font-body text-body-sm text-dark-on-surface-muted">
                    The diagram shows selected dimensions. The calculation illustrates a theoretical example using twelve dimensions, each with five possible types.
                  </p>
                  <p className="font-body text-body-sm text-dark-on-surface-muted">
                    <strong className="text-dark-on-surface font-semibold">Important distinction:</strong> This is the <em>theoretical combination count</em>, not the number of valid business scenarios. Real business rules, constraints and dependencies eliminate invalid combinations.
                  </p>
                </div>
              </div>

              <div className="bg-accent-teal-tint border border-secondary rounded-md p-gutter-lg">
                <span className="font-mono text-mono-xs text-secondary block mb-1">BUSINESS IMPLICATION</span>
                <p className="font-body text-body-md text-primary font-medium text-pretty">
                  Scenario discovery requires a structured understanding of the domain—not just a collection of manually written user stories.
                </p>
              </div>
            </div>

            
            <div className="lg:col-span-6">
              <figure className="bg-light-surface-subtle border border-light-outline-variant rounded-lg p-gutter-lg md:p-gutter-xl h-full flex flex-col justify-between">
                
                <svg viewBox="0 0 520 330" className="hidden sm:block w-full h-auto" role="img" aria-labelledby="combo-diagram-title">
                  <title id="combo-diagram-title">Diagram showing interacting dimensions expanding into a large theoretical space, then narrowed by domain rules and constraints into valid business scenarios</title>
                  <rect width="520" height="330" fill="#FFFFFF" rx="6" stroke="#E7EBF0"></rect>

                  
                  <text x="24" y="34" fill="#535F70" fontFamily="IBM Plex Mono, monospace" fontSize="10" fontWeight="500">DIMENSIONS</text>
                  <rect x="24" y="48" width="116" height="34" rx="4" fill="#F7F8FA" stroke="#14243A"></rect>
                  <text x="82" y="69" textAnchor="middle" fill="#14243A" fontFamily="Inter, sans-serif" fontSize="11" fontWeight="500">Ticket &amp; Train</text>
                  <rect x="24" y="94" width="116" height="34" rx="4" fill="#F7F8FA" stroke="#14243A"></rect>
                  <text x="82" y="115" textAnchor="middle" fill="#14243A" fontFamily="Inter, sans-serif" fontSize="11" fontWeight="500">Coach &amp; Berth</text>
                  <rect x="24" y="140" width="116" height="34" rx="4" fill="#F7F8FA" stroke="#14243A"></rect>
                  <text x="82" y="161" textAnchor="middle" fill="#14243A" fontFamily="Inter, sans-serif" fontSize="11" fontWeight="500">Passenger &amp; Role</text>
                  <rect x="24" y="186" width="116" height="34" rx="4" fill="#F7F8FA" stroke="#14243A"></rect>
                  <text x="82" y="207" textAnchor="middle" fill="#14243A" fontFamily="Inter, sans-serif" fontSize="11" fontWeight="500">Booking State</text>
                  <rect x="24" y="232" width="116" height="34" rx="4" fill="#F7F8FA" stroke="#14243A"></rect>
                  <text x="82" y="253" textAnchor="middle" fill="#14243A" fontFamily="Inter, sans-serif" fontSize="11" fontWeight="500">Payment State</text>

                  
                  <g stroke="#94A3B8" strokeWidth="1">
                    <line x1="140" y1="65" x2="205" y2="90"></line><line x1="140" y1="111" x2="205" y2="115"></line>
                    <line x1="140" y1="157" x2="205" y2="157"></line><line x1="140" y1="203" x2="205" y2="195"></line>
                    <line x1="140" y1="249" x2="205" y2="230"></line>
                  </g>

                  
                  <rect x="206" y="48" width="132" height="218" rx="6" fill="#F7F8FA" stroke="#687586" strokeDasharray="4 3"></rect>
                  <text x="272" y="72" textAnchor="middle" fill="#535F70" fontFamily="IBM Plex Mono, monospace" fontSize="9">THEORETICAL SPACE</text>
                  <text x="272" y="102" textAnchor="middle" fill="#14243A" fontFamily="Manrope, sans-serif" fontSize="13" fontWeight="700">244M+</text>
                  <text x="272" y="120" textAnchor="middle" fill="#535F70" fontFamily="Inter, sans-serif" fontSize="10">Raw combinations</text>
                  <line x1="222" y1="138" x2="322" y2="138" stroke="#E7EBF0"></line>
                  <text x="272" y="160" textAnchor="middle" fill="#006A66" fontFamily="IBM Plex Mono, monospace" fontSize="9" fontWeight="500">DOMAIN RULES</text>
                  <text x="272" y="178" textAnchor="middle" fill="#535F70" fontFamily="Inter, sans-serif" fontSize="10">Prune invalid</text>
                  <text x="272" y="194" textAnchor="middle" fill="#535F70" fontFamily="Inter, sans-serif" fontSize="10">combinations</text>
                  <text x="272" y="218" textAnchor="middle" fill="#535F70" fontFamily="Inter, sans-serif" fontSize="10">Isolate real rules</text>
                  <text x="272" y="234" textAnchor="middle" fill="#535F70" fontFamily="Inter, sans-serif" fontSize="10">&amp; state transitions</text>

                  
                  <line x1="340" y1="157" x2="366" y2="157" stroke="#16A6A1" strokeWidth="2"></line>
                  <polygon points="372,157 362,152 362,162" fill="#16A6A1"></polygon>

                  
                  <rect x="374" y="68" width="124" height="178" rx="6" fill="#F2FFFD" stroke="#16A6A1" strokeWidth="1.75"></rect>
                  <text x="436" y="94" textAnchor="middle" fill="#006A66" fontFamily="IBM Plex Mono, monospace" fontSize="9" fontWeight="500">VALID COVERAGE</text>
                  <text x="436" y="120" textAnchor="middle" fill="#14243A" fontFamily="Manrope, sans-serif" fontSize="12" fontWeight="700">Valid Business</text>
                  <text x="436" y="136" textAnchor="middle" fill="#14243A" fontFamily="Manrope, sans-serif" fontSize="12" fontWeight="700">Scenarios</text>
                  <text x="436" y="168" textAnchor="middle" fill="#202B38" fontFamily="Inter, sans-serif" fontSize="10">Explored systematically</text>
                  <text x="436" y="184" textAnchor="middle" fill="#202B38" fontFamily="Inter, sans-serif" fontSize="10">by AI + Domain Model</text>
                  <rect x="392" y="202" width="88" height="26" rx="4" fill="#14243A"></rect>
                  <text x="436" y="219" textAnchor="middle" fill="#FFFFFF" fontFamily="IBM Plex Mono, monospace" fontSize="9">GOVERNED</text>
                </svg>

                
                <div className="sm:hidden flex flex-col gap-gutter-sm">
                  <div className="bg-light-surface border border-light-outline-variant rounded p-gutter-md">
                    <span className="font-mono text-mono-xs text-light-on-surface-muted block">1. INTERACTING DIMENSIONS</span>
                    <p className="font-body text-body-sm text-primary">Ticket, train, coach, berth, passenger, route &amp; state rules multiply rapidly.</p>
                  </div>
                  <div className="flex justify-center" aria-hidden="true"><span className="material-symbols-outlined text-secondary text-[20px]">arrow_downward</span></div>
                  <div className="bg-light-surface border border-light-outline-variant rounded p-gutter-md">
                    <span className="font-mono text-mono-xs text-secondary block">2. DOMAIN MODEL PRUNING</span>
                    <p className="font-body text-body-sm text-primary">Business rules and constraints eliminate invalid combinations.</p>
                  </div>
                  <div className="flex justify-center" aria-hidden="true"><span className="material-symbols-outlined text-secondary text-[20px]">arrow_downward</span></div>
                  <div className="bg-accent-teal-tint border border-secondary rounded p-gutter-md">
                    <span className="font-mono text-mono-xs text-secondary block">3. VALID SCENARIO COVERAGE</span>
                    <p className="font-body text-body-sm text-primary">AI explores valid scenarios systematically using the domain model.</p>
                  </div>
                </div>

                <figcaption className="mt-gutter-md pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between text-light-on-surface-muted font-mono text-mono-xs">
                  <span>FIG 03 · THEORETICAL VS VALID SCENARIOS</span>
                  <span>CHALLENGE 02</span>
                </figcaption>
              </figure>
            </div>
          </div>

          
          <details className="bg-light-surface-subtle border border-light-outline-variant rounded-md p-gutter-lg">
            <summary className="flex items-center justify-between gap-gutter-md cursor-pointer list-none font-label text-label-lg text-primary hover:text-secondary">
              <span>Technical depth: Why a class diagram alone is not enough for AI scenario exploration</span>
              <span className="material-symbols-outlined text-[20px] text-secondary" aria-hidden="true">expand_more</span>
            </summary>
            <div className="pt-gutter-md mt-gutter-md border-t border-light-outline-variant grid grid-cols-1 md:grid-cols-2 gap-gutter-lg font-body text-body-sm text-light-on-surface-muted">
              <p>
                A static class diagram shows entities and structural associations, but it does not capture which state transitions are permitted, which booking rules conflict, or how payment status constrains seat allocation.
              </p>
              <p>
                To help AI explore valid scenarios reliably, teams must supply explicit domain rules, valid state machines, constraints, and behavioural logic alongside the structural model.
              </p>
            </div>
          </details>
        </div>
      </section>

      
      <section id="challenge-03" className="bg-light-surface-subtle border-b border-light-outline-variant py-section-sm lg:py-section-lg">
        <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-2xl items-start">
            
            <div className="lg:col-span-6 flex flex-col gap-gutter-md">
              <span className="font-mono text-mono-sm text-secondary uppercase">03 · HIDDEN INTELLECTUAL CAPITAL</span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
                Your most valuable intellectual property may not be explicitly represented anywhere.
              </h2>
              <p className="font-body text-body-lg text-light-on-surface-secondary text-pretty">
                Organisations want AI to leverage their institutional strengths—yet much of that knowledge resides informally in the minds of engineers, analysts and subject matter experts rather than in standardised, accessible form.
              </p>

              
              <div className="bg-light-surface border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-xs">
                <span className="font-mono text-mono-xs text-secondary">ANALOGY · AUTOMOTIVE ENGINEERING</span>
                <p className="font-body text-body-md text-light-on-surface-muted text-pretty">
                  The intellectual property of an automotive company is not limited to the finished vehicle. It includes the engineering knowledge, designs, models and decisions that made the vehicle possible.
                </p>
              </div>

              
              <blockquote className="bg-dark-surface text-dark-on-surface rounded-md p-gutter-lg">
                <p className="font-headline text-headline-sm text-dark-on-surface text-pretty">
                  "The most valuable IP of a software engineering company is not merely the code it ships. It is the engineering knowledge, domain models, design decisions, rules and reusable solution patterns that make that code possible."
                </p>
              </blockquote>

              <div className="bg-accent-teal-tint border border-secondary rounded-md p-gutter-lg">
                <span className="font-mono text-mono-xs text-secondary block mb-1">BUSINESS IMPLICATION</span>
                <p className="font-body text-body-md text-primary font-medium text-pretty">
                  Before an organisation can systematically reuse its intellectual capital through AI, it must make that knowledge visible and accessible.
                </p>
              </div>
            </div>

            
            <div className="lg:col-span-6">
              <figure className="bg-light-surface border border-light-outline-variant rounded-lg p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg">
                
                <div className="bg-light-surface-subtle border border-light-outline-variant rounded-md p-gutter-lg">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-gutter-sm">
                    <span className="font-mono text-mono-xs text-tertiary">VISIBLE SURFACE LAYER</span>
                    <span className="font-mono text-mono-xs text-light-on-surface-muted">SHIPPED OUTPUTS</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm">
                    <div className="bg-light-surface border border-light-outline-variant rounded p-3 text-center font-label text-label-md text-primary">Applications</div>
                    <div className="bg-light-surface border border-light-outline-variant rounded p-3 text-center font-label text-label-md text-primary">Source Code</div>
                    <div className="bg-light-surface border border-light-outline-variant rounded p-3 text-center font-label text-label-md text-primary">Documents</div>
                  </div>
                </div>

                <div className="flex items-center justify-center gap-gutter-sm text-secondary font-mono text-mono-xs text-center" aria-hidden="true">
                  <span className="material-symbols-outlined text-[18px] shrink-0">arrow_upward</span>
                  <span>BUILT UPON DEEPER INTELLECTUAL CAPITAL</span>
                  <span className="material-symbols-outlined text-[18px] shrink-0">arrow_upward</span>
                </div>

                
                <div className="bg-dark-surface text-dark-on-surface rounded-md p-gutter-xl flex flex-col gap-gutter-md">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-mono-xs text-accent-teal">DEEPER FOUNDATION LAYER</span>
                    <span className="font-mono text-mono-xs text-dark-on-surface-muted">OFTEN IMPLICIT</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
                    <div className="bg-dark-surface-elevated border border-dark-outline rounded p-3 font-body text-body-sm text-dark-on-surface">Domain knowledge</div>
                    <div className="bg-dark-surface-elevated border border-dark-outline rounded p-3 font-body text-body-sm text-dark-on-surface">Engineering models</div>
                    <div className="bg-dark-surface-elevated border border-dark-outline rounded p-3 font-body text-body-sm text-dark-on-surface">Business rules</div>
                    <div className="bg-dark-surface-elevated border border-dark-outline rounded p-3 font-body text-body-sm text-dark-on-surface">Design decisions</div>
                    <div className="bg-dark-surface-elevated border border-dark-outline rounded p-3 font-body text-body-sm text-dark-on-surface">Solution patterns</div>
                    <div className="bg-dark-surface-elevated border border-dark-outline rounded p-3 font-body text-body-sm text-dark-on-surface">Reusable practices</div>
                  </div>
                </div>

                <figcaption className="pt-gutter-sm border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-2 text-light-on-surface-muted font-mono text-mono-xs">
                  <span>FIG 04 · THE INTELLECTUAL PROPERTY PARADOX</span>
                  <span>CHALLENGE 03</span>
                </figcaption>
              </figure>
            </div>
          </div>

          <details className="bg-light-surface border border-light-outline-variant rounded-md p-gutter-lg">
            <summary className="flex items-center justify-between gap-gutter-md cursor-pointer list-none font-label text-label-lg text-primary hover:text-secondary">
              <span>Technical depth: Why source code alone does not preserve design intent</span>
              <span className="material-symbols-outlined text-[20px] text-secondary" aria-hidden="true">expand_more</span>
            </summary>
            <div className="pt-gutter-md mt-gutter-md border-t border-light-outline-variant font-body text-body-sm text-light-on-surface-muted">
              Code captures <em>what</em> was implemented at a point in time, not <em>why</em> trade-offs were chosen, which regulatory constraints shaped the logic, or how domain concepts relate across separate repositories. Without explicit engineering models and decision records, both new engineers and AI tools are forced to guess intent from implementation details.
            </div>
          </details>
        </div>
      </section>

      
      <section id="challenge-04" className="bg-light-surface border-b border-light-outline-variant py-section-sm lg:py-section-lg">
        <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="max-w-3xl flex flex-col gap-gutter-md">
            <span className="font-mono text-mono-sm text-secondary uppercase">04 · CONTEXT EXTRACTION</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
              The knowledge exists. Extracting it is the challenge.
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-secondary text-pretty">
              Extracting information from existing artefacts is only part of the work. Eliciting tacit knowledge from people is harder: it requires willingness to share, structured facilitation, and domain-literate engineers—because even cooperative experts cannot recall everything on demand.
            </p>
          </div>

          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
            
            <div className="lg:col-span-4 bg-light-surface-subtle border border-light-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-md">
              <div>
                <span className="font-mono text-mono-xs text-tertiary block mb-1">STREAM 01 · EXPLICIT SOURCES</span>
                <h3 className="font-headline text-headline-sm text-primary">Knowledge in Artefacts</h3>
              </div>
              <ul className="flex flex-col gap-gutter-xs font-body text-body-sm text-light-on-surface-muted">
                <li>Documents &amp; policies</li>
                <li>Requirements &amp; specifications</li>
                <li>Process &amp; architecture diagrams</li>
                <li>Source code &amp; existing systems</li>
              </ul>
            </div>

            
            <div className="lg:col-span-4 bg-light-surface-subtle border border-light-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-md">
              <div>
                <span className="font-mono text-mono-xs text-secondary block mb-1">STREAM 02 · TACIT SOURCES</span>
                <h3 className="font-headline text-headline-sm text-primary">Knowledge in People</h3>
              </div>
              <ul className="flex flex-col gap-gutter-xs font-body text-body-sm text-light-on-surface-muted">
                <li>Engineers &amp; architects</li>
                <li>Business analysts</li>
                <li>Subject matter experts</li>
                <li>Operational teams &amp; decision-makers</li>
              </ul>
            </div>

            
            <div className="lg:col-span-4 bg-dark-surface text-dark-on-surface rounded-md p-gutter-xl flex flex-col justify-between gap-gutter-md">
              <div>
                <span className="font-mono text-mono-xs text-accent-teal block mb-1">STRUCTURED EXTRACTION</span>
                <h3 className="font-headline text-headline-sm text-dark-on-surface">Elicitation &amp; Validation</h3>
                <p className="font-body text-body-sm text-dark-on-surface-muted mt-2">
                  Combines artefact analysis with guided expert facilitation to surface implicit rules, resolve contradictions and validate accuracy.
                </p>
              </div>
              <span className="font-mono text-mono-xs text-accent-teal">METHODS + COLLABORATION</span>
            </div>
          </div>

          <div className="bg-accent-teal-tint border border-secondary rounded-md p-gutter-lg">
            <span className="font-mono text-mono-xs text-secondary block mb-1">BUSINESS IMPLICATION</span>
            <p className="font-body text-body-md text-primary font-medium text-pretty">
              Knowledge extraction is not just a document-ingestion exercise. It requires engineering methods and human collaboration.
            </p>
          </div>

          <details className="bg-light-surface-subtle border border-light-outline-variant rounded-md p-gutter-lg">
            <summary className="flex items-center justify-between gap-gutter-md cursor-pointer list-none font-label text-label-lg text-primary hover:text-secondary">
              <span>Technical depth: Why automated document ingestion misses tacit rules</span>
              <span className="material-symbols-outlined text-[20px] text-secondary" aria-hidden="true">expand_more</span>
            </summary>
            <div className="pt-gutter-md mt-gutter-md border-t border-light-outline-variant font-body text-body-sm text-light-on-surface-muted">
              Documents are frequently outdated, incomplete, or written for a narrow audience. Critical operational exceptions and workarounds often live only in experienced staff. Structured elicitation pairs artefact extraction with targeted, model-guided interviews so tacit rules are surfaced and verified before modelling.
            </div>
          </details>
        </div>
      </section>

      
      <section id="challenge-05" className="bg-light-surface-subtle border-b border-light-outline-variant py-section-sm lg:py-section-lg">
        <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="max-w-3xl flex flex-col gap-gutter-md">
            <span className="font-mono text-mono-sm text-secondary uppercase">05 · CONTEXT MODELLING</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
              Extracted information is not yet Enterprise Intelligence.
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-secondary text-pretty">
              Disconnected documents and isolated requirements do not provide a coherent understanding of the enterprise. Extracted knowledge must be modelled into an explicit, connected structure—requiring genuine information-modelling skill.
            </p>
          </div>

          
          <figure className="bg-light-surface border border-light-outline-variant rounded-lg p-gutter-lg md:p-gutter-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
              
              <div className="lg:col-span-4 bg-light-surface-subtle border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
                <span className="font-mono text-mono-xs text-light-on-surface-muted">RAW EXTRACTED INPUTS</span>
                <p className="font-headline text-label-lg text-primary">Unstructured Information</p>
                <ul className="flex flex-col gap-1.5 font-body text-body-sm text-light-on-surface-muted">
                  <li>Interview notes &amp; transcripts</li>
                  <li>Disconnected requirements</li>
                  <li>Scattered policy clauses</li>
                  <li>System logs &amp; code snippets</li>
                </ul>
              </div>

              
              <div className="lg:col-span-2 flex flex-col items-center justify-center gap-1 py-2">
                <span className="font-mono text-mono-xs text-secondary text-center">STRUCTURAL<br />MODELLING</span>
                <span className="material-symbols-outlined text-secondary text-[28px] lg:hidden" aria-hidden="true">arrow_downward</span>
                <span className="material-symbols-outlined text-secondary text-[28px] hidden lg:inline-block" aria-hidden="true">arrow_forward</span>
              </div>

              
              <div className="lg:col-span-6 bg-dark-surface text-dark-on-surface rounded-md p-gutter-xl flex flex-col gap-gutter-md">
                <div>
                  <span className="font-mono text-mono-xs text-accent-teal block mb-1">EXPLICIT DOMAIN MODEL</span>
                  <h3 className="font-headline text-headline-sm text-dark-on-surface">Connected Enterprise Representation</h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
                  <div className="bg-dark-surface-elevated border border-dark-outline rounded p-3 font-body text-body-sm text-dark-on-surface">Entities &amp; attributes</div>
                  <div className="bg-dark-surface-elevated border border-dark-outline rounded p-3 font-body text-body-sm text-dark-on-surface">Relationships &amp; dependencies</div>
                  <div className="bg-dark-surface-elevated border border-dark-outline rounded p-3 font-body text-body-sm text-dark-on-surface">Business rules &amp; constraints</div>
                  <div className="bg-dark-surface-elevated border border-dark-outline rounded p-3 font-body text-body-sm text-dark-on-surface">States &amp; transitions</div>
                  <div className="bg-dark-surface-elevated border border-dark-outline rounded p-3 font-body text-body-sm text-dark-on-surface">Processes &amp; behaviours</div>
                  <div className="bg-dark-surface-elevated border border-dark-outline rounded p-3 font-body text-body-sm text-dark-on-surface">Decision logic &amp; conditions</div>
                </div>
              </div>
            </div>
            <figcaption className="mt-gutter-lg pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between text-light-on-surface-muted font-mono text-mono-xs">
              <span>FIG 05 · FROM RAW INFORMATION TO EXPLICIT MODEL</span>
              <span>CHALLENGE 05</span>
            </figcaption>
          </figure>

          <div className="bg-accent-teal-tint border border-secondary rounded-md p-gutter-lg">
            <span className="font-mono text-mono-xs text-secondary block mb-1">BUSINESS IMPLICATION</span>
            <p className="font-body text-body-md text-primary font-medium text-pretty">
              The value comes not merely from collecting information, but from making its meaning, relationships and constraints explicit.
            </p>
          </div>

          <details className="bg-light-surface border border-light-outline-variant rounded-md p-gutter-lg">
            <summary className="flex items-center justify-between gap-gutter-md cursor-pointer list-none font-label text-label-lg text-primary hover:text-secondary">
              <span>Technical depth: Context modelling as an engineering discipline</span>
              <span className="material-symbols-outlined text-[20px] text-secondary" aria-hidden="true">expand_more</span>
            </summary>
            <div className="pt-gutter-md mt-gutter-md border-t border-light-outline-variant font-body text-body-sm text-light-on-surface-muted">
              Context modelling is not simply drawing boxes or storing files in a vector database. It requires structural thinking: defining canonical business terms, separating static entity definitions from dynamic state transitions, and making conditional decision rules unambiguous so both software systems and AI agents interpret them consistently.
            </div>
          </details>
        </div>
      </section>

      
      <section id="challenge-06" className="bg-light-surface border-b border-light-outline-variant py-section-sm lg:py-section-lg">
        <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="max-w-3xl flex flex-col gap-gutter-md">
            <span className="font-mono text-mono-sm text-secondary uppercase">06 · STRUCTURED CONTEXT FOR AI</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
              Don't give AI more information. Give AI better-structured information.
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-secondary text-pretty">
              External LLMs provide powerful general reasoning capabilities. However, they do not automatically possess the proprietary knowledge, internal business rules, operational dependencies and decision logic of a particular organisation.
            </p>
          </div>

          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl items-stretch">
            
            <div className="bg-accent-teal-tint border border-secondary rounded-md p-gutter-xl flex flex-col gap-gutter-md">
              <div>
                <span className="font-mono text-mono-xs text-secondary block mb-1">INSIDE-OUT APPROACH · RECOMMENDED ARCHITECTURE</span>
                <h3 className="font-headline text-headline-md text-primary">Build around Enterprise Intelligence</h3>
              </div>
              <p className="font-body text-body-sm text-light-on-surface-secondary text-pretty">
                Establishes organisational context as an architectural foundation while continuing to leverage external LLM reasoning capabilities.
              </p>
              <ol className="flex flex-col gap-gutter-sm font-body text-body-md text-primary">
                <li className="flex items-start gap-gutter-sm"><span className="font-mono text-mono-sm text-secondary font-semibold">01</span><span>Discover organisational knowledge across people and artefacts.</span></li>
                <li className="flex items-start gap-gutter-sm"><span className="font-mono text-mono-sm text-secondary font-semibold">02</span><span>Extract and validate relevant domain context.</span></li>
                <li className="flex items-start gap-gutter-sm"><span className="font-mono text-mono-sm text-secondary font-semibold">03</span><span>Model entities, relationships, rules and behaviours.</span></li>
                <li className="flex items-start gap-gutter-sm"><span className="font-mono text-mono-sm text-secondary font-semibold">04</span><span>Structure, govern and secure the resulting context.</span></li>
                <li className="flex items-start gap-gutter-sm"><span className="font-mono text-mono-sm text-secondary font-semibold">05</span><span>Make it reusable by people, applications and AI systems.</span></li>
              </ol>
            </div>

            
            <div className="bg-light-surface-subtle border border-light-outline-variant rounded-md p-gutter-xl flex flex-col justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-md">
                <div>
                  <span className="font-mono text-mono-xs text-tertiary block mb-1">OUTSIDE-IN APPROACH · PLATFORM-FIRST</span>
                  <h3 className="font-headline text-headline-md text-primary">Start with platform, retrofit context</h3>
                </div>
                <p className="font-body text-body-md text-light-on-surface-muted text-pretty">
                  Platform-first AI adoption can produce early use cases and tangible benefits. However, scaling across complex enterprise operations becomes difficult when organisational knowledge, business rules and dependencies remain fragmented.
                </p>
                <p className="font-body text-body-sm text-light-on-surface-muted text-pretty">
                  General LLM reasoning and proprietary enterprise context must work together—neither replaces the other.
                </p>
              </div>
              <div className="bg-light-surface border border-light-outline-variant rounded p-gutter-md">
                <span className="font-mono text-mono-xs text-light-on-surface-muted block mb-1">CONTEXT EFFICIENCY NOTE</span>
                <p className="font-body text-body-sm text-light-on-surface-muted">
                  Well-structured representations may reduce redundancy and improve context relevance, depending on the task and the preservation of necessary semantics.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-accent-teal-tint border border-secondary rounded-md p-gutter-lg">
            <span className="font-mono text-mono-xs text-secondary block mb-1">BUSINESS IMPLICATION</span>
            <p className="font-body text-body-md text-primary font-medium text-pretty">
              AI adoption should be built around the organisation's knowledge—not the assumption that an AI platform will independently understand the organisation.
            </p>
          </div>
        </div>
      </section>

      
      <section id="synthesis" className="bg-dark-surface text-dark-on-surface py-section-sm lg:py-section-lg">
        <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-2xl">
          <div className="max-w-3xl flex flex-col gap-gutter-md">
            <span className="font-mono text-mono-sm text-accent-teal uppercase">SYNTHESIS · THE COMPLETE ARCHITECTURE</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-display-lg text-dark-on-surface text-balance">
              From human intellectual capital to dependable AI.
            </h2>
            <p className="font-body text-body-lg text-dark-on-surface-muted text-pretty">
              When these six challenges are addressed together, Enterprise Intelligence becomes a durable asset that strengthens both your people and your AI investments.
            </p>
          </div>

          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
            
            <div className="lg:col-span-8 flex flex-col gap-gutter-sm">
              <div className="bg-dark-surface-elevated border border-dark-outline rounded-md p-gutter-lg flex flex-col gap-1">
                <span className="font-mono text-mono-xs text-accent-teal block">01 · THE SOURCE (KNOWLEDGE)</span>
                <h3 className="font-headline text-headline-sm text-dark-on-surface">Human Intellectual Capital</h3>
                <p className="font-body text-body-sm text-dark-on-surface-muted">Domain expertise, operational experience, decisions and engineering artefacts</p>
              </div>

              <div className="flex justify-center" aria-hidden="true"><span className="material-symbols-outlined text-accent-teal text-[22px]">arrow_downward</span></div>

              <div className="bg-dark-surface-elevated border border-dark-outline rounded-md p-gutter-lg flex flex-col gap-1">
                <span className="font-mono text-mono-xs text-accent-teal block">02 · ENABLING CAPABILITY (PEOPLE)</span>
                <h3 className="font-headline text-headline-sm text-dark-on-surface">People Transformation</h3>
                <p className="font-body text-body-sm text-dark-on-surface-muted">Develops the capabilities to discover, elicit and model organisational knowledge</p>
              </div>

              <div className="flex justify-center" aria-hidden="true"><span className="material-symbols-outlined text-accent-teal text-[22px]">arrow_downward</span></div>

              <div className="bg-dark-surface-elevated border border-dark-outline rounded-md p-gutter-lg flex flex-col gap-1">
                <span className="font-mono text-mono-xs text-accent-teal block">03 · ENGINEERING DISCIPLINE</span>
                <h3 className="font-headline text-headline-sm text-dark-on-surface">Structured Context Engineering</h3>
                <p className="font-body text-body-sm text-dark-on-surface-muted">Transforms organisational knowledge into structured, governed Enterprise Intelligence</p>
              </div>

              <div className="flex justify-center" aria-hidden="true"><span className="material-symbols-outlined text-accent-teal text-[22px]">arrow_downward</span></div>

              <div className="bg-light-surface text-primary rounded-md p-gutter-lg flex flex-col gap-1 border-2 border-accent-teal">
                <span className="font-mono text-mono-xs text-secondary block">04 · ENGINEERED ASSET</span>
                <h3 className="font-headline text-headline-md text-primary">Enterprise Intelligence</h3>
                <p className="font-body text-body-sm text-light-on-surface-secondary">Structured, connected, governed and reusable organisational knowledge</p>
              </div>

              <div className="flex justify-center" aria-hidden="true"><span className="material-symbols-outlined text-accent-teal text-[22px]">arrow_downward</span></div>

              <div className="bg-secondary-blue-tint text-primary border border-tertiary rounded-md p-gutter-lg flex flex-col gap-1">
                <span className="font-mono text-mono-xs text-tertiary block">05 · CATALYST</span>
                <h3 className="font-headline text-headline-sm text-primary">AI / Agentic AI</h3>
                <p className="font-body text-body-sm text-light-on-surface-secondary">Uses Enterprise Intelligence alongside external LLM reasoning capabilities</p>
              </div>
            </div>

            
            <div className="lg:col-span-4 bg-dark-surface-elevated border border-accent-teal rounded-md p-gutter-xl flex flex-col justify-between gap-gutter-lg">
              <div className="flex flex-col gap-gutter-md">
                <div>
                  <span className="font-mono text-mono-xs text-accent-teal block mb-1">ENABLING ARCHITECTURAL LAYER · PLATFORMS</span>
                  <h3 className="font-headline text-headline-md text-dark-on-surface">Platform Transformation</h3>
                </div>
                <p className="font-body text-body-sm text-dark-on-surface-muted text-pretty">
                  Provides the technology architecture, infrastructure, integrations and operational capabilities required to sustain and operationalise Enterprise Intelligence and AI.
                </p>
              </div>

              <div className="flex flex-col gap-gutter-sm pt-gutter-md border-t border-dark-outline">
                <span className="font-mono text-mono-xs text-accent-teal">WHAT IT ENABLES</span>
                <div className="bg-dark-surface border border-dark-outline rounded p-3">
                  <span className="font-label text-label-md text-dark-on-surface block">Technology Architecture</span>
                  <span className="font-body text-body-sm text-dark-on-surface-muted">Durable foundations for structured context</span>
                </div>
                <div className="bg-dark-surface border border-dark-outline rounded p-3">
                  <span className="font-label text-label-md text-dark-on-surface block">Infrastructure &amp; Integrations</span>
                  <span className="font-body text-body-sm text-dark-on-surface-muted">Connects Enterprise Intelligence with systems and AI</span>
                </div>
                <div className="bg-dark-surface border border-dark-outline rounded p-3">
                  <span className="font-label text-label-md text-dark-on-surface block">Operationalisation</span>
                  <span className="font-body text-body-sm text-dark-on-surface-muted">Sustains governance, access and runtime reliability</span>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-gutter-md border-t border-dark-outline flex flex-col md:flex-row md:items-center justify-between gap-gutter-lg">
            <div>
              <p className="font-headline text-headline-md text-dark-on-surface">AI is the catalyst. Enterprise Intelligence is the foundation.</p>
            </div>

            <div className="flex flex-wrap items-center gap-gutter-md shrink-0">
              <Link to="/engineer-ei" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-accent-teal-dark text-on-secondary font-label text-label-lg hover:bg-accent-teal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-teal transition-colors duration-state-change">
                <span>Explore Enterprise Intelligence Engineering</span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_forward</span>
              </Link>

              <Link to="/" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded border border-dark-outline bg-dark-surface-elevated text-dark-on-surface font-label text-label-lg hover:border-accent-teal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-teal transition-colors duration-state-change">
                <span>Back to Overview</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}
