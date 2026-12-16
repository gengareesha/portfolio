export const portfolio = {
  name: "Teesha Khandale",
  title: "Software Engineer",
  profile: [
    "Hi, I'm Teesha. I'm a software developer and product builder with 5 years of freelance experience.",
    "I've worked with clients worldwide, building websites, e-commerce platforms, full-stack applications and AI-powered products.",
    "I do more than just code. I understand business constraints and create products with the right market fit that attract actual users."
  ],
  projects: [
    { name: "SmashVids", image: "/assets/projects/smashvids.png", url: "https://smashvids.com" },
    { name: "WashyWashy", image: "/assets/projects/washywashy.png", url: "https://github.com/maybeteesha/washy-washy-v.2" },
    { name: "ParetoWords", image: "/assets/projects/paretowords.png", url: "https://github.com/maybeteesha/paretoWords" },
    { name: "BioOS", image: "/assets/projects/bioos.png", url: "https://github.com/gengareesha/BioOs" },
  ],
  experience: [
    { role: "Freelance Full-Stack Developer", company: "Independent", date: "Dec 2026 – Present", bullets: ["Build web applications for clients, from requirements and architecture to implementation and deployment."] },
    { role: "Full-Stack Engineer", company: "SmashVids", date: "2026 · 3-month engagement", bullets: [
      "Independently designed and built an AI video generation SaaS, owning frontend, backend, database and cloud infrastructure.",
      "Built responsive, mobile-first UI/UX with Next.js, React and TypeScript; integrated Wiro AI for asynchronous video generation.",
      "Designed PostgreSQL credit wallets and transaction ledgers with atomic deductions, refunds and duplicate-charge prevention.",
      "Implemented Google OAuth, admin access, row-level security and ownership-protected APIs using Supabase.",
      "Built a scene management dashboard with private prompts, categories, publishing controls and signed Cloudflare R2 media uploads.",
      "Implemented persistent task monitoring, callback recovery, reconciliation and automated regression tests.",
      "Orchestrated scoped Codex agents across frontend, backend, testing and documentation using context engineering and modular task delegation.",
      "Managed GitHub workflows, database migrations, Vercel deployment configuration and technical handover."
    ] },
    { role: "Founder & Full-Stack Engineer", company: "WashyWashy · Pune", date: "2024 – 2026", bullets: [
      "Built and launched a doorstep car-washing platform with customer booking, scheduling and internal operations tools.",
      "Designed REST APIs, database workflows and responsive interfaces; maintained production software using customer feedback.",
      "Reached 100+ completed customer orders and ₹30,000+ in lifetime revenue."
    ] },
    { role: "Software Engineering Intern", company: "Inflection Zone Dev Labs", date: "Aug 2022 – Feb 2023", bullets: ["Developed frontend and backend features, resolved defects and contributed to testing, code reviews and deployment."] },
    { role: "Freelance Software Developer", company: "International Clients · Remote", date: "Feb 2020 – Aug 2024", bullets: ["Delivered web development, SEO and digital-marketing projects for international clients, startups and agencies."] },
  ],
  skills: {
    Languages: ["TypeScript", "JavaScript", "SQL"],
    Frontend: ["React", "Next.js", "SvelteKit", "Astro", "Tailwind CSS"],
    "Backend & Data": ["Node.js", "Express.js", "REST APIs", "PostgreSQL", "MongoDB", "Supabase", "PocketBase", "Prisma"],
    "AI & Automation": ["Codex", "AI agents", "agent orchestration", "context engineering", "Wiro AI", "prompt engineering"],
    "Cloud & DevOps": ["Cloudflare R2", "Vercel", "Docker", "Git", "Linux", "serverless infrastructure"],
    Architecture: ["OAuth", "RBAC", "RLS", "transactional ledgers", "idempotency", "webhooks", "asynchronous processing"]
  },
  contacts: [
    { label: "Email", url: "mailto:teeshakhandale@gmail.com" },
    { label: "GitHub", url: "https://github.com/maybeteesha" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/teesha-khandale-3b9a791b1/" },
    { label: "X / Twitter", url: "https://x.com/sysAnomaly" },
    { label: "Résumé", url: "/assets/Teesha_Khandale_Resume.pdf" }
  ]
};
