/**
 * Software shown as tiles in the About / CV area.
 * `icon` pictures what the tool is used for. These are not vendor logos:
 * Autodesk only licenses its logos and product icons under agreement.
 */
export type ToolIcon =
  | "building"
  | "clash"
  | "compass"
  | "nodes"
  | "volume"
  | "sun"
  | "cloud"
  | "layers"
  | "documents";

export interface Tool {
  name: string;
  icon: ToolIcon;
  use: string;
  tone: "navy" | "maroon" | "olive" | "ink";
  certified?: boolean;
}

export const toolkit: { label: string; tools: Tool[] }[] = [
  {
    label: "Design & BIM",
    tools: [
      { name: "Revit", icon: "building", use: "BIM models and drawings to LOD400", tone: "navy", certified: true },
      { name: "Navisworks", icon: "clash", use: "Clash detection and coordination", tone: "olive", certified: true },
      { name: "AutoCAD", icon: "compass", use: "Working and shop drawings", tone: "maroon" },
      { name: "Dynamo", icon: "nodes", use: "Scripts that automate modelling", tone: "ink" },
      { name: "SketchUp", icon: "volume", use: "Massing and interior models", tone: "navy" },
      { name: "Lumion", icon: "sun", use: "Renders and visualisation", tone: "olive" },
    ],
  },
  {
    label: "Coordination",
    tools: [
      { name: "BIM 360", icon: "cloud", use: "Shared models and issues", tone: "maroon" },
      { name: "ACC", icon: "layers", use: "Autodesk Construction Cloud", tone: "ink" },
      { name: "Aconex", icon: "documents", use: "Project document control", tone: "navy" },
    ],
  },
];

export const strengths = [
  "Clash detection",
  "As-built LOD400",
  "Authority submissions",
  "RFI & site support",
];

/**
 * Official certification badges, issued to Altamash through Credly.
 * Add the public badge link (https://www.credly.com/badges/...) and the
 * downloaded badge image to show one. A badge without both stays hidden.
 */
export interface CredentialBadge {
  title: string;
  year: string;
  url: string;
  image: string;
}

export const credentialBadges: CredentialBadge[] = [
  { title: "Autodesk Certified Professional: Revit", year: "2024", url: "", image: "" },
  { title: "Autodesk Certified Professional: Navisworks", year: "2024", url: "", image: "" },
];
