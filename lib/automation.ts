/** Tools and playbooks shown in the homepage "I build my own tools" section. */
export interface AutomationTool {
  name: string;
  panel: string;
  icon: "lintel" | "roof" | "tag" | "dimension" | "room" | "rooms" | "building" | "eye" | "search" | "check";
  does: string;
  saves: string;
}

export const suite: AutomationTool[] = [
  { name: "Smart Lintels", panel: "Structure", icon: "lintel", does: "Places a lintel above every door and window in the wall types you choose, and keeps them in place when openings move.", saves: "Placing and checking lintels one opening at a time" },
  { name: "Roof Structure", panel: "Structure", icon: "roof", does: "Places framing along the straight edges of a roof, as a first pass for the structural model.", saves: "Tracing roof edges by hand" },
  { name: "Smart Tags", panel: "Documentation", icon: "tag", does: "Tags the categories you choose across several views. It never moves a tag that someone has placed by hand.", saves: "Tagging the same view again after every change" },
  { name: "Wall Dimensions", panel: "Dimensions", icon: "dimension", does: "Draws one continuous dimension string along a wall, including its openings.", saves: "Picking wall faces and openings one by one" },
  { name: "Room Dimensions", panel: "Dimensions", icon: "room", does: "Dimensions every wall around the rooms you choose.", saves: "Dimensioning repeated apartments" },
  { name: "Room Manager", panel: "Rooms", icon: "rooms", does: "Finds unplaced, unnamed and duplicate rooms, then renumbers them in reading order if you ask it to.", saves: "Checking room schedules line by line" },
  { name: "Building Generator", panel: "Generate", icon: "building", does: "Stacks the outline of a room into walls over several levels, as a quick massing shell.", saves: "Building the first shell from scratch" },
  { name: "Visibility Manager", panel: "Utilities", icon: "eye", does: "Hides or shows categories across many views at once.", saves: "Opening each view to change its settings" },
  { name: "Command Launcher", panel: "Utilities", icon: "search", does: "Finds any tool by name, with recent and favourite tools first.", saves: "Searching through the ribbon" },
  { name: "Diagnostics", panel: "Settings", icon: "check", does: "Checks that the whole suite is working after an update.", saves: "Finding a broken tool in the middle of a deadline" },
];

export const playbooks: { name: string; text: string }[] = [
  { name: "CAD to Revit", text: "How to turn a floor plan into a clean Revit model: levels, grids, worksets, hosted walls and doors, then a check against the original drawing." },
  { name: "Shop drawing creator", text: "How to take a joinery model into plan, elevation, section and detail sheets in AutoCAD, with every dimension measured and never typed." },
  { name: "Tool builder", text: "How to turn a plain request, such as \"rename these sheets\", into a working button in Revit." },
  { name: "Dynamo: description sync", text: "Copies type descriptions into a shared parameter, so they can be scheduled and tagged. Safe to run again at any time." },
];
