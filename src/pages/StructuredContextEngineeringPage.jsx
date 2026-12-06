import { Link } from 'react-router-dom';

export default function StructuredContextEngineeringPage() {
  return (
    <main id="top" className="flex-1">

      
      <section className="bg-light-surface border-b border-light-outline-variant py-section-sm lg:py-section-lg">
        <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-gutter-xs font-mono text-mono-sm text-light-on-surface-muted">
            <Link to="/" className="hover:text-secondary">Home</Link>
            <span aria-hidden="true">/</span>
            <Link to="/engineer-ei" className="hover:text-secondary">Engineer EI</Link>
            <span aria-hidden="true">/</span>
            <span className="text-primary">Structured Context Engineering</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-2xl items-center">
            
            <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
              <div className="flex items-center gap-gutter-sm">
                <span role="status" className="inline-flex items-center px-2.5 py-1 rounded-sm bg-light-surface-subtle border border-light-outline-variant text-light-on-surface-muted font-mono text-mono-sm">
                  <span>CORE METHODOLOGY · STRUCTURED CONTEXT ENGINEERING</span>
                </span>
              </div>

              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-primary text-balance">Engineering the Context That Makes Enterprise Knowledge Usable.</h1>

              <p className="font-headline text-headline-sm text-secondary text-pretty">
                "Don't give AI more information. Give AI better-structured information."
              </p>

              <p className="font-body text-body-lg text-light-on-surface-secondary text-pretty max-w-prose">
                Structured Context Engineering (SCE) is the technology-independent methodology that transforms fragmented organisational knowledge into structured, connected, governed and reusable context—creating Enterprise Intelligence as the engineered outcome for people and AI.
              </p>

              <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
                <a href="#sce-lifecycle" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-charcoal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-teal transition-colors duration-state-change">
                  <span>Explore the 8-Stage Lifecycle</span>
                </a>

                <Link to="/engineer-ei" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded border border-light-outline bg-light-surface text-primary font-label text-label-lg hover:border-secondary hover:text-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-teal transition-colors duration-state-change">
                  <span>Enterprise Intelligence Engineering</span>
                </Link>
              </div>
            </div>

            
            <div className="lg:col-span-6">
              <figure className="bg-light-surface-subtle border border-light-outline-variant rounded-lg p-gutter-lg md:p-gutter-xl">
                
                <svg viewBox="0 0 540 300" className="hidden sm:block w-full h-auto" role="img" aria-labelledby="sce-hero-title">
                  <title id="sce-hero-title">Diagram showing Structured Context Engineering as the technology-independent methodology transforming organisational knowledge into Enterprise Intelligence for people and AI</title>
                  <rect width="540" height="300" fill="#FFFFFF" rx="6" stroke="#E7EBF0"></rect>

                  
                  <rect x="24" y="42" width="144" height="206" rx="6" fill="#F7F8FA" stroke="#E7EBF0"></rect>
                  <text x="96" y="68" textAnchor="middle" fill="#535F70" fontFamily="IBM Plex Mono, monospace" fontSize="9" fontWeight="500">INPUTS</text>
                  <text x="96" y="90" textAnchor="middle" fill="#14243A" fontFamily="Manrope, sans-serif" fontSize="12" fontWeight="700">Organisational</text>
                  <text x="96" y="106" textAnchor="middle" fill="#14243A" fontFamily="Manrope, sans-serif" fontSize="12" fontWeight="700">Knowledge</text>
                  <text x="96" y="138" textAnchor="middle" fill="#535F70" fontFamily="Inter, sans-serif" fontSize="10">Experts &amp; tacit rules</text>
                  <text x="96" y="158" textAnchor="middle" fill="#535F70" fontFamily="Inter, sans-serif" fontSize="10">Documents &amp; specs</text>
                  <text x="96" y="178" textAnchor="middle" fill="#535F70" fontFamily="Inter, sans-serif" fontSize="10">Systems &amp; code</text>
                  <text x="96" y="198" textAnchor="middle" fill="#535F70" fontFamily="Inter, sans-serif" fontSize="10">Decisions &amp; policies</text>

                  
                  <line x1="172" y1="145" x2="198" y2="145" stroke="#16A6A1" strokeWidth="2"></line>
                  <polygon points="204,145 194,140 194,150" fill="#16A6A1"></polygon>

                  
                  <rect x="206" y="42" width="144" height="206" rx="6" fill="#F2FFFD" stroke="#16A6A1" strokeWidth="1.5"></rect>
                  <text x="278" y="68" textAnchor="middle" fill="#006A66" fontFamily="IBM Plex Mono, monospace" fontSize="9" fontWeight="500">METHODOLOGY</text>
                  <text x="278" y="90" textAnchor="middle" fill="#14243A" fontFamily="Manrope, sans-serif" fontSize="12" fontWeight="700">Structured Context</text>
                  <text x="278" y="106" textAnchor="middle" fill="#14243A" fontFamily="Manrope, sans-serif" fontSize="12" fontWeight="700">Engineering</text>
                  <text x="278" y="138" textAnchor="middle" fill="#202B38" fontFamily="Inter, sans-serif" fontSize="10">Discover &amp; extract</text>
                  <text x="278" y="158" textAnchor="middle" fill="#202B38" fontFamily="Inter, sans-serif" fontSize="10">Validate &amp; structure</text>
                  <text x="278" y="178" textAnchor="middle" fill="#202B38" fontFamily="Inter, sans-serif" fontSize="10">Model &amp; govern</text>
                  <text x="278" y="198" textAnchor="middle" fill="#202B38" fontFamily="Inter, sans-serif" fontSize="10">Represent &amp; serve</text>
                  <rect x="220" y="216" width="116" height="20" rx="3" fill="#006A66"></rect>
                  <text x="278" y="229" textAnchor="middle" fill="#FFFFFF" fontFamily="IBM Plex Mono, monospace" fontSize="8">TECH-INDEPENDENT</text>

                  
                  <line x1="354" y1="145" x2="380" y2="145" stroke="#16A6A1" strokeWidth="2"></line>
                  <polygon points="386,145 376,140 376,150" fill="#16A6A1"></polygon>

                  
                  <rect x="388" y="42" width="128" height="206" rx="6" fill="#14243A"></rect>
                  <text x="452" y="68" textAnchor="middle" fill="#16A6A1" fontFamily="IBM Plex Mono, monospace" fontSize="9" fontWeight="500">OUTCOME</text>
                  <text x="452" y="90" textAnchor="middle" fill="#FFFFFF" fontFamily="Manrope, sans-serif" fontSize="12" fontWeight="700">Enterprise</text>
                  <text x="452" y="106" textAnchor="middle" fill="#FFFFFF" fontFamily="Manrope, sans-serif" fontSize="12" fontWeight="700">Intelligence</text>
                  <text x="452" y="138" textAnchor="middle" fill="#E7EBF0" fontFamily="Inter, sans-serif" fontSize="10">Explicit semantics</text>
                  <text x="452" y="158" textAnchor="middle" fill="#E7EBF0" fontFamily="Inter, sans-serif" fontSize="10">Governed context</text>
                  <text x="452" y="178" textAnchor="middle" fill="#E7EBF0" fontFamily="Inter, sans-serif" fontSize="10">People &amp; workflows</text>
                  <text x="452" y="198" textAnchor="middle" fill="#E7EBF0" fontFamily="Inter, sans-serif" fontSize="10">LLMs &amp; AI agents</text>
                </svg>

                
                <div className="sm:hidden flex flex-col gap-gutter-sm">
                  <div className="bg-light-surface border border-light-outline-variant rounded p-3">
                    <span className="font-mono text-mono-xs text-light-on-surface-muted block mb-1">01 · INPUTS</span>
                    <p className="font-body text-body-sm text-primary">Fragmented organisational knowledge across experts, documents, systems and decisions</p>
                  </div>
                  <div className="flex justify-center" aria-hidden="true"><span className="material-symbols-outlined text-secondary text-[18px]">arrow_downward</span></div>
                  <div className="bg-accent-teal-tint border border-secondary rounded p-3">
                    <span className="font-mono text-mono-xs text-secondary block mb-1">02 · METHODOLOGY (TECH-INDEPENDENT)</span>
                    <p className="font-headline text-headline-sm text-primary">Structured Context Engineering</p>
                    <p className="font-body text-body-sm text-primary mt-1">Discover, extract, validate, structure, model, govern, represent and operationalise</p>
                  </div>
                  <div className="flex justify-center" aria-hidden="true"><span className="material-symbols-outlined text-secondary text-[18px]">arrow_downward</span></div>
                  <div className="bg-dark-surface text-dark-on-surface rounded p-3">
                    <span className="font-mono text-mono-xs text-accent-teal block mb-1">03 · ENGINEERED OUTCOME</span>
                    <p className="font-headline text-headline-sm text-dark-on-surface">Enterprise Intelligence</p>
                    <p className="font-body text-body-sm text-dark-on-surface-muted mt-1">Governed, reusable context for people, workflows, LLMs and AI agents</p>
                  </div>
                </div>

                <figcaption className="mt-gutter-md pt-gutter-sm border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-2 text-light-on-surface-muted font-mono text-mono-xs">
                  <span>FIG 01 · METHODOLOGY TO OUTCOME</span>
                  <span>EI-E02</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      
      <section className="bg-light-surface-subtle border-b border-light-outline-variant py-section-sm lg:py-section-lg">
        <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="max-w-3xl flex flex-col gap-gutter-md">
            <span className="font-mono text-mono-sm text-secondary uppercase">01 · THE CONTEXT PROBLEM</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
              Information is available, but its meaning and relationships remain fragmented.
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-secondary text-pretty">
              Disconnected documents, databases, requirements and individual expertise do not automatically create coherent enterprise context. Adding more files or larger prompt windows cannot supply relationships, business rules and decision constraints that were never made explicit.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl">
            <div className="bg-light-surface border border-light-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-md">
              <span className="font-mono text-mono-xs text-light-on-surface-muted uppercase">RAW INFORMATION VOLUME</span>
              <h3 className="font-headline text-headline-md text-primary">What most organisations have today</h3>
              <ul className="flex flex-col gap-gutter-sm font-body text-body-md text-light-on-surface-muted">
                <li>• Separate documents, wikis and requirements with overlapping or outdated terms</li>
                <li>• Relational tables and codebases that record implementation without business intent</li>
                <li>• Policy exceptions and jurisdictional variations known only to senior practitioners</li>
                <li>• Retrieval tools returning text snippets without dependency or rule lineage</li>
              </ul>
            </div>

            <div className="bg-accent-teal-tint border border-secondary rounded-md p-gutter-xl flex flex-col gap-gutter-md">
              <span className="font-mono text-mono-xs text-secondary uppercase">COHERENT ENTERPRISE CONTEXT</span>
              <h3 className="font-headline text-headline-md text-primary">What complex reasoning requires</h3>
              <ul className="flex flex-col gap-gutter-sm font-body text-body-md text-primary">
                <li>• Canonical domain terms and explicit relationships across systems and teams</li>
                <li>• Machine-readable and human-understandable rules, constraints and state transitions</li>
                <li>• Traceable provenance showing where each rule applies and why it exists</li>
                <li>• Task-relevant context packages that preserve necessary domain semantics</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      
      <section className="bg-light-surface border-b border-light-outline-variant py-section-sm lg:py-section-lg">
        <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="max-w-3xl flex flex-col gap-gutter-md">
            <span className="font-mono text-mono-sm text-secondary uppercase">02 · WHAT SCE ENGINEERS</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
              The structural components of organisational context.
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-secondary text-pretty">
              Enterprise context is more than a glossary or a static data schema. SCE engineers six interconnected structural dimensions so that representations preserve the semantics required for real operational tasks.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
            <div className="bg-light-surface-subtle border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-2">
              <span className="font-mono text-mono-xs text-secondary">01 · STATIC STRUCTURE</span>
              <h3 className="font-headline text-headline-sm text-primary">Entities and attributes</h3>
              <p className="font-body text-body-sm text-light-on-surface-muted">Core business concepts, canonical definitions, identifiers and domain properties.</p>
            </div>
            <div className="bg-light-surface-subtle border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-2">
              <span className="font-mono text-mono-xs text-secondary">02 · TOPOLOGY</span>
              <h3 className="font-headline text-headline-sm text-primary">Relationships and dependencies</h3>
              <p className="font-body text-body-sm text-light-on-surface-muted">How entities, teams, systems and upstream/downstream obligations depend on one another.</p>
            </div>
            <div className="bg-light-surface-subtle border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-2">
              <span className="font-mono text-mono-xs text-secondary">03 · BOUNDARIES</span>
              <h3 className="font-headline text-headline-sm text-primary">Rules and constraints</h3>
              <p className="font-body text-body-sm text-light-on-surface-muted">Invariants, regulatory limits, eligibility criteria and constraints that rule out invalid combinations.</p>
            </div>
            <div className="bg-light-surface-subtle border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-2">
              <span className="font-mono text-mono-xs text-secondary">04 · DYNAMICS</span>
              <h3 className="font-headline text-headline-sm text-primary">States and transitions</h3>
              <p className="font-body text-body-sm text-light-on-surface-muted">Valid lifecycle stages, preconditions and allowed state changes across time and events.</p>
            </div>
            <div className="bg-light-surface-subtle border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-2">
              <span className="font-mono text-mono-xs text-secondary">05 · EXECUTION</span>
              <h3 className="font-headline text-headline-sm text-primary">Processes and behaviours</h3>
              <p className="font-body text-body-sm text-light-on-surface-muted">End-to-end operational sequences, handoffs, exception paths and system interactions.</p>
            </div>
            <div className="bg-light-surface-subtle border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-2">
              <span className="font-mono text-mono-xs text-secondary">06 · REASONING</span>
              <h3 className="font-headline text-headline-sm text-primary">Decision logic and conditions</h3>
              <p className="font-body text-body-sm text-light-on-surface-muted">Conditional branching, trade-offs, escalation thresholds and context-dependent criteria.</p>
            </div>
          </div>

          <details className="bg-light-surface-subtle border border-light-outline-variant rounded-md p-gutter-lg">
            <summary className="flex items-center justify-between gap-gutter-md cursor-pointer list-none font-label text-label-lg text-primary hover:text-secondary">
              <span>Technical depth: Why a class diagram alone cannot capture enterprise context</span>
              <span className="material-symbols-outlined text-[20px] text-secondary shrink-0" aria-hidden="true">expand_more</span>
            </summary>
            <div className="pt-gutter-md mt-gutter-md border-t border-light-outline-variant font-body text-body-sm text-light-on-surface-muted">
              A class or entity-relationship diagram captures static nouns and structural links, but omits temporal state transitions, conditional business rules, jurisdictional exceptions, process sequencing and decision rationale. SCE models both static structure and dynamic semantics so that context remains faithful to how the enterprise actually operates.
            </div>
          </details>
        </div>
      </section>

      
      <section id="sce-lifecycle" className="bg-light-surface-subtle border-b border-light-outline-variant py-section-sm lg:py-section-lg">
        <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="max-w-3xl flex flex-col gap-gutter-md">
            <span className="font-mono text-mono-sm text-secondary uppercase">03 · THE SCE LIFECYCLE</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
              From knowledge discovery to operationalised context.
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-secondary text-pretty">
              Eight iterative engineering stages turn raw organisational knowledge into governed, operational context—with continuous validation and evolution built into the cycle.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
            <div className="bg-light-surface border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-1.5">
              <span className="font-mono text-mono-xs text-secondary">01 · DISCOVER</span>
              <h3 className="font-headline text-headline-sm text-primary">Discover</h3>
              <p className="font-body text-body-sm text-light-on-surface-muted">Locate critical domains, owners, systems and knowledge sources.</p>
            </div>
            <div className="bg-light-surface border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-1.5">
              <span className="font-mono text-mono-xs text-secondary">02 · EXTRACT</span>
              <h3 className="font-headline text-headline-sm text-primary">Extract</h3>
              <p className="font-body text-body-sm text-light-on-surface-muted">Elicit tacit knowledge from experts and extract semantics from artefacts.</p>
            </div>
            <div className="bg-light-surface border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-1.5">
              <span className="font-mono text-mono-xs text-secondary">03 · VALIDATE</span>
              <h3 className="font-headline text-headline-sm text-primary">Validate</h3>
              <p className="font-body text-body-sm text-light-on-surface-muted">Investigate inconsistencies, distinguish genuine conflicts from valid contextual variations, and validate the applicable rules and scope with domain owners.</p>
            </div>
            <div className="bg-light-surface border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-1.5">
              <span className="font-mono text-mono-xs text-secondary">04 · STRUCTURE</span>
              <h3 className="font-headline text-headline-sm text-primary">Structure</h3>
              <p className="font-body text-body-sm text-light-on-surface-muted">Normalise terminology, taxonomies, entity boundaries and domain concepts.</p>
            </div>
            <div className="bg-light-surface border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-1.5">
              <span className="font-mono text-mono-xs text-secondary">05 · MODEL</span>
              <h3 className="font-headline text-headline-sm text-primary">Model</h3>
              <p className="font-body text-body-sm text-light-on-surface-muted">Formalise relationships, rules, states, behaviours and decision logic.</p>
            </div>
            <div className="bg-light-surface border border-secondary rounded-md p-gutter-lg flex flex-col gap-1.5">
              <span className="font-mono text-mono-xs text-secondary">06 · GOVERN</span>
              <h3 className="font-headline text-headline-sm text-primary">Govern</h3>
              <p className="font-body text-body-sm text-light-on-surface-muted">Enforce provenance, traceability, access control, versioning and evolution.</p>
            </div>
            <div className="bg-light-surface border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-1.5">
              <span className="font-mono text-mono-xs text-secondary">07 · REPRESENT</span>
              <h3 className="font-headline text-headline-sm text-primary">Represent</h3>
              <p className="font-body text-body-sm text-light-on-surface-muted">Encode context into semantic, graph, structured and retrieval-ready forms.</p>
            </div>
            <div className="bg-dark-surface text-dark-on-surface rounded-md p-gutter-lg flex flex-col gap-1.5">
              <span className="font-mono text-mono-xs text-accent-teal">08 · OPERATIONALISE</span>
              <h3 className="font-headline text-headline-sm text-dark-on-surface">Operationalise</h3>
              <p className="font-body text-body-sm text-dark-on-surface-muted">Deliver context via pipelines to people, workflows, apps and AI agents.</p>
            </div>
          </div>

          <div className="bg-accent-teal-tint border border-secondary rounded-md p-gutter-lg flex items-start gap-gutter-sm">
            <span className="material-symbols-outlined text-secondary text-[20px] shrink-0 mt-0.5" aria-hidden="true">sync</span>
            <p className="font-body text-body-md text-primary">
              <strong className="font-semibold">Iterative refinement &amp; context evolution:</strong> Operational feedback, policy updates and edge cases discovered in production continuously loop back into validation, modelling and governance.
            </p>
          </div>
        </div>
      </section>

      
      <section className="bg-light-surface border-b border-light-outline-variant py-section-sm lg:py-section-lg">
        <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="max-w-3xl flex flex-col gap-gutter-md">
            <span className="font-mono text-mono-sm text-secondary uppercase">04 · CONTEXT ARCHITECTURE</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
              How semantic, graph, vector and structured representations work together.
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-secondary text-pretty">
              No single storage mechanism handles every context requirement. SCE separates the semantic model from its implementation mechanisms—combining graphs, structured stores and vector indices under unified governance.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
            
            <div className="lg:col-span-8 flex flex-col gap-gutter-sm">
              <div className="bg-dark-surface text-dark-on-surface border-2 border-accent-teal rounded-md p-gutter-lg flex flex-col gap-2">
                <span className="font-mono text-mono-xs text-accent-teal">SEMANTIC &amp; MODELLING LAYER</span>
                <h3 className="font-headline text-headline-sm text-dark-on-surface">Ontologies, Taxonomies &amp; Domain Models</h3>
                <p className="font-body text-body-sm text-dark-on-surface-muted">Defines canonical concepts, relationships, rules, constraints and decision semantics independent of any single database or AI vendor.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-sm">
                <div className="bg-light-surface-subtle border border-light-outline-variant rounded-md p-gutter-md flex flex-col gap-1">
                  <span className="font-mono text-mono-xs text-secondary">GRAPH</span>
                  <h4 className="font-headline text-headline-sm text-primary">Knowledge Graphs</h4>
                  <p className="font-body text-body-sm text-light-on-surface-muted">Multi-hop dependencies, lineage and entity relationships.</p>
                </div>
                <div className="bg-light-surface-subtle border border-light-outline-variant rounded-md p-gutter-md flex flex-col gap-1">
                  <span className="font-mono text-mono-xs text-secondary">STRUCTURED</span>
                  <h4 className="font-headline text-headline-sm text-primary">Structured Stores</h4>
                  <p className="font-body text-body-sm text-light-on-surface-muted">Explicit rules, constraints, states and tabular records.</p>
                </div>
                <div className="bg-light-surface-subtle border border-light-outline-variant rounded-md p-gutter-md flex flex-col gap-1">
                  <span className="font-mono text-mono-xs text-secondary">SEMANTIC SEARCH</span>
                  <h4 className="font-headline text-headline-sm text-primary">Vector Indices</h4>
                  <p className="font-body text-body-sm text-light-on-surface-muted">Similarity retrieval over unstructured supporting artefacts.</p>
                </div>
              </div>

              <div className="bg-accent-teal-tint border border-secondary rounded-md p-gutter-lg flex flex-col gap-1">
                <span className="font-mono text-mono-xs text-secondary">CONTEXT PIPELINES</span>
                <h3 className="font-headline text-headline-sm text-primary">Task-Specific Context Assembly</h3>
                <p className="font-body text-body-sm text-primary">Assembles relevant, governed context packages that preserve the semantics needed for the task—without promising fixed token-reduction percentages.</p>
              </div>
            </div>

            
            <div className="lg:col-span-4 bg-light-surface-subtle border border-light-outline-variant rounded-md p-gutter-xl flex flex-col justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-sm">
                <span className="font-mono text-mono-xs text-secondary">CROSS-CUTTING SPINE</span>
                <h3 className="font-headline text-headline-md text-primary">Governance &amp; Provenance</h3>
                <p className="font-body text-body-sm text-light-on-surface-muted">Every representation and pipeline operates under explicit controls:</p>
              </div>
              <ul className="flex flex-col gap-2 font-body text-body-sm text-primary">
                <li className="bg-light-surface border border-light-outline-variant rounded p-2.5">• Provenance &amp; source traceability</li>
                <li className="bg-light-surface border border-light-outline-variant rounded p-2.5">• Domain-owner validation</li>
                <li className="bg-light-surface border border-light-outline-variant rounded p-2.5">• Role &amp; policy-based access control</li>
                <li className="bg-light-surface border border-light-outline-variant rounded p-2.5">• Versioning &amp; controlled evolution</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      
      <section className="bg-light-surface-subtle border-b border-light-outline-variant py-section-sm lg:py-section-lg">
        <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="max-w-3xl flex flex-col gap-gutter-md">
            <span className="font-mono text-mono-sm text-secondary uppercase">05 · TECHNOLOGY INDEPENDENCE</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
              Methodology versus implementation mechanisms.
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-secondary text-pretty">
              SCE is technology-independent. Tools and techniques may contribute to an implementation, but none alone constitutes Structured Context Engineering—and Enterprise Intelligence remains the engineered outcome.
            </p>
          </div>

          <div className="bg-light-surface border border-light-outline-variant rounded-md divide-y divide-light-outline-variant">
            <div className="p-gutter-lg grid grid-cols-1 md:grid-cols-12 gap-gutter-sm md:items-baseline">
              <span className="md:col-span-4 font-headline text-headline-sm text-primary">Knowledge Management</span>
              <p className="md:col-span-8 font-body text-body-sm text-light-on-surface-muted">Captures, organises and shares organisational knowledge; SCE builds on it by formalising operational semantics, rules and machine-usable structure.</p>
            </div>
            <div className="p-gutter-lg grid grid-cols-1 md:grid-cols-12 gap-gutter-sm md:items-baseline">
              <span className="md:col-span-4 font-headline text-headline-sm text-primary">Data Engineering</span>
              <p className="md:col-span-8 font-body text-body-sm text-light-on-surface-muted">Makes data reliable and accessible across pipelines; SCE models the business meaning, constraints and decision logic behind that data.</p>
            </div>
            <div className="p-gutter-lg grid grid-cols-1 md:grid-cols-12 gap-gutter-sm md:items-baseline">
              <span className="md:col-span-4 font-headline text-headline-sm text-primary">RAG</span>
              <p className="md:col-span-8 font-body text-body-sm text-light-on-surface-muted">A retrieval pattern that benefits from structured context, rather than a substitute for modelling rules, relationships and provenance.</p>
            </div>
            <div className="p-gutter-lg grid grid-cols-1 md:grid-cols-12 gap-gutter-sm md:items-baseline">
              <span className="md:col-span-4 font-headline text-headline-sm text-primary">Prompt Engineering</span>
              <p className="md:col-span-8 font-body text-body-sm text-light-on-surface-muted">Shapes instructions at interaction time; SCE engineers the durable organisational context that prompts and agents draw from.</p>
            </div>
            <div className="p-gutter-lg grid grid-cols-1 md:grid-cols-12 gap-gutter-sm md:items-baseline">
              <span className="md:col-span-4 font-headline text-headline-sm text-primary">Knowledge Graphs &amp; Vector Databases</span>
              <p className="md:col-span-8 font-body text-body-sm text-light-on-surface-muted">Valuable storage and query mechanisms within an implementation, not interchangeable definitions of the SCE methodology.</p>
            </div>
          </div>
        </div>
      </section>

      
      <section className="bg-dark-surface text-dark-on-surface py-section-sm lg:py-section-lg">
        <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="max-w-3xl flex flex-col gap-gutter-md">
            <span className="font-mono text-mono-sm text-accent-teal uppercase">06 · HUMAN &amp; AI CONSUMPTION</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-dark-on-surface text-balance">
              One governed context foundation supporting people, workflows and AI.
            </h2>
            <p className="font-body text-body-lg text-dark-on-surface-muted text-pretty">
              External foundation models provide powerful general reasoning capabilities. Governed organisational context supplies enterprise-specific meaning—so human teams and AI systems operate from aligned context.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
            <div className="bg-dark-surface-elevated border border-dark-outline rounded-md p-gutter-lg flex flex-col gap-2">
              <span className="font-mono text-mono-xs text-accent-teal">01 · PEOPLE</span>
              <h3 className="font-headline text-headline-sm text-dark-on-surface">Employees &amp; Experts</h3>
              <p className="font-body text-body-sm text-dark-on-surface-muted">Shared domain clarity, faster onboarding and traceable decision rationale.</p>
            </div>
            <div className="bg-dark-surface-elevated border border-dark-outline rounded-md p-gutter-lg flex flex-col gap-2">
              <span className="font-mono text-mono-xs text-accent-teal">02 · OPERATIONS</span>
              <h3 className="font-headline text-headline-sm text-dark-on-surface">Workflows &amp; Apps</h3>
              <p className="font-body text-body-sm text-dark-on-surface-muted">Consistent business rules and state validation across enterprise systems.</p>
            </div>
            <div className="bg-dark-surface-elevated border border-dark-outline rounded-md p-gutter-lg flex flex-col gap-2">
              <span className="font-mono text-mono-xs text-accent-teal">03 · ANALYSIS</span>
              <h3 className="font-headline text-headline-sm text-dark-on-surface">Decision Support</h3>
              <p className="font-body text-body-sm text-dark-on-surface-muted">Scenario exploration grounded in explicit constraints and dependencies.</p>
            </div>
            <div className="bg-light-surface text-primary border-2 border-accent-teal rounded-md p-gutter-lg flex flex-col gap-2">
              <span className="font-mono text-mono-xs text-secondary">04 · AI + REASONING</span>
              <h3 className="font-headline text-headline-sm text-primary">LLMs &amp; AI Agents</h3>
              <p className="font-body text-body-sm text-light-on-surface-secondary">External LLMs pair general reasoning with governed enterprise semantics.</p>
            </div>
          </div>
        </div>
      </section>

      
      <section className="bg-light-surface border-b border-light-outline-variant py-section-sm lg:py-section-lg">
        <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="max-w-3xl flex flex-col gap-gutter-md">
            <span className="font-mono text-mono-sm text-secondary uppercase">07 · OUTCOMES AND DELIVERABLES</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
              What an organisation actually receives.
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-secondary text-pretty">
              Deliverables depend on engagement scope and organisational maturity—ranging from targeted domain models to operational context pipelines.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
            <div className="bg-light-surface-subtle border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-1.5">
              <span className="font-mono text-mono-xs text-secondary">01</span>
              <h3 className="font-headline text-headline-sm text-primary">Domain Models</h3>
              <p className="font-body text-body-sm text-light-on-surface-muted">Canonical entities, attributes and domain boundaries.</p>
            </div>
            <div className="bg-light-surface-subtle border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-1.5">
              <span className="font-mono text-mono-xs text-secondary">02</span>
              <h3 className="font-headline text-headline-sm text-primary">Ontology Packs</h3>
              <p className="font-body text-body-sm text-light-on-surface-muted">Formal domain concepts, definitions, relationships, semantic constraints and controlled vocabularies.</p>
            </div>
            <div className="bg-light-surface-subtle border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-1.5">
              <span className="font-mono text-mono-xs text-secondary">03</span>
              <h3 className="font-headline text-headline-sm text-primary">Relationship Models</h3>
              <p className="font-body text-body-sm text-light-on-surface-muted">Explicit cross-domain dependencies and lineage maps.</p>
            </div>
            <div className="bg-light-surface-subtle border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-1.5">
              <span className="font-mono text-mono-xs text-secondary">04</span>
              <h3 className="font-headline text-headline-sm text-primary">Rules &amp; Constraint Models</h3>
              <p className="font-body text-body-sm text-light-on-surface-muted">Formalised business rules, states and decision logic.</p>
            </div>
            <div className="bg-light-surface-subtle border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-1.5">
              <span className="font-mono text-mono-xs text-secondary">05</span>
              <h3 className="font-headline text-headline-sm text-primary">Structured Representations</h3>
              <p className="font-body text-body-sm text-light-on-surface-muted">Machine-readable and human-usable context artefacts.</p>
            </div>
            <div className="bg-light-surface-subtle border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-1.5">
              <span className="font-mono text-mono-xs text-secondary">06</span>
              <h3 className="font-headline text-headline-sm text-primary">Governance &amp; Provenance</h3>
              <p className="font-body text-body-sm text-light-on-surface-muted">Ownership, validation, access control and versioning mechanisms.</p>
            </div>
            <div className="bg-light-surface-subtle border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-1.5">
              <span className="font-mono text-mono-xs text-secondary">07</span>
              <h3 className="font-headline text-headline-sm text-primary">Reusable Context Packages</h3>
              <p className="font-body text-body-sm text-light-on-surface-muted">Task-aligned context bundles preserving domain semantics.</p>
            </div>
            <div className="bg-light-surface-subtle border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-1.5">
              <span className="font-mono text-mono-xs text-secondary">08</span>
              <h3 className="font-headline text-headline-sm text-primary">Context Pipelines</h3>
              <p className="font-body text-body-sm text-light-on-surface-muted">Operational delivery into workflows, apps and AI systems.</p>
            </div>
          </div>
        </div>
      </section>

      
      <section className="bg-light-surface-subtle py-section-sm lg:py-section-lg">
        <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-xl">
          <div className="max-w-2xl flex flex-col gap-gutter-md">
            <span className="font-mono text-mono-sm text-secondary uppercase">NEXT STEP</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
              Put Structured Context Engineering to work in your organisation.
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-secondary text-pretty">
              Explore how Structured Context Engineering fits within our broader engineering discipline, or start a conversation about a focused priority domain.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-md shrink-0">
            <Link to="/start-a-conversation" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-charcoal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-teal transition-colors duration-state-change">
              <span>Start a Conversation</span>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_forward</span>
            </Link>

            <Link to="/engineer-ei" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded border border-light-outline bg-light-surface text-primary font-label text-label-lg hover:border-secondary hover:text-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-teal transition-colors duration-state-change">
              <span>Enterprise Intelligence Engineering</span>
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}
