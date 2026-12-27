import { ContactSection } from "@/components/ContactSection";
import type { Metadata } from "next";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Contact",
  description:
    "Contact Amardeep Limbu for junior developer opportunities, projects, and collaborations.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="rise-in">
      <ContactSection standalone />
    </div>
  );
}
