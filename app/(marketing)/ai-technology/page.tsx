import type { Metadata } from "next";
import { AITechnology } from "@/components/ai-technology/AITechnology";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
  "/ai-technology",
  "AI & Technology",
  "Explore Kaviarasu’s creative AI toolkit, multimedia training demo, interactive image-generation workflow, and AI-generated films.",
);

export default function AITechnologyPage() {
  return <AITechnology />;
}
