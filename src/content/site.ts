/**
 * All site copy lives here. Edit text in this file; the section
 * components only handle layout.
 */

export interface Link {
  readonly label: string;
  readonly href: string;
}

export interface Service {
  readonly title: string;
  readonly description: string;
  readonly tags: readonly string[];
}

export interface Step {
  readonly title: string;
  readonly description: string;
}

export interface SiteContent {
  readonly name: string;
  readonly url: string;
  readonly email: string;
  readonly linkedin: string;
  readonly meta: {
    readonly title: string;
    readonly description: string;
  };
  readonly nav: readonly Link[];
  readonly hero: {
    readonly tagline: string;
    readonly pitch: string;
    readonly cta: string;
  };
  readonly problem: {
    readonly heading: string;
    readonly lead: string;
    readonly body: string;
    readonly harness: readonly string[];
  };
  readonly services: {
    readonly heading: string;
    readonly items: readonly Service[];
  };
  readonly process: {
    readonly heading: string;
    readonly steps: readonly Step[];
  };
  readonly founder: {
    readonly heading: string;
    readonly name: string;
    readonly role: string;
    readonly bio: readonly string[];
    readonly stat: { readonly value: string; readonly label: string };
    readonly location: string;
  };
  readonly contact: {
    readonly heading: string;
    readonly body: string;
    readonly cta: string;
  };
  readonly copyrightYear: number;
}

const email = "contact@doublezlabs.com";
const copyrightYear = new Date().getFullYear();

export const site: SiteContent = {
  name: "Double Z Labs",
  url: "https://doublezlabs.com",
  email,
  linkedin: "https://www.linkedin.com/company/doublezlabs",
  meta: {
    title: "Double Z Labs: AI agents from prototype to production",
    description:
      "Double Z Labs is an AI engineering consultancy. We help founders and product teams take agentic AI from prototype to reliable production.",
  },
  nav: [
    { label: "Services", href: "#services" },
    { label: "Process", href: "#process" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ],
  hero: {
    tagline: "AI agents: prototype → production",
    pitch:
      "We help founders and product teams take agentic AI from prototype to reliable production.",
    cta: "Get in touch",
  },
  problem: {
    heading: "The problem",
    lead: "Most AI agents work in a demo and break in the real world.",
    body: "The model is rarely the problem. What's missing is the harness around it. We build that harness, so your agents stay dependable once real users, real data and real costs arrive.",
    harness: [
      "Tool use",
      "Memory",
      "Guardrails",
      "Evaluations",
      "Observability",
      "Cost & latency control",
    ],
  },
  services: {
    heading: "Services",
    items: [
      {
        title: "Agent design & build",
        description:
          "We design and build multi-step AI agents that plan, call tools and recover from errors.",
        tags: ["LangGraph", "LangChain Deep Agents", "MCP"],
      },
      {
        title: "Evals & observability",
        description:
          "We add evaluation, tracing and monitoring, so you can measure quality and catch regressions before your users do.",
        tags: ["LangSmith", "Tracing", "Monitoring"],
      },
      {
        title: "Production operations",
        description:
          "We productionize and operate agents, with incident response and model and prompt versioning.",
        tags: ["Incident response", "Versioning", "Rollouts"],
      },
      {
        title: "Data platforms",
        description:
          "We build the data platforms your AI runs on, designed for scale and reliability.",
        tags: ["Snowflake", "Spark", "Kafka", "AWS"],
      },
    ],
  },
  process: {
    heading: "How we work",
    steps: [
      {
        title: "Assess",
        description:
          "We review your agent, data and goals, then name the gaps between the demo and production.",
      },
      {
        title: "Build",
        description:
          "We build the harness: tools, memory, guardrails and evals, shipped in small increments you can measure.",
      },
      {
        title: "Operate",
        description:
          "We run it in production with monitoring, versioning and incident response, then hand it over when your team is ready.",
      },
    ],
  },
  founder: {
    heading: "About the founder",
    name: "Zhen Zhou",
    role: "Founder",
    bio: [
      "Zhen is an engineering leader with 20+ years of experience building data platforms and AI systems.",
      "Zhen has led engineering teams at Genius Sports, MediaMath and HookLogic (Criteo), including pipelines that handled 300B+ events a day.",
    ],
    stat: { value: "300B+", label: "events a day through pipelines Zhen has built" },
    location: "New York",
  },
  contact: {
    heading: "Contact",
    body: "Have an agent that works in the demo but not yet in production? Tell us about it.",
    cta: "Get in touch",
  },
  copyrightYear,
};

export const mailto = `mailto:${email}`;
