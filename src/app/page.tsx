import { ApplicationButton, ExternalLink, Header } from "../components/shared";
import { hiring } from "../data/hiring";

const facts = [
  ["2024–2026", "Graduating batches"],
  ["Any eligible UG", "Freshers"],
  ["60%+", "Subject to criteria"],
  ["Chennai", "Preference · Pan India"],
] as const;

export default function Home() {
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <Header />
    <main className="shell compact-page" id="main">
      <section className="compact-top" id="top" aria-labelledby="hero-title">
        <div className="compact-intro">
          <div className="compact-company">
            <img className="wordmark" src="/assets/hcltech-logo.png" alt="HCLTech" width={125} height={30}/>
            <span className="compact-status"><span className="status-dot" aria-hidden="true"/>Form accessible <span className="compact-date">· 27 Dec 2026</span></span>
          </div>
          <h1 id="hero-title">HCLTech <span>Fresher Hiring</span></h1>
          <p className="compact-role">{hiring.role}</p>
        </div>
        <div className="compact-facts" aria-label="Eligibility">
          {facts.map(([value,label])=><div className="compact-fact" key={value}><strong>{value}</strong><span>{label}</span></div>)}
        </div>
      </section>
      <section className="compact-details" aria-label="Previous drive details">
        <div className="compact-salary"><div><span>Previous drive · up to</span><strong>{hiring.historicalSalary}</strong></div><p>Current salary not confirmed.</p></div>
        <div className="compact-rounds"><div><span>Previous selection rounds</span><strong>Communication → HR</strong></div><span className="rounds-note">May vary</span></div>
      </section>
      <div className="compact-apply-desktop"><ApplicationButton className="apply btn-motion">Apply Now</ApplicationButton></div>
      <p className="compact-notes">Check eligibility and form authenticity with HCLTech. Posting and interview are not guaranteed. Service agreement may apply (12 months; ₹50,000 early exit). Never pay to apply.</p>
      <nav className="compact-links" aria-label="Useful links">
        <ExternalLink href={hiring.campusUrl}>Official careers</ExternalLink>
        <ExternalLink href={hiring.recruiterUrl}>Find recruiters</ExternalLink>
        <ExternalLink href={hiring.instagram}>Follow on Instagram</ExternalLink>
      </nav>
      <footer className="compact-footer">Curated by Product with Sasi 💙 · Independent resource, not affiliated with HCLTech.</footer>
    </main>
    <aside className="mobile-apply compact-mobile-apply" aria-label="Quick application">
      <ApplicationButton className="apply btn-motion">Apply Now</ApplicationButton>
      <p>External registration form · Verify before submitting</p>
    </aside>
  </>;
}

