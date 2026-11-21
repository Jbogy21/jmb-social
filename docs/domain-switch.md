# When the domain is bought

Tell Claude the new address and these are the places that change (nothing else needs touching):

1. `siteConfig.url` in `src/lib/data.ts`. The canonical links, Open Graph, sitemap and robots all
   follow it.
2. Connect the domain in the Vercel project (Settings, Domains), then check the live site.
3. The email sender in `src/app/api/contact/route.ts`: it currently sends as
   `onboarding@resend.dev` (Resend test mode). Verify the domain in Resend, then switch the
   sender to an address on it. Also decide whether `siteConfig.email` should move to the domain.
4. The social links in `siteConfig.social` (LinkedIn is `linkedin.com/in/jmbsocial`).
5. The sample press kit: its footer line says `jmb-social.vercel.app`. The files are in
   `public/samples/press-kit/` and are built from `/Users/jacko/AI Agents/jmb-social-content/assets/sample-press-kit/`
   (`build.py`); change the address there, rebuild, and copy the new files over.
6. Google Business Profile, Search Console and the Instagram bio, so the new address is used
   everywhere.

Placeholders waiting for Jackson (search the code for `PLACEHOLDER`): the Photography prices in
`serviceFamilies` (`photographyPriceTbc`) and the photography add-on price in
`firstProjectsOffer.photography.price`.
