import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { schemaTypes } from "./sanity/schemaTypes";

/**
 * Sanity Studio configuration. Run the Studio locally with `npx sanity dev`,
 * or deploy a hosted Studio with `npx sanity deploy`, so the SEO team can
 * create, edit and publish blog posts. Publishing triggers a site rebuild via
 * a deploy webhook (see docs). Requires NEXT_PUBLIC_SANITY_PROJECT_ID.
 */
export default defineConfig({
  name: "clicknhub",
  title: "ClicknHub Insights",
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  plugins: [structureTool(), visionTool()],
  schema: { types: schemaTypes },
});
