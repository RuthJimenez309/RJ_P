"use client";

import { useEffect } from "react";
import { markVisited } from "@/lib/visited";

export function MarkVisited({ slug }: { slug: string }) {
  useEffect(() => markVisited(slug), [slug]);
  return null;
}
