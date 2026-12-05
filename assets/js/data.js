/* Portfolio content. Edit this file to add, remove or reword projects.
   Each category gets its own page at /work/<key>/.
   art: which placeholder drawing to show (see art.js). g: gradient 1-4.
   case: link to a full case study page, if one exists. */
window.PK_DATA = {
  email: 'pradeepadam055@gmail.com',
  linkedin: 'https://www.linkedin.com/in/pradeep-krishnamoorthy-5a0544168/',
  categories: [
    { k: 'brand', t: 'Brand identity', s: 'Logos, guidelines, brand systems', a: 'mark', g: 1, cover: '/img/case/paramantra/hero-m.webp',
      intro: 'Marks and full brand systems for B2B and B2C clients, from monograms to complete guidelines.',
      projects: [
        { t: 'Paramantra brand system', d: 'A complete brand system for a global CRM company, from logo construction to tone of voice.', a: 'hex', case: '/case-studies/paramantra/', img: '/img/case/paramantra/hero-m.webp' },
        { t: 'Hellios Energy', d: 'A sun-and-compass mark for a renewable energy brand, blue flowing into a teal wave.', a: 'mark', g: 2, img: '/img/brand/hellios-1.webp', gal: ['/img/brand/hellios-1.webp', '/img/print/hellios-stationery-1.webp'] },
        { t: 'Link', d: 'An infinity loop that flows into a speech bubble, for a messaging app that connects people across languages.', a: 'mark', g: 1, img: '/img/brand/link-1.webp', gal: ['/img/brand/link-1.webp', '/img/brand/link-2.webp', '/img/brand/link-3.webp'] },
        { t: 'Miro Transit', d: 'A route-inspired mark and bilingual wordmark for a Japan-based transit system.', a: 'mark', g: 3, img: '/img/brand/miro-2.webp', gal: ['/img/brand/miro-2.webp', '/img/brand/miro-1.webp'] },
      ] },
    { k: 'app', t: 'App design', s: 'Mobile product UI and flows', a: 'app', g: 2, cover: '/img/brand/link-2.webp',
      intro: 'Mobile products designed around clear journeys, from onboarding to checkout.',
      projects: [
        { t: 'Land Lords', d: 'Mobile-first real estate discovery for property search, rentals and commercial leasing in Indian cities.', a: 'app', g: 2, img: '/img/app/land-lords-1.webp', gal: ['/img/app/land-lords-1.webp', '/img/app/land-lords-2.webp'] },
        { t: 'Let go', d: 'An end-to-end car buying, selling and documentation flow with payments and instant invoices.', a: 'app', g: 3, img: '/img/app/let-go-1.webp', gal: ['/img/app/let-go-1.webp'] },
        { t: 'Link', d: 'A dark-mode-first messaging app with an AI assistant and cross-language translation.', a: 'app', g: 1, img: '/img/brand/link-2.webp', gal: ['/img/brand/link-2.webp', '/img/app/link-1.webp', '/img/app/link-2.webp'] }
      ] },
    { k: 'web', t: 'Web design', s: 'Landing pages and UX audits', a: 'web', g: 4, cover: '/img/web/homeabroad-1.webp',
      intro: 'Landing pages and websites that build trust and drive sign-ups, plus UX audits of existing sites.',
      projects: [
        { t: 'HomeAbroad', d: 'A cross-border property and mortgage platform helping global buyers purchase in the USA.', a: 'web', g: 2, img: '/img/web/homeabroad-1.webp', gal: ['/img/web/homeabroad-1.webp', '/img/web/homeabroad-2.webp'] },
        { t: 'Jawahar Jewels', d: 'A luxury jewellery e-commerce landing page in navy, gold and warm beige.', a: 'web', g: 3, img: '/img/web/jawahar-jewels-1-cover.webp', gal: ['/img/web/jawahar-jewels-1.webp'] },
        { t: 'Mentor Match', d: 'A friendly, conversion-focused landing page for 1-on-1 online maths tutoring.', a: 'web', g: 4, img: '/img/web/mentor-match-1.webp', gal: ['/img/web/mentor-match-1.webp', '/img/web/mentor-match-2.webp', '/img/web/mentor-match-3.webp'] },
        { t: 'The Nest School', d: 'A UX audit and recommendations for a school enrolment landing page.', a: 'web', g: 1, img: '/img/web/nest-school-1-cover.webp', gal: ['/img/web/nest-school-1.webp'] },
        { t: 'Athletic brand concept', d: 'A bold sports landing page concept built on strong typography and energy.', a: 'web', g: 3, img: '/img/web/athletic-1.webp', gal: ['/img/web/athletic-1.webp'] }
      ] },
    { k: 'software', t: 'Software design', s: 'Tools, dashboards and IoT', a: 'signal', g: 2, cover: '/img/software/pulseleaf-1.webp',
      intro: 'Software and hardware I design and build myself, from circuit boards to dashboards.',
      projects: [
        { t: 'PulseLeaf', d: 'A smartwatch interface and launch visuals for a wellness wearable, built around heart rate, steps and weather at a glance.', a: 'signal', g: 4, img: '/img/software/pulseleaf-1.webp', gal: ['/img/software/pulseleaf-1.webp', '/img/software/pulseleaf-2.webp'] },
      ] },
    { k: 'game', t: 'Game design', s: 'Game UI, characters and worlds', a: 'game', g: 1,
      intro: 'Game interfaces, characters and worlds.', projects: [] },
    { k: 'video', t: 'Video and motion', s: 'Edits, motion graphics, AI video', a: 'video', g: 3,
      intro: 'Edits, motion graphics and AI-assisted video.', projects: [] },
    { k: '3d', t: '3D design', s: 'Product renders and 3D scenes', a: 'cube', g: 4,
      intro: 'Product renders and 3D scenes.', projects: [] },
    { k: 'packaging', t: 'Packaging', s: 'Cartons, cans and pouches', a: 'dieline', g: 3, cover: '/img/packaging/92-coffee-4.webp',
      intro: 'Packaging that works on the shelf and in the hand, from cartons and cans to pouches and merch.',
      projects: [
        { t: '92° Coffee', d: 'Cartons, cans and pouches for a specialty coffee brand built around the perfect brew temperature.', a: 'dieline', g: 3, img: '/img/packaging/92-coffee-1.webp', gal: ['/img/packaging/92-coffee-1.webp', '/img/packaging/92-coffee-2.webp', '/img/packaging/92-coffee-3.webp', '/img/packaging/92-coffee-4.webp'] },
        { t: 'Cadbury gift box', d: 'A hang-tab gift carton for Cadbury, with chocolate and milk swirling across a royal purple wrap.', a: 'dieline', g: 1, img: '/img/packaging/cadbury-1.webp', gal: ['/img/packaging/cadbury-1.webp'] },
        { t: 'Aniee Foods', d: 'Colour-blocked pouches with folk borders for an organic, farm-to-table food brand.', a: 'dieline', g: 4, img: '/img/packaging/anee-1.webp', gal: ['/img/packaging/anee-1.webp', '/img/packaging/anee-2.webp', '/img/packaging/anee-3.webp'] },
        { t: 'Dogsee Chew', d: 'Four colour-coded stand-up pouches for a dog treat range, one flavour per colour.', a: 'dieline', g: 3, img: '/img/packaging/dogsee-1.webp', gal: ['/img/packaging/dogsee-1.webp'] },
        { t: 'Carmah', d: 'A lifestyle brand applied across T-shirts, mugs and shopping bags.', a: 'dieline', g: 2, img: '/img/packaging/carmah-1.webp', gal: ['/img/packaging/carmah-1.webp', '/img/packaging/carmah-2.webp', '/img/packaging/carmah-3.webp'] }
      ] },
    { k: 'print', t: 'Print and digital', s: 'Posters, standees, social and ads', a: 'poster', g: 1, cover: '/img/print/lyca-carousel-1.webp',
      intro: 'Campaigns that work on paper and on screen: standees, posters, stationery, social carousels and ads.',
      projects: [
        { t: 'TVS Electronics', d: 'Roll-up standees for CCTV security and infrared thermometer products.', a: 'poster', g: 2, img: '/img/print/tvs-1.webp', gal: ['/img/print/tvs-1.webp', '/img/print/tvs-2.webp'] },
        { t: "Cavin's festive social", d: "A Christmas social post lining up Cavin's milkshake range with a playful mascot.", a: 'social', g: 3, img: '/img/print/cavins-1.webp', gal: ['/img/print/cavins-1.webp'] },
        { t: 'Pando.ai', d: 'Print collateral for an AI-powered supply chain and logistics platform.', a: 'poster', g: 4, img: '/img/print/pando-1.webp', gal: ['/img/print/pando-1.webp'] },
        { t: 'Hellios Energy stationery', d: 'Journal, bottle, pins, pen and ID kit for a renewable energy brand.', a: 'poster', g: 1, img: '/img/print/hellios-stationery-1.webp', gal: ['/img/print/hellios-stationery-1.webp'] },
        { t: 'Lyca Mobile carousel', d: 'A five-panel 5G social carousel guiding people from awareness to app download.', a: 'social', g: 1, img: '/img/print/lyca-carousel-1.webp', gal: ['/img/print/lyca-carousel-1.webp', '/img/print/lyca-carousel-2.webp', '/img/print/lyca-carousel-3.webp'] },
        { t: 'GravityWrite ads', d: 'A multi-format Google Display ad campaign with consistent hierarchy across sizes.', a: 'social', g: 3, img: '/img/print/gravitywrite-1.webp', gal: ['/img/print/gravitywrite-1.webp'] },
        { t: 'Road safety poster', d: 'An illustrated poster that makes wearing a helmet feel friendly, not preachy.', a: 'poster', g: 2, img: '/img/print/helmet-1.webp', gal: ['/img/print/helmet-1.webp'], pos: 'top' },
        { t: 'Aniee menu card', d: 'A printed menu for a homemade sweets brand, with illustrated laddus and clear price columns.', a: 'poster', g: 4, img: '/img/print/anee-menu-1.webp', gal: ['/img/print/anee-menu-1.webp'], pos: 'top' },
        { t: 'Poster series', d: 'Print and digital posters across brands, formats and visual styles.', a: 'poster', g: 3, img: '/img/print/poster-series-1.webp', gal: ['/img/print/poster-series-1.webp'] }
      ] },
    { k: 'decks', t: 'Infographics and decks', s: 'Pitch and company decks', a: 'info', g: 4, cover: '/img/decks/lyca-deck-1.webp',
      intro: 'Decks and infographics that make complex information easy to read.',
      projects: [
        { t: 'Lyca Mobile deck', d: 'A partnership pitch deck for a global mobile network across 25+ countries.', a: 'info', g: 2, img: '/img/decks/lyca-deck-1.webp', gal: ['/img/decks/lyca-deck-1.webp', '/img/decks/lyca-deck-2.webp', '/img/decks/lyca-deck-3.webp'] },
        { t: 'Acumen', d: 'An editorial impact deck for a global non-profit venture fund.', a: 'info', g: 1, img: '/img/decks/acumen-1.webp', gal: ['/img/decks/acumen-1.webp', '/img/decks/acumen-2.webp'] },
        { t: 'Advocat', d: 'A sales and capabilities deck for a legal-tech contracting platform.', a: 'info', g: 3, img: '/img/decks/advocat-1.webp', gal: ['/img/decks/advocat-1.webp'] },
        { t: 'Paramantra brand guidelines deck', d: 'The brand guideline slides, from the cover and journey to fonts, letterhead and welcome kits.', a: 'info', g: 4, img: '/img/decks/paramantra-deck-1.webp', gal: ['/img/decks/paramantra-deck-1.webp'] },
        { t: 'KPMG learning infographic', d: 'A five-topic learning infographic in two colourways, with a custom line-icon set.', a: 'info', g: 1, img: '/img/decks/kpmg-1.webp', gal: ['/img/decks/kpmg-1.webp'] },
        { t: 'Speed Auto Car Rental', d: 'A promotional deck for a premium car rental and mobility service.', a: 'info', g: 2, img: '/img/decks/speed-auto-1.webp', gal: ['/img/decks/speed-auto-1.webp'] }
      ] }
  ],
  featured: [
    { t: 'Paramantra brand system', c: 'brand', d: 'A complete brand system for a global CRM company, from logo construction to tone of voice.', a: 'hex', case: '/case-studies/paramantra/', img: '/img/case/paramantra/hero-m.webp' },
    { t: 'Land Lords', c: 'app', d: 'Mobile-first real estate discovery for property search, rentals and commercial leasing.', a: 'app', g: 2, img: '/img/app/land-lords-1.webp' },
    { t: 'HomeAbroad', c: 'web', d: 'Cross-border property and mortgage platform helping global buyers purchase in the USA.', a: 'web', g: 4, img: '/img/web/homeabroad-1.webp' },
    { t: '92° Coffee', c: 'packaging', d: 'Cartons, cans and pouches for a specialty coffee brand built around the perfect brew temperature.', a: 'dieline', g: 3, img: '/img/packaging/92-coffee-1.webp' },
    { t: 'Lyca Mobile', c: 'print', d: 'A five-panel 5G social carousel and a partnership pitch deck for a global mobile network.', a: 'social', g: 1, img: '/img/print/lyca-carousel-1.webp' },
    { t: 'PulseLeaf', c: 'software', d: 'A smartwatch interface and launch visuals for a wellness wearable.', a: 'signal', g: 4, img: '/img/software/pulseleaf-1.webp' }
  ],
  tools: [
    { g: 'Design', items: ['Photoshop', 'Illustrator', 'InDesign', 'Figma', 'Canva'] },
    { g: 'Video and motion', items: ['Premiere Pro', 'After Effects'] },
    { g: 'AI', items: ['ChatGPT', 'Claude', 'Midjourney', 'Adobe Firefly', 'Runway', 'Kling'] },
    { g: 'Planning and collaboration', items: ['Notion', 'Miro'] }
  ]
};
