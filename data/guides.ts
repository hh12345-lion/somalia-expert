// OA citation corrected 2026-12-21: previously "OA and Others"; the reported case is OA (Somalia) CG [2022] UKUT 00033 (IAC).
import type { FAQ } from "@/lib/schema";

export type Guide = {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  sections: { heading: string; paragraphs: string[] }[];
  faqs?: FAQ[];
};

export const guides: Guide[] = [
  {
    slug: "moj-framework-guide",
    metaTitle: "MOJ Framework for Somalia Returns",
    metaDescription:
      "Solicitor's guide to the MOJ framework for Somalia returns: MOJ [2014], OA [2022], diaspora test, clan analysis, and 2025-2026 security updates.",
    h1: "MOJ Framework for Somalia Returns: Complete Solicitor's Guide",
    sections: [
      {
        heading: "What MOJ Established",
        paragraphs: [
          "MOJ and Others (Return to Mogadishu) Somalia CG [2014] UKUT 004442 (IAC) remains the leading country guidance case for Somalia asylum appeals in the UK. The Upper Tribunal held that generally there is no Article 3 risk for ordinary civilians returning to Mogadishu with no particular profile, but that clan support or diaspora remittances are essential for viable return.",
          "The MOJ framework requires tribunals to assess: the appellant's clan background and connections in Mogadishu; economic means including diaspora financial support; personal profile (government officials, journalists, Al-Shabaab opponents); and current security conditions. Without clan support or remittances, return may breach Article 3 through destitution.",
        ],
      },
      {
        heading: "OA (Somalia) [2022] Updates",
        paragraphs: [
          "OA (Somalia) CG [2022] UKUT 00033 (IAC) updated country guidance on return to Somalia, refining the application of MOJ to specific profiles and addressing changed conditions since 2014. Solicitors should cite both MOJ and OA in current appeals, with expert evidence addressing how 2025-2026 developments further affect the framework.",
        ],
      },
      {
        heading: "2025-2026 Security Updates",
        paragraphs: [
          "Al-Shabaab's renewed offensive through late 2025 into early 2026 has retaken territory previously considered liberated, making internal relocation to government-controlled areas in the south less viable. ATMIS withdrawal creates additional uncertainty about security capacity. The July 2025 CPINs confirm the state is willing but unable to protect from Al-Shabaab.",
          "EUAA Country Guidance Somalia, updated October 2025, revised the actors of protection chapter. Expert witnesses must incorporate these developments into MOJ framework analysis for current appeals.",
        ],
      },
    ],
    faqs: [
      {
        question: "When does MOJ apply to a Somali claim?",
        answer:
          "MOJ applies to claims involving return to Mogadishu where the issue is individual risk rather than generalised indiscriminate violence. It does not apply to Article 15(c) claims from south/central Somalia outside Mogadishu, or to Somaliland-specific analysis.",
      },
    ],
  },
  {
    slug: "clan-structure-somalia-guide",
    // Previous metaTitle: "Somali Clan Structure Guide"
    metaTitle: "Somali Clans and Tribes Explained",
    // Previous metaDescription: "Solicitor's guide to Somali clan structure for expert evidence. Major clans, minority groups, clan protection mechanisms, and expert assessment methodology."
    metaDescription:
      "Somali clans and tribes explained: the five clan families, sub-clans, Somaliland clans, minority groups, the 4.5 formula and why clan matters in asylum claims.",
    // Previous h1: "Somali Clan Structure: Expert Evidence Guide for Solicitors"
    h1: "Somali Clans and Tribes Explained: A Guide to Clan Structure",
    sections: [
      // Added 2026-12-21. Sources: Wikipedia, Somali clans; ASA (Bajuni) Somalia CG [2022] UKUT 00222 (IAC); MOJ [2014] UKUT 442 (IAC).
      {
        heading: "How the Somali Clan System Works",
        paragraphs: [
          "Somali society is organised by descent through the father's line. A person's clan, often called by the Arabic-derived word qabiil, is traced through their father, and many Somalis can recite their lineage, the abtirsi or \"counting of fathers\", from their father back to the founding ancestor of their clan family.",
          "The system has several levels: the clan family, the clan, the sub-clan, the lineage and, at the smallest level, the diya-paying group. A diya-paying group is a set of closely related lineages, usually a few hundred to a few thousand people, whose members pay or receive blood compensation (mag) together. In practice, protection and obligations mostly operate at the level of the sub-clan and the diya-paying group rather than the clan family as a whole.",
          "In English, \"tribe\" and \"clan\" are often used interchangeably for these groups, and people searching for Somali tribes are usually looking for the clan families described below. In asylum work the more precise terms matter, because the question is usually which sub-clan and lineage the appellant belongs to and where that group lives.",
        ],
      },
      {
        heading: "Major Clan Families",
        paragraphs: [
          // Previous: "Somali society is organised into four major clan families: Hawiye (dominant in Mogadishu and central regions), Darod (including sub-clans in Puntland and Somaliland), Dir (including Isaaq in Somaliland), and Rahanweyn/Digil-Mirifle (south-west Somalia). ..."
          "Most sources describe five main clan families: Hawiye, Darod, Dir, Isaaq and Rahanweyn (Digil and Mirifle). Some refer to four, and the grouping varies between sources. The Hawiye are dominant in Mogadishu and central Somalia, the Darod in Puntland and parts of the south and of Somaliland, the Isaaq in Somaliland, and the Rahanweyn in the south-west. The Hawiye, Darod, Dir and Isaaq are traditionally pastoralist, while the Rahanweyn are traditionally agro-pastoralist and many speak Maay rather than standard Somali. Each clan family contains numerous sub-clans with distinct territorial affiliations.",
          "Examples of major sub-clans: Hawiye: Abgaal, Habar Gidir, Murusade, Hawadle and Ajuran. Darod: Marehan, Ogaden, and the Harti group (Majerteen, Dhulbahante and Warsangeli). Dir: Gadabursi, Issa and Biyomaal. Isaaq: Habar Awal, Garhajis (Habar Yunis and Eidagale) and Habar Je'lo. Rahanweyn: the Digil (including Geledi and Tunni) and the Mirifle.",
          "There is no reliable census of Somalia by clan. Figures for the size of each clan family are disputed and often political, so no clan can safely be called the largest. Hawiye, Darod and Isaaq are each commonly described as among the largest.",
          "Clan membership determines access to protection, housing, employment, and dispute resolution. Major clan members can call on clan militias and political connections for protection. Minority groups outside the four major families lack these protection mechanisms.",
        ],
      },
      {
        heading: "Minority Groups",
        paragraphs: [
          "Minority groups include Benadiri (Reer Hamar), Gosha, Bantu, Gaboye/Madhiban (occupational castes), Bajuni, and Galgala. These groups face severe discrimination and lack clan militia protection. Expert witnesses assess whether the appellant belongs to a minority group and the specific vulnerability this creates in their region of origin.",
          // Added 2026-12-21
          "Minorities fall into two broad kinds. Occupational groups such as the Madhiban (also called Midgan or Gaboye), Tumal and Yibir were historically defined by hereditary trades, such as hunting, smithing and leatherwork, and by marrying within the group. They share Somali ancestry but have long been stigmatised by the majority clans. Other minorities, such as the Bantu (Jareer), Benadiri, Bajuni and Bravanese, have distinct ethnic or historical origins, and some speak languages other than standard Somali, such as Bajuni, a dialect of Swahili.",
        ],
      },
      {
        heading: "Somaliland Clans",
        paragraphs: [
          "In Somaliland the Isaaq are the majority clan family. The Gadabursi and Issa, both Dir, live mainly in the west, and the Dhulbahante and Warsangeli, both Darod (Harti), in the east, in the Sool and Sanaag regions that are also claimed by Puntland. In those disputed areas, a person's clan can affect which authority they are seen as aligned with.",
        ],
      },
      {
        heading: "The 4.5 Formula",
        paragraphs: [
          "Political power in Somalia's federal institutions has been shared using the \"4.5 formula\". Seats in the federal parliament are divided equally between four major clan families (Darod, Dir, Hawiye and Rahanweyn), with a half share for the minority groups together. The formula is widely criticised for entrenching the weaker position of minorities, and it is one reason why members of minority groups may have limited political protection.",
        ],
      },
      {
        heading: "Why Clan Matters in an Asylum Claim",
        paragraphs: [
          "In MOJ and Others (Return to Mogadishu) Somalia CG [2014] UKUT 442 (IAC) the Upper Tribunal found that being from a minority clan does not, by itself, create a risk in Mogadishu, but that clan and family support remain relevant to whether a returnee can find accommodation and a livelihood. Outside Mogadishu, clan affects the risk from armed groups and local authorities, and whether internal relocation is reasonable.",
          "Where identity is disputed, ASA (Bajuni: correct approach; Sprakab reports) Somalia CG [2022] UKUT 00222 (IAC) requires a holistic assessment. Knowledge of life in Somalia, of Somali and of the Bajuni language are all weighed, and no single factor is decisive. Linguistic evidence should look at vocabulary, grammar and pronunciation, and compare the appellant's speech with Bajuni speakers of a similar age where possible.",
        ],
      },
      {
        heading: "Expert Assessment Methodology",
        paragraphs: [
          "Somalia experts assess clan membership through claimed clan and sub-clan affiliation, geographic origin, dialect and language (Somali, Maay, af-Tunni), cultural and genealogical knowledge, and consistency with known displacement patterns. Reports address plausibility of claimed identity and protection availability on return.",
        ],
      },
    ],
    // Added 2026-12-21
    faqs: [
      {
        question: "How many clans are there in Somalia?",
        answer:
          "There is no fixed number. Most sources describe five main clan families (Hawiye, Darod, Dir, Isaaq and Rahanweyn), each divided into many clans, sub-clans and lineages, alongside several minority groups that sit outside this structure.",
      },
      {
        question: "What is the biggest clan in Somalia?",
        answer:
          "There is no reliable census by clan, and claims about which clan is largest are disputed. Hawiye, Darod and Isaaq are each commonly described as among the largest.",
      },
      {
        question: "Are Somali tribes and clans the same thing?",
        answer:
          "In everyday English, yes: \"tribe\" is often used for what Somalis call a clan (qabiil). Strictly, the main groups are clan families, which divide into clans, sub-clans and lineages.",
      },
      {
        question: "What does qabiil (qabil) mean?",
        answer:
          "Qabiil is the word commonly used in Somali for clan, taken from Arabic. Asking someone's qabiil means asking which clan they belong to.",
      },
      {
        question: "Which are the minority clans in Somalia?",
        answer:
          "Groups commonly described as minorities include the Benadiri (Reer Hamar), Bantu (Jareer), Bajuni, Bravanese, Ashraf, and occupational groups such as the Madhiban (Gaboye or Midgan), Tumal and Yibir.",
      },
      {
        question: "What are the main clans in Somaliland?",
        answer:
          "The Isaaq are the majority. The Gadabursi and Issa (Dir) live mainly in the west, and the Dhulbahante and Warsangeli (Darod) in the east.",
      },
    ],
  },
  {
    slug: "al-shabaab-asylum-guide",
    metaTitle: "Al-Shabaab Asylum Claims Guide 2025",
    metaDescription:
      "Solicitor's guide to Al-Shabaab asylum claims. Renewed offensive impact, territory retaken, risk profiles, July 2025 CPIN analysis, and expert report structure.",
    h1: "Al-Shabaab Asylum Claims: Expert Evidence Guide 2025-2026",
    sections: [
      {
        heading: "Renewed Offensive Impact",
        paragraphs: [
          "Al-Shabaab's renewed offensive through late 2025 into early 2026 has reversed earlier government gains in south and central Somalia. Territory previously considered liberated has been retaken, expanding Al-Shabaab's capacity to identify, tax, recruit, and target individuals in previously government-controlled areas.",
          "This significantly affects both individual targeting claims and Article 15(c) indiscriminate violence analysis. Expert reports must cite current territorial control data from ACLED and UN sources.",
        ],
      },
      {
        heading: "Risk Profiles",
        paragraphs: [
          "Profiles at risk from Al-Shabaab include government officials and security personnel, community leaders and clan elders, peace activists, electoral delegates, cooperative businesspeople, and those refusing Al-Shabaab taxation or forced recruitment. The July 2025 CPIN confirms state protection is unavailable.",
        ],
      },
      {
        heading: "Expert Report Structure",
        paragraphs: [
          "Al-Shabaab risk assessment reports should address: the appellant's profile and visibility to Al-Shabaab; territorial control in the area of origin; Al-Shabaab recruitment and taxation practices; state protection availability; and internal relocation viability. Reports cite July 2025 CPIN, EUAA October 2025 guidance, and field research.",
        ],
      },
    ],
  },
  {
    slug: "somaliland-puntland-guide",
    metaTitle: "Somaliland & Puntland Asylum Guide",
    metaDescription:
      "Expert evidence guide for Somaliland and Puntland asylum claims: separate legal frameworks, clan requirements, security differences, and relocation.",
    h1: "Somaliland and Puntland Asylum Claims: Expert Evidence Guide",
    sections: [
      {
        heading: "Separate Legal Frameworks",
        paragraphs: [
          "Somaliland and Puntland are assessed differently from south and central Somalia. Somaliland has a more stable government and lower Al-Shabaab presence. Puntland is semi-autonomous with its own security forces. Neither region is governed by the MOJ Mogadishu return framework or Article 15(c) south/central analysis.",
        ],
      },
      {
        heading: "Clan Requirements",
        paragraphs: [
          "Settlement in Somaliland requires Isaaq or Somaliland clan connections. Puntland requires Darood/Harti clan connections. Those without appropriate clan backgrounds face significant barriers to housing, employment, and protection in either region.",
        ],
      },
      {
        heading: "Internal Relocation to the North",
        paragraphs: [
          "Internal relocation from south/central Somalia to Somaliland or Puntland is generally not viable due to strict immigration controls, essential clan connections, and economic subsistence requirements. Expert witnesses assess whether relocation is realistic for the specific appellant profile.",
        ],
      },
    ],
  },
  {
    slug: "fgm-somalia-guide",
    metaTitle: "FGM Asylum Claims from Somalia Guide",
    metaDescription:
      "Solicitor's guide to FGM asylum claims from Somalia. AMM [2011] country guidance, prevalence rates, daughter-at-risk claims, and state protection failures.",
    h1: "FGM Asylum Claims from Somalia: Expert Evidence Guide",
    sections: [
      {
        heading: "AMM [2011] Country Guidance",
        paragraphs: [
          "AMM and Others (conflict; humanitarian crisis; returnees; FGM) Somalia CG [2011] UKUT 445 (IAC) established that FGM in Somalia constitutes persecution constituting a serious violation of fundamental rights. This remains the leading country guidance for FGM claims from Somalia.",
        ],
      },
      {
        heading: "Prevalence and Enforcement",
        paragraphs: [
          "Somalia has one of the highest FGM prevalence rates globally, exceeding 98% in some communities. Despite formal legal prohibitions in some regions, enforcement is virtually non-existent and social pressure remains overwhelming. Expert witnesses assess regional and clan-specific variations in prevalence and enforcement.",
        ],
      },
      {
        heading: "Daughter-at-Risk Claims",
        paragraphs: [
          "Where the appellant has daughters who would face FGM on return, expert evidence addresses family and community pressure, the appellant's ability to protect their daughters, and whether internal relocation would reduce FGM risk. State and community protection is virtually unavailable.",
        ],
      },
    ],
  },
  {
    slug: "instructing-somalia-expert",
    metaTitle: "Instructing a Somalia Expert Witness",
    metaDescription:
      "How to instruct a Somalia expert witness. Letter of instruction, documents needed, Legal Aid prior authority, and tribunal requirements for expert reports.",
    h1: "Instructing a Somalia Expert Witness: A Solicitor's Guide",
    sections: [
      {
        heading: "Letter of Instruction",
        paragraphs: [
          "The letter of instruction should set out the expert's duty to the tribunal, the specific questions to be addressed, the appellant's claimed clan and region of origin, and the issues in dispute. Identify whether MOJ, Article 15(c), or regional analysis applies. Provide the Home Office refusal letter, witness statement, and any relevant country guidance decisions.",
        ],
      },
      {
        heading: "Documents Needed",
        paragraphs: [
          "Provide: the appellant's witness statement; Home Office refusal letter and reasons; any previous expert reports; country guidance decisions (MOJ, OA, AMM); relevant CPINs; and any supporting documentary evidence on clan identity, Al-Shabaab targeting, or FGM risk.",
        ],
      },
      {
        heading: "Legal Aid and Tribunal Requirements",
        paragraphs: [
          // Replaced 23 Dec 2026: "Legal Aid cases require prior approval before expert work begins. In Scotland, the Scottish Legal Aid Board (SLAB) administers civil legal aid for asylum tribunal work; Scottish solicitors must obtain SLAB prior approval of reasonable expert fees, including the expert's CV, scope, and fee estimate. In England and Wales, the Legal Aid Agency (LAA) prior authority process applies. Reports must comply with CPR Part 35 and Immigration Tribunal Practice Direction paragraph 10. Allow 14 days for standard reports and 7 days for urgent instructions. Confirm hearing dates (including Glasgow and other UK hearing centres) and whether oral evidence is required.",
          "Legal Aid cases require prior approval before expert work begins. In Scotland, the Scottish Legal Aid Board (SLAB) administers civil legal aid for asylum tribunal work; Scottish solicitors must obtain SLAB prior approval of reasonable expert fees, including the expert's CV, scope, and fee estimate. In England and Wales, the Legal Aid Agency (LAA) prior authority process applies. Reports must comply with CPR Part 35 and section 9 of the First-tier Tribunal Practice Direction of 1 November 2024. Allow 14 days for standard reports and 7 days for urgent instructions. Confirm hearing dates (including Glasgow and other UK hearing centres) and whether oral evidence is required.",
        ],
      },
      {
        heading: "Scottish Legal Aid (SLAB): What Solicitors Should Provide",
        paragraphs: [
          "Scottish solicitors instructing Somalia country experts should confirm SLAB funding before work starts. Typical prior approval submissions include: the expert's qualifications and CV; a clear scope of work linked to the appellant's profile (clan minority, Al-Shabaab, FGM, MOJ return, etc.); estimated hours and fee; tribunal hearing date and venue; and why independent country expert evidence is necessary beyond Home Office CPIN material. SLAB assessment is separate from LAA rules in England and Wales.",
        ],
      },
    ],
  },
];

export function getGuide(slug: string): Guide | undefined {
  return guides.find((g) => g.slug === slug);
}
