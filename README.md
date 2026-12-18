# Maison Sartoria – bespoke tailoring website (HTML5 / CSS3 / vanilla JS)
Open index.html (or run `npx serve`) · Deploy the folder to Vercel/Netlify as a static site.
- Edit ALL business content (brand, contact, WhatsApp number, collections, portfolio, testimonials) in js/data.js.
- Add photos to assets/images/ using the filenames in data.js (hero.jpg, intro.jpg, p1.jpg ...). Missing files show a neutral placeholder.
- Replace "example.com" in canonical links, robots.txt and sitemap.xml with your domain.
- Contact form: set SITE.formEndpoint (Formspree / Netlify / Supabase function) to submit; otherwise it opens a prefilled email.
- Add a new project: append an object to PROJECTS; it appears in the portfolio, filters, detail page and lightbox automatically.
