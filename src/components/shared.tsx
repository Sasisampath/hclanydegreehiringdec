import type { ReactNode } from "react";
import { hiring } from "../data/hiring";

export function ExternalLink({href, children, className = "", label}: {href: string; children: ReactNode; className?: string; label?: string}) {
  return <a className={className} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>{children}</a>;
}

export function ApplicationButton({className = "primary btn-motion", children = "Apply Now"}: {className?: string; children?: ReactNode}) {
  return <ExternalLink className={className} href={hiring.registrationUrl} label="Open the HCLTech-branded graduate trainee registration form in a new tab">{children}</ExternalLink>;
}

export function Header() {
  return <header className="header"><div className="shell header-inner">
    <a className="brand" href="#top"><img src="/assets/sasi.webp" alt="" width={40} height={40}/><span>productwithsasi<small>A little direction for your next big move.</small></span></a>
    <ExternalLink className="social" href={hiring.linkedin} label="Connect with Product with Sasi on LinkedIn"><span className="in" aria-hidden="true">in</span><span className="social-text">Let&apos;s connect</span></ExternalLink>
  </div></header>;
}

export function Creator() {
  return <section className="creator" aria-labelledby="creator-title"><img src="/assets/sasi.webp" alt="Product with Sasi" width={72} height={72}/><h2 id="creator-title">Curated by Product with Sasi 💙</h2><p>Helping you discover career opportunities beyond the usual companies.</p><ExternalLink className="primary btn-motion" href={hiring.instagram}>Follow for more verified job opportunities</ExternalLink><ExternalLink className="hr" href={hiring.linkedin}>Connect on LinkedIn</ExternalLink></section>;
}
