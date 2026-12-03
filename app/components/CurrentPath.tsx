"use client";

import { usePathname } from "next/navigation";

// The 404 page is prerendered, so the path it reports comes from the browser.
export function CurrentPath() {
  return <>{usePathname()}</>;
}
