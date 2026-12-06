import { Link } from 'react-router-dom';

export default function UnderstandEIPage() {
  return (
    <main id="top" className="flex-1">

      
      <section className="bg-light-surface border-b border-light-outline-variant py-section-sm lg:py-section-lg">
        <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-gutter-xs font-mono text-mono-sm text-light-on-surface-muted">
            <Link to="/" className="hover:text-secondary">Home</Link>
            <span aria-hidden="true">/</span>
            <span className="text-primary">Understand EI</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-2xl items-center">
            
            <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
              <div className="flex items-center gap-gutter-sm">
                <span role="status" className="inline-flex items-center px-2.5 py-1 rounded-sm bg-light-surface-subtle border border-light-outline-variant text-light-on-surface-muted font-mono text-mono-sm">
                  <span>UNDERSTAND ENTERPRISE INTELLIGENCE</span>
                </span>
              </div>

              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-primary text-balance">Your organisation already has intelligence. Make it usable.</h1>

              <div className="flex flex-col gap-gutter-md max-w-prose">
                <p className="font-body text-body-lg text-light-on-surface-secondary text-pretty">
                  Organisations accumulate valuable knowledge throughout their operations—in people, experience, processes, systems, documents, business rules and decisions. Yet it is often fragmented, undocumented or dependent on individual memory.
                </p>
                <p className="font-body text-body-md text-light-on-surface-muted text-pretty">
                  Enterprise Intelligence makes that organisational knowledge explicit, structured, connected, governed and usable by both people and AI systems. It is not simply a knowledge repository, document store or chatbot.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
                <Link to="/science-behind-ei" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-charcoal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-teal transition-colors duration-state-change">
                  <span>Explore the Science Behind EI</span>
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_forward</span>
                </Link>

                <Link to="/engineer-ei" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded border border-light-outline bg-light-surface text-primary font-label text-label-lg hover:border-secondary hover:text-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-teal transition-colors duration-state-change">
                  <span>See How We Engineer It</span>
                </Link>
              </div>
            </div>

            
            <div className="lg:col-span-6">
              <figure className="bg-light-surface-subtle border border-light-outline-variant rounded-lg p-gutter-lg md:p-gutter-xl">
                
                <svg viewBox="0 0 540 300" className="hidden sm:block w-full h-auto" role="img" aria-labelledby="understand-hero-title">
                  <title id="understand-hero-title">Architectural diagram showing distributed organisational knowledge converging into Enterprise Intelligence for people and AI systems</title>
                  <rect width="540" height="300" fill="#FFFFFF" rx="6" stroke="#E7EBF0"></rect>

                  
                  <text x="24" y="34" fill="#535F70" fontFamily="IBM Plex Mono, monospace" fontSize="9" fontWeight="500">DISTRIBUTED KNOWLEDGE</text>
                  <rect x="24" y="48" width="146" height="34" rx="4" fill="#F7F8FA" stroke="#E7EBF0"></rect>
                  <text x="97" y="69" textAnchor="middle" fill="#202B38" fontFamily="Inter, sans-serif" fontSize="11" fontWeight="500">People &amp; Expertise</text>
                  <rect x="24" y="92" width="146" height="34" rx="4" fill="#F7F8FA" stroke="#E7EBF0"></rect>
                  <text x="97" y="113" textAnchor="middle" fill="#202B38" fontFamily="Inter, sans-serif" fontSize="11" fontWeight="500">Processes &amp; Operations</text>
                  <rect x="24" y="136" width="146" height="34" rx="4" fill="#F7F8FA" stroke="#E7EBF0"></rect>
                  <text x="97" y="157" textAnchor="middle" fill="#202B38" fontFamily="Inter, sans-serif" fontSize="11" fontWeight="500">Business Systems</text>
                  <rect x="24" y="180" width="146" height="34" rx="4" fill="#F7F8FA" stroke="#E7EBF0"></rect>
                  <text x="97" y="201" textAnchor="middle" fill="#202B38" fontFamily="Inter, sans-serif" fontSize="11" fontWeight="500">Documents &amp; Artefacts</text>
                  <rect x="24" y="224" width="146" height="34" rx="4" fill="#F7F8FA" stroke="#E7EBF0"></rect>
                  <text x="97" y="245" textAnchor="middle" fill="#202B38" fontFamily="Inter, sans-serif" fontSize="11" fontWeight="500">Rules &amp; Decisions</text>

                  
                  <g stroke="#16A6A1" strokeWidth="1.5">
                    <line x1="170" y1="65" x2="246" y2="128"></line>
                    <line x1="170" y1="109" x2="246" y2="142"></line>
                    <line x1="170" y1="153" x2="246" y2="153"></line>
                    <line x1="170" y1="197" x2="246" y2="164"></line>
                    <line x1="170" y1="241" x2="246" y2="178"></line>
                  </g>
                  <polygon points="254,153 242,147 242,159" fill="#16A6A1"></polygon>

                  
                  <rect x="258" y="48" width="258" height="210" rx="6" fill="#14243A"></rect>
                  <text x="387" y="78" textAnchor="middle" fill="#16A6A1" fontFamily="IBM Plex Mono, monospace" fontSize="9" fontWeight="500">VISIBLE · CONNECTED · GOVERNED</text>
                  <text x="387" y="106" textAnchor="middle" fill="#FFFFFF" fontFamily="Manrope, sans-serif" fontSize="16" fontWeight="700">Enterprise Intelligence</text>

                  <rect x="280" y="128" width="214" height="28" rx="4" fill="#202B38" stroke="#2D3F59"></rect>
                  <text x="387" y="146" textAnchor="middle" fill="#E7EBF0" fontFamily="Inter, sans-serif" fontSize="10">Explicit domain meaning &amp; rules</text>

                  <rect x="280" y="164" width="214" height="28" rx="4" fill="#202B38" stroke="#2D3F59"></rect>
                  <text x="387" y="182" textAnchor="middle" fill="#E7EBF0" fontFamily="Inter, sans-serif" fontSize="10">Connected dependencies &amp; provenance</text>

                  <rect x="280" y="204" width="214" height="32" rx="4" fill="#006A66"></rect>
                  <text x="387" y="224" textAnchor="middle" fill="#FFFFFF" fontFamily="IBM Plex Mono, monospace" fontSize="9">USABLE BY PEOPLE &amp; AI SYSTEMS</text>
                </svg>

                
                <div className="sm:hidden flex flex-col gap-gutter-sm">
                  <div className="bg-light-surface border border-light-outline-variant rounded p-3">
                    <span className="font-mono text-mono-xs text-light-on-surface-muted block mb-1">DISTRIBUTED KNOWLEDGE</span>
                    <p className="font-body text-body-sm text-primary">People, processes, systems, documents, rules and institutional decisions</p>
                  </div>
                  <div className="flex justify-center" aria-hidden="true"><span className="material-symbols-outlined text-secondary text-[18px]">arrow_downward</span></div>
                  <div className="bg-dark-surface text-dark-on-surface rounded p-3">
                    <span className="font-mono text-mono-xs text-accent-teal block mb-1">VISIBLE · CONNECTED · GOVERNED</span>
                    <p className="font-headline text-headline-sm text-dark-on-surface">Enterprise Intelligence</p>
                    <p className="font-body text-body-sm text-dark-on-surface-muted mt-1">Explicit meaning, rules, dependencies and provenance—usable by people and AI systems</p>
                  </div>
                </div>

                <figcaption className="mt-gutter-md pt-gutter-sm border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-2 text-light-on-surface-muted font-mono text-mono-xs">
                  <span>FIG 01 · MAKING ORGANISATIONAL INTELLIGENCE USABLE</span>
                  <span>EI-U01</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      
      <section className="bg-light-surface-subtle border-b border-light-outline-variant py-section-sm lg:py-section-lg">
        <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="max-w-3xl flex flex-col gap-gutter-md">
            <span className="font-mono text-mono-sm text-secondary uppercase">01 · WHERE ORGANISATIONAL INTELLIGENCE LIVES</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
              Intelligence is distributed across the organisation—not located in one system.
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-secondary text-pretty">
              No single database, document folder or department holds the full picture of how your business operates. Organisational intelligence is spread across five distinct sources.
            </p>
          </div>

          <div className="bg-light-surface border border-light-outline-variant rounded-md divide-y divide-light-outline-variant">
            <div className="p-gutter-lg grid grid-cols-1 md:grid-cols-12 gap-gutter-sm md:items-baseline">
              <span className="md:col-span-2 font-mono text-mono-xs text-secondary">01 · PEOPLE</span>
              <h3 className="md:col-span-4 font-headline text-headline-sm text-primary">People &amp; Expertise</h3>
              <p className="md:col-span-6 font-body text-body-sm text-light-on-surface-muted">Tacit judgement, domain depth and unwritten operational awareness held by experienced staff.</p>
            </div>
            <div className="p-gutter-lg grid grid-cols-1 md:grid-cols-12 gap-gutter-sm md:items-baseline">
              <span className="md:col-span-2 font-mono text-mono-xs text-secondary">02 · PROCESSES</span>
              <h3 className="md:col-span-4 font-headline text-headline-sm text-primary">Processes &amp; Operational Experience</h3>
              <p className="md:col-span-6 font-body text-body-sm text-light-on-surface-muted">Operational workflows, handoffs, approvals and exception-handling experience.</p>
            </div>
            <div className="p-gutter-lg grid grid-cols-1 md:grid-cols-12 gap-gutter-sm md:items-baseline">
              <span className="md:col-span-2 font-mono text-mono-xs text-secondary">03 · SYSTEMS</span>
              <h3 className="md:col-span-4 font-headline text-headline-sm text-primary">Business Systems &amp; Applications</h3>
              <p className="md:col-span-6 font-body text-body-sm text-light-on-surface-muted">Applications, data schemas, integration contracts and embedded runtime logic.</p>
            </div>
            <div className="p-gutter-lg grid grid-cols-1 md:grid-cols-12 gap-gutter-sm md:items-baseline">
              <span className="md:col-span-2 font-mono text-mono-xs text-secondary">04 · ARTEFACTS</span>
              <h3 className="md:col-span-4 font-headline text-headline-sm text-primary">Documents &amp; Engineering Artefacts</h3>
              <p className="md:col-span-6 font-body text-body-sm text-light-on-surface-muted">Policies, specifications, architecture diagrams, source code and delivery records.</p>
            </div>
            <div className="p-gutter-lg grid grid-cols-1 md:grid-cols-12 gap-gutter-sm md:items-baseline">
              <span className="md:col-span-2 font-mono text-mono-xs text-secondary">05 · RULES &amp; DECISIONS</span>
              <h3 className="md:col-span-4 font-headline text-headline-sm text-primary">Rules, Decisions &amp; Institutional History</h3>
              <p className="md:col-span-6 font-body text-body-sm text-light-on-surface-muted">Business rules, trade-offs, design decisions and institutional experience accumulated over time.</p>
            </div>
          </div>
        </div>
      </section>

      
      <section className="bg-light-surface border-b border-light-outline-variant py-section-sm lg:py-section-lg">
        <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="max-w-3xl flex flex-col gap-gutter-md">
            <span className="font-mono text-mono-sm text-secondary uppercase">02 · FROM DATA TO ENTERPRISE INTELLIGENCE</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
              Why having data and documents is not the same as having Enterprise Intelligence.
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-secondary text-pretty">
              These four concepts describe different layers of organisational understanding—offered as a practical conceptual distinction rather than a rigid linear hierarchy.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
            <div className="bg-light-surface-subtle border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-2">
              <span className="font-mono text-mono-xs text-light-on-surface-muted">01 · DATA</span>
              <h3 className="font-headline text-headline-sm text-primary">Data</h3>
              <p className="font-body text-body-sm text-light-on-surface-muted">Records of events, transactions and observations captured by operational systems.</p>
            </div>
            <div className="bg-light-surface-subtle border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-2">
              <span className="font-mono text-mono-xs text-light-on-surface-muted">02 · INFORMATION</span>
              <h3 className="font-headline text-headline-sm text-primary">Information</h3>
              <p className="font-body text-body-sm text-light-on-surface-muted">Data interpreted in a meaningful context for reporting, analysis or communication.</p>
            </div>
            <div className="bg-light-surface-subtle border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-2">
              <span className="font-mono text-mono-xs text-secondary">03 · KNOWLEDGE</span>
              <h3 className="font-headline text-headline-sm text-primary">Knowledge</h3>
              <p className="font-body text-body-sm text-light-on-surface-muted">Accumulated understanding, relationships, rules and experience across people and artefacts.</p>
            </div>
            <div className="bg-dark-surface text-dark-on-surface border-2 border-accent-teal rounded-md p-gutter-lg flex flex-col gap-2">
              <span className="font-mono text-mono-xs text-accent-teal">04 · ENGINEERED CAPABILITY</span>
              <h3 className="font-headline text-headline-sm text-dark-on-surface">Enterprise Intelligence</h3>
              <p className="font-body text-body-sm text-dark-on-surface-muted">Organisational knowledge made explicit, connected, governed and operationally usable.</p>
            </div>
          </div>
        </div>
      </section>

      
      <section className="bg-light-surface-subtle border-b border-light-outline-variant py-section-sm lg:py-section-lg">
        <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="max-w-3xl flex flex-col gap-gutter-md">
            <span className="font-mono text-mono-sm text-secondary uppercase">03 · THE MISSING LAYER IN AI ADOPTION</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
              General reasoning meets organisation-specific context.
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-secondary text-pretty">
              External foundation models bring powerful general reasoning capabilities, but they do not automatically possess your proprietary business context, internal rules, operational dependencies and institutional knowledge. Combining both creates a stronger foundation for enterprise AI.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
            <div className="lg:col-span-5 bg-light-surface border border-light-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-sm">
              <span className="font-mono text-mono-xs text-tertiary uppercase">COMPLEMENTARY ELEMENT 01</span>
              <h3 className="font-headline text-headline-md text-primary">External Foundation Models</h3>
              <p className="font-body text-body-md text-light-on-surface-muted">Provide general language, synthesis and reasoning capabilities across broad domains—without knowing how your specific enterprise operates.</p>
            </div>

            <div className="lg:col-span-2 flex items-center justify-center">
              <div className="bg-accent-teal-tint border border-secondary rounded-full w-12 h-12 flex items-center justify-center font-headline text-headline-md text-secondary" aria-label="Combined with">+</div>
            </div>

            <div className="lg:col-span-5 bg-dark-surface text-dark-on-surface border-2 border-accent-teal rounded-md p-gutter-xl flex flex-col gap-gutter-sm">
              <span className="font-mono text-mono-xs text-accent-teal uppercase">COMPLEMENTARY ELEMENT 02</span>
              <h3 className="font-headline text-headline-md text-dark-on-surface">Enterprise Intelligence</h3>
              <p className="font-body text-body-md text-dark-on-surface-muted">Supplies organisation-specific structured context: your domain definitions, business rules, dependencies, constraints and governed decisions.</p>
            </div>
          </div>
        </div>
      </section>

      
      <section className="bg-light-surface border-b border-light-outline-variant py-section-sm lg:py-section-lg">
        <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="max-w-3xl flex flex-col gap-gutter-md">
            <span className="font-mono text-mono-sm text-secondary uppercase">04 · OUTSIDE-IN VERSUS INSIDE-OUT</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
              Why enterprise context should shape AI adoption.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl items-stretch">
            <div className="bg-light-surface-subtle border border-light-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-md">
              <div>
                <span className="font-mono text-mono-xs text-tertiary block mb-1">OUTSIDE-IN · PLATFORM-FIRST</span>
                <h3 className="font-headline text-headline-md text-primary">Begin with AI platforms and models</h3>
              </div>
              <p className="font-body text-body-md text-light-on-surface-muted text-pretty">
                Begins with external AI platforms and models, then attempts to connect organisational context afterwards. Platform-first AI can deliver early value on focused tasks—but scaling across complex operations becomes harder when business knowledge, rules and dependencies remain fragmented.
              </p>
            </div>

            <div className="bg-accent-teal-tint border border-secondary rounded-md p-gutter-xl flex flex-col gap-gutter-md">
              <div>
                <span className="font-mono text-mono-xs text-secondary block mb-1">INSIDE-OUT · RECOMMENDED</span>
                <h3 className="font-headline text-headline-md text-primary">Begin with organisational knowledge</h3>
              </div>
              <p className="font-body text-body-md text-primary text-pretty">
                Begins with organisational knowledge—making it explicit and structured, transforming people capabilities and establishing appropriate platforms and architecture. External AI models remain essential, reasoning over and operationalising governed enterprise context.
              </p>
            </div>
          </div>
        </div>
      </section>

      
      <section className="bg-dark-surface text-dark-on-surface py-section-sm lg:py-section-lg">
        <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="max-w-3xl flex flex-col gap-gutter-md">
            <span className="font-mono text-mono-sm text-accent-teal uppercase">05 · THREE INTEGRATED FOUNDATIONS</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-surface text-balance">
              Knowledge, People and Platforms—with AI as the catalyst.
            </h2>
            <p className="font-body text-body-lg text-dark-on-surface-muted text-pretty">
              AI is the catalyst that uses and amplifies these capabilities—it is not a fourth foundation.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg">
            <div className="bg-light-surface text-primary border-2 border-accent-teal rounded-md p-gutter-lg flex flex-col gap-2">
              <span className="font-mono text-mono-xs text-secondary">FOUNDATION 01 · KNOWLEDGE</span>
              <h3 className="font-headline text-headline-sm text-primary">Knowledge Transformation</h3>
              <p className="font-body text-body-sm text-light-on-surface-secondary">Discover, extract, structure, model and govern organisational knowledge. This creates Enterprise Intelligence.</p>
            </div>
            <div className="bg-dark-surface-elevated border border-dark-outline rounded-md p-gutter-lg flex flex-col gap-2">
              <span className="font-mono text-mono-xs text-accent-teal">FOUNDATION 02 · PEOPLE</span>
              <h3 className="font-headline text-headline-sm text-dark-on-surface">People Transformation</h3>
              <p className="font-body text-body-sm text-dark-on-surface-muted">Develop systems thinking, modelling, knowledge elicitation and engineering capabilities across your teams.</p>
            </div>
            <div className="bg-dark-surface-elevated border border-dark-outline rounded-md p-gutter-lg flex flex-col gap-2">
              <span className="font-mono text-mono-xs text-accent-teal">FOUNDATION 03 · PLATFORMS</span>
              <h3 className="font-headline text-headline-sm text-dark-on-surface">Platform Transformation</h3>
              <p className="font-body text-body-sm text-dark-on-surface-muted">Provide the architecture, infrastructure, integrations and technology needed to operationalise and sustain Enterprise Intelligence and AI.</p>
            </div>
          </div>
        </div>
      </section>

      
      <section className="bg-light-surface border-b border-light-outline-variant py-section-sm lg:py-section-lg">
        <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="max-w-3xl flex flex-col gap-gutter-md">
            <span className="font-mono text-mono-sm text-secondary uppercase">06 · BUSINESS IMPLICATIONS</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
              What changes for the organisation.
            </h2>
          </div>

          <div className="bg-light-surface-subtle border border-light-outline-variant rounded-md divide-y divide-light-outline-variant">
            <div className="p-gutter-lg flex items-start gap-gutter-md">
              <span className="font-mono text-mono-sm text-secondary font-semibold">01</span>
              <p className="font-body text-body-md text-primary">Organisational knowledge becomes less dependent on individual memory.</p>
            </div>
            <div className="p-gutter-lg flex items-start gap-gutter-md">
              <span className="font-mono text-mono-sm text-secondary font-semibold">02</span>
              <p className="font-body text-body-md text-primary">Business context becomes reusable across teams and workflows.</p>
            </div>
            <div className="p-gutter-lg flex items-start gap-gutter-md">
              <span className="font-mono text-mono-sm text-secondary font-semibold">03</span>
              <p className="font-body text-body-md text-primary">Decisions can be supported with more explicit and traceable context.</p>
            </div>
            <div className="p-gutter-lg flex items-start gap-gutter-md">
              <span className="font-mono text-mono-sm text-secondary font-semibold">04</span>
              <p className="font-body text-body-md text-primary">Automation can account for relevant rules and dependencies.</p>
            </div>
            <div className="p-gutter-lg flex items-start gap-gutter-md">
              <span className="font-mono text-mono-sm text-secondary font-semibold">05</span>
              <p className="font-body text-body-md text-primary">AI adoption can build on a stronger enterprise knowledge foundation.</p>
            </div>
          </div>
        </div>
      </section>

      
      <section className="bg-light-surface-subtle py-section-sm lg:py-section-lg">
        <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="max-w-3xl flex flex-col gap-gutter-md">
            <span className="font-mono text-mono-sm text-secondary uppercase">07 · CONTINUE THE JOURNEY</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
              Explore the science, the engineering discipline and your starting point.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-md">
            <Link to="/science-behind-ei" className="bg-light-surface border border-light-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-sm hover:border-secondary transition-colors duration-state-change">
              <div>
                <span className="font-mono text-mono-xs text-secondary block mb-1">WHY IT IS NECESSARY</span>
                <h3 className="font-headline text-headline-sm text-primary">The Science Behind EI</h3>
                <p className="font-body text-body-sm text-light-on-surface-muted mt-1">Six cognitive, complexity and context challenges behind enterprise AI.</p>
              </div>
              <span className="inline-flex items-center gap-1 font-label text-label-md text-secondary">Read the argument <span className="material-symbols-outlined text-[16px]" aria-hidden="true">arrow_forward</span></span>
            </Link>

            <Link to="/engineer-ei" className="bg-light-surface border border-light-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-sm hover:border-secondary transition-colors duration-state-change">
              <div>
                <span className="font-mono text-mono-xs text-secondary block mb-1">HOW EIH MAKES IT HAPPEN</span>
                <h3 className="font-headline text-headline-sm text-primary">Enterprise Intelligence Engineering</h3>
                <p className="font-body text-body-sm text-light-on-surface-muted mt-1">Our engineering discipline, architecture, lifecycle and deliverables.</p>
              </div>
              <span className="inline-flex items-center gap-1 font-label text-label-md text-secondary">Explore the discipline <span className="material-symbols-outlined text-[16px]" aria-hidden="true">arrow_forward</span></span>
            </Link>

            <Link to="/structured-context-engineering" className="bg-light-surface border border-light-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-sm hover:border-secondary transition-colors duration-state-change">
              <div>
                <span className="font-mono text-mono-xs text-secondary block mb-1">THE CORE METHODOLOGY</span>
                <h3 className="font-headline text-headline-sm text-primary">Structured Context Engineering</h3>
                <p className="font-body text-body-sm text-light-on-surface-muted mt-1">How context is modelled, governed and operationalised.</p>
              </div>
              <span className="inline-flex items-center gap-1 font-label text-label-md text-secondary">Explore SCE <span className="material-symbols-outlined text-[16px]" aria-hidden="true">arrow_forward</span></span>
            </Link>

            <Link to="/people-transformation" className="bg-light-surface border border-light-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-sm hover:border-secondary transition-colors duration-state-change">
              <div>
                <span className="font-mono text-mono-xs text-light-on-surface-muted block mb-1">HUMAN CAPABILITY · PLANNED</span>
                <h3 className="font-headline text-headline-sm text-primary">People Transformation</h3>
                <p className="font-body text-body-sm text-light-on-surface-muted mt-1">Systems thinking, modelling and knowledge elicitation skills.</p>
              </div>
              <span className="inline-flex items-center gap-1 font-label text-label-md text-secondary">Explore People Transformation <span className="material-symbols-outlined text-[16px]" aria-hidden="true">arrow_forward</span></span>
            </Link>

            <Link to="/start-a-conversation" className="md:col-span-2 bg-primary text-on-primary rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-sm hover:bg-charcoal transition-colors duration-state-change">
              <div>
                <span className="font-mono text-mono-xs text-accent-teal block mb-1">EXECUTIVE ENQUIRY · PLANNED</span>
                <h3 className="font-headline text-headline-md text-on-primary">Start a Conversation</h3>
                <p className="font-body text-body-sm text-dark-on-surface-muted mt-1">Discuss how Enterprise Intelligence applies to your organisation and define a practical starting point.</p>
              </div>
              <span className="inline-flex items-center gap-1 font-label text-label-lg text-accent-teal">Start a Conversation <span className="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_forward</span></span>
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}
