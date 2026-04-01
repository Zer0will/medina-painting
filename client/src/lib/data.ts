// Medina Painting Inc — Site Data
// Design: Pacific Northwest Architectural
// Colors: Navy #1A365D, Gold #C9A84C, White #FFF, Slate #F7F8FA, Charcoal #2D3748

export const COMPANY = {
  name: "Medina Painting Inc.",
  shortName: "Medina Painting",
  phone: "(206) 265-1079",
  email: "info@medinapainting.com",
  license: "MEDINPI915MW",
  owner: "Efrain Medina",
  tagline: "Craftsmanship You Can Trust",
  description: "Professional residential and commercial painting services serving the greater Seattle and Edmonds area since 2010.",
};

export const SERVICE_AREAS = {
  northKing: ["Seattle", "Bellevue", "Woodinville", "Bothell", "Issaquah", "Medina", "Mercer Island", "Kirkland"],
  southSnohomish: ["Edmonds", "Mill Creek", "Lynnwood", "Snohomish", "Monroe"],
};

export const IMAGES = {
  logo: "https://d2xsxph8kpxj0f.cloudfront.net/90669572/8XuRPpdSGtWXWjBZWD9Ua5/logo-final-horizontal-BKfEfK5MFzXAeeg6zFJ4Gh.png",
  logoIcon: "https://d2xsxph8kpxj0f.cloudfront.net/90669572/8XuRPpdSGtWXWjBZWD9Ua5/logo-m-roof-v5-QLh8qQgESfft4Vww64fiKG.png",
  hero: "https://d2xsxph8kpxj0f.cloudfront.net/90669572/8XuRPpdSGtWXWjBZWD9Ua5/hero-banner-k2xHC5PK5e9xMZBVWGJDPQ.webp",
  interior: "https://d2xsxph8kpxj0f.cloudfront.net/90669572/8XuRPpdSGtWXWjBZWD9Ua5/interior-painting-e3ghj5KCjvg5vegossPFT5.webp",
  exterior: "https://d2xsxph8kpxj0f.cloudfront.net/90669572/8XuRPpdSGtWXWjBZWD9Ua5/exterior-painting-Qf28AWabq9rJwNqhe7BYNw.webp",
  cabinet: "https://d2xsxph8kpxj0f.cloudfront.net/90669572/8XuRPpdSGtWXWjBZWD9Ua5/cabinet-painting-DGe2yPBMQX3kE4FCFXPxzd.webp",
  team: "https://d2xsxph8kpxj0f.cloudfront.net/90669572/8XuRPpdSGtWXWjBZWD9Ua5/about-team-nfzJDcDezWGJ4bP4Bt4mLg.webp",
  // Unsplash images for gallery & secondary sections
  gallery: [
    { src: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80", title: "Modern Living Room", category: "Interior" },
    { src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80", title: "Craftsman Exterior", category: "Exterior" },
    { src: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80", title: "Luxury Home Exterior", category: "Exterior" },
    { src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80", title: "Contemporary Interior", category: "Interior" },
    { src: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80", title: "Bathroom Renovation", category: "Interior" },
    { src: "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&q=80", title: "Kitchen Transformation", category: "Cabinet" },
    { src: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80", title: "Commercial Office", category: "Commercial" },
    { src: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80", title: "Colonial Revival Exterior", category: "Exterior" },
    { src: "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=800&q=80", title: "Master Bedroom", category: "Interior" },
    { src: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=80", title: "Open Concept Living", category: "Interior" },
    { src: "https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?w=800&q=80", title: "Craftsman Bungalow", category: "Exterior" },
    { src: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80", title: "Hallway & Trim Work", category: "Interior" },
  ],
};

export const SERVICES = [
  {
    id: "interior",
    title: "Interior Painting",
    shortDesc: "Transform your living spaces with expert interior painting that brings warmth and character to every room.",
    longDesc: "Our interior painting services cover every room in your home — from living rooms and bedrooms to kitchens, bathrooms, and hallways. We use premium paints and meticulous preparation techniques to deliver a flawless, long-lasting finish. Our team takes care to protect your furniture, floors, and fixtures, leaving your home cleaner than we found it.",
    icon: "home",
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80",
  },
  {
    id: "exterior",
    title: "Exterior Painting",
    shortDesc: "Protect and beautify your home's exterior with professional painting that withstands Pacific Northwest weather.",
    longDesc: "The Pacific Northwest climate demands exterior paint that can withstand rain, wind, and UV exposure. Our exterior painting process includes thorough power washing, scraping, sanding, priming, and caulking before we apply premium weather-resistant coatings. We paint siding, trim, fascia, soffits, doors, and shutters — every detail matters.",
    icon: "building",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
  },
  {
    id: "cabinet",
    title: "Cabinet Painting",
    shortDesc: "Give your kitchen a stunning makeover with professionally painted cabinets that look and feel brand new.",
    longDesc: "Cabinet painting is one of the most transformative and cost-effective home improvements you can make. Our cabinet refinishing process involves careful removal of hardware, thorough cleaning, sanding, priming, and multiple coats of premium cabinet-grade paint or lacquer. The result is a factory-smooth finish that transforms your kitchen without the cost of a full remodel.",
    icon: "layout",
    image: "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&q=80",
  },
  {
    id: "commercial",
    title: "Commercial Painting",
    shortDesc: "Professional commercial painting services for offices, retail spaces, HOAs, and multi-family properties.",
    longDesc: "We understand that commercial painting projects require minimal disruption to your business operations. Our team works around your schedule — evenings, weekends, or during off-hours — to deliver professional results without impacting your tenants or customers. We handle offices, retail spaces, restaurants, HOA communities, apartment complexes, and more.",
    icon: "briefcase",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
  },
  {
    id: "color-consultation",
    title: "Color Consultation",
    shortDesc: "Expert guidance to help you choose the perfect colors that complement your home and personal style.",
    longDesc: "Choosing the right paint colors can feel overwhelming with thousands of options available. Our color consultation service takes the guesswork out of the process. We consider your home's architecture, natural lighting, existing furnishings, and your personal preferences to recommend a cohesive color palette that enhances your space and reflects your style.",
    icon: "palette",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
  },
  {
    id: "deck-staining",
    title: "Deck & Fence Staining",
    shortDesc: "Restore and protect your outdoor wood surfaces with professional staining and sealing services.",
    longDesc: "Your deck and fence are constantly exposed to the elements. Our staining and sealing services protect your investment while enhancing the natural beauty of the wood. We offer a range of stain options from transparent to solid, and our preparation process includes power washing, sanding, and repair of any damaged boards before application.",
    icon: "fence",
    image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80",
  },
];

export const PROCESS_STEPS = [
  {
    step: 1,
    title: "Consultation",
    description: "We meet at your property, listen to your vision, and provide a detailed, no-obligation estimate tailored to your project.",
  },
  {
    step: 2,
    title: "Preparation",
    description: "Our team meticulously prepares every surface — cleaning, sanding, priming, and protecting your belongings and landscaping.",
  },
  {
    step: 3,
    title: "Painting",
    description: "Our trained, uniformed painters apply premium coatings with precision, ensuring clean lines and even coverage throughout.",
  },
  {
    step: 4,
    title: "Final Walkthrough",
    description: "We walk through the completed project together, ensuring every detail meets your expectations before we consider the job done.",
  },
];

export const TESTIMONIALS = [
  {
    name: "Joseph Wong",
    text: "I couldn't be more impressed with Efrain and team's work painting the exterior of my home. Their attention to detail is second to none. Their bid was also very straightforward, fair and honest. They communicated well throughout the project, were always on time and cleaned up at the end of the day.",
    rating: 5,
    source: "Google",
  },
  {
    name: "Amy Hanssen",
    text: "The work is BEAUTIFUL! They painted the majority of the interior of our house, including walls, trim, doors, kitchen cabinets, and laundry room cabinets. They even installed cabinet hardware and really transformed our spaces. We highly recommend them!",
    rating: 5,
    source: "Google",
  },
  {
    name: "Robin Daly",
    text: "Efrain and his team painted the exterior of our house. Their work was impeccable with great attention to detail. I was so pleased with the outcome that when we remodeled our kitchen, I hired them immediately for the cabinets. They again exceeded my expectations.",
    rating: 5,
    source: "Google",
  },
  {
    name: "Laura Gary",
    text: "As an interior designer, I am always looking for painters I can confidently refer to my clients. Medina Painting earns their 5-star review because they operate their company with care. They are well known in the industry for their woodwork restoration skills.",
    rating: 5,
    source: "Google",
    title: "Interior Designer",
  },
  {
    name: "Tom Sprague",
    text: "Our experience with Medina Painting was exceptional! From getting bids to scheduling and completing work, Efrain and his team were on top of it — tidy, professional, punctual, and friendly. We were so impressed with the quality and efficiency of the work.",
    rating: 5,
    source: "Google",
  },
  {
    name: "Emma Davies",
    text: "Over the years, our family has built a home and managed several remodels. We have never experienced the level of professionalism and detailed work as we have with Medina Painting. Their punctuality, communication and hard work far exceeded our expectations.",
    rating: 5,
    source: "Google",
  },
  {
    name: "Kelly Tapp",
    text: "I had a great experience working with Efrain and his team. They completed the kitchen project on time and on budget and most importantly the work was beautifully done. The cabinets look brand new and my kitchen looks fabulous.",
    rating: 5,
    source: "Google",
  },
  {
    name: "Jim Lundgren",
    text: "We have been using Medina for all the painting for close to 10 years. Their crew does a great job! I always appreciate their communication and follow-up too.",
    rating: 5,
    source: "Google",
  },
  {
    name: "Adam Putter",
    text: "Efrain and his teams were amazing. They did an outstanding job on our 13 unit townhome complex. The teams were on time, respectful of the resident's needs, and meticulous painters. The complex looks like new!",
    rating: 5,
    source: "Google",
  },
  {
    name: "Anant Handa",
    text: "Efrain provided a detailed quote broken down per unit for our 3 unit townhome complex. His team is professional, efficient and best of all a great value. We will definitely work with him on our future home painting needs.",
    rating: 5,
    source: "Google",
  },
  {
    name: "Don Snyder",
    text: "As a real estate agent, there are three things that are critically important to me: good communication, good quality and efficient work. Efrain had his team dialed in and they knocked it out of the park. The attention to detail was top notch.",
    rating: 5,
    source: "Google",
    title: "Real Estate Agent",
  },
  {
    name: "Julie S",
    text: "Medina Painting is amazing! This is the 2nd time we have used them. They transformed my kitchen and bathroom cabinets. The cabinets look brand new! Not only is the work the best quality but they are extremely careful and clean.",
    rating: 5,
    source: "Google",
  },
];

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/reviews", label: "Reviews" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const TRUST_ITEMS = [
  { icon: "shield", label: "Licensed & Bonded", sublabel: "LIC# MEDINPI915MW" },
  { icon: "check-circle", label: "Fully Insured", sublabel: "Complete Coverage" },
  { icon: "star", label: "5-Star Rated", sublabel: "30+ Google Reviews" },
  { icon: "clock", label: "Free Estimates", sublabel: "No Obligation" },
];
