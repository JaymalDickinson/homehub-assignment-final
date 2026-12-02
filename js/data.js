// Mock data for the HomeHub prototype.
// All names and posts are made up. No real people.

const categories = ["Kitchen", "Bathroom", "Garden", "Living Room", "Repairs"];

// turns "Living Room" into "living-room" for image file names
function categorySlug(name) {
  return name.toLowerCase().replace(/ /g, "-");
}

const projects = [
  {
    id: 1,
    title: "Paint old kitchen cupboard doors",
    category: "Kitchen",
    difficulty: "Easy",
    cost: 45,
    time: "1 weekend",
    author: "SamDIY",
    date: "2026-10-02",
    likes: 34,
    needsPro: false,
    tags: ["paint", "cupboards", "budget"],
    summary: "Give tired cupboard doors a new look with primer and furniture paint instead of buying new ones.",
    materials: [
      { item: "Sugar soap", cost: 5 },
      { item: "Fine sandpaper", cost: 4 },
      { item: "Primer (750ml)", cost: 14 },
      { item: "Furniture paint (750ml)", cost: 18 },
      { item: "Small foam roller", cost: 4 }
    ],
    steps: [
      "Take the doors off and remove the handles.",
      "Clean them with sugar soap and let them dry.",
      "Lightly sand so the primer sticks.",
      "Apply one coat of primer and leave overnight.",
      "Apply two thin coats of paint, drying between coats.",
      "Put the handles back on and rehang the doors."
    ]
  },
  {
    id: 2,
    title: "Re-seal a leaking bath edge",
    category: "Bathroom",
    difficulty: "Easy",
    cost: 15,
    time: "2 hours + 24h drying",
    author: "Priya_H",
    date: "2026-09-18",
    likes: 51,
    needsPro: false,
    tags: ["silicone", "leak", "sealant"],
    summary: "Old mouldy silicone lets water get behind the bath. Cut it out and put a fresh bead down.",
    materials: [
      { item: "Silicone remover tool", cost: 4 },
      { item: "Bathroom silicone (white)", cost: 7 },
      { item: "Masking tape", cost: 2 },
      { item: "Cloths", cost: 2 }
    ],
    steps: [
      "Cut out the old silicone with the remover tool.",
      "Clean and fully dry the gap.",
      "Fill the bath with water so it sits at its lowest point.",
      "Tape both sides of the gap and run a steady bead.",
      "Smooth with a wet finger and pull the tape off straight away.",
      "Leave 24 hours before emptying the bath."
    ]
  },
  {
    id: 3,
    title: "Build a raised vegetable bed",
    category: "Garden",
    difficulty: "Medium",
    cost: 80,
    time: "1 day",
    author: "GreenThumbJo",
    date: "2026-08-30",
    likes: 42,
    needsPro: false,
    tags: ["wood", "vegetables", "outdoor"],
    summary: "A simple 2m x 1m raised bed made from treated timber boards.",
    materials: [
      { item: "Treated timber boards x6", cost: 48 },
      { item: "Corner posts x4", cost: 10 },
      { item: "Exterior screws", cost: 7 },
      { item: "Weed membrane", cost: 8 },
      { item: "Topsoil (bags)", cost: 7 }
    ],
    steps: [
      "Pick a sunny, level spot.",
      "Cut the boards to length (or ask the shop to).",
      "Screw boards to the corner posts to make the frame.",
      "Lay weed membrane on the ground.",
      "Place the frame and fill with soil."
    ]
  },
  {
    id: 4,
    title: "Hang floating shelves on a plasterboard wall",
    category: "Living Room",
    difficulty: "Medium",
    cost: 35,
    time: "3 hours",
    author: "SamDIY",
    date: "2026-10-12",
    likes: 27,
    needsPro: false,
    tags: ["shelves", "plasterboard", "drilling"],
    summary: "How to use the right wall fixings so the shelves do not pull out of the wall.",
    materials: [
      { item: "Floating shelf x2", cost: 24 },
      { item: "Plasterboard fixings", cost: 6 },
      { item: "Spirit level", cost: 5 }
    ],
    steps: [
      "Use a cable and pipe detector before drilling.",
      "Mark the shelf height with a spirit level.",
      "Drill holes and fit the plasterboard fixings.",
      "Screw the bracket on and check it is level.",
      "Slide the shelf on."
    ]
  },
  {
    id: 5,
    title: "Fix a dripping kitchen tap",
    category: "Repairs",
    difficulty: "Easy",
    cost: 8,
    time: "1 hour",
    author: "Priya_H",
    date: "2026-07-21",
    likes: 63,
    needsPro: false,
    tags: ["tap", "plumbing", "washer"],
    summary: "Most drips are caused by a worn washer or cartridge. Swap it and save water.",
    materials: [
      { item: "Replacement washer / cartridge", cost: 6 },
      { item: "Plumber's grease", cost: 2 }
    ],
    steps: [
      "Turn off the water at the isolation valve under the sink.",
      "Open the tap to drain left over water.",
      "Remove the tap head and take out the old washer.",
      "Fit the new washer with a little grease.",
      "Put the tap back together and turn the water on."
    ]
  },
  {
    id: 6,
    title: "Replace a ceiling light fitting",
    category: "Living Room",
    difficulty: "Hard",
    cost: 60,
    time: "Half day",
    author: "ElecMike",
    date: "2026-09-05",
    likes: 19,
    needsPro: true,
    tags: ["electrical", "lighting"],
    summary: "Choosing a new light is easy, but the wiring should be done by a qualified electrician.",
    materials: [
      { item: "New ceiling light", cost: 45 },
      { item: "Electrician call-out (estimate)", cost: 15 }
    ],
    steps: [
      "Choose a light that suits the ceiling height.",
      "Book a qualified electrician to fit it.",
      "Ask for the work to be certified if needed."
    ]
  },
  {
    id: 7,
    title: "Grout refresh for shower tiles",
    category: "Bathroom",
    difficulty: "Medium",
    cost: 25,
    time: "1 day",
    author: "TileTom",
    date: "2026-06-14",
    likes: 22,
    needsPro: false,
    tags: ["grout", "tiles", "mould"],
    summary: "Rake out stained grout and apply new waterproof grout to make the shower look new.",
    materials: [
      { item: "Grout rake", cost: 6 },
      { item: "Waterproof grout", cost: 12 },
      { item: "Grout float and sponge", cost: 7 }
    ],
    steps: [
      "Rake out the top few millimetres of old grout.",
      "Vacuum the dust out of the lines.",
      "Push new grout in with the float.",
      "Wipe off extra grout with a damp sponge.",
      "Leave to cure before using the shower."
    ]
  },
  {
    id: 8,
    title: "Make a herb planter from a pallet",
    category: "Garden",
    difficulty: "Easy",
    cost: 12,
    time: "3 hours",
    author: "GreenThumbJo",
    date: "2026-05-09",
    likes: 38,
    needsPro: false,
    tags: ["upcycle", "pallet", "herbs"],
    summary: "Turn a free wooden pallet into a vertical herb planter for a small garden or balcony.",
    materials: [
      { item: "Wooden pallet (heat treated, HT stamp)", cost: 0 },
      { item: "Landscape fabric", cost: 5 },
      { item: "Staples", cost: 2 },
      { item: "Compost", cost: 5 }
    ],
    steps: [
      "Check the pallet has an HT stamp (not chemically treated).",
      "Sand rough edges.",
      "Staple fabric to the back and bottom of each gap.",
      "Fill with compost and plant herbs."
    ]
  },
  {
    id: 9,
    title: "Remove a wall between kitchen and dining room",
    category: "Kitchen",
    difficulty: "Hard",
    cost: 3500,
    time: "1-2 weeks",
    author: "BuildBeth",
    date: "2026-04-22",
    likes: 15,
    needsPro: true,
    tags: ["structural", "open plan", "renovation"],
    summary: "Planning notes for an open plan kitchen. Load bearing walls need a structural engineer and building control.",
    materials: [
      { item: "Structural engineer report", cost: 500 },
      { item: "Steel beam (RSJ) supply and fit", cost: 2200 },
      { item: "Building control fee", cost: 400 },
      { item: "Plastering and making good", cost: 400 }
    ],
    steps: [
      "Get a structural engineer to check if the wall is load bearing.",
      "Apply to building control.",
      "Hire a builder to install supports and the beam.",
      "Plaster and decorate once signed off."
    ]
  },
  {
    id: 10,
    title: "Stop a squeaky floorboard",
    category: "Repairs",
    difficulty: "Easy",
    cost: 10,
    time: "1 hour",
    author: "TileTom",
    date: "2026-11-03",
    likes: 29,
    needsPro: false,
    tags: ["floor", "squeak", "screws"],
    summary: "Screw the loose board down to the joist. Check for pipes and cables first.",
    materials: [
      { item: "Flooring screws", cost: 6 },
      { item: "Talc powder", cost: 4 }
    ],
    steps: [
      "Find the joist under the squeaky board.",
      "Check for pipes and cables with a detector.",
      "Screw the board into the joist.",
      "Brush talc into the gaps for small squeaks."
    ]
  },
  {
    id: 11,
    title: "Draught-proof old sash windows",
    category: "Living Room",
    difficulty: "Medium",
    cost: 30,
    time: "Half day",
    author: "BuildBeth",
    date: "2026-11-15",
    likes: 46,
    needsPro: false,
    tags: ["draught", "windows", "energy"],
    summary: "Brush strips and foam tape can make a cold room a lot warmer for very little money.",
    materials: [
      { item: "Brush pile strip", cost: 14 },
      { item: "Foam tape", cost: 8 },
      { item: "Small tacks", cost: 8 }
    ],
    steps: [
      "Clean the frames.",
      "Fit brush strip where the sashes slide.",
      "Add foam tape to the top and bottom rails.",
      "Check the windows still open easily."
    ]
  },
  {
    id: 12,
    title: "Boiler pressure keeps dropping",
    category: "Repairs",
    difficulty: "Hard",
    cost: 120,
    time: "1 visit",
    author: "ElecMike",
    date: "2026-10-27",
    likes: 24,
    needsPro: true,
    tags: ["boiler", "gas", "heating"],
    summary: "You can top up pressure using the filling loop, but any work on a gas boiler must be done by a Gas Safe engineer.",
    materials: [
      { item: "Gas Safe engineer visit (estimate)", cost: 120 }
    ],
    steps: [
      "Check the manual on how to top up pressure safely.",
      "Look for drips around radiators and valves.",
      "If it keeps dropping, book a Gas Safe registered engineer."
    ]
  }
];
