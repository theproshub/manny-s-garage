import { ogCard, OG_SIZE, OG_CONTENT_TYPE } from "@/app/_og/card";

export const alt = "Manny's Garage — Automotive Service, Handyman, DIY Bay and I.T. Service in Fargo, ND, with starting prices";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return ogCard();
}

// Built once at build time (required for the Cloudflare static export).
export const dynamic = "force-static";
