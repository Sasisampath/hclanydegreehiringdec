import { ApplicationButton, Creator, ExternalLink, Header } from "../components/shared";
import { hiring } from "../data/hiring";

const eligibility = [
  ["Freshers eligible", "Fresh graduates are invited to register."],
  ["Eligible UG degree", "Any eligible undergraduate degree, including listed engineering, science, computer applications, commerce, management and arts courses."],
  ["2024, 2025 & 2026 batches", "The registration instructions specify these graduation passing years."],
  ["60% or above", "Academic eligibility is subject to official criteria. The form asks for 10th, 12th/diploma and UG marks."],
  ["Chennai preference", "Chennai is selectable on the Pan India form; final work location is not guaranteed."],
] as const;

export default function Home() {
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <Header />
    <main className="shell" id="main">
      <section className="hero" id="top" aria-labelledby="hero-title">
        <div>
          <img className="wordmark" src="/assets/hcltech-logo.png" alt="HCLTech" width={180} height={42}/>
          <p className="eyebrow">GRADUATE CAREER OPPORTUNITIES · INDIA</p>
          <h1 id="hero-title">HCLTech <span>Fresher Hiring</span></h1>
          <p className="role-name">{hiring.role}</p>
          <p className="description">Explore the graduate trainee registration opportunity for 2024, 2025 and 2026 graduates.</p>
          <div><span className="status">{hiring.status}</span> <span className="check-date">Checked {hiring.verificationDate}</span></div>
          <div className="hero-actions"><ApplicationButton/><a className="secondary btn-motion" href="#eligibility">Check Eligibility ↓</a></div>
          <div className="notes"><span>Any eligible UG degree</span><span>No payment to apply</span></div>
        </div>
        <aside className="summary hero-summary" aria-label="Eligibility snapshot">
          <div className="stats"><div><b className="long">2024–2026</b><span>Graduating batches</span></div><div><b>60%+</b><span>Academic criterion</span></div><div><b className="long">Any UG</b><span>Eligible degree holders</span></div><div><b className="long">Chennai</b><span>Location preference</span></div></div>
          <p>Pan India registration. Select your preferred location and check all terms before applying.</p>
        </aside>
      </section>
      <section id="eligibility" className="section" aria-labelledby="eligibility-title">
        <h2 id="eligibility-title">Am I eligible?</h2>
        <div className="eligibility-layout">
          <div className="eligibility-card">
            <ul className="eligibility-list">{eligibility.map(([label, detail])=><li key={label}><span className="tick" aria-hidden="true">✓</span><div><strong>{label}</strong><br/>{detail}</div></li>)}</ul>
          </div>
          <aside className="salary-card" aria-label="Historical salary package">
            <span className="salary-label">Previous drive · reported up to</span>
            <h2>{hiring.historicalSalary}</h2>
            <p>A previous Chennai/Madurai hiring drive reported compensation up to this amount. This is not a confirmed current salary.</p>
            <div className="mt-4 border-t border-white/25 pt-3 text-sm text-blue-50">Current pay follows the applicable HCLTech standard grid. The exact CTC is not confirmed.</div>
          </aside>
        </div>
      </section>
      <section className="section process-card" aria-labelledby="process-title"><h2 id="process-title">Previous selection process</h2>
        <ol className="timeline">{hiring.historicalRounds.map((round,i)=><li key={round}><span className="step-number" aria-hidden="true">{i+1}</span><strong>{round}</strong></li>)}</ol>
        <p className="muted">These two rounds were reported for previous drives. The current process may include different assessments and interviews.</p>
      </section>
      <section className="section" id="apply" aria-labelledby="apply-title"><h2 id="apply-title">How to apply</h2>
        <div className="apply-grid">
          <div className="apply-card"><p className="eyebrow">CANDIDATE REGISTRATION</p><h3 className="text-xl font-bold tracking-tight">Graduate Trainee – Global Service Desk</h3><p className="muted mt-2">Read the instructions, select your location preference, enter accurate academic details and review the terms before submitting.</p><ApplicationButton className="apply btn-motion">Open Registration Form</ApplicationButton><p className="form-note">The HCLTech-branded Microsoft form was accessible on {hiring.verificationDate}; the exact link matches a <ExternalLink className="soft-link" href="https://lnkd.in/gJfCBWTG">publicly shared HCLTech recruitment notice</ExternalLink>. It is hosted on Microsoft Forms, not HCLTech’s own domain. Confirm authenticity with HCLTech before submitting personal information.</p></div>
          <div className="apply-card"><h3 className="text-lg font-bold tracking-tight mb-3">Official career resources</h3><ul className="link-list">
            <li><ExternalLink href={hiring.campusUrl}>HCLTech campus hiring <span aria-hidden="true">→</span></ExternalLink></li>
            <li><ExternalLink href={hiring.careersUrl}>HCLTech careers page <span aria-hidden="true">→</span></ExternalLink></li>
            <li><ExternalLink href={hiring.recruiterUrl}>Search HCLTech recruiters on LinkedIn <span aria-hidden="true">→</span></ExternalLink></li>
            <li><ExternalLink href={hiring.privacyUrl}>HCLTech privacy statement <span aria-hidden="true">→</span></ExternalLink></li>
          </ul></div>
        </div>
      </section>
      <section className="section important" aria-labelledby="important-title"><h2 id="important-title">Important before applying</h2><ul>
        <li>Meeting the eligibility criteria does not guarantee an interview call or offer.</li>
        <li>Salary and selection process may differ from past hiring drives.</li>
        <li>The registration instructions mention a 12-month service agreement, where applicable, and ₹50,000 for early exit. Confirm the actual terms with HCLTech before accepting an offer.</li>
        <li>Use only official recruitment channels. Never pay a recruiter or intermediary for a job opportunity.</li>
        <li>Confirm the form&apos;s authenticity, current availability and eligibility before submitting personal information.</li>
      </ul></section>
      <Creator/>
      <footer className="footer-note"><p>Independent career resource curated by Product with Sasi. We are not affiliated with HCLTech. Job availability and eligibility may change; always verify with HCLTech. HCLTech name and logo are used solely to identify the employer.</p><p>Last checked: <time dateTime="2026-12-27">{hiring.verificationDate}</time> · <ExternalLink href={hiring.campusUrl}>Official campus hiring</ExternalLink></p></footer>
    </main>
    <aside className="mobile-apply" aria-label="Quick application"><ApplicationButton className="apply btn-motion">Apply Now</ApplicationButton><p>External registration form · Verify before submitting</p></aside>
  </>;
}
