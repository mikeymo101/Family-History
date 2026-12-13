import type { Badge } from "@/lib/data";

/**
 * The Amedeo line told as a story, oldest generation first. Every fact here comes from
 * the vault research (research-log.md, tree.tsv); a beat's badge says how sure we are.
 * Written by hand rather than generated so the prose can read like a book.
 */

export type Figure = { src: string; caption: string };

export type Beat = {
  text: string;
  badge?: Badge;
  figure?: Figure;
};

export type Chapter = {
  id: string;
  title: string;
  place: string;
  years: string;
  people: number[];
  beats: Beat[];
  sources: string[];
};

export type Stop = { place: string; year: string; what: string };

export type Story = {
  line: string;
  title: string;
  subtitle: string;
  intro: string;
  journey: Stop[];
  chapters: Chapter[];
  openQuestions: string[];
};

export const amedeoStory: Story = {
  line: "amedeo",
  title: "The Amedeos",
  subtitle: "From the farms of Misilmeri to Des Plaines, Illinois",
  intro:
    "Six generations of one family, told from the records they left behind. It starts with farm workers in the hills southeast of Palermo and ends with Grandpa Sam. Each part of the story sits next to the record that proves it, and a badge says how sure we are.",
  journey: [
    { place: "Misilmeri, Sicily", year: "1770s-1860s", what: "Isidoro, Gaspare and Francesco farm here" },
    { place: "Mezzojuso, Sicily", year: "by 1882", what: "Francesco and Clementina move inland" },
    { place: "Ciminna, Sicily", year: "1884", what: "Salvatore marries Francesca Ecino; Frank is born 1889" },
    { place: "New York", year: "1912", what: "Frank arrives alone, bound for Chicago" },
    { place: "Des Plaines, Illinois", year: "1920 onward", what: "Matutina joins him; Sam is born 1923" },
  ],
  chapters: [
    {
      id: "misilmeri",
      title: "Farmers of Misilmeri",
      place: "Misilmeri, Sicily",
      years: "about 1770 to 1841",
      people: [128, 129, 64, 65],
      beats: [
        {
          text: "The oldest Amedeos we can name are **Isidoro Amodeo and Maria Francesca Amato** of Misilmeri, a farming town in the hills about 15 km southeast of Palermo. The family spelled the name Amodeo for most of the 1800s. It became Amedeo later.",
          badge: "proven",
        },
        {
          text: "Their son **Gaspare** was born around 1776. He worked the land as a *villico*, a farm worker, and married **Giustina Marchese**. They had at least two sons: Isidoro, born about 1800, and **Francesco**, baptised on **15 June 1814** at the Chiesa Madre of San Giovanni Battista, the town's main church.",
          badge: "proven",
        },
        {
          text: "Gaspare died at home in **December 1841**, when he was about 65. His death act names his parents, Isidoro and Maria Francesca, which is how we know them at all. Giustina was still alive and living in Misilmeri three years later.",
          badge: "proven",
        },
      ],
      sources: [
        "Misilmeri deaths 1841, act ~202 (Antenati an_ua527269, img 104)",
        "Francesco's 1814 baptism extract, in his 1845 marriage file (Antenati an_ua527324, img 501)",
        "Isidoro Amodeo's 1844 marriage, act 61, naming the same parents",
      ],
    },
    {
      id: "clementina",
      title: "Clementina, found at the wheel",
      place: "Misilmeri, Sicily",
      years: "1824 to 1845",
      people: [33, 32],
      beats: [
        {
          text: "On **6 March 1824** a woman of Misilmeri found a newborn girl at the town's *ruota*, the foundling wheel. This was a turning box set into a wall, where a mother could leave a baby she could not keep without being seen. The town clerk named the baby **Maria Clementina** and recorded her as *projetta*, a foundling.",
          badge: "proven",
        },
        {
          text: "Twenty years later, in **January 1845**, Clementina married **Francesco Amodeo**, Gaspare's son, then about 30 and a farm worker like his father. Where the marriage act asks for the bride's parents, it says only ***Parenti Ignoti***: parents unknown.",
          badge: "proven",
        },
        {
          text: "Clementina's own parents will probably never be found. Every Amedeo in this story descends from a baby someone left at a wall in 1824.",
        },
      ],
      sources: [
        "Copy of Clementina's foundling act, 6 Mar 1824, in the 1845 marriage file (Antenati an_ua527324, img 502)",
        "Misilmeri marriages 1845, act 14 (Antenati an_ua527227, img 29)",
      ],
    },
    {
      id: "mezzojuso",
      title: "A family that moved for work",
      place: "Misilmeri to Mezzojuso, Sicily",
      years: "1845 to 1884",
      people: [32, 33, 16],
      beats: [
        {
          text: "Francesco and Clementina raised their children in Misilmeri. Three are proven from their birth acts: **Giovanni, born 1 January 1848**, **Salvatore, born 2 August 1859**, and **Lucia, born 9 January 1863**.",
          badge: "proven",
        },
        {
          text: "By 1882 the whole family had moved about 20 km inland to **Mezzojuso**, still working the land. That year Giovanni married **Leonarda Corso** of Vicari at Lercara Friddi. His marriage file notes that both his parents were alive and living in Mezzojuso. Francesco was then nearly 70.",
          badge: "proven",
        },
      ],
      sources: [
        "Misilmeri births: Giovanni 1848 act 2, Salvatore 1859 act 114, Lucia 1863 act 13",
        "Lercara Friddi marriages 1882, act 114 (FamilySearch film 005409379)",
      ],
    },
    {
      id: "two-weddings",
      title: "Two families, two weddings",
      place: "Ciminna and Mezzojuso, Sicily",
      years: "1884",
      people: [16, 17, 34, 35],
      beats: [
        {
          text: "In 1884 the Amodeos and the Ecinos joined twice. On **10 February 1884**, in Ciminna, **Salvatore Amodeo**, 24, married **Francesca Ecino**, 21. The same year, in Mezzojuso, Francesca's brother **Giuseppe Ecino** married Salvatore's sister **Lucia**.",
          badge: "proven",
        },
        {
          text: "Francesca was born around **21 July 1862** in **Ventimiglia di Sicilia**, a hill town to the south. She was the daughter of **Ciro Ecino**, a farm worker, and **Marina Calì**. Ciro had died by the time of the wedding, and Marina had moved to Ciminna.",
          badge: "proven",
        },
        {
          text: "Salvatore and Francesca stayed in Sicily for the rest of their lives. Francesca died in Ciminna in **1936**, long after her son had left for America.",
          badge: "proven",
        },
      ],
      sources: [
        "Ciminna marriages 1884, act 2, and its supporting papers (FamilySearch DGS 007101130)",
        "Mezzojuso marriage papers 1884 (Giuseppe Ecino and Lucia Amodeo)",
        "Ventimiglia di Sicilia births 1862, act 98",
      ],
    },
    {
      id: "frank-of-ciminna",
      title: "Frank of Ciminna",
      place: "Ciminna, Sicily",
      years: "1889 to 1912",
      people: [8, 9, 18],
      beats: [
        {
          text: "**Francesco Amedeo**, the man the family would know as **Frank**, was born in Ciminna on **12 April 1889**. The next day his father Salvatore, a 29-year-old *contadino* (farmer), went to the town hall to register him. That is birth act number 74.",
          badge: "proven",
        },
        {
          text: "On **14 January 1910**, in Ciminna, Frank married **Matutina Campagna**. She was born on **11 April 1891** in **Polizzi Generosa**, a town high in the Madonie mountains, and her father was **Michele Campagna**. Her mother's name is still unknown.",
          badge: "proven",
        },
      ],
      sources: [
        "Ciminna births 1889, act 74 (FamilySearch DGS 007101132, image 36)",
        "Matutina's 1943 naturalization petition 298450 (marriage date and place)",
        "Matutina's 1920 arrival list (father's name)",
      ],
    },
    {
      id: "seven-years",
      title: "Seven years apart",
      place: "Ciminna to New York to Chicago",
      years: "1912 to 1920",
      people: [8, 9],
      beats: [
        {
          text: "Frank left Sicily alone, two years into his marriage. A passenger list shows **Francesco Amodeo**, 23, married, of Ciminna, landing in New York on **12 November 1912** aboard the ***Duca di Genova***, bound for Chicago.",
          badge: "likely",
          figure: { src: "/records/04.jpg", caption: "New York passenger list, 1912: Frank's arrival" },
        },
        {
          text: "In June 1917, two months after America entered the First World War, Frank registered for the draft. He wrote that his wife was still **in Italy**. The clerk spelled his hometown \"Chemein, Prlahm\", which is his best attempt at Ciminna, Palermo.",
          badge: "proven",
          figure: { src: "/records/07.jpg", caption: "Frank's WWI draft registration card, 1917" },
        },
        {
          text: "Matutina finally sailed from Naples and landed in New York on **31 December 1920** aboard the **SS America**, more than seven years after Frank left. She was going to join her husband in Des Plaines. The clerk wrote her name so badly (\"Mattutino\", \"Aspasia\") that no name index ever found it.",
          badge: "proven",
        },
      ],
      sources: [
        "New York passenger lists, Duca di Genova, 12 Nov 1912 (Ancestry)",
        "WWI draft registration, Cook County, 1917 (FamilySearch 1:1:K6D9-VRH)",
        "SS America arrival list, 31 Dec 1920, list 51, line 9 (FamilySearch)",
      ],
    },
    {
      id: "des-plaines",
      title: "Des Plaines",
      place: "Des Plaines, Illinois",
      years: "1921 to 1970",
      people: [8, 9],
      beats: [
        {
          text: "Their first child, **Francesca (Frances)**, was born in Chicago on **19 November 1921**. A son followed on **9 January 1923** in Des Plaines. Following Sicilian custom, they named him after Frank's father: **Salvatore**. He would grow up to be **Grandpa Sam**.",
          badge: "proven",
        },
        {
          text: "Frank worked as a laborer and became an American citizen on **7 March 1929**. His naturalization card lists his young children as \"Francesco\" and \"Salvatore\", both age 6. That is probably a clerk's slip for Frances, though it could hint at a twin no other record shows.",
          badge: "proven",
          figure: { src: "/records/03.jpg", caption: "Frank's naturalization papers, Chicago" },
        },
        {
          text: "By 1940 the family was living in Des Plaines, and the census lists Frank, Matutina and Sam together.",
          badge: "proven",
          figure: { src: "/records/01.jpg", caption: "1940 census: the Amedeo household in Des Plaines" },
        },
        {
          text: "Matutina, who went by **Jeannette** in America, became a citizen in **1944**. Her petition describes her: 5 feet 2, brown eyes, dark brown hair and a mole on her left cheek. They lived at **1314 Jefferson Street** and later **1382 Evergreen**.",
          badge: "proven",
          figure: { src: "/records/11.jpg", caption: "Matutina's naturalization petition, 1943" },
        },
        {
          text: "Frank died on **26 November 1967**, aged 78, and Jeannette on **6 May 1970**. Both rest at All Saints Cemetery in Des Plaines.",
          badge: "proven",
        },
      ],
      sources: [
        "Frank's naturalization: petition 66498, certificate 3019013 (7 Mar 1929)",
        "Matutina's naturalization: petition 298450, certificate 5980817",
        "1940 and 1950 US census, Des Plaines",
        "Cook County death record for Frank (FamilySearch 1:1:Q2MX-PDQQ); Social Security records",
      ],
    },
    {
      id: "grandpa-sam",
      title: "Grandpa Sam",
      place: "Des Plaines, Illinois",
      years: "1923 to 2013",
      people: [4],
      beats: [
        {
          text: "In **June 1942**, six months after Pearl Harbor, 19-year-old **Sam Amedeo** registered for the draft at 1314 Jefferson Street. His card gives his height as 5 feet 8 and his weight as 158 pounds, and notes a **scar between his eyes**. He served in the **US Army** during the Second World War.",
          badge: "proven",
          figure: { src: "/records/10.jpg", caption: "Sam's WWII draft card, 1942" },
        },
        {
          text: "In 1950 he was back home with his parents, working as a machine inspector. On **4 August 1951** he married **Margaret Linden**, and the Amedeo line joined the Lindens (that is another story on this site).",
          badge: "proven",
          figure: { src: "/records/02.jpg", caption: "1950 census: Sam at home with Frank and Jeannette" },
        },
        {
          text: "Sam spent **40 years as an inspector at International Harvester**. He was a Cubs and Bears fan and loved his garden. He died on **16 April 2013**, aged 90, and rests at All Saints, like his parents.",
          badge: "proven",
        },
        {
          text: "Sam and Margaret's son is **Bob Amedeo**. Bob's son is **Mike**, and Mike and Kristen's daughters are **Frankie Mae** and **Bobbie**. Bobbie is named after her grandpa Bob, Counting from Isidoro of Misilmeri, the girls are the ninth generation.",
        },
      ],
      sources: [
        "WWII draft card, 1942",
        "1950 US census, Des Plaines",
        "Sam's obituary (DeFiore) and Find a Grave memorial 186946544",
      ],
    },
  ],
  openQuestions: [
    "Where was Matutina born? Her birth act is not in Polizzi Generosa for 1889-1892, and her mother's name is unknown.",
    "Was the 1912 Duca di Genova passenger really Frank? He named his wife as \"Concetta Campagna\", not Matutina.",
    "Did Sam have a twin? Only the 1929 naturalization card hints at one.",
    "Who were Gaspare's grandparents? Misilmeri's parish books before 1820 are not online yet.",
    "Who were Clementina's parents? As a foundling, probably unknowable.",
  ],
};
