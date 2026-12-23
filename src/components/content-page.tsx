import type { ReactNode } from "react";
import { Spacer } from "@/components/cell-grid";
import { Footer } from "@/components/footer";

// Every page but Home. `data-contained` tells PageShell to use the narrower column, nav included.
export function ContentPage({ children }: { children: ReactNode }) {
  return (
    <div data-contained className="flex flex-1 flex-col">
      <main>
        {children}
        <Spacer />
      </main>
      <Footer />
    </div>
  );
}
