import { DATA } from "@/data/resume";

export default function Page() {
  return (
    <main>
      <h1 className="sr-only">{DATA.name}</h1>
    </main>
  );
}
