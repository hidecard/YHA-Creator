
export type Platform = 'Facebook' | 'TikTok' | 'Ads' | 'Blog' | 'Instagram';

export type ContentType = 'Post' | 'Caption' | 'Script' | 'Article' | 'Carousel';

export type Tone = 'Fun' | 'Formal' | 'Sales' | 'Friendly' | 'Professional' | 'Slang';

export type Length = 'Short' | 'Medium' | 'Long';

export type LocalContext = 'General' | 'Promotion' | 'Seasonal' | 'Holiday' | 'Trending';

export interface DesignIdea {
  concept: string;
  colorPalette: string[]; // Hex codes
  imagery: string;
  typography: string;
  layout: string;
  steps: string[]; // Actionable steps for a designer
}

export interface GeneratedContent {
  id: string;
  platform: Platform;
  type: ContentType;
  tone: Tone;
  topic: string;
  text: string;
  designIdea: DesignIdea;
  timestamp: number;
  variants?: { platform: string; text: string }[];
}

export interface ContentConfig {
  platform: Platform;
  type: ContentType;
  tone: Tone;
  length: Length;
  topic: string;
  keywords?: string;
  targetAudience?: string;
  localContext?: LocalContext;
  generateVariants?: boolean;
}
