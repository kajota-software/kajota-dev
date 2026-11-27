"use client";

import { useEffect } from "react";
import { captureRefFromUrl } from "@/lib/referral";

/** Lee ?ref= de la URL al cargar y lo guarda (ver lib/referral.ts). No pinta nada. */
export default function RefCapture() {
  useEffect(() => {
    captureRefFromUrl();
  }, []);
  return null;
}
