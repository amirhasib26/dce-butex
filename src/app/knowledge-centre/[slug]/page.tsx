import React from "react";
import { INITIAL_ARTICLES } from "@/data/knowledge-data";
import { ArticleDetailClient } from "./ArticleDetailClient";

export function generateStaticParams() {
  return INITIAL_ARTICLES.map((article) => ({ slug: article.slug }));
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <ArticleDetailClient slug={slug} />;
}
