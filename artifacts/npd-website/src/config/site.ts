const params = new URLSearchParams(typeof window !== 'undefined' ? window.location.search : '');
const override = (key: string, fallback: string) => params.get(key) || fallback;

export const site = {
  name: override('name', 'National Property Dealer'),
  shortName: override('shortName', 'NPD'),
  tagline: override('tagline', 'Jaipur\'s Trusted Property Partner'),
  city: override('city', 'Jaipur'),
  address: '308, Vijay Path, Gurunanakpura, Tilak Nagar, Jaipur, Rajasthan 302004',
  rating: 5.0,
  reviewCount: 156,
  hours: 'Open 24 Hours',
  canonicalUrl: 'https://nationalpropertydealer.com/',
};
export const contact = {
  phone: override('phone', '+919251174774'),
  phoneDisplay: override('phoneDisplay', '+91 92511 74774'),
};
export const whatsapp = {
  number: override('whatsappNumber', '919251174774'),
  baseUrl: () => `https://wa.me/${override('whatsappNumber', '919251174774')}`,
  enquiryUrl: (msg?: string) => `https://wa.me/${override('whatsappNumber', '919251174774')}?text=${encodeURIComponent(msg || 'Hello, I am interested in a property enquiry.')}`,
};
export const listings = [
  {
    id: 1,
    title: 'Spacious 3BHK Flat in Tilak Nagar',
    price: '₹65 Lakh',
    location: 'Tilak Nagar, Jaipur',
    type: 'Flat',
    action: 'Buy',
    tags: ['Ready to Move'],
    image: 'https://picsum.photos/seed/jaipur-apartment-interior/800/600',
    bhk: '3 BHK',
    area: '1,450 sq.ft',
  },
  {
    id: 2,
    title: 'Prime Commercial Plot, Vaishali Nagar',
    price: '₹1.2 Cr',
    location: 'Vaishali Nagar, Jaipur',
    type: 'Commercial',
    action: 'Buy',
    tags: ['JDA Approved'],
    image: 'https://picsum.photos/seed/commercial-real-estate-plot/800/600',
    bhk: null,
    area: '500 sq.yd',
  },
  {
    id: 3,
    title: 'Independent Villa with Garden',
    price: '₹1.8 Cr',
    location: 'Mansarovar, Jaipur',
    type: 'Villa',
    action: 'Buy',
    tags: ['Ready to Move', 'JDA Approved'],
    image: 'https://picsum.photos/seed/modern-villa-garden/800/600',
    bhk: '4 BHK',
    area: '2,200 sq.ft',
  },
  {
    id: 4,
    title: 'Residential Plot, Jagatpura',
    price: '₹42 Lakh',
    location: 'Jagatpura, Jaipur',
    type: 'Plot',
    action: 'Buy',
    tags: ['JDA Approved'],
    image: 'https://picsum.photos/seed/residential-plot-jaipur/800/600',
    bhk: null,
    area: '200 sq.yd',
  },
];
export const services = [
  {
    title: 'Buying & Investment Consulting',
    summary: 'Expert guidance on residential and commercial acquisitions across Jaipur.',
    detail: 'We evaluate properties against your budget, locality preference, and long-term investment goals — identifying value others miss and steering you clear of overpriced or legally encumbered assets.',
  },
  {
    title: 'Property Selling & Resale',
    summary: 'Maximum value, minimum hassle — we handle end-to-end sale management.',
    detail: 'From accurate market appraisal and professional listing to buyer qualification and negotiation, we manage the full resale process so you receive fair market value on your timeline.',
  },
  {
    title: 'Leasing & Rental Management',
    summary: 'Reliable tenants, transparent terms, continuous support.',
    detail: 'We screen tenants rigorously, draft clear rental agreements, and remain available around the clock for landlord and tenant queries — protecting your rental income and your property.',
  },
  {
    title: 'Legal & Documentation Support',
    summary: 'Title verification, stamp duty guidance, and registration support.',
    detail: 'We guide buyers and sellers through title searches, stamp duty calculations, home-loan process, and registration — informational support only, not legal advice. Complex legal matters are referred to qualified advocates.',
  },
];
export const localities = [
  'Tilak Nagar', 'Vaishali Nagar', 'Mansarovar', 'Jagatpura',
  'Malviya Nagar', 'Pratap Nagar', 'Sodala', 'Shyam Nagar',
  'Kalwar Road', 'Tonk Road',
];
export const reviews = [
  {
    id: 1,
    author: 'Rajesh Kumar',
    rating: 5,
    text: 'Exceptional service. Found us a perfect 3BHK in our target locality within two weeks. Highly transparent about pricing — no hidden surprises.',
    date: 'November 2024',
  },
  {
    id: 2,
    author: 'Priya Sharma',
    rating: 5,
    text: 'Available on WhatsApp even at odd hours. Helped us navigate the documentation process smoothly. Will recommend to everyone.',
    date: 'October 2024',
  },
  {
    id: 3,
    author: 'Amit Verma',
    rating: 5,
    text: 'Honest, knowledgeable, and genuinely helpful. They told us clearly which areas to avoid and why. Rare to find such integrity in property dealing.',
    date: 'September 2024',
  },
  {
    id: 4,
    author: 'Sunita Agarwal',
    rating: 5,
    text: 'Sold my flat within 3 weeks at a great price. The market analysis they provided was spot-on. Professional team throughout.',
    date: 'August 2024',
  },
];