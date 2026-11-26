(function () {
  "use strict";

  var AGENTS = {
    "daniel-reyes": {
      id: "daniel-reyes",
      name: "Daniel Reyes",
      role: "Senior Agent",
      neighborhoods: "Tribeca, SoHo, Financial District",
      phone: "212-555-0101",
      whatsapp: "212-555-0111",
      email: "daniel@larkline.example",
      photo: "https://images.pexels.com/photos/39974547/pexels-photo-39974547.jpeg?auto=compress&cs=tinysrgb&w=800",
      bio: "Nine years advising downtown loft and condo owners across Tribeca, SoHo, and the Seaport."
    },
    "priya-nair": {
      id: "priya-nair",
      name: "Priya Nair",
      role: "Senior Agent",
      neighborhoods: "Upper West Side, Upper East Side, Gramercy",
      phone: "212-555-0102",
      whatsapp: "212-555-0112",
      email: "priya@larkline.example",
      photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80",
      bio: "Specializes in prewar co-op board packages, classic six layouts, and park-facing residences."
    },
    "marcus-bell": {
      id: "marcus-bell",
      name: "Marcus Bell",
      role: "Agent",
      neighborhoods: "Midtown, Hudson Yards, Harlem",
      phone: "212-555-0103",
      whatsapp: "212-555-0113",
      email: "marcus@larkline.example",
      photo: "https://images.pexels.com/photos/37299139/pexels-photo-37299139.jpeg?auto=compress&cs=tinysrgb&w=800",
      bio: "Guides buyers and sellers between glass high-rises in Midtown and historic Harlem townhouses."
    },
    "sofia-lindqvist": {
      id: "sofia-lindqvist",
      name: "Sofia Lindqvist",
      role: "Agent",
      neighborhoods: "West Village, Chelsea, East Village",
      phone: "212-555-0104",
      whatsapp: "212-555-0114",
      email: "sofia@larkline.example",
      photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80",
      bio: "Focused on quiet village townhouses, gallery-district lofts, and walk-up co-ops downtown."
    }
  };

  var LISTINGS = [
    {
      slug: "cobblestone-loft",
      title: "Cobblestone Loft",
      neighborhood: "Tribeca",
      location: "Hudson St & Franklin St",
      type: "Loft",
      beds: "3 Beds",
      baths: "2 Baths",
      sqft: "2,100 sq ft",
      price: "$4,950,000",
      status: "For sale",
      agentId: "daniel-reyes",
      featured: true,
      summary: "Wide-plank oak floors, twelve-foot timber beams, and quiet western light above Hudson Street.",
      story: [
        "Set inside a landmarked 1890s warehouse near Hudson and Franklin Streets, Cobblestone Loft preserves the generous volume of classic Tribeca living without feeling cavernous. Original timber columns frame an open thirty-foot living and dining room anchored by oversized mahogany windows.",
        "The kitchen sits slightly recessed behind custom fluted oak cabinetry, keeping culinary prep tucked away during quiet evenings. Three well-separated bedrooms enjoy interior courtyard hush, while the primary suite includes a deep dressing corridor and limestone bath."
      ],
      highlights: [
        ["Building Era", "Prewar cast-iron & brick warehouse, converted to boutique condominium lofts"],
        ["Ceiling Height", "11 ft 8 in clear height with exposed structural beams"],
        ["Light & Exposure", "Double-aspect west and north exposures over Hudson Street"],
        ["Ownership Context", "Condominium with flexible subletting and low common charges"]
      ],
      blockTitle: "Morning coffee on Hudson and Franklin",
      blockCopy: "Step outside onto quiet Belgian block corners lined with independent bakeries, bookshops, and tree-shaded pocket parks. Hudson River Park sits two blocks west, while the 1, A, C, and E trains keep every corner of Manhattan within easy reach.",
      blockPhoto: "https://images.unsplash.com/photo-1671480027631-ce9135a6c9a8?auto=format&fit=crop&w=1400&q=80",
      gallery: [
        {
          src: "https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=1400",
          alt: "Sunlit Tribeca loft living room with high ceilings and warm oak floors"
        },
        {
          src: "https://images.pexels.com/photos/7195739/pexels-photo-7195739.jpeg?auto=compress&cs=tinysrgb&w=1200",
          alt: "Warm minimalist wood kitchen inside Cobblestone Loft"
        },
        {
          src: "https://images.pexels.com/photos/8135492/pexels-photo-8135492.jpeg?auto=compress&cs=tinysrgb&w=1200",
          alt: "Quiet primary bedroom suite with soft natural window light"
        }
      ]
    },
    {
      slug: "west-village-townhouse",
      title: "West Village Townhouse",
      neighborhood: "West Village",
      location: "W 11th St & Bleecker St",
      type: "Townhouse",
      beds: "4 Beds",
      baths: "4 Baths",
      sqft: "3,200 sq ft",
      price: "$8,750,000",
      status: "For sale",
      agentId: "sofia-lindqvist",
      featured: true,
      summary: "Restored brick townhouse with a walled south garden off one of the quietest blocks in the Village.",
      story: [
        "Tucked just off the corner of West 11th and Bleecker Streets, this nineteenth-century single-family brick residence pairs classic parlor-floor proportions with a calm private garden courtyard.",
        "Original marble mantels and tall shuttered windows anchor the parlor level, leading down to a sunlit garden kitchen and dining terrace framed by mature ivy and bluestone pavers."
      ],
      highlights: [
        ["Architecture", "Federal-style red brick townhouse with restored brownstone stoop"],
        ["Outdoor Space", "Private south-facing walled garden plus top-floor terrace"],
        ["Fireplaces", "Three working wood-burning marble fireplaces"],
        ["Ownership Context", "Fee simple single-family townhouse, ready for immediate occupancy"]
      ],
      blockTitle: "Tree canopies along West 11th Street",
      blockCopy: "Life here moves at a slower Manhattan pace: morning strolls past stoop gardens, corner espresso bars along Bleecker, and quiet evening walks toward Abingdon Square.",
      blockPhoto: "https://images.unsplash.com/photo-1691513744912-bae96190a996?auto=format&fit=crop&w=1400&q=80",
      gallery: [
        {
          src: "https://images.pexels.com/photos/2082087/pexels-photo-2082087.jpeg?auto=compress&cs=tinysrgb&w=1400",
          alt: "Parlor level living salon inside the West Village Townhouse"
        },
        {
          src: "https://images.pexels.com/photos/18285887/pexels-photo-18285887/free-photo-of-luxury-kitchen-in-a-house.jpeg?auto=compress&cs=tinysrgb&w=1200",
          alt: "Dark wood and marble garden-level chef kitchen"
        },
        {
          src: "https://images.pexels.com/photos/8135492/pexels-photo-8135492.jpeg?auto=compress&cs=tinysrgb&w=1200",
          alt: "Upper floor primary suite overlooking quiet courtyard trees"
        }
      ]
    },
    {
      slug: "cast-iron-loft",
      title: "Cast-Iron Loft",
      neighborhood: "SoHo",
      location: "Greene St & Prince St",
      type: "Loft",
      beds: "2 Beds",
      baths: "2 Baths",
      sqft: "1,900 sq ft",
      price: "$3,950,000",
      status: "Sold",
      agentId: "daniel-reyes",
      featured: true,
      summary: "Full-floor SoHo residence with arched cast-iron windows overlooking Greene Street.",
      story: [
        "Represented exclusively by Daniel Reyes, Cast-Iron Loft attracted three qualified offers within three weeks through private previews and targeted neighborhood outreach.",
        "Four monumental arched windows flood the front salon with east light across Greene Street's historic cast-iron row, balanced by quiet bedrooms tucked toward the rear."
      ],
      highlights: [
        ["Outcome", "Sold smoothly through Larkline Estates private representation"],
        ["Floorplan", "Keyed elevator opening directly into a full-floor loft"],
        ["Windows", "Four landmark arched cast-iron windows facing Greene Street"],
        ["Ownership Context", "Boutique SoHo co-op with strong financials"]
      ],
      blockTitle: "Cobblestones and cast iron on Greene Street",
      blockCopy: "Greene and Prince sit at the architectural heart of SoHo, combining quiet morning galleries with neighborhood dining and effortless subway access.",
      blockPhoto: "https://images.unsplash.com/photo-1671480027631-ce9135a6c9a8?auto=format&fit=crop&w=1400&q=80",
      gallery: [
        {
          src: "https://images.pexels.com/photos/8146330/pexels-photo-8146330.jpeg?auto=compress&cs=tinysrgb&w=1400",
          alt: "Open-plan SoHo cast-iron loft living space"
        },
        {
          src: "https://images.pexels.com/photos/7195739/pexels-photo-7195739.jpeg?auto=compress&cs=tinysrgb&w=1200",
          alt: "Bespoke wood kitchen overlooking the main living gallery"
        },
        {
          src: "https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=1200",
          alt: "Bright loft lounge corner with historic window proportions"
        }
      ]
    },
    {
      slug: "riverside-classic",
      title: "Riverside Classic",
      neighborhood: "Upper West Side",
      location: "Riverside Dr & W 86th St",
      type: "Co-op",
      beds: "3 Beds",
      baths: "2 Baths",
      sqft: "1,850 sq ft",
      price: "$2,850,000",
      status: "For sale",
      agentId: "priya-nair",
      featured: true,
      summary: "Graceful prewar co-op with Hudson treetop views, formal dining room, and full-time attended lobby.",
      story: [
        "Located along a leafy stretch of Riverside Drive at West 86th Street, this classic prewar home opens through an inviting gallery into side-by-side living and formal dining rooms.",
        "Herringbone oak floors, beamed ceilings, and quiet west-facing windows bring soft afternoon river light across every main room."
      ],
      highlights: [
        ["Building Type", "Full-service prewar co-op with 24-hour attended lobby"],
        ["Layout", "Classic six proportions with true formal dining room"],
        ["Views", "Filtered Hudson River and Riverside Park treetop views"],
        ["Board Guidance", "Priya Nair oversees every detail of your board application"]
      ],
      blockTitle: "Under the elms of Riverside Drive",
      blockCopy: "Riverside Park is directly across the street for morning runs and weekend benches, with neighborhood markets and express trains one avenue east on Broadway.",
      blockPhoto: "https://images.unsplash.com/photo-1542042238232-3a0b14425b71?auto=format&fit=crop&w=1400&q=80",
      gallery: [
        {
          src: "https://images.pexels.com/photos/276724/pexels-photo-276724.jpeg?auto=compress&cs=tinysrgb&w=1400",
          alt: "Classic Upper West Side prewar living room"
        },
        {
          src: "https://images.pexels.com/photos/2030037/pexels-photo-2030037.jpeg?auto=compress&cs=tinysrgb&w=1200",
          alt: "Warm sitting area with traditional architectural trim"
        },
        {
          src: "https://images.pexels.com/photos/7195739/pexels-photo-7195739.jpeg?auto=compress&cs=tinysrgb&w=1200",
          alt: "Updated windowed kitchen with custom wood cabinetry"
        }
      ]
    },
    {
      slug: "park-view-residence",
      title: "Park View Residence",
      neighborhood: "Upper East Side",
      location: "Madison Ave & E 79th St",
      type: "Condo",
      beds: "2 Beds",
      baths: "2 Baths",
      sqft: "1,400 sq ft",
      price: "$3,250,000",
      status: "Under contract",
      agentId: "priya-nair",
      featured: true,
      summary: "Refined two-bedroom condominium steps from Museum Mile and Central Park.",
      story: [
        "Set just off Madison Avenue near East 79th Street, Park View Residence pairs condominium flexibility with quiet, residential scale.",
        "Large casement windows bring calm morning light into the corner living room, with split bedrooms offering privacy for guests or a dedicated study."
      ],
      highlights: [
        ["Status", "Currently under contract through Priya Nair"],
        ["Location", "Half a block from Central Park and Museum Mile"],
        ["Layout", "Split two-bedroom floorplan with two marble baths"],
        ["Ownership Context", "Full-service Upper East Side condominium"]
      ],
      blockTitle: "Quiet elegance off Madison Avenue",
      blockCopy: "Surrounded by limestone townhouses, independent galleries, and shaded paths into Central Park just west of Fifth Avenue.",
      blockPhoto: "https://images.unsplash.com/photo-1542042238232-3a0b14425b71?auto=format&fit=crop&w=1400&q=80",
      gallery: [
        {
          src: "https://images.pexels.com/photos/2030037/pexels-photo-2030037.jpeg?auto=compress&cs=tinysrgb&w=1400",
          alt: "Bright Upper East Side condominium living room"
        },
        {
          src: "https://images.pexels.com/photos/18285887/pexels-photo-18285887/free-photo-of-luxury-kitchen-in-a-house.jpeg?auto=compress&cs=tinysrgb&w=1200",
          alt: "Marble kitchen island and custom dark wood millwork"
        },
        {
          src: "https://images.pexels.com/photos/8135492/pexels-photo-8135492.jpeg?auto=compress&cs=tinysrgb&w=1200",
          alt: "Serene primary bedroom overlooking East 79th Street"
        }
      ]
    },
    {
      slug: "harlem-brownstone",
      title: "Harlem Brownstone",
      neighborhood: "Harlem",
      location: "W 122nd St & Lenox Ave",
      type: "Townhouse",
      beds: "5 Beds",
      baths: "3 Baths",
      sqft: "3,600 sq ft",
      price: "$3,450,000",
      status: "For sale",
      agentId: "marcus-bell",
      featured: true,
      summary: "Expansive twenty-foot-wide brownstone with original woodwork, double parlor, and sunny backyard.",
      story: [
        "Standing twenty feet wide in the Mount Morris Park neighborhood, this restored brownstone retains pocket doors, inlaid parquet floors, and tall carved pier mirrors across the parlor level.",
        "Five generous bedrooms span the upper floors, paired with a landscaped garden level designed for indoor-outdoor gatherings."
      ],
      highlights: [
        ["Width & Scale", "Twenty-foot width offering 3,600 sq ft across four stories"],
        ["Original Details", "Restored pocket doors, wainscoting, and decorative mantels"],
        ["Garden", "Deep fenced garden shaded by mature cherry and birch trees"],
        ["Transit", "Moments from 125th Street express trains and neighborhood cafes"]
      ],
      blockTitle: "Historic stoops near Mount Morris Park",
      blockCopy: "A community-rooted block known for restored Romanesque Revival brownstones, Marcus Garvey Park mornings, and acclaimed neighborhood restaurants along Lenox Avenue.",
      blockPhoto: "https://images.unsplash.com/photo-1542042238232-3a0b14425b71?auto=format&fit=crop&w=1400&q=80",
      gallery: [
        {
          src: "https://images.pexels.com/photos/8082324/pexels-photo-8082324.jpeg?auto=compress&cs=tinysrgb&w=1400",
          alt: "Sun-filled upper floor living space inside Harlem Brownstone"
        },
        {
          src: "https://images.pexels.com/photos/2082087/pexels-photo-2082087.jpeg?auto=compress&cs=tinysrgb&w=1200",
          alt: "Classic parlor floor living room with tall windows"
        },
        {
          src: "https://images.pexels.com/photos/18285887/pexels-photo-18285887/free-photo-of-luxury-kitchen-in-a-house.jpeg?auto=compress&cs=tinysrgb&w=1200",
          alt: "Chef kitchen with stone countertops and generous island"
        }
      ]
    },
    {
      slug: "seaport-apartment",
      title: "Seaport Apartment",
      neighborhood: "Financial District",
      location: "Water St & Fulton St",
      type: "Condo",
      beds: "1 Bed",
      baths: "1 Bath",
      sqft: "780 sq ft",
      price: "$1,195,000",
      status: "For sale",
      agentId: "daniel-reyes",
      featured: false,
      summary: "Calm one-bedroom condo steps from the East River esplanade and historic Seaport cobblestones.",
      story: [
        "Positioned near Water and Fulton Streets, this bright one-bedroom condominium combines oversized industrial windows with quiet modern finishes.",
        "Ideal as a downtown primary home or pied-a-terre with full-service concierge and proximity to nearly every subway line."
      ],
      highlights: [
        ["Light", "Tall east-facing windows with morning harbor glow"],
        ["Layout", "Efficient 780 sq ft with walk-in closet and generous kitchen"],
        ["Amenities", "24-hour attended lobby and landscaped roof terrace"],
        ["Transit", "Minutes to Fulton Center and East River ferry"]
      ],
      blockTitle: "Harbor breezes by Fulton Street",
      blockCopy: "Cobblestone piers, independent bookshops, and riverside promenades sit just outside your front door.",
      blockPhoto: "https://images.unsplash.com/photo-1671480027631-ce9135a6c9a8?auto=format&fit=crop&w=1400&q=80",
      gallery: [
        {
          src: "https://images.pexels.com/photos/7195739/pexels-photo-7195739.jpeg?auto=compress&cs=tinysrgb&w=1400",
          alt: "Bright open kitchen and living zone inside Seaport Apartment"
        },
        {
          src: "https://images.pexels.com/photos/8135492/pexels-photo-8135492.jpeg?auto=compress&cs=tinysrgb&w=1200",
          alt: "Quiet bedroom suite in the Financial District"
        },
        {
          src: "https://images.pexels.com/photos/276724/pexels-photo-276724.jpeg?auto=compress&cs=tinysrgb&w=1200",
          alt: "Modern living area with warm hardwood flooring"
        }
      ]
    },
    {
      slug: "gramercy-apartment",
      title: "Gramercy Apartment",
      neighborhood: "Gramercy",
      location: "Irving Pl & E 20th St",
      type: "Co-op",
      beds: "2 Beds",
      baths: "1 Bath",
      sqft: "1,100 sq ft",
      price: "$1,650,000",
      status: "Sold",
      agentId: "priya-nair",
      featured: false,
      summary: "Prewar two-bedroom co-op along tree-lined Irving Place just south of Gramercy Park.",
      story: [
        "Represented by Priya Nair, this peaceful prewar residence sold smoothly after clear pricing advice and careful co-op board preparation.",
        "South-facing windows look over the historic brick townhouses of Irving Place."
      ],
      highlights: [
        ["Outcome", "Sold cleanly with strong co-op board approval"],
        ["Architecture", "Prewar masonry building with live-in superintendent"],
        ["Rooms", "Two comfortable bedrooms with windowed dining alcove"],
        ["Neighborhood", "Steps from Union Square farmers market and Gramercy"]
      ],
      blockTitle: "Irving Place mornings",
      blockCopy: "One of Manhattan's most intimate residential corridors, linking Gramercy Park directly to Union Square.",
      blockPhoto: "https://images.unsplash.com/photo-1691513744912-bae96190a996?auto=format&fit=crop&w=1400&q=80",
      gallery: [
        {
          src: "https://images.pexels.com/photos/276724/pexels-photo-276724.jpeg?auto=compress&cs=tinysrgb&w=1400",
          alt: "Bright prewar living room off Irving Place"
        },
        {
          src: "https://images.pexels.com/photos/2030037/pexels-photo-2030037.jpeg?auto=compress&cs=tinysrgb&w=1200",
          alt: "Classic apartment dining corner"
        },
        {
          src: "https://images.pexels.com/photos/8135492/pexels-photo-8135492.jpeg?auto=compress&cs=tinysrgb&w=1200",
          alt: "Serene Gramercy bedroom with courtyard views"
        }
      ]
    },
    {
      slug: "midtown-sky-residence",
      title: "Midtown Sky Residence",
      neighborhood: "Midtown",
      location: "W 57th St & 7th Ave",
      type: "Condo",
      beds: "2 Beds",
      baths: "2 Baths",
      sqft: "1,250 sq ft",
      price: "$3,100,000",
      status: "For sale",
      agentId: "marcus-bell",
      featured: false,
      summary: "High-floor corner condominium two blocks from Central Park and Carnegie Hall.",
      story: [
        "Elevated far above West 57th Street, this whisper-quiet residence pairs triple-pane acoustics with sweeping north light toward Central Park.",
        "Warm walnut floors and custom stone baths bring residential calm to Midtown convenience."
      ],
      highlights: [
        ["Exposure", "North and west corner windows with park glimpses"],
        ["Acoustics", "Triple-glazed windows for complete interior calm"],
        ["Services", "Full-time concierge, resident lounge, and fitness studio"],
        ["Location", "Steps from Central Park South and Carnegie Hall"]
      ],
      blockTitle: "Cultural blocks below Central Park",
      blockCopy: "Walk five minutes north to Central Park's southern paths or enjoy concerts, galleries, and quiet side-street cafes.",
      blockPhoto: "https://images.unsplash.com/photo-1542042238232-3a0b14425b71?auto=format&fit=crop&w=1400&q=80",
      gallery: [
        {
          src: "https://images.pexels.com/photos/2030037/pexels-photo-2030037.jpeg?auto=compress&cs=tinysrgb&w=1400",
          alt: "Corner living salon inside Midtown Sky Residence"
        },
        {
          src: "https://images.pexels.com/photos/18285887/pexels-photo-18285887/free-photo-of-luxury-kitchen-in-a-house.jpeg?auto=compress&cs=tinysrgb&w=1200",
          alt: "Custom stone and walnut condominium kitchen"
        },
        {
          src: "https://images.pexels.com/photos/8135492/pexels-photo-8135492.jpeg?auto=compress&cs=tinysrgb&w=1200",
          alt: "Quiet corner bedroom suite above 57th Street"
        }
      ]
    },
    {
      slug: "hudson-yards-high-rise",
      title: "Hudson Yards High-Rise",
      neighborhood: "Hudson Yards",
      location: "W 33rd St & 10th Ave",
      type: "Condo",
      beds: "1 Bed",
      baths: "1 Bath",
      sqft: "850 sq ft",
      price: "$1,750,000",
      status: "Under contract",
      agentId: "marcus-bell",
      featured: false,
      summary: "Contemporary one-bedroom condo overlooking the northern end of the High Line.",
      story: [
        "Floor-to-ceiling glass frames open western sunsets above Tenth Avenue, while an oversized entry foyer creates seamless separation between work and living areas.",
        "Represented by Marcus Bell and currently under contract."
      ],
      highlights: [
        ["Status", "Currently under contract"],
        ["Park Access", "Direct proximity to the High Line and Hudson River Greenway"],
        ["Interiors", "Wide-plank white oak floors and integrated appliances"],
        ["Ownership Context", "Modern glass condominium"]
      ],
      blockTitle: "Along the High Line at West 33rd",
      blockCopy: "Elevated park walks, gallery openings in neighboring West Chelsea, and breezy riverfront cycling paths.",
      blockPhoto: "https://images.unsplash.com/photo-1671480027631-ce9135a6c9a8?auto=format&fit=crop&w=1400&q=80",
      gallery: [
        {
          src: "https://images.pexels.com/photos/8146330/pexels-photo-8146330.jpeg?auto=compress&cs=tinysrgb&w=1400",
          alt: "Contemporary sunlit condo living room"
        },
        {
          src: "https://images.pexels.com/photos/7195739/pexels-photo-7195739.jpeg?auto=compress&cs=tinysrgb&w=1200",
          alt: "Clean wood and stone modern kitchen"
        },
        {
          src: "https://images.pexels.com/photos/8135492/pexels-photo-8135492.jpeg?auto=compress&cs=tinysrgb&w=1200",
          alt: "Primary bedroom with tall glass window"
        }
      ]
    },
    {
      slug: "gallery-district-loft",
      title: "Gallery District Loft",
      neighborhood: "Chelsea",
      location: "W 22nd St & 10th Ave",
      type: "Loft",
      beds: "2 Beds",
      baths: "2 Baths",
      sqft: "1,550 sq ft",
      price: "$2,395,000",
      status: "For sale",
      agentId: "sofia-lindqvist",
      featured: false,
      summary: "Skylit Chelsea loft tucked along a quiet art-gallery block near Tenth Avenue.",
      story: [
        "Flooded with overhead daylight from architectural skylights, this Chelsea loft offers long gallery walls, radiant-heated concrete and oak floors, and calm two-bedroom privacy.",
        "Thoughtfully designed for art collectors and cooks alike, with direct access to West Chelsea's quiet tree-lined blocks."
      ],
      highlights: [
        ["Daylight", "Expansive skylights plus south-facing casement windows"],
        ["Wall Space", "Clean uninterrupted architectural walls for art collections"],
        ["Location", "Half a block from the High Line and Chelsea galleries"],
        ["Ownership Context", "Intimate Chelsea loft condominium"]
      ],
      blockTitle: "Gallery mornings on West 22nd Street",
      blockCopy: "Quiet brick townhouses meet contemporary street-level art galleries, corner coffee roasters, and Chelsea Piers across the avenue.",
      blockPhoto: "https://images.unsplash.com/photo-1691513744912-bae96190a996?auto=format&fit=crop&w=1400&q=80",
      gallery: [
        {
          src: "https://images.pexels.com/photos/8082324/pexels-photo-8082324.jpeg?auto=compress&cs=tinysrgb&w=1400",
          alt: "Skylit loft living room in West Chelsea"
        },
        {
          src: "https://images.pexels.com/photos/7195739/pexels-photo-7195739.jpeg?auto=compress&cs=tinysrgb&w=1200",
          alt: "Minimalist wood and stone kitchen"
        },
        {
          src: "https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=1200",
          alt: "Open living and dining proportions"
        }
      ]
    },
    {
      slug: "east-village-co-op",
      title: "East Village Co-op",
      neighborhood: "East Village",
      location: "E 7th St & Avenue A",
      type: "Co-op",
      beds: "1 Bed",
      baths: "1 Bath",
      sqft: "700 sq ft",
      price: "$895,000",
      status: "For sale",
      agentId: "sofia-lindqvist",
      featured: false,
      summary: "Sunny top-floor co-op overlooking community gardens off Tompkins Square Park.",
      story: [
        "Set on the quiet upper floor of a well-maintained prewar co-op near East 7th Street and Avenue A, this inviting one-bedroom home looks straight out over leafy courtyard trees.",
        "Original pine floors, exposed masonry detail, and a windowed eat-in kitchen make it an authentic East Village sanctuary."
      ],
      highlights: [
        ["Floor", "Top-floor quiet with open treetop light"],
        ["Character", "Original pine flooring and windowed eat-in kitchen"],
        ["Board Rules", "Flexible, welcoming East Village co-op building"],
        ["Park Proximity", "Moments from Tompkins Square Park"]
      ],
      blockTitle: "Neighborhood rhythm on East 7th Street",
      blockCopy: "Independent bookshops, neighborhood bakeries, and community gardens give East 7th Street an unmistakable downtown warmth.",
      blockPhoto: "https://images.unsplash.com/photo-1691513744912-bae96190a996?auto=format&fit=crop&w=1400&q=80",
      gallery: [
        {
          src: "https://images.pexels.com/photos/276724/pexels-photo-276724.jpeg?auto=compress&cs=tinysrgb&w=1400",
          alt: "Bright East Village living room with warm light"
        },
        {
          src: "https://images.pexels.com/photos/7195739/pexels-photo-7195739.jpeg?auto=compress&cs=tinysrgb&w=1200",
          alt: "Windowed eat-in kitchen with wood cabinetry"
        },
        {
          src: "https://images.pexels.com/photos/8135492/pexels-photo-8135492.jpeg?auto=compress&cs=tinysrgb&w=1200",
          alt: "Calm bedroom overlooking community gardens"
        }
      ]
    }
  ];

  var ARTICLES = [
    {
      slug: "first-manhattan-coop",
      category: "Buyer Guide",
      readTime: "5 min read",
      title: "What to know before buying your first co-op in Manhattan",
      summary: "Understanding board packages, post-closing liquidity, and flip taxes before making an offer.",
      agentId: "priya-nair",
      coverPhoto: "https://images.pexels.com/photos/276724/pexels-photo-276724.jpeg?auto=compress&cs=tinysrgb&w=1600",
      coverAlt: "Prewar Manhattan co-op living room filled with natural afternoon light",
      sections: [
        {
          heading: "Think of a co-op board like future neighbors, not a bank",
          paragraphs: [
            "Unlike purchasing a condominium where you receive a deed to real property, buying a Manhattan co-op means acquiring shares in a residential corporation alongside a proprietary lease. Because neighbors share long-term building expenses, co-op boards look closely at financial stability after closing, not just down-payment size.",
            "Before touring aggressively, ask your agent to review the building's typical debt-to-income ceiling and post-closing liquidity expectation. Many classic Upper West Side and Gramercy co-ops expect buyers to keep one to two years of mortgage and maintenance payments in liquid reserves after closing."
          ]
        },
        {
          heading: "Prepare your board package before you find the apartment",
          paragraphs: [
            "Great prewar homes move calmly when buyers are ready. Gathering tax returns, CPA letters, employment verification, and reference letters early turns a stressful scramble into a clean submission within two weeks of contract signing.",
            "A personal cover letter should never feel overly rehearsed. Keep it genuine and concise, focused on why you appreciate the building and neighborhood block."
          ]
        },
        {
          heading: "Check house rules on subletting, renovations, and flip taxes",
          paragraphs: [
            "Every co-op sets its own rhythm. Some welcome pied-a-terre ownership or co-purchasing with parents, while others prioritize primary residents. Reviewing board minutes and offering plans before signing protects you from surprises years later."
          ]
        }
      ],
      takeaways: [
        "Confirm minimum down payment (often 20% to 25%) and post-closing liquid reserve guidelines upfront.",
        "Ask who pays the building's flip tax, if one exists, before submitting your offer.",
        "Work with one agent who organizes and previews your entire board package before submission."
      ]
    },
    {
      slug: "five-things-apartment-value",
      category: "Seller Counsel",
      readTime: "4 min read",
      title: "Five things that influence the value of your apartment",
      summary: "Light exposure, building financials, floor height, layout flow, and hyper-local block comparables.",
      agentId: "daniel-reyes",
      coverPhoto: "https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=1600",
      coverAlt: "Sunlit Manhattan loft interior with tall windows and hardwood floors",
      sections: [
        {
          heading: "1. Natural light and unobstructed exposure",
          paragraphs: [
            "In Manhattan, square footage on paper rarely tells the whole story. Two apartments with identical floorplans in the same building can trade fifteen percent apart depending on whether windows face an open avenue, courtyard trees, or an adjacent brick wall."
          ]
        },
        {
          heading: "2. Building financials and monthly carrying costs",
          paragraphs: [
            "Buyers calculate monthly cost as closely as purchase price. High maintenance or common charges caused by an underlying mortgage or deferred facade work directly reduce what qualified buyers can borrow and offer."
          ]
        },
        {
          heading: "3. Floorplate flow, ceiling height, and quiet bedrooms",
          paragraphs: [
            "Homes that separate entertaining rooms from bedrooms consistently outperform awkward conversions. Clear ceiling height and low street noise carry immediate emotional weight the moment a buyer steps inside."
          ]
        },
        {
          heading: "4. Hyper-local block comparables",
          paragraphs: [
            "Citywide averages mislead Manhattan sellers. One cross-street in Tribeca, SoHo, or the Upper East Side can carry different school zoning, landmark protections, and architectural character than a block three minutes away."
          ]
        },
        {
          heading: "5. Preparation and honest launch pricing",
          paragraphs: [
            "Overpricing to leave room for negotiation often leaves a strong home sitting stale while newer listings capture attention. Thoughtful photography, decluttered sightlines, and pricing grounded in recent signed contracts attract decisive buyers early."
          ]
        }
      ],
      takeaways: [
        "Evaluate comparable closings within your immediate three-block radius, not borough-wide medians.",
        "Address lighting, paint touch-ups, and window clarity before photography day.",
        "Review recent board financial statements early so buyer attorneys move confidently."
      ]
    },
    {
      slug: "tribeca-vs-west-village",
      category: "Neighborhoods",
      readTime: "6 min read",
      title: "Tribeca or the West Village: how to choose your neighborhood",
      summary: "Comparing cast-iron loft proportions with tree-lined townhouse blocks at street level.",
      agentId: "sofia-lindqvist",
      coverPhoto: "https://images.unsplash.com/photo-1691513744912-bae96190a996?auto=format&fit=crop&w=1600&q=80",
      coverAlt: "Street-level view of West Village residential brick facades and trees",
      sections: [
        {
          heading: "Scale and architecture: warehouse volume versus village intimacy",
          paragraphs: [
            "Walk south across Canal Street into Tribeca and the sky widens. Nineteenth-century dry-goods warehouses give Tribeca residences expansive horizontal floorplates, tall freight-sized windows, and twelve-foot ceilings.",
            "Step north into the West Village and the geometry turns intimate. Winding streets break away from the Manhattan grid, lined with four-story Federal brick townhouses, wrought-iron stoops, and tucked-away courtyard gardens."
          ]
        },
        {
          heading: "Daily rhythm at street level",
          paragraphs: [
            "Tribeca mornings feel calm and residential around Hudson Street and Duane Park, with wide sidewalks for strollers, quick access to Hudson River Park, and major downtown express trains clustered nearby.",
            "The West Village invites slower wandering: small corner bakeries along Bleecker, independent bookshops, and quiet evening streets shaded by mature London plane trees."
          ]
        },
        {
          heading: "Ownership mix: condominium lofts versus historic co-ops",
          paragraphs: [
            "Tribeca leans heavily toward condominium loft conversions, offering straightforward closing timelines and flexible ownership rules. The West Village offers a deeper share of landmarked co-ops and single-family townhouses where patience and local relationships pay off."
          ]
        }
      ],
      takeaways: [
        "Choose Tribeca if wide-open entertaining space, elevator access, and condominium flexibility top your list.",
        "Choose the West Village if historic brick streetscapes, quiet gardens, and intimate prewar charm matter most.",
        "Walk both neighborhoods at 8:30 a.m. and 7:00 p.m. on a weekday before narrowing your search."
      ]
    }
  ];

  function getBadgeClass(status, overPhoto) {
    if (status === "Sold") {
      return "badge-3";
    }
    if (status === "Under contract") {
      return "badge-2";
    }
    return overPhoto ? "badge-4" : "badge-1";
  }

  function initMobileNav() {
    var toggle = document.querySelector("[data-nav-toggle]");
    var drawer = document.querySelector("[data-mobile-drawer]");
    if (!toggle || !drawer) {
      return;
    }

    toggle.addEventListener("click", function () {
      var expanded = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!expanded));
      drawer.classList.toggle("is-open", !expanded);
    });

    drawer.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        toggle.setAttribute("aria-expanded", "false");
        drawer.classList.remove("is-open");
      });
    });
  }

  function renderListingCard(item) {
    var agent = AGENTS[item.agentId];
    var badgeClass = getBadgeClass(item.status, true);
    return (
      '<article class="card pad-24 flex-column flex-justify-between gap-20 listing-card" data-status="' + item.status + '">' +
        '<a href="property.html?listing=' + item.slug + '" class="listing-card-link flex-column gap-20">' +
          '<div class="listing-card-media">' +
            '<img class="listing-card-img" src="' + item.gallery[0].src + '" alt="' + item.gallery[0].alt + '" loading="lazy">' +
            '<span class="' + badgeClass + ' listing-card-badge">' + item.status + '</span>' +
          '</div>' +
          '<div class="flex-column gap-8">' +
            '<div class="flex-row flex-justify-between flex-align-center gap-12">' +
              '<span class="sub-title subtitle-on-light">' + item.neighborhood + '</span>' +
              '<span class="body-s detail-on-light">' + item.type + '</span>' +
            '</div>' +
            '<h3 class="title-4 heading-on-light">' + item.title + '</h3>' +
            '<p class="body-s detail-on-light">' + item.location + '</p>' +
          '</div>' +
          '<p class="body-m body-on-light">' + item.summary + '</p>' +
          '<div class="listing-card-rule flex-row flex-wrap flex-justify-between flex-align-center gap-12">' +
            '<span class="body-s detail-on-light">' + item.beds + ' · ' + item.baths + ' · ' + item.sqft + '</span>' +
            '<span class="title-5 heading-on-light">' + item.price + '</span>' +
          '</div>' +
        '</a>' +
        '<div class="flex-row flex-justify-between flex-align-center gap-12">' +
          '<span class="body-s detail-on-light">Agent: ' + agent.name + '</span>' +
          '<a href="property.html?listing=' + item.slug + '" class="text-link link-on-light body-s">View residence</a>' +
        '</div>' +
      '</article>'
    );
  }

  function initHomeListings() {
    var grid = document.querySelector("[data-listings-grid]");
    var filterButtons = document.querySelectorAll("[data-filter-status]");
    var toggleAllBtn = document.querySelector("[data-toggle-all-listings]");
    if (!grid || document.querySelector("[data-archive-page]")) {
      return;
    }

    var activeStatus = "All";
    var showAll = false;

    function updateGrid() {
      var filtered = LISTINGS.filter(function (item) {
        if (activeStatus !== "All") {
          return item.status === activeStatus;
        }
        return showAll ? true : item.featured;
      });

      grid.innerHTML = filtered.map(renderListingCard).join("");

      if (toggleAllBtn) {
        if (activeStatus !== "All") {
          toggleAllBtn.classList.add("hidden");
        } else {
          toggleAllBtn.classList.remove("hidden");
          toggleAllBtn.textContent = showAll
            ? "Show 6 featured residences"
            : "View all 12 Manhattan listings";
        }
      }
    }

    filterButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeStatus = btn.getAttribute("data-filter-status");
        filterButtons.forEach(function (other) {
          other.classList.toggle("is-active", other === btn);
        });
        updateGrid();
      });
    });

    if (toggleAllBtn) {
      toggleAllBtn.addEventListener("click", function () {
        showAll = !showAll;
        updateGrid();
      });
    }

    updateGrid();
  }

  function initPropertiesArchive() {
    var archiveRoot = document.querySelector("[data-archive-page]");
    if (!archiveRoot) {
      return;
    }

    var grid = document.querySelector("[data-archive-grid]");
    var countEl = document.querySelector("[data-archive-count]");
    var emptyEl = document.querySelector("[data-archive-empty]");
    var neighborhoodSelect = document.querySelector("#archive-neighborhood");
    var typeSelect = document.querySelector("#archive-type");
    var statusButtons = document.querySelectorAll("[data-archive-status]");
    var resetBtn = document.querySelector("[data-archive-reset]");

    var params = new URLSearchParams(window.location.search);
    var activeStatus = params.get("status") || "All";
    var activeNeighborhood = params.get("neighborhood") || "All";
    var activeType = params.get("type") || "All";

    if (neighborhoodSelect) {
      neighborhoodSelect.value = activeNeighborhood;
    }
    if (typeSelect) {
      typeSelect.value = activeType;
    }

    function renderArchive() {
      var filtered = LISTINGS.filter(function (item) {
        var matchStatus = activeStatus === "All" || item.status === activeStatus;
        var matchHood = activeNeighborhood === "All" || item.neighborhood === activeNeighborhood;
        var matchType = activeType === "All" || item.type === activeType;
        return matchStatus && matchHood && matchType;
      });

      if (countEl) {
        countEl.textContent = "Showing " + filtered.length + " of " + LISTINGS.length + " Manhattan residences";
      }

      if (grid) {
        grid.innerHTML = filtered.map(renderListingCard).join("");
      }

      if (emptyEl) {
        emptyEl.classList.toggle("hidden", filtered.length > 0);
      }

      statusButtons.forEach(function (btn) {
        btn.classList.toggle("is-active", btn.getAttribute("data-archive-status") === activeStatus);
      });
    }

    statusButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeStatus = btn.getAttribute("data-archive-status");
        renderArchive();
      });
    });

    if (neighborhoodSelect) {
      neighborhoodSelect.addEventListener("change", function () {
        activeNeighborhood = neighborhoodSelect.value;
        renderArchive();
      });
    }

    if (typeSelect) {
      typeSelect.addEventListener("change", function () {
        activeType = typeSelect.value;
        renderArchive();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        activeStatus = "All";
        activeNeighborhood = "All";
        activeType = "All";
        if (neighborhoodSelect) {
          neighborhoodSelect.value = "All";
        }
        if (typeSelect) {
          typeSelect.value = "All";
        }
        renderArchive();
      });
    }

    renderArchive();
  }

  function initValuationForm() {
    var form = document.querySelector("[data-valuation-form]");
    if (!form) {
      return;
    }

    var steps = form.querySelectorAll("[data-step-panel]");
    var indicators = document.querySelectorAll("[data-step-indicator]");
    var nextBtn = form.querySelector("[data-step-next]");
    var prevBtn = form.querySelector("[data-step-prev]");
    var submitBtn = form.querySelector("[data-step-submit]");
    var confirmation = document.querySelector("[data-valuation-confirmation]");
    var refCodeEl = document.querySelector("[data-ref-code]");
    var assignedAgentEl = document.querySelector("[data-assigned-agent]");
    var currentStep = 0;
    var submitted = false;

    function pickSpecialist(neighborhood) {
      if (["Tribeca", "SoHo", "Financial District"].indexOf(neighborhood) !== -1) {
        return AGENTS["daniel-reyes"];
      }
      if (["Upper West Side", "Upper East Side", "Gramercy"].indexOf(neighborhood) !== -1) {
        return AGENTS["priya-nair"];
      }
      if (["Midtown", "Hudson Yards", "Harlem"].indexOf(neighborhood) !== -1) {
        return AGENTS["marcus-bell"];
      }
      return AGENTS["sofia-lindqvist"];
    }

    function showStep(index) {
      currentStep = index;
      steps.forEach(function (panel, i) {
        panel.classList.toggle("hidden", i !== currentStep);
      });

      indicators.forEach(function (item, i) {
        item.classList.toggle("is-active", i === currentStep);
        item.classList.toggle("is-complete", i < currentStep);
      });

      if (prevBtn) {
        prevBtn.classList.toggle("hidden", currentStep === 0);
      }
      if (nextBtn) {
        nextBtn.classList.toggle("hidden", currentStep === steps.length - 1);
      }
      if (submitBtn) {
        submitBtn.classList.toggle("hidden", currentStep !== steps.length - 1);
      }
    }

    function clearFieldError(input) {
      input.classList.remove("is-invalid");
      var errEl = form.querySelector('[data-error-for="' + input.id + '"]');
      if (errEl) {
        errEl.textContent = "";
      }
    }

    function validateStep(index) {
      var panel = steps[index];
      var requiredFields = panel.querySelectorAll("[required]");
      var isValid = true;

      requiredFields.forEach(function (field) {
        var val = field.value.trim();
        var errEl = form.querySelector('[data-error-for="' + field.id + '"]');
        var msg = "";

        if (!val) {
          msg = "Please complete this field to continue.";
        } else if (field.type === "email" && val.indexOf("@") === -1) {
          msg = "Please enter a valid email address.";
        }

        if (msg) {
          isValid = false;
          field.classList.add("is-invalid");
          if (errEl) {
            errEl.textContent = msg;
          }
        } else {
          clearFieldError(field);
        }
      });

      return isValid;
    }

    form.querySelectorAll("input, select, textarea").forEach(function (el) {
      el.addEventListener("input", function () {
        clearFieldError(el);
      });
      el.addEventListener("change", function () {
        clearFieldError(el);
      });
    });

    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        if (validateStep(currentStep) && currentStep < steps.length - 1) {
          showStep(currentStep + 1);
        }
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        if (currentStep > 0) {
          showStep(currentStep - 1);
        }
      });
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (submitted || !validateStep(currentStep)) {
        return;
      }

      submitted = true;
      submitBtn.setAttribute("disabled", "true");

      var neighborhood = form.querySelector("#val-neighborhood").value;
      var specialist = pickSpecialist(neighborhood);
      var code = "LK-VAL-" + String(Math.floor(1000 + Math.random() * 9000));

      if (refCodeEl) {
        refCodeEl.textContent = code;
      }
      if (assignedAgentEl) {
        assignedAgentEl.textContent = specialist.name + " (" + specialist.phone + ")";
      }

      form.classList.add("hidden");
      if (confirmation) {
        confirmation.classList.remove("hidden");
      }
    });

    showStep(0);
  }

  function initPropertyTemplate() {
    var root = document.querySelector("[data-property-template]");
    if (!root) {
      return;
    }

    var params = new URLSearchParams(window.location.search);
    var slug = params.get("listing") || "cobblestone-loft";
    var listing = LISTINGS.find(function (item) {
      return item.slug === slug;
    }) || LISTINGS[0];
    var agent = AGENTS[listing.agentId];

    document.title = listing.title + " | " + listing.neighborhood + " | Larkline Estates";

    var textTargets = {
      "[data-prop-breadcrumb-neighborhood]": listing.neighborhood,
      "[data-prop-breadcrumb-title]": listing.title,
      "[data-prop-status]": listing.status,
      "[data-prop-title]": listing.title,
      "[data-prop-location]": listing.neighborhood + " · " + listing.location,
      "[data-prop-price]": listing.price,
      "[data-prop-submeta]": listing.type + " Residence · Sales Exclusive",
      "[data-prop-beds]": listing.beds.replace(" Beds", "").replace(" Bed", ""),
      "[data-prop-baths]": listing.baths.replace(" Baths", "").replace(" Bath", ""),
      "[data-prop-sqft]": listing.sqft,
      "[data-prop-type]": listing.type,
      "[data-prop-block-title]": listing.blockTitle,
      "[data-prop-block-copy]": listing.blockCopy,
      "[data-agent-name]": agent.name,
      "[data-agent-role]": agent.role,
      "[data-agent-neighborhoods]": agent.neighborhoods,
      "[data-agent-bio]": agent.bio,
      "[data-agent-call-label]": "Call " + agent.phone,
      "[data-agent-wa-label]": "WhatsApp " + agent.whatsapp,
      "[data-agent-email-label]": "Email " + agent.email,
      "[data-seller-prompt-copy]": "Own an apartment or townhouse near " + listing.location + "? Request a private valuation directly with " + agent.name + " and Managing Director Claire Morgan."
    };

    Object.keys(textTargets).forEach(function (selector) {
      var el = document.querySelector(selector);
      if (el) {
        el.textContent = textTargets[selector];
      }
    });

    var statusEl = document.querySelector("[data-prop-status]");
    if (statusEl) {
      statusEl.className = getBadgeClass(listing.status, false);
    }

    var storyEl = document.querySelector("[data-prop-story]");
    if (storyEl) {
      storyEl.innerHTML = listing.story
        .map(function (para) {
          return '<p class="body-l body-on-light">' + para + "</p>";
        })
        .join("");
    }

    var highlightsEl = document.querySelector("[data-prop-highlights]");
    if (highlightsEl) {
      highlightsEl.innerHTML = listing.highlights
        .map(function (row) {
          return (
            '<li class="highlight-item flex-row flex-wrap flex-justify-between gap-12">' +
              '<span class="body-s detail-on-light">' + row[0] + "</span>" +
              '<span class="body-m heading-on-light">' + row[1] + "</span>" +
            "</li>"
          );
        })
        .join("");
    }

    var blockImg = document.querySelector("[data-prop-block-img]");
    if (blockImg) {
      blockImg.src = listing.blockPhoto;
      blockImg.alt = "Street-level view of " + listing.neighborhood + " near " + listing.location;
    }

    var agentImg = document.querySelector("[data-agent-photo]");
    if (agentImg) {
      agentImg.src = agent.photo;
      agentImg.alt = agent.name + ", " + agent.role + " at Larkline Estates";
    }

    var callLink = document.querySelector("[data-agent-call]");
    if (callLink) {
      callLink.href = "tel:" + agent.phone.replace(/-/g, "");
    }

    var waLink = document.querySelector("[data-agent-wa]");
    if (waLink) {
      waLink.href = "https://wa.me/1" + agent.whatsapp.replace(/-/g, "");
    }

    var emailLink = document.querySelector("[data-agent-email]");
    if (emailLink) {
      emailLink.href = "mailto:" + agent.email + "?subject=" + encodeURIComponent(listing.title + " Inquiry");
    }

    var mainImg = document.querySelector("[data-gallery-main]");
    var thumbsWrap = document.querySelector("[data-gallery-thumbs]");
    if (mainImg && thumbsWrap) {
      mainImg.src = listing.gallery[0].src;
      mainImg.alt = listing.gallery[0].alt;

      thumbsWrap.innerHTML = listing.gallery
        .map(function (photo, idx) {
          return (
            '<button type="button" class="gallery-thumb-btn ' + (idx === 0 ? "is-active" : "") + '" data-gallery-idx="' + idx + '" aria-label="View photo ' + (idx + 1) + '">' +
              '<img class="gallery-thumb-img" src="' + photo.src + '" alt="' + photo.alt + '">' +
            "</button>"
          );
        })
        .join("");

      thumbsWrap.querySelectorAll("[data-gallery-idx]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var idx = Number(btn.getAttribute("data-gallery-idx"));
          var selected = listing.gallery[idx];
          mainImg.src = selected.src;
          mainImg.alt = selected.alt;
          thumbsWrap.querySelectorAll("[data-gallery-idx]").forEach(function (other) {
            other.classList.toggle("is-active", other === btn);
          });
        });
      });
    }

    var relatedEl = document.querySelector("[data-related-listings]");
    if (relatedEl) {
      var others = LISTINGS.filter(function (item) {
        return item.slug !== listing.slug;
      }).slice(0, 3);
      relatedEl.innerHTML = others.map(renderListingCard).join("");
    }
  }

  function initTeamPage() {
    var teamGrid = document.querySelector("[data-team-grid]");
    if (!teamGrid) {
      return;
    }

    var agentList = Object.keys(AGENTS).map(function (key) {
      return AGENTS[key];
    });

    teamGrid.innerHTML = agentList
      .map(function (agent) {
        var agentListings = LISTINGS.filter(function (item) {
          return item.agentId === agent.id;
        });

        var listingLinks = agentListings
          .map(function (item) {
            return (
              '<li class="highlight-item flex-row flex-justify-between flex-align-center gap-12">' +
                '<a href="property.html?listing=' + item.slug + '" class="text-link link-on-light body-s">' + item.title + '</a>' +
                '<span class="body-s detail-on-light">' + item.neighborhood + ' · ' + item.status + '</span>' +
              '</li>'
            );
          })
          .join("");

        return (
          '<article class="card pad-32 flex-column flex-justify-between gap-24 listing-card">' +
            '<div class="flex-column gap-20">' +
              '<div class="team-card-header gap-24">' +
                '<div class="team-portrait-frame">' +
                  '<img class="team-portrait-img" src="' + agent.photo + '" alt="' + agent.name + ', ' + agent.role + ' at Larkline Estates" loading="lazy">' +
                '</div>' +
                '<div class="flex-column gap-12">' +
                  '<div class="flex-column gap-4">' +
                    '<span class="sub-title subtitle-on-light">' + agent.role + '</span>' +
                    '<h2 class="title-3 heading-on-light">' + agent.name + '</h2>' +
                    '<p class="body-s detail-on-light">' + agent.neighborhoods + '</p>' +
                  '</div>' +
                  '<p class="body-m body-on-light">' + agent.bio + '</p>' +
                '</div>' +
              '</div>' +
              '<div class="flex-column gap-8">' +
                '<span class="sub-title subtitle-on-light">Assigned Residences</span>' +
                '<ul class="highlight-list">' + listingLinks + '</ul>' +
              '</div>' +
            '</div>' +
            '<div class="flex-row flex-wrap gap-12">' +
              '<a href="tel:' + agent.phone.replace(/-/g, "") + '" class="btn-solid">Call ' + agent.phone + '</a>' +
              '<a href="https://wa.me/1' + agent.whatsapp.replace(/-/g, "") + '" class="btn-outline">WhatsApp</a>' +
              '<a href="mailto:' + agent.email + '" class="text-link link-on-light pad-tb-12">' + agent.email + '</a>' +
            '</div>' +
          '</article>'
        );
      })
      .join("");
  }

  function initArticleTemplate() {
    var articleRoot = document.querySelector("[data-article-template]");
    if (!articleRoot) {
      return;
    }

    var params = new URLSearchParams(window.location.search);
    var slug = params.get("post") || ARTICLES[0].slug;
    var post = ARTICLES.find(function (item) {
      return item.slug === slug;
    }) || ARTICLES[0];
    var agent = AGENTS[post.agentId];

    document.title = post.title + " | Larkline Estates";

    var map = {
      "[data-article-breadcrumb]": post.category,
      "[data-article-category]": post.category,
      "[data-article-readtime]": post.readTime,
      "[data-article-title]": post.title,
      "[data-article-summary]": post.summary,
      "[data-article-author-name]": agent.name,
      "[data-article-author-role]": agent.role + " · " + agent.neighborhoods,
      "[data-article-author-bio]": agent.bio,
      "[data-article-author-call-label]": "Call " + agent.phone,
      "[data-article-author-email-label]": "Email " + agent.email
    };

    Object.keys(map).forEach(function (sel) {
      var el = document.querySelector(sel);
      if (el) {
        el.textContent = map[sel];
      }
    });

    var coverImg = document.querySelector("[data-article-cover]");
    if (coverImg) {
      coverImg.src = post.coverPhoto;
      coverImg.alt = post.coverAlt;
    }

    var authorImg = document.querySelector("[data-article-author-photo]");
    if (authorImg) {
      authorImg.src = agent.photo;
      authorImg.alt = agent.name + ", " + agent.role;
    }

    var callLink = document.querySelector("[data-article-author-call]");
    if (callLink) {
      callLink.href = "tel:" + agent.phone.replace(/-/g, "");
    }

    var emailLink = document.querySelector("[data-article-author-email]");
    if (emailLink) {
      emailLink.href = "mailto:" + agent.email + "?subject=" + encodeURIComponent(post.title);
    }

    var bodyEl = document.querySelector("[data-article-body]");
    if (bodyEl) {
      bodyEl.innerHTML = post.sections
        .map(function (sec) {
          var paras = sec.paragraphs
            .map(function (p) {
              return '<p class="body-l body-on-light">' + p + "</p>";
            })
            .join("");
          return (
            '<section class="flex-column gap-16">' +
              '<h2 class="title-4 heading-on-light">' + sec.heading + "</h2>" +
              paras +
            "</section>"
          );
        })
        .join("");
    }

    var takeawaysEl = document.querySelector("[data-article-takeaways]");
    if (takeawaysEl) {
      takeawaysEl.innerHTML = post.takeaways
        .map(function (point) {
          return '<li class="highlight-item body-m heading-on-light">' + point + "</li>";
        })
        .join("");
    }

    var relatedEl = document.querySelector("[data-related-articles]");
    if (relatedEl) {
      relatedEl.innerHTML = ARTICLES.filter(function (item) {
        return item.slug !== post.slug;
      })
        .map(function (item) {
          return (
            '<a href="article.html?post=' + item.slug + '" class="card pad-24 flex-column flex-justify-between gap-16 listing-card listing-card-link">' +
              '<div class="flex-column gap-8">' +
                '<span class="sub-title subtitle-on-light">' + item.category + ' · ' + item.readTime + '</span>' +
                '<h3 class="title-4 heading-on-light">' + item.title + '</h3>' +
                '<p class="body-s body-on-light">' + item.summary + '</p>' +
              '</div>' +
              '<span class="text-link link-on-light body-s">Read article</span>' +
            '</a>'
          );
        })
        .join("");
    }
  }

  function initSmartHeader() {
    var header = document.querySelector(".site-header");
    var drawer = document.querySelector("[data-mobile-drawer]");
    if (!header) {
      return;
    }

    var lastY = window.scrollY || 0;
    var anchorY = lastY;
    var lastDir = 0;
    var ticking = false;

    function updateHeader() {
      var y = Math.max(0, window.scrollY || window.pageYOffset || 0);
      var mobileOpen = drawer && drawer.classList.contains("is-open");
      var focusInside = header.contains(document.activeElement);

      header.classList.toggle("is-scrolled", y > 40);

      if (y <= 100 || mobileOpen || focusInside) {
        header.classList.remove("is-hidden");
        anchorY = y;
        lastDir = 0;
      } else if (y > lastY) {
        if (lastDir !== 1) {
          anchorY = lastY;
          lastDir = 1;
        }
        if (y - anchorY > 10) {
          header.classList.add("is-hidden");
        }
      } else if (y < lastY) {
        lastDir = -1;
        anchorY = y;
        header.classList.remove("is-hidden");
      }

      lastY = y;
      ticking = false;
    }

    window.addEventListener(
      "scroll",
      function () {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(updateHeader);
        }
      },
      { passive: true }
    );

    header.addEventListener("focusin", function () {
      header.classList.remove("is-hidden");
    });

    updateHeader();
  }

  function initScrollReveal() {
    var targets = document.querySelectorAll("[data-reveal]");
    if (!targets.length) {
      return;
    }

    document.documentElement.classList.add("js-ready");

    var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !("IntersectionObserver" in window)) {
      targets.forEach(function (el) {
        el.classList.add("is-revealed");
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.05,
        rootMargin: "0px 0px -32px 0px"
      }
    );

    targets.forEach(function (el) {
      var rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.95) {
        el.classList.add("is-revealed");
      } else {
        observer.observe(el);
      }
    });
  }

  function initCurtainFooter() {
    var main = document.querySelector(".site-main");
    var footer = document.querySelector(".site-footer");
    var inner = footer ? footer.querySelector(".footer-curtain-inner") : null;
    if (!main || !footer || !inner) {
      return;
    }

    var reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    var footerHeight = 0;
    var ticking = false;

    function updateParallax() {
      ticking = false;
      if (!footer.classList.contains("is-curtain")) {
        return;
      }
      if (reducedQuery.matches) {
        inner.style.transform = "";
        inner.style.opacity = "";
        return;
      }

      var maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      var y = Math.max(0, window.scrollY || window.pageYOffset || 0);
      var uncovered = Math.max(0, Math.min(footerHeight, y - (maxScroll - footerHeight)));
      var progress = footerHeight > 0 ? uncovered / footerHeight : 1;
      var offsetY = (1 - progress) * 60;
      var opacity = 0.3 + 0.7 * progress;

      inner.style.transform = "translate3d(0, " + offsetY.toFixed(2) + "px, 0)";
      inner.style.opacity = opacity.toFixed(3);
    }

    function measure() {
      footerHeight = footer.offsetHeight;
      if (footerHeight > window.innerHeight) {
        footer.classList.remove("is-curtain");
        main.classList.remove("has-curtain");
        main.style.marginBottom = "";
        inner.style.transform = "";
        inner.style.opacity = "";
      } else {
        footer.classList.add("is-curtain");
        main.classList.add("has-curtain");
        main.style.marginBottom = footerHeight + "px";
        updateParallax();
      }
    }

    function requestParallax() {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateParallax);
      }
    }

    window.addEventListener("scroll", requestParallax, { passive: true });
    window.addEventListener("resize", measure, { passive: true });
    window.addEventListener("load", measure);

    if ("ResizeObserver" in window) {
      var ro = new ResizeObserver(function () {
        measure();
      });
      ro.observe(footer);
      ro.observe(main);
    }

    footer.addEventListener("focusin", function () {
      if (!footer.classList.contains("is-curtain")) {
        return;
      }
      var maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      if ((window.scrollY || 0) < maxScroll - 2) {
        window.scrollTo({
          top: maxScroll,
          behavior: reducedQuery.matches ? "auto" : "smooth"
        });
      }
    });

    measure();
  }

  document.addEventListener("DOMContentLoaded", function () {
    initMobileNav();
    initSmartHeader();
    initScrollReveal();
    initHomeListings();
    initPropertiesArchive();
    initValuationForm();
    initPropertyTemplate();
    initTeamPage();
    initArticleTemplate();
    initCurtainFooter();
  });
})();
