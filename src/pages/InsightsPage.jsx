import { Link } from 'react-router-dom';

export default function InsightsPage() {
  return (
    <main id="top" className="flex-1">

      
      <section className="bg-light-surface border-b border-light-outline-variant py-section-sm lg:py-section-lg">
        <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-gutter-xs font-mono text-mono-sm text-light-on-surface-muted">
            <Link to="/" className="hover:text-secondary">Home</Link>
            <span aria-hidden="true">/</span>
            <span className="text-primary">Insights</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-2xl items-center">
            
            <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
              <div className="flex flex-wrap items-center gap-gutter-sm">
                <span className="inline-flex items-center px-2.5 py-1 rounded-sm bg-light-surface-subtle border border-light-outline-variant font-mono text-mono-xs text-light-on-surface-muted uppercase">
                  EDITORIAL KNOWLEDGE HUB · EI-I01
                </span>
                <span className="font-mono text-mono-xs text-secondary uppercase">Executive-First · Technical Depth on Demand</span>
              </div>

              <h1 className="font-display text-display-xl-mobile md:text-display-xl text-primary text-balance">
                Ideas for Building More Intelligent Enterprises.
              </h1>

              <p className="font-body text-body-lg text-light-on-surface-secondary text-pretty">
                Perspectives, engineering principles and practical frameworks for organisations navigating the intersection of Enterprise Intelligence, people and Artificial Intelligence.
              </p>
            </div>

            
            <div className="lg:col-span-6">
              <div className="bg-light-surface-subtle border border-light-outline-variant rounded-lg p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-md" aria-label="Editorial knowledge architecture diagram">
                <div className="flex items-center justify-between border-b border-light-outline-variant pb-gutter-sm">
                  <span className="font-mono text-mono-xs text-light-on-surface-muted uppercase">FIG 01 · EDITORIAL KNOWLEDGE ARCHITECTURE</span>
                  <span className="font-mono text-mono-xs text-secondary uppercase">EIH THINKING</span>
                </div>

                
                <div className="bg-light-surface border border-light-outline-variant rounded-md p-gutter-md flex flex-col gap-1">
                  <span className="font-mono text-mono-xs text-light-on-surface-muted uppercase">01 · Organisational Reality</span>
                  <p className="font-headline text-headline-sm text-primary">Distributed Knowledge, Rules &amp; Operational Experience</p>
                </div>

                <div className="flex justify-center" aria-hidden="true">
                  <span className="material-symbols-outlined text-secondary text-[20px]">arrow_downward</span>
                </div>

                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
                  <div className="bg-light-surface border border-light-outline-variant rounded-md p-gutter-md flex flex-col gap-1">
                    <span className="font-mono text-mono-xs text-secondary uppercase">02A · Why It Matters</span>
                    <p className="font-label text-label-lg text-primary">Science &amp; Cognition</p>
                  </div>
                  <div className="bg-light-surface border border-light-outline-variant rounded-md p-gutter-md flex flex-col gap-1">
                    <span className="font-mono text-mono-xs text-secondary uppercase">02B · How It Works</span>
                    <p className="font-label text-label-lg text-primary">Structured Context</p>
                  </div>
                </div>

                <div className="flex justify-center" aria-hidden="true">
                  <span className="material-symbols-outlined text-secondary text-[20px]">arrow_downward</span>
                </div>

                
                <div className="bg-dark-surface text-dark-on-surface border border-dark-outline rounded-md p-gutter-md flex flex-col gap-1">
                  <span className="font-mono text-mono-xs text-accent-teal uppercase">03 · Dependable Outcomes</span>
                  <p className="font-headline text-headline-sm text-dark-on-surface">Enterprise Intelligence, People Capability &amp; AI-enabled Systems</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      
      <section className="bg-light-surface-subtle border-b border-light-outline-variant py-section-sm lg:py-section-lg">
        <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-lg">
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
            <span className="font-mono text-mono-sm text-secondary uppercase">FLAGSHIP EDITORIAL PERSPECTIVE</span>
            <span className="font-mono text-mono-xs text-light-on-surface-muted uppercase">Forthcoming Theme · Not Yet Published</span>
          </div>

          <article className="bg-dark-surface text-dark-on-surface border border-dark-outline rounded-lg p-gutter-lg md:p-gutter-2xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            <div className="lg:col-span-8 flex flex-col gap-gutter-md">
              <div className="flex flex-wrap items-center gap-gutter-sm">
                <span className="inline-flex items-center px-2.5 py-1 rounded-sm bg-accent-teal-dark text-on-secondary font-mono text-mono-xs uppercase">
                  COMING SOON
                </span>
                <span className="font-mono text-mono-xs text-dark-on-surface-muted uppercase">Flagship Editorial Theme</span>
              </div>

              <h2 className="font-display text-display-lg-mobile md:text-display-lg text-dark-on-surface text-balance">
                The Enterprise Intelligence Gap
              </h2>

              <p className="font-headline text-headline-sm text-accent-teal text-pretty">
                Why AI adoption needs an organisational knowledge foundation.
              </p>

              <p className="font-body text-body-lg text-dark-on-surface-muted text-pretty">
                Organisations are rapidly acquiring Artificial Intelligence. But the knowledge, business rules, relationships and operational experience required to make AI useful often remain fragmented across people, processes and systems.
              </p>
            </div>

            <div className="lg:col-span-4 bg-dark-surface-elevated border border-dark-outline rounded-md p-gutter-lg flex flex-col gap-gutter-md">
              <span className="font-mono text-mono-xs text-accent-teal uppercase">EDITORIAL STATUS</span>
              <div className="flex flex-col gap-gutter-sm border-b border-dark-outline pb-gutter-md">
                <p className="font-label text-label-lg text-dark-on-surface">Forthcoming Perspective</p>
                <p className="font-body text-body-sm text-dark-on-surface-muted text-pretty">
                  This flagship theme is currently in editorial development. It examines why AI capability alone cannot close the gap without structured organisational knowledge.
                </p>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-mono text-mono-xs text-dark-on-surface-muted uppercase">CORE FOCUS</span>
                <p className="font-mono text-mono-sm text-dark-on-surface">AI Adoption · Knowledge Foundations · Context</p>
              </div>
            </div>
          </article>
        </div>
      </section>

      
      <section className="bg-light-surface border-b border-light-outline-variant py-section-sm lg:py-section-lg">
        <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="max-w-3xl flex flex-col gap-gutter-md">
            <span className="font-mono text-mono-sm text-secondary uppercase">01 · EDITORIAL PILLARS</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
              Six connected themes that shape EIH's thinking.
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-secondary text-pretty">
              Each pillar approaches the same enterprise challenge from a distinct angle—from the nature of organisational intelligence to the engineering and human capabilities required to operationalise it.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
            
            <article className="bg-light-surface-subtle border border-light-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-sm">
                <span className="font-mono text-mono-xs text-secondary uppercase">PILLAR 01</span>
                <h3 className="font-headline text-headline-md text-primary">Enterprise Intelligence</h3>
                <p className="font-body text-body-md text-light-on-surface-secondary text-pretty">
                  Understanding the intelligence already embedded in an organisation, and how to transform it into a structured, accessible and reusable asset.
                </p>
              </div>
              <div className="pt-gutter-sm border-t border-light-outline-variant">
                <span className="font-mono text-mono-xs text-light-on-surface-muted">Organisational Knowledge · Intellectual Capital</span>
              </div>
            </article>

            
            <article className="bg-light-surface-subtle border border-light-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-sm">
                <span className="font-mono text-mono-xs text-secondary uppercase">PILLAR 02</span>
                <h3 className="font-headline text-headline-md text-primary">The Science Behind EI</h3>
                <p className="font-body text-body-md text-light-on-surface-secondary text-pretty">
                  Exploring the cognitive, structural and engineering challenges that make organisational knowledge difficult to extract, understand and operationalise.
                </p>
              </div>
              <div className="pt-gutter-sm border-t border-light-outline-variant">
                <span className="font-mono text-mono-xs text-light-on-surface-muted">Cognition · Complexity · Context</span>
              </div>
            </article>

            
            <article className="bg-light-surface-subtle border border-light-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-sm">
                <span className="font-mono text-mono-xs text-secondary uppercase">PILLAR 03</span>
                <h3 className="font-headline text-headline-md text-primary">Enterprise Intelligence Engineering</h3>
                <p className="font-body text-body-md text-light-on-surface-secondary text-pretty">
                  Examining the engineering discipline required to discover, structure, model, govern and operationalise organisational intelligence.
                </p>
              </div>
              <div className="pt-gutter-sm border-t border-light-outline-variant">
                <span className="font-mono text-mono-xs text-light-on-surface-muted">Discovery · Modelling · Governance</span>
              </div>
            </article>

            
            <article className="bg-light-surface-subtle border border-light-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-sm">
                <span className="font-mono text-mono-xs text-secondary uppercase">PILLAR 04</span>
                <h3 className="font-headline text-headline-md text-primary">Structured Context Engineering</h3>
                <p className="font-body text-body-md text-light-on-surface-secondary text-pretty">
                  Understanding how domain knowledge, relationships, rules, states and behaviours can be represented as structured context for people and AI systems.
                </p>
              </div>
              <div className="pt-gutter-sm border-t border-light-outline-variant">
                <span className="font-mono text-mono-xs text-light-on-surface-muted">Domain Models · Semantics · Structured Context</span>
              </div>
            </article>

            
            <article className="bg-light-surface-subtle border border-light-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-sm">
                <span className="font-mono text-mono-xs text-secondary uppercase">PILLAR 05</span>
                <h3 className="font-headline text-headline-md text-primary">People Transformation</h3>
                <p className="font-body text-body-md text-light-on-surface-secondary text-pretty">
                  Exploring the systems thinking, modelling and engineering capabilities people need to design and build dependable AI-enabled systems.
                </p>
              </div>
              <div className="pt-gutter-sm border-t border-light-outline-variant">
                <span className="font-mono text-mono-xs text-light-on-surface-muted">Systems Thinking · Architecture · Engineering</span>
              </div>
            </article>

            
            <article className="bg-light-surface-subtle border border-light-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-sm">
                <span className="font-mono text-mono-xs text-secondary uppercase">PILLAR 06</span>
                <h3 className="font-headline text-headline-md text-primary">AI &amp; Agentic Systems</h3>
                <p className="font-body text-body-md text-light-on-surface-secondary text-pretty">
                  Examining how organisational context, external foundation models and agentic architectures can work together to support dependable enterprise outcomes.
                </p>
              </div>
              <div className="pt-gutter-sm border-t border-light-outline-variant">
                <span className="font-mono text-mono-xs text-light-on-surface-muted">AI Architecture · Agents · Orchestration</span>
              </div>
            </article>
          </div>
        </div>
      </section>

      
      <section className="bg-light-surface-subtle border-b border-light-outline-variant py-section-sm lg:py-section-lg">
        <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="max-w-3xl flex flex-col gap-gutter-md">
            <span className="font-mono text-mono-sm text-secondary uppercase">02 · EDITORIAL FORMATS</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
              Built for executive clarity and engineering depth.
            </h2>
            <p className="font-body text-body-md text-light-on-surface-secondary text-pretty">
              Material published in Insights is structured around four complementary formats so leaders can grasp the core argument quickly and inspect technical detail when needed.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
            <div className="bg-light-surface border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
              <span className="font-mono text-mono-xs text-secondary uppercase">FORMAT 01</span>
              <h3 className="font-headline text-headline-sm text-primary">Executive Perspectives</h3>
              <p className="font-body text-body-sm text-light-on-surface-secondary text-pretty">
                Short arguments about strategic implications and organisational choices.
              </p>
            </div>

            <div className="bg-light-surface border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
              <span className="font-mono text-mono-xs text-secondary uppercase">FORMAT 02</span>
              <h3 className="font-headline text-headline-sm text-primary">Engineering Notes</h3>
              <p className="font-body text-body-sm text-light-on-surface-secondary text-pretty">
                Deeper explanations of methods, architectures and engineering principles.
              </p>
            </div>

            <div className="bg-light-surface border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
              <span className="font-mono text-mono-xs text-secondary uppercase">FORMAT 03</span>
              <h3 className="font-headline text-headline-sm text-primary">Frameworks &amp; Models</h3>
              <p className="font-body text-body-sm text-light-on-surface-secondary text-pretty">
                Visual representations that make complex ideas easier to understand.
              </p>
            </div>

            <div className="bg-light-surface border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
              <span className="font-mono text-mono-xs text-secondary uppercase">FORMAT 04</span>
              <h3 className="font-headline text-headline-sm text-primary">Field Observations</h3>
              <p className="font-body text-body-sm text-light-on-surface-secondary text-pretty">
                Practical lessons and observations from engineering and organisational transformation.
              </p>
            </div>
          </div>
        </div>
      </section>

      
      <section className="bg-light-surface border-b border-light-outline-variant py-section-sm lg:py-section-lg">
        <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="max-w-3xl flex flex-col gap-gutter-md">
            <span className="font-mono text-mono-sm text-secondary uppercase">03 · FORTHCOMING THEMES</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
              Ideas Worth Exploring
            </h2>
            <p className="font-body text-body-md text-light-on-surface-secondary text-pretty">
              These are forthcoming editorial themes currently in preparation—not final article titles or published pieces.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
            
            <article className="bg-light-surface-subtle border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between gap-gutter-sm">
                <span className="font-mono text-mono-xs text-light-on-surface-muted uppercase">THEME 01</span>
                <span className="inline-flex items-center px-2 py-0.5 rounded-sm bg-accent-teal-tint border border-secondary font-mono text-mono-xs text-secondary uppercase">
                  COMING SOON
                </span>
              </div>
              <h3 className="font-headline text-headline-sm text-primary">The Enterprise Intelligence Gap</h3>
              <p className="font-body text-body-sm text-light-on-surface-secondary text-pretty">
                Why acquiring AI capability outpaces organisational readiness when business rules, domain semantics and operational context remain fragmented.
              </p>
            </article>

            
            <article className="bg-light-surface-subtle border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between gap-gutter-sm">
                <span className="font-mono text-mono-xs text-light-on-surface-muted uppercase">THEME 02</span>
                <span className="inline-flex items-center px-2 py-0.5 rounded-sm bg-accent-teal-tint border border-secondary font-mono text-mono-xs text-secondary uppercase">
                  COMING SOON
                </span>
              </div>
              <h3 className="font-headline text-headline-sm text-primary">Why AI Needs Structured Context</h3>
              <p className="font-body text-body-sm text-light-on-surface-secondary text-pretty">
                Why larger context windows and document retrieval alone may not capture the entities, relationships, constraints and state transitions needed for dependable enterprise reasoning.
              </p>
            </article>

            
            <article className="bg-light-surface-subtle border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between gap-gutter-sm">
                <span className="font-mono text-mono-xs text-light-on-surface-muted uppercase">THEME 03</span>
                <span className="inline-flex items-center px-2 py-0.5 rounded-sm bg-secondary-blue-tint border border-tertiary font-mono text-mono-xs text-tertiary uppercase">
                  IN DEVELOPMENT
                </span>
              </div>
              <h3 className="font-headline text-headline-sm text-primary">The Intellectual Property Paradox</h3>
              <p className="font-body text-body-sm text-light-on-surface-secondary text-pretty">
                How an organisation's most valuable engineering intellectual property—its domain models, design decisions, business rules and reusable solution patterns—often remains undocumented in people and legacy systems rather than in accessible assets.
              </p>
            </article>

            
            <article className="bg-light-surface-subtle border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between gap-gutter-sm">
                <span className="font-mono text-mono-xs text-light-on-surface-muted uppercase">THEME 04</span>
                <span className="inline-flex items-center px-2 py-0.5 rounded-sm bg-secondary-blue-tint border border-tertiary font-mono text-mono-xs text-tertiary uppercase">
                  IN DEVELOPMENT
                </span>
              </div>
              <h3 className="font-headline text-headline-sm text-primary">The Limits of Human Working Memory in Complex Systems</h3>
              <p className="font-body text-body-sm text-light-on-surface-secondary text-pretty">
                Why cognitive limits make it difficult for individuals to hold an entire enterprise's interconnected rules and dependencies in mind at once.
              </p>
            </article>

            
            <article className="bg-light-surface-subtle border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between gap-gutter-sm">
                <span className="font-mono text-mono-xs text-light-on-surface-muted uppercase">THEME 05</span>
                <span className="inline-flex items-center px-2 py-0.5 rounded-sm bg-accent-teal-tint border border-secondary font-mono text-mono-xs text-secondary uppercase">
                  COMING SOON
                </span>
              </div>
              <h3 className="font-headline text-headline-sm text-primary">From Requirements Engineering to Context Engineering</h3>
              <p className="font-body text-body-sm text-light-on-surface-secondary text-pretty">
                How software and systems disciplines evolve when both human teams and AI agents must reason over a shared, structured domain model.
              </p>
            </article>

            
            <article className="bg-light-surface-subtle border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between gap-gutter-sm">
                <span className="font-mono text-mono-xs text-light-on-surface-muted uppercase">THEME 06</span>
                <span className="inline-flex items-center px-2 py-0.5 rounded-sm bg-secondary-blue-tint border border-tertiary font-mono text-mono-xs text-tertiary uppercase">
                  IN DEVELOPMENT
                </span>
              </div>
              <h3 className="font-headline text-headline-sm text-primary">Inside-Out AI vs Outside-In AI</h3>
              <p className="font-body text-body-sm text-light-on-surface-secondary text-pretty">
                Platform-first AI adoption can deliver early value, yet scaling across complex operations becomes harder when organisational knowledge, business rules and dependencies remain fragmented.
              </p>
            </article>

            
            <article className="bg-light-surface-subtle border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between gap-gutter-sm">
                <span className="font-mono text-mono-xs text-light-on-surface-muted uppercase">THEME 07</span>
                <span className="inline-flex items-center px-2 py-0.5 rounded-sm bg-accent-teal-tint border border-secondary font-mono text-mono-xs text-secondary uppercase">
                  COMING SOON
                </span>
              </div>
              <h3 className="font-headline text-headline-sm text-primary">Systems Engineering for the AI Era</h3>
              <p className="font-body text-body-sm text-light-on-surface-secondary text-pretty">
                Why AI changes how work is executed without removing the need to understand, structure and engineer the systems in which that work happens.
              </p>
            </article>

            
            <article className="bg-light-surface-subtle border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between gap-gutter-sm">
                <span className="font-mono text-mono-xs text-light-on-surface-muted uppercase">THEME 08</span>
                <span className="inline-flex items-center px-2 py-0.5 rounded-sm bg-secondary-blue-tint border border-tertiary font-mono text-mono-xs text-tertiary uppercase">
                  IN DEVELOPMENT
                </span>
              </div>
              <h3 className="font-headline text-headline-sm text-primary">Why a Class Diagram Is Not Enough for AI</h3>
              <p className="font-body text-body-sm text-light-on-surface-secondary text-pretty">
                Why static structural schemas fall short unless complemented by operational rules, constraints, states, transitions and decision logic.
              </p>
            </article>
          </div>
        </div>
      </section>

      
      <section className="bg-light-surface-subtle border-b border-light-outline-variant py-section-sm lg:py-section-lg">
        <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md">
            <div className="max-w-2xl flex flex-col gap-gutter-sm">
              <span className="font-mono text-mono-sm text-secondary uppercase">04 · VIDEOS</span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
                Engineering &amp; Executive Video Briefings
              </h2>
              <p className="font-body text-body-md text-light-on-surface-secondary text-pretty">
                Short, focused briefings and architectural walkthroughs on Enterprise Intelligence, structured context and systems engineering.
              </p>
            </div>

            <Link to="/insights/videos" className="shrink-0 inline-flex items-center gap-gutter-sm px-gutter-md py-2.5 rounded border border-light-outline bg-light-surface text-primary font-label text-label-lg hover:border-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-teal transition-colors duration-state-change">
              <span>Browse Video Library</span>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_forward</span>
            </Link>
          </div>

          
          <article className="bg-dark-surface text-dark-on-surface border border-dark-outline rounded-lg p-gutter-lg md:p-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-5">
              <Link to="/insights/videos/watch?slug=the-enterprise-intelligence-gap" className="block aspect-video w-full rounded border border-dark-outline bg-dark-surface-elevated p-gutter-md flex flex-col justify-between focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-teal">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-mono-xs text-accent-teal uppercase">Enterprise Intelligence</span>
                  <span className="px-2 py-0.5 rounded-sm bg-dark-surface border border-dark-outline font-mono text-mono-xs text-dark-on-surface">08:40</span>
                </div>
                <div className="flex items-center justify-center">
                  <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-accent-teal-dark text-on-secondary border border-accent-teal">
                    <span className="material-symbols-outlined text-[24px]" aria-hidden="true">play_arrow</span>
                  </span>
                </div>
                <div className="flex items-center justify-between border-t border-dark-outline pt-2">
                  <span className="font-mono text-mono-xs text-dark-on-surface-muted uppercase">VID-001</span>
                  <span className="font-mono text-mono-xs text-dark-on-surface-muted">2026-11-18</span>
                </div>
              </Link>
            </div>
            <div className="lg:col-span-7 flex flex-col gap-gutter-md">
              <div className="flex flex-wrap items-center gap-gutter-sm">
                <span className="inline-flex items-center px-2.5 py-1 rounded-sm bg-accent-teal-dark text-on-secondary font-mono text-mono-xs uppercase">FEATURED VIDEO</span>
                <span className="font-mono text-mono-xs text-dark-on-surface-muted uppercase">08:40 · 2026-11-18</span>
              </div>
              <h3 className="font-headline text-headline-md text-dark-on-surface text-balance">
                Closing the Enterprise Intelligence Gap
              </h3>
              <p className="font-body text-body-md text-dark-on-surface-muted text-pretty">
                Why acquiring Artificial Intelligence outpaces organisational readiness when domain rules, semantics and operational experience remain fragmented.
              </p>
              <div>
                <Link to="/insights/videos/watch?slug=the-enterprise-intelligence-gap" className="inline-flex items-center gap-gutter-sm px-gutter-md py-2.5 rounded bg-accent-teal-dark text-on-secondary font-label text-label-lg hover:bg-accent-teal focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-teal transition-colors duration-state-change">
                  <span>Watch Briefing</span>
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_forward</span>
                </Link>
              </div>
            </div>
          </article>

          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
            <article className="bg-light-surface border border-light-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-mono-xs text-secondary uppercase">The Science Behind EI</span>
                  <span className="font-mono text-mono-xs text-light-on-surface-muted">07:15</span>
                </div>
                <h3 className="font-headline text-headline-sm text-primary">
                  <Link to="/insights/videos/watch?slug=limits-of-human-working-memory" className="hover:text-secondary">Working Memory Limits in Complex Systems</Link>
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-secondary text-pretty">
                  How cognitive constraints make it difficult for individuals to hold interconnected business rules in mind at once.
                </p>
              </div>
              <div className="pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between">
                <span className="font-mono text-mono-xs text-light-on-surface-muted">2026-11-12</span>
                <Link to="/insights/videos/watch?slug=limits-of-human-working-memory" className="inline-flex items-center gap-1 font-label text-label-md text-secondary hover:text-primary">
                  <span>Watch</span>
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">arrow_forward</span>
                </Link>
              </div>
            </article>

            <article className="bg-light-surface border border-light-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-mono-xs text-secondary uppercase">EI Engineering</span>
                  <span className="font-mono text-mono-xs text-light-on-surface-muted">11:20</span>
                </div>
                <h3 className="font-headline text-headline-sm text-primary">
                  <Link to="/insights/videos/watch?slug=engineering-organisational-knowledge" className="hover:text-secondary">Discovering and Governing Organisational Knowledge</Link>
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-secondary text-pretty">
                  How EIH discovers, validates, structures and governs tacit and explicit knowledge as an enterprise asset.
                </p>
              </div>
              <div className="pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between">
                <span className="font-mono text-mono-xs text-light-on-surface-muted">2026-11-04</span>
                <Link to="/insights/videos/watch?slug=engineering-organisational-knowledge" className="inline-flex items-center gap-1 font-label text-label-md text-secondary hover:text-primary">
                  <span>Watch</span>
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">arrow_forward</span>
                </Link>
              </div>
            </article>

            <article className="bg-light-surface border border-light-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-mono-xs text-secondary uppercase">Structured Context</span>
                  <span className="font-mono text-mono-xs text-light-on-surface-muted">09:50</span>
                </div>
                <h3 className="font-headline text-headline-sm text-primary">
                  <Link to="/insights/videos/watch?slug=why-ai-needs-structured-context" className="hover:text-secondary">Beyond Retrieval: Why AI Needs Structured Context</Link>
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-secondary text-pretty">
                  Why entities, relationships, constraints, states and transitions are essential for dependable enterprise reasoning.
                </p>
              </div>
              <div className="pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between">
                <span className="font-mono text-mono-xs text-light-on-surface-muted">2026-10-27</span>
                <Link to="/insights/videos/watch?slug=why-ai-needs-structured-context" className="inline-flex items-center gap-1 font-label text-label-md text-secondary hover:text-primary">
                  <span>Watch</span>
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">arrow_forward</span>
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      
      <section className="bg-dark-surface text-dark-on-surface py-section-sm lg:py-section-lg">
        <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="max-w-3xl flex flex-col gap-gutter-md">
            <span className="font-mono text-mono-sm text-accent-teal uppercase">CONTINUE EXPLORING</span>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-dark-on-surface text-balance">
              Explore the Thinking Behind Enterprise Intelligence.
            </h2>
            <p className="font-body text-body-lg text-dark-on-surface-muted text-pretty">
              Understanding the challenge is the first step. Explore the engineering approach, the science behind it and the capabilities required to put it into practice.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-md">
            <Link to="/understand-ei" className="bg-dark-surface-elevated border border-dark-outline rounded-md p-gutter-lg flex items-center justify-between gap-gutter-sm hover:border-accent-teal focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-teal transition-colors duration-state-change">
              <div className="flex flex-col gap-1">
                <span className="font-mono text-mono-xs text-accent-teal uppercase">CONCEPT</span>
                <span className="font-headline text-headline-sm text-dark-on-surface">Understand Enterprise Intelligence</span>
              </div>
              <span className="material-symbols-outlined text-accent-teal text-[20px] shrink-0" aria-hidden="true">arrow_forward</span>
            </Link>

            <Link to="/science-behind-ei" className="bg-dark-surface-elevated border border-dark-outline rounded-md p-gutter-lg flex items-center justify-between gap-gutter-sm hover:border-accent-teal focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-teal transition-colors duration-state-change">
              <div className="flex flex-col gap-1">
                <span className="font-mono text-mono-xs text-accent-teal uppercase">FOUNDATION</span>
                <span className="font-headline text-headline-sm text-dark-on-surface">The Science Behind EI</span>
              </div>
              <span className="material-symbols-outlined text-accent-teal text-[20px] shrink-0" aria-hidden="true">arrow_forward</span>
            </Link>

            <Link to="/engineer-ei" className="bg-dark-surface-elevated border border-dark-outline rounded-md p-gutter-lg flex items-center justify-between gap-gutter-sm hover:border-accent-teal focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-teal transition-colors duration-state-change">
              <div className="flex flex-col gap-1">
                <span className="font-mono text-mono-xs text-accent-teal uppercase">DISCIPLINE</span>
                <span className="font-headline text-headline-sm text-dark-on-surface">Enterprise Intelligence Engineering</span>
              </div>
              <span className="material-symbols-outlined text-accent-teal text-[20px] shrink-0" aria-hidden="true">arrow_forward</span>
            </Link>

            <Link to="/structured-context-engineering" className="bg-dark-surface-elevated border border-dark-outline rounded-md p-gutter-lg flex items-center justify-between gap-gutter-sm hover:border-accent-teal focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-teal transition-colors duration-state-change">
              <div className="flex flex-col gap-1">
                <span className="font-mono text-mono-xs text-accent-teal uppercase">METHODOLOGY</span>
                <span className="font-headline text-headline-sm text-dark-on-surface">Structured Context Engineering</span>
              </div>
              <span className="material-symbols-outlined text-accent-teal text-[20px] shrink-0" aria-hidden="true">arrow_forward</span>
            </Link>

            <Link to="/people-transformation" className="bg-dark-surface-elevated border border-dark-outline rounded-md p-gutter-lg flex items-center justify-between gap-gutter-sm hover:border-accent-teal focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-teal transition-colors duration-state-change">
              <div className="flex flex-col gap-1">
                <span className="font-mono text-mono-xs text-accent-teal uppercase">CAPABILITY</span>
                <span className="font-headline text-headline-sm text-dark-on-surface">People Transformation</span>
              </div>
              <span className="material-symbols-outlined text-accent-teal text-[20px] shrink-0" aria-hidden="true">arrow_forward</span>
            </Link>

            <Link to="/start-a-conversation" className="bg-accent-teal-dark text-on-secondary border border-accent-teal rounded-md p-gutter-lg flex items-center justify-between gap-gutter-sm hover:bg-accent-teal focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-teal transition-colors duration-state-change">
              <div className="flex flex-col gap-1">
                <span className="font-mono text-mono-xs text-on-secondary uppercase">EXECUTIVE ENQUIRY</span>
                <span className="font-headline text-headline-sm text-on-secondary">Start a Conversation</span>
              </div>
              <span className="material-symbols-outlined text-on-secondary text-[20px] shrink-0" aria-hidden="true">arrow_forward</span>
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}
