"use client";

import { usePathname } from "next/navigation";
import { pageSchemas } from "@/data/pageSchemas";

function normalizePathname(pathname) {
  if (!pathname || pathname === "/") {
    return "/";
  }
  return pathname.replace(/\/+$/, "");
}

/**
 * Renders JSON-LD script tags in the document head only for routes registered in `pageSchemas`.
 */
export default function PageJsonLd() {
  const pathname = usePathname();
  const normalizedPath = normalizePathname(pathname);
  const schemas = pageSchemas[normalizedPath];

  if (!schemas?.length) {
    return null;
  }

  return (
    <>
      {schemas.map((schema, index) => (
        <script
          key={`${normalizedPath}-${schema["@type"] || "schema"}-${index}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema),
          }}
        />
      ))}
    </>
  );
}
