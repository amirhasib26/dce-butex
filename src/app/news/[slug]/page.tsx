import React from "react";
import { INITIAL_NOTICES } from "@/data/site-data";
import { NoticeDetailClient } from "./NoticeDetailClient";

export function generateStaticParams() {
  return INITIAL_NOTICES.map((notice) => ({ slug: notice.slug }));
}

export default async function NoticeDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <NoticeDetailClient slug={slug} />;
}
