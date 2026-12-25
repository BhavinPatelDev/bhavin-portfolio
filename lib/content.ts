/* Everything the site says lives here. Edit this file to update the portfolio. */

export const person = {
  name: "Bhavin Kachhadiya",
  fullName: "Bhavin R. Kachhadiya",
  role: "DevOps Engineer",
  place: "Rajkot, India",
  email: "bhavinpatel5638@gmail.com",
  phone: "+91 88660 69919",
  linkedin: "https://www.linkedin.com/in/bhavin-kachhadiya-402b06218",
  languages: "English, Hindi, Gujarati",
};

/** Page sections in scroll order.. `shape` is the particle shape behind it, `line` is what Kubo says. */
export const sections = [
  {
    id: "hello",
    title: "Home",
    shape: null,
    line: "Hi, I'm Kubo! Scroll down for Bhavin's story, or tap me to ask anything.",
  },
  {
    id: "problem",
    title: "The problem",
    shape: "chaos",
    line: "Sound familiar? This is the mess DevOps is meant to fix.",
  },
  {
    id: "build",
    title: "What I do",
    shape: "stack",
    line: "Everything packed, labelled and stacked. These are the five things Bhavin does most.",
  },
  { id: "process", title: "How I ship", shape: "loop", line: "" },
  {
    id: "work",
    title: "Projects",
    shape: "cloud",
    line: "Two real projects. Ask me about either one.",
  },
  {
    id: "experience",
    title: "Experience",
    shape: "helix",
    line: "Front-end training first, DevOps since May 2023.",
  },
  {
    id: "skills",
    title: "Skills",
    shape: "wheel",
    line: "Looking for a specific tool? Just ask me.",
  },
  {
    id: "contact",
    title: "Contact",
    shape: "planet",
    line: "Ready? Email or call, whichever is easier.",
  },
] as const;

export type SectionId = (typeof sections)[number]["id"];
export type Shape = NonNullable<(typeof sections)[number]["shape"]>;

export const facts = [
  { value: "30%", label: "shorter average deployment time" },
  { value: "15%", label: "lower monthly Azure spend" },
  { value: "3+ years", label: "hands-on in DevOps" },
];

export const services = [
  {
    title: "CI/CD pipelines",
    text: "Automated build, test and release across multiple microservices.",
    tools: "Azure DevOps, GitHub Actions",
  },
  {
    title: "Infrastructure as code",
    text: "Reusable modules that keep development, staging and production consistent.",
    tools: "Terraform, Ansible",
  },
  {
    title: "Containers and orchestration",
    text: "Helm-based deployments with image scanning and role-based access.",
    tools: "Docker, Kubernetes",
  },
  {
    title: "Monitoring and incident response",
    text: "Real-time alerts and central logs, so issues surface early.",
    tools: "Azure Monitor, Site24x7, ELK",
  },
  {
    title: "Cloud security and cost",
    text: "IAM policies, vulnerability patching and right-sized workloads.",
    tools: "Azure, AWS, GCP",
  },
];

export const steps = [
  {
    title: "Commit",
    text: "Branch, code review and merge, with security in the conversation from the start.",
    tools: "Git, GitHub, GitLab",
  },
  {
    title: "Build and scan",
    text: "Automated tests run, then the container image is built and scanned.",
    tools: "GitHub Actions, Docker",
  },
  {
    title: "Release",
    text: "The same definitions roll through development, staging and production.",
    tools: "Terraform, Helm, Kubernetes",
  },
  {
    title: "Watch and improve",
    text: "Metrics, logs and alerts feed the next change, and the next cost saving.",
    tools: "Azure Monitor, Site24x7, ELK",
  },
];

export const projects = [
  {
    title: "B2Brocket.ai: cloud infrastructure and migration",
    text: "End-to-end move of infrastructure and applications to Azure, with minimal downtime and zero data loss.",
    color: "#5fd8ff",
    flowLabel: "Architecture",
    flow: ["Cloudflare", "Load balancer", "Azure VMs", "Azure Storage"],
    points: [
      "Highly available architecture for production workloads",
      "Auto-scaling and traffic distribution for variable demand",
      "Cloudflare for DNS, CDN and DDoS protection",
    ],
  },
  {
    title: "HRMS: human resource management system",
    text: "A platform for employees, leave and notices, with role-based access control.",
    color: "#ff8a6b",
    flowLabel: "Attendance data flow",
    flow: ["Biometric machines", "Cron sync", "Database", "Live dashboard"],
    points: [
      "Automated punch-entry sync, aggregated per user",
      "REST APIs for attendance, leave history and reporting",
    ],
  },
];

export const jobs = [
  {
    title: "DevOps Engineer, Evolution InfoSystem",
    when: "Rajkot, India. May 2023 to present",
    points: [
      "Built Azure DevOps and GitHub Actions pipelines that cut average deployment time by 30%.",
      "Run Azure infrastructure: virtual machines, networking, separate environments and IAM.",
      "Right-sized workloads to take 15% off monthly Azure expenses while holding performance SLAs.",
      "Write the runbooks, security procedures and compliance reports, and work with vendors and auditors.",
    ],
  },
  {
    title: "Web Developer Trainee, Career Infoway",
    when: "Rajkot, India. April 2022 to April 2023",
    points: [
      "Developed responsive web apps with React.js and integrated REST APIs.",
    ],
  },
  {
    title: "M.Sc. in Information Technology",
    when: "Shree H. N. Shukla College, Saurashtra University. April 2014",
    points: [],
  },
];

export const skills = [
  {
    group: "Cloud",
    items: ["Azure", "AWS", "GCP", "Hetzner", "Heroku", "Vercel", "Render"],
  },
  {
    group: "CI/CD",
    items: ["Azure DevOps", "GitHub Actions", "GitLab CI/CD", "Jenkins"],
  },
  {
    group: "Infrastructure",
    items: [
      "Terraform",
      "Ansible",
      "Linux (Ubuntu, CentOS)",
      "networking",
      "load balancing",
    ],
  },
  {
    group: "Containers",
    items: ["Docker", "Kubernetes", "Helm", "image scanning", "RBAC"],
  },
  {
    group: "Observability",
    items: ["Prometheus", "Grafana", "ELK Stack", "Site24x7", "Azure Monitor"],
  },
  {
    group: "Security",
    items: [
      "IAM",
      "encryption",
      "network security",
      "vulnerability management",
    ],
  },
  {
    group: "Code",
    items: ["Python", "Bash", "JavaScript", "Node.js", "React.js"],
  },
  { group: "Data", items: ["MongoDB", "Elasticsearch", "TSDB", "PGPool"] },
];

export const learning =
  "Now preparing for AWS Certified DevOps Engineer – Professional and Microsoft DevOps Engineer Expert, and studying advanced Kubernetes on the CKA track.";

/* ---------- Kubo's chat ---------- */

export const greeting =
  "Hi, I'm Kubo. I know Bhavin's work well. Ask me anything, or tap a question below.";
export const questions = [
  "Show me the projects",
  "What tools does Bhavin use?",
  "How much Azure cost was saved?",
  "Any certifications?",
  "How do I get in touch?",
];

type Answer = { text: string; section?: SectionId };

/* The first pattern that matches wins, so keep specific ones above general ones. */
const answers: [RegExp, string, SectionId?][] = [
  [
    /certif|cka\b|exam/i,
    "Bhavin is preparing for AWS Certified DevOps Engineer – Professional and Microsoft DevOps Engineer Expert, and studying Kubernetes on the CKA track.",
    "skills",
  ],
  [
    /hrms|attendance|biometric/i,
    "The HRMS handles employees, leave and notices. Cron jobs pull punch entries from biometric machines, and REST APIs feed a real-time dashboard.",
    "work",
  ],
  [
    /b2b|migrat/i,
    "For B2Brocket.ai, Bhavin designed the Azure architecture and migrated infrastructure and applications to it, with minimal downtime and zero data loss.",
    "work",
  ],
  [
    /cost|spend|saving|cheap/i,
    "By analysing usage and right-sizing workloads, Bhavin cut monthly Azure expenses by 15% while maintaining performance SLAs.",
    "experience",
  ],
  [
    /contact|hire|e-?mail|phone|mobile|\bnumber\b|\bcall\b|reach|in touch|available|salary|\brates?\b|notice|linkedin/i,
    `Email ${person.email}, call ${person.phone} or message Bhavin on LinkedIn. Availability and terms are best asked directly.`,
    "contact",
  ],
  [
    /project|work on|portfolio|example|built/i,
    "Two key projects: a cloud migration to Azure for B2Brocket.ai, and an HR management system.",
    "work",
  ],
  [
    /secur|iam\b|vulnerab|devsecops/i,
    "IAM policies, image scanning, RBAC and vulnerability patching, with security brought in from the start of development.",
    "build",
  ],
  [
    /monitor|alert|\blogs?\b|logging|grafana|prometheus|\belk\b/i,
    "Bhavin sets up alerting and logs with Site24x7, Azure Monitor and ELK, and also lists Prometheus and Grafana.",
    "skills",
  ],
  [
    /docker|kube|k8s|container|helm/i,
    "Yes. Bhavin containerises applications with Docker and runs them on Kubernetes, with Helm deployments, image scanning and RBAC.",
    "build",
  ],
  [
    /pipeline|ci\/?cd|deploy|release|process/i,
    "Bhavin's Azure DevOps and GitHub Actions pipelines cut average deployment time by 30%. The delivery loop shows how a change moves through.",
    "process",
  ],
  [
    /stack|tech|tools?\b|skill|azure|aws|gcp|cloud|terraform|ansible|jenkins|python|linux/i,
    "Mostly Azure, Terraform, Docker, Kubernetes, Azure DevOps and GitHub Actions, plus AWS, GCP, Ansible, Python and Bash.",
    "skills",
  ],
  [
    /experience|years|company|job|career|background|resume|\bcv\b/i,
    "DevOps Engineer at Evolution InfoSystem since May 2023, after a year as a web developer trainee at Career Infoway.",
    "experience",
  ],
  [
    /educat|degree|college|stud(y|ied)|universit/i,
    "Bhavin has an M.Sc. in Information Technology from Shree H. N. Shukla College, Saurashtra University.",
    "experience",
  ],
  [
    /languages?|speak|hindi|gujarati/i,
    "English at a professional level, plus native Hindi and Gujarati.",
  ],
  [
    /where|location|based|india|time ?zone/i,
    "Bhavin is based in Rajkot, Gujarat, India (UTC+5:30).",
  ],
  [
    /kubo|robot|who are you/i,
    "I'm Kubo, the guide on this page. The box I'm carrying is a container, of course.",
  ],
  [
    /^(hi|hey|hello|namaste)\b/i,
    "Hello! Ask me about Bhavin's projects, tools or experience.",
  ],
];

export function answer(question: string): Answer {
  const hit = answers.find(([re]) => re.test(question));
  return hit
    ? { text: hit[1], section: hit[2] }
    : {
        text: `I don't have that one. Try projects, tools or experience, or email Bhavin at ${person.email}.`,
      };
}
