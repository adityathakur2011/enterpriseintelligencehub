import { Link } from 'react-router-dom';

export default function EngineerEIPage() {
  return (
    <main id="top" className="flex-1">

      
      <section className="bg-light-surface border-b border-light-outline-variant py-section-sm lg:py-section-lg">
        <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-gutter-xs font-mono text-mono-sm text-light-on-surface-muted">
            <Link to="/" className="hover:text-secondary">Home</Link>
            <span aria-hidden="true">/</span>
            <span>Engineer EI</span>
            <span aria-hidden="true">/</span>
            <span className="text-primary">Enterprise Intelligence Engineering</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-2xl items-center">
            
            <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
              <div className="flex items-center gap-gutter-sm">
                <span role="status" className="inline-flex items-center px-2.5 py-1 rounded-sm bg-light-surface-subtle border border-light-outline-variant text-light-on-surface-muted font-mono text-mono-sm">
                  <span>THE EIH ENGINEERING DISCIPLINE</span>
                </span>
              </div>

              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-primary text-balance">Engineer the Intelligence Your Organisation Already Possesses.</h1>

              <p className="font-body text-body-lg text-light-on-surface-secondary text-pretty max-w-prose">
                Your organisation's most valuable knowledge is distributed across people, processes, systems, documents, decisions and years of delivery experience. EIH helps discover, structure and operationalise that knowledge as Enterprise Intelligence — creating a stronger foundation for people and AI.
              </p>

              <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
                <a href="#engineering-approach" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-charcoal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-teal transition-colors duration-state-change">
                  <span>Explore Our Engineering Approach</span>
                </a>

                <Link to="/start-a-conversation" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded border border-light-outline bg-light-surface text-primary font-label text-label-lg hover:border-secondary hover:text-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-teal transition-colors duration-state-change">
                  <span>Start a Conversation</span>
                </Link>
              </div>
            </div>

            
            <div className="lg:col-span-6">
              <figure className="bg-light-surface-subtle border border-light-outline-variant rounded-lg p-gutter-lg md:p-gutter-xl">
                
                <svg viewBox="0 0 540 310" className="hidden sm:block w-full h-auto" role="img" aria-labelledby="hero-eng-title">
                  <title id="hero-eng-title">Architectural diagram showing fragmented organisational knowledge sources converging through Enterprise Intelligence Engineering into a structured Enterprise Intelligence layer</title>
                  <rect width="540" height="310" fill="#FFFFFF" rx="6" stroke="#E7EBF0"></rect>

                  
                  <text x="24" y="34" fill="#535F70" fontFamily="IBM Plex Mono, monospace" fontSize="10" fontWeight="500">FRAGMENTED SOURCES</text>
                  <rect x="24" y="48" width="128" height="34" rx="4" fill="#F7F8FA" stroke="#E7EBF0"></rect>
                  <text x="88" y="69" textAnchor="middle" fill="#202B38" fontFamily="Inter, sans-serif" fontSize="11" fontWeight="500">People &amp; Experts</text>
                  <rect x="24" y="92" width="128" height="34" rx="4" fill="#F7F8FA" stroke="#E7EBF0"></rect>
                  <text x="88" y="113" textAnchor="middle" fill="#202B38" fontFamily="Inter, sans-serif" fontSize="11" fontWeight="500">Processes &amp; Rules</text>
                  <rect x="24" y="136" width="128" height="34" rx="4" fill="#F7F8FA" stroke="#E7EBF0"></rect>
                  <text x="88" y="157" textAnchor="middle" fill="#202B38" fontFamily="Inter, sans-serif" fontSize="11" fontWeight="500">Business Systems</text>
                  <rect x="24" y="180" width="128" height="34" rx="4" fill="#F7F8FA" stroke="#E7EBF0"></rect>
                  <text x="88" y="201" textAnchor="middle" fill="#202B38" fontFamily="Inter, sans-serif" fontSize="11" fontWeight="500">Engineering Artefacts</text>
                  <rect x="24" y="224" width="128" height="34" rx="4" fill="#F7F8FA" stroke="#E7EBF0"></rect>
                  <text x="88" y="245" textAnchor="middle" fill="#202B38" fontFamily="Inter, sans-serif" fontSize="11" fontWeight="500">Delivery Experience</text>

                  
                  <g stroke="#94A3B8" strokeWidth="1.25">
                    <line x1="152" y1="65" x2="210" y2="128"></line>
                    <line x1="152" y1="109" x2="210" y2="140"></line>
                    <line x1="152" y1="153" x2="210" y2="153"></line>
                    <line x1="152" y1="197" x2="210" y2="166"></line>
                    <line x1="152" y1="241" x2="210" y2="178"></line>
                  </g>

                  
                  <rect x="212" y="98" width="108" height="110" rx="6" fill="#F2FFFD" stroke="#16A6A1" strokeWidth="1.5"></rect>
                  <text x="266" y="124" textAnchor="middle" fill="#006A66" fontFamily="IBM Plex Mono, monospace" fontSize="9" fontWeight="500">EIH DISCIPLINE</text>
                  <text x="266" y="146" textAnchor="middle" fill="#14243A" fontFamily="Manrope, sans-serif" fontSize="12" fontWeight="700">Discover</text>
                  <text x="266" y="164" textAnchor="middle" fill="#14243A" fontFamily="Manrope, sans-serif" fontSize="12" fontWeight="700">Structure</text>
                  <text x="266" y="182" textAnchor="middle" fill="#14243A" fontFamily="Manrope, sans-serif" fontSize="12" fontWeight="700">Operationalise</text>

                  
                  <line x1="322" y1="153" x2="348" y2="153" stroke="#16A6A1" strokeWidth="2"></line>
                  <polygon points="354,153 344,148 344,158" fill="#16A6A1"></polygon>

                  
                  <rect x="356" y="54" width="160" height="198" rx="6" fill="#14243A"></rect>
                  <text x="436" y="82" textAnchor="middle" fill="#16A6A1" fontFamily="IBM Plex Mono, monospace" fontSize="9" fontWeight="500">ENGINEERED ASSET</text>
                  <text x="436" y="106" textAnchor="middle" fill="#FFFFFF" fontFamily="Manrope, sans-serif" fontSize="14" fontWeight="700">Enterprise</text>
                  <text x="436" y="124" textAnchor="middle" fill="#FFFFFF" fontFamily="Manrope, sans-serif" fontSize="14" fontWeight="700">Intelligence</text>
                  <line x1="380" y1="142" x2="492" y2="142" stroke="#2D3F59"></line>
                  <text x="436" y="164" textAnchor="middle" fill="#E7EBF0" fontFamily="Inter, sans-serif" fontSize="10">Connected &amp; governed</text>
                  <text x="436" y="182" textAnchor="middle" fill="#E7EBF0" fontFamily="Inter, sans-serif" fontSize="10">Explicit business logic</text>
                  <text x="436" y="200" textAnchor="middle" fill="#E7EBF0" fontFamily="Inter, sans-serif" fontSize="10">Reusable by people &amp; AI</text>
                  <rect x="382" y="216" width="108" height="22" rx="3" fill="#006A66"></rect>
                  <text x="436" y="231" textAnchor="middle" fill="#FFFFFF" fontFamily="IBM Plex Mono, monospace" fontSize="9">FOUNDATION LAYER</text>
                </svg>

                
                <div className="sm:hidden flex flex-col gap-gutter-sm">
                  <div className="bg-light-surface border border-light-outline-variant rounded p-3">
                    <span className="font-mono text-mono-xs text-light-on-surface-muted block mb-1">01 · FRAGMENTED SOURCES</span>
                    <p className="font-body text-body-sm text-primary">People, processes, systems, artefacts and delivery experience</p>
                  </div>
                  <div className="flex justify-center" aria-hidden="true"><span className="material-symbols-outlined text-secondary text-[18px]">arrow_downward</span></div>
                  <div className="bg-accent-teal-tint border border-secondary rounded p-3">
                    <span className="font-mono text-mono-xs text-secondary block mb-1">02 · EIH ENGINEERING DISCIPLINE</span>
                    <p className="font-body text-body-sm text-primary font-medium">Discover, structure, model, govern and operationalise</p>
                  </div>
                  <div className="flex justify-center" aria-hidden="true"><span className="material-symbols-outlined text-secondary text-[18px]">arrow_downward</span></div>
                  <div className="bg-dark-surface text-dark-on-surface rounded p-3">
                    <span className="font-mono text-mono-xs text-accent-teal block mb-1">03 · ENGINEERED ASSET</span>
                    <p className="font-headline text-headline-sm text-dark-on-surface">Enterprise Intelligence</p>
                    <p className="font-body text-body-sm text-dark-on-surface-muted mt-1">Connected, governed and reusable foundation for people and AI</p>
                  </div>
                </div>

                <figcaption className="mt-gutter-md pt-gutter-sm border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-2 text-light-on-surface-muted font-mono text-mono-xs">
                  <span>FIG 01 · ENGINEERING CONVERGENCE</span>
                  <span>EI-E01</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      
      <section className="bg-light-surface-subtle border-b border-light-outline-variant py-section-sm lg:py-section-lg">
        <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="max-w-3xl flex flex-col gap-gutter-md">
            <span className="font-mono text-mono-sm text-secondary uppercase">01 · THE PROBLEM WE ADDRESS</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
              Your organisation knows more than it can consistently access and use.
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-secondary text-pretty">
              The challenge is not simply that knowledge is scattered. The deeper problem is that its meaning, relationships, dependencies, constraints and decision logic are rarely represented in one coherent, reusable structure.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            
            <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
              <div className="bg-light-surface border border-light-outline-variant rounded-md divide-y divide-light-outline-variant">
                <div className="p-gutter-md flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-gutter-md">
                  <span className="font-label text-label-md font-semibold text-primary sm:w-28 shrink-0">People</span>
                  <span className="font-body text-body-sm text-light-on-surface-muted">Domain experts, engineers, business analysts, operators and decision-makers.</span>
                </div>
                <div className="p-gutter-md flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-gutter-md">
                  <span className="font-label text-label-md font-semibold text-primary sm:w-28 shrink-0">Processes</span>
                  <span className="font-body text-body-sm text-light-on-surface-muted">Workflows, operating procedures, decisions and exceptions.</span>
                </div>
                <div className="p-gutter-md flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-gutter-md">
                  <span className="font-label text-label-md font-semibold text-primary sm:w-28 shrink-0">Systems</span>
                  <span className="font-body text-body-sm text-light-on-surface-muted">Applications, integrations, business rules and operational data.</span>
                </div>
                <div className="p-gutter-md flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-gutter-md">
                  <span className="font-label text-label-md font-semibold text-primary sm:w-28 shrink-0">Artefacts</span>
                  <span className="font-body text-body-sm text-light-on-surface-muted">Documents, requirements, diagrams, source code and historical decisions.</span>
                </div>
                <div className="p-gutter-md flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-gutter-md">
                  <span className="font-label text-label-md font-semibold text-primary sm:w-28 shrink-0">Experience</span>
                  <span className="font-body text-body-sm text-light-on-surface-muted">Tacit knowledge, lessons learned and patterns accumulated over time.</span>
                </div>
              </div>

              <div className="bg-accent-teal-tint border border-secondary rounded-md p-gutter-lg">
                <span className="font-mono text-mono-xs text-secondary block mb-1">BUSINESS IMPLICATION</span>
                <p className="font-body text-body-md text-primary font-medium text-pretty">
                  People repeatedly reconstruct context. Teams interpret the same information differently. Organisational knowledge is difficult to transfer, reuse, govern and make available to AI.
                </p>
              </div>
            </div>

            
            <div className="lg:col-span-6">
              <figure className="bg-light-surface border border-light-outline-variant rounded-lg p-gutter-lg md:p-gutter-xl">
                
                <svg viewBox="0 0 520 320" className="hidden sm:block w-full h-auto" role="img" aria-labelledby="problem-diagram-title">
                  <title id="problem-diagram-title">Diagram showing five fragmented organisational knowledge sources converging into a connected Enterprise Intelligence representation</title>
                  <rect width="520" height="320" fill="#F7F8FA" rx="6" stroke="#E7EBF0"></rect>

                  
                  <text x="24" y="34" fill="#535F70" fontFamily="IBM Plex Mono, monospace" fontSize="9" fontWeight="500">5 FRAGMENTED SOURCES</text>
                  <rect x="24" y="48" width="144" height="38" rx="4" fill="#FFFFFF" stroke="#E7EBF0"></rect>
                  <text x="96" y="71" textAnchor="middle" fill="#14243A" fontFamily="Inter, sans-serif" fontSize="11" fontWeight="600">1. People</text>

                  <rect x="24" y="96" width="144" height="38" rx="4" fill="#FFFFFF" stroke="#E7EBF0"></rect>
                  <text x="96" y="119" textAnchor="middle" fill="#14243A" fontFamily="Inter, sans-serif" fontSize="11" fontWeight="600">2. Processes</text>

                  <rect x="24" y="144" width="144" height="38" rx="4" fill="#FFFFFF" stroke="#E7EBF0"></rect>
                  <text x="96" y="167" textAnchor="middle" fill="#14243A" fontFamily="Inter, sans-serif" fontSize="11" fontWeight="600">3. Systems</text>

                  <rect x="24" y="192" width="144" height="38" rx="4" fill="#FFFFFF" stroke="#E7EBF0"></rect>
                  <text x="96" y="215" textAnchor="middle" fill="#14243A" fontFamily="Inter, sans-serif" fontSize="11" fontWeight="600">4. Artefacts</text>

                  <rect x="24" y="240" width="144" height="38" rx="4" fill="#FFFFFF" stroke="#E7EBF0"></rect>
                  <text x="96" y="263" textAnchor="middle" fill="#14243A" fontFamily="Inter, sans-serif" fontSize="11" fontWeight="600">5. Experience</text>

                  
                  <g stroke="#16A6A1" strokeWidth="1.5">
                    <line x1="168" y1="67" x2="254" y2="128"></line>
                    <line x1="168" y1="115" x2="254" y2="146"></line>
                    <line x1="168" y1="163" x2="254" y2="163"></line>
                    <line x1="168" y1="211" x2="254" y2="180"></line>
                    <line x1="168" y1="259" x2="254" y2="198"></line>
                  </g>
                  <polygon points="262,163 250,157 250,169" fill="#16A6A1"></polygon>

                  
                  <rect x="266" y="48" width="230" height="230" rx="6" fill="#14243A"></rect>
                  <text x="381" y="76" textAnchor="middle" fill="#16A6A1" fontFamily="IBM Plex Mono, monospace" fontSize="9" fontWeight="500">COHERENT REPRESENTATION</text>
                  <text x="381" y="100" textAnchor="middle" fill="#FFFFFF" fontFamily="Manrope, sans-serif" fontSize="14" fontWeight="700">Enterprise Intelligence</text>

                  <rect x="286" y="120" width="190" height="30" rx="4" fill="#202B38" stroke="#2D3F59"></rect>
                  <text x="381" y="139" textAnchor="middle" fill="#E7EBF0" fontFamily="Inter, sans-serif" fontSize="10">Shared meaning &amp; semantics</text>

                  <rect x="286" y="158" width="190" height="30" rx="4" fill="#202B38" stroke="#2D3F59"></rect>
                  <text x="381" y="177" textAnchor="middle" fill="#E7EBF0" fontFamily="Inter, sans-serif" fontSize="10">Dependencies &amp; constraints</text>

                  <rect x="286" y="196" width="190" height="30" rx="4" fill="#202B38" stroke="#2D3F59"></rect>
                  <text x="381" y="215" textAnchor="middle" fill="#E7EBF0" fontFamily="Inter, sans-serif" fontSize="10">Explicit decision logic</text>

                  <rect x="286" y="234" width="190" height="28" rx="4" fill="#006A66"></rect>
                  <text x="381" y="252" textAnchor="middle" fill="#FFFFFF" fontFamily="IBM Plex Mono, monospace" fontSize="9">REUSABLE BY PEOPLE &amp; AI</text>
                </svg>

                
                <div className="sm:hidden flex flex-col gap-gutter-sm">
                  <div className="bg-light-surface-subtle border border-light-outline-variant rounded p-3">
                    <span className="font-mono text-mono-xs text-light-on-surface-muted block mb-2">5 FRAGMENTED SOURCES</span>
                    <div className="flex flex-wrap gap-1.5">
                      <span className="px-2.5 py-1 rounded bg-light-surface border border-light-outline-variant font-label text-label-md text-primary">1. People</span>
                      <span className="px-2.5 py-1 rounded bg-light-surface border border-light-outline-variant font-label text-label-md text-primary">2. Processes</span>
                      <span className="px-2.5 py-1 rounded bg-light-surface border border-light-outline-variant font-label text-label-md text-primary">3. Systems</span>
                      <span className="px-2.5 py-1 rounded bg-light-surface border border-light-outline-variant font-label text-label-md text-primary">4. Artefacts</span>
                      <span className="px-2.5 py-1 rounded bg-light-surface border border-light-outline-variant font-label text-label-md text-primary">5. Experience</span>
                    </div>
                  </div>
                  <div className="flex justify-center" aria-hidden="true"><span className="material-symbols-outlined text-secondary text-[18px]">arrow_downward</span></div>
                  <div className="bg-dark-surface text-dark-on-surface rounded p-4 flex flex-col gap-2">
                    <span className="font-mono text-mono-xs text-accent-teal">COHERENT REPRESENTATION</span>
                    <h3 className="font-headline text-headline-sm text-dark-on-surface">Enterprise Intelligence</h3>
                    <p className="font-body text-body-sm text-dark-on-surface-muted">Shared meaning, dependencies, constraints and explicit decision logic—reusable by people and AI.</p>
                  </div>
                </div>

                <figcaption className="mt-gutter-md pt-gutter-sm border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-2 text-light-on-surface-muted font-mono text-mono-xs">
                  <span>FIG 02 · FROM FRAGMENTATION TO STRUCTURE</span>
                  <span>THE PROBLEM</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      
      <section id="engineering-approach" className="bg-light-surface border-b border-light-outline-variant py-section-sm lg:py-section-lg">
        <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="max-w-3xl flex flex-col gap-gutter-md">
            <span className="font-mono text-mono-sm text-secondary uppercase">02 · WHAT ENTERPRISE INTELLIGENCE ENGINEERING DOES</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
              From fragmented knowledge to engineered intelligence.
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-secondary text-pretty">
              Enterprise Intelligence is built through six connected engineering capabilities—operating iteratively with continuous feedback as domains, rules and operations evolve.
            </p>
          </div>

          
          <div className="hidden lg:flex flex-col gap-gutter-md">
            <div className="grid grid-cols-6 gap-gutter-sm items-stretch">
              <div className="bg-light-surface-subtle border border-light-outline-variant rounded-md p-gutter-md flex flex-col gap-2">
                <span className="font-mono text-mono-xs text-secondary">01 · DISCOVER</span>
                <h3 className="font-headline text-headline-sm text-primary">Discover</h3>
                <p className="font-body text-body-sm text-light-on-surface-muted">Identify where critical organisational knowledge resides—in people, processes, systems and artefacts.</p>
              </div>
              <div className="bg-light-surface-subtle border border-light-outline-variant rounded-md p-gutter-md flex flex-col gap-2">
                <span className="font-mono text-mono-xs text-secondary">02 · EXTRACT</span>
                <h3 className="font-headline text-headline-sm text-primary">Extract</h3>
                <p className="font-body text-body-sm text-light-on-surface-muted">Elicit knowledge from experts and extract relevant information from existing organisational artefacts.</p>
              </div>
              <div className="bg-light-surface-subtle border border-light-outline-variant rounded-md p-gutter-md flex flex-col gap-2">
                <span className="font-mono text-mono-xs text-secondary">03 · STRUCTURE</span>
                <h3 className="font-headline text-headline-sm text-primary">Structure</h3>
                <p className="font-body text-body-sm text-light-on-surface-muted">Identify and organise the entities, concepts, terminology and information that define the domain.</p>
              </div>
              <div className="bg-light-surface-subtle border border-light-outline-variant rounded-md p-gutter-md flex flex-col gap-2">
                <span className="font-mono text-mono-xs text-secondary">04 · MODEL</span>
                <h3 className="font-headline text-headline-sm text-primary">Model</h3>
                <p className="font-body text-body-sm text-light-on-surface-muted">Explicitly represent relationships, dependencies, rules, constraints, states, behaviours and decision logic.</p>
              </div>
              <div className="bg-light-surface-subtle border border-light-outline-variant rounded-md p-gutter-md flex flex-col gap-2">
                <span className="font-mono text-mono-xs text-secondary">05 · GOVERN</span>
                <h3 className="font-headline text-headline-sm text-primary">Govern</h3>
                <p className="font-body text-body-sm text-light-on-surface-muted">Establish ownership, provenance, validation, access controls, versioning, traceability and evolution.</p>
              </div>
              <div className="bg-dark-surface text-dark-on-surface rounded-md p-gutter-md flex flex-col gap-2">
                <span className="font-mono text-mono-xs text-accent-teal">06 · OPERATIONALISE</span>
                <h3 className="font-headline text-headline-sm text-dark-on-surface">Operationalise</h3>
                <p className="font-body text-body-sm text-dark-on-surface-muted">Make Enterprise Intelligence accessible and reusable across people, workflows, applications and AI systems.</p>
              </div>
            </div>

            
            <div className="bg-accent-teal-tint border border-secondary rounded-md px-gutter-lg py-3 flex items-center justify-between gap-gutter-md">
              <div className="flex items-center gap-gutter-sm">
                <span className="material-symbols-outlined text-secondary text-[20px]" aria-hidden="true">sync</span>
                <span className="font-mono text-mono-xs text-secondary uppercase">Iterative Feedback Loop</span>
              </div>
              <p className="font-body text-body-sm text-primary">
                This is not a strictly linear sequence: operational insights, validation findings and domain changes feed back into discovery, modelling and governance.
              </p>
            </div>
          </div>

          
          <div className="lg:hidden flex flex-col gap-gutter-sm">
            <div className="bg-light-surface-subtle border border-light-outline-variant rounded-md p-gutter-md flex flex-col gap-1">
              <span className="font-mono text-mono-xs text-secondary">01 · DISCOVER</span>
              <h3 className="font-headline text-headline-sm text-primary">Discover</h3>
              <p className="font-body text-body-sm text-light-on-surface-muted">Identify where critical organisational knowledge resides—in people, processes, systems and artefacts.</p>
            </div>
            <div className="flex justify-center" aria-hidden="true"><span className="material-symbols-outlined text-secondary text-[18px]">arrow_downward</span></div>
            <div className="bg-light-surface-subtle border border-light-outline-variant rounded-md p-gutter-md flex flex-col gap-1">
              <span className="font-mono text-mono-xs text-secondary">02 · EXTRACT</span>
              <h3 className="font-headline text-headline-sm text-primary">Extract</h3>
              <p className="font-body text-body-sm text-light-on-surface-muted">Elicit knowledge from experts and extract relevant information from existing organisational artefacts.</p>
            </div>
            <div className="flex justify-center" aria-hidden="true"><span className="material-symbols-outlined text-secondary text-[18px]">arrow_downward</span></div>
            <div className="bg-light-surface-subtle border border-light-outline-variant rounded-md p-gutter-md flex flex-col gap-1">
              <span className="font-mono text-mono-xs text-secondary">03 · STRUCTURE</span>
              <h3 className="font-headline text-headline-sm text-primary">Structure</h3>
              <p className="font-body text-body-sm text-light-on-surface-muted">Identify and organise the entities, concepts, terminology and information that define the organisation's domain.</p>
            </div>
            <div className="flex justify-center" aria-hidden="true"><span className="material-symbols-outlined text-secondary text-[18px]">arrow_downward</span></div>
            <div className="bg-light-surface-subtle border border-light-outline-variant rounded-md p-gutter-md flex flex-col gap-1">
              <span className="font-mono text-mono-xs text-secondary">04 · MODEL</span>
              <h3 className="font-headline text-headline-sm text-primary">Model</h3>
              <p className="font-body text-body-sm text-light-on-surface-muted">Explicitly represent relationships, dependencies, rules, constraints, states, behaviours and decision logic.</p>
            </div>
            <div className="flex justify-center" aria-hidden="true"><span className="material-symbols-outlined text-secondary text-[18px]">arrow_downward</span></div>
            <div className="bg-light-surface-subtle border border-light-outline-variant rounded-md p-gutter-md flex flex-col gap-1">
              <span className="font-mono text-mono-xs text-secondary">05 · GOVERN</span>
              <h3 className="font-headline text-headline-sm text-primary">Govern</h3>
              <p className="font-body text-body-sm text-light-on-surface-muted">Establish ownership, provenance, validation, access controls, versioning, traceability and evolution.</p>
            </div>
            <div className="flex justify-center" aria-hidden="true"><span className="material-symbols-outlined text-secondary text-[18px]">arrow_downward</span></div>
            <div className="bg-dark-surface text-dark-on-surface rounded-md p-gutter-md flex flex-col gap-1">
              <span className="font-mono text-mono-xs text-accent-teal">06 · OPERATIONALISE</span>
              <h3 className="font-headline text-headline-sm text-dark-on-surface">Operationalise</h3>
              <p className="font-body text-body-sm text-dark-on-surface-muted">Make Enterprise Intelligence accessible and reusable across people, workflows, applications and AI-enabled systems.</p>
            </div>

            <div className="bg-accent-teal-tint border border-secondary rounded-md p-gutter-md flex items-start gap-gutter-sm mt-1">
              <span className="material-symbols-outlined text-secondary text-[20px] shrink-0 mt-0.5" aria-hidden="true">sync</span>
              <p className="font-body text-body-sm text-primary">
                <strong className="font-semibold">Iterative feedback:</strong> Operational insights and domain changes continuously feed back into discovery, modelling and governance.
              </p>
            </div>
          </div>

          <details className="bg-light-surface-subtle border border-light-outline-variant rounded-md p-gutter-lg">
            <summary className="flex items-center justify-between gap-gutter-md cursor-pointer list-none font-label text-label-lg text-primary hover:text-secondary">
              <span>Technical depth: Why this is distinct from knowledge management and data engineering</span>
              <span className="material-symbols-outlined text-[20px] text-secondary shrink-0" aria-hidden="true">expand_more</span>
            </summary>
            <div className="pt-gutter-md mt-gutter-md border-t border-light-outline-variant font-body text-body-sm text-light-on-surface-muted">
              Knowledge management focuses on capturing, organising and sharing organisational knowledge. Data engineering makes data reliable, accessible and usable across systems. Enterprise Intelligence Engineering builds on these capabilities by explicitly modelling business semantics, relationships, operational rules, state transitions and decision logic—creating structured context that people and AI systems can work with through consistent, traceable and governed representations of organisational context.
            </div>
          </details>
        </div>
      </section>

      
      <section className="bg-light-surface-subtle border-b border-light-outline-variant py-section-sm lg:py-section-lg">
        <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="max-w-3xl flex flex-col gap-gutter-md">
            <span className="font-mono text-mono-sm text-secondary uppercase">03 · THE ENGINEERING ARCHITECTURE</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
              Enterprise Intelligence is engineered through connected capabilities.
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-secondary text-pretty">
              Five architectural layers transform raw organisational knowledge into reusable Enterprise Intelligence—while external foundation models serve as complementary reasoning capabilities rather than a replacement for organisational context.
            </p>
          </div>

          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
            
            <div className="lg:col-span-9 flex flex-col gap-gutter-sm">
              
              <div className="bg-secondary-blue-tint border border-tertiary rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-mono-xs text-tertiary">LAYER 05 · CONSUMPTION &amp; APPLICATION</span>
                  <span className="font-mono text-mono-xs text-light-on-surface-muted">WHERE VALUE IS REALISED</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  <span className="px-2.5 py-1 rounded bg-light-surface border border-light-outline-variant font-body text-body-sm text-primary">People &amp; decision-makers</span>
                  <span className="px-2.5 py-1 rounded bg-light-surface border border-light-outline-variant font-body text-body-sm text-primary">Business processes &amp; applications</span>
                  <span className="px-2.5 py-1 rounded bg-light-surface border border-light-outline-variant font-body text-body-sm text-primary">AI assistants &amp; copilots</span>
                  <span className="px-2.5 py-1 rounded bg-light-surface border border-light-outline-variant font-body text-body-sm text-primary">Agentic workflows</span>
                  <span className="px-2.5 py-1 rounded bg-light-surface border border-light-outline-variant font-body text-body-sm text-primary">Decision support &amp; scenario analysis</span>
                </div>
              </div>

              
              <div className="bg-dark-surface text-dark-on-surface border-2 border-accent-teal rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-mono-xs text-accent-teal">LAYER 04 · ENTERPRISE INTELLIGENCE</span>
                  <span className="font-mono text-mono-xs text-dark-on-surface-muted">RESULTING ORGANISATIONAL CAPABILITY &amp; ASSET</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  <span className="px-2.5 py-1 rounded bg-dark-surface-elevated border border-dark-outline font-body text-body-sm text-dark-on-surface">Connected domain knowledge</span>
                  <span className="px-2.5 py-1 rounded bg-dark-surface-elevated border border-dark-outline font-body text-body-sm text-dark-on-surface">Explicit business semantics</span>
                  <span className="px-2.5 py-1 rounded bg-dark-surface-elevated border border-dark-outline font-body text-body-sm text-dark-on-surface">Reusable organisational context</span>
                  <span className="px-2.5 py-1 rounded bg-dark-surface-elevated border border-dark-outline font-body text-body-sm text-dark-on-surface">Traceable rules &amp; decisions</span>
                  <span className="px-2.5 py-1 rounded bg-dark-surface-elevated border border-dark-outline font-body text-body-sm text-dark-on-surface">Governed &amp; evolving knowledge assets</span>
                </div>
              </div>

              
              <div className="bg-accent-teal-tint border border-secondary rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-mono-xs text-secondary">LAYER 03 · STRUCTURED CONTEXT ENGINEERING</span>
                  <span className="font-mono text-mono-xs text-light-on-surface-muted">CORE ENGINEERING METHODOLOGY</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  <span className="px-2.5 py-1 rounded bg-light-surface border border-light-outline-variant font-body text-body-sm text-primary">Domain &amp; information modelling</span>
                  <span className="px-2.5 py-1 rounded bg-light-surface border border-light-outline-variant font-body text-body-sm text-primary">Ontologies &amp; taxonomies</span>
                  <span className="px-2.5 py-1 rounded bg-light-surface border border-light-outline-variant font-body text-body-sm text-primary">Entities &amp; relationships</span>
                  <span className="px-2.5 py-1 rounded bg-light-surface border border-light-outline-variant font-body text-body-sm text-primary">Rules, constraints &amp; behaviours</span>
                  <span className="px-2.5 py-1 rounded bg-light-surface border border-light-outline-variant font-body text-body-sm text-primary">Context representation</span>
                  <span className="px-2.5 py-1 rounded bg-light-surface border border-light-outline-variant font-body text-body-sm text-primary">Provenance &amp; governance</span>
                </div>
              </div>

              
              <div className="bg-light-surface border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-mono-xs text-tertiary">LAYER 02 · KNOWLEDGE DISCOVERY &amp; ELICITATION</span>
                  <span className="font-mono text-mono-xs text-light-on-surface-muted">EXTRACTION &amp; VALIDATION</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  <span className="px-2.5 py-1 rounded bg-light-surface-subtle border border-light-outline-variant font-body text-body-sm text-primary">Artefact analysis</span>
                  <span className="px-2.5 py-1 rounded bg-light-surface-subtle border border-light-outline-variant font-body text-body-sm text-primary">Expert interviews &amp; structured elicitation</span>
                  <span className="px-2.5 py-1 rounded bg-light-surface-subtle border border-light-outline-variant font-body text-body-sm text-primary">Domain discovery</span>
                  <span className="px-2.5 py-1 rounded bg-light-surface-subtle border border-light-outline-variant font-body text-body-sm text-primary">Knowledge validation</span>
                </div>
              </div>

              
              <div className="bg-light-surface border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-mono-xs text-light-on-surface-muted">LAYER 01 · ORGANISATIONAL KNOWLEDGE SOURCES</span>
                  <span className="font-mono text-mono-xs text-light-on-surface-muted">RAW INTELLECTUAL CAPITAL</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  <span className="px-2.5 py-1 rounded bg-light-surface-subtle border border-light-outline-variant font-body text-body-sm text-primary">People &amp; experts</span>
                  <span className="px-2.5 py-1 rounded bg-light-surface-subtle border border-light-outline-variant font-body text-body-sm text-primary">Processes &amp; workflows</span>
                  <span className="px-2.5 py-1 rounded bg-light-surface-subtle border border-light-outline-variant font-body text-body-sm text-primary">Business systems</span>
                  <span className="px-2.5 py-1 rounded bg-light-surface-subtle border border-light-outline-variant font-body text-body-sm text-primary">Documents &amp; engineering artefacts</span>
                  <span className="px-2.5 py-1 rounded bg-light-surface-subtle border border-light-outline-variant font-body text-body-sm text-primary">Historical decisions &amp; experience</span>
                </div>
              </div>
            </div>

            
            <div className="lg:col-span-3 bg-light-surface border border-light-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-lg">
              <div className="flex flex-col gap-gutter-md">
                <div>
                  <span className="font-mono text-mono-xs text-tertiary block mb-1">COMPLEMENTARY CAPABILITY</span>
                  <h3 className="font-headline text-headline-sm text-primary">External Foundation Models</h3>
                </div>
                <p className="font-body text-body-sm text-light-on-surface-muted text-pretty">
                  External LLMs provide general language, synthesis and reasoning capabilities that consume relevant Enterprise Intelligence. EIH does not require building a custom foundation model.
                </p>
              </div>

              <div className="bg-light-surface-subtle border border-light-outline-variant rounded p-gutter-md flex flex-col gap-2">
                <span className="font-mono text-mono-xs text-secondary">HOW THEY WORK TOGETHER</span>
                <p className="font-body text-body-sm text-primary">
                  Enterprise Intelligence supplies grounded domain truth; external models supply general reasoning.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-light-surface border border-secondary rounded-md p-gutter-lg">
            <span className="font-mono text-mono-xs text-secondary block mb-1">IMPORTANT ARCHITECTURAL DISTINCTION</span>
            <p className="font-body text-body-md text-primary font-medium text-pretty">
              Structured Context Engineering is the methodology used to engineer Enterprise Intelligence. It is not a synonym for the entire discipline, and Enterprise Intelligence is the resulting organisational capability and asset.
            </p>
          </div>
        </div>
      </section>

      
      <section className="bg-light-surface border-b border-light-outline-variant py-section-sm lg:py-section-lg">
        <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="max-w-3xl flex flex-col gap-gutter-md">
            <span className="font-mono text-mono-sm text-secondary uppercase">04 · WHAT CHANGES FOR THE ORGANISATION</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
              The shift is from depending on individual knowledge to engineering organisational intelligence.
            </h2>
          </div>

          
          <div className="border border-light-outline-variant rounded-md overflow-hidden">
            
            <div className="hidden md:grid md:grid-cols-2 bg-dark-surface text-dark-on-surface">
              <div className="px-gutter-lg py-gutter-md font-mono text-mono-sm uppercase text-dark-on-surface-muted border-r border-dark-outline">Today</div>
              <div className="px-gutter-lg py-gutter-md font-mono text-mono-sm uppercase text-accent-teal">With Enterprise Intelligence</div>
            </div>

            <div className="divide-y divide-light-outline-variant">
              <div className="grid grid-cols-1 md:grid-cols-2">
                <div className="px-gutter-lg py-gutter-md bg-light-surface-subtle md:border-r border-light-outline-variant">
                  <span className="md:hidden font-mono text-mono-xs text-light-on-surface-muted block mb-1">TODAY</span>
                  <p className="font-body text-body-md text-light-on-surface-muted">Knowledge distributed across people and documents</p>
                </div>
                <div className="px-gutter-lg py-gutter-md bg-light-surface">
                  <span className="md:hidden font-mono text-mono-xs text-secondary block mb-1">WITH ENTERPRISE INTELLIGENCE</span>
                  <p className="font-body text-body-md text-primary font-medium">Knowledge represented in connected structures</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2">
                <div className="px-gutter-lg py-gutter-md bg-light-surface-subtle md:border-r border-light-outline-variant">
                  <span className="md:hidden font-mono text-mono-xs text-light-on-surface-muted block mb-1">TODAY</span>
                  <p className="font-body text-body-md text-light-on-surface-muted">Context repeatedly reconstructed</p>
                </div>
                <div className="px-gutter-lg py-gutter-md bg-light-surface">
                  <span className="md:hidden font-mono text-mono-xs text-secondary block mb-1">WITH ENTERPRISE INTELLIGENCE</span>
                  <p className="font-body text-body-md text-primary font-medium">Context explicitly represented and reusable</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2">
                <div className="px-gutter-lg py-gutter-md bg-light-surface-subtle md:border-r border-light-outline-variant">
                  <span className="md:hidden font-mono text-mono-xs text-light-on-surface-muted block mb-1">TODAY</span>
                  <p className="font-body text-body-md text-light-on-surface-muted">Decisions depend heavily on individual experience</p>
                </div>
                <div className="px-gutter-lg py-gutter-md bg-light-surface">
                  <span className="md:hidden font-mono text-mono-xs text-secondary block mb-1">WITH ENTERPRISE INTELLIGENCE</span>
                  <p className="font-body text-body-md text-primary font-medium">Business rules and decision logic become more visible</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2">
                <div className="px-gutter-lg py-gutter-md bg-light-surface-subtle md:border-r border-light-outline-variant">
                  <span className="md:hidden font-mono text-mono-xs text-light-on-surface-muted block mb-1">TODAY</span>
                  <p className="font-body text-body-md text-light-on-surface-muted">Difficult to trace why something was decided</p>
                </div>
                <div className="px-gutter-lg py-gutter-md bg-light-surface">
                  <span className="md:hidden font-mono text-mono-xs text-secondary block mb-1">WITH ENTERPRISE INTELLIGENCE</span>
                  <p className="font-body text-body-md text-primary font-medium">Relationships, provenance and decisions can be traced</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2">
                <div className="px-gutter-lg py-gutter-md bg-light-surface-subtle md:border-r border-light-outline-variant">
                  <span className="md:hidden font-mono text-mono-xs text-light-on-surface-muted block mb-1">TODAY</span>
                  <p className="font-body text-body-md text-light-on-surface-muted">AI receives fragmented organisational context</p>
                </div>
                <div className="px-gutter-lg py-gutter-md bg-light-surface">
                  <span className="md:hidden font-mono text-mono-xs text-secondary block mb-1">WITH ENTERPRISE INTELLIGENCE</span>
                  <p className="font-body text-body-md text-primary font-medium">AI can access relevant, structured enterprise context</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2">
                <div className="px-gutter-lg py-gutter-md bg-light-surface-subtle md:border-r border-light-outline-variant">
                  <span className="md:hidden font-mono text-mono-xs text-light-on-surface-muted block mb-1">TODAY</span>
                  <p className="font-body text-body-md text-light-on-surface-muted">Knowledge transfer depends on individuals</p>
                </div>
                <div className="px-gutter-lg py-gutter-md bg-light-surface">
                  <span className="md:hidden font-mono text-mono-xs text-secondary block mb-1">WITH ENTERPRISE INTELLIGENCE</span>
                  <p className="font-body text-body-md text-primary font-medium">Organisational knowledge becomes easier to transfer and evolve</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-accent-teal-tint border border-secondary rounded-md p-gutter-lg">
            <span className="font-mono text-mono-xs text-secondary block mb-1">HUMAN AUGMENTATION PRINCIPLE</span>
            <p className="font-body text-body-md text-primary font-medium text-pretty">
              Engineering Enterprise Intelligence does not remove the need for experts or human judgement. The objective is to augment human capability and reduce unnecessary dependence on fragmented or undocumented knowledge.
            </p>
          </div>
        </div>
      </section>

      
      <section className="bg-light-surface-subtle border-b border-light-outline-variant py-section-sm lg:py-section-lg">
        <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="max-w-3xl flex flex-col gap-gutter-md">
            <span className="font-mono text-mono-sm text-secondary uppercase">05 · WHAT EIH DELIVERS</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
              Engineering outcomes you can build on.
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-secondary text-pretty">
              Tangible deliverables across six engineering categories. Specific artefacts depend on engagement scope and organisational maturity—not every engagement produces every artefact.
            </p>
          </div>

          
          <div className="bg-light-surface border border-light-outline-variant rounded-md divide-y divide-light-outline-variant">
            <div className="p-gutter-lg grid grid-cols-1 md:grid-cols-12 gap-gutter-sm md:items-baseline">
              <span className="md:col-span-1 font-mono text-mono-sm text-secondary">01</span>
              <h3 className="md:col-span-4 font-headline text-headline-sm text-primary">Enterprise Knowledge Inventory</h3>
              <p className="md:col-span-7 font-body text-body-md text-light-on-surface-muted">A structured view of critical knowledge sources, domains and knowledge ownership.</p>
            </div>
            <div className="p-gutter-lg grid grid-cols-1 md:grid-cols-12 gap-gutter-sm md:items-baseline">
              <span className="md:col-span-1 font-mono text-mono-sm text-secondary">02</span>
              <h3 className="md:col-span-4 font-headline text-headline-sm text-primary">Domain Models</h3>
              <p className="md:col-span-7 font-body text-body-md text-light-on-surface-muted">Explicit representations of entities, attributes, relationships and domain boundaries.</p>
            </div>
            <div className="p-gutter-lg grid grid-cols-1 md:grid-cols-12 gap-gutter-sm md:items-baseline">
              <span className="md:col-span-1 font-mono text-mono-sm text-secondary">03</span>
              <h3 className="md:col-span-4 font-headline text-headline-sm text-primary">Knowledge and Context Models</h3>
              <p className="md:col-span-7 font-body text-body-md text-light-on-surface-muted">Connected representations of business rules, constraints, states, processes and decision logic.</p>
            </div>
            <div className="p-gutter-lg grid grid-cols-1 md:grid-cols-12 gap-gutter-sm md:items-baseline">
              <span className="md:col-span-1 font-mono text-mono-sm text-secondary">04</span>
              <h3 className="md:col-span-4 font-headline text-headline-sm text-primary">Structured Context Assets</h3>
              <p className="md:col-span-7 font-body text-body-md text-light-on-surface-muted">Machine-readable and human-understandable representations of organisational knowledge.</p>
            </div>
            <div className="p-gutter-lg grid grid-cols-1 md:grid-cols-12 gap-gutter-sm md:items-baseline">
              <span className="md:col-span-1 font-mono text-mono-sm text-secondary">05</span>
              <h3 className="md:col-span-4 font-headline text-headline-sm text-primary">Governance and Traceability Frameworks</h3>
              <p className="md:col-span-7 font-body text-body-md text-light-on-surface-muted">Provenance, validation, ownership, access, versioning and change management.</p>
            </div>
            <div className="p-gutter-lg grid grid-cols-1 md:grid-cols-12 gap-gutter-sm md:items-baseline">
              <span className="md:col-span-1 font-mono text-mono-sm text-secondary">06</span>
              <h3 className="md:col-span-4 font-headline text-headline-sm text-primary">AI-Ready Context Foundations</h3>
              <p className="md:col-span-7 font-body text-body-md text-light-on-surface-muted">Governed context that can support AI assistants, retrieval, decision support and agentic workflows.</p>
            </div>
          </div>
        </div>
      </section>

      
      <section className="bg-light-surface border-b border-light-outline-variant py-section-sm lg:py-section-lg">
        <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="max-w-3xl flex flex-col gap-gutter-md">
            <span className="font-mono text-mono-sm text-secondary uppercase">06 · HOW AN ENGAGEMENT WORKS</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
              A practical path from discovery to operationalisation.
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-secondary text-pretty">
              Engagements can begin with a focused business domain or use case and expand progressively—without requiring a fixed-duration programme or predetermined scope.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
            <div className="bg-light-surface-subtle border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
              <span className="font-mono text-mono-sm text-secondary">01 · ASSESS</span>
              <h3 className="font-headline text-headline-sm text-primary">Assess</h3>
              <p className="font-body text-body-sm text-light-on-surface-muted">Understand the organisation, its knowledge landscape, strategic priorities and current AI ambitions.</p>
            </div>
            <div className="bg-light-surface-subtle border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
              <span className="font-mono text-mono-sm text-secondary">02 · DISCOVER &amp; MODEL</span>
              <h3 className="font-headline text-headline-sm text-primary">Discover and Model</h3>
              <p className="font-body text-body-sm text-light-on-surface-muted">Identify priority domains, engage relevant experts, extract knowledge and develop structured representations.</p>
            </div>
            <div className="bg-light-surface-subtle border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
              <span className="font-mono text-mono-sm text-secondary">03 · ENGINEER &amp; VALIDATE</span>
              <h3 className="font-headline text-headline-sm text-primary">Engineer and Validate</h3>
              <p className="font-body text-body-sm text-light-on-surface-muted">Build Enterprise Intelligence assets, validate them with domain experts, establish governance and test their usability.</p>
            </div>
            <div className="bg-dark-surface text-dark-on-surface rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
              <span className="font-mono text-mono-sm text-accent-teal">04 · OPERATIONALISE &amp; EVOLVE</span>
              <h3 className="font-headline text-headline-sm text-dark-on-surface">Operationalise and Evolve</h3>
              <p className="font-body text-body-sm text-dark-on-surface-muted">Integrate the assets into selected workflows, applications and AI initiatives. Establish ownership and continuous evolution.</p>
            </div>
          </div>
        </div>
      </section>

      
      <section className="bg-dark-surface text-dark-on-surface py-section-sm lg:py-section-lg">
        <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="max-w-3xl flex flex-col gap-gutter-md">
            <span className="font-mono text-mono-sm text-accent-teal uppercase">07 · THE THREE FOUNDATIONS</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-surface text-balance">
              Knowledge, People and Platforms—with AI as the catalyst.
            </h2>
          </div>

          
          <div className="flex flex-col gap-gutter-md">
            
            <div className="bg-secondary-blue-tint text-primary border border-tertiary rounded-md p-gutter-lg flex flex-col md:flex-row md:items-center justify-between gap-gutter-sm">
              <div>
                <span className="font-mono text-mono-xs text-tertiary block">CATALYST (NOT A FOURTH FOUNDATION)</span>
                <h3 className="font-headline text-headline-md text-primary">AI / Agentic AI</h3>
              </div>
              <p className="font-body text-body-sm text-light-on-surface-secondary">Leverages Enterprise Intelligence alongside its own general reasoning capabilities</p>
            </div>

            <div className="flex justify-center" aria-hidden="true"><span className="material-symbols-outlined text-accent-teal text-[22px]">arrow_upward</span></div>

            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg">
              <div className="bg-light-surface text-primary border-2 border-accent-teal rounded-md p-gutter-lg flex flex-col gap-2">
                <span className="font-mono text-mono-xs text-secondary">FOUNDATION 01 · KNOWLEDGE</span>
                <h3 className="font-headline text-headline-sm text-primary">Enterprise Intelligence</h3>
                <p className="font-body text-body-sm text-light-on-surface-secondary">The organisation's knowledge is discovered, structured and engineered into a connected, governed and reusable asset.</p>
              </div>
              <div className="bg-dark-surface-elevated border border-dark-outline rounded-md p-gutter-lg flex flex-col gap-2">
                <span className="font-mono text-mono-xs text-accent-teal">FOUNDATION 02 · PEOPLE</span>
                <h3 className="font-headline text-headline-sm text-dark-on-surface">People Transformation</h3>
                <p className="font-body text-body-sm text-dark-on-surface-muted">People develop the systems thinking, modelling and engineering capabilities needed to discover, understand, validate and evolve organisational knowledge.</p>
              </div>
              <div className="bg-dark-surface-elevated border border-dark-outline rounded-md p-gutter-lg flex flex-col gap-2">
                <span className="font-mono text-mono-xs text-accent-teal">FOUNDATION 03 · PLATFORMS</span>
                <h3 className="font-headline text-headline-sm text-dark-on-surface">Platform Transformation</h3>
                <p className="font-body text-body-sm text-dark-on-surface-muted">Technology architecture, infrastructure, integrations and operational capabilities make Enterprise Intelligence and AI usable at scale.</p>
              </div>
            </div>

            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md pt-gutter-sm border-t border-dark-outline font-body text-body-sm text-dark-on-surface-muted">
              <p><strong className="text-dark-on-surface font-semibold">Knowledge</strong> is transformed into Enterprise Intelligence.</p>
              <p><strong className="text-dark-on-surface font-semibold">People and Platforms</strong> enable and sustain that capability.</p>
              <p><strong className="text-dark-on-surface font-semibold">AI</strong> leverages Enterprise Intelligence alongside its own general reasoning capabilities.</p>
            </div>
          </div>
        </div>
      </section>

      
      <section className="bg-light-surface border-b border-light-outline-variant py-section-sm lg:py-section-lg">
        <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="max-w-3xl flex flex-col gap-gutter-md">
            <span className="font-mono text-mono-sm text-secondary uppercase">08 · WHY EIH</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
              An engineering discipline, not another AI implementation exercise.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-xl">
            <div className="border-t-2 border-secondary pt-gutter-md flex flex-col gap-2">
              <h3 className="font-headline text-headline-sm text-primary">Knowledge before technology</h3>
              <p className="font-body text-body-md text-light-on-surface-muted">Begin with organisational understanding rather than assuming a platform will discover the organisation's context.</p>
            </div>
            <div className="border-t-2 border-secondary pt-gutter-md flex flex-col gap-2">
              <h3 className="font-headline text-headline-sm text-primary">Engineering over documentation</h3>
              <p className="font-body text-body-md text-light-on-surface-muted">Create explicit, connected and reusable models, not just larger repositories of documents.</p>
            </div>
            <div className="border-t-2 border-secondary pt-gutter-md flex flex-col gap-2">
              <h3 className="font-headline text-headline-sm text-primary">People and technology together</h3>
              <p className="font-body text-body-md text-light-on-surface-muted">Build the human capability and technical architecture required to sustain Enterprise Intelligence.</p>
            </div>
            <div className="border-t-2 border-secondary pt-gutter-md flex flex-col gap-2">
              <h3 className="font-headline text-headline-sm text-primary">AI-ready by design</h3>
              <p className="font-body text-body-md text-light-on-surface-muted">Engineer context that can serve people, processes, applications and different AI platforms.</p>
            </div>
          </div>
        </div>
      </section>

      
      <section className="bg-light-surface-subtle py-section-sm lg:py-section-lg">
        <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-xl">
          <div className="max-w-2xl flex flex-col gap-gutter-md">
            <span className="font-mono text-mono-sm text-secondary uppercase">NEXT STEP</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
              Start with the intelligence already inside your organisation.
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-secondary text-pretty">
              Whether you are preparing for enterprise AI adoption, addressing fragmented organisational knowledge or looking to make years of engineering and domain experience reusable, EIH can help you define a practical starting point.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-md shrink-0">
            <Link to="/start-a-conversation" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-charcoal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-teal transition-colors duration-state-change">
              <span>Start a Conversation</span>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_forward</span>
            </Link>

            <Link to="/structured-context-engineering" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded border border-light-outline bg-light-surface text-primary font-label text-label-lg hover:border-secondary hover:text-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-teal transition-colors duration-state-change">
              <span>Explore Structured Context Engineering</span>
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}
