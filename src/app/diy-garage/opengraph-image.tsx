import { ogCard, OG_SIZE, OG_CONTENT_TYPE } from "@/app/_og/card";

export const alt = "DIY Bay rental at Manny's Garage, Fargo ND, with hourly rates";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return ogCard("DIY Bay");
}

// Built once at build time (required for the Cloudflare static export).
export const dynamic = "force-static";
