import { caseSizes } from "./caseSizes";

/**
 * Case studies: the numbers, decisions and drawings behind each project.
 * Figures come from the project's own area statements and drawing sets.
 * Blocks render on the project page and also become slides in Present mode.
 */
export interface Shot {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption?: string;
}

export interface Fact {
  value: string;
  label: string;
}

interface BlockBase {
  title: string;
  intro: string;
  /** Talking points for the matching slide in Present mode. */
  points: string[];
  /** Images for that slide, when the default choice is not the best one. */
  slideShots?: Shot[];
}

export interface TowerLevel {
  name: string;
  /** Lowest and highest floor in the group. Basements are negative. */
  from: number;
  to: number;
  tone: "owner" | "office" | "refuge" | "ground" | "basement";
  text: string;
  rows: [string, string][];
  shot?: Shot;
}

export interface TowerLift {
  name: string;
  color: string;
  from: number;
  to: number;
  shafts?: number;
  text: string;
}

export type CaseBlock =
  | (BlockBase & { type: "tower"; levels: TowerLevel[]; lifts: TowerLift[]; slideShot: Shot })
  | (BlockBase & {
      type: "bars";
      unit: string;
      limit: { label: string; value: number };
      parts: { label: string; value: number; color: string; note: string }[];
    })
  | (BlockBase & {
      type: "options";
      /** Both options in one drawing, shown full width below the numbers. */
      board?: Shot;
      options: { name: string; chosen?: boolean; shots: Shot[]; values: number[] }[];
      metrics: { label: string; unit: string; better: "high" | "low" | "none" }[];
      verdict: string;
    })
  | (BlockBase & { type: "tabs"; tabs: { label: string; shot: Shot; text: string; rows: [string, string][] }[] })
  | (BlockBase & { type: "compare"; before: { label: string; shot: Shot }; after: { label: string; shot: Shot }; changes: [string, string, string][]; sections?: Shot[] })
  | (BlockBase & { type: "gallery"; shots: Shot[] })
  | (BlockBase & {
      type: "register";
      total: number;
      groups: { code: string; name: string; text: string; counts: number[] }[];
      kinds: string[];
      note: string;
    });

export interface CaseStudy {
  facts: Fact[];
  brief: { challenge: string; approach: string; result: string; role: string };
  blocks: CaseBlock[];
  /** True when the blocks tell the whole story, so the older text is not repeated. */
  replacesStory?: boolean;
  credits?: string;
}

function shot(name: string, alt: string, caption?: string): Shot {
  const [width, height] = caseSizes[name];
  return { src: `/portfolio/case/${name}.webp`, width, height, alt, caption: caption ?? alt };
}

const AHC_CREDIT =
  "Produced at Architect Hafeez Contractor, Mumbai. Drawings and figures are adapted from the project's presentation set and cropped for this page. This page describes Altamash's contribution to a team project.";

const studies: Record<string, CaseStudy> = {
  /* ------------------------------------------------------------------ */
  "shalimar-one-world-commercial-towers": {
    replacesStory: true,
    facts: [
      { value: "4", label: "towers on the Gomti riverfront" },
      { value: "97,275", label: "sqm of floor area, 99.6% of what the plot allows" },
      { value: "108.9 m", label: "tallest towers, ground plus 23 floors" },
      { value: "2,502", label: "cars across three basements" },
    ],
    brief: {
      challenge:
        "Fit nearly 100,000 sqm of offices, retail and food on a 32,550 sqm riverside plot, inside a 16 m setback and an FSI of 3, without turning the riverfront into a car park.",
      approach:
        "Four curved towers stand 26 to 28 m apart so each one sees the water. Cars go underground, and shops and restaurants open at ground level onto a public plaza.",
      result:
        "The scheme uses 97,275 of the 97,650 sqm permitted, with all parking below ground and the riverfront left to people on foot.",
      role: "Architectural Assistant at Architect Hafeez Contractor, working on drawings, area statements, option studies and presentation material.",
    },
    blocks: [
      {
        type: "tower",
        title: "Inside one tower",
        intro: "Choose a part of the tower to see its plan and areas. Switch on a lift to see which floors it serves.",
        points: [
          "Ground plus 23 floors, with a typical office plate of 1,246 to 1,348 sqm",
          "A refuge floor every three storeys, from the 4th to the 22nd",
          "The owner's offices take the top three floors, linked by an atrium",
          "Each group of users has its own lifts, so they never share a queue",
        ],
        slideShot: shot("sc-section", "Section through a Shalimar One World commercial tower", "Section 1-1"),
        levels: [
          {
            name: "Management zone", from: 23, to: 23, tone: "owner",
            text: "The directors' floor, with pocket terraces at the end of the plan and its own lift.",
            rows: [["Office area", "1,086 sqm"], ["Directors' cabins", "6"], ["Pocket terraces", "2"], ["Shared rooms", "Conference, recreation, lunch"]],
            shot: shot("sc-23", "Floor plan of the management zone on the 23rd floor", "23rd floor, management zone"),
          },
          {
            name: "Owner's mid office level", from: 22, to: 22, tone: "owner",
            text: "Open workstations around the atrium, with a refuge area at the front.",
            rows: [["Office area", "984 sqm"], ["Refuge area", "265 sqm"], ["Workstations", "92"], ["Head of department cabins", "8"]],
            shot: shot("sc-22", "Floor plan of the owner's mid office level on the 22nd floor", "22nd floor, mid office level"),
          },
          {
            name: "Owner's level one", from: 21, to: 21, tone: "owner",
            text: "The meeting floor. Visitors arrive at a reception under the atrium and never cross the work areas above.",
            rows: [["Office area", "1,092 sqm"], ["Meeting rooms", "21"], ["Largest room", "22 seats"]],
            shot: shot("sc-21", "Floor plan of the owner's level one on the 21st floor", "21st floor, level one"),
          },
          {
            name: "Upper offices", from: 8, to: 20, tone: "office",
            text: "The repeating office plate. It splits into eight offices or opens into one. Floors 10, 13, 16 and 19 give up space for refuge.",
            rows: [["Typical office area", "1,246 sqm"], ["Refuge floors", "10, 13, 16, 19"], ["Office area on refuge floors", "1,089 sqm"], ["Refuge area", "300 sqm each"]],
            shot: shot("sc-high", "Typical office floor plan, 8th to 20th floors", "Typical plan, 8th to 20th floors"),
          },
          {
            name: "Refuge floors", from: 7, to: 7, tone: "refuge",
            text: "The 4th and 7th floors hold the largest refuge areas, open to the air at the front of the plan.",
            rows: [["Refuge area", "336 sqm each"], ["Office area", "1,160 sqm"]],
            shot: shot("sc-low-refuge", "Refuge floor plan, 4th and 7th floors", "Refuge plan, 4th and 7th floors"),
          },
          {
            name: "Lower offices", from: 2, to: 6, tone: "office",
            text: "The widest floors in the tower, where the curved plan is at its fullest.",
            rows: [["Typical office area", "1,348 sqm"], ["Offices per floor", "8"], ["Common area", "64 sqm"]],
            shot: shot("sc-low", "Typical office floor plan, 2nd to 6th floors", "Typical plan, 2nd to 6th floors"),
          },
          {
            name: "First floor", from: 1, to: 1, tone: "office",
            text: "Half the floor is left out so the entrance hall below can rise to double height.",
            rows: [["Office area", "1,184 sqm"], ["Offices", "4"]],
            shot: shot("sc-first", "First floor plan with the void over the entrance hall", "First floor"),
          },
          {
            name: "Ground floor", from: 0, to: 0, tone: "ground",
            text: "Three separate lobbies keep office staff, the owner's staff and directors apart. Food and drink faces the plaza.",
            rows: [["Entrance hall", "168 sqm"], ["Food and retail", "960 sqm across the site"], ["Floor height", "6.4 m"]],
            shot: shot("sc-ground", "Ground floor plan with entrance hall, lift lobbies and food and drink", "Ground floor"),
          },
          {
            name: "Basements", from: -3, to: -1, tone: "basement",
            text: "Three levels of parking run under the whole site and connect all four towers.",
            rows: [["Basement 1", "820 cars"], ["Basement 2", "824 cars"], ["Basement 3", "858 cars"], ["Total", "2,502 cars"]],
            shot: shot("sc-b1", "Basement parking plan under the four towers beside the Gomti river", "Basement parking plan"),
          },
        ],
        lifts: [
          { name: "Office tenants", color: "#d9b52c", from: 0, to: 20, shafts: 3, text: "Ground to the 20th floor. The largest group of lifts, for everyone who rents space." },
          { name: "Owner's staff", color: "#b04fb4", from: 0, to: 21, text: "Runs from its own lobby straight to the owner's reception floor." },
          { name: "Directors", color: "#d9777a", from: 0, to: 23, text: "A private lift from the directors' lobby to the top three floors." },
          { name: "Service", color: "#6fae6a", from: -3, to: 23, text: "Opens on every level, from the lowest basement to the top." },
          { name: "Internal", color: "#5b93cc", from: 21, to: 23, text: "Links the owner's three floors through the atrium." },
        ],
      },
      {
        type: "bars",
        title: "Where the floor area goes",
        intro: "The plot allows 97,650 sqm. Point at a block to see its share.",
        points: [
          "Permitted: 97,650 sqm at an FSI of 3",
          "Used: 97,275 sqm, which is 99.6%",
          "Lift shafts, stairs, lift lobbies and refuge areas sit outside the FSI count",
        ],
        unit: "sqm",
        limit: { label: "Permitted", value: 97650 },
        parts: [
          { label: "Block 1", value: 27796, color: "#1f2c43", note: "Ground plus 23 floors" },
          { label: "Block 2", value: 27796, color: "#3f567f", note: "Ground plus 23 floors" },
          { label: "Block 3", value: 27796, color: "#6b82ab", note: "Ground plus 23 floors" },
          { label: "Block 4", value: 12927, color: "#6a2330", note: "Lower ground, upper ground and 16 floors" },
          { label: "Retail and food", value: 960, color: "#e0a93b", note: "Shops and restaurants at plaza level" },
        ],
      },
      {
        type: "compare",
        title: "The decision that changed the plaza",
        intro: "Drag the handle to compare the earlier scheme with the one taken forward.",
        points: [
          "The earlier scheme lifted the shops onto an upper ground floor, above two basements",
          "That put steps between the riverfront and the shopfronts",
          "The new scheme brings retail down to ground level and adds a third basement",
          "The plaza became one flat, walkable surface",
        ],
        before: { label: "Earlier scheme", shot: shot("sc-old-view", "Plaza view of the earlier scheme with raised retail") },
        after: { label: "Scheme taken forward", shot: shot("sc-new-view", "Plaza view of the scheme taken forward with retail at ground level") },
        changes: [
          ["Shops and food", "Upper ground floor", "Ground floor"],
          ["Entrance", "Split over two levels", "One level"],
          ["Basements", "2", "3"],
        ],
        sections: [
          shot("sc-old-section", "Section of the earlier scheme with lower and upper ground floors", "Earlier scheme, section to the river"),
          shot("sc-new-section", "Section of the scheme taken forward with three basements", "Scheme taken forward, section to the river"),
        ],
      },
      {
        type: "gallery",
        title: "Views and drawings",
        intro: "Select any image to see it full screen.",
        points: ["Glass towers with media facades facing the river", "A shaded food plaza at ground level", "A spiral stair links the owner's floors"],
        shots: [
          shot("sc-river", "The four towers seen from the Gomti river"),
          shot("sc-plaza", "Food plaza at the base of the towers"),
          shot("sc-stair", "Spiral stair linking the owner's office floors"),
          shot("sc-court", "Plaza with a sculptural lattice funnel"),
          shot("sc-food", "Covered restaurant seating"),
          shot("sc-facade", "Curved glass facades and media screens"),
          shot("sc-site", "Ground floor plan with the site and riverfront"),
          shot("sc-elev-a", "Elevation A with the riverbank"),
        ],
      },
    ],
    credits: AHC_CREDIT,
  },

  /* ------------------------------------------------------------------ */
  "shalimar-one-world-group-housing": {
    replacesStory: true,
    facts: [
      { value: "16", label: "towers of 32 floors, on two plots" },
      { value: "296,612", label: "sqm of floor area, 99.2% of the target" },
      { value: "66,107", label: "sqm of land for the towers (16.3 acres)" },
      { value: "2", label: "layouts tested, and one clear winner" },
    ],
    brief: {
      challenge:
        "Place close to 300,000 sqm of housing on 66,107 sqm of land beside the Gomti, and decide whether joined or separate towers make better homes.",
      approach:
        "We drew both options with the same mix of apartments, then compared them on area, shared space, height and number of homes before choosing.",
      result:
        "Separate towers won. They put 91.2% of the floor area into homes, against 87.6% for joined towers, and gave 76 more homes on the main plot.",
      role: "Architectural Assistant at Architect Hafeez Contractor, working on site analysis, tower and apartment planning, massing options and FSI calculations.",
    },
    blocks: [
      {
        type: "options",
        title: "Joined towers or separate towers?",
        intro: "Same land, same apartment mix, two layouts. Switch between them to see what changes.",
        points: [
          "Both options were tested at the same FSI with the same apartment mix",
          "Separate towers: 91.2% of the area goes into homes, against 87.6%",
          "Shared space drops from 32% to 25.3%",
          "76 more homes on the main plot, in exchange for four more floors",
        ],
        slideShots: [shot("gh-compare", "Joined and separate towers side by side, as models and site plans", "Joined towers on the left, separate towers on the right")],
        board: shot("gh-compare", "Joined and separate towers side by side, as models and site plans", "The full comparison: joined towers on the left, separate towers on the right. The tick marks the option taken forward."),
        metrics: [
          { label: "Floor area inside homes", unit: "%", better: "high" },
          { label: "Shared space", unit: "%", better: "low" },
          { label: "Homes on the main plot", unit: "", better: "high" },
          { label: "Floors", unit: "", better: "none" },
        ],
        options: [
          {
            name: "Joined towers",
            values: [87.6, 32, 1508, 29],
            shots: [
              shot("gh-mass-combined", "Massing model of the option with joined towers", "Joined towers, massing"),
              shot("gh-site-combined", "Site plan of the option with joined towers", "Joined towers, site plan"),
            ],
          },
          {
            name: "Separate towers",
            chosen: true,
            values: [91.2, 25.3, 1584, 33],
            shots: [
              shot("gh-mass-separate", "Massing model of the option with separate towers", "Separate towers, massing"),
              shot("gh-site-separate", "Site plan of the option with separate towers", "Separate towers, site plan"),
            ],
          },
        ],
        verdict:
          "Joined towers are lower, but long shared corridors eat into the area people can buy. Separate towers also let light and air reach more sides of every home.",
      },
      {
        type: "tabs",
        title: "Why joining towers costs space",
        intro: "The same homes, drawn twice: as separate towers above, and as one joined block below.",
        points: [
          "Towers A and B against joined Tower D: the same eight homes on each floor",
          "The joined block needs 345 sqm of shared space per floor, against 271 sqm",
          "With twelve homes the gap grows: 580 sqm against 403 sqm",
          "The area inside the homes stays almost the same, so the extra is all corridor and core",
        ],
        slideShots: [
          shot("gh-plates-ab-d", "Floor plans of Towers A and B above joined Tower D", "Towers A and B, against Tower D"),
          shot("gh-plates-abc-e", "Floor plans of Towers A, B and C above joined Tower E", "Towers A, B and C, against Tower E"),
        ],
        tabs: [
          { label: "Two towers or one block", shot: shot("gh-plates-ab-d", "Floor plans of Towers A and B above joined Tower D", "Towers A and B, against joined Tower D"), text: "Towers A and B hold the same eight homes per floor as Tower D. Joining them adds 28% more shared space.", rows: [["Homes per floor", "8 in both"], ["Area inside homes", "944.5 sqm separate, 943.9 sqm joined"], ["Shared space per floor", "270.5 sqm separate, 345.1 sqm joined"], ["Total length", "76.5 m separate, 65.1 m joined"]] },
          { label: "Three towers or one block", shot: shot("gh-plates-abc-e", "Floor plans of Towers A, B and C above joined Tower E", "Towers A, B and C, against joined Tower E"), text: "With twelve homes the gap grows. Tower E needs 44% more shared space than Towers A, B and C together.", rows: [["Homes per floor", "12 in both"], ["Area inside homes", "1,490.6 sqm separate, 1,481.8 sqm joined"], ["Shared space per floor", "403.1 sqm separate, 579.8 sqm joined"], ["Total length", "124.6 m separate, 98.7 m joined"]] },
          { label: "The whole plot", shot: shot("gh-far", "Site plans and floor area tables for the joined and separate options", "Floor area count for both options"), text: "Counted over the main plot, separate towers give almost 8,000 sqm more floor area to homes.", rows: [["Floor area used", "210,332 sqm separate, 209,771 sqm joined"], ["Inside homes", "191,884 sqm separate, 183,904 sqm joined"], ["Shared space", "53,378 sqm separate, 67,495 sqm joined"]] },
        ],
      },
      {
        type: "tabs",
        title: "Five towers, one family",
        intro: "Each tower type mixes different apartments around the same kind of lift core.",
        points: [
          "Towers A, B and C are separate towers with four homes per floor",
          "Towers D and E join the same apartments into longer blocks",
          "Every type shares one core idea: three lifts, a fire lift and a central stair",
        ],
        slideShots: [
          shot("gh-tower-a", "Tower A typical floor plan", "Tower A"),
          shot("gh-tower-b", "Tower B typical floor plan", "Tower B"),
          shot("gh-tower-c", "Tower C typical floor plan", "Tower C"),
          shot("gh-tower-e", "Tower E joined block floor plan", "Tower E"),
        ],
        tabs: [
          { label: "Tower A", shot: shot("gh-tower-a", "Tower A typical floor plan"), text: "The most compact tower. Smaller family apartments share each floor with two-bedroom homes that have a study.", rows: [["Area per floor", "488 sqm"], ["Footprint", "29.95 x 27.5 m"], ["3BHK with servant room", "123.7 sqm"], ["2BHK with study", "96.3 sqm"], ["Number planned", "5"]] },
          { label: "Tower B", shot: shot("gh-tower-b", "Tower B typical floor plan"), text: "A step up in size, pairing medium apartments with standard three-bedroom homes.", rows: [["Area per floor", "550 sqm"], ["Footprint", "30.5 x 28.4 m"], ["3BHK with servant room", "138.6 sqm"], ["3BHK", "113.5 sqm"], ["Number planned", "5"]] },
          { label: "Tower C", shot: shot("gh-tower-c", "Tower C typical floor plan"), text: "The largest separate tower, with the biggest apartments in the scheme.", rows: [["Area per floor", "592 sqm"], ["Footprint", "32 x 28.7 m"], ["Home types", "3BHK, and 3BHK with servant room (Ultima)"], ["Number planned", "2"]] },
          { label: "Tower D", shot: shot("gh-tower-d", "Tower D joined block floor plan"), text: "The shorter joined block, tested in the option that was not taken forward.", rows: [["Area per floor", "1,075 sqm"], ["Homes per floor", "8"], ["Status", "Tested, not taken forward"]] },
          { label: "Tower E", shot: shot("gh-tower-e", "Tower E joined block floor plan"), text: "The longest joined block. Its corridor shows why shared space grew in this option.", rows: [["Area per floor", "1,708 sqm"], ["Homes per floor", "12"], ["Status", "Tested, not taken forward"]] },
        ],
      },
      {
        type: "bars",
        title: "How the area adds up",
        intro: "The target was 298,926 sqm across both plots. Point at a part to see its share.",
        points: ["Target: 298,926 sqm across two plots", "Achieved: 296,612 sqm, which is 99.2%", "Twelve towers on Plot A and four on Plot B"],
        unit: "sqm",
        limit: { label: "Target", value: 298926 },
        parts: [
          { label: "Tower A", value: 78069, color: "#5d7a6a", note: "5 towers of 32 floors, Plot A" },
          { label: "Tower B", value: 88003, color: "#6b82ab", note: "5 towers of 32 floors, Plot A" },
          { label: "Tower C", value: 37912, color: "#b9806c", note: "2 towers of 32 floors, Plot A" },
          { label: "Tower F", value: 80128, color: "#1f2c43", note: "4 towers of 32 floors, Plot B" },
          { label: "Clubhouses", value: 8000, color: "#e0a93b", note: "6,000 sqm on Plot A, 2,000 sqm on Plot B" },
          { label: "Entrance halls", value: 4500, color: "#6a2330", note: "3,300 sqm on Plot A, 1,200 sqm on Plot B" },
        ],
      },
      {
        type: "gallery",
        title: "Reading the site first",
        intro: "The studies that came before the first tower was drawn.",
        points: ["The sun path was mapped before the towers were placed", "A university, parks, a hospital and a stadium lie within 8 km", "The site sits at the edge of a larger masterplan"],
        shots: [
          shot("gh-sun", "Summer and winter sun path over the site"),
          shot("gh-extents", "Landmarks within 3, 5 and 8 km of the site"),
          shot("gh-zoning", "Zoning of the wider Shalimar One World masterplan"),
          shot("gh-plot", "Plots A and B within the masterplan"),
          shot("gh-aerial", "The site beside the Gomti river"),
        ],
      },
      {
        type: "gallery",
        title: "Views, plans and tables",
        intro: "The main drawings together. Select any image to see it full screen.",
        points: ["Concept view of the towers around the central green", "Typical floors for each tower type", "Area tables that back up every number"],
        shots: [
          shot("gh-hero", "Concept view along the landscaped boulevard"),
          shot("gh-concept", "Concept model of the separate towers around the central green"),
          shot("gh-tower-a", "Tower A typical floor plan"),
          shot("gh-tower-b", "Tower B typical floor plan"),
          shot("gh-tower-c", "Tower C typical floor plan"),
          shot("gh-tower-d", "Tower D joined block floor plan"),
          shot("gh-tower-e", "Tower E joined block floor plan"),
          shot("gh-area", "Floor area statement for Plots A and B"),
          shot("gh-table-ab-d", "Area count per floor, Towers A and B against Tower D"),
        ],
      },
    ],
    credits: AHC_CREDIT,
  },

  /* ------------------------------------------------------------------ */
  "monte-south-residential-tower": {
    replacesStory: true,
    facts: [
      { value: "60+", label: "storeys in each residential tower" },
      { value: "12.5", label: "acres on the old Khatau Mills site" },
      { value: "4", label: "towers sharing one landscaped podium" },
      { value: "GFC", label: "drawings, issued good for construction" },
    ],
    brief: {
      challenge:
        "Put a swimming pool on top of a banquet hall, on a podium above the car park, while towers of more than 60 storeys rise around it.",
      approach:
        "The podium was worked out in section, cut by cut, so the pool tank, the ceiling below it, the ducts and the lifts all fit without clashing. Bathrooms were detailed down to each fitting.",
      result:
        "A coordinated construction set for the podium, and bathroom details ready for site. Tower A was already rising when I visited.",
      role: "Architectural Assistant at Architect Hafeez Contractor, working on podium plans and sections and on bathroom details.",
    },
    blocks: [
      {
        type: "tabs",
        title: "One podium, three layers",
        intro: "The podium is where the towers meet. Go through its levels.",
        points: [
          "The podium links the towers with gardens, a clubhouse and a temple",
          "The banquet hall and a mixed-use hall open into each other and share one kitchen",
          "The pool sits directly above the hall, with changing rooms beside it",
        ],
        tabs: [
          { label: "Podium garden", shot: shot("ms-podium", "Podium level plan with the clubhouse, gardens and tower footprints"), text: "Tower footprints, clubhouse and gardens on one raised level, above the cars.", rows: [["Shared spaces", "Clubhouse, open gym, party lawn, cabanas"], ["Edge", "Continuous planting around the podium"]] },
          { label: "Banquet hall", shot: shot("ms-banquet", "Banquet hall level plan with kitchen and lift lobbies"), text: "Two halls can open into one through a folding wall. The kitchen sits between them and serves both.", rows: [["Main rooms", "Banquet hall, mixed-use hall, pre-function area"], ["Service", "Kitchen, pantry and separate service lifts"]] },
          { label: "Pool deck", shot: shot("ms-pool", "Pool deck plan with changing rooms and lift lobby"), text: "The pool and its deck cover the hall below. Changing rooms and lifts line one side.", rows: [["Main spaces", "Swimming pool, jacuzzi, pool deck"], ["Support", "Changing rooms, lift lobby"]] },
        ],
      },
      {
        type: "tabs",
        title: "Solving it in section",
        intro: "Four cuts through the podium. Follow the pool, the ceiling below it and the parking underneath.",
        points: [
          "The pool tank hangs over the banquet hall ceiling",
          "Air-conditioning ducts run between the tank and the false ceiling",
          "Glass railings, planters and cladding are fixed at the slab edge",
        ],
        tabs: [
          { label: "Section 1", shot: shot("ms-sec-39a", "Section 1 through the pool, banquet hall and parking podium"), text: "Cuts through the pool and hall, with the shuttle lifts and the changing rooms behind.", rows: [["Look for", "Pool tank, duct zone, shuttle lifts"]] },
          { label: "Section 3", shot: shot("ms-sec-40a", "Section 3 through the pool, banquet hall and kitchen"), text: "Shows the kitchen behind the hall and the ducts crossing above it.", rows: [["Look for", "Kitchen, air-conditioning ducts"]] },
          { label: "Section 5", shot: shot("ms-sec-41a", "Section 5 through the hall and the stair up to the pool deck"), text: "Cuts through the stair that brings people from the hall up to the pool deck.", rows: [["Look for", "Stair between hall and deck"]] },
          { label: "Section 6", shot: shot("ms-sec-42a", "Section 6 across the changing rooms and lifts"), text: "A cross cut through the changing rooms, lift core and entrance lounge.", rows: [["Look for", "Changing rooms, lift core, lounge"]] },
        ],
      },
      {
        type: "tabs",
        title: "Bathrooms, down to the last fitting",
        intro: "Every wall is drawn, with each material and socket named. Select the drawing to zoom in.",
        points: [
          "Four elevations, a plan and a ceiling plan for each bathroom",
          "Marble floors, tiled walls and concealed cisterns, all specified",
          "Heights for sockets, rails and lights are fixed before work starts on site",
        ],
        tabs: [
          { label: "Standard bathroom", shot: shot("ms-toilet-1", "Bathroom detail sheet with elevations, plan and ceiling plan"), text: "A compact bathroom that repeats through the tower, so each decision counts many times over.", rows: [["Size", "1,725 x 2,675 mm"], ["Wall tile", "Avorio Beige, 600 x 1,200 mm"], ["Floor and counter", "Light Emperador marble"], ["Ceiling", "Calcium silicate at 2,600 mm"]] },
          { label: "Master bathroom", shot: shot("ms-toilet-2", "Master bathroom detail sheet with elevations, plan and ceiling plan"), text: "The larger bathroom, with the same drawing standard and its own set of stone.", rows: [["Drawn as", "4 elevations, plan, ceiling plan, detail"], ["Stone", "Crema Bellissimo marble and Silver Travertine"]] },
        ],
      },
      {
        type: "gallery",
        title: "On site",
        intro: "Photos from the site visit, from the show flat to the reinforcement.",
        points: ["Tower A rising above the podium", "Reinforcement and formwork going up on the next tower", "The view from the 23rd floor"],
        shots: [
          shot("ms-s-crane", "Tower A complete to its upper floors, with the next tower in formwork"),
          shot("ms-s-rebar", "Wall reinforcement being fixed"),
          shot("ms-s-formwork", "Formwork and concrete at the lower levels"),
          shot("ms-s-tower", "Tower A from the entrance garden"),
          shot("ms-s-gate", "The site entrance"),
          shot("ms-s-model", "Scale model in the sales gallery"),
          shot("ms-s-view", "View over Mumbai from the 23rd floor"),
          shot("ms-s-living", "Living room in the show flat"),
          shot("ms-s-master", "Master bedroom in the show flat"),
        ],
      },
      {
        type: "gallery",
        title: "The finished picture",
        intro: "Project views, with the green podium wall at the base.",
        points: ["Two linked towers above a planted podium", "A sports court and gardens lifted above the city"],
        shots: [
          shot("ms-v6", "The towers above the planted podium wall"),
          shot("ms-v7", "Sports court and gardens on the podium"),
          shot("ms-v5", "The towers at dusk"),
          shot("ms-v2", "The entrance between the green walls"),
          shot("ms-v1", "The linked towers from above"),
          shot("ms-v3", "Aerial view over the pool and gardens"),
          shot("ms-v4", "Front view of the towers"),
          shot("ms-site", "Site plan with the four towers and gardens"),
        ],
      },
    ],
    credits: AHC_CREDIT,
  },

  /* ------------------------------------------------------------------ */
  "sky-residences-expo-city-dubai": {
    facts: [
      { value: "116", label: "shop drawings in my archive for this project" },
      { value: "LOD 400", label: "models detailed for construction" },
      { value: "15", label: "storeys at the highest point" },
      { value: "200,000+", label: "sqm of built area" },
    ],
    brief: {
      challenge:
        "Apartments repeat across several towers, each with its own doors, vanities, wardrobes and finishes. Every one has to match the structure, the services and the facade before anything is ordered.",
      approach:
        "The information lives in the model, not in separate drawings. Key plans, enlarged details and schedules all come from the same Revit files, so a change is made once.",
      result:
        "A connected shop drawing set, from the floor where a vanity sits, to its detail, to the line in the schedule that orders it.",
      role: "BIM Architect, then Architecture and Facade Lead, at iRivet in Dubai.",
    },
    blocks: [
      {
        type: "register",
        title: "How the drawing set fits together",
        intro: "Choose a package to see what it covers and how its sheets are split.",
        points: [
          "116 shop drawings across interiors, architecture and facade",
          "47 of them were plotted from my own working model",
          "Most are enlarged details, because that is what gets built",
          "The drawings belong to Expo City Dubai, so I show the structure here and not the sheets",
        ],
        total: 116,
        kinds: ["Key plans", "Elevations and sections", "Enlarged details", "Interface details", "Schedules and references"],
        groups: [
          { code: "ID", name: "Interior joinery", text: "Vanities, wardrobes, closets and powder rooms. Each unit is found on a key plan, drawn in elevation and carcass detail, then counted in a schedule.", counts: [15, 1, 56, 1, 1] },
          { code: "AR", name: "Architecture", text: "Wooden doors, floor finishes, ceilings, and the junctions between them, such as where a door frame meets a wall and a ceiling.", counts: [12, 1, 18, 3, 2] },
          { code: "FC", name: "Facade", text: "Glazing types and slab-edge conditions, tied to the structure and to the architectural openings.", counts: [1, 3, 0, 0, 2] },
        ],
        note: "Counted from the shop drawings in my own archive. They belong to Expo City Dubai, so this diagram shows only how the set is built up.",
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  "300-bed-multispeciality-hospital": {
    facts: [
      { value: "300", label: "beds" },
      { value: "2", label: "blocks, for emergency and out-patients" },
      { value: "4", label: "drawing boards, from climate to floor plans" },
      { value: "2024", label: "competition entry" },
    ],
    brief: {
      challenge: "People reach a hospital under stress. The building has to be easy to find your way through, cool in a hot climate, and calm.",
      approach: "The plan starts with sun and monsoon winds, splits into two blocks of different heights, and places gardens at regular intervals along the corridors.",
      result: "Wards with daylight and cross-ventilation, low western sun kept off patient rooms, and a garden within reach of every corridor.",
      role: "Design competition entry: concept, planning, drawings and renders.",
    },
    blocks: [],
  },
  "inter-state-bus-terminal": {
    facts: [
      { value: "600", label: "buses, approximately, planned for" },
      { value: "3", label: "levels: terminal, offices and dormitories" },
      { value: "1", label: "glazed hall that marks the entrance" },
      { value: "2022", label: "competition entry" },
    ],
    brief: {
      challenge: "Handle hundreds of inter-state and city buses without making passengers cross their path.",
      approach: "Buses pull into notched bays along both sides of one long waiting hall. Tickets and help desks sit at the entrance, with offices and rest rooms upstairs.",
      result: "A first-time traveller can see the way from the door to the bus in one look.",
      role: "Design competition entry: concept, planning, drawings and renders.",
    },
    blocks: [],
  },
  "iconic-indian-pavilion": {
    facts: [
      { value: "7,000", label: "sqm plot" },
      { value: "G+3", label: "floors, with one basement" },
      { value: "1", label: "branching canopy at the centre" },
      { value: "2021", label: "competition entry" },
    ],
    brief: {
      challenge: "Create an image people remember, and still leave most of the ground open to walk through.",
      approach: "One large hall becomes a family of gridshell domes around a branching canopy that shades the plaza.",
      result: "Each dome works as its own room, and the shaded centre is free for events and gatherings.",
      role: "Design competition entry: concept, form, drawings and renders.",
    },
    blocks: [],
  },
  "mixed-use-high-rise": {
    facts: [
      { value: "40%", label: "commercial" },
      { value: "30%", label: "offices" },
      { value: "25%", label: "homes" },
      { value: "5%", label: "recreation" },
    ],
    brief: {
      challenge: "Four uses share one address, but shoppers, office staff and residents should not get in each other's way.",
      approach: "Retail fills the base around an atrium. Offices, shops and homes each have their own core, so each group enters and moves separately.",
      result: "A busy public base at street level, with quieter uses stacked above it.",
      role: "Design competition entry: concept, planning, drawings and renders.",
    },
    blocks: [],
  },
  "corte-vetro-villa": {
    facts: [
      { value: "7", label: "distinct areas under one roof" },
      { value: "2", label: "separate majlis for men and women" },
      { value: "3", label: "materials: walnut, travertine and brass" },
      { value: "24", label: "rooms and views shown below" },
    ],
    brief: {
      challenge: "Host formal gatherings in the Gulf tradition, and still feel like a warm family home every other day.",
      approach: "Reception rooms are tall and symmetrical, family rooms lower and softer. One set of materials runs through all of them.",
      result: "Guests and family can use the house at the same time without crossing paths, and it still reads as one design.",
      role: "Led the interior architecture and design team: 3D modelling, mood boards, client meetings and construction drawings.",
    },
    blocks: [],
  },
  "irfan-khan-residence": {
    facts: [
      { value: "3", label: "levels: shared, private and wellness" },
      { value: "3", label: "ensuite bedrooms on the first floor" },
      { value: "60 ft", label: "rooftop terrace" },
      { value: "2026", label: "design and construction under way" },
    ],
    brief: {
      challenge: "Give a private family a formal, classical house that still works for everyday life.",
      approach: "Shared rooms stay on the ground floor, family bedrooms on the first, and the gym and terrace at the top, behind one ordered facade.",
      result: "Each floor has a clear purpose, and privacy increases as you go up.",
      role: "Led the architectural design and space planning, from concept into construction.",
    },
    blocks: [],
  },
  "mustafa-residence-renovation": {
    facts: [
      { value: "5", label: "rooms renovated" },
      { value: "1", label: "palette of timber, brass and warm neutrals" },
      { value: "2700-3000K", label: "warm light throughout" },
      { value: "2026", label: "design and construction under way" },
    ],
    brief: {
      challenge: "Renovate five rooms one after another without the house feeling like five different projects.",
      approach: "One fluted timber detail, one family of finishes and one colour of light repeat from room to room.",
      result: "Each room has its own mood, and all five belong together. Finishes are listed room by room below.",
      role: "Interior design and material selection.",
    },
    blocks: [],
  },
};

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return studies[slug];
}
