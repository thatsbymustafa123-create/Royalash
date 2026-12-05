import { BRAND_ASSETS } from '../config/assets';

export type FragranceFamily = 'Woody' | 'Floral' | 'Oriental' | 'Fresh' | 'Gourmand';

export interface ProductSizeOption {
  label: string;
  volumeMl: number;
  price: number;
}

export interface Product {
  id: string;
  name: string;
  edition: string;
  image: string;
  imageAlt: string;
  price: number;
  shortDescription: string;
  editorialNote: string;
  family: FragranceFamily;
  concentration: string;
  topNotes: string[];
  middleNotes: string[];
  baseNotes: string[];
  sizes: ProductSizeOption[];
  featured: boolean;
  /** Surface tone hint for consistent visual pairing in the horizontal stage */
  stageAccent: string;
}

/**
 * Editable ROYALASH Fragrance Catalog
 *
 * Each product is paired 1-to-1 with its official supplied studio photograph.
 * Fragrance titles, pricing, and olfactory notes are cleanly structured below
 * so copy or future releases can be updated in one place.
 */
export const PRODUCTS: Product[] = [
  {
    id: 'noir-sovereign',
    name: 'Noir Sovereign',
    edition: 'Matte Black Edition',
    image: BRAND_ASSETS.products.noirSovereign,
    imageAlt:
      'ROYALASH Noir Sovereign matte black square perfume bottle beside its black presentation box',
    price: 245,
    shortDescription:
      'Smoked resin, dark cardamom, and velvety amber anchored in quiet shadow.',
    editorialNote:
      'Housed in matte obsidian-toned glass, Noir Sovereign opens with warm spice before settling into a dry, resinous trail designed for evening stillness.',
    family: 'Oriental',
    concentration: 'Extrait de Parfum',
    topNotes: ['Black Cardamom', 'Bergamot Peel', 'Incense Smoke'],
    middleNotes: ['Labdanum Resin', 'Smoked Violet', 'Suede Accord'],
    baseNotes: ['Dark Amber', 'Guaiac Wood', 'Benzoin'],
    sizes: [
      { label: '50 ml', volumeMl: 50, price: 245 },
      { label: '100 ml', volumeMl: 100, price: 340 },
    ],
    featured: true,
    stageAccent: '#D9CCB8',
  },
  {
    id: 'ambre-lumiere',
    name: 'Ambre Lumière',
    edition: 'Golden Reserve',
    image: BRAND_ASSETS.products.ambreLumiere,
    imageAlt:
      'ROYALASH Ambre Lumière clear glass cylinder perfume bottle filled with golden amber fragrance and brushed bronze cap',
    price: 215,
    shortDescription:
      'Saffron warmth, golden honeyed resin, and toasted tonka folded into soft musk.',
    editorialNote:
      'Luminous without excess sweetness, Ambre Lumière captures late-afternoon warmth across smooth stone, balancing saffron spice with creamy resin.',
    family: 'Gourmand',
    concentration: 'Eau de Parfum',
    topNotes: ['Saffron Thread', 'Bitter Orange', 'Pink Pepper'],
    middleNotes: ['Warm Honey', 'Iris Butter', 'Myrrh'],
    baseNotes: ['Tonka Bean', 'Golden Musk', 'Madagascar Vanilla'],
    sizes: [
      { label: '50 ml', volumeMl: 50, price: 215 },
      { label: '100 ml', volumeMl: 100, price: 295 },
    ],
    featured: true,
    stageAccent: '#D9CCB8',
  },
  {
    id: 'bois-d-ombre',
    name: "Bois d'Ombre",
    edition: 'Sculpted Timber',
    image: BRAND_ASSETS.products.boisDOmbre,
    imageAlt:
      "ROYALASH Bois d'Ombre crystal clear perfume bottle with sculpted oak wood cap resting against weathered driftwood",
    price: 225,
    shortDescription:
      'Dry Atlas cedar, weathered driftwood, and crisp vetiver grounded in calm.',
    editorialNote:
      "Crowned with natural grained wood, Bois d'Ombre explores stillness and texture—dry timber warmed by sunlight and tempered by mineral air.",
    family: 'Woody',
    concentration: 'Eau de Parfum',
    topNotes: ['White Pepper', 'Juniper Berry', 'Elemi'],
    middleNotes: ['Atlas Cedar', 'Driftwood Accord', 'Cypress'],
    baseNotes: ['Haitian Vetiver', 'Oakmoss', 'Dry Sandalwood'],
    sizes: [
      { label: '50 ml', volumeMl: 50, price: 225 },
      { label: '100 ml', volumeMl: 100, price: 310 },
    ],
    featured: false,
    stageAccent: '#D9CCB8',
  },
  {
    id: 'obsidian-mist',
    name: 'Obsidian Mist',
    edition: 'Mineral Noir',
    image: BRAND_ASSETS.products.obsidianMist,
    imageAlt:
      'ROYALASH Obsidian Mist faceted smoked glass perfume bottle framed between dark sculpted basalt stones',
    price: 230,
    shortDescription:
      'Crushed bergamot, cool mineral slate, and smoked tea emerging from dark stone.',
    editorialNote:
      'Suspended between clarity and depth, Obsidian Mist pairs crisp citrus leaf and cold rain-wet stone with an understated, lingering woody veil.',
    family: 'Fresh',
    concentration: 'Eau de Parfum',
    topNotes: ['Crushed Bergamot', 'Cold Mineral Accord', 'Black Fig Leaf'],
    middleNotes: ['Black Tea', 'Clary Sage', 'Iris Root'],
    baseNotes: ['Smoked Cedar', 'Ambroxan', 'Vetiver Root'],
    sizes: [
      { label: '50 ml', volumeMl: 50, price: 230 },
      { label: '100 ml', volumeMl: 100, price: 315 },
    ],
    featured: true,
    stageAccent: '#AAAEB2',
  },
  {
    id: 'iris-nocturne',
    name: 'Iris Nocturne',
    edition: 'Velvet Iris Edition',
    image: BRAND_ASSETS.products.irisNocturne,
    imageAlt:
      'ROYALASH Iris Nocturne smoked violet glass perfume bottle on pale travertine stone beside a dark iris blossom',
    price: 235,
    shortDescription:
      'Smoked violet petals, powdered iris butter, and warm cashmere musk in quiet bloom.',
    editorialNote:
      'Composed around nocturnal iris and velvet violet, Iris Nocturne reimagines floral perfumery with mineral restraint and understated warmth.',
    family: 'Floral',
    concentration: 'Eau de Parfum',
    topNotes: ['Violet Leaf', 'Pink Pepper', 'Bergamot Mist'],
    middleNotes: ['Orris Butter', 'Dark Iris', 'Smoked Rose'],
    baseNotes: ['Cashmere Musk', 'White Cedar', 'Ambergris Accord'],
    sizes: [
      { label: '50 ml', volumeMl: 50, price: 235 },
      { label: '100 ml', volumeMl: 100, price: 325 },
    ],
    featured: false,
    stageAccent: '#D9CCB8',
  },
];

export interface FragranceFamilyProfile {
  family: FragranceFamily;
  subtitle: string;
  mood: string;
  description: string;
  keyAccords: string[];
}

export const FRAGRANCE_FAMILIES: FragranceFamilyProfile[] = [
  {
    family: 'Woody',
    subtitle: 'Architectural & Grounded',
    mood: 'Stillness, grain, warm timber',
    description:
      'Built on dry cedarwood, vetiver roots, and tactile resinous bark that wear close to the skin with quiet authority.',
    keyAccords: ['Atlas Cedar', 'Driftwood', 'Haitian Vetiver'],
  },
  {
    family: 'Floral',
    subtitle: 'Velvet & Luminous',
    mood: 'Dusk petals, powdered iris, quiet grace',
    description:
      'Refined botanical heart notes where smoked violet and iris butter reveal depth rather than overt sweetness.',
    keyAccords: ['Smoked Violet', 'Iris Butter', 'White Blossom'],
  },
  {
    family: 'Oriental',
    subtitle: 'Resinous & Nocturnal',
    mood: 'Shadow, spice, lingering amber',
    description:
      'Rich compositions anchored by labdanum, black cardamom, and dark amber that unfold gradually across evening hours.',
    keyAccords: ['Labdanum', 'Black Cardamom', 'Dark Amber'],
  },
  {
    family: 'Fresh',
    subtitle: 'Mineral & Crisp',
    mood: 'Cold air, wet stone, crushed leaf',
    description:
      'Clean, atmospheric clarity shaped by bergamot zest, green fig leaf, and rain-washed mineral accords.',
    keyAccords: ['Crushed Bergamot', 'Mineral Slate', 'Fig Leaf'],
  },
  {
    family: 'Gourmand',
    subtitle: 'Warm & Textured',
    mood: 'Golden warmth, toasted spice, skin musk',
    description:
      'Understated edible warmth balancing saffron, golden honeyed resin, and dry Madagascar vanilla without excess.',
    keyAccords: ['Warm Honey', 'Tonka Bean', 'Saffron Thread'],
  },
];
