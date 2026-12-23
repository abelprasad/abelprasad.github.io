export interface Project {
  title: string;
  description: string;
  tags: string[];
  link?: string;
  flagship?: boolean;
}

export const allProjects: Project[] = [
  {
    title: "Debrief (private, launching soon)",
    description: "Why did production break? Official MCP servers dump whole APIs into your context window. Debrief answers with ten read-only tools and about 5.5k tokens: GitHub Actions, Vercel, and Supabase correlated into a suspect, evidence timeline, what would prove it wrong, and a rollback call. It diagnosed a real DOGSRUN sync failure in 17 seconds. Secret-scrubbed, audit-logged, fixture evals on every tool. Public after the security audit.",
    tags: ["TypeScript", "MCP", "Node.js", "Evals"],
    flagship: true
  },
  {
    title: "DOGSRUN",
    description: "Shelters post dogs, rescues pull them, and the middle used to be spreadsheets. Now 1,468 dogs from 26 shelter sources in 16 states stay current through a sync that refuses to delete on one bad feed. Alert matching and an admin portal built for a non-technical rescue team.",
    tags: ["Next.js 16", "Supabase", "TypeScript", "Vercel"],
    link: "https://dogsrun.org"
  },
  {
    title: "SENTINEL",
    description: "I got interested in aircraft patterns, so I built a system that watches live ADS-B data, learns what normal looks like per aircraft, and flags the weird stuff with LLM summaries on a live map. JWT auth, role-based access, deployed to a Linux server in my house.",
    tags: ["Java 21", "Spring Boot", "PostgreSQL", "Angular", "Docker"],
    link: "https://github.com/abelprasad/sentinel"
  },
  {
    title: "Scout",
    description: "Agents that discover, score, and only bother me when it matters. 6,000+ listings scored, about 80% less manual review. Bounded tools and approval gates on anything that writes, because agents are easy to demo and hard to trust.",
    tags: ["Python", "FastAPI", "Ollama", "SQLite"],
    link: "https://github.com/abelprasad/Scout"
  },
  {
    title: "Fillr",
    description: "AI job-application autofill as a Chrome extension. Detects 40+ field types across Greenhouse, Lever, Workday, Taleo, and LinkedIn. Groq-powered LLMs generate cover letters and custom answers grounded in your actual resume via PDF.js parsing.",
    tags: ["JavaScript", "Chrome MV3", "Groq", "PDF.js"],
    link: "https://github.com/abelprasad/fillr"
  },
  {
    title: "Mini-Pupper Robotics",
    description: "Senior capstone: secured a quadruped robot's control network with mTLS across microservices. MongoDB telemetry pipeline, Redis state layer, AprilTag detection with ROS 2 for autonomous maze navigation without GPS.",
    tags: ["ROS 2", "Python", "MongoDB", "Redis", "mTLS"]
  },
  {
    title: "FanTravels",
    description: "Full-stack app connecting pop-culture fandom with UNESCO World Heritage Sites. Check-ins, posts, badges, and PostGIS geolocation mapping.",
    tags: ["FastAPI", "Next.js", "PostgreSQL", "PostGIS"],
    link: "https://github.com/abelprasad/Fan-Travels"
  },
];
