import { Container } from "@/components/container";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <Container as="main">
      <h1 className="text-display">Contact</h1>
    </Container>
  );
}
