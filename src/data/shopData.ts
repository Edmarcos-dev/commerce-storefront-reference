export interface InspectionPoint {
  id: string;
  index: string;
  label: string;
  title: string;
  summary: string;
  detail: string;
  image: string;
  imageAlt: string;
  imageClass?: string;
  x: number;
  y: number;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  image?: string;
  secondaryImage?: string;
  imageAlt: string;
  secondaryImageAlt?: string;
  assetLabel: string;
  turnaround: string;
  startingPrice: string;
  includedItems: string[];
  commonSymptoms: string[];
  coloradoNote: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  neighborhood: string;
  vehicle: string;
  service: string;
  quote: string;
  rating: number;
  dateLabel: string;
}

export interface TeamMember {
  id: string;
  name: string;
  initials: string;
  photo: string;
  photoAlt: string;
  role: string;
  credentials: string;
  bio: string;
  focus: string;
}

export const BUSINESS_INFO = {
  name: 'Ironworks Auto Care LLC',
  shortName: 'Ironworks Auto Care',
  logoUrl: '/assets/aistudio/Gemini_Generated_Image_42c9dad41b90519a_614b193f.jpeg',
  tagline: 'Honest diagnostics. Built to keep you moving.',
  address: '1420 S Broadway, Denver, CO 80210, USA',
  street: '1420 S Broadway',
  cityStateZip: 'Denver, CO 80210',
  phoneDisplay: '+1 (303) 555-0148',
  phoneHref: 'tel:+13035550148',
  email: 'service@ironworksauto.example',
  bookingEmail: 'appointments@ironworksauto.example',
  hoursSummary: 'Mon–Fri: 7:30 AM – 6:00 PM | Sat: 8:00 AM – 2:00 PM (MST)',
  weekdayHours: 'Mon–Fri: 7:30 AM – 6:00 PM',
  saturdayHours: 'Sat: 8:00 AM – 2:00 PM',
  sundayHours: 'Sun: Closed (After-hours key drop open)',
  established: 'Serving Denver drivers since 2016.',
  specialty: 'SUVs, trucks, and AWD/4WD vehicles built for Colorado mountain driving and winter roads.',
  vehiclesList: [
    'Toyota 4Runner, Tacoma & RAV4',
    'Subaru Outback, Forester & Crosstrek',
    'Ford F-150 & Bronco',
    'Jeep Wrangler & Grand Cherokee',
    'Honda CR-V, Pilot & Ridgeline',
  ],
};

export const HERO_ASSETS = {
  closed: '/src/assets/images/hero_4runner_closed_1798483472805.jpg',
  open: '/src/assets/images/hero_4runner_open_1798483471940.jpg',
};

export const INSPECTION_POINTS: InspectionPoint[] = [
  {
    id: 'diagnostics',
    index: '01',
    label: 'OBD-II & Live Data',
    title: 'Computerized Engine Scanning',
    summary: 'Factory-level live sensor telemetry before a single bolt is turned.',
    detail: 'We pull freeze-frame data, fuel trims, and misfire counters under load to isolate the root fault instead of swapping parts blindly.',
    image: '/src/assets/images/tour_obd_scan_1798563477110.jpg',
    imageAlt: 'Technician holding a digital OBD-II diagnostic tablet showing live waveform data beside a dark SUV engine bay',
    imageClass: 'object-center',
    x: 49,
    y: 44,
  },
  {
    id: 'intake',
    index: '02',
    label: 'Air Intake & MAF',
    title: 'Altitude Fuel & Airflow Check',
    summary: 'Calibrated for Denver’s 5,280 ft air density and I-70 climbs.',
    detail: 'Vacuum leaks and fouled mass airflow sensors hurt power fast at elevation. We smoke-test intake boots and clean sensors to spec.',
    image: '/src/assets/images/tour_air_intake_1798563477122.jpg',
    imageAlt: 'Close-up of a mechanic in dark nitrile gloves inspecting an SUV V6 air intake duct and mass airflow sensor',
    imageClass: 'object-center',
    x: 59,
    y: 38,
  },
  {
    id: 'ignition',
    index: '03',
    label: 'Ignition & Timing',
    title: 'Coils, Plugs & Cold-Start Health',
    summary: 'Zero-hesitation starts on sub-freezing Front Range mornings.',
    detail: 'We scope secondary ignition waveforms and inspect spark plugs for wear so cold starts and highway passing stay crisp.',
    image: '/src/assets/images/tour_ignition_coils_1798563476500.jpg',
    imageAlt: 'Technician testing coil-on-plug ignition coils and wiring harness on a modern V6 SUV engine with an inspection probe',
    imageClass: 'scale-[1.14] object-[22%_center]',
    x: 68,
    y: 47,
  },
  {
    id: 'cooling',
    index: '04',
    label: 'Battery & Cooling',
    title: 'Winter Load & Thermal Protection',
    summary: 'Cold-cranking amp tests plus pressure checks on hoses and radiators.',
    detail: 'Colorado winters kill marginal batteries and summer traffic cooks weak thermostats. Every visit includes a digital test printout.',
    image: '/src/assets/images/tour_battery_cooling_1798563478931.jpg',
    imageAlt: 'Mechanic clamping digital battery tester leads onto an SUV battery next to the coolant expansion tank and radiator hose',
    imageClass: 'object-center',
    x: 78,
    y: 42,
  },
];

export const CORE_SERVICES: ServiceItem[] = [
  {
    id: 'engine-diagnostics',
    number: '01',
    title: 'Engine & Diagnostics',
    shortDescription:
      'Computerized scanning, check-engine lights, misfires, electrical faults, and ignition coils.',
    image: '/src/assets/images/engine_bay_1798483473565.jpg',
    imageAlt: 'ASE technician running digital engine diagnostics on an SUV engine bay at Ironworks Auto Care in Denver',
    assetLabel: 'engine-bay.jpg',
    turnaround: 'Same-day results in most cases',
    startingPrice: 'Diagnostic from $135',
    includedItems: [
      'Factory-grade OBD-II and bidirectional module scanning',
      'Check-engine light root-cause testing and smoke leak checks',
      'Ignition coil, spark plug, and fuel injector waveform analysis',
      'Starting, charging, and parasitic battery draw electrical tracing',
      'Written estimate with digital inspection photos before repair',
    ],
    commonSymptoms: [
      'Flashing or steady check-engine light',
      'Rough idle, hesitation, or cylinder misfire on I-70 grades',
      'Intermittent no-start or sudden battery drain',
      'Noticeable drop in fuel economy at elevation',
    ],
    coloradoNote:
      'High-altitude driving magnifies minor air/fuel imbalances. We test vehicles under real thermal load so faults stay fixed in both Denver heat and Eisenhower Tunnel climbs.',
  },
  {
    id: 'brake-suspension',
    number: '02',
    title: 'Brake & Suspension',
    shortDescription:
      'Ceramic pads, rotors, shocks, coilover springs, struts, and precision AWD/4WD alignments.',
    image: '/src/assets/images/brakes_service_1798483473244.jpg',
    secondaryImage: '/src/assets/images/suspension_awd_1798483473409.jpg',
    imageAlt: 'New ventilated steel brake rotor and heavy-duty caliper installed on a 4WD SUV hub',
    secondaryImageAlt: 'Upgraded coilover shock absorber and suspension control arm on an AWD SUV on a hydraulic lift',
    assetLabel: 'brakes.jpg · suspension.jpg',
    turnaround: 'Same-day or next-day completion',
    startingPrice: 'Axle service from $349',
    includedItems: [
      'Premium ceramic brake pads and coated corrosion-resistant rotors',
      'Brake fluid moisture test and hydraulic system flush',
      'Shocks, struts, coilover springs, ball joints, and control arms',
      'CV axle boot and wheel bearing play inspection',
      'Four-wheel laser alignment dialed for AWD/4WD tire longevity',
    ],
    commonSymptoms: [
      'Steering wheel vibration when braking downhill',
      'Squealing, grinding, or soft brake pedal feel',
      'Excessive bouncing over potholes or leaning in corners',
      'Uneven inner/outer tire wear or pulling on the highway',
    ],
    coloradoNote:
      'Magnesium chloride road de-icer accelerates rotor rust and suspension bushing wear. We use coated rotors and anti-seize hardware to protect every bolt for future service.',
  },
  {
    id: 'oil-preventive',
    number: '03',
    title: 'Oil & Preventive Care',
    shortDescription:
      'Full synthetic oil changes, transmission and differential fluids, battery tests, and winter readiness checkups.',
    image: '/src/assets/images/oil_change_1798483474672.jpg',
    imageAlt: 'Fresh golden-amber full synthetic motor oil poured through a stainless funnel into an SUV engine',
    assetLabel: 'oil-change.jpg',
    turnaround: '45–75 min by appointment',
    startingPrice: 'Full synthetic from $89',
    includedItems: [
      'OEM-spec full synthetic engine oil and high-efficiency filter',
      'Front/rear differential, transfer case, and transmission fluid service',
      'Digital battery cold-cranking amp (CCA) and alternator load test',
      'Coolant freeze-point, wiper blade, and cabin/engine filter check',
      'Multi-point photo inspection covering tires, belts, hoses, and leaks',
    ],
    commonSymptoms: [
      'Dashboard maintenance reminder or overdue mileage interval',
      'Dark, gritty fluid or rough shifting when cold',
      'Slow engine cranking on frosty mornings',
      'Planning a ski trip or long mountain pass haul',
    ],
    coloradoNote:
      'Short cold trips and steep mountain passes count as severe-duty operating conditions. Staying ahead on synthetic oil and differential fluids routinely adds 100k+ miles to AWD drivetrains.',
  },
  {
    id: 'ac-heating',
    number: '04',
    title: 'AC & Heating',
    shortDescription:
      'Leak detection, compressor repair, refrigerant recharge, and defroster and heater service.',
    imageAlt: 'Automotive climate control condenser, evaporator, and defroster system schematic',
    assetLabel: 'Climate System',
    turnaround: 'Same-day recharge & testing',
    startingPrice: 'A/C check from $119',
    includedItems: [
      'Electronic and UV dye refrigerant leak detection (R-134a & R-1234yf)',
      'Evacuation, vacuum hold test, and precise weight-based recharge',
      'A/C compressor, condenser, clutch, and expansion valve replacement',
      'Heater core flush, blend-door actuator, and blower motor repair',
      'Windshield defroster airflow check and cabin air filter replacement',
    ],
    commonSymptoms: [
      'Warm air blowing on maximum cool setting',
      'Slow windshield defrosting during snowstorms',
      'Musty odor or weak fan speed from dashboard vents',
      'Sweet coolant smell inside the cabin or foggy glass',
    ],
    coloradoNote:
      'Your A/C system doubles as a dehumidifier for rapid winter windshield defrosting. Keeping the system sealed and charged improves both July comfort and January visibility.',
  },
];

export const CONVENIENCE_ITEMS = [
  {
    id: 'dvi',
    index: '01',
    title: 'Digital Vehicle Inspections',
    description: 'High-resolution photos and clear red/yellow/green notes sent straight to your phone so you see exactly what we see.',
  },
  {
    id: 'estimates',
    index: '02',
    title: 'Transparent Written Estimates',
    description: 'Itemized parts and labor quotes approved by you before any repair begins. Zero surprise charges at pickup.',
  },
  {
    id: 'updates',
    index: '03',
    title: 'Text Message Status Updates',
    description: 'Quick SMS check-ins from arrival through road-test sign-off, so you never have to call the shop for an update.',
  },
  {
    id: 'dropoff',
    index: '04',
    title: 'After-Hours Key Drop-Off',
    description: 'Secure steel drop box at 1420 S Broadway for early-morning commutes or weekend drop-offs before ski traffic.',
  },
];

export const CUSTOMER_REVIEWS: ReviewItem[] = [
  {
    id: 'r1',
    author: 'Daniel K.',
    neighborhood: 'Wash Park',
    vehicle: '2019 Toyota 4Runner',
    service: 'Brake & Suspension',
    rating: 5,
    dateLabel: 'January 2026',
    quote:
      'I brought my 4Runner in expecting to replace all four calipers and suspension bushings after a dealer quote. Trevor inspected it, sent photos showing only the front rotors and pads were worn, and saved me over $1,100. Picked it up the same afternoon.',
  },
  {
    id: 'r2',
    author: 'Hannah M.',
    neighborhood: 'Platt Park',
    vehicle: '2021 Subaru Outback',
    service: 'Engine & Diagnostics',
    rating: 5,
    dateLabel: 'November 2025',
    quote:
      'Check-engine light popped on right before a trip to Steamboat. Elena got me in the next morning, kept me updated by text, and Marcus walked me through the misfire scan in plain English. Fixed the ignition coil the same day and it ran flawlessly over Rabbit Ears Pass.',
  },
  {
    id: 'r3',
    author: 'Carlos R.',
    neighborhood: 'Baker',
    vehicle: '2020 Ford F-150',
    service: 'Oil & Preventive Care',
    rating: 5,
    dateLabel: 'December 2025',
    quote:
      'Easily the cleanest, most straightforward shop in Denver. Used the after-hours drop box Sunday night, had a full written estimate with photos of my differential fluid and battery test by 9:30 AM Monday, and zero pushy upsells. I won’t take my truck anywhere else.',
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'marcus',
    name: 'Marcus Callahan',
    initials: 'MC',
    photo: '/src/assets/images/team_marcus_1798566292418.jpg',
    photoAlt: 'Portrait of Marcus Callahan, Owner and ASE Master Technician at Ironworks Auto Care LLC',
    role: 'Owner & ASE Master Technician',
    credentials: 'ASE Master · L1 Advanced Engine',
    focus: 'Toyota & Ford 4WD platforms, drivetrain rebuilds',
    bio: 'With 18 years in Front Range independent shops, Marcus opened Ironworks Auto Care in 2016 to give Denver drivers honest, dealership-level expertise without inflated repair bills.',
  },
  {
    id: 'elena',
    name: 'Elena Morales',
    initials: 'EM',
    photo: '/src/assets/images/team_elena_1798566291292.jpg',
    photoAlt: 'Portrait of Elena Morales, Service Advisor holding a digital service tablet at Ironworks Auto Care LLC',
    role: 'Service Advisor',
    credentials: 'ASE Service Consultant · C1',
    focus: 'Written estimates, scheduling, warranty claims',
    bio: 'Elena translates diagnostic findings into clear options with honest priority timelines—what needs fixing today, what can wait until next oil change, and exact out-the-door pricing.',
  },
  {
    id: 'trevor',
    name: 'Trevor Brooks',
    initials: 'TB',
    photo: '/src/assets/images/team_trevor_1798566291043.jpg',
    photoAlt: 'Portrait of Trevor Brooks, Lead Diagnostics Specialist beside an open SUV hood at Ironworks Auto Care LLC',
    role: 'Lead Diagnostics Specialist',
    credentials: 'ASE Master · Electrical & HVAC',
    focus: 'Oscilloscope tracing, CAN-bus faults, Subaru AWD',
    bio: 'Trevor specializes in hard-to-find electrical faults, intermittent check-engine codes, and high-altitude drivability issues that frustrate parts-swapping shops.',
  },
];

export const SERVICE_OPTIONS = [
  'Engine & Diagnostics',
  'Brake & Suspension',
  'Oil & Preventive Care',
  'AC & Heating',
  'Pre-Purchase / Mountain Trip Inspection',
  'Other / Not Sure',
] as const;

export const PREFERRED_DAY_OPTIONS = [
  'Next Available',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday (8 AM – 2 PM)',
] as const;

