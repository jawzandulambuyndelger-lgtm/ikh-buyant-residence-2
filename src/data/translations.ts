import type { Language } from "./project";

export const TRANSLATIONS = {
  mn: {
    nav: {
      home: "НҮҮР",
      about: "ТӨСЛИЙН ТУХАЙ",
      apartments: "БАЙРНЫ СОНГОЛТ",
      facilities: "ДАВУУ ТАЛ",
      construction: "БАРИЛГЫН ЯВЦ",
      location: "БАЙРШИЛ",
      contact: "ХОЛБОО БАРИХ",
    },
    hero: {
      eyebrow: "ШИНЭ АМЬДРАЛЫН ОРЧИН",
      headlineLine1: "ТАНЫ ИРЭЭДҮЙН",
      headlineLine2: "АМЬДРАЛЫН ШИНЭ ХАЯГ",
      supporting:
        "Нисэхийн дэнжид байрлах, тав тухтай амьдралын орчныг бүрдүүлсэн Их Буянт Резиденс-2.",
      primaryCta: "БАЙРНЫ СОНГОЛТ ҮЗЭХ",
      secondaryCta: "ТӨСӨЛТЭЙ ТАНИЛЦАХ",
      scrollLabel: "ДООШ ГҮЙЛГЭХ",
      stats: {
        blocks: "БЛОК",
        floors: "ДАВХАР",
        apartments: "АЙЛ",
        landArea: "м² ГАЗРЫН ТАЛБАЙ",
      },
    },
    about: {
      eyebrow: "ТӨСЛИЙН ТАНИЛЦУУЛГА",
      title: "ИХ БУЯНТ РЕЗИДЕНС-2",
      description:
        "Хан-Уул дүүргийн 25-р хороо, Нисэхийн дэнжийн зүүн талд байрлах 7 блок, 16 давхар, бүрэн цутгамал хийцтэй орон сууцны цогцолбор.",
      developerLabel: "Төсөл хэрэгжүүлэгч",
      locationLabel: "Байршил",
      constructionLabel: "Барилгын хийц",
      handoverLabel: "Эхний 2 блок ашиглалтад орох",
      landAreaLabel: "Газрын нийт талбай",
      blocksLabel: "Нийт блок",
      floorsLabel: "Барилгын өндөр",
      apartmentsLabel: "Нийт орон сууц",
      perFloorLabel: "Давхартаа",
      perFloorValue: "7 айл",
      floorsUnit: "давхар",
      apartmentsUnit: "айл",
      blocksUnit: "блок",
      architectureTitle: "АРХИТЕКТУР БА БҮТЭЭН БАЙГУУЛАЛТ",
      architectureBody:
        "Орчин үеийн орон сууцны төлөвлөлт, бүрэн цутгамал төмөр бетон хийц, 2 давхар дулаан авто зогсоол, худалдаа үйлчилгээ болон ногоон байгууламжийг нэг дор цогцлоосон.",
      specsTitle: "ТӨСЛИЙН ҮНДСЭН ҮЗҮҮЛЭЛТҮҮД",
      viewApartmentsCta: "БАЙРНЫ СОНГОЛТ ҮЗЭХ",
      viewConstructionCta: "БАРИЛГЫН ЯВЦ ХАРАХ",
    },
    apartments: {
      eyebrow: "ОРОН СУУЦНЫ ТӨЛӨВЛӨЛТ",
      title: "БАЙРНЫ СОНГОЛТ",
      subtitle:
        "2 болон 3 өрөө бүхий A–G загварын орон сууцны сонголтуудтай танилцана уу.",
      filterAll: "Бүгд",
      filter2Room: "2 өрөө",
      filter3Room: "3 өрөө",
      typePrefix: "ЗАГВАР",
      roomsUnit: "өрөө",
      areaLabel: "Нийт талбай",
      roomCountLabel: "Өрөөний тоо",
      directionLabel: "Цонхны харууц",
      viewDetails: "ДЭЛГЭРЭНГҮЙ ҮЗЭХ",
      backToCatalog: "Бүх байрны сонголт руу буцах",
      roomBreakdownTitle: "ӨРӨӨНИЙ ТАЛБАЙН ЗАДАРГАА",
      specsTitle: "ОРОН СУУЦНЫ МЭДЭЭЛЭЛ",
      zoomIn: "Томруулах",
      zoomOut: "Жижигрүүлэх",
      resetZoom: "Анхны хэмжээ",
      fullscreen: "Бүтэн дэлгэцээр үзэх",
      closeFullscreen: "Хаах",
      otherTypesTitle: "БУСАД БАЙРНЫ СОНГОЛТУУД",
    },
    facilities: {
      eyebrow: "ДЭД БҮТЭЦ БА ОРЧИН",
      title: "ДАВУУ ТАЛ БА ТОХИЖИЛТ",
      subtitle:
        "Оршин суугчдын өдөр тутмын тав тух, аюулгүй байдлыг хангах цогц дэд бүтэц, 2 давхар дулаан зогсоол болон ногоон орчин.",
      parkingSectionTitle: "АВТО ЗОГСООЛЫН ШИЙДЭЛ",
      parkingTotal: "Нийт авто зогсоол",
      parkingOutdoor: "Гадна авто зогсоол",
      parkingHeated: "Дулаан авто зогсоол (ойролцоогоор)",
      parkingArea: "Дулаан зогсоолын талбай",
      parkingLevels: "Дулаан зогсоолын давхар",
      parkingLevelsValue: "2 давхар",
      parkingSpacesUnit: "машины зогсоол",
      cards: [
        {
          id: "commercial",
          title: "ХУДАЛДАА, ҮЙЛЧИЛГЭЭ",
          description:
            "Өдөр тутмын хэрэгцээт худалдаа, үйлчилгээний талбайг цогцолборын дотоод орчинд төлөвлөсөн.",
        },
        {
          id: "heated-parking",
          title: "ДУЛААН ЗОГСООЛ",
          description:
            "7,087 м² талбай бүхий 2 давхар дулаан авто зогсоолд ойролцоогоор 250 машины зогсоол төлөвлөгдсөн.",
        },
        {
          id: "green-area",
          title: "НОГООН БАЙГУУЛАМЖ",
          description:
            "17,364 м² газрын талбайд оршин суугчдын амралт, чөлөөт цагийг өнгөрүүлэх ногоон байгууламжийг цогцлооно.",
        },
        {
          id: "playground",
          title: "ХҮҮХДИЙН ТОГЛООМЫН ТАЛБАЙ",
          description:
            "Хүүхдүүд аюулгүй тоглох орчныг бүрдүүлсэн хүүхдийн тоглоомын талбай.",
        },
        {
          id: "outdoor-parking",
          title: "ГАДНА АВТО ЗОГСООЛ",
          description:
            "Зочид болон оршин суугчдад зориулсан 280 машины гадна авто зогсоол.",
        },
      ],
    },
    construction: {
      eyebrow: "БҮТЭЭН БАЙГУУЛАЛТ",
      title: "БАРИЛГЫН ЯВЦ",
      subtitle:
        "7 блок, 16 давхар бүрэн цутгамал орон сууцны цогцолборын барилга угсралтын мэдээлэл.",
      updatedBadge: "Мэдээллийн огноо",
      handoverBannerTitle: "АШИГЛАЛТАД ОРОХ ХУГАЦАА",
      handoverBannerValue: "6, 7-р блок — 2028 оны 1-р улирал",
      blocksHeading: "БЛОК ТУС БҮРИЙН ТӨЛӨВ",
      blockLabel: "БЛОК",
      floorsLabel: "16 давхар",
      galleryTitle: "ТӨСЛИЙН ЗУРАГ БА ХИЙЦЛЭЛ",
      timelineTitle: "ХЭРЭГЖИЛТИЙН ҮЕ ШАТ",
      timeline: [
        {
          phase: "2026 оны сүүл үе",
          title: "6 болон 7-р блокийн угсралт, цутгалт",
          detail:
            "6-р блок 4-р давхрын, 7-р блок 2-р давхрын цутгалтын шатанд явж байна.",
        },
        {
          phase: "2027 он",
          title: "Үндсэн бүтэц болон дотоод инженерийн ажлууд",
          detail:
            "Бүрэн цутгамал хийцийн угсралт болон барилгын үе шатны ажлууд төлөвлөгөөний дагуу үргэлжилнэ.",
        },
        {
          phase: "2028 оны 1-р улирал",
          title: "Эхний 2 блок ашиглалтад орох",
          detail:
            "Төслийн эхний 2 блок ашиглалтад орж оршин суугчдаа хүлээн авахаар төлөвлөгдсөн.",
        },
      ],
    },
    location: {
      eyebrow: "БАЙРШИЛ БА ОРЧИН",
      title: "БАЙРШИЛ",
      subtitle:
        "Хан-Уул дүүрэг, 25-р хороо, Нисэхийн дэнжийн зүүн талд, Буянт-Ухаа 1 хорооллын зүүн хойно.",
      surroundingsTitle: "ОРЧНЫ ДЭД БҮТЭЦ",
      surroundings: [
        {
          title: "Сургууль, цэцэрлэг",
          description:
            "Хан-Уул дүүргийн 25-р хорооны орчимд Улсын 7-р сургууль, 163-р сургууль болон 223, 250, 290-р цэцэрлэгүүд зэрэг боловсролын байгууллагууд ойр байрладаг тул хүүхдүүд сургууль, цэцэрлэгтээ аюулгүй, богино хугацаанд хүрэх боломжтой.",
        },
        {
          title: "Нийтийн тээвэр",
          description:
            "Нисэхийн тойрог болон Наадамчдын зам-ын нийтийн тээврийн гол зогсоолуудад ойр тул хотын төв, Яармаг болон Чингис Хаан олон улсын нисэх буудлын чиглэлд саадгүй зорчих дэд бүтэцтэй.",
        },
        {
          title: "Худалдаа, үйлчилгээ",
          description:
            "Хотхоны дотоод худалдаа, үйлчилгээний талбайгаас гадна Буянт-Ухаа спорт цогцолбор, Steppe Arena, супермаркетууд, банк, эмийн сан болон хорооны өрхийн эмнэлэг зэрэг өдөр тутмын хэрэгцээт үйлчилгээний төвүүдтэй ойр оршдог.",
        },
      ],
    },
    contact: {
      eyebrow: "ТӨСЛИЙН МЭДЭЭЛЭЛ",
      title: "ХОЛБОО БАРИХ",
      subtitle: "Төслийн талаарх мэдээллийг утас болон Facebook хуудсуудаар аваарай.",
      phoneLabel: "Утас",
      facebookOfficialLabel: "Албан ёсны Facebook хуудас",
      facebookSalesLabel: "Борлуулалтын Facebook хуудас",
    },
    footer: {
      description:
        "Хан-Уул дүүргийн 25-р хороо, Нисэхийн дэнжийн зүүн талд байрлах 7 блок, 16 давхар, бүрэн цутгамал орон сууцны цогцолбор.",
      navigationTitle: "ЦЭС",
      apartmentsTitle: "БАЙРНЫ СОНГОЛТ",
      contactTitle: "ХОЛБОО БАРИХ",
      copyright: "© 2026 ИХ БУЯНТ РЕЗИДЕНС-2. Бүх эрх хуулиар хамгаалагдсан.",
    },
  },
  en: {
    nav: {
      home: "HOME",
      about: "ABOUT",
      apartments: "APARTMENTS",
      facilities: "FACILITIES",
      construction: "PROGRESS",
      location: "LOCATION",
      contact: "CONTACT",
    },
    hero: {
      eyebrow: "A NEW STANDARD OF LIVING",
      headlineLine1: "YOUR FUTURE",
      headlineLine2: "NEW ADDRESS",
      supporting:
        "Ikh Buyant Residence-2 — a thoughtfully planned residential complex at Nisekh Denj, Ulaanbaatar.",
      primaryCta: "EXPLORE APARTMENTS",
      secondaryCta: "DISCOVER PROJECT",
      scrollLabel: "SCROLL",
      stats: {
        blocks: "BLOCKS",
        floors: "FLOORS",
        apartments: "APARTMENTS",
        landArea: "m² LAND AREA",
      },
    },
    about: {
      eyebrow: "PROJECT OVERVIEW",
      title: "IKH BUYANT RESIDENCE-2",
      description:
        "A 7-block, 16-floor fully cast-in-place reinforced concrete residential complex located on the east side of Nisekh Denj, 25th Khoroo, Khan-Uul District, Ulaanbaatar.",
      developerLabel: "Developer",
      locationLabel: "Location",
      constructionLabel: "Construction",
      handoverLabel: "First 2 Blocks Handover",
      landAreaLabel: "Total Land Area",
      blocksLabel: "Residential Blocks",
      floorsLabel: "Building Height",
      apartmentsLabel: "Total Apartments",
      perFloorLabel: "Per Floor",
      perFloorValue: "7 apartments",
      floorsUnit: "floors",
      apartmentsUnit: "apartments",
      blocksUnit: "blocks",
      architectureTitle: "ARCHITECTURE & MASTERPLAN",
      architectureBody:
        "Combining modern residential layouts, fully cast-in-place reinforced concrete engineering, a two-level heated parking garage, commercial spaces, and landscaped green areas.",
      specsTitle: "KEY PROJECT SPECIFICATIONS",
      viewApartmentsCta: "VIEW APARTMENTS",
      viewConstructionCta: "CONSTRUCTION PROGRESS",
    },
    apartments: {
      eyebrow: "RESIDENTIAL FLOOR PLANS",
      title: "APARTMENT SELECTION",
      subtitle:
        "Explore A–G apartment options offering thoughtfully proportioned 2-room and 3-room residences.",
      filterAll: "All",
      filter2Room: "2 Rooms",
      filter3Room: "3 Rooms",
      typePrefix: "TYPE",
      roomsUnit: "rooms",
      areaLabel: "Total Area",
      roomCountLabel: "Rooms",
      directionLabel: "Window Orientation",
      viewDetails: "VIEW DETAILS",
      backToCatalog: "Back to all apartments",
      roomBreakdownTitle: "ROOM AREA BREAKDOWN",
      specsTitle: "RESIDENCE SPECIFICATIONS",
      zoomIn: "Zoom in",
      zoomOut: "Zoom out",
      resetZoom: "Reset",
      fullscreen: "Fullscreen",
      closeFullscreen: "Close",
      otherTypesTitle: "OTHER APARTMENT TYPES",
    },
    facilities: {
      eyebrow: "INFRASTRUCTURE & AMENITIES",
      title: "INFRASTRUCTURE & FACILITIES",
      subtitle:
        "Comprehensive residential amenities designed for everyday comfort, including a two-level heated parking garage and landscaped grounds.",
      parkingSectionTitle: "PARKING INFRASTRUCTURE",
      parkingTotal: "Total Parking Spaces",
      parkingOutdoor: "Outdoor Parking",
      parkingHeated: "Heated Garage (approx.)",
      parkingArea: "Heated Garage Area",
      parkingLevels: "Garage Levels",
      parkingLevelsValue: "2 Levels",
      parkingSpacesUnit: "spaces",
      cards: [
        {
          id: "commercial",
          title: "COMMERCIAL & SERVICES",
          description:
            "Dedicated commercial and service spaces integrated within the residential complex for daily convenience.",
        },
        {
          id: "heated-parking",
          title: "HEATED PARKING GARAGE",
          description:
            "Two-level heated underground/indoor parking garage spanning 7,087 m² with approximately 250 parking spaces.",
        },
        {
          id: "green-area",
          title: "GREEN LANDSCAPING",
          description:
            "Landscaped green areas integrated across the 17,364 m² development site for resident relaxation.",
        },
        {
          id: "playground",
          title: "CHILDREN'S PLAYGROUND",
          description:
            "Dedicated children's playground designed as a safe, family-friendly outdoor environment.",
        },
        {
          id: "outdoor-parking",
          title: "OUTDOOR PARKING",
          description:
            "280 outdoor parking spaces serving residents and visitors across the complex.",
        },
      ],
    },
    construction: {
      eyebrow: "DEVELOPMENT STATUS",
      title: "CONSTRUCTION PROGRESS",
      subtitle:
        "Official construction status for the 7-block, 16-floor reinforced concrete residential complex.",
      updatedBadge: "Status Date",
      handoverBannerTitle: "SCHEDULED HANDOVER",
      handoverBannerValue: "Blocks 6 & 7 — Q1 2028",
      blocksHeading: "BLOCK-BY-BLOCK STATUS",
      blockLabel: "BLOCK",
      floorsLabel: "16 floors",
      galleryTitle: "PROJECT VISUALS & STRUCTURE",
      timelineTitle: "DEVELOPMENT TIMELINE",
      timeline: [
        {
          phase: "Late 2026",
          title: "Blocks 6 & 7 Assembly and Concrete Pouring",
          detail:
            "Block 6 is at fourth-floor concrete pouring and Block 7 is at second-floor concrete pouring.",
        },
        {
          phase: "2027",
          title: "Structural & Interior Engineering Works",
          detail:
            "Continued reinforced concrete structural works and building systems installation according to schedule.",
        },
        {
          phase: "Q1 2028",
          title: "Handover of First 2 Blocks",
          detail:
            "First 2 residential blocks scheduled for completion and resident handover.",
        },
      ],
    },
    location: {
      eyebrow: "NEIGHBORHOOD & ACCESS",
      title: "LOCATION",
      subtitle:
        "25th Khoroo, Khan-Uul District, east of Nisekh Denj and northeast of the Buyant-Ukhaa 1 residential neighborhood.",
      surroundingsTitle: "SURROUNDING INFRASTRUCTURE",
      surroundings: [
        {
          title: "Schools & Kindergartens",
          description:
            "Located near Public Schools No. 7 and No. 163, as well as Kindergartens No. 223, 250, and 290 in Khan-Uul District's 25th Khoroo, ensuring safe and short commutes for children.",
        },
        {
          title: "Public Transportation",
          description:
            "Easy access to major bus stops along Nisekh Roundabout and Naadamchid Road, offering seamless connections to the city center, Yarmag, and Chinggis Khaan International Airport.",
        },
        {
          title: "Shopping & Services",
          description:
            "Close to Buyant-Ukhaa Sports Complex, Steppe Arena, supermarkets, banks, pharmacies, and the local family health center, alongside on-site commercial spaces.",
        },
      ],
    },
    contact: {
      eyebrow: "PROJECT INFORMATION",
      title: "CONTACT US",
      subtitle: "Find project information by phone and on our Facebook pages.",
      phoneLabel: "Phone",
      facebookOfficialLabel: "Official Facebook Page",
      facebookSalesLabel: "Sales Facebook Page",
    },
    footer: {
      description:
        "A 7-block, 16-floor fully cast-in-place reinforced concrete residential complex at Nisekh Denj, 25th Khoroo, Khan-Uul District, Ulaanbaatar.",
      navigationTitle: "NAVIGATION",
      apartmentsTitle: "APARTMENTS",
      contactTitle: "CONTACT",
      copyright: "© 2026 IKH BUYANT RESIDENCE-2. All rights reserved.",
    },
  },
} as const;

export function getTranslations(lang: Language) {
  return TRANSLATIONS[lang];
}
