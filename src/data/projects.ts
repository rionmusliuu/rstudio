export type Category = "Interior" | "Exterior" | "Concept" | "Architecture";

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: Category;
  year: string;
  location: string;
  description: string;
  longDescription: string[];
  services: string[];
  imageUrl: string;
  gallery: string[];
  featured: boolean;
  span?: string;
}

const IMG = {
  interior: "/interior.jpg",
  koridor: "/koridor.jpg",
  shkallt: "/shkallt.jpg",
  plan: "/plan.jpg",
  fotot1: "/fotot1.jpg",
  fotot2: "/fotot2.jpg",
  fotot3: "/fotot3.jpg",
  fotot4: "/fotot4.jpg",
};

export const PROJECTS: Project[] = [
  {
    id: "aria-residence",
    title: "Aria Residence",
    subtitle: "Vilë private me hapësirë të lirë brendshme-jashtme",
    category: "Interior",
    year: "2024",
    location: "Gjilan, Kosovë",
    description: "Rezidencë private ku materialet e ngrohta dhe drita natyrale e definojnë çdo moment.",
    longDescription: [
      "Aria Residence është një studim i qetësisë. Projekti kërkoi një shtëpi që merr frymë — ku kufiri midis ngrohtësisë brendshme dhe peizazhit të jashtëm tretet në çdo prag.",
      "Dyshemetë e gurëve të ngrohtë zgjaten drejt terasave. Muret e veshur me lis filtrojnë dritën e pasdites në ngjyra të ngrohta. Çdo material u zgjodh për aftësinë e tij për të plakur me hijeshi.",
      "Rezultati është një rezidencë që ndihet njëkohësisht e gjerë dhe intime — një strehë që bëhet më e bukur me kalimin e çdo sezoni.",
    ],
    services: ["Dizajn Interieri", "Zhvillim Koncepti", "Vizualizim 3D"],
    imageUrl: IMG.interior,
    gallery: [IMG.interior, IMG.koridor, IMG.shkallt],
    featured: true,
    span: "lg:col-span-7 lg:row-span-2",
  },
  {
    id: "arch-corridor",
    title: "Arch Corridor",
    subtitle: "Kalim komercial me prani monumentale",
    category: "Architecture",
    year: "2024",
    location: "Prishtinë, Kosovë",
    description: "Koridor monumental që transformon lëvizjen e përditshme në përvojë arkitekturore.",
    longDescription: [
      "Projekti Arch Corridor eksploron se si përsëritja dhe ritmi mund ta transformojnë një kalim utilitarist në një hapësirë me prani arkitektonike të vërtetë.",
      "Hapjet e harruara kaskadohen në largësi, secila duke e kuadruar tjetrën. Ndërveprimi i hijes dhe dritës krijon një përvojë hapësinore në ndryshim të vazhdueshëm gjatë ditës.",
      "Materialet janë vullnetarisht minimale — beton i papërpunuar i butëzuar nga aksente terrakote — duke i lejuar formës të mbajë peshën e plotë të shprehjes.",
    ],
    services: ["Dizajn Arkitekturor", "Vizualizim 3D"],
    imageUrl: IMG.koridor,
    gallery: [IMG.koridor, IMG.plan, IMG.interior],
    featured: true,
    span: "lg:col-span-5",
  },
  {
    id: "soft-spiral",
    title: "Soft Spiral",
    subtitle: "Shkallë skulpturore si zemra e shtëpisë",
    category: "Interior",
    year: "2023",
    location: "Gjilan, Kosovë",
    description: "Shkallë e rrjedhshme e dizajnuar si elementi qendror i një shtëpie familjare bashkëkohore.",
    longDescription: [
      "Shkalla Soft Spiral është zemra emocionale e kësaj rezidence. Në vend të trajtimit të qarkullimit si domosdoshmëri, dizajni e feston ngjitjen si ritual.",
      "Kurorat e vazhdueshme të lisit ndjekin kurbën pa ndërprerje. Muret e suvatuara thithin dhe shpërndajnë dritën, duke siguruar që spiraleja të mbetet elegante në çdo kusht ndriçimi.",
      "Çdo shkallë është pak e zhytur, duke krijuar një efekt fluturues që e bën strukturën të duket më e lehtë se prania e saj fizike.",
    ],
    services: ["Dizajn Interieri", "Zhvillim Koncepti"],
    imageUrl: IMG.shkallt,
    gallery: [IMG.shkallt, IMG.interior, IMG.koridor],
    featured: true,
    span: "lg:col-span-5",
  },
  {
    id: "villa-layout",
    title: "Villa Layout",
    subtitle: "Planifikim hapësinor për një vilë bashkëkohore",
    category: "Architecture",
    year: "2024",
    location: "Kosovë",
    description: "Plan kryesor për vilë që i përgjigjet topografisë dhe klimës lokale.",
    longDescription: [
      "Projekti Villa Layout fillon me peizazhin. Gjurma e ndërtesës është gdhendur nga terreni me ndërhyrje minimale — arkitektura bëhet zgjatim i terrenit dhe jo imponim mbi të.",
      "Hapjet e mëdha me qelq encadrojnë pamje specifike, duke e kthyer peizazhin në vepër arti. Plani ndan zonat private dhe sociale me një oborr qendror që sjell ventilim natyral gjatë gjithë ndërtesës.",
      "Vendimet strukturore janë të ekspozuara dhe të festuara — mure betoni, tavane druri dhe mure me dhe të ngjeshur krijojnë ndershmëri materiale që e ankoron ndërtesën në terrenin e saj.",
    ],
    services: ["Dizajn Arkitekturor", "Zhvillim Koncepti", "Vizualizim 3D"],
    imageUrl: IMG.plan,
    gallery: [IMG.plan, IMG.koridor, IMG.shkallt],
    featured: true,
    span: "lg:col-span-7",
  },
  {
    id: "lumina-penthouse",
    title: "Lumina Penthouse",
    subtitle: "Jetesë në nivel qielli e ripërcaktuar",
    category: "Interior",
    year: "2024",
    location: "Prishtinë, Kosovë",
    description: "Interier penthouse ku qyteti bëhet sfondi për jetesë të kuruar.",
    longDescription: [
      "Lumina Penthouse ripërkufizon çfarë do të thotë të jetosh në krye. Xhamëria nga dyshemeja deri në tavan mbështjell të gjithë zonën e jetesës, duke e tretur kufirin midis brendësisë dhe horizontit të qytetit.",
      "Paleta e brendshme është me vetëdije e heshtur — suva e fildishtë, lis i zbardosur dhe tunxh i plakur — kështu që drita në ndryshim të vazhdueshëm e qytetit bëhet dekorimi kryesor.",
      "Mobiljet e personalizuara u projektuan posaçërisht për këtë projekt, secila e proporcionuar me lartësitë bujare nga dyshemeja deri në tavan.",
    ],
    services: ["Dizajn Interieri", "Vizualizim 3D", "Konsulencë"],
    imageUrl: IMG.fotot1,
    gallery: [IMG.fotot1, IMG.interior, IMG.shkallt],
    featured: false,
    span: "lg:col-span-6",
  },
  {
    id: "stone-house-concept",
    title: "Stone House Concept",
    subtitle: "Reinterpretim bashkëkohor i arkitekturës vendase",
    category: "Concept",
    year: "2023",
    location: "Prizren, Kosovë",
    description: "Projekt konceptual që eksploron tensionin midis traditave lokale të ndërtimit dhe jetesës bashkëkohore.",
    longDescription: [
      "Stone House Concept lindi nga një studim i thellë i arkitekturës vendase të Kosovës — shtëpitë e gurit të gdhendur të Prizrenit dhe rajonit përreth.",
      "Projekti pyet: si mund të riinterpretohen këto teknika të lashta ndërtimi për një program bashkëkohor pa humbur karakterin e tyre thelbësor?",
      "Përgjigja vjen përmes ndershmërisë materiale. Guri lokal i gëlqeres përdoret në gjendjen e tij më të papërpunuar për guaskën e jashtme, i kontrastuar me suva të bardhë të lëmuar dhe interiore druri të ngrohtë.",
    ],
    services: ["Zhvillim Koncepti", "Dizajn Arkitekturor"],
    imageUrl: IMG.fotot2,
    gallery: [IMG.fotot2, IMG.fotot4, IMG.plan],
    featured: false,
    span: "lg:col-span-6",
  },
  {
    id: "the-white-pavilion",
    title: "The White Pavilion",
    subtitle: "Hapësirë meditimi për një kopsht privat",
    category: "Architecture",
    year: "2023",
    location: "Ferizaj, Kosovë",
    description: "Pavion i lirshëm i projektuar për kontemplacim dhe strehë në një kopsht privat.",
    longDescription: [
      "The White Pavilion është me vetëdije e thjeshtë në programin e tij: një vend për t'u ndalur. Katër kolona betoni të suvatuara mbajnë një plan të hollë çatie që duket se fluturon mbi kopsht.",
      "Mbyllja nuk përkufizohet nga mure por nga loja e hijes — një ekran me shirita vertikalë çeliku hedh modele në ndryshim të vazhdueshëm nëpër dyshemenë e gurit të gëlqeres.",
      "Natën, ndriçimi i fshehur i kundërt e kthyen efektin e ditës — pavioni bëhet një fener në peizazhin e kopshtit.",
    ],
    services: ["Dizajn Arkitekturor", "Vizualizim 3D"],
    imageUrl: IMG.fotot3,
    gallery: [IMG.fotot3, IMG.fotot1, IMG.koridor],
    featured: false,
    span: "lg:col-span-4",
  },
  {
    id: "amber-apartment",
    title: "Amber Apartment",
    subtitle: "Jetesë urbane me ngrohtësi në thelb",
    category: "Interior",
    year: "2025",
    location: "Gjilan, Kosovë",
    description: "Apartament kompakt qyteti i transformuar përmes ngrohtësisë materiale dhe zgjuarsisë hapësinore.",
    longDescription: [
      "Amber Apartment demonstron se madhësia nuk e përcakton cilësinë e jetës. Ky apartament qyteti 65m² u ridizajnua të ndihet dyfish gjurma e tij nëpërmjet planifikimit të kujdesshëm hapësinor.",
      "Mobiljet e integruara fshehin ruajtjen gjatë gjithë kohës, duke i mbajtur sipërfaqet të pa rrëmujuara. Paleta — druri me tona qelibari, suva e bardhë e ngrohtë, çelik i zezë — krijon një ndjenjë strehimi nga qyteti jashtë.",
      "Një ishull i personalizuar kuzhine dyfishohet si tryezë ngrënieje dhe vend pune, duke e bërë dhomën qendrore të adaptueshme pafundësisht me ritmet e jetës së përditshme.",
    ],
    services: ["Dizajn Interieri", "Zhvillim Koncepti"],
    imageUrl: IMG.fotot4,
    gallery: [IMG.fotot4, IMG.fotot2, IMG.interior],
    featured: false,
    span: "lg:col-span-4",
  },
];

export const FEATURED_PROJECTS = PROJECTS.filter((p) => p.featured);

export function getProjectById(id: string): Project | undefined {
  return PROJECTS.find((p) => p.id === id);
}
