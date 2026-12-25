import React from "react";
import { INITIAL_RESEARCH } from "@/data/site-data";
import { ResearchDetailClient } from "./ResearchDetailClient";

export function generateStaticParams() {
  return INITIAL_RESEARCH.map((item) => ({ slug: item.slug }));
}

export default async function ResearchDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <ResearchDetailClient slug={slug} />;
}
