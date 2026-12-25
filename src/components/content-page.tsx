import type { ReactNode } from "react";

type ContentPageProps = {
  children: ReactNode;
  /** `false` hides the side lines. The content stays put. */
  lines?: boolean;
};

// Every page but Home.
export function ContentPage({ children, lines = true }: ContentPageProps) {
  return (
    <main data-no-lines={lines ? undefined : ""} className="flex-1">
      {children}
    </main>
  );
}
