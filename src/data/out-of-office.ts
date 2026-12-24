import type { Brand } from "@/components/brand-icon";
import type { Center, PictureName } from "@/lib/grain/art";
import type { ArtColor, ArtColors } from "@/lib/grain/colors";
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

/** A picture and its word. Each press of the tile shows the next one. */
export type Word = {
  word: string;
  /** Left out when the word is English. */
  lang?: "es";
  shape: ShapeName;
  colors: ArtColors;
  /** A second piece behind the first. */
  behind?: { shape: ShapeName; colors: ArtColors };
};

const drum: ArtColors = { core: "dusk-rose", accent: "dusk-amber" };
const one = (core: ArtColor): ArtColors => ({ core });

export const OUT_OF_OFFICE = {
  title: "Out of office",
  subtitle: "I’m away from my desk. For anything urgent, try the movies.",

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

  clock: { line: "Atlanta, right now", timeZone: "America/New_York" },

  song: {
    title: "Spring Is Coming With a Strawberry in the Mouth",
    line: "Caroline Polachek, on repeat",
    /** The track on iTunes, for the 30-second preview (lib/song-preview.ts). */
    trackId: "1732295068",
    href: "https://music.apple.com/us/album/spring-is-coming-with-a-strawberry-in-the-mouth/1732294271?i=1732295068",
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

  trips: {
    line: "Window seat, always",
    list: [
      {
        place: "[Place 1]",
        art: { core: "dusk-lavender", accent: "dusk-amber", center: [0.3, 0.7] },
      },
      {
        place: "[Place 2]",
        art: { core: "dusk-rose", accent: "dusk-amber", center: [0.5, 0.54] },
      },
      {
        place: "[Place 3]",
        art: { core: "dusk-indigo", accent: "dusk-lavender", center: [0.7, 0.42] },
      },
    ] satisfies Trip[] as Trip[],
  },

  words: [
    {
      word: "Dominican",
      shape: "domino-5-3",
      colors: one("dusk-rose"),
      behind: { shape: "domino-6-2", colors: one("dusk-indigo") },
    },
    { word: "¿Qué lo qué?", lang: "es", shape: "palm", colors: one("art-leaf") },
    { word: "Mangú", lang: "es", shape: "plantain", colors: one("art-green") },
    { word: "Merengue", lang: "es", shape: "tambora", colors: drum },
    { word: "Larimar", lang: "es", shape: "larimar", colors: one("art-larimar") },
    {
      word: "¡Capicúa!",
      lang: "es",
      shape: "domino-4-4",
      colors: one("dusk-indigo"),
      behind: { shape: "domino-5-3", colors: one("dusk-rose") },
    },
    { word: "Dale", lang: "es", shape: "palm", colors: one("art-leaf") },
    { word: "Maduros", lang: "es", shape: "plantain", colors: one("dusk-amber") },
    { word: "Bachata", lang: "es", shape: "tambora", colors: drum },
    { word: "Ámbar", lang: "es", shape: "larimar", colors: one("dusk-amber") },
  ] satisfies Word[] as Word[],
};
