# HCLTech Fresher Hiring — Product with Sasi

Independent mobile-first career resource built with Next.js, TypeScript and Tailwind CSS, preserving the read-only Growfin design reference (https://github.com/sksasikumar0712-cell/growfindec). The original Product with Sasi avatar, favicon, palette and reusable styles are adapted from that project. HCLTech logo is the published wordmark retrieved from Fortune India's company profile (https://www.fortuneindia.com/companies/hcl-technologies-ltd); used only to identify the employer.

## Verification (27 December 2026)

The HCLTech-branded Pan India Microsoft Forms candidate registration page opened in a live browser with the form fields visible. It lists the Global Service Desk role, fresh UG graduates, the 2024–2026 passing years, the 60% criterion, standard salary grid, and Chennai as a location preference. The form also mentions the applicable 12-month service agreement and ₹50,000 early-exit amount. Multiple public recruitment listings and HCLTech-associated LinkedIn profiles share the same form; https://lnkd.in/gJfCBWTG resolves to the exact inspected Microsoft Forms URL. The corporate careers page confirms the campus application route, but the form is not on HCLTech’s corporate domain. No personal data was entered or submitted. The page encourages visitors to confirm authenticity directly before submitting personal information. An accessible registration form does not guarantee an active vacancy, interview, location or job offer.

Historical compensation up to ₹3.25 LPA was corroborated in a previous Chennai/Madurai recruitment post; the two-stage selection process was supplied by the project owner. Neither is confirmed as current. No current exact salary or deadline advertised.

Sources:
- https://www.hcltech.com/careers/campus-hiring
- https://careers.hcltech.com/
- https://jobbery.in/hcltech-graduate-trainee-pan-india/ (public listing pointing to inspected Microsoft form)
- https://lnkd.in/gJfCBWTG (role-specific link shared by HCLTech-associated profiles)
- https://in.linkedin.com/in/samarbhalla (shared Pan India recruitment announcement)
- https://in.linkedin.com/in/hardeep-b-600992242 (previous Chennai/Madurai compensation range)
- Exact registration and privacy URLs in src/data/hiring.ts

## Local development
Run npm ci, npm run dev. Production: npm run build, which exports the static site into out. TypeScript: npm run typecheck. No backend, account system, database, analytics or cookies.

## Vercel
Import the repository with framework preset Other, root directory ./, install npm ci, build npm run build, output out. vercel.json has these options. This uses Next static export, not the Next.js deployment adapter, preventing the NEXT_NO_ROUTES_MANIFEST mismatch. No environment variables needed. Open Graph falls back to the intended repository-based Vercel domain unless VERCEL_PROJECT_PRODUCTION_URL is provided; update layout.tsx if the deployment domain differs.

## Maintenance
Before re-sharing, recheck the form, status, source, eligibility and all application destinations. Update src/data/hiring.ts and required status wording in src/app/page.tsx. If closed, remove application CTAs and replace with official campus careers links and accurate closure status. Keep historical salary and selection details separate from current conditions.
