import type { ReactNode } from "react";
import { Spacer } from "@/components/cell-grid";
import { Footer } from "@/components/footer";

type ContentPageProps = {
  children: ReactNode;
  /** `false` hides the side lines and the empty band before the footer. The content stays put. */
  lines?: boolean;
};

// Every page but Home.
export function ContentPage({ children, lines = true }: ContentPageProps) {
  return (
    <div data-no-lines={lines ? undefined : ""} className="group/page flex flex-1 flex-col">
      <main>
        {children}
        {lines && <Spacer />}
      </main>
      <Footer />
    </div>
  );
}
