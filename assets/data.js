// Structured Tehaleh & Bonney Lake Community Data for gotehaleh.com
// Authored for The Ranch Real Estate Group (Chris Ranch, Keller Williams Realty Puget Sound)

window.GOTEHALEH_DATA = {
  agent: {
    name: 'Chris Ranch',
    team: 'The Ranch Real Estate Group',
    brokerage: 'Keller Williams Realty Puget Sound',
    phoneDisplay: '(253) 335-5630',
    phoneHref: 'tel:+12533355630',
    smsHref: 'sms:+12533355630',
    email: 'chrisranch@kw.com'
  },

  heroSlides: [
    {
      img: '/photos/teh-bigsky-rainier.webp',
      caption: 'Mount Rainier rising over Big Sky Park — a clear morning in Tehaleh.'
    },
    {
      img: '/photos/teh-postpour-firepit.webp',
      caption: 'Morning coffee and evening firepit at Post & Pour — the community living room.'
    },
    {
      img: '/photos/clubhouse-aerial.webp',
      caption: 'The Retreat at Glacier Pointe under construction — opening 2027 with clubhouse, fitness, pickleball & café.'
    },
    {
      img: '/photos/teh-trail-kiosk-sunset.webp',
      caption: '40+ miles of connected trails weave straight through the forest and every Tehaleh village.'
    },
    {
      img: '/photos/teh-rainier-boulevard.webp',
      caption: 'Looking down Tehaleh Boulevard toward Mount Rainier.'
    }
  ],

  villages: [
    {
      id: 'discovery-park',
      name: 'Discovery Park',
      tag: 'Walkable · Parks & Townhomes',
      img: '/photos/teh-pergola.webp',
      summary: 'One of Tehaleh’s most convenient pockets — steps from Discovery Park’s community events, 40+ miles of trails, and less than a mile from The Trek BMX bike park.',
      notes: [
        'Includes both single-family homes and low-maintenance townhomes (where sub-association dues cover exterior & lawn care on top of master HOA dues).',
        'Easy walk to Discovery Park concerts, playgrounds, and sunset trail loops.',
        'Quick access out toward Cascadia Blvd E and Bonney Lake errands.'
      ],
      schools: 'Sumner-Bonney Lake School District (verify by specific parcel)'
    },
    {
      id: 'glacier-pointe',
      name: 'Glacier Pointe',
      tag: '2027 Clubhouse · Newer Homes',
      img: '/photos/clubhouse-aerial.webp',
      summary: 'The southern expansion anchored by The Retreat at Glacier Pointe — opening in 2027 with an 8,337 sq ft clubhouse, 5,773 sq ft fitness center, pickleball courts, café, and two retail pads.',
      notes: [
        'Front-row Mount Rainier views on select streets and parks.',
        'Home to the newest builder releases alongside recently settled streets.',
        'Direct trail connections linking back to Big Sky Park and the northern network.'
      ],
      schools: 'Check parcel boundary — portions of southern Tehaleh fall in Orting SD vs. Sumner-Bonney Lake SD'
    },
    {
      id: 'trilogy',
      name: 'Trilogy at Tehaleh (55+)',
      tag: '55+ Active Adult · Seven Summits Lodge',
      img: '/photos/teh-rainier-autumn.webp',
      summary: 'Shea Homes’ resort-style 55+ enclave tucked inside Tehaleh, centered around Seven Summits Lodge with dining, fitness, clubs, and single-level living.',
      notes: [
        'Dedicated 55+ social calendar, Mantle Restaurant & Bar, fitness studio, and resident clubs.',
        'Connected straight into Tehaleh’s 40+ miles of forest trails so grandkids and guests have parks minutes away.',
        'Separate Trilogy HOA structure alongside Master Tehaleh HOA — important to review in monthly budget.'
      ],
      schools: '55+ age-qualified community'
    },
    {
      id: 'north-central',
      name: 'Post & Pour · Big Sky',
      tag: 'Established · Fastest SR-410 Exit',
      img: '/photos/teh-trail-postpour.webp',
      summary: 'The original heart of Tehaleh around Post & Pour, Big Sky Park, and Donald Eismann Elementary — mature trees, established streetscapes, and the quickest morning exit toward SR-410.',
      notes: [
        'Walk to Post & Pour for espresso, local beer, and community gatherings.',
        'Big Sky Park delivers one of the clearest unobstructed Mount Rainier views in Pierce County.',
        'Often preferred by Tacoma, Puyallup, and Seattle commuters wanting to shave 5–8 minutes off the drive off the plateau.'
      ],
      schools: 'Sumner-Bonney Lake School District (Donald Eismann Elementary)'
    }
  ],

  places: [
    {
      id: 'post-pour',
      num: 1,
      name: 'Post & Pour',
      category: 'Coffee & gathering',
      lat: 47.1437,
      lng: -122.1804,
      address: '19001 Cascadia Blvd E, Bonney Lake, WA 98391',
      img: '/photos/teh-postpour-firepit.webp',
      blurb: 'Tehaleh’s community living room — Caffè D’arte espresso in the morning, local taps and firepit seating in the evening, plus trailhead access right out back.',
      tip: 'Best first stop if you are touring Tehaleh for the first time — grab a coffee and walk the 15-minute trail loop behind the patio.'
    },
    {
      id: 'big-sky-park',
      num: 2,
      name: 'Big Sky Park',
      category: 'Parks & playgrounds',
      lat: 47.1352,
      lng: -122.1741,
      address: 'Big Sky Dr E & Tehaleh Blvd E, Bonney Lake, WA 98391',
      img: '/photos/teh-bigsky-rainier.webp',
      blurb: 'Wide open lawn, play structures, and one of the most iconic front-row Mount Rainier views anywhere in the community.',
      tip: 'Clear mornings in autumn and winter deliver jaw-dropping alpenglow on the mountain.'
    },
    {
      id: 'discovery-park',
      num: 3,
      name: 'Discovery Park',
      category: 'Parks & playgrounds',
      lat: 47.1481,
      lng: -122.1795,
      address: '175th Ave E & Cascadia Blvd E, Bonney Lake, WA 98391',
      img: '/photos/teh-pergola.webp',
      blurb: 'Major gathering park hosting Tehaleh summer concerts, seasonal events, shaded pergolas, playgrounds, and immediate links to the trail system.',
      tip: 'Walkable from the Discovery Park townhomes and surrounding north-side streets.'
    },
    {
      id: 'retreat-glacier-pointe',
      num: 4,
      name: 'The Retreat at Glacier Pointe (2027)',
      category: 'Coming soon',
      lat: 47.1238,
      lng: -122.1715,
      address: 'Glacier Pointe, Tehaleh, Bonney Lake, WA 98391',
      img: '/photos/clubhouse-aerial.webp',
      blurb: 'Resident clubhouse campus under construction (opening 2027): 8,337 sq ft clubhouse, 5,773 sq ft fitness center, 2 pickleball courts + lounge, café & bar, and Mount Rainier view lawn.',
      tip: 'Two adjacent public retail pads are planned right beside the clubhouse green.'
    },
    {
      id: 'trek-bike-park',
      num: 5,
      name: 'The Trek Bike Park',
      category: 'Trails & biking',
      lat: 47.1456,
      lng: -122.1738,
      address: 'Tehaleh Trail Network, Bonney Lake, WA 98391',
      img: '/photos/teh-trek-sign.webp',
      blurb: 'Dedicated mountain bike and BMX park with 17 progression trails ranging from beginner pump tracks to flowy forest lines.',
      tip: 'Huge draw for kids and weekend riders — within a mile of Discovery Park.'
    },
    {
      id: 'hounds-hollow',
      num: 6,
      name: 'Hounds Hollow Dog Park',
      category: 'Dog parks',
      lat: 47.1404,
      lng: -122.1832,
      address: 'Canyon View Blvd E, Bonney Lake, WA 98391',
      img: '/photos/teh-trail-ferns.webp',
      blurb: 'Fenced off-leash dog park tucked into the evergreens with separate room for big and small dogs to run.',
      tip: 'Connects directly to shaded forest trails for a longer leashed walk afterward.'
    },
    {
      id: 'ruff-n-tumble',
      num: 7,
      name: 'Ruff ’N’ Tumble Dog Park',
      category: 'Dog parks',
      lat: 47.1292,
      lng: -122.1768,
      address: 'South Tehaleh, Bonney Lake, WA 98391',
      img: '/photos/teh-park-snags.webp',
      blurb: 'Second off-leash dog park serving central and southern Tehaleh neighborhoods.',
      tip: 'Great afternoon meetup spot for neighbors in newer southern villages.'
    },
    {
      id: 'sticks-stones',
      num: 8,
      name: 'Sticks & Stones Park',
      category: 'Parks & playgrounds',
      lat: 47.1381,
      lng: -122.1782,
      address: 'Tehaleh, Bonney Lake, WA 98391',
      img: '/photos/teh-sticks-stones.webp',
      blurb: 'Nature-inspired neighborhood play park woven into native fir trees and boulders.',
      tip: 'Quiet morning spot for younger kids when larger parks are busy.'
    },
    {
      id: 'forest-playground',
      num: 9,
      name: 'Forest Playground & Snag Garden',
      category: 'Parks & playgrounds',
      lat: 47.1318,
      lng: -122.1696,
      address: 'Glacier Pointe / East Tehaleh, Bonney Lake, WA 98391',
      img: '/photos/teh-play-forest.webp',
      blurb: 'Newer woodland playground surrounded by preserved snag habitat and natural climbing features.',
      tip: 'Shows how newer Tehaleh phases preserve big second-growth timber inside pocket parks.'
    },
    {
      id: 'trail-kiosk',
      num: 10,
      name: 'Main Trailhead & Sunset Overlook',
      category: 'Trails & biking',
      lat: 47.1445,
      lng: -122.1778,
      address: 'Tehaleh Connected Trail System (40+ miles)',
      img: '/photos/teh-trail-kiosk-sunset.webp',
      blurb: 'Key wayfinding kiosk on Tehaleh’s 40+ mile continuous trail network — gravel, paved, and forest single-track linked across 1,800+ acres of open space.',
      tip: 'Watch the sunset from the western ridge trails on clear evenings.'
    },
    {
      id: 'donald-eismann',
      num: 11,
      name: 'Donald Eismann Elementary',
      category: 'Schools',
      lat: 47.1425,
      lng: -122.1852,
      address: '13802 Canyon View Blvd E, Bonney Lake, WA 98391',
      img: '/photos/teh-street-rainier.webp',
      blurb: 'Sumner-Bonney Lake School District elementary school right inside north-central Tehaleh.',
      tip: 'Many nearby streets have sidewalk and trail connections for walking to school.'
    },
    {
      id: 'tehaleh-heights',
      num: 12,
      name: 'Tehaleh Heights Elementary',
      category: 'Schools',
      lat: 47.1332,
      lng: -122.1809,
      address: '18020 144th St E, Bonney Lake, WA 98391',
      img: '/photos/teh-rainier-boulevard.webp',
      blurb: 'Second on-site Sumner-Bonney Lake elementary school built to serve Tehaleh’s growing families.',
      tip: 'Always verify exact school assignment by street address before making an offer.'
    },
    {
      id: 'trilogy-lodge',
      num: 13,
      name: 'Seven Summits Lodge (Trilogy 55+)',
      category: 'Coffee & gathering',
      lat: 47.1376,
      lng: -122.1672,
      address: '19305 Cascadia Blvd E, Bonney Lake, WA 98391',
      img: '/photos/teh-rainier-autumn.webp',
      blurb: 'The centerpiece lodge for Trilogy at Tehaleh (55+), featuring Mantle Restaurant & Bar, culinary studio, fitness, and resident club rooms.',
      tip: 'Mantle Restaurant is a popular date-night spot right inside the community.'
    },
    {
      id: 'new-middle-school',
      num: 14,
      name: 'New Tehaleh Middle School (SBLSD Bond)',
      category: 'Coming soon',
      lat: 47.1398,
      lng: -122.1705,
      address: 'Tehaleh, Sumner-Bonney Lake School District',
      img: '/photos/teh-road-alpenglow.webp',
      blurb: 'Funded by the November 2024 voter-approved $732M Sumner-Bonney Lake School District Proposition 1 bond — currently in site planning and design.',
      tip: 'Major long-term milestone for Tehaleh families currently busing off the plateau for middle school.'
    },
    {
      id: 'glacier-retail',
      num: 15,
      name: 'Glacier Pointe Retail Pads (Coming Soon)',
      category: 'Coming soon',
      lat: 47.1246,
      lng: -122.1729,
      address: 'Adjacent to The Retreat at Glacier Pointe',
      img: '/photos/clubhouse-front.webp',
      blurb: 'Two dedicated commercial retail parcels overlooking The Retreat lawn and Mount Rainier, designed for everyday neighborhood shops and dining.',
      tip: 'Check the Development Tracker for tenant announcements as construction progresses toward 2027.'
    }
  ],

  developments: [
    {
      id: 'retreat-glacier-pointe',
      title: 'The Retreat at Glacier Pointe',
      area: 'Glacier Pointe',
      status: 'Under Construction',
      statusKind: 'warn',
      timeline: 'Opening 2027 (construction active)',
      img: '/photos/clubhouse-aerial.webp',
      summary: 'Tehaleh’s flagship resident clubhouse campus — 8,337 sq ft main clubhouse (housing the Cohere Community Life team), 5,773 sq ft fitness center, two outdoor pickleball courts with a 1,218 sq ft indoor lounge, full-service café & bar, and sweeping Mount Rainier view lawn.',
      impact: 'Adds true resort-grade everyday amenities to southern Tehaleh without driving off the plateau.',
      source: 'Tehaleh / Brookfield Properties'
    },
    {
      id: 'sblsd-middle-school',
      title: 'New Tehaleh Middle School (SBLSD Prop 1)',
      area: 'Schools',
      status: 'In Design / Planned',
      statusKind: 'brass',
      timeline: '100% design dev complete · Permitting 2026–2027 · Construction 2027–2028',
      img: '/photos/teh-rainier-boulevard.webp',
      summary: 'Funded by the voter-approved $732M Sumner-Bonney Lake Prop 1 bond, the planned 3-story, 900-student middle school has advanced past 100% design development drawings, ground-source heat pump test wells, and value engineering, with multi-use lighted synthetic turf fields designed to relieve Mountain View Middle School.',
      impact: 'Gives Tehaleh families a dedicated on-plateau middle school alongside Donald Eismann and Tehaleh Heights elementary schools.',
      source: 'Sumner-Bonney Lake School District'
    },
    {
      id: 'tehaleh-heights-expansion',
      title: 'Tehaleh Heights Elementary Expansion',
      area: 'Schools',
      status: 'In Design / Planned',
      statusKind: 'brass',
      timeline: 'Site package bids & contractor prep underway (2026–2027)',
      img: '/photos/teh-street-rainier.webp',
      summary: 'Sumner-Bonney Lake School District is advancing classroom and site capacity upgrades for Tehaleh Heights Elementary alongside the new middle school pipeline.',
      impact: 'Keeps K–5 elementary capacity aligned with Glacier Pointe and central Tehaleh household growth.',
      source: 'Sumner-Bonney Lake School District'
    },
    {
      id: 'glacier-pointe-retail',
      title: 'Glacier Pointe Public Retail Parcels',
      area: 'Glacier Pointe',
      status: 'In Design / Planned',
      statusKind: 'brass',
      timeline: 'Planned alongside 2027 Retreat opening',
      img: '/photos/clubhouse-front.webp',
      summary: 'Two dedicated commercial retail pads positioned directly adjacent to The Retreat clubhouse green space and Mount Rainier views, intended for local neighborhood dining, coffee, or services.',
      impact: 'Expands walkable everyday services inside Tehaleh beyond Post & Pour.',
      source: 'Tehaleh / Brookfield Properties'
    },
    {
      id: 'rhodes-lake-corridor',
      title: 'Rhodes Lake Road East Corridor Upgrades',
      area: 'Roads & Transit',
      status: 'Under Construction',
      statusKind: 'warn',
      timeline: 'Multi-phase Pierce County arterial work',
      img: '/photos/teh-road-alpenglow.webp',
      summary: 'Coordinated Pierce County and developer-backed arterial road expansion and alignment improvements along the Rhodes Lake Road corridor connecting the Tehaleh plateau toward SR-162 and SR-410.',
      impact: 'Critical long-term commute relief and improved north/west plateau access as Tehaleh builds out.',
      source: 'Pierce County Planning & Public Works'
    },
    {
      id: 'builder-villages',
      title: 'Brookfield Master Plan & Active Builder Phases',
      area: 'Builder Phases',
      status: 'Under Construction',
      statusKind: 'warn',
      timeline: 'Ongoing multi-year build-out (up to 9,700 homes)',
      img: '/photos/teh-street-rainier.webp',
      summary: 'Spanning ~4,700 acres with more than 1,800 acres preserved as parks, trails, and open space, Brookfield Properties continues releasing new single-family, townhome, and Trilogy 55+ phases across Glacier Pointe and surrounding villages.',
      impact: 'Understanding where active builder inventory sits directly affects resale pricing and buyer leverage in existing villages.',
      source: 'Brookfield Properties / Tehaleh Master Plan'
    },
    {
      id: 'trek-trails-network',
      title: '40+ Mile Trail Network & The Trek Bike Park',
      area: 'Trails & Parks',
      status: 'Open / Complete',
      statusKind: 'ok',
      timeline: 'Open now · Expanding with each new village',
      img: '/photos/teh-trek-sign.webp',
      summary: 'Over 40 miles of connected gravel, paved, and forest trails plus 18 parks and The Trek Bike Park (17 trails). Every new village ties directly back into the continuous network.',
      impact: 'The #1 lifestyle reason buyers pick Tehaleh over standard Bonney Lake subdivisions.',
      source: 'Tehaleh Community Life'
    },
    {
      id: 'sr410-bonney-lake',
      title: 'SR-410 & Bonney Lake Midtown Everyday Services',
      area: 'Bonney Lake',
      status: 'Open / Complete',
      statusKind: 'ok',
      timeline: '10–15 minutes north of Tehaleh',
      img: '/photos/teh-bigsky-rainier.webp',
      summary: 'Bonney Lake Costco (~12 minutes), Target, grocery options, healthcare clinics, and SR-410 dining continue expanding to serve the plateau’s rapid household growth.',
      impact: 'Handles 90% of weekly errands without commuting down into Puyallup or Tacoma.',
      source: 'City of Bonney Lake'
    }
  ],

  events: [
    {
      id: 'ev-post-coffee',
      title: 'Morning Coffee & Trail Walk at Post & Pour',
      category: 'Weekly & Recurring',
      when: 'Saturdays · 8:30 AM',
      where: 'Post & Pour (19001 Cascadia Blvd E)',
      desc: 'Grab espresso at Post & Pour and join neighbors heading out onto the connected trail loops behind the patio.'
    },
    {
      id: 'ev-discovery-concerts',
      title: 'Discovery Park Community Gatherings & Concerts',
      category: 'Highlights',
      when: 'Seasonal · Spring through Fall',
      where: 'Discovery Park',
      desc: 'Live outdoor music, food trucks, and family lawn evenings hosted by the Tehaleh Community Life team.'
    },
    {
      id: 'ev-trek-rides',
      title: 'Weekend Sessions at The Trek Bike Park',
      category: 'Weekly & Recurring',
      when: 'Weekends · Daylight hours',
      where: 'The Trek Bike Park (17 trails)',
      desc: 'Kids, families, and trail riders hitting the progressive jump lines and forest loops.'
    },
    {
      id: 'ev-hounds-meetup',
      title: 'Neighborhood Dog Meetups',
      category: 'Weekly & Recurring',
      when: 'Daily · Morning & Late Afternoon',
      where: 'Hounds Hollow & Ruff ’N’ Tumble Dog Parks',
      desc: 'Two fenced off-leash parks make it easy to meet neighbors in your first week living in Tehaleh.'
    },
    {
      id: 'ev-retreat-tour',
      title: 'The Retreat at Glacier Pointe Construction Milestones',
      category: 'Highlights',
      when: 'Tracking toward 2027 Opening',
      where: 'Glacier Pointe Campus',
      desc: 'Follow framing, exterior progress, and upcoming café/retail announcements on the Development Tracker.'
    },
    {
      id: 'ev-bonney-lake-market',
      title: 'Bonney Lake & Lake Tapps Seasonal Markets',
      category: 'Seasonal',
      when: 'Summer & Holiday Weekends',
      where: 'Allan Yorke Park & Bonney Lake (~12 min north)',
      desc: 'Farmers market vendors, Lake Tapps boat launch & swimming beaches, and community holiday events.'
    }
  ],

  priceBands: [
    {
      min: 425000,
      max: 510000,
      label: '$425K – $510K · Townhomes & Entry Attached',
      typicalDom: '20 – 65 days (pricing sensitive to sub-HOA dues)',
      buyingNote: 'Discovery Park and newer townhomes (~1,500–1,750 sq ft). Watch total monthly payment closely: townhomes carry both Master HOA and sub-association dues (which cover exterior upkeep & lawn care).',
      sellingNote: 'Buyers compare your monthly payment directly against $500K+ single-family homes without sub-HOA dues. Sharp, data-backed pricing wins quick contracts (e.g., 20 days vs. 60–100+ days when overpriced).'
    },
    {
      min: 510000,
      max: 675000,
      label: '$510K – $675K · Core Single-Family Homes',
      typicalDom: '30 – 75 days',
      buyingNote: 'The heart of Tehaleh resale and builder inventory (~1,800–2,400 sq ft, 3–4 bedrooms). Biggest competition between turnkey resales (with A/C, fencing, window coverings done) and builder incentives.',
      sellingNote: 'Resale homes win when they highlight finished upgrades builders charge extra for — central A/C, fenced backyard, greenbelt privacy, and established landscaping.'
    },
    {
      min: 675000,
      max: 850000,
      label: '$675K – $850K · Larger Homes, Greenbelt Lots & Trilogy 55+',
      typicalDom: '25 – 65 days',
      buyingNote: '2,500–3,200+ sq ft family homes backing to trails/greenbelts, plus upgraded single-level Trilogy at Tehaleh (55+) homes near Seven Summits Lodge.',
      sellingNote: 'Well-prepared, accurately priced greenbelt and 5-bedroom homes still attract multiple offers and fast closings when launched with editorial photography and clear positioning.'
    },
    {
      min: 850000,
      max: 1200000,
      label: '$850K – $1.15M+ · Mount Rainier Views & Estate Homes',
      typicalDom: '45 – 90 days',
      buyingNote: 'Top-tier view lots, multi-gen layouts, daylight basements, and premier Trilogy or Glacier Pointe homes with unobstructed Mount Rainier panoramas.',
      sellingNote: 'At this tier, buyers are selective and compare across Bonney Lake, Lake Tapps, and Sumner. High-craft storytelling, twilight/mountain photography, and private agent outreach matter most.'
    }
  ]
};
