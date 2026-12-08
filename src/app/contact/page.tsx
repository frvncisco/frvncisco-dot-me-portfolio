import { Container } from "@/components/container";
import BlurFade from "@/components/magicui/blur-fade";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <Container as="main">
      <BlurFade>
        <h1 className="text-display">Contact</h1>
      </BlurFade>
    </Container>
  );
}
