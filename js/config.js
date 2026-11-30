/* ==========================================================================
   SITE CONFIGURATION  -  edit this file to make the website yours.
   Everything company-specific lives here. Nothing below is real business
   information: names, prices, finishes and reviews are PLACEHOLDERS.

   - Leave a value empty ("" or null) and the page shows a clearly marked
     placeholder instead of inventing information.
   - When you have filled everything in, set  showSampleBadges: false
     to remove the small "Sample" tags.
   ========================================================================== */
window.SITE_CONFIG = {
  showSampleBadges: true,

  brand: {
    name: 'Maison Sol',                 // placeholder company name (also used in the footer + page title)
    tagline: 'Flooring supply & installation',
    logo: '',                           // path to your logo image, e.g. 'img/logo.svg'. Empty = built-in placeholder mark.
  },

  contact: {
    phone: '',                          // e.g. '+65 6123 4567'
    whatsapp: '',                       // digits only with country code, e.g. '6591234567'
    email: '',                          // e.g. 'hello@yourcompany.com'
    address: '',                        // showroom / office address
    hours: '',                          // e.g. 'Mon-Sat, 10am-7pm'
    reviewsUrl: '',                     // your Google Reviews (or other) page. Empty = button shows as "not set".
    showroomUrl: './showroom/index.html', // the interactive 3D sample slide (the existing 3D showroom, bundled in site/showroom)
  },

  /* Where enquiries go.
     - '/api/enquiry' : the bundled Node server (server.mjs) saves each enquiry + photos in the
                        'enquiries' folder. Works when you run Start-Website.bat.
     - or paste the URL of a form service you control (e.g. Formspree, Web3Forms, your own API).
       It receives a multipart/form-data POST.
     - '' : not configured. The form will say so instead of pretending to send. */
  formEndpoint: '/api/enquiry',

  currency: 'S$',
  priceUnit: 'sqft',                    // 'sqft' or 'sqm'
  defaultAreaUnit: 'sqft',

  /* Real figures only. Leave null to show a placeholder. */
  about: {
    yearsExperience: null,              // e.g. 12
    projectsCompleted: null,            // e.g. 850
    googleRating: null,                 // e.g. 4.9
  },

  /* PRODUCTS. price / installPrice are numbers per priceUnit, or null for a placeholder.
     includes: 'installed' | 'materials' | null (null = "to be confirmed").
     finishes are sample names - replace with what you actually stock. */
  products: [
    {
      id: 'lvt', group: 'vinyl', name: 'Luxury Vinyl Flooring',
      short: 'Wood-look vinyl planks with a quiet, comfortable underfoot feel and a water-resistant surface.',
      long: 'Luxury vinyl planks reproduce the grain and colour of timber with a flexible, comfortable construction. A practical choice for busy family homes, kitchens and rooms where spills are a fact of life.',
      benefits: ['Water-resistant surface', 'Comfortable and quieter underfoot', 'Realistic wood and stone looks', 'Easy everyday cleaning'],
      finishes: [{ n: 'Light Greige', c: '#B9A88F' }, { n: 'Natural Oak', c: '#C29A66' }, { n: 'Warm Ash', c: '#A9967C' }, { n: 'Mocha', c: '#6F5846' }],
      price: null, installPrice: null, includes: null, image: 'lvt',
    },
    {
      id: 'spc', group: 'vinyl', name: 'SPC Flooring',
      short: 'Rigid-core stone plastic composite planks that stay stable, dent-resistant and waterproof.',
      long: 'SPC (stone plastic composite) planks have a dense, rigid core that resists movement and indentation, and click together for a clean, stable finish. Well suited to open-plan living and large spaces.',
      benefits: ['Rigid, dimensionally stable core', 'Waterproof core', 'Resists dents and heavy furniture', 'Click-lock installation'],
      finishes: [{ n: 'Smoked Oak', c: '#5E5750' }, { n: 'Grey Walnut', c: '#7A7066' }, { n: 'Pale Birch', c: '#CBBFAE' }, { n: 'Charcoal', c: '#3F3C39' }],
      price: null, installPrice: null, includes: null, image: 'spc',
    },
    {
      id: 'laminate', group: 'vinyl', name: 'Laminate Flooring',
      short: 'A hard-wearing, wood-look floor with a tough wear layer and excellent value across large areas.',
      long: 'Laminate pairs a high-resolution printed décor with a protective wear layer. It is a cost-effective way to cover large areas with the look of real timber, and fits together as a floating floor.',
      benefits: ['Scratch-resistant surface', 'Wide choice of realistic grains', 'Good value for large areas', 'Fast floating installation'],
      finishes: [{ n: 'Sand Oak', c: '#B79B73' }, { n: 'Classic Walnut', c: '#7C5A3E' }, { n: 'Driftwood', c: '#A39583' }, { n: 'Honey Pine', c: '#C7A163' }],
      price: null, installPrice: null, includes: null, image: 'laminate',
    },
    {
      id: 'engineered', group: 'wood', name: 'Engineered Wood Flooring',
      short: 'A real-timber surface on a stable multi-layer core: the warmth of wood with added stability.',
      long: 'Engineered wood bonds a layer of genuine hardwood to a cross-layered core, giving the look and feel of solid timber with better stability across humidity changes. Wide boards and natural grain make it a favourite for living spaces.',
      benefits: ['Genuine hardwood surface', 'More stable than solid timber', 'Wide-board and long-plank formats', 'Natural warmth and character'],
      finishes: [{ n: 'Natural Oak', c: '#BF9A68' }, { n: 'Smoked Oak', c: '#7B6247' }, { n: 'White-oiled Oak', c: '#D2BFA0' }, { n: 'Dark Walnut', c: '#4C3426' }],
      price: null, installPrice: null, includes: null, image: 'engineered',
    },
    {
      id: 'hardwood', group: 'wood', name: 'Hardwood Flooring',
      short: 'Solid timber boards and parquet that age beautifully and can be refinished over the years.',
      long: 'Solid hardwood is milled from a single piece of timber, so it can be sanded and refinished over the years. Choose classic boards or a herringbone or chevron pattern for a floor with real presence.',
      benefits: ['Solid timber throughout', 'Can be sanded and refinished', 'Classic board and parquet patterns', 'A long-lasting, timeless choice'],
      finishes: [{ n: 'Honey Oak', c: '#B8864A' }, { n: 'Teak', c: '#A06A32' }, { n: 'Dark Walnut', c: '#52382A' }, { n: 'Natural Ash', c: '#CBB790' }],
      price: null, installPrice: null, includes: null, image: 'hardwood',
    },
    {
      id: 'marble', group: 'tile', name: 'Marble-look Tiles',
      short: 'Large-format tiles with soft veining and a polished lustre, without the upkeep of natural marble.',
      long: 'Marble-look porcelain and ceramic tiles capture the movement and luminosity of natural stone in a durable, easy-care tile. Large formats mean fewer joints and a calm, continuous floor.',
      benefits: ['Natural-marble aesthetic', 'Hard-wearing and easy to clean', 'Large formats, fewer joints', 'Cool underfoot in warm climates'],
      finishes: [{ n: 'Calacatta White', c: '#E8E5DE' }, { n: 'Carrara Grey', c: '#C9C8C4' }, { n: 'Warm Statuario', c: '#DAD2C3' }, { n: 'Nero Marquina', c: '#242424' }],
      price: null, installPrice: null, includes: null, image: 'marble',
    },
    {
      id: 'porcelain', group: 'tile', name: 'Porcelain Tiles',
      short: 'Dense, durable tiles in stone, concrete and timber looks, for high-traffic and wet areas.',
      long: 'Porcelain is fired at high temperatures to create a dense, low-porosity tile that stands up to heavy footfall, moisture and staining. Available in honed, matt and polished surfaces.',
      benefits: ['Very low water absorption', 'Highly durable surface', 'Resists stains and scratches', 'Suitable for wet areas'],
      finishes: [{ n: 'Stone Grey', c: '#8F918F' }, { n: 'Concrete', c: '#A6A5A1' }, { n: 'Sand', c: '#C9BFAD' }, { n: 'Anthracite', c: '#4B4D4F' }],
      price: null, installPrice: null, includes: null, image: 'porcelain',
    },
    {
      id: 'ceramic', group: 'tile', name: 'Ceramic Tiles',
      short: 'A classic, versatile tile in a huge range of colours, patterns and sizes.',
      long: 'Ceramic tiles remain the most versatile choice for kitchens, bathrooms, balconies and feature floors, with countless colours, patterns and formats to suit any scheme.',
      benefits: ['Huge range of designs', 'Easy to clean and maintain', 'Cost-effective tile option', 'Suits both floors and walls'],
      finishes: [{ n: 'Sand', c: '#D6BFA3' }, { n: 'Terracotta', c: '#B8693F' }, { n: 'Ivory', c: '#E9E1D2' }, { n: 'Slate', c: '#6C706F' }],
      price: null, installPrice: null, includes: null, image: 'ceramic',
    },
  ],

  groups: [
    { id: 'all', label: 'All flooring' },
    { id: 'vinyl', label: 'Vinyl & laminate' },
    { id: 'wood', label: 'Real wood' },
    { id: 'tile', label: 'Tiles' },
  ],

  /* PROJECTS: sample visualisations. Replace image + caption with your own completed work. */
  projects: [
    { img: 'proj-living', title: 'Open-plan living room', floor: 'Engineered oak', sample: true },
    { img: 'proj-fireplace', title: 'Lounge with feature wall', floor: 'Dark walnut', sample: true },
    { img: 'proj-dining', title: 'Dining area', floor: 'Marble-look tiles', sample: true },
    { img: 'proj-garden', title: 'Garden-facing living space', floor: 'Porcelain stone-look tiles', sample: true },
    { img: 'proj-herringbone', title: 'Herringbone feature floor', floor: 'Hardwood parquet', sample: true },
    { img: 'proj-lowangle', title: 'Contemporary lounge', floor: 'Luxury vinyl', sample: true },
  ],

  /* REVIEWS: use ONLY genuine testimonials, with the customer's permission.
     Each entry: { name, rating (1-5), text, source: 'Google', date: 'March 2026' }
     While this list holds placeholders ({ placeholder: true }) the cards are labelled as samples. */
  reviews: [
    { placeholder: true },
    { placeholder: true },
    { placeholder: true },
  ],

  faqs: [
    { q: 'How do I choose between vinyl, laminate, engineered wood and tiles?',
      a: 'Start with the room and how it is used. Vinyl and SPC suit wet-prone, busy areas; laminate is a good-value wood look for dry rooms; engineered and solid wood bring real timber warmth to living spaces; tiles are ideal for kitchens, bathrooms and anywhere you want a cool, easy-care floor. Tell us about your space in the enquiry form and we will recommend options.' },
    { q: 'How is the price calculated?',
      a: 'Final pricing depends on the material you select, the area to be covered, any preparation work (such as levelling or removing existing flooring) and the installation requirements. Send us the enquiry form with your area and photos and we will prepare a quotation for your space.' },
    { q: 'How do I measure my floor area?',
      a: 'Multiply the length by the width of each room and add them together. Allow a little extra for cutting and wastage. If you are unsure, tick “site measurement” in the enquiry form and we can arrange to measure for you.' },
    { q: 'Do you remove my existing flooring?',
      a: 'Removal can be included in the installation quotation. Please tell us what is currently on the floor in the enquiry form, and attach a photo if you can, so we can plan the work.' },
    { q: 'Does my floor need to be level?',
      a: 'Most flooring needs a flat, clean, dry base. Minor unevenness can often be corrected during preparation, which is quoted separately where needed. Let us know about the condition of your floor in the form.' },
    { q: 'How long does installation take?',
      a: 'It depends on the material, the area and how much preparation is needed. We will confirm the expected timeframe in your quotation once we know the details of your project.' },
    { q: 'How do I care for my new floor?',
      a: 'Day to day, sweep or vacuum and wipe up spills promptly. Use cleaning products recommended for your floor type: for example a lightly damp mop for vinyl and tiles, and wood-safe cleaners for timber. We will give you care guidance for the product you choose.' },
    { q: 'Can I see samples before I decide?',
      a: 'Yes. Samples help you judge colour and texture in your own light. Mention in your enquiry which finishes you are considering and we will advise on sample options.' },
  ],
};
