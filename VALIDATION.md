# Validation
- Next.js 15.5.31, TypeScript and Tailwind CSS 3.4.17; production static export succeeds.
- Local Chromium/Playwright checks at 320px, 390px and 1440px confirmed no horizontal overflow, all local images loading, no JavaScript errors, and all application anchor destinations matching the inspected registration URL.
- Mobile fixed application CTA was visible at 320/390px and absent on desktop; footer reserves sufficient bottom space.
- HCLTech campus/careers page and role-specific Microsoft form opened and were checked; the corresponding LinkedIn short URL resolves to the exact form. No registration information was entered or submitted. Social profile URLs are reused from the owner's existing sites; the login-gated LinkedIn search was not independently tested as a signed-in user.
- Vercel static export configuration checked; production Vercel deployment not verified.
