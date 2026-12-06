import { Link } from 'react-router-dom';
import { handleEnquirySubmit } from "../services/enquiryForm";

export default function StartConversationPage() {
  return (
    <main id="top" className="flex-1">

      
      <section className="bg-light-surface border-b border-light-outline-variant py-section-sm lg:py-section-lg">
        <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-gutter-xs font-mono text-mono-sm text-light-on-surface-muted">
            <Link to="/" className="hover:text-secondary">Home</Link>
            <span aria-hidden="true">/</span>
            <span className="text-primary">Start a Conversation</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-2xl items-center">
            
            <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
              <div className="flex items-center gap-gutter-sm">
                <span role="status" className="inline-flex items-center px-2.5 py-1 rounded-sm bg-light-surface-subtle border border-light-outline-variant text-light-on-surface-muted font-mono text-mono-sm">
                  <span>EXECUTIVE ENQUIRY · INITIAL CONVERSATION</span>
                </span>
              </div>

              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-primary text-balance">Let's Start with a Conversation.</h1>

              <div className="flex flex-col gap-gutter-md max-w-prose">
                <p className="font-body text-body-lg text-light-on-surface-secondary text-pretty">
                  Every organisation has a different combination of knowledge, people, processes and technology. Before recommending an approach to Enterprise Intelligence or AI adoption, we would like to understand your organisation, the challenges you are addressing and what you want to achieve.
                </p>
                <p className="font-body text-body-md text-light-on-surface-muted text-pretty">
                  A useful conversation is the first step.
                </p>
              </div>
            </div>

            
            <div className="lg:col-span-6">
              <figure className="bg-light-surface-subtle border border-light-outline-variant rounded-lg p-gutter-lg md:p-gutter-xl">
                
                <svg viewBox="0 0 540 270" className="hidden sm:block w-full h-auto" role="img" aria-labelledby="conv-hero-title">
                  <title id="conv-hero-title">Architectural convergence diagram showing organisational challenges and ambitions leading into a structured executive conversation</title>
                  <rect width="540" height="270" fill="#FFFFFF" rx="6" stroke="#E7EBF0"></rect>

                  
                  <text x="24" y="34" fill="#535F70" fontFamily="IBM Plex Mono, monospace" fontSize="9" fontWeight="500">YOUR ORGANISATIONAL CONTEXT</text>
                  <rect x="24" y="50" width="168" height="36" rx="4" fill="#F7F8FA" stroke="#E7EBF0"></rect>
                  <text x="108" y="72" textAnchor="middle" fill="#202B38" fontFamily="Inter, sans-serif" fontSize="11" fontWeight="500">Knowledge &amp; complexity</text>
                  <rect x="24" y="96" width="168" height="36" rx="4" fill="#F7F8FA" stroke="#E7EBF0"></rect>
                  <text x="108" y="118" textAnchor="middle" fill="#202B38" fontFamily="Inter, sans-serif" fontSize="11" fontWeight="500">People &amp; capabilities</text>
                  <rect x="24" y="142" width="168" height="36" rx="4" fill="#F7F8FA" stroke="#E7EBF0"></rect>
                  <text x="108" y="164" textAnchor="middle" fill="#202B38" fontFamily="Inter, sans-serif" fontSize="11" fontWeight="500">Systems &amp; architecture</text>
                  <rect x="24" y="188" width="168" height="36" rx="4" fill="#F7F8FA" stroke="#E7EBF0"></rect>
                  <text x="108" y="210" textAnchor="middle" fill="#202B38" fontFamily="Inter, sans-serif" fontSize="11" fontWeight="500">AI ambitions &amp; priorities</text>

                  
                  <g stroke="#16A6A1" strokeWidth="1.5">
                    <line x1="192" y1="68" x2="262" y2="122"></line>
                    <line x1="192" y1="114" x2="262" y2="132"></line>
                    <line x1="192" y1="160" x2="262" y2="142"></line>
                    <line x1="192" y1="206" x2="262" y2="152"></line>
                  </g>
                  <polygon points="270,137 258,131 258,143" fill="#16A6A1"></polygon>

                  
                  <rect x="274" y="50" width="242" height="174" rx="6" fill="#14243A"></rect>
                  <text x="395" y="78" textAnchor="middle" fill="#16A6A1" fontFamily="IBM Plex Mono, monospace" fontSize="9" fontWeight="500">EXPLORATORY FIRST STEP</text>
                  <text x="395" y="106" textAnchor="middle" fill="#FFFFFF" fontFamily="Manrope, sans-serif" fontSize="14" fontWeight="700">Executive Conversation</text>
                  <rect x="294" y="124" width="202" height="26" rx="4" fill="#202B38" stroke="#2D3F59"></rect>
                  <text x="395" y="141" textAnchor="middle" fill="#E7EBF0" fontFamily="Inter, sans-serif" fontSize="10">Understand before recommending</text>
                  <rect x="294" y="158" width="202" height="26" rx="4" fill="#202B38" stroke="#2D3F59"></rect>
                  <text x="395" y="175" textAnchor="middle" fill="#E7EBF0" fontFamily="Inter, sans-serif" fontSize="10">Identify relevant starting areas</text>
                </svg>

                
                <div className="sm:hidden flex flex-col gap-gutter-sm">
                  <div className="bg-light-surface border border-light-outline-variant rounded p-3">
                    <span className="font-mono text-mono-xs text-light-on-surface-muted block mb-1">YOUR ORGANISATIONAL CONTEXT</span>
                    <p className="font-body text-body-sm text-primary">Knowledge &amp; complexity · People &amp; capabilities · Systems · AI priorities</p>
                  </div>
                  <div className="flex justify-center" aria-hidden="true"><span className="material-symbols-outlined text-secondary text-[18px]">arrow_downward</span></div>
                  <div className="bg-dark-surface text-dark-on-surface rounded p-4">
                    <span className="font-mono text-mono-xs text-accent-teal block mb-1">EXPLORATORY FIRST STEP</span>
                    <p className="font-headline text-headline-sm text-dark-on-surface">Executive Conversation</p>
                    <p className="font-body text-body-sm text-dark-on-surface-muted mt-1">Understand your situation before recommending where to begin</p>
                  </div>
                </div>

                <figcaption className="mt-gutter-md pt-gutter-sm border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-2 text-light-on-surface-muted font-mono text-mono-xs">
                  <span>FIG 01 · CONTEXT-FIRST ENGAGEMENT</span>
                  <span>EI-C01</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      
      <section className="bg-light-surface-subtle border-b border-light-outline-variant py-section-sm lg:py-section-lg">
        <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="max-w-3xl flex flex-col gap-gutter-md">
            <span className="font-mono text-mono-sm text-secondary uppercase">01 · CONVERSATION PATHWAYS</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
              What would you like to explore?
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-secondary text-pretty">
              These are conversation topics—not rigid or mutually exclusive service packages. Select one or more in the enquiry form below.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
            <div className="bg-light-surface border border-light-outline-variant rounded-md p-gutter-xl flex flex-col gap-2">
              <span className="font-mono text-mono-xs text-secondary">01 · ENTERPRISE INTELLIGENCE</span>
              <h3 className="font-headline text-headline-md text-primary">Enterprise Intelligence</h3>
              <p className="font-body text-body-md text-light-on-surface-muted">Understand how organisational knowledge currently exists across people, processes, systems and documents, and how it can become a structured, accessible and reusable enterprise asset.</p>
            </div>

            <div className="bg-light-surface border border-light-outline-variant rounded-md p-gutter-xl flex flex-col gap-2">
              <span className="font-mono text-mono-xs text-secondary">02 · ENTERPRISE INTELLIGENCE ENGINEERING</span>
              <h3 className="font-headline text-headline-md text-primary">Enterprise Intelligence Engineering</h3>
              <p className="font-body text-body-md text-light-on-surface-muted">Explore how EIH can help discover, extract, model, govern and operationalise organisational knowledge.</p>
            </div>

            <div className="bg-light-surface border border-light-outline-variant rounded-md p-gutter-xl flex flex-col gap-2">
              <span className="font-mono text-mono-xs text-secondary">03 · PEOPLE TRANSFORMATION</span>
              <h3 className="font-headline text-headline-md text-primary">People Transformation</h3>
              <p className="font-body text-body-md text-light-on-surface-muted">Discuss how teams can develop systems thinking, context modelling and engineering capabilities for the AI era.</p>
            </div>

            <div className="bg-light-surface border border-light-outline-variant rounded-md p-gutter-xl flex flex-col gap-2">
              <span className="font-mono text-mono-xs text-secondary">04 · AI &amp; AGENTIC SYSTEMS</span>
              <h3 className="font-headline text-headline-md text-primary">AI and Agentic Systems</h3>
              <p className="font-body text-body-md text-light-on-surface-muted">Explore how structured organisational context can support AI adoption, agentic workflows, decision support and dependable automation.</p>
            </div>
          </div>
        </div>
      </section>

      
      <section id="enquiry-form" className="bg-light-surface border-b border-light-outline-variant py-section-sm lg:py-section-lg">
        <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-2xl items-start">
          
          <div className="lg:col-span-5 flex flex-col gap-gutter-xl">
            <div className="flex flex-col gap-gutter-md">
              <span className="font-mono text-mono-sm text-secondary uppercase">02 · INITIATE CONTACT</span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
                Share a little context to start the conversation.
              </h2>
              <p className="font-body text-body-md text-light-on-surface-secondary text-pretty">
                We would like to understand your organisation before recommending where to begin. A few sentences about your situation are enough.
              </p>
            </div>

            
            <div className="bg-light-surface-subtle border border-light-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-md">
              <span className="font-mono text-mono-xs text-secondary uppercase">WHAT HAPPENS NEXT</span>
              <div className="flex flex-col gap-gutter-md">
                <div>
                  <span className="font-mono text-mono-xs text-secondary block">01 · WE UNDERSTAND</span>
                  <p className="font-body text-body-sm text-primary mt-0.5">We review the organisational context, challenge and objectives you have shared.</p>
                </div>
                <div>
                  <span className="font-mono text-mono-xs text-secondary block">02 · WE EXPLORE</span>
                  <p className="font-body text-body-sm text-primary mt-0.5">We arrange an initial discussion to understand the situation and identify relevant areas to explore.</p>
                </div>
                <div>
                  <span className="font-mono text-mono-xs text-secondary block">03 · WE DEFINE A WAY FORWARD</span>
                  <p className="font-body text-body-sm text-primary mt-0.5">If there is a mutual fit, we discuss an appropriate scope and potential engagement.</p>
                </div>
              </div>
              <p className="font-body text-body-sm text-light-on-surface-muted pt-gutter-sm border-t border-light-outline-variant">
                The first conversation is exploratory—with no automatic sales process, fixed-duration assessment or commitment.
              </p>
            </div>
          </div>

          
          <div className="lg:col-span-7">
            <form onSubmit={handleEnquirySubmit} id="executive-enquiry-form" noValidate data-integration-status="pending" className="bg-light-surface-subtle border border-light-outline-variant rounded-lg p-gutter-lg md:p-gutter-2xl flex flex-col gap-gutter-lg">
              
              <div className="bg-light-surface border border-light-outline-variant rounded-md p-gutter-md flex items-start gap-gutter-sm" role="note">
                <span className="material-symbols-outlined text-secondary text-[20px] shrink-0 mt-0.5" aria-hidden="true">info</span>
                <p className="font-body text-body-sm text-light-on-surface-muted">
                  <strong className="text-primary font-semibold">Enquiry backend integration pending:</strong> Form validation is active, and the form is ready for connection to a live enquiry-handling endpoint.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
                <div>
                  <label htmlFor="full-name" className="block font-label text-label-md font-semibold text-primary mb-1.5">
                    Full name <span className="text-secondary" aria-hidden="true">*</span>
                  </label>
                  <input id="full-name" name="fullName" type="text" required autoComplete="name" placeholder="e.g. Priya Ramanathan" className="w-full rounded border border-light-outline bg-light-surface px-3.5 py-2.5 font-body text-body-md text-primary placeholder:text-light-on-surface-muted focus:border-secondary focus:ring-secondary" />
                  <p id="error-full-name" className="hidden mt-1 font-body text-body-sm text-tertiary" role="alert"></p>
                </div>

                <div>
                  <label htmlFor="business-email" className="block font-label text-label-md font-semibold text-primary mb-1.5">
                    Business email <span className="text-secondary" aria-hidden="true">*</span>
                  </label>
                  <input id="business-email" name="businessEmail" type="email" required autoComplete="email" placeholder="e.g. name@company.com" className="w-full rounded border border-light-outline bg-light-surface px-3.5 py-2.5 font-body text-body-md text-primary placeholder:text-light-on-surface-muted focus:border-secondary focus:ring-secondary" />
                  <p id="error-business-email" className="hidden mt-1 font-body text-body-sm text-tertiary" role="alert"></p>
                </div>

                <div>
                  <label htmlFor="organisation" className="block font-label text-label-md font-semibold text-primary mb-1.5">
                    Organisation <span className="text-secondary" aria-hidden="true">*</span>
                  </label>
                  <input id="organisation" name="organisation" type="text" required autoComplete="organization" placeholder="e.g. Northbridge Systems" className="w-full rounded border border-light-outline bg-light-surface px-3.5 py-2.5 font-body text-body-md text-primary placeholder:text-light-on-surface-muted focus:border-secondary focus:ring-secondary" />
                  <p id="error-organisation" className="hidden mt-1 font-body text-body-sm text-tertiary" role="alert"></p>
                </div>

                <div>
                  <label htmlFor="role" className="block font-label text-label-md font-semibold text-primary mb-1.5">
                    Your role <span className="text-secondary" aria-hidden="true">*</span>
                  </label>
                  <input id="role" name="role" type="text" required autoComplete="organization-title" placeholder="e.g. CTO, Head of Engineering, CEO" className="w-full rounded border border-light-outline bg-light-surface px-3.5 py-2.5 font-body text-body-md text-primary placeholder:text-light-on-surface-muted focus:border-secondary focus:ring-secondary" />
                  <p id="error-role" className="hidden mt-1 font-body text-body-sm text-tertiary" role="alert"></p>
                </div>
              </div>

              
              <fieldset id="topics-fieldset" aria-describedby="error-topics">
                <legend className="font-label text-label-md font-semibold text-primary mb-2">
                  What would you like to discuss? <span className="text-secondary" aria-hidden="true">*</span>
                </legend>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
                  <label className="flex items-start gap-3 p-3 rounded border border-light-outline-variant bg-light-surface cursor-pointer hover:border-secondary">
                    <input type="checkbox" name="topics" value="Enterprise Intelligence" className="mt-0.5 rounded border-light-outline text-secondary focus:ring-secondary" />
                    <span className="font-body text-body-sm text-primary">Enterprise Intelligence</span>
                  </label>
                  <label className="flex items-start gap-3 p-3 rounded border border-light-outline-variant bg-light-surface cursor-pointer hover:border-secondary">
                    <input type="checkbox" name="topics" value="Enterprise Intelligence Engineering" className="mt-0.5 rounded border-light-outline text-secondary focus:ring-secondary" />
                    <span className="font-body text-body-sm text-primary">Enterprise Intelligence Engineering</span>
                  </label>
                  <label className="flex items-start gap-3 p-3 rounded border border-light-outline-variant bg-light-surface cursor-pointer hover:border-secondary">
                    <input type="checkbox" name="topics" value="People Transformation" className="mt-0.5 rounded border-light-outline text-secondary focus:ring-secondary" />
                    <span className="font-body text-body-sm text-primary">People Transformation</span>
                  </label>
                  <label className="flex items-start gap-3 p-3 rounded border border-light-outline-variant bg-light-surface cursor-pointer hover:border-secondary">
                    <input type="checkbox" name="topics" value="AI and Agentic Systems" className="mt-0.5 rounded border-light-outline text-secondary focus:ring-secondary" />
                    <span className="font-body text-body-sm text-primary">AI and Agentic Systems</span>
                  </label>
                </div>
                <p id="error-topics" className="hidden mt-1 font-body text-body-sm text-tertiary" role="alert"></p>
              </fieldset>

              
              <div>
                <label htmlFor="challenge" className="block font-label text-label-md font-semibold text-primary mb-1.5">
                  Tell us briefly about your challenge or objective <span className="text-secondary" aria-hidden="true">*</span>
                </label>
                <p className="font-body text-body-sm text-light-on-surface-muted mb-1.5">
                  Tell us a little about the challenge you are addressing or the outcome you are exploring. A few sentences are enough.
                </p>
                <p className="font-body text-body-sm text-light-on-surface-muted mb-2">
                  Please share a high-level description of your challenge. Avoid including confidential business information, sensitive personal data or proprietary material.
                </p>
                <textarea id="challenge" name="challenge" rows="4" required placeholder="Share the domain, operational context or AI readiness question you are exploring..." className="w-full rounded border border-light-outline bg-light-surface px-3.5 py-2.5 font-body text-body-md text-primary placeholder:text-light-on-surface-muted focus:border-secondary focus:ring-secondary"></textarea>
                <p id="error-challenge" className="hidden mt-1 font-body text-body-sm text-tertiary" role="alert"></p>
              </div>

              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md pt-gutter-sm border-t border-light-outline-variant">
                <div>
                  <label htmlFor="country" className="block font-label text-label-md text-primary mb-1.5">Country / region <span className="text-light-on-surface-muted font-normal">(optional)</span></label>
                  <input id="country" name="country" type="text" autoComplete="country-name" placeholder="e.g. United Kingdom" className="w-full rounded border border-light-outline bg-light-surface px-3.5 py-2.5 font-body text-body-md text-primary placeholder:text-light-on-surface-muted focus:border-secondary focus:ring-secondary" />
                </div>

                <div>
                  <label htmlFor="phone" className="block font-label text-label-md text-primary mb-1.5">Phone number <span className="text-light-on-surface-muted font-normal">(optional)</span></label>
                  <input id="phone" name="phone" type="tel" autoComplete="tel" placeholder="Optional" className="w-full rounded border border-light-outline bg-light-surface px-3.5 py-2.5 font-body text-body-md text-primary placeholder:text-light-on-surface-muted focus:border-secondary focus:ring-secondary" />
                </div>

                <div>
                  <label htmlFor="preferred-contact" className="block font-label text-label-md text-primary mb-1.5">Preferred way to connect <span className="text-light-on-surface-muted font-normal">(optional)</span></label>
                  <select id="preferred-contact" name="preferredContact" className="w-full rounded border border-light-outline bg-light-surface px-3.5 py-2.5 font-body text-body-md text-primary focus:border-secondary focus:ring-secondary">
                    <option value="">No preference</option>
                    <option value="Email">Email</option>
                    <option value="Video call">Video call</option>
                    <option value="Phone call">Phone call</option>
                  </select>
                </div>
              </div>

              
              <div>
                <label className="flex items-start gap-3 cursor-pointer">
                  <input id="consent" name="consent" type="checkbox" required className="mt-1 rounded border-light-outline text-secondary focus:ring-secondary" />
                  <span className="font-body text-body-sm text-light-on-surface-muted">
                    I agree that Enterprise Intelligence Hub may use the information provided above to review my enquiry and respond regarding an initial exploratory conversation.
                  </span>
                </label>
                <p id="error-consent" className="hidden mt-1 font-body text-body-sm text-tertiary" role="alert"></p>
              </div>

              
              <div className="flex flex-col gap-gutter-sm">
                <button type="submit" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3.5 rounded bg-primary text-on-primary font-label text-label-lg hover:bg-charcoal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-teal transition-colors duration-state-change">
                  <span>Request a Conversation</span>
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_forward</span>
                </button>

                <div id="form-status" className="hidden rounded-md border border-light-outline bg-light-surface p-gutter-md font-body text-body-sm text-light-on-surface-secondary" role="status" aria-live="polite"></div>
              </div>
            </form>
          </div>
        </div>
      </section>

      
      <section className="bg-light-surface-subtle border-b border-light-outline-variant py-section-sm lg:py-section-lg">
        <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
          <div className="max-w-3xl flex flex-col gap-gutter-md">
            <span className="font-mono text-mono-sm text-secondary uppercase">03 · WHO THIS CONVERSATION IS FOR</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
              Illustrative situations where leaders reach out.
            </h2>
          </div>

          <div className="bg-light-surface border border-light-outline-variant rounded-md divide-y divide-light-outline-variant">
            <div className="p-gutter-lg flex items-start gap-gutter-md">
              <span className="font-mono text-mono-sm text-secondary font-semibold">01</span>
              <p className="font-body text-body-md text-primary">A CEO exploring how to make the organisation AI-ready.</p>
            </div>
            <div className="p-gutter-lg flex items-start gap-gutter-md">
              <span className="font-mono text-mono-sm text-secondary font-semibold">02</span>
              <p className="font-body text-body-md text-primary">A business leader trying to unlock knowledge distributed across teams.</p>
            </div>
            <div className="p-gutter-lg flex items-start gap-gutter-md">
              <span className="font-mono text-mono-sm text-secondary font-semibold">03</span>
              <p className="font-body text-body-md text-primary">A CIO or CTO evaluating an enterprise AI architecture.</p>
            </div>
            <div className="p-gutter-lg flex items-start gap-gutter-md">
              <span className="font-mono text-mono-sm text-secondary font-semibold">04</span>
              <p className="font-body text-body-md text-primary">An engineering leader exploring structured context and agentic engineering.</p>
            </div>
            <div className="p-gutter-lg flex items-start gap-gutter-md">
              <span className="font-mono text-mono-sm text-secondary font-semibold">05</span>
              <p className="font-body text-body-md text-primary">A transformation leader developing future engineering capabilities.</p>
            </div>
          </div>
        </div>
      </section>

      
      <section className="bg-dark-surface text-dark-on-surface py-section-sm lg:py-section-lg">
        <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-xl">
          <div className="max-w-2xl flex flex-col gap-gutter-md">
            <span className="font-mono text-mono-sm text-accent-teal uppercase">ENTERPRISE INTELLIGENCE HUB</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-display-lg text-dark-on-surface text-balance">
              EI First. AI Next.
            </h2>
            <p className="font-body text-body-lg text-dark-on-surface-muted text-pretty">
              The opportunity is not simply to introduce more AI into the organisation. It is to build the intelligence, capabilities and foundations that allow AI to create meaningful value. Let's explore what that means for your organisation.
            </p>
          </div>

          <div className="shrink-0">
            <a href="#enquiry-form" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-accent-teal-dark text-on-secondary font-label text-label-lg hover:bg-accent-teal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-teal transition-colors duration-state-change">
              <span>Request a Conversation</span>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_upward</span>
            </a>
          </div>
        </div>
      </section>

    </main>
  );
}
