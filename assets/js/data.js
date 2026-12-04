/* Portfolio content. Edit this file to add, remove or reword projects.
   Each category gets its own page at /work/<key>/.
   art: which placeholder drawing to show (see art.js). g: gradient 1-4.
   case: link to a full case study page, if one exists. */
window.PK_DATA = {
  email: 'pradeepadam055@gmail.com',
  linkedin: 'https://www.linkedin.com/in/pradeep-krishnamoorthy-5a0544168/',
  categories: [
    { k: 'brand', t: 'Brand identity', s: 'Logos, guidelines, brand systems', a: 'mark', g: 1,
      intro: 'Marks and full brand systems for B2B and B2C clients, from monograms to complete guidelines.',
      projects: [
        { t: 'Paramantra brand system', d: 'A complete brand system for a global CRM company, from logo construction to tone of voice.', a: 'hex', case: '/case-studies/paramantra/' , img: '/assets/work/brand/paramantra-construction.webp' },
        { t: 'Atelier Dosi', d: 'A monogram-style mark for a South Korea based apparel label, sleeves fanning out like fabric on a hanger.', a: 'mark', g: 1 },
        { t: 'Lumière Skin', d: 'A gold sunburst monogram with botanical leaves for a beauty and skincare brand.', a: 'mark', g: 3 },
        { t: 'Hellios Energy', d: 'A sun-and-compass mark for a renewable energy brand, blue flowing into a teal wave.', a: 'mark', g: 2 , img: '/assets/work/brand/hellios.webp' },
        { t: 'Link', d: 'An infinity loop that flows into a speech bubble, for a messaging app that connects people across languages.', a: 'mark', g: 1 },
        { t: 'Miro Transit', d: 'A route-inspired mark and bilingual wordmark for a Japan-based transit system.', a: 'mark', g: 3 },
        { t: 'Umami Box', d: 'An illustrated bento box identity with a hand-drawn wordmark for a Japanese food delivery brand.', a: 'mark', g: 4 }
      ] },
    { k: 'app', t: 'App design', s: 'Mobile product UI and flows', a: 'app', g: 2,
      intro: 'Mobile products designed around clear journeys, from onboarding to checkout.',
      projects: [
        { t: 'Land Lords', d: 'Mobile-first real estate discovery for property search, rentals and commercial leasing in Indian cities.', a: 'app', g: 2 , img: '/assets/work/app/land-lords.webp' },
        { t: 'Let go', d: 'An end-to-end car buying, selling and documentation flow with payments and instant invoices.', a: 'app', g: 3 , img: '/assets/work/app/let-go.webp' },
        { t: 'Link', d: 'A dark-mode-first messaging app with an AI assistant and cross-language translation.', a: 'app', g: 1 , img: '/assets/work/app/link-welcome.webp', pos: 'top' }
      ] },
    { k: 'web', t: 'Web design', s: 'Landing pages and UX audits', a: 'web', g: 4,
      intro: 'Landing pages and websites that build trust and drive sign-ups, plus UX audits of existing sites.',
      projects: [
        { t: 'HomeAbroad', d: 'A cross-border property and mortgage platform helping global buyers purchase in the USA.', a: 'web', g: 2 , img: '/assets/work/web/homeabroad.webp', full: '/assets/work/web/homeabroad-full.webp' },
        { t: 'Jawahar Jewels', d: 'A luxury jewellery e-commerce landing page in navy, gold and warm beige.', a: 'web', g: 3 , img: '/assets/work/web/jawahar-jewels.webp', full: '/assets/work/web/jawahar-jewels-full.webp' },
        { t: 'Mentor Match', d: 'A friendly, conversion-focused landing page for 1-on-1 online maths tutoring.', a: 'web', g: 4 , img: '/assets/work/web/mentor-match.webp' },
        { t: 'The Nest School', d: 'A UX audit and recommendations for a school enrolment landing page.', a: 'web', g: 1 , img: '/assets/work/web/nest-school.webp', full: '/assets/work/web/nest-school-full.webp' },
        { t: 'Athletic brand concept', d: 'A bold sports landing page concept built on strong typography and energy.', a: 'web', g: 3 , img: '/assets/work/web/athletic.webp' }
      ] },
    { k: 'software', t: 'Software design', s: 'Tools, dashboards and IoT', a: 'signal', g: 2,
      intro: 'Software and hardware I design and build myself, from circuit boards to dashboards.',
      projects: [
        { t: 'PulseLeaf', d: 'A smartwatch interface and launch visuals for a wellness wearable, built around heart rate, steps and weather at a glance.', a: 'signal', g: 4, img: '/assets/work/software/pulseleaf.webp', full: '/assets/work/software/pulseleaf-poster.webp' },
        { t: 'Vehicle GPS tracker', d: 'Designing and building both the hardware and the software for a vehicle tracking module.', a: 'signal', g: 2 }
      ] },
    { k: 'game', t: 'Game design', s: 'Game UI, characters and worlds', a: 'game', g: 1,
      intro: 'Game interfaces, characters and worlds.', projects: [] },
    { k: 'video', t: 'Video and motion', s: 'Edits, motion graphics, AI video', a: 'video', g: 3,
      intro: 'Edits, motion graphics and AI-assisted video.', projects: [] },
    { k: '3d', t: '3D design', s: 'Product renders and 3D scenes', a: 'cube', g: 4,
      intro: 'Product renders and 3D scenes.', projects: [] },
    { k: 'packaging', t: 'Packaging', s: 'Cartons, cans and pouches', a: 'dieline', g: 3,
      intro: 'Packaging that works on the shelf and in the hand, from cartons and cans to pouches and merch.',
      projects: [
        { t: '92° Coffee', d: 'Cartons, cans and pouches for a specialty coffee brand built around the perfect brew temperature.', a: 'dieline', g: 3 , img: '/assets/work/packaging/92-coffee.webp' },
        { t: 'Summit Chews', d: 'Retail boxes and stand-up pouches for a natural pet nutrition brand.', a: 'dieline', g: 1 },
        { t: 'Aniee Foods', d: 'Colour-blocked pouches with folk borders for an organic, farm-to-table food brand.', a: 'dieline', g: 4 , img: '/assets/work/packaging/anee-ragi.webp' },
        { t: 'Dogsee Chew', d: 'Four colour-coded stand-up pouches for a dog treat range, one flavour per colour.', a: 'dieline', g: 3, img: '/assets/work/packaging/dogsee.webp' },
        { t: 'Carmah', d: 'A lifestyle brand applied across T-shirts, mugs and shopping bags.', a: 'dieline', g: 2 , img: '/assets/work/packaging/carmah.webp' }
      ] },
    { k: 'print', t: 'Print and digital', s: 'Posters, standees, social and ads', a: 'poster', g: 1,
      intro: 'Campaigns that work on paper and on screen: standees, posters, stationery, social carousels and ads.',
      projects: [
        { t: 'TVS Electronics', d: 'Roll-up standees for CCTV security and infrared thermometer products.', a: 'poster', g: 2 , img: '/assets/work/print/tvs-cctv.webp' },
        { t: 'Smart Health', d: 'Launch creatives for a health smartwatch with ECG and sleep tracking.', a: 'poster', g: 3 },
        { t: 'Pando.ai', d: 'Print collateral for an AI-powered supply chain and logistics platform.', a: 'poster', g: 4 , img: '/assets/work/print/pando.webp' },
        { t: 'Hellios Energy stationery', d: 'Journal, bottle, pins, pen and ID kit for a renewable energy brand.', a: 'poster', g: 1 , img: '/assets/work/print/hellios-stationery.webp' },
        { t: 'Apex Global welcome kit', d: 'Letterhead, cards, notebook and onboarding kit for a consulting firm.', a: 'poster', g: 2 },
        { t: 'Lyca Mobile carousel', d: 'A five-panel 5G social carousel guiding people from awareness to app download.', a: 'social', g: 1 , img: '/assets/work/print/lyca-carousel.webp' },
        { t: 'GravityWrite ads', d: 'A multi-format Google Display ad campaign with consistent hierarchy across sizes.', a: 'social', g: 3 , img: '/assets/work/print/gravitywrite.webp' },
        { t: 'Poster series', d: 'Print and digital posters across brands, formats and visual styles.', a: 'poster', g: 3 , img: '/assets/work/print/poster-series.webp' }
      ] },
    { k: 'decks', t: 'Infographics and decks', s: 'Pitch and company decks', a: 'info', g: 4,
      intro: 'Decks and infographics that make complex information easy to read.',
      projects: [
        { t: 'Lyca Mobile deck', d: 'A partnership pitch deck for a global mobile network across 25+ countries.', a: 'info', g: 2 , img: '/assets/work/decks/lyca-deck.webp' },
        { t: 'Acumen', d: 'An editorial impact deck for a global non-profit venture fund.', a: 'info', g: 1 , img: '/assets/work/decks/acumen.webp' },
        { t: 'Advocat', d: 'A sales and capabilities deck for a legal-tech contracting platform.', a: 'info', g: 3 , img: '/assets/work/decks/advocat.webp' },
        { t: 'Paramantra marketing deck', d: 'A master slide template in monochrome and royal purple for the marketing team.', a: 'info', g: 4 },
        { t: 'Speed Auto Car Rental', d: 'A promotional deck for a premium car rental and mobility service.', a: 'info', g: 2 , img: '/assets/work/decks/speed-auto.webp' }
      ] }
  ],
  featured: [
    { t: 'Paramantra brand system', c: 'brand', d: 'A complete brand system for a global CRM company, from logo construction to tone of voice.', a: 'hex', case: '/case-studies/paramantra/' , img: '/assets/work/brand/paramantra-construction.webp' },
    { t: 'Land Lords', c: 'app', d: 'Mobile-first real estate discovery for property search, rentals and commercial leasing.', a: 'app', g: 2 , img: '/assets/work/app/land-lords.webp' },
    { t: 'HomeAbroad', c: 'web', d: 'Cross-border property and mortgage platform helping global buyers purchase in the USA.', a: 'web', g: 4 , img: '/assets/work/web/homeabroad.webp' },
    { t: '92° Coffee', c: 'packaging', d: 'Cartons, cans and pouches for a specialty coffee brand built around the perfect brew temperature.', a: 'dieline', g: 3 , img: '/assets/work/packaging/92-coffee.webp' },
    { t: 'Lyca Mobile', c: 'print', d: 'A five-panel 5G social carousel and a partnership pitch deck for a global mobile network.', a: 'social', g: 1 , img: '/assets/work/print/lyca-carousel.webp' },
    { t: 'PulseLeaf', c: 'software', d: 'A smartwatch interface and launch visuals for a wellness wearable.', a: 'signal', g: 4, img: '/assets/work/software/pulseleaf.webp' }
  ],
  tools: [
    { g: 'Design', items: ['Photoshop', 'Illustrator', 'InDesign', 'Figma', 'Canva'] },
    { g: 'Video and motion', items: ['Premiere Pro', 'After Effects'] },
    { g: 'AI', items: ['ChatGPT', 'Claude', 'Midjourney', 'Adobe Firefly', 'Runway', 'Kling'] },
    { g: 'Planning and collaboration', items: ['Notion', 'Miro'] }
  ]
};
