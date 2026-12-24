import type { ReactNode } from "react";
import { Spacer } from "@/components/cell-grid";
import { Footer } from "@/components/footer";

// Every page but Home.
export function ContentPage({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-1 flex-col">
      <main>
        {children}
        <Spacer />
      </main>
      <Footer />
    </div>
  );
}
