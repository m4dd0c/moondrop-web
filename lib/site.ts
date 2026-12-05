export const SITE_NAME = "Moodrop";
export const SITE_TITLE = "Moodrop — Your Saved Inspiration, Your Wallpaper";
export const SITE_DESCRIPTION =
  "Turn your favorite Pinterest Pins into automatically rotating phone wallpapers with Moodrop.";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://moodrop.app");

export const SUPPORT_EMAIL = "behindthebars.dhh@gmail.com";

export const PINTEREST_DISCLAIMER =
  "Moodrop is an independent application and is not affiliated with, endorsed by, or sponsored by Pinterest.";

export interface WallpaperShowcaseItem {
  id: string;
  boardName: string;
  styleTag: string;
  caption: string;
  intervalLabel: string;
  imageSrc: string;
  imageAlt: string;
  clockTime: string;
  clockDate: string;
}

export const WALLPAPER_SHOWCASE: WallpaperShowcaseItem[] = [
  {
    id: "architecture",
    boardName: "Travertine & Sun",
    styleTag: "Architectural",
    caption: "Warm limestone arches and morning light shadows.",
    intervalLabel: "Every 6 hours",
    imageSrc: "/images/wallpaper-architecture.jpg",
    imageAlt:
      "Sunlit travertine stone archways with warm cream, sand, and terracotta morning shadows",
    clockTime: "08:42",
    clockDate: "Saturday, Dec 5",
  },
  {
    id: "botanical",
    boardName: "Quiet Ceramics",
    styleTag: "Warm Still Life",
    caption: "Dried botanical stems against textured plaster walls.",
    intervalLabel: "Every 12 hours",
    imageSrc: "/images/wallpaper-botanical.jpg",
    imageAlt:
      "Handmade speckled stoneware vessel holding dried botanical branches in dappled afternoon light",
    clockTime: "15:18",
    clockDate: "Sunday, Dec 6",
  },
  {
    id: "coastal",
    boardName: "Aegean Horizon",
    styleTag: "Editorial Travel",
    caption: "Golden-hour sea reflections framed by weathered stone.",
    intervalLabel: "Daily at sunrise",
    imageSrc: "/images/wallpaper-coastal.jpg",
    imageAlt:
      "Calm ocean horizon at golden hour framed by a weathered coastal stone archway",
    clockTime: "18:05",
    clockDate: "Monday, Dec 7",
  },
  {
    id: "abstract",
    boardName: "Tactile Forms",
    styleTag: "Sculptural Relief",
    caption: "Layered paper and clay waves in ivory and terracotta.",
    intervalLabel: "Every 4 hours",
    imageSrc: "/images/wallpaper-abstract.jpg",
    imageAlt:
      "Abstract layered paper and plaster sculptural curves in ivory, umber, and terracotta",
    clockTime: "21:30",
    clockDate: "Tuesday, Dec 8",
  },
];
