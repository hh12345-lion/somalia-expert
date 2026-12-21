// OA citation corrected 2026-12-21: previously "OA and Others"; the reported case is OA (Somalia) CG [2022] UKUT 00033 (IAC).
export type GlossaryTerm = {
  term: string;
  slug: string;
  definition: string;
};

export const glossaryTerms: GlossaryTerm[] = [
  {
    term: "ACLED",
    slug: "acled",
    definition:
      "Armed Conflict Location & Event Data Project. Provides real-time data on political violence and protest events in Somalia, used by expert witnesses to assess current security conditions and Article 15(c) indiscriminate violence levels.",
  },
  {
    term: "Al-Shabaab",
    slug: "al-shabaab",
    definition:
      "Harakat al-Shabaab al-Mujahideen, an Islamist militant group operating as a parallel government across large parts of south-central Somalia. Targets government supporters, tax refusers, and those who escape forced recruitment.",
  },
  {
    term: "AMM and Others [2011]",
    slug: "amm-and-others-2011",
    definition:
      "AMM and Others (conflict; humanitarian crisis; returnees; FGM) Somalia CG [2011] UKUT 445 (IAC). Leading country guidance establishing that FGM in Somalia constitutes persecution constituting a serious violation of fundamental rights.",
  },
  {
    term: "Article 15(c) (Subsidiary Protection)",
    slug: "article-15c",
    definition:
      "Qualification Directive provision granting subsidiary protection where a person faces a serious and individual threat by reason of indiscriminate violence in situations of international or internal armed conflict. Applies to south/central Somalia outside Mogadishu.",
  },
  {
    term: "ATMIS (AU Transition Mission Somalia)",
    slug: "atmis",
    definition:
      "African Union Transition Mission in Somalia, the successor to AMISOM. Withdrawal in 2025-2026 creates additional security vacuum as the Federal Government lacks capacity to maintain security without AU support.",
  },
  {
    term: "Clan (Somali clan structure)",
    slug: "clan",
    definition:
      "Somalia's primary social and political organisation. Four major clan families (Hawiye, Darod, Dir, Rahanweyn) provide protection through militias and political connections. Minority groups lack clan protection.",
  },
  {
    term: "CPIN (Country Policy Information Note)",
    slug: "cpin",
    definition:
      "Home Office country policy information notes providing guidance to caseworkers on asylum claims from specific countries. Current Somalia CPINs include July 2025 Mogadishu security and humanitarian notes.",
  },
  {
    term: "Darod (clan family)",
    slug: "darod",
    definition:
      "One of four major Somali clan families, dominant in Puntland and parts of Somaliland. Sub-clans include Majerteen, Dhulbahante, and Warsangeli. Darod/Harti connections are essential for settlement in Puntland.",
  },
  {
    term: "Dir (clan family)",
    slug: "dir",
    definition:
      "One of four major Somali clan families. The Isaaq sub-clan of Dir is dominant in Somaliland. Dir clans are distributed across Somaliland, parts of Puntland, and central Somalia.",
  },
  {
    term: "Federal Government of Somalia (FGS)",
    slug: "fgs",
    definition:
      "The internationally recognised government of Somalia based in Mogadishu. Willing but unable to provide effective protection from Al-Shabaab according to July 2025 CPIN. Former FGS officials face Al-Shabaab targeting on return.",
  },
  {
    term: "FGM (Somalia context)",
    slug: "fgm",
    definition:
      "Female genital mutilation. Somalia has one of the highest prevalence rates globally (exceeding 98% in some surveys). AMM [2011] established FGM as persecution. State enforcement of prohibitions is virtually non-existent.",
  },
  {
    term: "Gaboye/Madhiban",
    slug: "gaboye-madhiban",
    definition:
      "Occupational caste groups in Somalia facing severe discrimination as clan minorities. Lack clan militia protection and are vulnerable to exploitation and violence from majority clan members.",
  },
  {
    term: "Gosha",
    slug: "gosha",
    definition:
      "A clan minority group in the Jubba and Shabelle river valleys of south Somalia. Faces severe discrimination and lacks clan protection mechanisms available to major clan members.",
  },
  {
    term: "Hawiye (clan family)",
    slug: "hawiye",
    definition:
      "One of four major Somali clan families, dominant in Mogadishu and central regions. Sub-clans include Habr Gedir, Abgal, and Murusade. Hawiye clan connections are important for MOJ Mogadishu return analysis.",
  },
  {
    term: "IDP (Internally Displaced Person)",
    slug: "idp",
    definition:
      "Persons displaced within Somalia due to conflict, drought, or clan violence. Mogadishu hosts large IDP populations with limited access to services, relevant to MOJ humanitarian analysis and July 2025 humanitarian CPIN.",
  },
  {
    term: "ISWAP-Somalia",
    slug: "iswap-somalia",
    definition:
      "Islamic State West Africa Province Somalia faction. Operates primarily in Puntland with growing presence. Distinct from Al-Shabaab but poses additional security risk in north-east Somalia.",
  },
  {
    term: "Jubaland",
    slug: "jubaland",
    definition:
      "Federal member state in south Somalia comprising lower and middle Juba regions. Contested between Federal Government and Al-Shabaab control. High Article 15(c) risk area.",
  },
  {
    term: "MOJ and Others [2014]",
    slug: "moj-and-others-2014",
    definition:
      "MOJ and Others (Return to Mogadishu) Somalia CG [2014] UKUT 004442 (IAC). Leading country guidance for Mogadishu return claims. Established diaspora/clan support test and general finding for ordinary civilians.",
  },
  {
    term: "Mogadishu",
    slug: "mogadishu",
    definition:
      "Capital of Somalia and seat of the Federal Government. Governed by MOJ country guidance framework. Al-Shabaab carries out regular attacks. Clan support or diaspora remittances essential for viable return.",
  },
  {
    term: "OA (Somalia) [2022]",
    slug: "oa-and-others-2022",
    definition:
      "OA (Somalia) CG [2022] UKUT 00033 (IAC). Updated country guidance on return to Somalia, refining MOJ application to specific profiles and addressing changed conditions since 2014.",
  },
  {
    term: "Puntland",
    slug: "puntland",
    definition:
      "Semi-autonomous region in north-east Somalia with its own government and security forces. Generally more stable than south/central Somalia but facing increased Al-Shabaab and ISWAP-Somalia presence.",
  },
  {
    term: "Rahanweyn/Digil-Mirifle",
    slug: "rahanweyn",
    definition:
      "One of four major Somali clan families, dominant in south-west Somalia (Bay, Bakool regions). Faces significant Al-Shabaab presence and Article 15(c) indiscriminate violence risk.",
  },
  {
    term: "Somaliland",
    slug: "somaliland",
    definition:
      "Self-declared republic in north-west Somalia, not internationally recognised. More stable than south/central Somalia with functioning government and lower Al-Shabaab presence. Assessed under separate legal framework from MOJ.",
  },
  {
    term: "State Protection (Somalia)",
    slug: "state-protection",
    definition:
      "The availability of effective state protection from persecution or serious harm. July 2025 CPIN confirms the FGS is willing but unable to protect citizens from Al-Shabaab. State protection is generally unavailable across Somalia.",
  },
  {
    term: "UNHCR Eligibility Guidelines",
    slug: "unhcr-eligibility-guidelines",
    definition:
      "UNHCR guidelines on international protection needs of asylum seekers from Somalia. 2024 edition cautions against generalised return and emphasises individual assessment of clan support and personal profile.",
  },
  {
    term: "UNSOM",
    slug: "unsom",
    definition:
      "United Nations Assistance Mission in Somalia. Provides reporting on security, humanitarian, and political developments used by expert witnesses in country condition analysis.",
  },
  {
    term: "Well-Founded Fear",
    slug: "well-founded-fear",
    definition:
      "The standard for refugee status under the 1951 Refugee Convention: a reasonable degree of likelihood that the applicant would face persecution if returned. Expert evidence informs the objective country conditions element of this assessment.",
  },
  {
    term: "Benadiri (Reer Hamar)",
    slug: "benadiri",
    definition:
      "Clan minority group of Mogadishu and coastal towns with distinct cultural identity. Faces severe discrimination and lacks major clan protection. Particularly vulnerable in Mogadishu return analysis under MOJ.",
  },
  {
    term: "Bantu",
    slug: "bantu",
    definition:
      "Clan minority communities in the Jubba and Shabelle river valleys descended from historical Bantu populations. Face severe discrimination as clan minorities without access to clan militia protection.",
  },
  {
    term: "EUAA Country Guidance",
    slug: "euaa-country-guidance",
    definition:
      "European Union Agency for Asylum country guidance on Somalia. Updated October 2025 with revised actors of protection chapter. Cited alongside Home Office CPINs in UK tribunal expert reports.",
  },
];

export function getGlossaryTerm(slug: string): GlossaryTerm | undefined {
  return glossaryTerms.find((t) => t.slug === slug);
}
