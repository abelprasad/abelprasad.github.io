export interface Experience {
  role: string;
  company: string;
  location?: string;
  period: string;
  bullets: string[];
}

export const allExperience: Experience[] = [
  {
    role: "Associate Software Engineer",
    company: "Ascensus",
    location: "Dresher, PA",
    period: "Jul 2026 to Present",
    bullets: [
      "Supply-chain security across 20 production manifests: Snyk findings from 41 down to 23, zero critical. Unglamorous work, real risk removed.",
      "Built an AI agent workflow that turns vulnerability reports into tested draft PRs a human approves. The agent does the typing, a person keeps the authority."
    ]
  },
  {
    role: "Software Engineer",
    company: "DOGSRUN",
    period: "Feb 2026 to Present",
    bullets: [
      "1,468 dogs, 26 shelter sources, 16 states, 2 adapters. Never-delete sync with a mass-hide guard, alert matching, admin portal for a non-technical rescue team.",
      "Dec 2026 hardening pass merged after I audited my own platform and found the alert pipeline had been silently broken since May. Finding your own bugs before users do is the whole job."
    ]
  }
];
