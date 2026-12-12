import homeData from "@/data/home.json";
import rawFilmsData from "@/data/films.json";
import rawEventsData from "@/data/events.json";
import rawGalleryData from "@/data/gallery.json";

export interface VitsionFilm {
  slug: string;
  title: string;
  desc: string;
  poster: string;
  director: string;
  link: string;
  banner?: string;
  year?: string;
  certificate?: string;
  duration?: string;
  language?: string;
  genre?: string;
  tags?: string[];
}

export interface VitsionEvent {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  poster: string;
  color: string;
  galleryImages?: string[];
  date?: string;
  participants?: string;
  row?: string;
}

export interface TeamMember {
  id: number;
  name: string;
  role: string;
  initial: string;
  favoriteFilm: string;
  image: string;
}

export function slugifyTitle(title: string): string {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const parsedFilms = rawFilmsData as { row1: Omit<VitsionFilm, "slug">[]; row2: Omit<VitsionFilm, "slug">[] };

export const vitsionFilms: VitsionFilm[] = [...parsedFilms.row1, ...parsedFilms.row2].map((film) => ({
  ...film,
  director: film.director.trim(),
  slug: slugifyTitle(film.title),
}));

export function getFilmBySlug(slug?: string): VitsionFilm | undefined {
  if (!slug) return undefined;
  return vitsionFilms.find((f) => f.slug === slug);
}

export function getExternalFilmUrl(rawLink: string): string {
  const raw = rawLink.trim();
  return /^https?:\/\//i.test(raw) ? raw : `https://${raw.replace(/^\/+/, "")}`;
}

export const vitsionEvents: VitsionEvent[] = rawEventsData as VitsionEvent[];

export function getEventById(id?: string): VitsionEvent | undefined {
  if (!id) return undefined;
  return vitsionEvents.find((ev) => ev.id === id);
}

const MONTH_SHORT = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];

export function parseEventDate(dateStr?: string): {
  day: string;
  month: string;
  year: string;
  formatted: string;
  timestamp: number;
} {
  if (!dateStr) {
    return { day: "--", month: "", year: "", formatted: "", timestamp: 0 };
  }
  const [y, m, d] = dateStr.split("-").map(Number);
  if (!y || !m || !d) {
    return { day: dateStr, month: "", year: "", formatted: dateStr, timestamp: 0 };
  }
  const dt = new Date(y, m - 1, d);
  return {
    day: String(d).padStart(2, "0"),
    month: MONTH_SHORT[m - 1] ?? "",
    year: String(y),
    formatted: dt.toLocaleDateString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
    }),
    timestamp: dt.getTime(),
  };
}

export const facultyCoordinator: TeamMember = {
  id: 0,
  name: "Vineeth Radhakrishnan",
  role: "Faculty Coordinator",
  initial: "V",
  favoriteFilm: "Manichitratazhu",
  image: "/teams/IMG_20250521_114651 - Vineeth Radhakrishnan.webp",
};

export const coreTeamMembers: TeamMember[] = [
  {
    id: 3,
    name: "Gurusreeram",
    role: "Chairperson",
    initial: "G",
    favoriteFilm: "Vinnaithaandi Varuvaayaa",
    image: "/teams/Guru_sreeram.webp",
  },
  {
    id: 4,
    name: "Mohana Ramanan",
    role: "Vice Chairperson",
    initial: "M",
    favoriteFilm: "Ante Sundaraniki",
    image: "/teams/Mohana_Ramanan_D.webp",
  },
  {
    id: 2,
    name: "Rashmi",
    role: "Vice Chairperson",
    initial: "R",
    favoriteFilm: "Hi Nanna",
    image: "/teams/rashmi.webp",
  },
  {
    id: 5,
    name: "Srivathsan",
    role: "Secretary",
    initial: "S",
    favoriteFilm: "Meiyazhagan",
    image: "/teams/Srivathsan.webp",
  },
  {
    id: 1,
    name: "Thanmayya Vinod",
    role: "Joint Secretary",
    initial: "T",
    favoriteFilm: "Black Swan",
    image: "/teams/Thanmayya_Vinod.webp",
  },
];

export interface GalleryStill {
  id: string;
  frameCode: string;
  img: string;
  height: number;
}

// Keep unique gallery assets in order while preserving original data list for full gallery
export const vitsionGalleryStills: GalleryStill[] = (() => {
  const seen = new Set<string>();
  const unique: GalleryStill[] = [];
  for (const item of rawGalleryData as { img: string; height: number }[]) {
    if (seen.has(item.img)) continue;
    seen.add(item.img);
    unique.push({
      id: String(unique.length + 1),
      frameCode: `FRAME ${String(unique.length + 1).padStart(2, "0")}`,
      img: item.img,
      height: item.height,
    });
  }
  return unique;
})();

export const vitsionHomeData = homeData;

export const vitsionBrand = {
  name: "VITSION",
  subName: "Movie Makers Club",
  campus: "VIT Chennai",
  email: "vitsionmoviemakers@gmail.com",
  phone: "+91 98841 44646",
  address: "VIT University, Chennai, Tamil Nadu",
  heroSummary:
    "VITSION Movie Makers Club is VIT Chennai's official filmmaking community, uniting students to create films through storytelling, workshops, collaboration, and campus cinema culture.",
  aboutOverview:
    "VITSION serves as a creative platform where ideas turn into stories and stories into films through hands-on projects, workshops, collaborations, and screenings. The club aims to nurture talent, encourage original storytelling, and build a strong filmmaking culture on campus.",
  vitOverview:
    "For over 15 years, VIT Chennai has built a strong record of academic excellence, offering students the freedom to tailor their education through the Fully Flexible Credit System (FFCS). Supported by state-of-the-art infrastructure and a vibrant student community, VIT Chennai continues to promote holistic development and high academic standards.",
  socials: [
    {
      label: "Instagram",
      handle: "@vitsionmoviemakers",
      href: "https://www.instagram.com/vitsionmoviemakers",
    },
    {
      label: "YouTube",
      handle: "@VITSIONMovieMakers",
      href: "https://www.youtube.com/@VITSIONMovieMakers",
    },
    {
      label: "LinkedIn",
      handle: "VITSION Movie Makers Club",
      href: "https://www.linkedin.com/company/vitsionmoviemakersclub/",
    },
    {
      label: "Letterboxd",
      handle: "letterboxd.com/vitsion",
      href: "https://letterboxd.com/vitsion/",
    },
  ],
};
