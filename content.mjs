// All site content lives here. Edit this file, then run `node build.mjs`.

export const person = {
  name: "Sam Lum",
  school: "Virginia Tech",
  discipline: "Mechanical Engineering",
  classOf: "2028",
  seeking: "Summer 2027 mechanical engineering internship",
  email: "slumme@vt.edu",
  phone: "(540) 480-6127",
  phoneHref: "tel:+15404806127",
  linkedin: "https://www.linkedin.com/in/sam-lum",
  linkedinLabel: "linkedin.com/in/sam-lum",
  resume: "assets/resume.pdf",
  headshot: "assets/img/misc/headshot.jpg",
};

export const building = {
  title: "Cooling Loop Test Rig",
  text:
    "A closed liquid-cooling loop with a controlled electric heat load, a radiator and fans, instrumented to measure heat rejection across flow rates and fan speeds — then compared against an ε-NTU prediction.",
};

export const tools = [
  "Ansys Mechanical", "Ansys Fluent", "Siemens NX", "Fusion 360", "SpaceClaim",
  "MATLAB", "Python", "Arduino", "Carlson Survey", "AutoCAD Civil 3D",
  "Trimble GPS", "Total Station", "3D Printing", "Excel", "Git",
];

export const skillGroups = [
  { label: "Simulation & Analysis", skills: ["Ansys Mechanical", "Ansys Fluent", "Ansys Meshing", "SpaceClaim", "MATLAB", "Excel"] },
  { label: "CAD & Design", skills: ["Siemens NX", "Fusion 360", "GD&T", "Product Design"] },
  { label: "Build & Fabrication", skills: ["3D Printing", "Laser Cutting", "CNC Machining", "Welding", "Carpentry"] },
  { label: "Electronics & Code", skills: ["Arduino", "IR Sensors", "Python", "Git", "Next.js"] },
  { label: "Survey & Civil", skills: ["AutoCAD Civil 3D", "Carlson Survey", "Trimble GPS", "Total Station"] },
];

export const certifications = [
  { name: "OSHA 10 — Construction", issuer: "OSHA Outreach Training Program", date: "Sep 2026" },
  { name: "Six Sigma White Belt", issuer: "Council for Six Sigma Certification", date: "Apr 2026" },
  { name: "MATLAB Onramp", issuer: "MathWorks", date: "Aug 2025" },
  { name: "MATLAB Desktop Tools & Troubleshooting Scripts", issuer: "MathWorks", date: "Aug 2025" },
];

export const experience = [
  {
    org: "Westwood Professional Services",
    role: "Survey Intern",
    when: "Summer 2026",
    text:
      "Field and office work on residential and commercial land development: GPS and total-station collection, survey processing in Carlson, surfaces, plats, grading plans and as-built drawings.",
    link: "work/westwood.html",
  },
  {
    org: "Moffett Paving & Excavating",
    role: "Construction",
    when: "",
    text:
      "Hands-on site work: paving, excavation, equipment operation, site preparation, and installing water and storm lines.",
  },
  {
    org: "Virginia Tech Men's Soccer",
    role: "Student Manager · Division I",
    when: "",
    text:
      "Equipment, logistics and game-day operations for a Division I program — forty people running on the same schedule.",
  },
  {
    org: "ASME at Virginia Tech",
    role: "General Member",
    when: "",
    text: "Staying connected to the wider engineering community outside coursework.",
  },
];

export const principles = [
  {
    title: "Design for the whole assembly",
    text:
      "On TouCan I learned a good mechanism means nothing if it doesn't fit the wiring, the motor and the user's hand all at once. That constraint-juggling is the part I enjoy.",
  },
  {
    title: "Sketch for manufacturability on day one",
    text:
      "After watching our first TouCan prototype turn into a packaging puzzle, I started designing for the build from the first sketch instead of fixing it later.",
  },
  {
    title: "Catch it before it leaves my hands",
    text:
      "Surveying taught me that a small measurement error costs someone else time and money down the line. I check my own numbers — against hand calcs, against lab data, against the field.",
  },
  {
    title: "Prepared beats talented",
    text:
      "Game-day logistics for a Division I program taught me that reliability isn't optional when forty people depend on the same schedule.",
  },
];

export const references = [
  {
    initials: "DH",
    name: "Daniel Hansen",
    org: "Westwood Professional Services",
    role: "Survey Manager · Internship Supervisor",
    text:
      "Supervised my Summer 2026 internship: field surveying, drafting, grading, residential development and construction documentation.",
    links: [
      { label: "Email", href: "mailto:daniel.hansen@westwoodps.com" },
      { label: "540-609-7437", href: "tel:+15406097437" },
    ],
  },
  {
    initials: "JM",
    name: "Jay Moffett",
    org: "Moffett Paving & Excavating",
    role: "Employer · Work Supervisor",
    text:
      "Supervised my construction work: paving, excavation, equipment operation, site prep, and water and storm line installation.",
    links: [{ label: "540-430-9112", href: "tel:+15404309112" }],
  },
  {
    initials: "RC",
    photo: "assets/img/misc/richard-clark.jpg",
    name: "Dr. Richard L. Clark, Jr.",
    org: "Virginia Tech",
    role: "Adjunct Faculty · Course Instructor",
    text:
      "Advised the TouCan product-development project and evaluated our team's process, CAD, prototype integration and final presentation.",
    links: [
      { label: "Email", href: "mailto:rlclark@vt.edu?subject=Reference%20Regarding%20Sam%20Lum" },
      { label: "VT profile ↗", href: "https://mlsoc.vt.edu/about/faculty-and-staff/richard-l--clark--jr-.html", external: true },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Case studies. Block types: text, list, figures, table, cards, steps */
/* ------------------------------------------------------------------ */

const I = (p) => `assets/img/${p}`;

export const projects = [
  {
    slug: "bolted-joint-fea",
    title: "Bolted Joint FEA",
    discipline: "Finite Element Analysis",
    when: "Fall 2026",
    summary: "Rebuilt a lab-tested preloaded bolted joint in Ansys and checked it against Shigley's hand method and Instron data.",
    cover: I("bolted-joint/interface-pressure.png"),
    card: { src: I("bolted-joint/interface-pressure.png"), zoom: 1.55, pos: "49% 49%" },
    coverFit: "contain",
    tags: ["Ansys Mechanical", "Contact", "Bolt Pretension", "Plasticity", "Validation"],
    meta: [
      ["Context", "Mechanical Design FE project, Virginia Tech"],
      ["Role", "Solo — modeling, analysis, validation, report"],
      ["Tools", "Ansys Mechanical 2025 R2, Excel"],
      ["Focus", "Preloaded joint validated against lab data"],
    ],
    lede:
      "In lab we preloaded a bolted joint and pulled it apart on an Instron. I rebuilt that joint in Ansys Mechanical to see how the external load splits between bolt and plates, when the plates separate, and whether the bolt yields — then compared it all with Shigley's hand method and the lab data.",
    highlight: { value: "684 lbf", label: "FE separation load — within 6% of the hand calc" },
    blocks: [
      {
        type: "list", label: "The model", title: "Rebuilding the lab joint",
        body: "Not every dimension was measured in lab, so the plates, washers and hardware use standard sizes and datasheet values. Materials come from the lab handout.",
        items: [
          "1/4-20 × 3 in. brass hex cap screw clamping two 2 × 2 in. aluminum 6061-T6 plates, with a washer, load washer and nut",
          "680 lbf preload — the value measured in lab — applied as a locked bolt pretension",
          "External load ramped 0 → 2,000 lbf on the top plate's outer ring with the bottom plate fixed, matching how the Instron pulled",
          "Plate-to-plate interface as frictional contact (μ = 0.2) so it can open; other interfaces bonded since they stay in compression",
          "Mesh refined to 0.035 in. on the hardware: 86,269 nodes, under the 128k student limit",
        ],
      },
      {
        type: "figures",
        items: [
          [I("bolted-joint/mesh-section.png"), "Section view of the mesh — 0.035 in. elements on the hardware, 0.1 in. on the plates"],
          [I("bolted-joint/mesh-convergence.png"), "Joint stiffness (bolt adjustment at preload) vs. node count"],
        ],
      },
      {
        type: "table", label: "Mesh convergence", title: "Refining until the answer stops moving",
        body: "Joint stiffness, joint constant and average bolt stress all leveled off by 0.035 in. The peak stress at the sharp nut-entry corner kept climbing — a singularity from unfilleted geometry, not a real value.",
        head: ["Element size", "Nodes", "C (FE)", "Stiffness Δ"],
        rows: [["0.06 in", "29,192", "0.00635", "—"], ["0.045 in", "49,820", "0.00633", "+0.34%"], ["0.035 in", "86,269", "0.00630", "+0.09%"]],
      },
      {
        type: "text", label: "Elastic results", title: "The plates carry the load until they separate",
        body: [
          "Below about 684 lbf, the external load mostly relieves clamping pressure between the plates, and the bolt load barely moves from its 680 lbf preload. The interface opens from the outer edge inward. Once it separates, the bolt carries the full external load — about 63 ksi in the shank at 2,000 lbf.",
        ],
      },
      {
        type: "figures", wide: true,
        items: [[I("bolted-joint/bolt-load-chart.png"), "Bolt load vs. external load: FE (with and without friction) and the Shigley hand calculation"]],
      },
      {
        type: "figures",
        items: [
          [I("bolted-joint/interface-pressure.png"), "Clamping pressure on the plate interface at preload, highest at the hole"],
          [I("bolted-joint/bolt-stress-2000.png"), "Bolt von Mises stress at 2,000 lbf (elastic)"],
        ],
      },
      {
        type: "text", label: "Plastic analysis", title: "Does the bolt keep its preload?",
        body: ["Brass yield strength varies, so I ran an elastic-plastic bolt at 50 ksi and 65 ksi, loaded it to 2,000 lbf and unloaded. At 50 ksi the whole shank yields and the joint loses all of its preload. At 65 ksi only the corners yield slightly, and 98.7% of the preload remains."],
      },
      {
        type: "figures", dark: true,
        items: [
          [I("bolted-joint/plastic-strain-50ksi.png"), "Sy = 50 ksi — the entire shank yields (max strain 0.348)"],
          [I("bolted-joint/plastic-strain-65ksi.png"), "Sy = 65 ksi — local corner yielding only (max strain 0.0021)"],
        ],
      },
      {
        type: "figures", wide: true, dark: true,
        items: [[I("bolted-joint/load-unload-chart.png"), "Load / unload: the 50 ksi bolt ends at zero preload, the 65 ksi bolt keeps 671 lbf"]],
      },
      {
        type: "table", label: "Validation", title: "FE vs. hand calculation vs. lab",
        body: "Stiffness and separation load agree with Shigley within 8%. The joint constant is ~10× lower in FE because Shigley assumes the load enters under the bolt head; here it's applied to the plates, so most of it relieves clamping pressure instead of reaching the bolt. Against the lab: the 50 ksi model leaves the bolt stretched 0.72 in., but the Instron only moved 0.036 in. — the real bolt behaved like the 65 ksi case.",
        head: ["Quantity", "FE", "Hand calc", "Difference"],
        rows: [
          ["Separation load P₀", "684 lbf", "728 lbf", "6%"],
          ["Bolt + member shortening at preload", "4.15 × 10⁻³ in", "3.83 × 10⁻³ in", "8%"],
          ["Joint constant C", "0.0063", "0.066", "Load path differs"],
        ],
      },
      {
        type: "cards", label: "Key findings", title: "What the model showed",
        items: [
          ["Keep the load below separation", "Past ~684 lbf the plates open and the bolt carries everything. Design to stay below it, or preload higher."],
          ["Where the load enters matters", "Loading the plates instead of under the bolt head cut the joint constant by 10× compared with the textbook method."],
          ["Bolt strength decides preload loss", "A 50 ksi bolt lost all preload after one 2,000 lbf cycle. A 65 ksi bolt lost 1.3% — closer to what the lab showed."],
          ["Peak stresses need judgment", "The corner peak kept rising with refinement because there are no fillets or threads. Average shank stress is the design number."],
        ],
      },
    ],
  },
  {
    slug: "cfd-straw-flow",
    title: "CFD Straw Flow",
    discipline: "Computational Fluid Dynamics",
    when: "Fall 2026",
    summary: "Checked a textbook Hagen–Poiseuille pressure drop against a full 3D laminar simulation in Ansys Fluent — and found where theory breaks.",
    cover: I("cfd-straw/12in-exit-contour.png"),
    card: { src: I("cfd-straw/12in-exit-contour.png"), zoom: 2.4, pos: "45% 52%" },
    coverFit: "contain",
    tags: ["Ansys Fluent", "Meshing", "Laminar Flow", "Entrance Length", "Validation"],
    meta: [
      ["Context", "Fluid Dynamics project, Virginia Tech"],
      ["Role", "CFD setup, runs and post-processing (team of 2)"],
      ["Tools", "Ansys Fluent 2025 R2, SpaceClaim, Ansys Meshing"],
      ["Focus", "Hand theory vs. 3D Navier–Stokes"],
    ],
    lede:
      "Air flows through a bundle of drinking straws used to straighten the flow after a pipe bend. We solved the pressure drop by hand with laminar pipe-flow theory, then simulated a single straw in Fluent and compared the two. I set up and ran the simulations and processed the results.",
    highlight: { value: "0.1%", label: "CFD vs. Hagen–Poiseuille gradient once flow is developed" },
    blocks: [
      {
        type: "text", label: "The problem", title: "How much pressure do the straws cost?",
        body: [
          "Air flows at 5.0 ft³/s through a 12-in. duct after a mitered bend. Tightly packed 0.25-in.-diameter, 12-in.-long straws fill the duct to straighten the flow. The question: how much extra pressure drop do they add?",
          "By hand, about 1,810 straws fit, so each carries 2.47 m/s. That's Re ≈ 1,075 — laminar. Assuming fully developed flow, Hagen–Poiseuille (Δp = 32μLV/D²) gives 10.68 Pa. The assignment: solve it with CFD, find the error, and explain it.",
        ],
      },
      {
        type: "figures", wide: true, contain: true,
        items: [[I("cfd-straw/geometry.png"), "Single-straw geometry"]],
      },
      {
        type: "list", label: "Simulation setup", title: "One straw, two lengths",
        body: "I ran the real 12-in. straw plus a 3-ft straw to test the fully developed assumption. Laminar theory says the flow needs ℓe = 0.06·Re·D ≈ 0.41 m to develop — longer than the 0.305 m straw.",
        items: [
          "One straw modeled instead of all 1,810, since each carries the same flow",
          "Inlet: uniform 2.47 m/s. Outlet: 0 Pa gauge. Wall: no slip",
          "Laminar steady solver, air at ρ = 1.23 kg/m³, μ = 1.79 × 10⁻⁵ Pa·s — same as the hand calc",
          "Swept hex mesh with inflation layers, ~205,000 cells for the 12-in. straw, min orthogonal quality 0.87",
          "Converged to residuals below 10⁻⁶",
        ],
      },
      {
        type: "figures",
        items: [
          [I("cfd-straw/3ft-residuals.png"), "Residuals for the 3-ft straw — converged in 175 iterations"],
          [I("cfd-straw/12in-entrance-contour.png"), "12-in. straw entrance: nearly uniform velocity"],
          [I("cfd-straw/3ft-exit-contour.png"), "3-ft straw exit: fully developed parabolic profile"],
        ],
      },
      {
        type: "text", label: "Velocity development", title: "Flat at the inlet, parabolic downstream",
        body: ["The walls slow the flow near them, so the core speeds up to carry the same mass. In the 12-in. straw the centerline reaches 4.82 m/s at the exit and is still rising. In the 3-ft straw it levels off at 4.92 m/s — very close to the 2V = 4.94 m/s theory predicts."],
      },
      {
        type: "figures",
        items: [
          [I("cfd-straw/12in-velocity.png"), "12-in. centerline velocity — never levels off"],
          [I("cfd-straw/3ft-velocity.png"), "3-ft centerline velocity — levels near 0.4 m, matching ℓe ≈ 0.41 m"],
        ],
      },
      {
        type: "figures", dark: true,
        items: [
          [I("cfd-straw/12in-pressure.png"), "12-in. static pressure — steep drop near the inlet"],
          [I("cfd-straw/3ft-pressure.png"), "3-ft static pressure — a straight line once developed"],
        ],
      },
      {
        type: "table", label: "Results", title: "Hand calculation vs. CFD",
        body: "Percent error is taken against CFD, since it solves the full equations without the fully developed assumption.",
        head: ["Case", "Hand Δp", "CFD Δp", "Error"],
        rows: [["12-in. straw (actual)", "10.68 Pa", "15.11 Pa", "29.3%"], ["3-ft straw (comparison)", "32.03 Pa", "36.79 Pa", "12.9%"]],
      },
      {
        type: "cards", label: "Key findings", title: "Where the error comes from",
        items: [
          ["The entrance region costs extra pressure", "While the profile develops, wall shear is higher and the core accelerates. Both take pressure the fully developed equation doesn't count."],
          ["The extra loss stays about the same", "Both straws lose ~4.7 Pa more than theory — an entrance loss coefficient K ≈ 1.26. In the longer straw it's a smaller share."],
          ["Theory holds once developed", "Past ~0.4 m the CFD gradient is 35.05 Pa/m, within 0.1% of Hagen–Poiseuille's 35.07 Pa/m."],
          ["Short straws break the assumption", "The real straws are shorter than the entrance length, so the hand calc underpredicts by about 30%."],
        ],
      },
    ],
  },
  {
    slug: "toucan",
    title: "TouCan",
    discipline: "Product Design",
    when: "Virginia Tech",
    summary: "A motor-driven trash can attachment that makes sealing and removing a full bag easier. Lead CAD and lead prototype builder.",
    cover: I("toucan/toucan1.jpg"),
    tags: ["Siemens NX", "Mechanical Design", "Arduino", "3D Printing", "Team of 4"],
    meta: [
      ["Role", "Lead CAD designer & lead prototype developer"],
      ["Team", "Four engineering students"],
      ["Tools", "Siemens NX, Arduino, 3D printing, hand fabrication"],
      ["Outcome", "Functional prototype"],
    ],
    lede:
      "TouCan adds a compact mechanical and electronic system to a standard household trash can instead of replacing the container. I took the concept from early sketches through a working physical assembly while the rest of the team handled supporting electronics and testing.",
    highlight: { value: "1 assembly", label: "motor, rack-and-pinion, Arduino, OLED and wiring — packaged at the rim" },
    blocks: [
      {
        type: "steps", label: "Timeline", title: "From an everyday problem to a working system",
        items: [
          ["Problem", "Identified an everyday waste-removal challenge."],
          ["Concepts", "Explored mechanisms, layouts and user interactions."],
          ["CAD", "Developed the assembly and packaging in NX."],
          ["Prototype", "Integrated the mechanical and electronic systems."],
          ["Present", "Demonstrated the final design and process."],
        ],
      },
      {
        type: "text", label: "The problem", title: "Full bags get difficult at exactly the wrong moment",
        body: [
          "An overfilled bag is awkward to close, hard to lift, and pressed tight against the container. You end up gathering and tying it while managing its weight and avoiding spills.",
          "The question was whether part of that process could be built into the can itself — not to overcomplicate the product, but to help the user right when the bag is ready to come out.",
        ],
      },
      {
        type: "figures",
        items: [
          [I("toucan/toucan-assembly.png"), "Full assembly in Siemens NX"],
          [I("toucan/toucan-housing.png"), "Enclosure and mounting features"],
          [I("toucan/toucan-electronics.png"), "Internal electronics packaging"],
        ],
      },
      {
        type: "text", label: "Design process", title: "CAD before fabrication",
        body: [
          "I modeled the enclosure, internal components, mounting features and drive system in Siemens NX before any physical parts were made. Assembly modeling caught interference, packaging and access problems before they became prototype problems.",
          "The prototype combined 3D-printed components, a DC motor, a rack-and-pinion mechanism, controls, wiring, an Arduino and an OLED display into a single demonstrable system — every change constrained by the limited space around the can's rim.",
        ],
      },
      {
        type: "cards", label: "Engineering challenges", title: "Not one component — making every component coexist",
        items: [
          ["Component packaging", "Motor, electronics, display, wiring and structure all had to fit a compact attachment without interfering with normal use."],
          ["Mechanical integration", "The drive had to transfer motion consistently while staying compact, accessible and supported."],
          ["Wire routing", "Connections had to stay accessible for assembly, organized, protected and clear of the moving mechanism."],
          ["User interaction", "Display and controls placed for visibility and ease of use, with internals protected."],
        ],
      },
      {
        type: "figures",
        items: [
          [I("toucan/toucan-prototype.png"), "Integrated physical prototype"],
          [I("toucan/toucan-team.png"), "The four-person team"],
        ],
      },
      {
        type: "text", label: "What I learned", title: "Good engineering is often the work between the components",
        body: [
          "TouCan showed me how quickly a product becomes an integration problem. Mounting, wiring, manufacturability, access, interaction and appearance had to be solved together, not one at a time.",
          "Next iteration: a smaller enclosure, fewer parts, a quieter and more efficient motor, better sensing and wire management, and production-ready molded components. Advised by Dr. Richard L. Clark, Jr.",
        ],
      },
    ],
  },
  {
    slug: "westwood",
    title: "Westwood Professional Services",
    discipline: "Survey Internship",
    when: "Summer 2026",
    summary: "Field-to-office survey work on land development: GPS and total-station collection, Carlson processing, surfaces, plats, grading and as-builts.",
    cover: I("westwood/westwood-overview.jpg"),
    tags: ["Carlson Survey 2024", "AutoCAD", "Trimble GPS", "Total Station", "Drafting"],
    meta: [
      ["Position", "Survey Intern"],
      ["Split", "Field and office"],
      ["Deliverables", "Plats, surfaces, grading plans, as-builts"],
      ["Projects", "Residential development & commercial sites"],
    ],
    lede:
      "I supported land-development projects through the entire survey workflow — measurements collected on site, then processing, drafting, review and final documentation back in the office.",
    highlight: { value: "Field → Office", label: "the full survey workflow, both sides" },
    blocks: [
      {
        type: "steps", label: "Workflow", title: "From field observations to usable documentation",
        items: [
          ["Collect", "Field data with GPS, total station, data collector and prism."],
          ["Process", "Survey observations and point data."],
          ["Draft", "Existing conditions, linework and surfaces."],
          ["Document", "Plats, grading and improvement plans."],
          ["Verify", "Constructed conditions against design."],
        ],
      },
      {
        type: "figures",
        items: [
          [I("westwood/field-work.png"), "Field collection"],
          [I("westwood/curb-stakeout.png"), "Curb stakeout"],
          [I("westwood/house-staking.JPEG"), "House staking"],
        ],
      },
      {
        type: "text", label: "Office", title: "Survey drafting and data processing",
        body: ["I processed GPS and total-station observations and turned them into organized drawings in Carlson Survey and AutoCAD — linework, existing-ground surfaces, plats, documented property improvements, and support for grading and site-development plans."],
      },
      {
        type: "figures",
        items: [
          [I("westwood/residential-lot-development.png"), "Residential lot development — geometry, setbacks, easements, building placement"],
          [I("westwood/grading-design.png"), "Grading design — contours, finished elevations, drainage"],
        ],
      },
      {
        type: "text", label: "Field", title: "Survey collection and site verification",
        body: [
          "In the field I collected existing-condition, utility, construction, improvement and as-built information. As-built work meant holding the tolerances that matter for corner marks, boundary marks and constructed utilities, then folding those measurements into project drawings and records.",
        ],
      },
      {
        type: "figures",
        items: [
          [I("westwood/storm-sewer-profiles.png"), "As-built storm sewer profiles"],
          [I("westwood/as-built-plan.png"), "As-built plan"],
          [I("westwood/construction-documentation.jpg"), "Construction documentation"],
        ],
      },
      {
        type: "text", label: "What I learned", title: "Accurate drawings begin with reliable field information",
        body: ["A small field error ripples through linework, surfaces, quantities, layouts and final documents. Moving between the field and the office showed me how tightly surveying, civil design, construction and documentation depend on each other. Supervised by Daniel Hansen, Survey Manager."],
      },
    ],
  },
  {
    slug: "ir-crosswalk",
    title: "IR Smart Crosswalk",
    discipline: "Engineering Design",
    when: "Virginia Tech",
    summary: "A proof-of-concept pedestrian detection system: infrared sensors trigger a driver warning without anyone pressing a button.",
    cover: I("ir-crosswalk/ir-crosswalk-hero.png"),
    tags: ["Fusion 360", "IR Sensors", "Arduino", "Rapid Prototyping"],
    meta: [
      ["Role", "Lead CAD designer"],
      ["Tools", "Fusion 360, Arduino, infrared sensors"],
      ["Type", "Engineering design project"],
      ["Focus", "Pedestrian safety & product development"],
    ],
    lede:
      "Traditional crosswalk warnings depend on someone pressing a button. Our team explored a system that detects pedestrians automatically with infrared sensors and warns approaching drivers. I led the mechanical design, CAD, component layout and physical prototype.",
    highlight: { value: "Detect → Alert", label: "no button press required" },
    blocks: [
      {
        type: "list", label: "Design goals", title: "Warn drivers before the pedestrian steps out",
        body: "A warning is only useful if it activates before the pedestrian enters the roadway — especially in low light or visually busy environments.",
        items: [
          "Detect pedestrians approaching or entering a crosswalk",
          "Alert drivers without requiring a button press",
          "Use low-cost components suitable for a proof of concept",
          "Create a compact housing for the electronics",
        ],
      },
      {
        type: "figures",
        items: [
          [I("ir-crosswalk/ir-crosswalk-concept.png"), "Concept"],
          [I("ir-crosswalk/ir-crosswalk-system.png"), "System layout"],
        ],
      },
      {
        type: "steps", label: "Operation", title: "Detect, process, alert",
        items: [
          ["Detect", "IR sensors pick up a pedestrian entering the detection area."],
          ["Process", "The controller decides when the warning should activate."],
          ["Alert", "A visual warning draws approaching drivers' attention."],
        ],
      },
      {
        type: "text", label: "Mechanical design", title: "A housing built around real components",
        body: ["The housing had to organize the electronics, give the sensors clear openings, and stay simple enough to manufacture. I refined the Fusion 360 model around the actual component dimensions rather than designing for appearance."],
      },
      {
        type: "figures",
        items: [
          [I("ir-crosswalk/ir-crosswalk-cad-1.png"), "Assembly development in Fusion 360"],
          [I("ir-crosswalk/ir-crosswalk-cad-2.png"), "Sensor enclosure and component layout"],
          [I("ir-crosswalk/ir-crosswalk-prototype.jpg"), "Physical prototype"],
        ],
      },
      {
        type: "cards", label: "Lessons learned", title: "A working demo is not a road-ready system",
        items: [
          ["Design around real components", "Component dimensions and cable clearances should drive enclosure geometry from the start."],
          ["Sensor placement matters", "Detection quality depends heavily on sensor angle, range and surroundings."],
          ["Proof of concept ≠ field ready", "Deployment needs weatherproofing, redundancy, power management and testing across lighting and traffic."],
          ["Mechanical and electrical are one system", "Housing, wiring, sensors and controls have to be developed together."],
        ],
      },
    ],
  },
  {
    slug: "miata",
    title: "Miata Maintenance & Repair",
    discipline: "Automotive",
    when: "Summer 2026",
    summary: "Catalytic converter replacement, headlight wiring repair and suspension inspection on a Mazda MX-5 Miata.",
    cover: I("miata/miata-hero.jpeg"),
    tags: ["Exhaust", "Electrical Troubleshooting", "Suspension", "Hands-on"],
    meta: [
      ["Vehicle", "Mazda MX-5 Miata"],
      ["When", "Summer 2026"],
      ["Crew", "With a friend, over several days"],
      ["Focus", "Mechanical repair, electrical troubleshooting, inspection"],
    ],
    lede:
      "A short hands-on project working through exhaust, lighting and suspension issues. Rather than swapping parts blind, the work meant understanding how each system was assembled, accessing it safely, tracing connections, and checking the car after.",
    highlight: { value: "3 systems", label: "exhaust, lighting, suspension" },
    blocks: [
      {
        type: "cards", label: "Work completed", title: "Repair & inspection",
        items: [
          ["Catalytic converter replacement", "Worked under the car to identify the exhaust connections, remove the old converter and install the replacement in alignment — around limited access and heat-cycled hardware."],
          ["Headlight wiring repair", "Inspected, traced and repaired wiring before reinstalling and testing the headlight assemblies."],
          ["Suspension inspection", "Raised and supported the car to check suspension components for wear and looseness."],
        ],
      },
      {
        type: "figures",
        items: [
          [I("miata/miata-lifted.jpeg"), "Raised for underbody and suspension inspection"],
          [I("miata/catalytic-converter.jpeg"), "Removed catalytic converter"],
          [I("miata/catalytic-converter-installed.jpeg"), "Replacement installed"],
        ],
      },
      {
        type: "text", label: "Takeaway", title: "Trace it methodically",
        body: ["The lighting work reinforced tracing connections methodically instead of treating an electrical problem as a component failure. Short project, but real practice with interconnected mechanical and electrical vehicle systems."],
      },
      {
        type: "figures",
        items: [
          [I("miata/miata-engine-bay.jpeg"), "Engine bay"],
          [I("miata/headlight-install.jpeg"), "Headlight installed after wiring repair"],
        ],
      },
    ],
  },
  {
    slug: "atlas",
    title: "Atlas",
    discipline: "Systems Design",
    when: "2026",
    summary: "A personal AI-assisted knowledge system that plans my days, files my notes and tracks my projects. In daily use since August 2026.",
    cover: I("misc/atlas-graph.png"),
    coverFit: "contain",
    tags: ["Obsidian", "Claude Code", "Automation", "Governance"],
    meta: [
      ["Role", "System designer"],
      ["Timeline", "Built Summer 2026, daily use since Aug 2026"],
      ["Tools", "Obsidian, Claude Code, AI"],
      ["Focus", "Knowledge management & workflow automation"],
    ],
    lede:
      "Atlas is a structured second brain rather than a pile of notes. Projects, academics, people, planning and knowledge each have a defined home, and AI runs as a processing layer on top — following written rules for organization, permissions and automation.",
    highlight: { value: "Daily", label: "in use every day since August 2026" },
    blocks: [
      {
        type: "list", label: "System features", title: "Information that's usable, not just stored",
        items: [
          "Structured organization for projects, academics, career and planning",
          "Automated morning brief, daily plan, midday check and nightly close-out — one file per day",
          "Nightly filing of new captures into people, projects, health logs and tasks",
          "Weekly reviews and exam study plans built from course material in the vault",
          "Handwritten lecture notes converted into searchable, linked course notes",
          "Defined permission levels and governance rules, with every automated change logged",
        ],
      },
      {
        type: "figures", wide: true, contain: true, dark: true,
        items: [[I("misc/atlas-graph.png"), "The vault's graph, November 2026. Each dot is a note, each line a link."]],
      },
      {
        type: "text", label: "Lessons learned", title: "A system worth using takes refinement",
        body: [
          "The first version worked on paper. Making it worth using every day took weeks of running it on real information, finding where it broke, and fixing it — especially where the vault, the AI and the scheduled automation had to cooperate reliably.",
          "The build is complete. The work now is maintenance: tightening rules when something breaks and keeping the system accurate as the semester changes.",
        ],
      },
    ],
  },
];
