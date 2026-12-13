/* Portfolio content. Edit this file to add, remove or reword projects.
   Each category gets its own page at /work/<key>/.
   art: which placeholder drawing to show (see art.js). g: gradient 1-4.
   case: link to a full case study page, if one exists. */
window.PK_DATA = {
  email: 'pradeepadam055@gmail.com',
  linkedin: 'https://www.linkedin.com/in/pradeep-krishnamoorthy-5a0544168/',
  categories: [
    { k: 'brand', t: 'Brand identity', s: 'Logos, guidelines, brand systems', a: 'mark', g: 1, cover: '/img/case/paramantra/hero-m.webp',
      intro: 'Marks and full brand systems for B2B and B2C clients, from monograms to complete guidelines, plus ten concept brands, each with its own case study site.',
      projects: [
        { grp: 'Client work', t: 'Paramantra brand system', d: 'A complete brand system for a global CRM company, from logo construction to tone of voice.', a: 'hex', case: '/case-studies/paramantra/', img: '/img/case/paramantra/hero-m.webp' },
        { grp: 'Client work', t: 'Hellios Energy', d: 'A sun-and-compass mark for a renewable energy brand, blue flowing into a teal wave.', a: 'mark', g: 2, img: '/img/brand/hellios-1.webp', gal: ['/img/brand/hellios-1.webp', '/img/print/hellios-stationery-1.webp'] },
        { grp: 'Client work', t: 'Podcast', d: 'A laughing-microphone mascot logo in four colourways, built to work as a channel icon and on merch.', a: 'mark', g: 1, img: '/img/brand/podcast-1.webp', gal: ['/img/brand/podcast-1.webp', '/img/brand/podcast-2.webp'] },
        { grp: 'Concept brands', t: 'Tamarind & Tide', case: '/case-studies/tamarind-tide/', d: 'A Konkan coast street-food kitchen: a sun-over-waves mark, turmeric and tamarind colours, and a takeaway box that spins in 3D.', a: 'mark', g: 3, img: '/img/brand/concepts/tamarind-tide-site.webp', gal: ['/img/brand/concepts/tamarind-tide-site.webp', '/img/brand/concepts/tamarind-tide-web.webp', '/img/brand/concepts/tamarind-tide-card.webp', '/img/brand/concepts/tamarind-tide-posts.webp', '/img/brand/concepts/tamarind-tide-app.webp', '/img/brand/concepts/tamarind-tide-print.webp', '/img/brand/concepts/tamarind-tide-mark.webp', '/img/brand/concepts/tamarind-tide-system.webp'] },
        { grp: 'Concept brands', t: 'Kosh', case: '/case-studies/kosh/', d: 'A savings app for first-jobbers: a coin-slot mark with a sprout, calm green with coral nudges, and coins dropping into the vault.', a: 'mark', g: 1, img: '/img/brand/concepts/kosh-site.webp', gal: ['/img/brand/concepts/kosh-site.webp', '/img/brand/concepts/kosh-web.webp', '/img/brand/concepts/kosh-card.webp', '/img/brand/concepts/kosh-posts.webp', '/img/brand/concepts/kosh-app.webp', '/img/brand/concepts/kosh-print.webp', '/img/brand/concepts/kosh-mark.webp', '/img/brand/concepts/kosh-system.webp'] },
        { grp: 'Concept brands', t: 'Nadi', case: '/case-studies/nadi/', d: 'Preventive-health clinics: a pulse line inside a calm circle, blush and deep blue, and red kept only for real signals.', a: 'mark', g: 2, img: '/img/brand/concepts/nadi-site.webp', gal: ['/img/brand/concepts/nadi-site.webp', '/img/brand/concepts/nadi-web.webp', '/img/brand/concepts/nadi-card.webp', '/img/brand/concepts/nadi-posts.webp', '/img/brand/concepts/nadi-app.webp', '/img/brand/concepts/nadi-print.webp', '/img/brand/concepts/nadi-mark.webp', '/img/brand/concepts/nadi-system.webp'] },
        { grp: 'Concept brands', t: 'Chalkbird', case: '/case-studies/chalkbird/', d: 'A learning app for ages 6 to 11: Pip the bird built from shapes kids can draw, on a chalkboard that draws itself.', a: 'mark', g: 4, img: '/img/brand/concepts/chalkbird-site.webp', gal: ['/img/brand/concepts/chalkbird-site.webp', '/img/brand/concepts/chalkbird-web.webp', '/img/brand/concepts/chalkbird-card.webp', '/img/brand/concepts/chalkbird-posts.webp', '/img/brand/concepts/chalkbird-app.webp', '/img/brand/concepts/chalkbird-print.webp', '/img/brand/concepts/chalkbird-mark.webp', '/img/brand/concepts/chalkbird-system.webp'] },
        { grp: 'Concept brands', t: 'Taana', case: '/case-studies/taana/', d: 'A handloom fashion label: a woven warp-and-weft mark, natural-dye colours and an editorial site where the loom weaves live.', a: 'mark', g: 2, img: '/img/brand/concepts/taana-site.webp', gal: ['/img/brand/concepts/taana-site.webp', '/img/brand/concepts/taana-web.webp', '/img/brand/concepts/taana-card.webp', '/img/brand/concepts/taana-posts.webp', '/img/brand/concepts/taana-app.webp', '/img/brand/concepts/taana-print.webp', '/img/brand/concepts/taana-mark.webp', '/img/brand/concepts/taana-system.webp'] },
        { grp: 'Concept brands', t: 'Ghumo', case: '/case-studies/ghumo/', d: 'Small-group travel: a map pin with a rising sun, sunset orange, polaroids and a route the pin travels along.', a: 'mark', g: 3, img: '/img/brand/concepts/ghumo-site.webp', gal: ['/img/brand/concepts/ghumo-site.webp', '/img/brand/concepts/ghumo-web.webp', '/img/brand/concepts/ghumo-card.webp', '/img/brand/concepts/ghumo-posts.webp', '/img/brand/concepts/ghumo-app.webp', '/img/brand/concepts/ghumo-print.webp', '/img/brand/concepts/ghumo-mark.webp', '/img/brand/concepts/ghumo-system.webp'] },
        { grp: 'Concept brands', t: 'Bitbrawl', case: '/case-studies/bitbrawl/', d: 'An indie couch-brawler studio: a pixel bolt with a glitch shadow, arcade CRT site and pixel fighters.', a: 'mark', g: 1, img: '/img/brand/concepts/bitbrawl-site.webp', gal: ['/img/brand/concepts/bitbrawl-site.webp', '/img/brand/concepts/bitbrawl-web.webp', '/img/brand/concepts/bitbrawl-card.webp', '/img/brand/concepts/bitbrawl-posts.webp', '/img/brand/concepts/bitbrawl-app.webp', '/img/brand/concepts/bitbrawl-print.webp', '/img/brand/concepts/bitbrawl-mark.webp', '/img/brand/concepts/bitbrawl-system.webp'] },
        { grp: 'Concept brands', t: 'Mulch & Co', case: '/case-studies/mulch/', d: 'Home-compostable packaging: a one-colour leaf mark on bare kraft, an open box with a sprout and a rotating facts stamp.', a: 'mark', g: 4, img: '/img/brand/concepts/mulch-site.webp', gal: ['/img/brand/concepts/mulch-site.webp', '/img/brand/concepts/mulch-web.webp', '/img/brand/concepts/mulch-card.webp', '/img/brand/concepts/mulch-posts.webp', '/img/brand/concepts/mulch-app.webp', '/img/brand/concepts/mulch-print.webp', '/img/brand/concepts/mulch-mark.webp', '/img/brand/concepts/mulch-system.webp'] },
        { grp: 'Concept brands', t: 'Aangan', case: '/case-studies/aangan/', d: 'Courtyard homes: an arch with the sun inside, brass and limestone, and a parallax courtyard where the sun crosses the arch.', a: 'mark', g: 3, img: '/img/brand/concepts/aangan-site.webp', gal: ['/img/brand/concepts/aangan-site.webp', '/img/brand/concepts/aangan-web.webp', '/img/brand/concepts/aangan-card.webp', '/img/brand/concepts/aangan-posts.webp', '/img/brand/concepts/aangan-app.webp', '/img/brand/concepts/aangan-print.webp', '/img/brand/concepts/aangan-mark.webp', '/img/brand/concepts/aangan-system.webp'] },
        { grp: 'Concept brands', t: 'Plotline', case: '/case-studies/plotline/', d: 'Planning software: three milestones on a rising line with the next one lit, mint and signal blue, and a live timeline.', a: 'mark', g: 1, img: '/img/brand/concepts/plotline-site.webp', gal: ['/img/brand/concepts/plotline-site.webp', '/img/brand/concepts/plotline-web.webp', '/img/brand/concepts/plotline-card.webp', '/img/brand/concepts/plotline-posts.webp', '/img/brand/concepts/plotline-app.webp', '/img/brand/concepts/plotline-print.webp', '/img/brand/concepts/plotline-mark.webp', '/img/brand/concepts/plotline-system.webp'] }
      ] },
    { k: 'app', t: 'App design', s: 'Mobile product UI and flows', a: 'app', g: 2, cover: '/img/app/land-lords-1.webp',
      intro: 'Mobile products designed around clear journeys, from onboarding to checkout.',
      projects: [
        { t: 'Land Lords', d: 'Mobile-first real estate discovery for property search, rentals and commercial leasing in Indian cities.', a: 'app', g: 2, img: '/img/app/land-lords-1.webp', gal: ['/img/app/land-lords-1.webp', '/img/app/land-lords-2.webp'] },
        { t: 'Let go', d: 'An end-to-end car buying, selling and documentation flow with payments and instant invoices.', a: 'app', g: 3, img: '/img/app/let-go-1.webp', gal: ['/img/app/let-go-1.webp'] },
        { t: 'Link', case: '/case-studies/link/', d: 'A messaging app that connects people across languages, with an infinity-loop mark, an AI assistant and live translation.', a: 'app', g: 1, img: '/img/app/link-1.webp', gal: ['/img/app/link-1.webp', '/img/app/link-2.webp', '/img/brand/link-2.webp', '/img/brand/link-1.webp'] },
        { t: 'Miro Transit', wip: 1, d: 'A route-inspired mark and bilingual wordmark for a Japan-based transit system.', a: 'app', g: 3, img: '/img/brand/miro-2.webp', gal: ['/img/brand/miro-2.webp', '/img/brand/miro-1.webp'] }
      ] },
    { k: 'web', t: 'Web design', s: 'Landing pages and UX audits', a: 'web', g: 4, cover: '/img/web/homeabroad-1.webp',
      intro: 'Landing pages and websites that build trust and drive sign-ups, plus UX audits of existing sites.',
      projects: [
        { t: 'HomeAbroad', d: 'A cross-border property and mortgage platform helping global buyers purchase in the USA.', a: 'web', g: 2, img: '/img/web/homeabroad-1.webp', gal: ['/img/web/homeabroad-1.webp', '/img/web/homeabroad-2.webp'] },
        { t: 'Jawahar Jewels', d: 'A luxury jewellery e-commerce landing page in navy, gold and warm beige.', a: 'web', g: 3, img: '/img/web/jawahar-jewels-1-cover.webp', gal: ['/img/web/jawahar-jewels-1.webp'] },
        { t: 'Mentor Match', d: 'A friendly, conversion-focused landing page for 1-on-1 online maths tutoring.', a: 'web', g: 4, img: '/img/web/mentor-match-1.webp', gal: ['/img/web/mentor-match-1.webp', '/img/web/mentor-match-2.webp', '/img/web/mentor-match-3.webp'] },
        { t: 'The Nest School', d: 'A UX audit and recommendations for a school enrolment landing page.', a: 'web', g: 1, img: '/img/web/nest-school-1-cover.webp', gal: ['/img/web/nest-school-1.webp'] },
        { t: 'OG Online Game', case: '/case-studies/og-online-game/', d: 'A landing page for a multiplayer gaming community, with a bold illustrated hero of a phone, headset and controller.', a: 'web', g: 1, img: '/img/web/og-1.webp', gal: ['/img/web/og-1.webp', '/img/web/og-2.webp'] },
        { t: 'RC GPS fleet tracker', case: '/case-studies/rc-gps/', d: 'The web app for my own GPS tracking product, designed and built in React: live tracking on the map, plus trips, alerts and geofences. Try the live map in the case study.', a: 'web', g: 2, img: '/img/web/rcgps-web-live-cover.webp', gal: ['/img/web/rcgps-web-live-cover.webp', '/img/web/rcgps-web-live-2.webp', '/img/web/rcgps-web-cover.webp', '/img/web/rcgps-web-1.webp', '/img/web/rcgps-web-2.webp', '/img/web/rcgps-web-3.webp', '/img/web/rcgps-web-4.webp', '/img/web/rcgps-web-5.webp', '/img/web/rcgps-web-6.webp', '/img/web/rcgps-web-7.webp'] },
        { t: 'Nike store concept', d: 'A sneaker store concept for desktop and mobile, with a customise-your-shoe carousel over a burst of colour.', a: 'web', g: 4, img: '/img/web/nike-concept-1.webp', gal: ['/img/web/nike-concept-1.webp', '/img/web/nike-concept-2.webp', '/img/web/nike-concept-3.webp'] },
        { t: 'Athletic brand concept', d: 'A bold sports landing page concept built on strong typography and energy.', a: 'web', g: 3, img: '/img/web/athletic-1.webp', gal: ['/img/web/athletic-1.webp'] }
      ] },
    { k: 'software', t: 'Software design', s: 'Tools, dashboards and IoT', a: 'signal', g: 2, cover: '/img/software/repopack-1.webp',
      intro: 'Software and hardware I design and build myself, from circuit boards to dashboards and small browser tools you can try right here.',
      projects: [
        { t: 'RepoPack', case: '/play/tools/repopack/', d: 'Packs a project folder into one AI-ready file: skips junk and .env files, hides API keys, counts tokens. Runs in the browser.', a: 'signal', g: 1, img: '/img/software/repopack-1.webp' },
        { t: 'Gradient Lab', case: '/play/tools/gradient-lab/', d: 'A gradient generator with live card, button and poster previews, brand presets and one-click CSS.', a: 'signal', g: 4, img: '/img/software/gradient-lab-1.webp' },
        { t: 'Mockup Frame', case: '/play/tools/mockup-frame/', d: 'Drop in a screenshot and get a presentation mockup in a phone, laptop or browser frame, ready to download.', a: 'signal', g: 2, img: '/img/software/mockup-frame-1.webp' }
      ] },
    { k: 'game', t: 'Game design', s: 'Game UI, characters and worlds', a: 'game', g: 1, cover: '/img/game/pulse-1.webp',
      intro: 'Game interfaces, characters and worlds, and nine games you can play right here in the browser.',
      projects: [
        { t: 'Overload', case: '/case-studies/overload/', d: 'Survive a workday in three minutes: an arcade roguelite of pings, emails and meetings. Case study and playable game.', a: 'game', g: 2, img: '/img/game/overload-1.webp', gal: ['/img/game/overload-1.webp', '/img/game/overload-2.webp', '/img/game/overload-3.webp'] },
        { t: 'Starlance', case: '/play/starlance/', d: 'A retro space shooter: fly from the Moon to a black hole across eight levels, blast meteors and aliens, catch stars for hull, ammo and fuel, and beat eight bosses.', a: 'game', g: 3, img: '/img/game/starlance-1.webp' },
        { t: 'Orbit', case: '/play/orbit/', d: 'A one-tap space game: hop outward past six worlds, from a ringed giant to a black hole, in time with the music.', a: 'game', g: 2, img: '/img/game/orbit-1.webp' },
        { t: 'Pulse', case: '/play/pulse/', d: 'A disco piano rhythm game: notes fall onto real piano keys and every hit plays the tune. Ten levels, a new song every time.', a: 'game', g: 1, img: '/img/game/pulse-1.webp' },
        { t: 'Summit Rush', case: '/play/summit-rush/', d: 'A mountain hill climb game: bouncy suspension, flips and air time, a boost button, and roads of mud, ice, wet rock and lava gaps that are tough from level one.', a: 'game', g: 4, img: '/img/game/summit-rush-1.webp' },
        { t: 'Spark', case: '/play/spark/', d: 'A calm logic puzzle: turn the wire tiles so power flows from the battery to every lamp, across twelve boards that grow step by step.', a: 'game', g: 1, img: '/img/game/spark-1.webp' },
        { t: 'The Heist', case: '/play/games/', d: 'Two short games, one heist: find the combination in Vault, then slip past the guards in Nightshift.', a: 'game', g: 3, img: '/img/game/nightshift-1.webp', gal: ['/img/game/nightshift-1.webp', '/img/game/vault-1.webp'] },
        { t: 'Reassemble', case: '/play/games/reassemble.html', d: 'A calm repair puzzle: put six gadgets back together, from a GPS tracker to a drone, with less help each time.', a: 'game', g: 4, img: '/img/game/reassemble-1.webp' }
      ] },
    { k: 'video', t: 'Video and motion', s: 'Edits, motion graphics, AI video', a: 'video', g: 3,
      intro: 'Edits, motion graphics and AI-assisted video. Most films here are drawn entirely in code, picture and sound.', cover: '/img/video/ews-f1-1.webp',
      projects: [
        { t: 'East-West Seed F1 watermelon', case: '/img/video/ews-f1.mp4', d: 'A fitness-themed ad for Red Velvet F1 watermelon seeds, cutting from a workout to the fruit itself.', a: 'video', g: 2, img: '/img/video/ews-f1-1.webp' },
        { t: 'Overload trailer', case: '/img/video/overload-trailer.mp4', d: 'A 30-second game trailer: the clock strikes nine, the inbox attacks, and the shift is survived.', a: 'video', g: 1, img: '/img/video/overload-trailer-1.webp' },
        { t: '92° Coffee, Heavy mornings', case: '/img/video/92-coffee-ad.mp4', d: 'An AI-assisted concept ad for 92° Coffee: a rainy morning, a slow pour at exactly 92°, and a cup shared with her father.', a: 'video', g: 3, img: '/img/video/92-coffee-ad-1.webp' },
        { t: 'Crumb & Co. bakery', case: '/img/video/crumb-and-co-ad.mp4', d: 'An AI-assisted concept ad for a fictional bakery, cut like live action from generated photos, with a soft piano score.', a: 'video', g: 4, img: '/img/video/crumb-and-co-ad-1.webp' },
        { t: 'Heist Trilogy teaser', case: '/img/video/heist-teaser.mp4', d: 'A 30-second game teaser: three acts, seven seconds each in its own colours, then the three games come together.', a: 'video', g: 3, img: '/img/video/heist-teaser-1.webp' },
        { t: "Designer's desk, day to night", case: '/img/video/designers-desk.mp4', d: 'One working day at the desk in thirty seconds, from 8 AM sun to city lights, then the gadget comes apart in labelled layers.', a: 'video', g: 4, img: '/img/video/designers-desk-1.webp' },
        { t: 'RepoPack explainer', case: '/img/video/repopack-explainer.mp4', d: 'A four-step product explainer: junk out, secrets hidden, tokens counted, one clean file copied.', a: 'video', g: 1, img: '/img/video/repopack-explainer-1.webp' },
        { t: 'Gradient Lab + Mockup Frame', case: '/img/video/tools-promo.mp4', d: 'Two small tools, each shown doing its one job, cut to a synthesised beat.', a: 'video', g: 2, img: '/img/video/tools-promo-1.webp' },
        { t: 'Leadline concept ad', case: '/img/video/leadline.mp4', d: 'A concept ad for a fictional SEO and CRM product in clean 2D motion: a search brings a visitor in, the CRM keeps every lead.', a: 'video', g: 3, img: '/img/video/leadline-1.webp' }
      ] },
    { k: '3d', t: '3D design', s: 'Product renders and 3D scenes', a: 'cube', g: 4,
      intro: 'Interactive 3D scenes built in Three.js. Open any of them to orbit, zoom and play with the lights.', cover: '/img/3d/designers-desk-1.webp',
      projects: [
        { t: "The designer's desk", case: '/play/3d/designers-desk.html', d: 'An isometric desk with a brand board on screen, a gadget mid-teardown and a coffee going cold. Day, night and exploded views.', a: 'cube', g: 4, img: '/img/3d/designers-desk-1.webp' },
        { t: 'Paramantra glass logo', case: '/play/3d/paramantra-glass.html', d: 'The Paramantra mark and wordmark extruded in frosted glass, with a band of brand-colour light sweeping behind it.', a: 'cube', g: 1, img: '/img/3d/paramantra-glass-1.webp' },
        { t: 'Pulse arcade cabinet', case: '/play/3d/arcade-cabinet.html', d: 'A retro cabinet for my Pulse game, with a live screen, joystick and buttons.', a: 'cube', g: 3, img: '/img/3d/arcade-cabinet-1.webp' },
        { t: 'Family house', case: '/play/3d/real-estate.html', d: 'One model, two views: the exterior with garden and roof, and an interior cutaway to walk the rooms.', a: 'cube', g: 2, img: '/img/3d/house-1.webp' },
        { t: 'Isle of Embers', case: '/play/3d/game-map.html', d: 'A game world map: a procedural island with landmarks, plus a flat map view.', a: 'cube', g: 4, img: '/img/3d/isle-of-embers-1.webp' }
      ] },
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
        { grp: 'Social media', t: 'Pepper AI Native carousel', case: '/case-studies/pepper/', d: 'A seven-slide LinkedIn carousel and newsletter banner on how B2B brands get recommended by AI, in a collage style.', a: 'social', g: 3, img: '/img/print/pepper-1.webp', gal: ['/img/print/pepper-1.webp', '/img/print/pepper-2.webp', '/img/print/pepper-3.webp', '/img/print/pepper-4.webp'] },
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
    { t: 'Orbit', c: 'game', d: 'A one-tap space game people keep coming back to: hop past six worlds to a black hole, in time with the music. Play it right now, sound on.', a: 'game', g: 2, case: '/play/orbit/', img: '/img/game/orbit-1.webp' },
    { t: 'Paramantra brand system', c: 'brand', d: 'A complete brand system for a global CRM company, from logo construction to tone of voice.', a: 'hex', case: '/case-studies/paramantra/', img: '/img/case/paramantra/hero-m.webp' },
    { t: 'Land Lords', c: 'app', d: 'Mobile-first real estate discovery for property search, rentals and commercial leasing.', a: 'app', g: 2, img: '/img/app/land-lords-1.webp' },
    { t: 'HomeAbroad', c: 'web', d: 'Cross-border property and mortgage platform helping global buyers purchase in the USA.', a: 'web', g: 4, img: '/img/web/homeabroad-1.webp' },
    { t: '92° Coffee', case: '/case-studies/92-coffee/', c: 'packaging', d: 'Cartons, cans and pouches for a specialty coffee brand built around the perfect brew temperature.', a: 'dieline', g: 3, img: '/img/packaging/92-coffee-1.webp' },
    { t: 'Lyca Mobile', c: 'print', d: 'A five-panel 5G social carousel and a partnership pitch deck for a global mobile network.', a: 'social', g: 1, img: '/img/print/lyca-carousel-1.webp' }
  ],
  games: [
    { t: 'Orbit', k: 'One tap', d: 'Start slow and hop past six worlds to a black hole.', img: '/img/game/thumbs/orbit.webp', href: '/play/orbit/' },
    { t: 'Starlance', k: 'Space shooter', d: 'Blast across eight levels and beat the bosses.', img: '/img/game/thumbs/starlance.webp', href: '/play/starlance/' },
    { t: 'Summit Rush', k: 'Hill climb', d: 'Flip, boost and slide up eight extreme mountain roads.', img: '/img/game/thumbs/summit-rush.webp', href: '/play/summit-rush/' },
    { t: 'Spark', k: 'Logic puzzle', d: 'Turn the wires to light every lamp on twelve boards.', img: '/img/game/thumbs/spark.webp', href: '/play/spark/' },
    { t: 'Pulse', k: 'Rhythm', d: 'Disco piano: hit the falling notes, play the song.', img: '/img/game/thumbs/pulse.webp', href: '/play/pulse/' },
    { t: 'Overload', k: 'Arcade', d: 'Survive a workday of bells, emails and meetings.', img: '/img/game/thumbs/overload.webp', href: '/play/overload/' },
    { t: 'Vault', k: 'Feel and sound', d: 'Dial safes and digital keypads, one tumbler at a time.', img: '/img/game/thumbs/vault.webp', href: '/play/games/vault.html' },
    { t: 'Nightshift', k: 'Stealth', d: 'Grab the drive and sneak out across six floors.', img: '/img/game/thumbs/nightshift.webp', href: '/play/games/nightshift.html' },
    { t: 'Reassemble', k: 'Repair puzzle', d: 'Put six gadgets back together in the right order.', img: '/img/game/thumbs/reassemble.webp', href: '/play/games/reassemble.html' }
  ],
  tools: [
    { g: 'Design', items: ['Photoshop', 'Illustrator', 'InDesign', 'Figma', 'Affinity', 'Canva', 'PowerPoint', 'InVision'] },
    { g: '3D', items: ['Blender'] },
    { g: 'Video and motion', items: ['Premiere Pro', 'After Effects', 'Google Flow (Veo)', 'DaVinci Resolve', 'CapCut', 'Final Cut Pro', 'Filmora'] },
    { g: 'Audio', items: ['Adobe Audition', 'Audacity', 'FL Studio', 'GarageBand', 'ElevenLabs', 'Suno'] },
    { g: 'AI', items: ['ChatGPT', 'Claude', 'Midjourney', 'Adobe Firefly', 'Runway', 'Kling', 'Higgsfield', 'Figma AI'] },
    { g: 'Web', items: ['HTML/CSS', 'WordPress', 'Wix', 'GitHub'] },
    { g: 'Planning and collaboration', items: ['Notion', 'Miro'] }
  ]
};
