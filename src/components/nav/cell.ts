// Every nav cell but the logo starts with a divider. The focus outline is inside, because the cells
// touch each other.
export const navCell =
  "relative flex items-center justify-center bg-muted transition-[background-color] hover:bg-background focus-visible:-outline-offset-2 motion-reduce:transition-none";

export const navIconCell = `${navCell} w-(--nav-bar) shrink-0 cursor-pointer border-l md:w-(--nav-cell)`;
