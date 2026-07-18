type Founder = {
  name: string;
  level: number;
  title: string;
};

export function generateFounderAnalysis(
  founder: Founder
) {
  let assessment = "";
  let strengths: string[] = [];
  let priorities: string[] = [];
  let nextMilestone = "";

  if (founder.level >= 10) {
    assessment =
      "You have demonstrated exceptional entrepreneurial growth and are operating at an advanced strategic level.";

    strengths = [
      "Strong leadership",
      "Excellent strategic thinking",
      "High investor confidence",
      "Execution discipline",
    ];

    priorities = [
      "Expand internationally",
      "Build executive leadership",
      "Scale operations",
      "Prepare for Series A/B funding",
    ];

    nextMilestone =
      "Build a globally scalable company.";
  } else if (founder.level >= 8) {
    assessment =
      "You have become an experienced founder capable of scaling products and leading growing teams.";

    strengths = [
      "Strong execution",
      "Customer focus",
      "Product leadership",
    ];

    priorities = [
      "Improve operational efficiency",
      "Increase recurring revenue",
      "Strengthen hiring",
    ];

    nextMilestone =
      "Become an industry leader.";
  } else if (founder.level >= 6) {
    assessment =
      "You have built a solid startup foundation and are entering the growth phase.";

    strengths = [
      "Good strategic direction",
      "Business understanding",
      "Growing execution skills",
    ];

    priorities = [
      "Acquire customers",
      "Improve retention",
      "Strengthen business metrics",
    ];

    nextMilestone =
      "Prepare for rapid scaling.";
  } else if (founder.level >= 4) {
    assessment =
      "You are transitioning from building ideas to building a sustainable business.";

    strengths = [
      "Learning quickly",
      "Consistent progress",
    ];

    priorities = [
      "Validate assumptions",
      "Improve product-market fit",
      "Develop repeatable sales",
    ];

    nextMilestone =
      "Achieve consistent customer traction.";
  } else if (founder.level >= 2) {
    assessment =
      "You are developing strong entrepreneurial habits and gaining valuable startup experience.";

    strengths = [
      "Curiosity",
      "Commitment",
      "Willingness to learn",
    ];

    priorities = [
      "Talk to customers",
      "Validate the business model",
      "Build an MVP",
    ];

    nextMilestone =
      "Validate the startup idea.";
  } else {
    assessment =
      "You are beginning your entrepreneurial journey. Focus on learning, validation, and continuous improvement.";

    strengths = [
      "Vision",
      "Motivation",
    ];

    priorities = [
      "Understand customer problems",
      "Research competitors",
      "Build your first MVP",
    ];

    nextMilestone =
      "Become a Visionary Founder.";
  }

  return `
# Founder Analysis

## Founder Profile

**Founder:** ${founder.name}

**Current Title:** ${founder.title}

**Founder Level:** ${founder.level}

## Assessment

${assessment}

## Strengths

${strengths
  .map((item) => `- ${item}`)
  .join("\n")}

## Current Priorities

${priorities
  .map((item) => `- ${item}`)
  .join("\n")}

## Next Milestone

${nextMilestone}
`;
}