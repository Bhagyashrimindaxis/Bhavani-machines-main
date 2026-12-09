"use client";

import { usePathname } from "next/navigation";
import { pageSchemas } from "@/data/pageSchemas";

function normalizePathname(pathname) {
  if (!pathname || pathname === "/") {
    return "/";
  }
  return pathname.replace(/\/+$/, "");
}

const CANONICAL_BASE_URL = "https://bhawanimachines.com";

const CANONICAL_PATHS = new Set([
  "/",
  "/about",
  "/contact",
  "/gallery",
  "/auto-flap-carton-sealer",
  "/automatic-carton-packing-line",
  "/automatic-particle-filling-machine-1000",
  "/automatic-particle-filling-machine-500",
  "/automatic-particle-filling-machine-5000",
  "/automatic-particle-filling-machine-four-head",
  "/automatic-paste-filling-machine",
  "/automatic-paste-filling-machine-mixer",
  "/automatic-pouch-packing-machine",
  "/automatic-powder-filling-machine",
  "/automatic-strapping-machine",
  "/bottle-labelling-machine",
  "/bottle-labelling-machine-auto",
  "/box-strapping-machine",
  "/can-sealing-machine-lt160",
  "/cap-sealing-machine",
  "/cap-sealing-machine-desktop",
  "/cap-sealing-machine-ropp",
  "/carton-sealing-machine",
  "/case-erector",
  "/coding-machine",
  "/coding-machine-cij",
  "/coding-machine-tij",
  "/coding-machine-tij-7000",
  "/continuous-band-sealer",
  "/continuous-band-sealer-1100",
  "/conveyor",
  "/double-nozzle-filling-machine",
  "/edge-sealing-machine",
  "/filling-machine",
  "/flow-wrap-machine",
  "/induction-sealing-machine",
  "/induction-sealing-machine-continuous",
  "/l-sealing-machine",
  "/large-particle-filling-machine",
  "/liquid-filling-machine",
  "/manual-paste-filling-machine",
  "/paging-machine",
  "/paste-filling-machine",
  "/pneumatic-liquid-filling-machine",
  "/powder-filling-machine",
  "/shrink-wrapping-machine",
  "/stretch-wrapping-machine",
  "/vacuum-packaging-machine",
  "/vacuum-packaging-machine-double",
  "/vacuum-packaging-machine-outside",
  "/web-sealer-machine",
  "/automatic-counting-and-packing-machines-manufacturer-in-maharashtra",
  "/automatic-pouch-packing-machines-manufacturer-in-maharashtra",
  "/liquid-packing-machines-manufacturer-in-maharashtra",
  "/powder-packing-machines-manufacturer-in-maharashtra",
  "/semi-automatic-pouch-packing-machines-manufacturer-in-maharashtra",
  "/snacks-packing-machines-manufacturer-in-maharashtra",
  "/vacuum-packing-machines-manufacturer-in-maharashtra",
  "/automatic-counting-and-packing-machines-manufacturer-in-pune",
  "/automatic-pouch-packing-machines-manufacturer-in-pune",
  "/liquid-packing-machines-manufacturer-in-pune",
  "/powder-packing-machines-manufacturer-in-pune",
  "/semi-automatic-pouch-packing-machines-manufacturer-in-pune",
  "/snacks-packing-machines-manufacturer-in-pune",
  "/vacuum-packing-machines-manufacturer-in-pune",
]);

/**
 * Renders canonical link and JSON-LD script tags in the document head.
 */
export default function PageJsonLd() {
  const pathname = usePathname();
  const normalizedPath = normalizePathname(pathname);
  const schemas = pageSchemas[normalizedPath] || [];
  const canonicalUrl = CANONICAL_PATHS.has(normalizedPath)
    ? `${CANONICAL_BASE_URL}${normalizedPath}`
    : null;

  if (!canonicalUrl && !schemas.length) {
    return null;
  }

  return (
    <>
      {canonicalUrl && <link rel="canonical" href={canonicalUrl} />}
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
