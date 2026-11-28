export type AreaId =
  | 'tilkamanjhi'
  | 'adampur'
  | 'barari'
  | 'zero-mile'
  | 'jicho-bypass'
  | 'mundichak'
  | 'sabour'
  | 'jagdishpur';

export type NavTab =
  | 'home'
  | 'plots'
  | 'top-areas'
  | 'developments'
  | 'compare'
  | 'advisory'
  | 'guides'
  | 'contact';

export interface AreaInfo {
  id: AreaId;
  name: string;
  tagline: string;
  growthLabel: string;
  growthTier: 'Very High Growth' | 'High Growth' | 'Prime Core' | 'High Upside';
  priceRangeSqFt: string;
  priceRangeKatha: string;
  growthStars: number;
  infraStars: number;
  connectivityStars: number;
  bestFor: string;
  landmarks: string[];
  corridorNote: string;
  illustrationVariant: AreaId;
}

export interface PlotProject {
  id: string;
  name: string;
  areaId: AreaId;
  areaName: string;
  locationDetail: string;
  sizeLabel: string;
  kathaLabel: string;
  priceLabel: string;
  priceNumericLakhs: number;
  sizeNumericSqFt: number;
  statusLabel: 'Registry Ready' | 'Dakhil-Kharij Ready' | 'Pakke Kagaz Verified';
  verified: boolean;
  facing: string;
  roadWidth: string;
  highlights: string[];
  description: string;
  illustrationVariant: AreaId;
}

export interface GuideItem {
  id: string;
  title: string;
  category: string;
  readTime: string;
  summary: string;
  checklist: string[];
}

export interface DevelopmentCorridor {
  id: string;
  title: string;
  corridor: string;
  impactAreas: string[];
  status: 'Operational' | 'Under Construction' | 'Expanding';
  summary: string;
}

export interface SearchFilterState {
  area: AreaId | 'all';
  budget: 'all' | 'under-25' | '25-50' | '50-100' | '100-plus';
  size: 'all' | 'up-to-720' | '720-1080' | '1080-plus';
  verifiedOnly: boolean;
}
