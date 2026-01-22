
import React from 'react';
import { Platform, ContentType, Tone, Length, LocalContext } from './types';

export const PLATFORMS: { value: Platform; icon: React.ReactNode; label: string }[] = [
  { label: 'Facebook | ဖေ့စ်ဘွတ်ခ်', value: 'Facebook', icon: <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/></svg> },
  { label: 'TikTok | တစ်တော့ခ်', value: 'TikTok', icon: <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.17-2.86-.6-4.12-1.31a8.13 8.13 0 01-1.89-1.47v6.3c0 1.95-.57 3.91-1.78 5.43-1.46 1.83-3.84 2.82-6.13 2.49-2.32-.32-4.41-1.95-5.26-4.15a8.17 8.17 0 01-.48-3.05c.01-2.02.77-4.04 2.18-5.49 1.47-1.52 3.6-2.34 5.69-2.18.23.02.46.04.68.08V8.16c-.95-.31-2.03-.31-2.98.02-1.44.5-2.54 1.7-2.81 3.2-.21 1.16-.01 2.39.55 3.4 1.14 2.05 4.02 2.65 5.86 1.17 1.1-.9 1.48-2.39 1.41-3.79V.02z"/></svg> },
  { label: 'Ads | ကြော်ငြာများ', value: 'Ads', icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z"/></svg> },
  { label: 'Instagram | အင်စတာဂရမ်', value: 'Instagram', icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5zm10 5a1 1 0 100-2 1 1 0 000 2zM12 16a4 4 0 100-8 4 4 0 000 8z"/></svg> },
];

export const CONTENT_TYPES_LABELS: Record<ContentType, string> = {
  'Post': 'Post | ပို့စ်',
  'Caption': 'Caption | စာတန်း',
  'Script': 'Script | ဗီဒီယို ဇာတ်ညွှန်း',
  'Article': 'Article | ဆောင်းပါး',
  'Carousel': 'Carousel | ပုံအစီအရင်'
};

export const CONTENT_TYPES: ContentType[] = ['Post', 'Caption', 'Script', 'Article', 'Carousel'];

export const TONES: { value: Tone; label: string; description: string; icon: React.ReactNode; color: string }[] = [
  { 
    value: 'Fun', 
    label: 'Fun & Playful | ပျော်ရွှင်စရာ', 
    description: 'Great for engagement | လူအများ စိတ်ဝင်စားမှုရစေရန်',
    color: 'bg-yellow-500/10 border-yellow-500/50 text-yellow-400',
    icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
  },
  { 
    value: 'Formal', 
    label: 'Formal | တရားဝင်', 
    description: 'Business communications | စီးပွားရေး ဆက်သွယ်မှုများအတွက်',
    color: 'bg-blue-500/10 border-blue-500/50 text-blue-400',
    icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>
  },
  { 
    value: 'Sales', 
    label: 'Persuasive Sales | အရောင်းမြှင့်တင်ရေး', 
    description: 'Focus on conversion | အရောင်းတက်စေရန် ဆွဲဆောင်မှုရှိသော',
    color: 'bg-emerald-500/10 border-emerald-500/50 text-emerald-400',
    icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/></svg>
  },
  { 
    value: 'Friendly', 
    label: 'Friendly | ရင်းနှီးဖော်ရွေသော', 
    description: 'Personal branding | ကိုယ်ပိုင်အမှတ်တံဆိပ်များအတွက်',
    color: 'bg-pink-500/10 border-pink-500/50 text-pink-400',
    icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>
  },
  { 
    value: 'Professional', 
    label: 'Professional | ကျွမ်းကျင်မှုအပြည့်', 
    description: 'Educational & Authoritative | ပညာပေးဆောင်းပါးများအတွက်',
    color: 'bg-indigo-500/10 border-indigo-500/50 text-indigo-400',
    icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
  },
  { 
    value: 'Slang', 
    label: 'Local Slang | ဒေသတွင်းသုံး စကားများ', 
    description: 'Relatable and Gen-Z focused | ခေတ်မှီလူငယ်များအတွက်',
    color: 'bg-orange-500/10 border-orange-500/50 text-orange-400',
    icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.99 7.99 0 0120 13a7.99 7.99 0 01-2.343 5.657z"/></svg>
  },
];

export const LENGTHS: Length[] = ['Short', 'Medium', 'Long'];

export const LENGTH_LABELS: Record<Length, string> = {
  'Short': 'Short | အကျဉ်း',
  'Medium': 'Medium | အသင့်အတင့်',
  'Long': 'Long | အရှည်'
};

export const LOCAL_CONTEXTS: { value: LocalContext; label: string; description: string }[] = [
  { value: 'General', label: 'General | အထွေထွေ', description: 'Standard day-to-day content' },
  { value: 'Promotion', label: 'Promotion | ပရိုမိုးရှင်း', description: 'Discounts, sales, and special offers' },
  { value: 'Seasonal', label: 'Seasonal | ရာသီအလိုက်', description: 'Rainy season, Summer vibes, etc.' },
  { value: 'Holiday', label: 'Holiday | ရုံးပိတ်ရက်', description: 'Thingyan, Thadingyut, Christmas, etc.' },
  { value: 'Trending', label: 'Trending | ခေတ်စားနေသော', description: 'Meme-based or viral topics' },
];
