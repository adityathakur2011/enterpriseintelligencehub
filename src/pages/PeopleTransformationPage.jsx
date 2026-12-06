import { Link } from 'react-router-dom';

export default function PeopleTransformationPage() {
  return (
    <main id="top" className="flex-1">

      
      <section className="bg-light-surface border-b border-light-outline-variant py-section-sm lg:py-section-lg">
        <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-gutter-xs font-mono text-mono-sm text-light-on-surface-muted">
            <Link to="/" className="hover:text-secondary">Home</Link>
            <span aria-hidden="true">/</span>
            <span className="text-primary">People Transformation</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-2xl items-center">
            
            <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
              <div className="flex items-center gap-gutter-sm">
                <span role="status" className="inline-flex items-center px-2.5 py-1 rounded-sm bg-light-surface-subtle border border-light-outline-variant text-light-on-surface-muted font-mono text-mono-sm">
                  <span>PEOPLE TRANSFORMATION · SYSTEMS ENGINEERING FOR THE AI ERA</span>
                </span>
              </div>

              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-primary text-balance">Engineering Thinking for the AI Era.</h1>

              <div className="flex flex-col gap-gutter-md max-w-prose">
                <p className="font-body text-body-lg text-light-on-surface-secondary text-pretty">
                  AI can generate code, analyse information and execute tasks. But building dependable AI-enabled systems still requires people who can understand complex problems, model business context, design architectures and engineer reliable solutions.
                </p>
                <p className="font-body text-body-md text-light-on-surface-muted text-pretty">
                  EIH helps organisations develop these capabilities—not through generic AI literacy, prompt workshops or replacement narratives, but through a structured evolution of engineering capability.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
                <Link to="/start-a-conversation" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-charcoal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-teal transition-colors duration-state-change">
                  <span>Start a Conversation</span>
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_forward</span>
                </Link>

                <Link to="/understand-ei" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded border border-light-outline bg-light-surface text-primary font-label text-label-lg hover:border-secondary hover:text-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-teal transition-colors duration-state-change">
                  <span>Understand Enterprise Intelligence</span>
                </Link>
              </div>
            </div>

            
            <div className="lg:col-span-6">
              <figure className="bg-light-surface-subtle border border-light-outline-variant rounded-lg p-gutter-lg md:p-gutter-xl">
                
                <svg viewBox="0 0 540 295" className="hidden sm:block w-full h-auto" role="img" aria-labelledby="people-hero-title">
                  <title id="people-hero-title">Diagram showing the evolution from conventional delivery capabilities toward systems engineering and AI-enabled solution design</title>
                  <rect width="540" height="295" fill="#FFFFFF" rx="6" stroke="#E7EBF0"></rect>

                  
                  <rect x="24" y="42" width="194" height="210" rx="6" fill="#F7F8FA" stroke="#E7EBF0"></rect>
                  <text x="121" y="68" textAnchor="middle" fill="#535F70" fontFamily="IBM Plex Mono, monospace" fontSize="9" fontWeight="500">FOUNDATIONS RETAINED</text>
                  <text x="121" y="90" textAnchor="middle" fill="#14243A" fontFamily="Manrope, sans-serif" fontSize="13" fontWeight="700">Conventional Delivery</text>
                  <rect x="40" y="110" width="162" height="28" rx="4" fill="#FFFFFF" stroke="#E7EBF0"></rect>
                  <text x="121" y="128" textAnchor="middle" fill="#202B38" fontFamily="Inter, sans-serif" fontSize="10">Defined specifications</text>
                  <rect x="40" y="146" width="162" height="28" rx="4" fill="#FFFFFF" stroke="#E7EBF0"></rect>
                  <text x="121" y="164" textAnchor="middle" fill="#202B38" fontFamily="Inter, sans-serif" fontSize="10">Individual components</text>
                  <rect x="40" y="182" width="162" height="28" rx="4" fill="#FFFFFF" stroke="#E7EBF0"></rect>
                  <text x="121" y="200" textAnchor="middle" fill="#202B38" fontFamily="Inter, sans-serif" fontSize="10">Known system boundaries</text>

                  
                  <line x1="222" y1="147" x2="262" y2="147" stroke="#16A6A1" strokeWidth="2"></line>
                  <polygon points="268,147 258,142 258,152" fill="#16A6A1"></polygon>
                  <text x="245" y="135" textAnchor="middle" fill="#006A66" fontFamily="IBM Plex Mono, monospace" fontSize="8" fontWeight="500">EVOLVES</text>

                  
                  <rect x="272" y="42" width="244" height="210" rx="6" fill="#14243A"></rect>
                  <text x="394" y="68" textAnchor="middle" fill="#16A6A1" fontFamily="IBM Plex Mono, monospace" fontSize="9" fontWeight="500">AI-ERA CAPABILITY</text>
                  <text x="394" y="90" textAnchor="middle" fill="#FFFFFF" fontFamily="Manrope, sans-serif" fontSize="13" fontWeight="700">Systems &amp; Context Engineering</text>
                  <rect x="290" y="110" width="208" height="28" rx="4" fill="#202B38" stroke="#2D3F59"></rect>
                  <text x="394" y="128" textAnchor="middle" fill="#E7EBF0" fontFamily="Inter, sans-serif" fontSize="10">Clarify ambiguous domains</text>
                  <rect x="290" y="146" width="208" height="28" rx="4" fill="#202B38" stroke="#2D3F59"></rect>
                  <text x="394" y="164" textAnchor="middle" fill="#E7EBF0" fontFamily="Inter, sans-serif" fontSize="10">Model context, rules &amp; boundaries</text>
                  <rect x="290" y="182" width="208" height="28" rx="4" fill="#006A66"></rect>
                  <text x="394" y="200" textAnchor="middle" fill="#FFFFFF" fontFamily="Inter, sans-serif" fontSize="10" fontWeight="500">Architect &amp; govern AI-enabled systems</text>
                </svg>

                
                <div className="sm:hidden flex flex-col gap-gutter-sm">
                  <div className="bg-light-surface border border-light-outline-variant rounded p-3">
                    <span className="font-mono text-mono-xs text-light-on-surface-muted block mb-1">FOUNDATIONS RETAINED</span>
                    <p className="font-headline text-headline-sm text-primary">Conventional Delivery</p>
                    <p className="font-body text-body-sm text-light-on-surface-muted mt-1">Defined specifications · Individual components · Known boundaries</p>
                  </div>
                  <div className="flex justify-center" aria-hidden="true"><span className="material-symbols-outlined text-secondary text-[18px]">arrow_downward</span></div>
                  <div className="bg-dark-surface text-dark-on-surface rounded p-4">
                    <span className="font-mono text-mono-xs text-accent-teal block mb-1">AI-ERA CAPABILITY</span>
                    <p className="font-headline text-headline-sm text-dark-on-surface">Systems &amp; Context Engineering</p>
                    <p className="font-body text-body-sm text-dark-on-surface-muted mt-1">Clarify ambiguous domains · Model context &amp; rules · Architect and govern AI-enabled systems</p>
                  </div>
                </div>

                <figcaption className="mt-gutter-md pt-gutter-sm border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-2 text-light-on-surface-muted font-mono text-mono-xs">
                  <span>FIG 01 · CAPABILITY EVOLUTION</span>
                  <span>EI-P01</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      
      <section className="bg-light-surface-subtle border-b border-light-outline-variant py-section-sm lg:py-section-lg">
        <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="max-w-3xl flex flex-col gap-gutter-md">
            <span className="font-mono text-mono-sm text-secondary uppercase">01 · WHY CAPABILITIES MUST EVOLVE</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
              Conventional engineering foundations remain valuable—while the scope of engineering work expands.
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-secondary text-pretty">
              AI changes how work gets done, but it does not remove the need to understand, structure and engineer the systems in which that work happens.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl items-stretch">
            <div className="bg-light-surface border border-light-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-md">
              <span className="font-mono text-mono-xs text-light-on-surface-muted uppercase">CONVENTIONAL ENGINEERING EMPHASIS</span>
              <h3 className="font-headline text-headline-md text-primary">Valuable foundations</h3>
              <ul className="flex flex-col gap-gutter-sm font-body text-body-md text-light-on-surface-muted">
                <li>• Implementing defined requirements</li>
                <li>• Developing individual applications and components</li>
                <li>• Working with documents and predefined specifications</li>
                <li>• Solving problems within known system boundaries</li>
                <li>• Manually coordinating processes and integrations</li>
              </ul>
            </div>

            <div className="bg-accent-teal-tint border border-secondary rounded-md p-gutter-xl flex flex-col gap-gutter-md">
              <span className="font-mono text-mono-xs text-secondary uppercase">AI-ERA ENGINEERING EMPHASIS</span>
              <h3 className="font-headline text-headline-md text-primary">Expanded systems scope</h3>
              <ul className="flex flex-col gap-gutter-sm font-body text-body-md text-primary">
                <li>• Discovering and clarifying ambiguous requirements</li>
                <li>• Decomposing complex problems into manageable systems</li>
                <li>• Modelling domains, knowledge and operational context</li>
                <li>• Designing architectures involving people, software, models and agents</li>
                <li>• Orchestrating workflows and managing dependencies</li>
                <li>• Evaluating, governing and continuously improving AI-enabled systems</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      
      <section className="bg-light-surface border-b border-light-outline-variant py-section-sm lg:py-section-lg">
        <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="max-w-3xl flex flex-col gap-gutter-md">
            <span className="font-mono text-mono-sm text-secondary uppercase">02 · THE CAPABILITY MODEL</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
              Five connected capabilities for engineering AI-enabled systems.
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-secondary text-pretty">
              These are complementary capabilities that reinforce one another in real engineering work—not five independent training courses.
            </p>
          </div>

          <div className="bg-light-surface-subtle border border-light-outline-variant rounded-md divide-y divide-light-outline-variant">
            <div className="p-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-md">
              <div className="lg:col-span-5 flex flex-col gap-1">
                <span className="font-mono text-mono-xs text-secondary">01 · SYSTEMS THINKING</span>
                <h3 className="font-headline text-headline-md text-primary">Systems Thinking</h3>
                <p className="font-body text-body-sm text-light-on-surface-muted">Understand the complete system rather than isolated tasks or components.</p>
              </div>
              <div className="lg:col-span-7 flex flex-wrap gap-2 items-start content-start">
                <span className="px-3 py-1.5 rounded bg-light-surface border border-light-outline-variant font-body text-body-sm text-primary">Systems thinking &amp; systems engineering</span>
                <span className="px-3 py-1.5 rounded bg-light-surface border border-light-outline-variant font-body text-body-sm text-primary">Problem decomposition &amp; abstraction</span>
                <span className="px-3 py-1.5 rounded bg-light-surface border border-light-outline-variant font-body text-body-sm text-primary">Requirements discovery &amp; elicitation</span>
                <span className="px-3 py-1.5 rounded bg-light-surface border border-light-outline-variant font-body text-body-sm text-primary">Dependencies, constraints &amp; interactions</span>
              </div>
            </div>

            <div className="p-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-md">
              <div className="lg:col-span-5 flex flex-col gap-1">
                <span className="font-mono text-mono-xs text-secondary">02 · KNOWLEDGE &amp; CONTEXT MODELLING</span>
                <h3 className="font-headline text-headline-md text-primary">Knowledge and Context Modelling</h3>
                <p className="font-body text-body-sm text-light-on-surface-muted">Make complex business knowledge explicit, structured and reusable.</p>
              </div>
              <div className="lg:col-span-7 flex flex-wrap gap-2 items-start content-start">
                <span className="px-3 py-1.5 rounded bg-light-surface border border-light-outline-variant font-body text-body-sm text-primary">Domain &amp; information modelling</span>
                <span className="px-3 py-1.5 rounded bg-light-surface border border-light-outline-variant font-body text-body-sm text-primary">Entities, relationships, states &amp; behaviours</span>
                <span className="px-3 py-1.5 rounded bg-light-surface border border-light-outline-variant font-body text-body-sm text-primary">Business rules &amp; decision logic</span>
                <span className="px-3 py-1.5 rounded bg-light-surface border border-light-outline-variant font-body text-body-sm text-primary">Knowledge elicitation &amp; validation</span>
                <span className="px-3 py-1.5 rounded bg-light-surface border border-light-outline-variant font-body text-body-sm text-primary">Structured Context Engineering principles</span>
              </div>
            </div>

            <div className="p-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-md">
              <div className="lg:col-span-5 flex flex-col gap-1">
                <span className="font-mono text-mono-xs text-secondary">03 · ARCHITECTURE &amp; DESIGN</span>
                <h3 className="font-headline text-headline-md text-primary">Architecture and Design</h3>
                <p className="font-body text-body-sm text-light-on-surface-muted">Design solutions that remain understandable, modular and adaptable.</p>
              </div>
              <div className="lg:col-span-7 flex flex-wrap gap-2 items-start content-start">
                <span className="px-3 py-1.5 rounded bg-light-surface border border-light-outline-variant font-body text-body-sm text-primary">Architecture &amp; design principles</span>
                <span className="px-3 py-1.5 rounded bg-light-surface border border-light-outline-variant font-body text-body-sm text-primary">Data structures &amp; information architecture</span>
                <span className="px-3 py-1.5 rounded bg-light-surface border border-light-outline-variant font-body text-body-sm text-primary">Modularity, SOLID &amp; design patterns</span>
                <span className="px-3 py-1.5 rounded bg-light-surface border border-light-outline-variant font-body text-body-sm text-primary">Domain-Driven Design</span>
                <span className="px-3 py-1.5 rounded bg-light-surface border border-light-outline-variant font-body text-body-sm text-primary">Microservices &amp; event-driven architecture</span>
                <span className="px-3 py-1.5 rounded bg-light-surface border border-light-outline-variant font-body text-body-sm text-primary">State management &amp; system boundaries</span>
              </div>
            </div>

            <div className="p-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-md">
              <div className="lg:col-span-5 flex flex-col gap-1">
                <span className="font-mono text-mono-xs text-secondary">04 · AI &amp; AGENTIC ENGINEERING</span>
                <h3 className="font-headline text-headline-md text-primary">AI and Agentic Engineering</h3>
                <p className="font-body text-body-sm text-light-on-surface-muted">Design systems in which AI models and agents operate within defined business context and workflows.</p>
              </div>
              <div className="lg:col-span-7 flex flex-wrap gap-2 items-start content-start">
                <span className="px-3 py-1.5 rounded bg-light-surface border border-light-outline-variant font-body text-body-sm text-primary">RAG &amp; context management</span>
                <span className="px-3 py-1.5 rounded bg-light-surface border border-light-outline-variant font-body text-body-sm text-primary">Workflow orchestration &amp; async processing</span>
                <span className="px-3 py-1.5 rounded bg-light-surface border border-light-outline-variant font-body text-body-sm text-primary">Agentic workflows &amp; multi-agent coordination</span>
                <span className="px-3 py-1.5 rounded bg-light-surface border border-light-outline-variant font-body text-body-sm text-primary">Human-in-the-loop design</span>
                <span className="px-3 py-1.5 rounded bg-light-surface border border-light-outline-variant font-body text-body-sm text-primary">Model &amp; agent evaluation</span>
              </div>
            </div>

            <div className="p-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-md bg-dark-surface text-dark-on-surface rounded-b-md">
              <div className="lg:col-span-5 flex flex-col gap-1">
                <span className="font-mono text-mono-xs text-accent-teal">05 · ENGINEERING FOR RELIABILITY</span>
                <h3 className="font-headline text-headline-md text-dark-on-surface">Engineering for Reliability</h3>
                <p className="font-body text-body-sm text-dark-on-surface-muted">Make AI-enabled systems dependable, observable and governable.</p>
              </div>
              <div className="lg:col-span-7 flex flex-wrap gap-2 items-start content-start">
                <span className="px-3 py-1.5 rounded bg-dark-surface-elevated border border-dark-outline font-body text-body-sm text-dark-on-surface">Guardrails &amp; control mechanisms</span>
                <span className="px-3 py-1.5 rounded bg-dark-surface-elevated border border-dark-outline font-body text-body-sm text-dark-on-surface">Testing &amp; validation</span>
                <span className="px-3 py-1.5 rounded bg-dark-surface-elevated border border-dark-outline font-body text-body-sm text-dark-on-surface">Resilience &amp; failure handling</span>
                <span className="px-3 py-1.5 rounded bg-dark-surface-elevated border border-dark-outline font-body text-body-sm text-dark-on-surface">Observability &amp; monitoring</span>
                <span className="px-3 py-1.5 rounded bg-dark-surface-elevated border border-dark-outline font-body text-body-sm text-dark-on-surface">Security, governance &amp; traceability</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      
      <section className="bg-light-surface-subtle border-b border-light-outline-variant py-section-sm lg:py-section-lg">
        <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="max-w-3xl flex flex-col gap-gutter-md">
            <span className="font-mono text-mono-sm text-secondary uppercase">03 · CAPABILITY EVOLUTION</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
              Building on existing expertise—not turning everyone into an AI researcher.
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-secondary text-pretty">
              Business analysts, architects, developers, domain experts, solution designers and technology leaders can expand their existing strengths to design, engineer and govern AI-enabled systems.
            </p>
          </div>

          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter-sm">
            <div className="bg-light-surface border border-light-outline-variant rounded-md p-gutter-md">
              <span className="font-mono text-mono-xs text-light-on-surface-muted block mb-1">STAGE 01</span>
              <p className="font-headline text-headline-sm text-primary">Existing experience &amp; roles</p>
            </div>
            <div className="bg-light-surface border border-light-outline-variant rounded-md p-gutter-md">
              <span className="font-mono text-mono-xs text-secondary block mb-1">STAGE 02</span>
              <p className="font-headline text-headline-sm text-primary">Expanded engineering mindset</p>
            </div>
            <div className="bg-light-surface border border-light-outline-variant rounded-md p-gutter-md">
              <span className="font-mono text-mono-xs text-secondary block mb-1">STAGE 03</span>
              <p className="font-headline text-headline-sm text-primary">Systems &amp; modelling capabilities</p>
            </div>
            <div className="bg-dark-surface text-dark-on-surface rounded-md p-gutter-md">
              <span className="font-mono text-mono-xs text-accent-teal block mb-1">STAGE 04</span>
              <p className="font-headline text-headline-sm text-dark-on-surface">AI-enabled engineering teams</p>
            </div>
          </div>

          
          <div className="bg-light-surface border border-light-outline-variant rounded-md divide-y divide-light-outline-variant">
            <div className="p-gutter-lg grid grid-cols-1 md:grid-cols-12 gap-gutter-sm md:items-center">
              <span className="md:col-span-5 font-headline text-headline-sm text-primary">Business analysts</span>
              <span className="md:col-span-2 font-mono text-mono-xs text-secondary">EVOLVES TOWARD →</span>
              <span className="md:col-span-5 font-body text-body-md text-primary font-medium">Requirements and context engineers</span>
            </div>
            <div className="p-gutter-lg grid grid-cols-1 md:grid-cols-12 gap-gutter-sm md:items-center">
              <span className="md:col-span-5 font-headline text-headline-sm text-primary">Architects</span>
              <span className="md:col-span-2 font-mono text-mono-xs text-secondary">EVOLVES TOWARD →</span>
              <span className="md:col-span-5 font-body text-body-md text-primary font-medium">AI-enabled systems and solution architects</span>
            </div>
            <div className="p-gutter-lg grid grid-cols-1 md:grid-cols-12 gap-gutter-sm md:items-center">
              <span className="md:col-span-5 font-headline text-headline-sm text-primary">Developers</span>
              <span className="md:col-span-2 font-mono text-mono-xs text-secondary">EVOLVES TOWARD →</span>
              <span className="md:col-span-5 font-body text-body-md text-primary font-medium">AI and agentic solution engineers</span>
            </div>
            <div className="p-gutter-lg grid grid-cols-1 md:grid-cols-12 gap-gutter-sm md:items-center">
              <span className="md:col-span-5 font-headline text-headline-sm text-primary">Domain experts</span>
              <span className="md:col-span-2 font-mono text-mono-xs text-secondary">EVOLVES TOWARD →</span>
              <span className="md:col-span-5 font-body text-body-md text-primary font-medium">Knowledge and decision-model contributors</span>
            </div>
            <div className="p-gutter-lg grid grid-cols-1 md:grid-cols-12 gap-gutter-sm md:items-center">
              <span className="md:col-span-5 font-headline text-headline-sm text-primary">Technology leaders</span>
              <span className="md:col-span-2 font-mono text-mono-xs text-secondary">EVOLVES TOWARD →</span>
              <span className="md:col-span-5 font-body text-body-md text-primary font-medium">Enterprise AI architecture and governance leaders</span>
            </div>
          </div>
          <p className="font-body text-body-sm text-light-on-surface-muted">
            These are illustrative capability evolutions—not rigid job-title replacements.
          </p>
        </div>
      </section>

      
      <section className="bg-dark-surface text-dark-on-surface py-section-sm lg:py-section-lg">
        <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="max-w-3xl flex flex-col gap-gutter-md">
            <span className="font-mono text-mono-sm text-accent-teal uppercase">04 · CONNECTION TO ENTERPRISE INTELLIGENCE</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-surface text-balance">
              Knowledge, People and Platforms—with AI as the catalyst.
            </h2>
          </div>

          <div className="flex flex-col gap-gutter-md">
            <div className="bg-secondary-blue-tint text-primary border border-tertiary rounded-md p-gutter-lg flex flex-col md:flex-row md:items-center justify-between gap-gutter-sm">
              <div>
                <span className="font-mono text-mono-xs text-tertiary block">AI — THE CATALYST (NOT A FOURTH FOUNDATION)</span>
                <h3 className="font-headline text-headline-md text-primary">AI Models &amp; Agentic Systems</h3>
              </div>
              <p className="font-body text-body-sm text-light-on-surface-secondary">Use organisational context alongside general reasoning to support decisions, workflows and automation.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg">
              <div className="bg-dark-surface-elevated border border-dark-outline rounded-md p-gutter-lg flex flex-col gap-2">
                <span className="font-mono text-mono-xs text-accent-teal">FOUNDATION 01 · KNOWLEDGE</span>
                <h3 className="font-headline text-headline-sm text-dark-on-surface">Knowledge Transformation</h3>
                <p className="font-body text-body-sm text-dark-on-surface-muted">Organisational knowledge is discovered, elicited, structured and modelled through Enterprise Intelligence Engineering and Structured Context Engineering—creating Enterprise Intelligence.</p>
              </div>
              <div className="bg-light-surface text-primary border-2 border-accent-teal rounded-md p-gutter-lg flex flex-col gap-2">
                <span className="font-mono text-mono-xs text-secondary">FOUNDATION 02 · PEOPLE</span>
                <h3 className="font-headline text-headline-sm text-primary">People Transformation</h3>
                <p className="font-body text-body-sm text-light-on-surface-secondary">People develop the systems thinking, modelling and engineering capabilities required to create, validate and evolve Enterprise Intelligence.</p>
              </div>
              <div className="bg-dark-surface-elevated border border-dark-outline rounded-md p-gutter-lg flex flex-col gap-2">
                <span className="font-mono text-mono-xs text-accent-teal">FOUNDATION 03 · PLATFORMS</span>
                <h3 className="font-headline text-headline-sm text-dark-on-surface">Platform Transformation</h3>
                <p className="font-body text-body-sm text-dark-on-surface-muted">Technology architecture, infrastructure, integrations and AI platforms operationalise and sustain these capabilities at scale.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      
      <section className="bg-light-surface border-b border-light-outline-variant py-section-sm lg:py-section-lg">
        <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="max-w-3xl flex flex-col gap-gutter-md">
            <span className="font-mono text-mono-sm text-secondary uppercase">05 · EIH APPROACH</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
              An adaptable capability-building approach grounded in real work.
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-secondary text-pretty">
              Capabilities are built alongside real organisational problems, context models and solution designs—not as a fixed-duration or one-size-fits-all training programme.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-gutter-md">
            <div className="bg-light-surface-subtle border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-1.5">
              <span className="font-mono text-mono-xs text-secondary">01 · ASSESS</span>
              <h3 className="font-headline text-headline-sm text-primary">Assess</h3>
              <p className="font-body text-body-sm text-light-on-surface-muted">Understand current roles, capabilities, engineering practices and organisational needs.</p>
            </div>
            <div className="bg-light-surface-subtle border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-1.5">
              <span className="font-mono text-mono-xs text-secondary">02 · IDENTIFY</span>
              <h3 className="font-headline text-headline-sm text-primary">Identify</h3>
              <p className="font-body text-body-sm text-light-on-surface-muted">Map capability gaps against the organisation's Enterprise Intelligence and AI ambitions.</p>
            </div>
            <div className="bg-light-surface-subtle border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-1.5">
              <span className="font-mono text-mono-xs text-secondary">03 · DEVELOP</span>
              <h3 className="font-headline text-headline-sm text-primary">Develop</h3>
              <p className="font-body text-body-sm text-light-on-surface-muted">Build relevant systems thinking, modelling and engineering capabilities.</p>
            </div>
            <div className="bg-light-surface-subtle border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-1.5">
              <span className="font-mono text-mono-xs text-secondary">04 · APPLY</span>
              <h3 className="font-headline text-headline-sm text-primary">Apply</h3>
              <p className="font-body text-body-sm text-light-on-surface-muted">Work on real organisational problems, context models and AI-enabled solution designs.</p>
            </div>
            <div className="bg-dark-surface text-dark-on-surface rounded-md p-gutter-lg flex flex-col gap-1.5">
              <span className="font-mono text-mono-xs text-accent-teal">05 · EVOLVE</span>
              <h3 className="font-headline text-headline-sm text-dark-on-surface">Evolve</h3>
              <p className="font-body text-body-sm text-dark-on-surface-muted">Embed capabilities into teams, practices and ongoing engineering work.</p>
            </div>
          </div>
        </div>
      </section>

      
      <section className="bg-light-surface-subtle border-b border-light-outline-variant py-section-sm lg:py-section-lg">
        <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-lg">
          <div className="max-w-3xl flex flex-col gap-gutter-sm">
            <span className="font-mono text-mono-sm text-secondary uppercase">06 · TECHNICAL DEPTH ON DEMAND</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
              Engineering disciplines behind the capability model.
            </h2>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            <details className="bg-light-surface border border-light-outline-variant rounded-md p-gutter-lg">
              <summary className="flex items-center justify-between gap-gutter-md cursor-pointer list-none font-label text-label-lg text-primary hover:text-secondary">
                <span>Architecture &amp; Domain Design: DDD, bounded contexts, SOLID and design patterns</span>
                <span className="material-symbols-outlined text-[20px] text-secondary shrink-0" aria-hidden="true">expand_more</span>
              </summary>
              <div className="pt-gutter-md mt-gutter-md border-t border-light-outline-variant font-body text-body-sm text-light-on-surface-muted">
                Domain-Driven Design and bounded contexts keep semantic models aligned with real business boundaries, while SOLID principles and modular design patterns ensure AI-enabled components remain maintainable and testable as requirements evolve.
              </div>
            </details>

            <details className="bg-light-surface border border-light-outline-variant rounded-md p-gutter-lg">
              <summary className="flex items-center justify-between gap-gutter-md cursor-pointer list-none font-label text-label-lg text-primary hover:text-secondary">
                <span>Execution &amp; Orchestration: Event-driven architecture, state machines and workflows</span>
                <span className="material-symbols-outlined text-[20px] text-secondary shrink-0" aria-hidden="true">expand_more</span>
              </summary>
              <div className="pt-gutter-md mt-gutter-md border-t border-light-outline-variant font-body text-body-sm text-light-on-surface-muted">
                Event-driven architecture, asynchronous processing and explicit state machines govern how multi-step workflows and agentic tasks transition safely across long-running business processes without losing operational state.
              </div>
            </details>

            <details className="bg-light-surface border border-light-outline-variant rounded-md p-gutter-lg">
              <summary className="flex items-center justify-between gap-gutter-md cursor-pointer list-none font-label text-label-lg text-primary hover:text-secondary">
                <span>AI Context, Control &amp; Reliability: RAG, agent coordination, HITL and evaluation</span>
                <span className="material-symbols-outlined text-[20px] text-secondary shrink-0" aria-hidden="true">expand_more</span>
              </summary>
              <div className="pt-gutter-md mt-gutter-md border-t border-light-outline-variant font-body text-body-sm text-light-on-surface-muted">
                Structured context management pairs retrieval with governed domain rules, human-in-the-loop checkpoints and systematic model/agent evaluation, testing and observability so production systems remain traceable and dependable.
              </div>
            </details>
          </div>
        </div>
      </section>

      
      <section className="bg-light-surface py-section-sm lg:py-section-lg">
        <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-xl">
          <div className="max-w-2xl flex flex-col gap-gutter-md">
            <span className="font-mono text-mono-sm text-secondary uppercase">NEXT STEP</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
              Build the Capabilities Before You Need Them.
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-secondary text-pretty">
              The organisations that make meaningful progress with AI will need more than access to powerful models. They will need people who can understand their business, engineer its knowledge and design dependable systems around it. EIH helps organisations develop those capabilities.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-md shrink-0">
            <Link to="/start-a-conversation" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-charcoal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-teal transition-colors duration-state-change">
              <span>Start a Conversation</span>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_forward</span>
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}
