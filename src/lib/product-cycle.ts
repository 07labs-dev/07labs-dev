export type ProductPhase = {
  /** Two-digit ordinal, e.g. "01". */
  index: string;
  /** Short phase name shown on the schematic and section headings. */
  title: string;
  /** One-line description of the phase's purpose. */
  summary: string;
  /** What happens during the phase. */
  description: string;
};

/**
 * The seven phases of the 07Labs product cycle, from first problem to
 * continuous improvement. Shared by the hero schematic and the About section.
 */
export const productCycle = [
  {
    index: "01",
    title: "Discover",
    summary: "Find the problem",
    description:
      "Understand real-world problems, user pain points and opportunities. Don't start with technology; start with a reason to build.",
  },
  {
    index: "02",
    title: "Define",
    summary: "Establish the direction",
    description:
      "Define the problem, target users, requirements, product scope and success criteria. Create the PRD.",
  },
  {
    index: "03",
    title: "Design",
    summary: "Plan the experience",
    description:
      "Design user journeys, interfaces, system architecture, database structures and technical decisions.",
  },
  {
    index: "04",
    title: "Develop",
    summary: "Build the product",
    description:
      "Turn designs and specifications into working software. Write code, integrate systems and build the core functionality.",
  },
  {
    index: "05",
    title: "Validate",
    summary: "Test the product",
    description:
      "Test functionality, performance, security, accessibility and reliability. Verify that the product actually solves the defined problem.",
  },
  {
    index: "06",
    title: "Deploy",
    summary: "Ship to the world",
    description:
      "Release the product, configure infrastructure, monitor deployments and make it accessible to users.",
  },
  {
    index: "07",
    title: "Evolve",
    summary: "Improve continuously",
    description:
      "Fix bugs, listen to users, analyze feedback, improve performance and introduce meaningful features.",
  },
] as const satisfies readonly ProductPhase[];
