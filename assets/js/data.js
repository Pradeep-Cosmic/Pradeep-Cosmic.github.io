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
        { t: 'Podcast', d: 'A laughing-microphone mascot logo in four colourways, built to work as a channel icon and on merch.', a: 'mark', g: 1, img: '/img/brand/podcast-1.webp', gal: ['/img/brand/podcast-1.webp', '/img/brand/podcast-2.webp'] }
      ] },
    { k: 'app', t: 'App design', s: 'Mobile product UI and flows', a: 'app', g: 2, cover: '/img/app/land-lords-1.webp',
      intro: 'Mobile products designed around clear journeys, from onboarding to checkout.',
      projects: [
        { t: 'Land Lords', d: 'Mobile-first real estate discovery for property search, rentals and commercial leasing in Indian cities.', a: 'app', g: 2, img: '/img/app/land-lords-1.webp', gal: ['/img/app/land-lords-1.webp', '/img/app/land-lords-2.webp'] },
        { t: 'Let go', d: 'An end-to-end car buying, selling and documentation flow with payments and instant invoices.', a: 'app', g: 3, img: '/img/app/let-go-1.webp', gal: ['/img/app/let-go-1.webp'] },
        { t: 'Link', case: '/case-studies/link/', d: 'A messaging app that connects people across languages: an infinity-loop mark, then a dark-mode-first app with an AI assistant and live translation.', a: 'app', g: 1, img: '/img/app/link-1.webp', gal: ['/img/app/link-1.webp', '/img/app/link-2.webp', '/img/brand/link-2.webp', '/img/brand/link-1.webp'] },
        { t: 'Miro Transit', d: 'A route-inspired mark and bilingual wordmark for a Japan-based transit system.', a: 'app', g: 3, img: '/img/brand/miro-2.webp', gal: ['/img/brand/miro-2.webp', '/img/brand/miro-1.webp'] }
      ] },
    { k: 'web', t: 'Web design', s: 'Landing pages and UX audits', a: 'web', g: 4, cover: '/img/web/homeabroad-1.webp',
      intro: 'Landing pages and websites that build trust and drive sign-ups, plus UX audits of existing sites.',
      projects: [
        { t: 'HomeAbroad', d: 'A cross-border property and mortgage platform helping global buyers purchase in the USA.', a: 'web', g: 2, img: '/img/web/homeabroad-1.webp', gal: ['/img/web/homeabroad-1.webp', '/img/web/homeabroad-2.webp'] },
        { t: 'Jawahar Jewels', d: 'A luxury jewellery e-commerce landing page in navy, gold and warm beige.', a: 'web', g: 3, img: '/img/web/jawahar-jewels-1-cover.webp', gal: ['/img/web/jawahar-jewels-1.webp'] },
        { t: 'Mentor Match', d: 'A friendly, conversion-focused landing page for 1-on-1 online maths tutoring.', a: 'web', g: 4, img: '/img/web/mentor-match-1.webp', gal: ['/img/web/mentor-match-1.webp', '/img/web/mentor-match-2.webp', '/img/web/mentor-match-3.webp'] },
        { t: 'The Nest School', d: 'A UX audit and recommendations for a school enrolment landing page.', a: 'web', g: 1, img: '/img/web/nest-school-1-cover.webp', gal: ['/img/web/nest-school-1.webp'] },
        { t: 'OG Online Game', d: 'A landing page for a multiplayer gaming community, with a bold illustrated hero of a phone, headset and controller.', a: 'web', g: 1, img: '/img/web/og-1.webp', gal: ['/img/web/og-1.webp', '/img/web/og-2.webp'] },
        { t: 'RC GPS tracker dashboard', d: 'A live fleet-tracking dashboard built from the ground up: route map, speed and battery stats, and recent trips.', a: 'web', g: 2, img: '/img/web/rcgps-1.webp', gal: ['/img/web/rcgps-1.webp'] },
        { t: 'Nike store concept', d: 'A sneaker store concept for desktop and mobile, with a customise-your-shoe carousel over a burst of colour.', a: 'web', g: 4, img: '/img/web/nike-concept-1.webp', gal: ['/img/web/nike-concept-1.webp', '/img/web/nike-concept-2.webp', '/img/web/nike-concept-3.webp'] },
        { t: 'Athletic brand concept', d: 'A bold sports landing page concept built on strong typography and energy.', a: 'web', g: 3, img: '/img/web/athletic-1.webp', gal: ['/img/web/athletic-1.webp'] }
      ] },
    { k: 'software', t: 'Software design', s: 'Tools, dashboards and IoT', a: 'signal', g: 2,
      intro: 'Software and hardware I design and build myself, from circuit boards to dashboards.',
      projects: [
        { t: 'RC GPS mobile app', d: 'The companion app for a vehicle GPS tracker I built from the circuit board up: live map, speed, battery and geofence alerts.', a: 'signal', g: 2, img: '/img/software/rcgps-1.webp', gal: ['/img/software/rcgps-1.webp'] }
      ] },
    { k: 'game', t: 'Game design', s: 'Game UI, characters and worlds', a: 'game', g: 1, cover: '/img/game/pulse-1.webp',
      intro: 'Game interfaces, characters and worlds, including a game you can actually play.',
      projects: [
        { t: 'Pulse', case: '/play/pulse/', d: 'A beat-driven browser game with two modes: Rhythm (tap as rings hit the circle) and Orbit Hop (hop between orbits, dodging satellites). Synthesised music and sound, runs on anything.', a: 'game', g: 1, img: '/img/game/pulse-1.webp' }
      ] },
    { k: 'video', t: 'Video and motion', s: 'Edits, motion graphics, AI video', a: 'video', g: 3,
      intro: 'Edits, motion graphics and AI-assisted video.', cover: '/img/video/ews-f1-1.webp',
      projects: [
        { t: 'East-West Seed F1 watermelon', case: '/img/video/ews-f1.mp4', d: 'A fitness-themed ad for Red Velvet F1 watermelon seeds, cutting from a workout to the fruit itself.', a: 'video', g: 2, img: '/img/video/ews-f1-1.webp' }
      ] },
    { k: '3d', t: '3D design', s: 'Product renders and 3D scenes', a: 'cube', g: 4,
      intro: 'Product renders and 3D scenes.', projects: [] },
    { k: 'packaging', t: 'Packaging', s: 'Cartons, cans and pouches', a: 'dieline', g: 3, cover: '/img/packaging/92-coffee-4.webp',
      intro: 'Packaging that works on the shelf and in the hand, from cartons and cans to pouches and merch.',
      projects: [
        { t: '92° Coffee', case: '/case-studies/92-coffee/', d: 'Cartons, cans and pouches for a specialty coffee brand built around the perfect brew temperature.', a: 'dieline', g: 3, img: '/img/packaging/92-coffee-1.webp', gal: ['/img/packaging/92-coffee-1.webp', '/img/packaging/92-coffee-2.webp', '/img/packaging/92-coffee-3.webp', '/img/packaging/92-coffee-4.webp'] },
        { t: 'Cadbury gift box', d: 'A hang-tab gift carton for Cadbury, with chocolate and milk swirling across a royal purple wrap.', a: 'dieline', g: 1, img: '/img/packaging/cadbury-1.webp', gal: ['/img/packaging/cadbury-1.webp', '/img/packaging/cadbury-2.webp'] },
        { t: 'Aniee Foods', d: 'Colour-blocked pouches with folk borders for an organic, farm-to-table food brand.', a: 'dieline', g: 4, img: '/img/packaging/anee-1.webp', gal: ['/img/packaging/anee-1.webp', '/img/packaging/anee-2.webp', '/img/packaging/anee-3.webp'] },
        { t: 'Dogsee Chew', d: 'Four colour-coded stand-up pouches for a dog treat range, one flavour per colour.', a: 'dieline', g: 3, img: '/img/packaging/dogsee-1.webp', gal: ['/img/packaging/dogsee-1.webp'] },
        { t: 'Carmah', d: 'A lifestyle brand applied across T-shirts, mugs and shopping bags.', a: 'dieline', g: 2, img: '/img/packaging/carmah-1.webp', gal: ['/img/packaging/carmah-1.webp', '/img/packaging/carmah-2.webp', '/img/packaging/carmah-3.webp'] }
      ] },
    { k: 'print', t: 'Print and digital', s: 'Posters, banners, brochures, social', a: 'poster', g: 1, cover: '/img/print/lyca-carousel-1.webp',
      intro: 'Campaigns that work on paper and on screen: posters, outdoor banners, brochures, standees and social media.',
      projects: [
        { grp: 'Social media', t: 'Pepper AI Native carousel', d: 'A seven-slide LinkedIn carousel and newsletter banner on how B2B brands get recommended by AI, in a collage style.', a: 'social', g: 3, img: '/img/print/pepper-1.webp', gal: ['/img/print/pepper-1.webp', '/img/print/pepper-2.webp', '/img/print/pepper-3.webp', '/img/print/pepper-4.webp'] },
        { grp: 'Brochures', t: 'Pando.ai', d: 'A brochure and event backdrops for an AI-powered logistics platform, in deep green and gold.', a: 'poster', g: 4, img: '/img/print/pando-brochure-1.webp', gal: ['/img/print/pando-brochure-1.webp', '/img/print/pando-1.webp'] },
        { grp: 'Posters', t: 'Jeep poster series', d: 'Lifestyle, launch and heritage posters for Jeep, from a campfire road trip and the new Wrangler to the story of the Willys MB.', a: 'poster', g: 2, img: '/img/print/jeep-1.webp', gal: ['/img/print/jeep-1.webp', '/img/print/jeep-3.webp', '/img/print/jeep-2.webp'] },
        { grp: 'Social media', t: 'Lyca Mobile carousel', d: 'A five-panel 5G social carousel guiding people from awareness to app download.', a: 'social', g: 1, img: '/img/print/lyca-carousel-1.webp', gal: ['/img/print/lyca-carousel-1.webp', '/img/print/lyca-carousel-2.webp', '/img/print/lyca-carousel-3.webp'] },
        { grp: 'Banners', t: 'MyNewCar outdoor', d: 'Storefront and roadside banners for a car leasing service, plus a Suzuki Swift billboard.', a: 'poster', g: 1, img: '/img/print/mynewcar-3.webp', gal: ['/img/print/mynewcar-3.webp', '/img/print/mynewcar-1.webp', '/img/print/mynewcar-2.webp'] },
        { grp: 'Banners', t: 'East-West Seed bus shelter', d: 'A bus shelter campaign for Red Velvet F1 watermelon seeds: "Better seeds for better yield".', a: 'poster', g: 2, img: '/img/print/ews-1.webp', gal: ['/img/print/ews-1.webp'] },
        { grp: 'Posters', t: 'Omnify yoga poster', d: 'A billboard for yoga studio software, with the pose drawn through the letters of YOGA.', a: 'poster', g: 3, img: '/img/print/omnify-1.webp', gal: ['/img/print/omnify-1.webp', '/img/print/omnify-2.webp'] },
        { grp: 'Posters', t: 'Overnight Ventures', d: 'A restaurant billboard and story poster that tours world food in diamond frames.', a: 'poster', g: 4, img: '/img/print/poster-series-1.webp', gal: ['/img/print/poster-series-1.webp', '/img/print/overnight-2.webp'] },
        { grp: 'Social media', t: 'Social posts', d: 'Single-post social designs for a coworking space, a real estate launch and a wellness clinic.', a: 'social', g: 2, img: '/img/print/social-quest-1.webp', gal: ['/img/print/social-quest-1.webp', '/img/print/social-durga-1.webp', '/img/print/social-ayushyaa-1.webp'] },
        { grp: 'Posters', t: 'TVS Electronics', d: 'Print ads for CCTV security cameras and an infrared thermometer.', a: 'poster', g: 2, img: '/img/print/tvs-standees.webp', gal: ['/img/print/tvs-standees.webp', '/img/print/tvs-1.webp', '/img/print/tvs-2.webp'] },
        { grp: 'Social media', t: "Cavin's festive social", d: "A Christmas social post lining up Cavin's milkshake range with a playful mascot.", a: 'social', g: 3, img: '/img/print/cavins-2.webp', gal: ['/img/print/cavins-2.webp', '/img/print/cavins-1.webp'] },
        { grp: 'Social media', t: 'GravityWrite ads', d: 'A multi-format Google Display ad campaign with consistent hierarchy across sizes.', a: 'social', g: 3, img: '/img/print/gravitywrite-1.webp', gal: ['/img/print/gravitywrite-1.webp'] },
        { grp: 'Posters', t: 'Road safety poster', d: 'An illustrated poster that makes wearing a helmet feel friendly, not preachy.', a: 'poster', g: 2, img: '/img/print/helmet-2.webp', gal: ['/img/print/helmet-2.webp', '/img/print/helmet-1.webp'] },
        { grp: 'Brochures', t: 'Aniee menu card', d: 'A printed menu for a homemade sweets brand, with illustrated laddus and clear price columns.', a: 'poster', g: 4, img: '/img/print/anee-menu-2.webp', gal: ['/img/print/anee-menu-2.webp', '/img/print/anee-menu-1.webp'] },
        { grp: 'Social media', t: 'PulseLeaf launch', d: 'Launch visuals and a smartwatch interface for a wellness wearable, built around heart rate, steps and weather at a glance.', a: 'social', g: 4, img: '/img/software/pulseleaf-1.webp', gal: ['/img/software/pulseleaf-1.webp', '/img/software/pulseleaf-2.webp'] }
      ] },
    { k: 'decks', t: 'Infographics and decks', s: 'Pitch and company decks', a: 'info', g: 4, cover: '/img/decks/lyca-deck-1.webp',
      intro: 'Decks and infographics that make complex information easy to read.',
      projects: [
        { t: 'Lyca Mobile deck', d: 'A partnership pitch deck for a global mobile network across 25+ countries.', a: 'info', g: 2, img: '/img/decks/lyca-deck-1.webp', gal: ['/img/decks/lyca-deck-1.webp', '/img/decks/lyca-deck-2.webp', '/img/decks/lyca-deck-3.webp'] },
        { t: 'Acumen', d: 'An editorial impact deck for a global non-profit venture fund.', a: 'info', g: 1, img: '/img/decks/acumen-1.webp', gal: ['/img/decks/acumen-1.webp', '/img/decks/acumen-2.webp'] },
        { t: 'Advocat', d: 'A sales and capabilities deck for a legal-tech contracting platform.', a: 'info', g: 3, img: '/img/decks/advocat-1.webp', gal: ['/img/decks/advocat-1.webp'] },
        { t: 'Paramantra brand guidelines deck', d: 'The brand guideline slides, from the cover and journey to fonts, letterhead and welcome kits.', a: 'info', g: 4, img: '/img/decks/paramantra-deck-1.webp', gal: ['/img/decks/paramantra-deck-1.webp'] },
        { t: 'KPMG learning infographic', d: 'A five-topic learning infographic in two colourways, with a custom line-icon set.', a: 'info', g: 1, img: '/img/decks/kpmg-2.webp', gal: ['/img/decks/kpmg-2.webp', '/img/decks/kpmg-blue.webp', '/img/decks/kpmg-yellow.webp', '/img/decks/kpmg-1.webp'] },
        { t: 'Speed Auto Car Rental', d: 'A promotional deck for a premium car rental and mobility service.', a: 'info', g: 2, img: '/img/decks/speed-auto-1.webp', gal: ['/img/decks/speed-auto-1.webp'] }
      ] }
  ],
  featured: [
    { t: 'Pulse', c: 'game', d: 'A beat-driven game with two modes, Rhythm and Orbit Hop. Playable right now, sound on.', a: 'game', case: '/play/pulse/', img: '/img/game/pulse-1.webp' },
    { t: 'Paramantra brand system', c: 'brand', d: 'A complete brand system for a global CRM company, from logo construction to tone of voice.', a: 'hex', case: '/case-studies/paramantra/', img: '/img/case/paramantra/hero-m.webp' },
    { t: 'Land Lords', c: 'app', d: 'Mobile-first real estate discovery for property search, rentals and commercial leasing.', a: 'app', g: 2, img: '/img/app/land-lords-1.webp' },
    { t: 'HomeAbroad', c: 'web', d: 'Cross-border property and mortgage platform helping global buyers purchase in the USA.', a: 'web', g: 4, img: '/img/web/homeabroad-1.webp' },
    { t: '92° Coffee', case: '/case-studies/92-coffee/', c: 'packaging', d: 'Cartons, cans and pouches for a specialty coffee brand built around the perfect brew temperature.', a: 'dieline', g: 3, img: '/img/packaging/92-coffee-1.webp' },
    { t: 'Lyca Mobile', c: 'print', d: 'A five-panel 5G social carousel and a partnership pitch deck for a global mobile network.', a: 'social', g: 1, img: '/img/print/lyca-carousel-1.webp' },
    { t: 'PulseLeaf', c: 'print', d: 'Launch visuals and a smartwatch interface for a wellness wearable.', a: 'poster', g: 4, img: '/img/software/pulseleaf-1.webp' }
  ],
  tools: [
    { g: 'Design', items: ['Photoshop', 'Illustrator', 'InDesign', 'Figma', 'Canva'] },
    { g: 'Video and motion', items: ['Premiere Pro', 'After Effects'] },
    { g: 'AI', items: ['ChatGPT', 'Claude', 'Midjourney', 'Adobe Firefly', 'Runway', 'Kling'] },
    { g: 'Planning and collaboration', items: ['Notion', 'Miro'] }
  ]
};
