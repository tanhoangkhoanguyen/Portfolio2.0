/**
 * `start` / `end` are "MM/YYYY" (or "Present") and drive both the displayed period and timeline spacing.
 * `type` ("intern" | "lab" | "club") breaks ties when roles end at the same time (intern first).
 * Optional `achievements` ({ title, result, date, image }) show as cards under the bullets; `image` opens in a preview.
 * Order here doesn't matter: lib/roles.js sorts by most recent end date.
 */
export const ROLES = [
  {
    company: "Trustate",
    title: "Software Engineer Intern",
    type: "intern",
    start: "05/2026",
    end: "Present",
    location: "Tampa, FL",
    logo: "/trustate.jpg",
    bullets: [
      "Engineered the cloud infrastructure for a legal document-drafting platform on AWS ECS Fargate with Terraform, serving 100+ requests per second per instance with CPU autoscaling and rolling deploys with zero dropped AI requests.",
      "Designed a durable job queue on Redis Streams with worker leases, automatic retries, and a dead-letter queue, handing in-flight jobs back on shutdown to achieve 99.5% save success rate across deploys and crashes.",
      "Integrated OpenTelemetry tracing and logging with Grafana Cloud, alerting Slack on failed-request bursts and failed external health checks to cut outage detection from hours to under 3 minutes.",
    ],
  },
  {
    company: "CSAIL Lab",
    title: "Research Assistant",
    type: "lab",
    start: "03/2026",
    end: "Present",
    location: "Tampa, FL",
    logo: "/CSAIL.png",
    bullets: [],
  },
  {
    company: "Society of Competitive Programmers (SCP)",
    title: "Tech Lead",
    type: "club",
    start: "12/2025",
    end: "Present",
    location: "Tampa, FL",
    logo: "/scp.jpg",
    bullets: [],
    achievements: [
      {
        title: "ICPC Southeast USA Regional",
        result: "35th place",
        date: "Nov 2024",
        image: "/icpc-2024-southeast-regional.png",
      },
    ],
  },
  {
    company: "Rare Lab",
    title: "Research Assistant",
    type: "lab",
    start: "01/2025",
    end: "05/2025",
    location: "Tampa, FL",
    logo: "/RARE.png",
    bullets: [
      "Led the research with an 8-member team to evaluate fog screen communication versus robot audio playback, programming and controlling robots with ROS and Python, enabling robust experimental setup.",
      "Conducted rigorous hypothesis testing and proposed 4 system enhancements, optimizing fog screen system performance by 60% through case studies validation, directly improving experimental reliability.",
      "Synthesized insights from 50+ scientific papers to validate the minimal health impacts of glycerin and propylene glycol in fog exposure, contributing a comprehensive safety analysis section to the research publication.",
    ],
  },
  {
    company: "FPT Software",
    title: "Software Engineer Intern",
    type: "intern",
    start: "05/2025",
    end: "08/2025",
    location: "Remote",
    logo: "/FPT.png",
    bullets: [
      "Enhanced a LangGraph agent with per-user memory and nested worker pools, cutting response time by 48%.",
      "Shipped a JWT-secured MCP server giving AI assistants safe access to internal tools at 150 requests per second.",
    ],
  },
]
