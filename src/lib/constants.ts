// Static shoe data for Nike e-commerce
// Each shoe object includes: name, description, colors, price, gender ('men'|'women'|'both').

export type Gender = 'men' | 'women' | 'both'

export interface Shoe {
  name: string
  description: string
  colors: string[]
  price: number
  gender: Gender
  src: string
  id: string
}

export interface CartItem extends Shoe {
  quantity: number
  size: number
  name: string
  price: number
}

export const shoes: Shoe[] = [
  {
    name: "Air Force 1 '07",
    description: "The Air Force 1 '07 offers stylish design with black, white and everyday comfort.",
    colors: ['black', 'white'],
    price: 145,
    gender: 'men',
    src: "/nike-e-commerce/assets/img/M-Air-Force-1-'07-black-white.webp",
    id: "air-force-1-'07"
  },
  {
    name: 'Air Jordan 1 Gore Tex',
    description: 'The Air Jordan 1 Gore Tex offers stylish design with white, black, gray and everyday comfort.',
    colors: ['white', 'black', 'gray'],
    price: 189,
    gender: 'men',
    src: '/nike-e-commerce/assets/img/M-Air-Jordan-1-GORE-TEX-white-black-gray.webp',
    id: 'air-jordan-1-gore-tex'
  },
  {
    name: 'Air Jordan 1 Mid',
    description: 'The Air Jordan 1 Mid offers stylish design with red, black, white and everyday comfort.',
    colors: ['red', 'black', 'white'],
    price: 167,
    gender: 'men',
    src: '/nike-e-commerce/assets/img/M-Air-Jordan-1-Mid-red-black-white.webp',
    id: 'air-jordan-1-mid'
  },
  {
    name: 'Air Jordan 4',
    description: 'The Air Jordan 4 offers stylish design with white, gray, black and everyday comfort.',
    colors: ['white', 'gray', 'black'],
    price: 198,
    gender: 'men',
    src: '/nike-e-commerce/assets/img/M-Air-Jordan-4-Retro-white-gray-black.webp',
    id: 'air-jordan-4'
  },
  {
    name: 'Air Max 1',
    description: 'The Air Max 1 offers stylish design with green, gray, white and everyday comfort.',
    colors: ['green', 'gray', 'white'],
    price: 134,
    gender: 'men',
    src: '/nike-e-commerce/assets/img/M-Air-Max-1-green-gray-white.webp',
    id: 'air-max-1'
  },
  {
    name: 'Air Max 1 Ultra',
    description: 'The Air Max 1 Ultra offers stylish design with white, orange and everyday comfort.',
    colors: ['white', 'orange'],
    price: 156,
    gender: 'men',
    src: '/nike-e-commerce/assets/img/M-Air-Max-1-Ultra-white-orange.webp',
    id: 'air-max-1-ultra'
  },
  {
    name: 'Air Max 90',
    description: 'The Air Max 90 offers stylish design with babyblue and everyday comfort.',
    colors: ['babyblue'],
    price: 142,
    gender: 'men',
    src: '/nike-e-commerce/assets/img/M-Air-Max-90-babyBlue.webp',
    id: 'air-max-90'
  },
  {
    name: 'Basketball Shoe',
    description: 'The Basketball Shoe offers stylish design with black, white and everyday comfort.',
    colors: ['black', 'white'],
    price: 87,
    gender: 'men',
    src: '/nike-e-commerce/assets/img/M-Basketball-Shoe-black-white.webp',
    id: 'basketball-shoe'
  },
  {
    name: 'EXP X14',
    description: 'The EXP X14 offers stylish design with black and everyday comfort.',
    colors: ['black'],
    price: 112,
    gender: 'men',
    src: '/nike-e-commerce/assets/img/M-EXP-X14-black.webp',
    id: 'exp-x14'
  },
  {
    name: 'Free RN Flyknit',
    description: 'The Free RN Flyknit offers stylish design with red, white and everyday comfort.',
    colors: ['red', 'white'],
    price: 95,
    gender: 'men',
    src: '/nike-e-commerce/assets/img/M-Free-RN-Flyknit-red-white.webp',
    id: 'free-rn-flyknit'
  },
  {
    name: 'Legend Essential 2',
    description: 'The Legend Essential 2 offers stylish design with black, white and everyday comfort.',
    colors: ['black', 'white'],
    price: 78,
    gender: 'men',
    src: '/nike-e-commerce/assets/img/M-Legend-Essential-2-black-white.webp',
    id: 'legend-essential-2'
  },
  {
    name: 'SuperRep Go',
    description: 'The SuperRep Go offers stylish design with neongreen, white and everyday comfort.',
    colors: ['neongreen', 'white'],
    price: 123,
    gender: 'men',
    src: '/nike-e-commerce/assets/img/M-SuperRep-Go-neonGreen-white.webp',
    id: 'superrep-go'
  },
  {
    name: 'Air Force 1 Low Canvas',
    description: 'The Air Force 1 Low Canvas offers stylish design with white, blue and everyday comfort.',
    colors: ['white', 'blue'],
    price: 138,
    gender: 'both',
    src: '/nike-e-commerce/assets/img/U-AIR-FORCE-1-LOW-CANVAS-white-blue.avif',
    id: 'air-force-1-low-canvas'
  },
  {
    name: 'Air Force 1 Mid',
    description: 'The Air Force 1 Mid offers stylish design with white and everyday comfort.',
    colors: ['white'],
    price: 151,
    gender: 'both',
    src: '/nike-e-commerce/assets/img/U-Air-Force-1-Mid-white.webp',
    id: 'air-force-1-mid'
  },
  {
    name: 'Air Force 1',
    description: 'The Air Force 1 offers stylish design with white and everyday comfort.',
    colors: ['white'],
    price: 147,
    gender: 'both',
    src: '/nike-e-commerce/assets/img/U-Air-Force-1-white.webp',
    id: 'air-force-1'
  },
  {
    name: 'Air Jordan 12',
    description: 'The Air Jordan 12 offers stylish design with white, blue and everyday comfort.',
    colors: ['white', 'babyblue'],
    price: 192,
    gender: 'both',
    src: '/nike-e-commerce/assets/img/U-AIR-JORDAN-12-RETRO-white-blue.avif',
    id: 'air-jordan-12'
  },
  {
    name: 'Air Jordan 4',
    description: 'The Air Jordan 4 offers stylish design with beige, white and everyday comfort.',
    colors: ['beige', 'white'],
    price: 185,
    gender: 'both',
    src: '/nike-e-commerce/assets/img/U-AIR-JORDAN-4-RETRO-beige-white.avif',
    id: 'air-jordan-4'
  },
  {
    name: 'Air Max Plus G',
    description: 'The Air Max Plus G offers stylish design with blue and everyday comfort.',
    colors: ['blue','gray'],
    price: 163,
    gender: 'both',
    src: '/nike-e-commerce/assets/img/U-AIR-MAX-PLUS-G-blue.avif',
    id: 'air-max-plus-g'
  },
  {
    name: "Air Pegasus '89",
    description: "The Air Pegasus '89 offers stylish design with pruple, black and everyday comfort.",
    colors: ['pruple', 'black'],
    price: 129,
    gender: 'both',
    src: "/nike-e-commerce/assets/img/U-AIR-PEGASUS-'89-pruple-black.avif",
    id: "air-pegasus-'89"
  },
  {
    name: 'Dunk Low',
    description: 'The Dunk Low offers stylish design with black, blue, purple and everyday comfort.',
    colors: ['black', 'blue', 'purple'],
    price: 174,
    gender: 'both',
    src: '/nike-e-commerce/assets/img/U-DUNK-LOW-RETRO-black-blue-purple.avif',
    id: 'dunk-low'
  },
  {
    name: 'Dunk Low',
    description: 'The Dunk Low offers stylish design with beige, white and everyday comfort.',
    colors: ['beige', 'white'],
    price: 168,
    gender: 'both',
    src: '/nike-e-commerce/assets/img/U-DUNK-LOW-RETRO-SE-beige-white.avif',
    id: 'dunk-low'
  },
  {
    name: 'Zoom Vomero 5',
    description: 'The Zoom Vomero 5 offers stylish design with white and everyday comfort.',
    colors: ['white'],
    price: 141,
    gender: 'both',
    src: '/nike-e-commerce/assets/img/U-ZOOM-VOMERO-5-white.avif',
    id: 'zoom-vomero-5'
  },
  {
    name: 'Air Force 1',
    description: 'The Air Force 1 offers stylish design with pink, babyblue, yellow and everyday comfort.',
    colors: ['pink', 'babyblue', 'yellow'],
    price: 158,
    gender: 'women',
    src: '/nike-e-commerce/assets/img/W-Air-Force-1-Shadow-pink-babyBlue-yellow-girl.webp',
    id: 'air-force-1'
  },
  {
    name: 'Air Jordan 3',
    description: 'The Air Jordan 3 offers stylish design with white, yellow, babyblue and everyday comfort.',
    colors: ['white', 'yellow', 'babyblue'],
    price: 183,
    gender: 'women',
    src: '/nike-e-commerce/assets/img/W-AIR-JORDAN-3-RETRO-white-yellow-babyBlue.avif',
    id: 'air-jordan-3'
  },
  {
    name: 'Air Max 90',
    description: 'The Air Max 90 offers stylish design with black, beige, white and everyday comfort.',
    colors: ['black', 'beige', 'white'],
    price: 149,
    gender: 'women',
    src: '/nike-e-commerce/assets/img/W-AIR-MAX-90-black-beige-white.avif',
    id: 'air-max-90-2'
  },
  {
    name: 'Air Zoom Pegasus 41',
    description: 'The Air Zoom Pegasus 41 offers stylish design with pink, black, orange and everyday comfort.',
    colors: ['pink', 'black', 'orange'],
    price: 136,
    gender: 'women',
    src: '/nike-e-commerce/assets/img/W-AIR-ZOOM-PEGASUS-41-pink-black-orange.avif',
    id: 'air-zoom-pegasus-41'
  },
  {
    name: 'Dunk Low',
    description: 'The Dunk Low offers stylish design with pink, purple and everyday comfort.',
    colors: ['pink', 'purple'],
    price: 171,
    gender: 'women',
    src: '/nike-e-commerce/assets/img/W-DUNK-LOW-pink-purple.avif',
    id: 'dunk-low'
  },
  {
    name: 'Metcon 10',
    description: 'The Metcon 10 offers stylish design with red and everyday comfort.',
    colors: ['red'],
    price: 102,
    gender: 'women',
    src: '/nike-e-commerce/assets/img/W-METCON-10-red.avif',
    id: 'metcon-10'
  },
  {
    name: 'P 6000',
    description: 'The P 6000 offers stylish design with silver, pink and everyday comfort.',
    colors: ['silver', 'pink'],
    price: 118,
    gender: 'women',
    src: '/nike-e-commerce/assets/img/W-P-6000-silver-pink.avif',
    id: 'p-6000'
  },
  {
    name: 'Pegasus Premium',
    description: 'The Pegasus Premium offers stylish design with pink and everyday comfort.',
    colors: ['pink'],
    price: 127,
    gender: 'women',
    src: '/nike-e-commerce/assets/img/W-PEGASUS-PREMIUM-pink.avif',
    id: 'pegasus-premium'
  }
]

export const bestShoes = shoes.slice(0, 4)

const COLOR_MAP: Record<string, { name: string; css: string }> = {
  white: { name: 'White', css: '#ffffff' },
  blue: { name: 'Blue', css: '#2563eb' },
  beige: { name: 'Beige', css: '#f7f7ad' },
  black: { name: 'Black', css: '#000000' },
  pink: { name: 'Pink', css: '#f280bc' },
  babyblue: { name: 'Baby Blue', css: '#89cff0' },
  yellow: { name: 'Yellow', css: '#facc15' },
  purple: { name: 'Purple', css: '#9333ea' },
  orange: { name: 'Orange', css: '#fb923c' },
  silver: { name: 'Silver', css: '#c0c0c0' },
  red: { name: 'Red', css: '#dc2626' },
  green: { name: 'Green', css: '#17bf55' },
  gray: { name: 'Gray', css: '#6b7280' },
  neongreen: { name: 'Neon Green', css: '#39ff14' },
}

export const colors = Array.from(new Set(shoes.flatMap(shoe => shoe.colors))).map(color => COLOR_MAP[color]?.css || color)
export const getColor = (color: string) => COLOR_MAP[color]?.css || color

export default shoes

