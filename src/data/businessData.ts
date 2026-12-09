export interface MenuItem {
  id: string;
  name: string;
  category: "Signature Cakes" | "Pastries & Small Chops";
  image: string;
  description: string;
}

export interface SurprisePackage {
  id: string;
  name: string;
  description: string;
  idealFor: string;
}

export interface GalleryPhoto {
  src: string;
  caption: string;
}

export const BUSINESS_INFO = {
  name: 'Awesome Cakes "N" More',
  handle: "@awesomecakesnmore",
  primaryPhone: "08168802266",
  secondaryPhone: "08155847812",
  primaryWhatsApp: "2348168802266",
  secondaryWhatsApp: "2348155847812",
  instagramUrl: "https://www.instagram.com/awesomecakes_n_more/",
  facebookUrl: "https://facebook.com/awesomecakesnmore",
};

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "vanilla",
    name: "Vanilla Cake",
    category: "Signature Cakes",
    image: "/images/vanilla-cake.jpg",
    description: "Soft, moist vanilla sponge finished in silky buttercream.",
  },
  {
    id: "red-velvet",
    name: "Red Velvet Cake",
    category: "Signature Cakes",
    image: "/images/red-velvet.jpg",
    description: "Rich crimson velvet layers paired with cream cheese frosting.",
  },
  {
    id: "birthday-cake",
    name: "Custom Birthday Cakes",
    category: "Signature Cakes",
    image: "/images/birthday-cake.jpg",
    description: "Bespoke tiered & themed birthday cakes crafted to your colors.",
  },
  {
    id: "wedding-anniversary",
    name: "Wedding & Anniversary Cakes",
    category: "Signature Cakes",
    image: "/images/wedding-cake.jpg",
    description: "Elegant multi-tier celebration cakes with fondant or buttercream.",
  },
  {
    id: "banana-bread",
    name: "Banana Bread & Loaf Cakes",
    category: "Signature Cakes",
    image: "/images/banana-bread.jpg",
    description: "Moist, rich banana bread loaves and tea-time cake slices.",
  },
  {
    id: "chin-chin",
    name: "Crunchy Chin-chin & Puff-Puff",
    category: "Pastries & Small Chops",
    image: "/images/chin-chin.jpg",
    description: "Crunchy golden chin-chin and fluffy, warm puff-puff bites.",
  },
  {
    id: "party-platters",
    name: "Event Small Chops Platters",
    category: "Pastries & Small Chops",
    image: "/images/partyplatters.jpg",
    description: "Party-ready trays with samosas, spring rolls, puff-puff & chops.",
  },
  {
    id: "anniversary-special",
    name: "Luxury Celebration Cakes",
    category: "Signature Cakes",
    image: "/images/anniversary-cake.jpg",
    description: "Custom luxury designs for milestones, bridal showers & VIPs.",
  },
];

export const TRAINING_PROGRAM = {
  title: "10-Weeks Onsite Baking & Cake Decorating Training",
  level: "Beginners / Intermediate Class",
  dates: "11th Jan – 20th Mar 2027",
  earlyBirdPrice: "₦150,000",
  earlyBirdDeadline: "29th December, 2026",
  standardPrice: "₦200,000",
  notes: [
    "Ingredients for practicals are to be provided by the student.",
    "Certificate will be issued to each student after training.",
  ],
  curriculum: {
    baking: [
      "Vanilla Cake",
      "Chocolate Cake",
      "Velvet Cake",
      "Strawberry Cake",
      "Coconut Cake",
      "Carrot Cake",
      "Fruit Cake",
      "Banana Bread Cake",
      "Cookies and Cream Cake",
    ],
    decorating: [
      "Basic fondant technique, royal icing, mild work & stencilling",
      "American Buttercream",
      "Whipped cream frosting",
      "Piping technique",
      "Cake levelling and trimming",
      "Tips to achieving sharp edges",
    ],
    pastries: [
      "Chin-chin",
      "Meat/Chicken Pie",
      "Doughnut",
      "Egg Roll",
      "Fish/Sausage Roll",
      "Puff-Puff",
      "Golden Buns",
      "Small Chops",
    ],
  },
};

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    src: "/images/training-1.jpg",
    caption: "Hands-on cake decorating & piping session",
  },
  {
    src: "/images/training-2.jpg",
    caption: "Students mastering sharp edges & buttercream finishes",
  },
  {
    src: "/images/cake-work-1.jpg",
    caption: "Custom tiered celebration cake showcase",
  },
  {
    src: "/images/partyplatters.jpg",
    caption: "Freshly baked pastries & party platters",
  },
];

export const SURPRISE_PACKAGES: SurprisePackage[] = [
  {
    id: "classic-sweet",
    name: "Sweet Celebration Box",
    description:
      "Custom 6-inch celebration cake, foil helium balloons, personalized greeting card, and mini chops box.",
    idealFor: "Birthdays & Appreciations",
  },
  {
    id: "royal-surprise",
    name: "Royal Surprise Experience",
    description:
      "Two-tier bespoke cake, luxury gift hamper, balloon bouquet, sparkling wine, and coordinated doorstep delivery.",
    idealFor: "Milestones & Anniversaries",
  },
  {
    id: "grand-event",
    name: "Grand Surprise & Event Setup",
    description:
      "Full room/venue balloon & backdrop styling, custom centerpiece cake, small chops catering platter, and live trumpeter/saxophonist coordination.",
    idealFor: "Proposals, VIP Birthdays & Bridal Showers",
  },
];

export function buildWhatsAppLink(phone: string, message: string): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}