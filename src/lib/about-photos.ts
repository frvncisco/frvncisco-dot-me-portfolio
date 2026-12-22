// A photo with a `src` must say what it shows. Only a placeholder (no `src`) may skip `alt`.
export type Photo =
  | { src: string; alt: string; caption?: string }
  | { src?: undefined; alt?: undefined; caption?: string };

// The About page carousel, in order. A placeholder has no `src`. Real photos: at least 800 x 840,
// with `alt` describing the image and `caption` adding context (one or two lines, about 90 characters).
export const aboutPhotos: Photo[] = [
  { caption: "[Caption: a short line about the photo]" },
  {},
  { caption: "[Caption: optional, up to two lines]" },
];
