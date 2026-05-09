export type Media =
  | { kind: "image"; src: string; alt?: string }
  | { kind: "video"; src: string; poster?: string; alt?: string };

export type Work = {
  id: string;
  slug: string;
  title: string;
  client: string;
  category: string;
  year: string;
  tags: string[];
  cover: Media;
  gallery: Media[];
  accent?: boolean;
};

const img = (src: string, alt?: string): Media => ({ kind: "image", src, alt });
const vid = (src: string, poster?: string, alt?: string): Media => ({
  kind: "video",
  src,
  poster,
  alt,
});

const range = (n: number) => Array.from({ length: n }, (_, i) => i + 1);
const pad = (n: number) => String(n).padStart(2, "0");

const nordElvaImages: Media[] = range(3).map((n) =>
  img(`/works/nord-elva/nord-img-${pad(n)}.webp`, `Nord Elva — ${n}`)
);
const nordElvaVideos: Media[] = range(4).map((n) =>
  vid(
    `/works/nord-elva/nord-${pad(n)}.mp4`,
    `/works/nord-elva/nord-${pad(n)}.jpg`,
    `Nord Elva film — ${n}`
  )
);

const woodyImages: Media[] = range(10).map((n) =>
  img(`/works/woody-perfumes/woody-img-${pad(n)}.webp`, `Woody Perfumes — ${n}`)
);
const woodyVideos: Media[] = range(4).map((n) =>
  vid(
    `/works/woody-perfumes/woody-${pad(n)}.mp4`,
    `/works/woody-perfumes/woody-${pad(n)}.jpg`,
    `Woody Perfumes film — ${n}`
  )
);

const sawalifImages: Media[] = range(10).map((n) =>
  img(`/works/sawalif-donut/sawalif-img-${pad(n)}.webp`, `Sawalif Donut — ${n}`)
);

const ugcVideos: Media[] = range(10).map((n) =>
  vid(
    `/works/ugc-ai-influencers/ugc-${pad(n)}.mp4`,
    `/works/ugc-ai-influencers/ugc-${pad(n)}.jpg`,
    `UGC & AI Influencer — ${n}`
  )
);

const aiVideos: Media[] = range(4).map((n) =>
  vid(
    `/works/ai-videos/ai-${pad(n)}.mp4`,
    `/works/ai-videos/ai-${pad(n)}.jpg`,
    `AI film — ${n}`
  )
);

const educationalVideos: Media[] = range(2).map((n) =>
  vid(
    `/works/educational-content/edu-${pad(n)}.mp4`,
    `/works/educational-content/edu-${pad(n)}.jpg`,
    `Learning series — ${n}`
  )
);

export const works: Work[] = [
  {
    id: "nord-elva",
    slug: "nord-elva",
    title: "Nord Elva",
    client: "Nord Elva Studio",
    category: "Brand · Film",
    year: "2026",
    tags: ["Identity", "Film", "Social"],
    cover: nordElvaImages[1] ?? nordElvaImages[0],
    gallery: [...nordElvaImages, ...nordElvaVideos],
    accent: true,
  },
  {
    id: "woody-perfumes",
    slug: "woody-perfumes",
    title: "Woody Perfumes",
    client: "Woody",
    category: "Brand System · Generative",
    year: "2026",
    tags: ["Identity", "Still Life", "Film"],
    cover: woodyImages[0],
    gallery: [...woodyImages, ...woodyVideos],
  },
  {
    id: "ugc-ai-influencers",
    slug: "ugc-ai-influencers",
    title: "UGC × AI Influencers",
    client: "Multi-brand",
    category: "Campaign · AI Talent",
    year: "2026",
    tags: ["UGC", "AI Talent", "Social"],
    cover: ugcVideos[0],
    gallery: ugcVideos,
  },
  {
    id: "sawalif-donut",
    slug: "sawalif-donut",
    title: "Sawalif Donut",
    client: "Sawalif",
    category: "Social · Brand Feed",
    year: "2025",
    tags: ["Social", "Identity", "Feed"],
    cover: sawalifImages[0],
    gallery: sawalifImages,
  },
  {
    id: "ai-film-reel",
    slug: "ai-film-reel",
    title: "AI Film Reel",
    client: "52hz Studio",
    category: "Film · AI-Assisted",
    year: "2025",
    tags: ["Film", "Generative", "Motion"],
    cover: aiVideos[0],
    gallery: aiVideos,
  },
  {
    id: "learning-series",
    slug: "learning-series",
    title: "Learning Series",
    client: "Internal R&D",
    category: "Editorial · Film",
    year: "2025",
    tags: ["Editorial", "Film", "Voice"],
    cover: educationalVideos[0],
    gallery: educationalVideos,
  },
];
