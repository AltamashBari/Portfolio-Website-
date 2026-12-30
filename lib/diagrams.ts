/**
 * Exploded building diagrams that can be explored floor by floor.
 * Floor contents are taken from the room labels on the project's own plans.
 * Coordinates are in the drawing's 905 x 1240 space; a floor without a
 * `plate` is part of the base drawing and stays put when selected.
 */
export interface DiagramFloor {
  name: string;
  /** Short label on the drawing, e.g. "G" or "2". */
  mark: string;
  summary: string;
  rooms: string[];
  /** Where the numbered marker sits. */
  dot: [number, number];
  plate?: { src: string; x: number; y: number; w: number; h: number };
  /** Click area for floors drawn in the base image. */
  area?: { x: number; y: number; w: number; h: number };
}

export interface BuildingDiagram {
  base: string;
  alt: string;
  /** Index of the floor lifted out when the page opens. */
  initial: number;
  /** Listed from the top of the building down. */
  floors: DiagramFloor[];
}

const dir = "/portfolio/diagrams";

const diagrams: Record<string, BuildingDiagram> = {
  "inter-state-bus-terminal": {
    base: `${dir}/bus-terminal-base.webp`,
    alt: "Exploded diagram of the bus terminal showing the terminal floor, first floor and second floor above the building footprint",
    initial: 2,
    floors: [
      {
        name: "Second floor",
        mark: "2",
        summary: "Overnight rest, set above the noise of the concourse.",
        rooms: ["Dormitories", "Changing and bathing rooms", "Dining area", "Kitchen"],
        dot: [640, 150],
        plate: { src: `${dir}/bus-terminal-second.webp`, x: 370, y: 60, w: 366, h: 246 },
      },
      {
        name: "First floor",
        mark: "1",
        summary: "The offices that run the terminal, with a cafeteria alongside.",
        rooms: ["Regional manager's offices", "Conference room", "Security room", "Cafeteria and kitchen"],
        dot: [640, 395],
        plate: { src: `${dir}/bus-terminal-first.webp`, x: 369, y: 310, w: 367, h: 229 },
      },
      {
        name: "Terminal floor",
        mark: "T",
        summary: "Tickets and help at the entrance, then a long waiting hall lined with bus bays on both sides.",
        rooms: ["Ticket counters", "Enquiry room and help desk", "Air-conditioned waiting areas", "Cloak rooms", "VIP room", "Shops and kiosks"],
        dot: [400, 690],
        plate: { src: `${dir}/bus-terminal-terminal.webp`, x: 182, y: 548, w: 553, h: 330 },
      },
      {
        name: "Footprint",
        mark: "F",
        summary: "The outline on the ground. The notched edge is where each bus pulls in.",
        rooms: ["Bus bays", "Entrance ramp"],
        dot: [400, 985],
        area: { x: 60, y: 890, w: 800, h: 320 },
      },
    ],
  },
  "mixed-use-high-rise": {
    base: `${dir}/mixed-use-base.webp`,
    alt: "Exploded diagram of the lower four floors of the mixed-use high-rise",
    initial: 0,
    floors: [
      {
        name: "Third floor",
        mark: "3",
        summary: "The leisure level, where a gaming zone runs the depth of the building.",
        rooms: ["Gaming zone", "Food court", "Anchor shops", "Shops"],
        dot: [560, 205],
        plate: { src: `${dir}/mixed-use-third.webp`, x: 199, y: 50, w: 549, h: 282 },
      },
      {
        name: "Second floor",
        mark: "2",
        summary: "Smaller shops around the atrium, with the first of the food courts.",
        rooms: ["Food court", "Anchor shops", "Shops"],
        dot: [560, 497],
        plate: { src: `${dir}/mixed-use-second.webp`, x: 199, y: 342, w: 549, h: 282 },
      },
      {
        name: "First floor",
        mark: "1",
        summary: "The supermarket continues upstairs, linked by escalators through the atrium.",
        rooms: ["Supermarket", "Anchor shops", "Shops"],
        dot: [560, 780],
        plate: { src: `${dir}/mixed-use-first.webp`, x: 199, y: 625, w: 549, h: 282 },
      },
      {
        name: "Ground floor",
        mark: "G",
        summary: "A public base with separate cores for the offices, the shops and the homes above.",
        rooms: ["Supermarket", "Kiosks", "Anchor shops", "Office, commercial and residential cores"],
        dot: [560, 1063],
        area: { x: 100, y: 912, w: 760, h: 290 },
      },
    ],
  },
};

export function getDiagram(slug: string): BuildingDiagram | undefined {
  return diagrams[slug];
}
