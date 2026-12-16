export type Language = "mn" | "en";

export interface LocalizedText {
  mn: string;
  en: string;
}

export interface RoomBreakdown {
  label: LocalizedText;
  area: number;
}

export interface ApartmentType {
  id: string;
  code: "A" | "B" | "C" | "D" | "E" | "F" | "G";
  area: number;
  rooms: number;
  windowDirection?: LocalizedText;
  floorPlanImage: string;
  summary: LocalizedText;
  roomBreakdown: RoomBreakdown[];
}

export interface ConstructionBlock {
  blockNumber: number;
  floors: number;
  statusKey: "ongoing_second_floor" | "ongoing_fourth_floor" | "planned";
  statusLabel: LocalizedText;
  bookingLabel?: LocalizedText;
  note: LocalizedText;
  handoverNote?: LocalizedText;
}

/**
 * Centralized image asset map — preserves all 16 original filenames in public/images/
 */
export const PROJECT_IMAGES = {
  logoMain: "/images/01_logo_main_navy.webp",
  logoGold: "/images/02_logo_gold.webp",
  heroAerial: "/images/03_hero_aerial_masterplan.webp",
  exteriorDusk: "/images/04_exterior_render_dusk.webp",
  exteriorDay: "/images/05_exterior_render_day.webp",
  parkingCapacity: "/images/06_parking_heated_garage_capacity.webp",
  parkingBenefits: "/images/07_parking_benefits.webp",
  planA: "/images/08_floorplan_type_A_76-73sqm.webp",
  planB: "/images/09_floorplan_type_B_56-68sqm.webp",
  planC: "/images/10_floorplan_type_C_47-53sqm.webp",
  planD: "/images/11_floorplan_type_D_52-91sqm.webp",
  planE: "/images/12_floorplan_type_E_41-89sqm.webp",
  planF: "/images/13_floorplan_type_F_54-60sqm.webp",
  planG: "/images/14_floorplan_type_G_49-11sqm.webp",
  structureSpecs: "/images/15_project_structure_and_construction_specs.webp",
  overviewLocation: "/images/16_project_overview_and_location.webp",
} as const;

/**
 * Centralized project configuration
 */
export const PROJECT_CONFIG = {
  name: {
    mn: "ИХ БУЯНТ РЕЗИДЕНС-2",
    en: "IKH BUYANT RESIDENCE-2",
  },
  developer: {
    mn: "ЦЭЭБ ХХК",
    en: "TSEEB LLC",
  },
  address: {
    mn: "Хан-Уул дүүрэг, 25-р хороо, Нисэхийн дэнжийн зүүн тал, Улаанбаатар, Монгол Улс",
    en: "East side of Nisekh Denj, 25th Khoroo, Khan-Uul District, Ulaanbaatar, Mongolia",
  },
  shortAddress: {
    mn: "Нисэхийн дэнж, Хан-Уул дүүргийн 25-р хорооны зүүн тал, Улаанбаатар хот",
    en: "Nisekh Denj, East of 25th Khoroo, Khan-Uul District, Ulaanbaatar",
  },
  contact: {
    phone: "7288-6000",
    phoneHref: "tel:+97672886000",
    facebookOfficial: "https://www.facebook.com/IKHBUYANTRESIDENCE2.business.page/",
    facebookSales: "https://www.facebook.com/ikhbuyantresidence2/",
    inquiryEndpoint: "/api/inquiries",
  },
  map: {
    // Address-based search URL until exact GPS coordinates are confirmed by the developer
    googleMapsSearchUrl:
      "https://www.google.com/maps/search/?api=1&query=Nisekh+Denj+Khan-Uul+District+Ulaanbaatar+Mongolia",
    embedQuery: "Nisekh+Denj,+Khan-Uul+District,+Ulaanbaatar,+Mongolia",
    coordinatesConfirmed: false,
  },
  stats: {
    blocks: 7,
    floors: 16,
    apartments: 786, // Officially supplied figure — do not infer from floors x units
    landAreaSqm: 17364,
    apartmentsPerFloor: 7,
    handoverFirstTwoBlocks: {
      mn: "2028 оны 1-р улирал",
      en: "Q1 2028",
    },
    constructionType: {
      mn: "Бүрэн цутгамал төмөр бетон хийц",
      en: "Fully cast-in-place reinforced concrete",
    },
  },
  parking: {
    totalSpaces: 530,
    outdoorSpaces: 280,
    heatedGarageSpaces: 250, // Primary brochure figure (note: one ad cites 251 — flagged for confirmation)
    heatedGarageAreaSqm: 7087,
    garageLevels: 2,
  },
  /**
   * Editable pricing configuration.
   * Set confirmedPricePerSqm to a positive number once the sales team confirms current pricing.
   */
  pricing: {
    isPriceConfirmed: false,
    confirmedPricePerSqm: null as number | null,
    currency: "₮",
    downPaymentOptions: [20, 30, 50, 70, 100],
    defaultTermMonths: 24,
    unconfirmedNotice: {
      mn: "Үнийн мэдээллийг борлуулалтын албанаас авна уу",
      en: "Please contact the sales office for current pricing information",
    },
  },
  constructionProgress: {
    lastUpdated: {
      mn: "2026 оны сүүл үеийн мэдээлэл",
      en: "Late 2026 update",
    },
    summary: {
      mn: "Барилгын ажил төлөвлөгөөний дагуу үргэлжилж байна. 6-р блок 4-р давхрын, 7-р блок 2-р давхрын цутгалтын шатанд явж байна. 6 болон 7-р блокийн захиалга авч байна.",
      en: "Construction is progressing according to plan. Block 6 is at fourth-floor concrete pouring and Block 7 is at second-floor concrete pouring. Reservations are open for Blocks 6 and 7.",
    },
    blocks: [
      {
        blockNumber: 1,
        floors: 16,
        statusKey: "planned",
        statusLabel: { mn: "ДАРААГИЙН ҮЕ ШАТ", en: "Upcoming Phase" },
        note: {
          mn: "Төслийн ерөнхий төлөвлөгөөний дагуу дараагийн ээлжинд хэрэгжинэ",
          en: "Will be implemented in a subsequent phase according to the project masterplan.",
        },
      },
      {
        blockNumber: 2,
        floors: 16,
        statusKey: "planned",
        statusLabel: { mn: "ДАРААГИЙН ҮЕ ШАТ", en: "Upcoming Phase" },
        note: {
          mn: "Төслийн ерөнхий төлөвлөгөөний дагуу дараагийн ээлжинд хэрэгжинэ",
          en: "Will be implemented in a subsequent phase according to the project masterplan.",
        },
      },
      {
        blockNumber: 3,
        floors: 16,
        statusKey: "planned",
        statusLabel: { mn: "ДАРААГИЙН ҮЕ ШАТ", en: "Upcoming Phase" },
        note: {
          mn: "Төслийн ерөнхий төлөвлөгөөний дагуу дараагийн ээлжинд хэрэгжинэ",
          en: "Will be implemented in a subsequent phase according to the project masterplan.",
        },
      },
      {
        blockNumber: 4,
        floors: 16,
        statusKey: "planned",
        statusLabel: { mn: "ДАРААГИЙН ҮЕ ШАТ", en: "Upcoming Phase" },
        note: {
          mn: "Төслийн ерөнхий төлөвлөгөөний дагуу дараагийн ээлжинд хэрэгжинэ",
          en: "Will be implemented in a subsequent phase according to the project masterplan.",
        },
      },
      {
        blockNumber: 5,
        floors: 16,
        statusKey: "planned",
        statusLabel: { mn: "ДАРААГИЙН ҮЕ ШАТ", en: "Upcoming Phase" },
        note: {
          mn: "Төслийн ерөнхий төлөвлөгөөний дагуу дараагийн ээлжинд хэрэгжинэ",
          en: "Will be implemented in a subsequent phase according to the project masterplan.",
        },
      },
      {
        blockNumber: 6,
        floors: 16,
        statusKey: "ongoing_fourth_floor",
        statusLabel: { mn: "4-Р ДАВХРЫН ЦУТГАЛТ", en: "4th Floor Concrete Pouring" },
        bookingLabel: { mn: "ЗАХИАЛГА АВЧ БАЙНА", en: "Reservations Open" },
        note: {
          mn: "Угсралт болон цутгалтын ажил үргэлжилж, 4-р давхрын цутгалтын шатанд хүрсэн.",
          en: "Assembly and concrete pouring ongoing; reached 4th-floor concrete pouring stage.",
        },
        handoverNote: {
          mn: "2028 оны 1-р улиралд ашиглалтад орно",
          en: "Scheduled for handover in Q1 2028",
        },
      },
      {
        blockNumber: 7,
        floors: 16,
        statusKey: "ongoing_second_floor",
        statusLabel: { mn: "2-Р ДАВХРЫН ЦУТГАЛТ", en: "2nd Floor Concrete Pouring" },
        bookingLabel: { mn: "ЗАХИАЛГА АВЧ БАЙНА", en: "Reservations Open" },
        note: {
          mn: "Угсралт, бетон цутгалтын ажил үргэлжилж, 2-р давхрын цутгалтын шатанд явж байна. 2028 оны 1-р улиралд ашиглалтад орно",
          en: "Assembly and concrete pouring work is ongoing at the second-floor concrete pouring stage. Scheduled for handover in Q1 2028.",
        },
      },
    ] as ConstructionBlock[],
  },
};

export const APARTMENTS: ApartmentType[] = [
  {
    id: "type-a",
    code: "A",
    area: 76.73,
    rooms: 3,
    windowDirection: {
      mn: "Баруун тийш харсан цонхтой",
      en: "West-facing windows",
    },
    floorPlanImage: PROJECT_IMAGES.planA,
    summary: {
      mn: "Зочны өрөө болон гал тогоо, хүүхдийн өрөө, унтлагын өрөө, 2 ариун цэврийн өрөө, хувцасны өрөө болон тагттай 3 өрөө байр.",
      en: "3-room residence featuring a living room & kitchen, children's room, master bedroom, 2 bathrooms, wardrobe, and balcony.",
    },
    roomBreakdown: [
      { label: { mn: "Коридор", en: "Corridor" }, area: 12.65 },
      { label: { mn: "Зочны өрөө, гал тогоо", en: "Living room & kitchen" }, area: 21.8 },
      { label: { mn: "Хүүхдийн өрөө", en: "Children's room" }, area: 11.8 },
      { label: { mn: "Унтлагын өрөө", en: "Bedroom" }, area: 18.0 },
      { label: { mn: "Хувцасны өрөө", en: "Wardrobe" }, area: 3.52 },
      { label: { mn: "Ариун цэврийн өрөө 1", en: "Bathroom 1" }, area: 4.41 },
      { label: { mn: "Ариун цэврийн өрөө 2", en: "Bathroom 2" }, area: 3.65 },
      { label: { mn: "Тагт", en: "Balcony" }, area: 0.9 },
    ],
  },
  {
    id: "type-b",
    code: "B",
    area: 56.68,
    rooms: 2,
    windowDirection: {
      mn: "Зүүн тийш харсан цонхтой",
      en: "East-facing windows",
    },
    floorPlanImage: PROJECT_IMAGES.planB,
    summary: {
      mn: "Уужим зочны өрөө ба гал тогоо, унтлагын өрөө, ариун цэврийн өрөө болон тагттай 2 өрөө байр.",
      en: "Spacious 2-room residence with a generous living room & kitchen, bedroom, bathroom, and balcony.",
    },
    roomBreakdown: [
      { label: { mn: "Коридор", en: "Corridor" }, area: 5.08 },
      { label: { mn: "Зочны өрөө, гал тогоо", en: "Living room & kitchen" }, area: 30.8 },
      { label: { mn: "Унтлагын өрөө", en: "Bedroom" }, area: 13.63 },
      { label: { mn: "Ариун цэврийн өрөө", en: "Bathroom" }, area: 6.21 },
      { label: { mn: "Тагт", en: "Balcony" }, area: 0.9 },
    ],
  },
  {
    id: "type-c",
    code: "C",
    area: 47.53,
    rooms: 2,
    floorPlanImage: PROJECT_IMAGES.planC,
    summary: {
      mn: "Зочны өрөө ба гал тогоо, унтлагын өрөө, ариун цэврийн өрөө болон тагттай оновчтой зохион байгуулалттай 2 өрөө байр.",
      en: "Well-proportioned 2-room residence with living room & kitchen, bedroom, bathroom, and balcony.",
    },
    roomBreakdown: [
      { label: { mn: "Коридор", en: "Corridor" }, area: 2.99 },
      { label: { mn: "Зочны өрөө, гал тогоо", en: "Living room & kitchen" }, area: 26.17 },
      { label: { mn: "Унтлагын өрөө", en: "Bedroom" }, area: 13.16 },
      { label: { mn: "Ариун цэврийн өрөө", en: "Bathroom" }, area: 4.25 },
      { label: { mn: "Тагт", en: "Balcony" }, area: 0.9 },
    ],
  },
  {
    id: "type-d",
    code: "D",
    area: 52.91,
    rooms: 2,
    floorPlanImage: PROJECT_IMAGES.planD,
    summary: {
      mn: "Зочны өрөө ба гал тогоо, унтлагын өрөө, ариун цэврийн өрөө болон тагттай 2 өрөө байр.",
      en: "Balanced 2-room residence featuring a bright living room & kitchen, bedroom, bathroom, and balcony.",
    },
    roomBreakdown: [
      { label: { mn: "Коридор", en: "Corridor" }, area: 2.99 },
      { label: { mn: "Зочны өрөө, гал тогоо", en: "Living room & kitchen" }, area: 29.45 },
      { label: { mn: "Унтлагын өрөө", en: "Bedroom" }, area: 14.56 },
      { label: { mn: "Ариун цэврийн өрөө", en: "Bathroom" }, area: 5.71 },
      { label: { mn: "Тагт", en: "Balcony" }, area: 0.9 },
    ],
  },
  {
    id: "type-e",
    code: "E",
    area: 41.89,
    rooms: 2,
    floorPlanImage: PROJECT_IMAGES.planE,
    summary: {
      mn: "Зочны өрөө ба гал тогоо, унтлагын өрөө, ариун цэврийн өрөө болон тагттай авсаархан 2 өрөө байр.",
      en: "Efficient 2-room residence with living room & kitchen, bedroom, bathroom, and balcony.",
    },
    roomBreakdown: [
      { label: { mn: "Коридор", en: "Corridor" }, area: 8.13 },
      { label: { mn: "Зочны өрөө, гал тогоо", en: "Living room & kitchen" }, area: 15.88 },
      { label: { mn: "Унтлагын өрөө", en: "Bedroom" }, area: 13.16 },
      { label: { mn: "Ариун цэврийн өрөө", en: "Bathroom" }, area: 3.76 },
      { label: { mn: "Тагт", en: "Balcony" }, area: 0.9 },
    ],
  },
  {
    id: "type-f",
    code: "F",
    area: 54.6,
    rooms: 2,
    floorPlanImage: PROJECT_IMAGES.planF,
    summary: {
      mn: "Зочны өрөө ба гал тогоо, өргөн унтлагын өрөө, ариун цэврийн өрөө болон тагттай 2 өрөө байр.",
      en: "Comfortable 2-room residence with living room & kitchen, spacious bedroom, bathroom, and balcony.",
    },
    roomBreakdown: [
      { label: { mn: "Коридор", en: "Corridor" }, area: 5.64 },
      { label: { mn: "Зочны өрөө, гал тогоо", en: "Living room & kitchen" }, area: 24.57 },
      { label: { mn: "Унтлагын өрөө", en: "Bedroom" }, area: 16.01 },
      { label: { mn: "Ариун цэврийн өрөө", en: "Bathroom" }, area: 4.42 },
      { label: { mn: "Тагт", en: "Balcony" }, area: 0.9 },
    ],
  },
  {
    id: "type-g",
    code: "G",
    area: 49.11,
    rooms: 2,
    floorPlanImage: PROJECT_IMAGES.planG,
    summary: {
      mn: "Зочны өрөө ба гал тогоо, унтлагын өрөө, ариун цэврийн өрөө болон тагттай 2 өрөө байр.",
      en: "Thoughtfully planned 2-room residence with living room & kitchen, bedroom, bathroom, and balcony.",
    },
    // Verified directly from 14_floorplan_type_G_49-11sqm.webp (7.06 + 20.07 + 17.32 + 3.76 + 0.9 = 49.11 m²)
    roomBreakdown: [
      { label: { mn: "Коридор", en: "Corridor" }, area: 7.06 },
      { label: { mn: "Зочны өрөө, гал тогоо", en: "Living room & kitchen" }, area: 20.07 },
      { label: { mn: "Унтлагын өрөө", en: "Bedroom" }, area: 17.32 },
      { label: { mn: "Ариун цэврийн өрөө", en: "Bathroom" }, area: 3.76 },
      { label: { mn: "Тагт", en: "Balcony" }, area: 0.9 },
    ],
  },
];

export function getApartmentBySlug(slug: string): ApartmentType | undefined {
  const normalized = slug.toLowerCase().replace(/^type-/, "");
  return APARTMENTS.find(
    (apt) => apt.code.toLowerCase() === normalized || apt.id.toLowerCase() === slug.toLowerCase()
  );
}
