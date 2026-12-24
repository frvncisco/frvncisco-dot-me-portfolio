import type { ReactNode } from "react";
import { Spacer } from "@/components/cell-grid";
import { Footer } from "@/components/footer";

// Every page but Home. All but the page header sits on top of the header's art.
export function ContentPage({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-1 flex-col">
      <main className="*:not-first:over-art">
        {children}
        <Spacer />
      </main>
      <Footer />
    </div>
  );
}
