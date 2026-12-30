import { ServiceItem } from './shopData';

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface ServiceGalleryItem {
  src: string;
  alt: string;
  caption: string;
}

export interface ServicePageContent {
  serviceId: ServiceItem['id'];
  slug: string;
  path: string;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  kicker: string;
  heroSummary: string;
  overviewHeading: string;
  overviewParagraphs: string[];
  denverTipHeading: string;
  denverTipBody: string;
  processSteps: ServiceProcessStep[];
  gallery: ServiceGalleryItem[];
  vehiclesFocus: string[];
  faqs: ServiceFaq[];
}

export const SERVICE_PAGES: ServicePageContent[] = [
  {
    serviceId: 'engine-diagnostics',
    slug: 'engine-diagnostics-denver',
    path: '/services/engine-diagnostics-denver',
    seoTitle: 'Engine & Diagnostics Denver, CO | Ironworks Auto Care',
    seoDescription:
      'ASE Master check-engine diagnostics, misfire testing, and electrical fault tracing in Denver, CO. Same-day digital inspections and 24-mo warranty.',
    h1: 'Engine & Diagnostics in Denver, CO',
    kicker: 'Service 01 · South Broadway Shop',
    heroSummary:
      'Factory-grade computerized scanning, check-engine light troubleshooting, ignition coil testing, and electrical fault tracing for SUVs, trucks, and AWD/4WD vehicles—without guessing or unnecessary parts swaps.',
    overviewHeading: 'Root-cause diagnostics before a single part is replaced',
    overviewParagraphs: [
      'A glowing check-engine light can mean anything from a loose fuel cap or fouled mass airflow sensor to a failing ignition coil or intermittent wiring harness fault. Instead of clearing codes and hoping they stay off, our ASE Master technicians capture live sensor waveforms and freeze-frame data under real engine load.',
      'Before you approve any repair, Elena sends a digital inspection report with photos, test readings, and an itemized written estimate so you know exactly what failed, why it happened, and what can safely wait.',
    ],
    denverTipHeading: 'Why altitude matters for engine diagnostics',
    denverTipBody:
      'At 5,280 ft in Denver—and over 11,000 ft climbing toward the Eisenhower Tunnel—thinner air exposes weak ignition coils, vacuum leaks, and dirty airflow sensors much faster than at sea level. We test fuel trims and cold-start behavior for Colorado conditions.',
    processSteps: [
      {
        number: '01',
        title: 'Scan & Live Telemetry',
        description:
          'Bidirectional OBD-II scanning pulls stored codes, pending faults, fuel trims, and misfire counters across engine and transmission modules.',
      },
      {
        number: '02',
        title: 'Pinpoint Testing & Photo Proof',
        description:
          'We verify the actual component with smoke leak tests, oscilloscope waveforms, or load testing and send photo evidence directly to your phone.',
      },
      {
        number: '03',
        title: 'Written Quote & Road-Test Sign-Off',
        description:
          'No work starts until you approve the written price. After repair, we confirm monitors and clear faults with a post-repair test drive.',
      },
    ],
    gallery: [
      {
        src: '/src/assets/images/tour_obd_scan_1798563477110.webp',
        alt: 'Technician inspecting live OBD-II diagnostic waveform data beside an SUV engine bay in Denver',
        caption: 'Live bidirectional scanning and freeze-frame analysis',
      },
      {
        src: '/src/assets/images/tour_air_intake_1798563477122.webp',
        alt: 'Mechanic inspecting a V6 SUV air intake duct and mass airflow sensor',
        caption: 'Altitude airflow, MAF sensor, and vacuum boot inspection',
      },
      {
        src: '/src/assets/images/tour_ignition_coils_1798563476500.webp',
        alt: 'Technician testing coil-on-plug ignition coils and wiring harness on a V6 SUV engine',
        caption: 'Secondary ignition coil and cold-start waveform testing',
      },
    ],
    vehiclesFocus: [
      'Toyota 4Runner, Tacoma & RAV4 V6/4-cyl misfires',
      'Subaru Outback & Forester sensor and EVAP faults',
      'Ford F-150 EcoBoost & Bronco coil/turbo diagnostics',
      'Jeep Wrangler & Grand Cherokee electrical tracing',
    ],
    faqs: [
      {
        question: 'How much does a check-engine diagnostic cost in Denver?',
        answer:
          'Standard computerized diagnostics start at $135 and include live module scanning, targeted component verification, and a photo-documented written estimate before any repair begins.',
      },
      {
        question: 'Is it safe to drive with my check-engine light on?',
        answer:
          'A steady light usually means a non-urgent emissions or sensor fault that should be scanned soon. A flashing check-engine light signals an active misfire that can damage the catalytic converter—avoid hard driving and have it inspected promptly.',
      },
      {
        question: 'Can you diagnose intermittent electrical or battery drain issues?',
        answer:
          'Yes. Trevor Brooks specializes in parasitic draw testing, CAN-bus communication faults, charging system load checks, and hard-to-trace wiring issues.',
      },
      {
        question: 'How long do diagnostics usually take?',
        answer:
          'Most check-engine and drivability diagnostics are completed the same day when dropped off in the morning at our 1420 S Broadway bay.',
      },
    ],
  },
  {
    serviceId: 'brake-suspension',
    slug: 'brake-suspension-denver',
    path: '/services/brake-suspension-denver',
    seoTitle: 'Brake & Suspension Repair Denver | Ironworks Auto Care',
    seoDescription:
      'Ceramic brake pads, coated rotors, shocks, struts, and AWD/4WD alignments in Denver, CO built for I-70 mountain grades and winter road salt.',
    h1: 'Brake & Suspension Repair in Denver, CO',
    kicker: 'Service 02 · Mountain Stopping & Ride',
    heroSummary:
      'Coated corrosion-resistant rotors, ceramic pads, shocks, coilover springs, struts, and precision four-wheel alignments engineered for I-70 descents and Colorado winter roads.',
    overviewHeading: 'Consistent stopping power and planted AWD handling',
    overviewParagraphs: [
      'Mountain passes punish thin brake rotors and worn shocks. Steep grades generate high thermal loads while winter de-icing sprays accelerate caliper slide seizure and hub corrosion. We measure rotor thickness, runout, pad depth, and suspension play accurately before recommending parts.',
      'Every axle service includes hardware cleaning, fresh high-temp lubricant on slide pins, coated rotors that resist Denver road salt rust, and torque-verified wheel installation.',
    ],
    denverTipHeading: 'Built to resist magnesium chloride road salt',
    denverTipBody:
      'Front Range winter de-icer rapidly corrodes bare rotor hats, control arm bolts, and wheel bearings. We pair coated rotors with anti-seize assembly on mating surfaces so brakes stay quieter and future maintenance stays straightforward.',
    processSteps: [
      {
        number: '01',
        title: 'Pad, Rotor & Hydraulic Check',
        description:
          'Digital micrometer measurements on rotors and pads plus brake fluid moisture testing and caliper slide inspection.',
      },
      {
        number: '02',
        title: 'Underbody & Alignment Inspection',
        description:
          'Full check of struts, coilovers, ball joints, CV boots, sway-bar links, and bushings with photo proof sent via text.',
      },
      {
        number: '03',
        title: 'Precision Install & Torque Verification',
        description:
          'OEM-spec ceramic pads, coated rotors, or suspension components installed, road-tested, and laser-aligned to protect AWD tires.',
      },
    ],
    gallery: [
      {
        src: '/src/assets/images/brakes_service_1798483473244.webp',
        alt: 'New ventilated steel brake rotor and heavy-duty caliper mounted on a 4WD SUV hub',
        caption: 'Coated ventilated rotors and ceramic brake pad assemblies',
      },
      {
        src: '/src/assets/images/suspension_awd_1798483473409.webp',
        alt: 'Upgraded coilover shock absorber and control arm on an AWD SUV lift',
        caption: 'Shocks, coilovers, struts, and AWD control arm service',
      },
    ],
    vehiclesFocus: [
      'Toyota 4Runner, Tacoma & RAV4 brake and lift-compatible suspension',
      'Subaru Outback & Forester CV axles, wheel bearings & alignments',
      'Ford F-150 & Bronco towing-duty rotors and shock upgrades',
      'Jeep Wrangler & Grand Cherokee steering components & ball joints',
    ],
    faqs: [
      {
        question: 'Why does my steering wheel shake when braking downhill on I-70?',
        answer:
          'Steering vibration under braking is most often caused by uneven rotor thickness variation from heat buildup or stuck caliper slide pins. We measure rotor runout to confirm whether front, rear, or both axles need attention.',
      },
      {
        question: 'Do I always need new rotors when replacing brake pads?',
        answer:
          'Not always, though many modern SUV rotors are near minimum thickness by the time the pads wear down. When rotors are below spec or heavily rusted from winter salt, replacing them with coated rotors prevents pulsation and noise.',
      },
      {
        question: 'How often should an AWD/4WD vehicle get an alignment in Denver?',
        answer:
          'Once a year or after hitting major potholes, replacing suspension parts, or installing new tires. Proper alignment prevents premature tire wear on AWD drivetrains.',
      },
      {
        question: 'Are brake and suspension repairs covered by your warranty?',
        answer:
          'Yes. Qualifying parts and labor are backed by our 24-month / 24,000-mile warranty, and every repair uses premium coated or OEM-grade hardware.',
      },
    ],
  },
  {
    serviceId: 'oil-preventive',
    slug: 'oil-change-preventive-care-denver',
    path: '/services/oil-change-preventive-care-denver',
    seoTitle: 'Synthetic Oil & Preventive Care Denver | Ironworks Auto',
    seoDescription:
      'Full synthetic oil changes, AWD differential and transmission fluid service, battery tests, and winter prep in Denver, CO. Book online today.',
    h1: 'Oil Change & Preventive Care in Denver, CO',
    kicker: 'Service 03 · Severe-Duty Maintenance',
    heroSummary:
      'OEM-spec full synthetic oil changes, AWD differential and transfer case fluid service, digital battery load testing, and Colorado winter readiness checkups completed quickly and honestly.',
    overviewHeading: 'Smart preventive service that extends drivetrain life past 200k miles',
    overviewParagraphs: [
      'Short cold-morning commutes, heavy stop-and-go traffic on I-25, and steep weekend mountain climbs all qualify as severe-duty driving under most manufacturer schedules. Keeping synthetic oil, transmission fluid, coolant, and differential gear oil fresh prevents expensive internal wear.',
      'Every oil service includes a photo-backed multi-point inspection covering tire tread, belts, hoses, filters, and leaks—without high-pressure add-on pitches.',
    ],
    denverTipHeading: 'Prepare before the first Front Range freeze',
    denverTipBody:
      'Sub-freezing mornings in Denver expose weak batteries immediately, and steep mountain grades cook aged differential fluid. Combining a fall synthetic oil change with a CCA battery printout and fluid inspection keeps ski-season weekends predictable.',
    processSteps: [
      {
        number: '01',
        title: 'OEM-Spec Fluids & Filters',
        description:
          'Correct viscosity full synthetic oil, crush washers, and high-efficiency filters matched specifically to your engine code.',
      },
      {
        number: '02',
        title: 'Battery, Coolant & Drivetrain Check',
        description:
          'Digital cold-cranking amp (CCA) battery printout, coolant freeze-point test, and visual check of differentials and transfer case seals.',
      },
      {
        number: '03',
        title: 'Priority Maintenance Plan',
        description:
          'Digital inspection photos sorted clearly by what needs action now, what can wait until next visit, and what looks healthy.',
      },
    ],
    gallery: [
      {
        src: '/src/assets/images/oil_change_1798483474672.webp',
        alt: 'Fresh full synthetic motor oil poured into an SUV engine at Ironworks Auto Care',
        caption: 'OEM-spec full synthetic oil and filter service',
      },
      {
        src: '/src/assets/images/tour_battery_cooling_1798563478931.webp',
        alt: 'Mechanic testing an SUV battery with a digital load tester beside the coolant tank',
        caption: 'Digital CCA battery load and cooling-system inspection',
      },
    ],
    vehiclesFocus: [
      'Toyota 4Runner & Tacoma front/rear differential and transfer case fluids',
      'Subaru Outback & Crosstrek CVT and boxer engine synthetic oil service',
      'Ford F-150 & Bronco towing-interval oil and coolant maintenance',
      'Honda CR-V, Pilot & Ridgeline transmission and rear diff fluid changes',
    ],
    faqs: [
      {
        question: 'How often should I change synthetic oil in Colorado?',
        answer:
          'For most Denver SUVs and trucks doing short cold trips or mountain driving, every 5,000 miles or 6 months provides stronger protection against fuel dilution and sludge than extended 10,000-mile intervals.',
      },
      {
        question: 'How long does a full synthetic oil change take?',
        answer:
          'With an appointment, most synthetic oil changes with a digital multi-point inspection take 45 to 75 minutes.',
      },
      {
        question: 'Do I really need differential and transfer case fluid changes?',
        answer:
          'Yes—especially on AWD and 4WD vehicles carrying passengers, roof racks, or trailers up mountain grades. Gear oil breaks down from heat and moisture and protects expensive ring, pinion, and bearing assemblies.',
      },
      {
        question: 'Can I drop my vehicle off before work?',
        answer:
          'Absolutely. Use our secure steel after-hours key drop box at 1420 S Broadway anytime before we open at 7:30 AM MST.',
      },
    ],
  },
  {
    serviceId: 'ac-heating',
    slug: 'ac-heating-repair-denver',
    path: '/services/ac-heating-repair-denver',
    seoTitle: 'AC & Heating Repair Denver, CO | Ironworks Auto Care',
    seoDescription:
      'Auto AC recharge (R-134a & R-1234yf), leak detection, compressor repair, and winter defroster service in Denver, CO. Honest written quotes.',
    h1: 'AC & Heating Repair in Denver, CO',
    kicker: 'Service 04 · Climate & Visibility',
    heroSummary:
      'Precision refrigerant recharge for R-134a and R-1234yf systems, electronic and UV leak detection, compressor repair, heater core flushes, and fast winter windshield defroster service.',
    overviewHeading: 'Stay cool in July heat and clear every foggy January windshield',
    overviewParagraphs: [
      'A healthy automotive climate system is about safety as much as comfort. In summer, Denver hits upper 90s with intense high-altitude sun; in winter, your A/C evaporator works alongside the heater core to strip moisture from icy windshields for rapid defrosting.',
      'We never simply "top off" a leaking system. Every visit starts with pressure checks, vacuum hold testing, and dye/electronic leak tracing so you only pay once to fix the actual seal, line, or compressor.',
    ],
    denverTipHeading: 'Rapid temperature swings stress A/C seals and actuators',
    denverTipBody:
      'Colorado’s dry climate and 40-degree day-to-night swings accelerate O-ring shrinkage and blend-door actuator wear. Catching small refrigerant leaks early helps protect your compressor from internal failure.',
    processSteps: [
      {
        number: '01',
        title: 'Performance & Leak Diagnostics',
        description:
          'Vent temperature verification, high/low side pressure readings, and electronic plus UV dye inspection across condensers, lines, and evaporators.',
      },
      {
        number: '02',
        title: 'Vacuum Hold & Weight-Based Recharge',
        description:
          'We evacuate moisture from the loop, verify seal integrity under vacuum, and recharge strictly by manufacturer gram weight (R-134a or R-1234yf).',
      },
      {
        number: '03',
        title: 'Heat & Defrost Verification',
        description:
          'Blower motor draw, blend-door actuators, heater core flow, and cabin air filter airflow are tested across every dashboard vent.',
      },
    ],
    gallery: [],
    vehiclesFocus: [
      'R-134a and newer R-1234yf SUV and truck climate systems',
      'Heater core flushing for lukewarm winter cabin heat',
      'Blend-door actuator and blower motor clicking/failure repairs',
      'Cabin air filter replacement for wildfire smoke and spring pollen',
    ],
    faqs: [
      {
        question: 'Why does my car blow warm air even after a store-bought recharge?',
        answer:
          'DIY cans often overcharge the system or push air and moisture into the lines without fixing the leak. Proper recovery, vacuum drying, leak tracing, and weight-based charging restore full cooling safely.',
      },
      {
        question: 'Do you service both R-134a and newer R-1234yf systems?',
        answer:
          'Yes. Our shop is equipped to properly recover, leak-test, and recharge both traditional R-134a and newer R-1234yf refrigerants used on recent Subaru, Toyota, Ford, Jeep, and Honda models.',
      },
      {
        question: 'Why does my heater only blow warm on one side of the cab?',
        answer:
          'Uneven cabin heat is commonly caused by a failing blend-door actuator or a partially restricted heater core. Both can be verified quickly with bidirectional scanning and thermal checks.',
      },
      {
        question: 'Does A/C repair really help in winter?',
        answer:
          'Yes. Your A/C runs automatically in defrost mode to remove humidity from the air hitting the windshield, clearing fog and frost significantly faster during snowstorms.',
      },
    ],
  },
];

export function getServicePageByPath(pathname: string): ServicePageContent | undefined {
  const normalized = pathname.replace(/\/+$/, '');
  return SERVICE_PAGES.find((page) => page.path === normalized);
}

export function getServicePageById(serviceId: string): ServicePageContent | undefined {
  return SERVICE_PAGES.find((page) => page.serviceId === serviceId);
}
