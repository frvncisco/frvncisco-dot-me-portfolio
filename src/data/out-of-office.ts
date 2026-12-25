import type { Brand } from "@/components/brand-icon";
import type { Center, PictureName } from "@/lib/grain/art";
import type { ArtColors } from "@/lib/grain/colors";
import type { ShapeName } from "@/lib/grain/shapes";

// Everything in the "Out of office" grid on About. Text in [brackets] is a placeholder: fill it in
// or take it out before launch.

export type Photo = {
  place: string;
  /** Stands in until there is a `src`. */
  art: ArtColors & { picture: PictureName; center?: Center; scale?: number };
} & ({ src: string; alt: string } | { src?: undefined; alt?: undefined });

export type ProfileLink = { label: string; href: string; icon: Brand };

export type Trip = { place: string; art: ArtColors & { center: Center } };

/** A shape to print, and how large it is in CSS pixels. */
export type Stamp = { shape: ShapeName; colors: ArtColors; size: number };

export const OUT_OF_OFFICE = {
  title: "Out of office",
  subtitle: "Back soon. Feel free to touch everything.",

  // At least 480 x 600 each, cropped to about 5:6.
  photos: {
    title: "One more photo, then we can go.",
    list: [
      { place: "[Place, year]", art: { picture: "discs", core: "dusk-amber" } },
      {
        place: "[Place, year]",
        art: {
          picture: "eclipse",
          core: "tint",
          accent: "tint-2",
          center: [0.62, 0.4],
          scale: 0.4,
        },
      },
      {
        place: "[Place, year]",
        art: { picture: "bloom", core: "dusk-rose", center: [0.66, 0.42] },
      },
      {
        place: "[Place, year]",
        art: { picture: "steps", core: "dusk-indigo", accent: "dusk-lavender" },
      },
      { place: "[Place, year]", art: { picture: "shelves", core: "tint", accent: "tint-2" } },
    ] satisfies Photo[] as Photo[],
  },

  portrait: {
    title: "Hi, that’s me.",
    line: "Engineer who keeps opening Figma",
    src: "/me.jpeg",
    alt: "Francisco smiling, in a striped collared shirt",
  },

  movies: {
    title: "My top four",
    line: "Heartbreak feels good in a place like this",
    // `focus` is the part of the still to keep when it is cropped.
    list: [
      { name: "Amélie", src: "/films/amelie.jpg", focus: "62% 50%" },
      { name: "Run Lola Run", src: "/films/lola.jpg", focus: "50% 20%" },
      { name: "Spirited Away", src: "/films/spirited.jpg", focus: "50% 50%" },
      { name: "Moonrise Kingdom", src: "/films/moonrise.jpg", focus: "50% 30%" },
    ],
    links: [
      {
        label: "My Letterboxd",
        href: "https://letterboxd.com/heyfrvncisco/",
        icon: "letterboxd",
      },
    ] satisfies ProfileLink[] as ProfileLink[],
  },

  theme: { title: "Repaint the page" },

  clock: { line: "Atlanta, right now", timeZone: "America/New_York" },

  song: {
    title: "Spring Is Coming With a Strawberry in the Mouth",
    line: "Caroline Polachek, on repeat",
    /** The track on iTunes, for the 30-second preview (lib/song-preview.ts). */
    trackId: "1732295068",
    cover: "/song-cover.jpg",
    coverAlt: "Album cover: Caroline Polachek on a train seat, wearing headphones",
    links: [
      {
        label: "My Apple Music",
        href: "https://music.apple.com/profile/heyfrvncisco",
        icon: "applemusic",
      },
    ] satisfies ProfileLink[] as ProfileLink[],
  },

  games: {
    title: "Paused for work",
    line: "Steam Deck, PC, PS5",
    // Placeholders: these lead to the front pages until there are profile addresses.
    links: [
      { label: "My Steam profile", href: "https://steamcommunity.com/", icon: "steam" },
      {
        label: "My PlayStation profile",
        href: "https://www.playstation.com/",
        icon: "playstation",
      },
    ] satisfies ProfileLink[] as ProfileLink[],
  },

  // The skies take the page theme's colors.
  trips: {
    line: "Window seat, always",
    list: [
      {
        place: "[Place 1]",
        art: { core: "tint", accent: "tint-2", center: [0.3, 0.7] },
      },
      {
        place: "[Place 2]",
        art: { core: "tint-2", accent: "tint", center: [0.5, 0.54] },
      },
      {
        place: "[Place 3]",
        art: { core: "tint", center: [0.7, 0.42] },
      },
    ] satisfies Trip[] as Trip[],
  },

  stamps: {
    title: "Leave a stamp",
    line: "Press anywhere",
    /** With a mouse, which can also paint. A narrow tile has no room for it. */
    mouseLine: "Press or drag anywhere",
    // They come in this order, round and round.
    list: [
      { shape: "flower", colors: { core: "dusk-rose" }, size: 150 },
      { shape: "wheel", colors: { core: "dusk-amber" }, size: 190 },
      { shape: "seal", colors: { core: "dusk-indigo", accent: "dusk-lavender" }, size: 130 },
      { shape: "moon", colors: { core: "dusk-lavender" }, size: 170 },
      { shape: "ball", colors: { core: "dusk-rose", accent: "dusk-amber" }, size: 120 },
      { shape: "ball", colors: { core: "dusk-amber" }, size: 180 },
      { shape: "globe", colors: { core: "dusk-indigo", accent: "dusk-lavender" }, size: 140 },
      { shape: "petal", colors: { core: "dusk-rose" }, size: 160 },
    ] satisfies Stamp[] as Stamp[],
  },
};
