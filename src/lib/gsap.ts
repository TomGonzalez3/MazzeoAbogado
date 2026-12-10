import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export const EDITORIAL_EASE = "power3.out";
export const LAYOUT_CHANGE_EVENT = "mazzeo:layout-change";

export function dispatchLayoutChange(): void {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(LAYOUT_CHANGE_EVENT));
  }
}

export { gsap, ScrollTrigger, useGSAP };
