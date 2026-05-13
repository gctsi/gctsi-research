// Central researcher + organization profile for GCTSI.
// All pages should import from here so author identity stays consistent.

export const researcher = {
  name: "Zhan He",
  jobTitle: "PhD Candidate, Business Administration",
  affiliation: "Universiti Kebangsaan Malaysia (UKM)",
  description:
    "Research Lead at GCTSI Research Group, specialising in financial market microstructure and commodity trading cost analysis.",
  // UPDATE THESE after setup:
  orcid: "https://orcid.org/PLACEHOLDER",
  googleScholar: "https://scholar.google.com/citations?user=PLACEHOLDER",
  linkedin: "https://www.linkedin.com/in/zhan-he-research/",
  ssrn: "https://papers.ssrn.com/sol3/cf_dev/AbsByAuth.cfm?per_id=PLACEHOLDER",
};

export const researcherSameAs = [
  researcher.orcid,
  researcher.googleScholar,
  researcher.linkedin,
];

export const organization = {
  name: "GCTSI Research Group",
  url: "https://gctsi.org",
  id: "https://gctsi.org/#organization",
  type: "ResearchOrganization", // upgraded from Organization
  description:
    "Independent research group publishing quarterly commodity spread index reports. No commercial relationship with any platform covered.",
  email: "research@gctsi.org",
  publishingPrinciples: "https://gctsi.org/conflict-of-interest/",
  ethicsPolicy: "https://gctsi.org/peer-review/",
  correctionsPolicy: "https://gctsi.org/about/",
  logo: "https://gctsi.org/gctsi-logo.png",
};

// Reusable JSON-LD blocks
export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": organization.type,
  "@id": organization.id,
  name: organization.name,
  url: organization.url,
  description: organization.description,
  email: organization.email,
  publishingPrinciples: organization.publishingPrinciples,
  ethicsPolicy: organization.ethicsPolicy,
  correctionsPolicy: organization.correctionsPolicy,
  logo: organization.logo,
};

export const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: researcher.name,
  jobTitle: researcher.jobTitle,
  url: "https://gctsi.org/about/",
  affiliation: {
    "@type": "Organization",
    name: researcher.affiliation,
  },
  description: researcher.description,
  sameAs: researcherSameAs,
};

// Compact Person block to embed inside ScholarlyArticle.author
export const personAuthorBlock = {
  "@type": "Person",
  name: researcher.name,
  jobTitle: researcher.jobTitle,
  url: "https://gctsi.org/about/",
  affiliation: {
    "@type": "Organization",
    name: researcher.affiliation,
  },
  sameAs: researcherSameAs,
};
