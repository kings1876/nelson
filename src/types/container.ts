export type ContainerSize = '20ft' | '40ft';
export type ContainerCondition = 'New' | 'Used' | 'One-Trip';
export type ContainerType = 'Dry Van' | 'Refrigerated' | 'Open Top';

export interface ContainerProduct {
  id: string;
  title: string;
  size: ContainerSize;
  condition: ContainerCondition;
  type: ContainerType;
  priceRange: string;
  basePrice: number;
  dimensionsExt: string;
  dimensionsInt: string;
  weightCapacity: string;
  tareWeight: string;
  cubicCapacity: string;
  flooring: string;
  gradeSummary: string;
  image: string;
  featured?: boolean;
  isCustomOffice?: boolean;
  highlights: string[];
}

export interface QuoteItem {
  containerId: string;
  title: string;
  priceRange: string;
  quantity: number;
}

export interface UsHub {
  id: string;
  city: string;
  state: string;
  portName: string;
  address: string;
  dispatchTime: string;
  coverageRadius: string;
  stockCount: string;
  x: number;
  y: number;
}

export interface ModificationService {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  specs: string[];
  turnaround: string;
  startingPrice: string;
  image: string;
}

export interface TrustpilotReview {
  id: string;
  author: string;
  role: string;
  company: string;
  location: string;
  category: 'Delivery' | 'Used Units' | 'Modifications';
  unitPurchased: string;
  date: string;
  rating: number;
  headline: string;
  quote: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export type ReeferPartCategory =
  | 'Compressors'
  | 'Controllers & Displays'
  | 'Sensors & Switches'
  | 'Electrical & Fans';

export interface ReeferPart {
  id: string;
  title: string;
  category: ReeferPartCategory;
  description: string;
  image: string;
}

export type BuildGroup = '20 ft Homes' | '40 ft Homes' | 'Multi-Unit Homes' | 'Offices' | 'Commercial';

export interface ContainerBuild {
  id: string;
  title: string;
  group: BuildGroup;
  kind: string;
  fromPrice: number | null;
  bedrooms?: string;
  sleeps?: number;
  description: string;
  image: string;
}
