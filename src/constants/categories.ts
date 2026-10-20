export interface Category {
  id: number;
  href: string;
  image: string;
  title: string;
  handle: string;
}

export const categories = [
  {
    id: 124,
    href: "#",
    image: "/assets/categories/beauty.svg",
    title: "Beauty",
    handle: "beauty",
  },
  {
    id: 120,
    href: "#",
    image: "/assets/categories/books.svg",
    title: "Books",
    handle: "books",
  },
  {
    id: 236,
    href: "#",
    image: "/assets/categories/movies.svg",
    title: "Movies & TV",
    handle: "movies-tv",
  },
  {
    id: 237,
    href: "#",
    image: "/assets/categories/glowup&skincare.svg",
    title: "Glow Up & Skin Care",
    handle: "glow-up-skincare",
  },
  {
    id: 29,
    href: "#",
    image: "/assets/categories/dating.png",
    title: "Dating & Relationships",
    handle: "dating-relationship",
  },
  {
    id: 142,
    href: "#",
    image: "/assets/categories/fashion.svg",
    title: "Fashion",
    handle: "fashion",
  },
  {
    id: 153,
    href: "#",
    image: "/assets/categories/travel.svg",
    title: "Travel",
    handle: "travel",
  },
  {
    id: 239,
    href: "#",
    image: "/assets/categories/life.svg",
    title: "Life",
    handle: "life",
  },
] as Category[];
