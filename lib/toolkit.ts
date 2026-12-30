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
  /** Holds an Autodesk Authorized Training Center certificate for it. */
  trained?: boolean;
}

export const toolkit: { label: string; tools: Tool[] }[] = [
  {
    label: "Design & BIM",
    tools: [
      { name: "Revit", icon: "building", use: "BIM models and drawings to LOD400", tone: "navy", trained: true },
      { name: "Navisworks", icon: "clash", use: "Clash detection and coordination", tone: "olive", trained: true },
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
