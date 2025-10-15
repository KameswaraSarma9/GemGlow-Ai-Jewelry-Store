import { Jewelry, StyleQuestion, BackgroundEnvironment } from './types';

// NOTE: These image paths assume you have a `public/images` directory
// with corresponding .png files.
export const JEWELRY_ITEMS: Jewelry[] = [
  {
    id: 'celestial-diamond-necklace',
    name: 'Celestial Diamond Necklace',
    imageUrl: 'https://images.unsplash.com/photo-1611652033959-8a39874a1115?w=800',
    price: 45000,
    description: 'A stunning necklace featuring a constellation of brilliant-cut diamonds on a delicate white gold chain, perfect for an elegant evening.',
    videoUrl: 'https://videos.pexels.com/video-files/5867490/5867490-hd_720_1366_25fps.mp4',
    imageSequence: [
        'https://images.unsplash.com/photo-1611652033959-8a39874a1115?w=400&q=80',
        'https://images.unsplash.com/photo-1610384104075-e8344c8319b2?w=400&q=80',
        'https://images.unsplash.com/photo-1611652032280-5a3966b963a3?w=400&q=80',
        'https://images.unsplash.com/photo-1599335520967-b1b365851214?w=400&q=80',
        'https://images.unsplash.com/photo-1611652033939-a4969246b6a3?w=400&q=80',
        'https://images.unsplash.com/photo-1610384104022-b5b2494a8e2b?w=400&q=80',
    ]
  },
  {
    id: 'emerald-empress-earrings',
    name: 'Emerald Empress Earrings',
    imageUrl: 'https://images.unsplash.com/photo-1617038220319-c5a0cfcf3c83?w=800',
    price: 32000,
    description: 'Exquisite drop earrings with vibrant, pear-cut emeralds, surrounded by a halo of sparkling micro-pavé diamonds.',
    videoUrl: 'https://videos.pexels.com/video-files/5406354/5406354-hd_720_1366_25fps.mp4'
  },
  {
    id: 'sapphire-serenity-ring',
    name: 'Sapphire Serenity Ring',
    imageUrl: 'https://images.unsplash.com/photo-1605646453139-8db636e09214?w=800',
    price: 58000,
    description: 'A breathtaking ring centered with a deep blue, oval-cut sapphire, flanked by two trillion-cut diamonds on a platinum band.',
    videoUrl: 'https://videos.pexels.com/video-files/5965440/5965440-hd_720_1366_25fps.mp4'
  },
  {
    id: 'bohemian-gold-bracelet',
    name: 'Bohemian Gold Bracelet',
    imageUrl: 'https://images.unsplash.com/photo-1611591437134-4b5a3c633a92?w=800',
    price: 19500,
    description: 'A chic and stylish cuff bracelet crafted from hammered 18k gold, perfect for a sophisticated, modern look.',
    videoUrl: 'https://videos.pexels.com/video-files/8565745/8565745-hd_720_1366_25fps.mp4'
  },
  {
    id: 'ruby-radiance-studs',
    name: 'Ruby Radiance Studs',
    imageUrl: 'https://images.unsplash.com/photo-1593042723996-03f211516a7e?w=800',
    price: 25000,
    description: 'Classic and fiery round-cut ruby stud earrings set in a warm rose gold four-prong setting.',
    videoUrl: 'https://videos.pexels.com/video-files/5764121/5764121-hd_720_1366_25fps.mp4'
  },
  {
    id: 'pearl-purity-pendant',
    name: 'Pearl Purity Pendant',
    imageUrl: 'https://images.unsplash.com/photo-1588444968369-a88710a76a88?w=800',
    price: 15000,
    description: 'A single, luminous freshwater pearl suspended from a simple and elegant sterling silver chain.',
    videoUrl: 'https://videos.pexels.com/video-files/7516801/7516801-hd_1280_720_25fps.mp4'
  }
];

export const VIRTUAL_TRY_ON_MESSAGES: string[] = [
    "Polishing the gemstones...",
    "Consulting our AI stylist...",
    "Adjusting the lighting...",
    "Finding your perfect angle...",
    "Adding the final sparkle...",
    "Revealing your new look...",
];

export const STYLE_QUESTIONS: StyleQuestion[] = [
  {
    question: "What's the occasion?",
    options: ["Everyday Wear", "Formal Gala", "Office Chic", "Casual Weekend"],
  },
  {
    question: "Which metal tone do you prefer?",
    options: ["Yellow Gold", "White Gold / Platinum", "Rose Gold", "Silver Tones"],
  },
  {
    question: "Describe your personal style in one word.",
    options: ["Minimalist", "Bold & Dramatic", "Classic & Timeless", "Bohemian & Artsy"],
  },
];

export const LOADING_MESSAGES: string[] = [
    "Analyzing your style profile...",
    "Curating your personal collection...",
    "Finding pieces that match your vibe...",
    "Unearthing hidden gems...",
    "Our AI is working its magic...",
];

export const FULL_LOOK_MESSAGES: string[] = [
    "Our AI stylist is analyzing your look...",
    "Designing your complete look...",
    "Selecting the perfect complementary outfit...",
    "Our AI is dressing you for the occasion...",
    "Generating your new fashion portrait...",
    "Stitching the final details...",
];

export const BACKGROUND_ENVIRONMENTS: BackgroundEnvironment[] = [
    {
        id: 'studio-gray',
        name: 'Studio Gray',
        imageUrl: 'https://images.unsplash.com/photo-1598192133454-3944722512b7?w=800&q=80'
    },
    {
        id: 'elegant-ballroom',
        name: 'Elegant Ballroom',
        imageUrl: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&q=80'
    },
    {
        id: 'art-gallery',
        name: 'Art Gallery',
        imageUrl: 'https://images.unsplash.com/photo-1543336399-fff22538779b?w=800&q=80'
    },
    {
        id: 'beach-sunset',
        name: 'Beach Sunset',
        imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723a996f6ea?w=800&q=80'
    },
    {
        id: 'city-nightscape',
        name: 'City Nightscape',
        imageUrl: 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?w=800&q=80'
    },
];