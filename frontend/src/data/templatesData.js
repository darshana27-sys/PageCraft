export const PORTFOLIO_TEMPLATES = [
  {
    id: "midnight-terminal",
    name: "Midnight Terminal",
    category: "Developer",
    tagline: "Dark Navy · Monospace · Wide",
    description:
      "Deep slate-navy canvas with monospace headings and cyan highlights tailored for systems and backend engineers.",
    preview: "terminal",
    config: {
      theme: "midnight",
      font: "mono",
      accentColor: "#38bdf8",
      layout: "wide",
      spacing: "normal",
      background: "#0f172a",
      socialLinks: {
        github: "https://github.com/aaravmehta",
        linkedin: "https://linkedin.com/in/aaravmehta",
        website: "https://aarav.sh",
        email: "aarav@aarav.sh",
        phone: "",
      },
      blocks: [
        "Header",
        "About",
        "Skills",
        "Projects",
        "Experience",
        "Contact",
      ],
      content: {
        profileName: "Aarav Mehta",
        profileTitle: "Backend & Distributed Systems Engineer",
        aboutHeading: "$ whoami",
        aboutText:
          "Systems engineer focused on low-latency Go services, distributed queues, and observability pipelines that stay calm under 100k+ req/s.",
        skills: [
          "Go",
          "Rust",
          "PostgreSQL",
          "Redis",
          "Kubernetes",
          "OpenTelemetry",
          "gRPC",
        ],
        projects: [
          {
            id: 101,
            title: "Chronos Queue",
            description:
              "Distributed delayed-job scheduler in Go & Redis handling 4M+ daily tasks with dead-letter replay.",
          },
          {
            id: 102,
            title: "TraceLens",
            description:
              "Zero-overhead eBPF + OpenTelemetry latency profiler with flamegraph diffing for microservices.",
          },
        ],
        experiences: [
          {
            id: 201,
            title: "Senior Systems Engineer",
            details: "CloudScale · 2023 — Present",
          },
          {
            id: 202,
            title: "Backend Engineer",
            details: "ByteForge · 2021 — 2023",
          },
        ],
        contactEmail: "aarav@aarav.sh",
        contactPhone: "+1 (415) 602-8841",
      },
    },
  },
  {
    id: "warm-paper-editorial",
    name: "Warm Paper Editorial",
    category: "Minimal",
    tagline: "Warm Beige · Serif · Standard",
    description:
      "Ivory paper surface, classic serif typography, and airy spacing inspired by print magazines.",
    preview: "editorial",
    config: {
      theme: "warm-beige",
      font: "serif",
      accentColor: "#8b5e3c",
      layout: "standard",
      spacing: "spacious",
      background: "#faf7f2",
      socialLinks: {
        github: "",
        linkedin: "https://linkedin.com/in/claravance",
        website: "https://claravance.design",
        email: "hello@claravance.design",
        phone: "",
      },
      blocks: [
        "Header",
        "About",
        "Projects",
        "Experience",
        "Education",
        "Contact",
      ],
      content: {
        profileName: "Clara Vance",
        profileTitle: "Staff Product Designer & Art Director",
        aboutHeading: "Practice",
        aboutText:
          "I craft calm, typography-led digital products and editorial interfaces. Previously shaping publishing workflows for creative teams.",
        skills: [
          "Editorial Design",
          "Design Systems",
          "Typography",
          "Prototyping",
          "User Research",
        ],
        projects: [
          {
            id: 103,
            title: "Kanso Notes",
            description:
              "Distraction-free writing canvas built around rhythmic spacing, Markdown shortcuts, and print export.",
          },
          {
            id: 104,
            title: "Atelier Archive",
            description:
              "Curated digital exhibition space featuring fluid modular grids and archival serif pairings.",
          },
        ],
        experiences: [
          {
            id: 203,
            title: "Staff Product Designer",
            details: "Monograph · 2022 — Present",
          },
          {
            id: 204,
            title: "Product Designer",
            details: "Forma Studio · 2019 — 2022",
          },
        ],
        education: [
          {
            id: 301,
            degree: "B.F.A. in Communication Design",
            details: "Rhode Island School of Design · 2015 — 2019",
          },
        ],
        contactEmail: "hello@claravance.design",
        contactPhone: "+1 (212) 555-0194",
      },
    },
  },
  {
    id: "coral-spotlight",
    name: "Coral Spotlight",
    category: "Creative",
    tagline: "Peach Surface · Centered · Poppins",
    description:
      "Hero-centered layout with a warm coral gradient banner and symmetric showcase for creative technologists.",
    preview: "coral",
    config: {
      theme: "sunset",
      font: "poppins",
      accentColor: "#f97316",
      layout: "centered",
      spacing: "normal",
      background: "#fff7ed",
      socialLinks: {
        github: "https://github.com/leotakahashi",
        linkedin: "https://linkedin.com/in/leotakahashi",
        website: "https://leotakahashi.art",
        email: "leo@leotakahashi.art",
        phone: "",
      },
      blocks: [
        "Header",
        "About",
        "Skills",
        "Projects",
        "Experience",
        "Contact",
      ],
      content: {
        profileName: "Leo Takahashi",
        profileTitle: "Creative Technologist & WebGL Artist",
        aboutHeading: "About My Work",
        aboutText:
          "Bridging motion design and real-time code. I build interactive brand launches, 3D shaders, and expressive micro-interactions.",
        skills: [
          "Three.js",
          "GLSL Shaders",
          "GSAP",
          "React",
          "WebAudio",
          "Blender",
        ],
        projects: [
          {
            id: 105,
            title: "Prism WebGL",
            description:
              "Audio-reactive 3D shader playground running at 60fps with customizable lighting presets.",
          },
          {
            id: 106,
            title: "Kinetic Type Lab",
            description:
              "Interactive variable-font experiment responding to cursor velocity and scroll physics.",
          },
        ],
        experiences: [
          {
            id: 205,
            title: "Creative Technologist",
            details: "Studio Nova · 2023 — Present",
          },
          {
            id: 206,
            title: "Interactive Developer",
            details: "PixelHaus · 2020 — 2023",
          },
        ],
        contactEmail: "leo@leotakahashi.art",
        contactPhone: "+1 (310) 555-0147",
      },
    },
  },
  {
    id: "emerald-sidebar-cv",
    name: "Emerald Sidebar CV",
    category: "Professional",
    tagline: "Mint Surface · Split Sidebar · Inter",
    description:
      "Two-column split layout with a pinned emerald profile rail on the left and a crisp career timeline on the right.",
    preview: "sidebar-mint",
    config: {
      theme: "emerald",
      font: "inter",
      accentColor: "#10b981",
      layout: "sidebar",
      spacing: "compact",
      background: "#f4fbf7",
      socialLinks: {
        github: "https://github.com/danielbrooks",
        linkedin: "https://linkedin.com/in/danielbrooks",
        website: "",
        email: "daniel.brooks@example.com",
        phone: "",
      },
      blocks: [
        "Header",
        "About",
        "Experience",
        "Education",
        "Skills",
        "Contact",
      ],
      content: {
        profileName: "Daniel Brooks",
        profileTitle: "Engineering Manager & Architect",
        aboutHeading: "Executive Summary",
        aboutText:
          "Engineering leader with 9+ years scaling fintech infrastructure, leading teams of 25+ engineers, and delivering 99.99% reliability.",
        skills: [
          "System Architecture",
          "Leadership",
          "AWS",
          "FinTech",
          "TypeScript",
        ],
        projects: [
          {
            id: 109,
            title: "Multi-Region Ledger",
            description:
              "Zero-downtime migration of core settlement pipelines processing $1.2B annual volume.",
          },
        ],
        experiences: [
          {
            id: 209,
            title: "Engineering Manager",
            details: "Meridian FinTech · 2022 — Present",
          },
          {
            id: 210,
            title: "Lead Architect",
            details: "Summit Cloud · 2018 — 2022",
          },
        ],
        education: [
          {
            id: 303,
            degree: "M.S. Software Engineering",
            details: "Carnegie Mellon University · 2016 — 2018",
          },
        ],
        contactEmail: "daniel.brooks@example.com",
        contactPhone: "+1 (412) 555-0163",
      },
    },
  },
  {
    id: "pastel-mesh-bento",
    name: "Pastel Mesh Bento",
    category: "Developer",
    tagline: "Mesh Gradient · Bento Grid · Inter",
    description:
      "Modular floating bento cards over a soft lavender-rose mesh gradient, made for modern full-stack makers.",
    preview: "bento-mesh",
    config: {
      theme: "indigo",
      font: "inter",
      accentColor: "#5968f5",
      layout: "bento",
      spacing: "normal",
      background:
        "linear-gradient(135deg, #eef2ff 0%, #f5f3ff 50%, #fdf2f8 100%)",
      socialLinks: {
        github: "https://github.com/zoyakapoor",
        linkedin: "https://linkedin.com/in/zoyakapoor",
        website: "https://zoya.build",
        email: "zoya@zoya.build",
        phone: "",
      },
      blocks: [
        "Header",
        "About",
        "Skills",
        "Projects",
        "Experience",
        "Contact",
      ],
      content: {
        profileName: "Zoya Kapoor",
        profileTitle: "Full-Stack Developer & Indie Maker",
        aboutHeading: "Hey, I'm Zoya",
        aboutText:
          "I ship fast, useful micro-SaaS products and developer tools. Obsessed with clean UI, snappy performance, and talking to users.",
        skills: [
          "React",
          "Next.js",
          "Node.js",
          "Tailwind CSS",
          "PostgreSQL",
          "Stripe",
        ],
        projects: [
          {
            id: 110,
            title: "ShipFast Analytics",
            description:
              "Privacy-first 1KB web analytics script trusted by 4,200+ indie websites.",
          },
          {
            id: 111,
            title: "FormCraft AI",
            description:
              "Conversational form builder that turns plain prompts into embeddable multi-step flows.",
          },
        ],
        experiences: [
          {
            id: 211,
            title: "Founder & Engineer",
            details: "ShipFast · 2023 — Present",
          },
          {
            id: 212,
            title: "Full-Stack Developer",
            details: "Orbit Labs · 2021 — 2023",
          },
        ],
        contactEmail: "zoya@zoya.build",
        contactPhone: "+91 98201 44210",
      },
    },
  },
  {
    id: "blush-case-study",
    name: "Blush Case Study",
    category: "Designer",
    tagline: "Blush Surface · Wide · Poppins",
    description:
      "Soft blush-pink backdrop with rose header accents and wide case-study cards for UX & design systems leads.",
    preview: "blush",
    config: {
      theme: "rose",
      font: "poppins",
      accentColor: "#e11d48",
      layout: "wide",
      spacing: "normal",
      background: "#fff5f7",
      socialLinks: {
        github: "",
        linkedin: "https://linkedin.com/in/mayalinux",
        website: "https://mayalin.studio",
        email: "maya@mayalin.studio",
        phone: "",
      },
      blocks: [
        "Header",
        "About",
        "Skills",
        "Projects",
        "Experience",
        "Education",
        "Contact",
      ],
      content: {
        profileName: "Maya Lin",
        profileTitle: "Lead Product & Design Systems Designer",
        aboutHeading: "Design Philosophy",
        aboutText:
          "I partner with product and engineering teams to turn complex workflows into intuitive experiences backed by scalable systems.",
        skills: [
          "Design Systems",
          "Figma Tokens",
          "User Flows",
          "Usability Testing",
          "Accessibility",
        ],
        projects: [
          {
            id: 107,
            title: "HealthSync Onboarding",
            description:
              "Redesigned patient intake across iOS and web, lifting activation completion by 42%.",
          },
          {
            id: 108,
            title: "Prism Design System v3",
            description:
              "Unified 140+ accessible Figma & React components used across 6 product squads.",
          },
        ],
        experiences: [
          {
            id: 207,
            title: "Design Systems Lead",
            details: "CareFlow Health · 2022 — Present",
          },
          {
            id: 208,
            title: "Senior UX Designer",
            details: "Verve Labs · 2020 — 2022",
          },
        ],
        education: [
          {
            id: 302,
            degree: "M.Des. Interaction Design",
            details: "California College of the Arts · 2018 — 2020",
          },
        ],
        contactEmail: "maya@mayalin.studio",
        contactPhone: "+1 (650) 555-0182",
      },
    },
  },
  {
    id: "oceanic-split",
    name: "Oceanic Split",
    category: "Designer",
    tagline: "Ice Blue · Split Sidebar · Inter",
    description:
      "Crisp sky-ice background paired with an ocean-teal sidebar rail for product, UX, and brand designers.",
    preview: "ocean-split",
    config: {
      theme: "ocean",
      font: "inter",
      accentColor: "#0284c7",
      layout: "sidebar",
      spacing: "normal",
      background: "#f0f9ff",
      socialLinks: {
        github: "",
        linkedin: "https://linkedin.com/in/noahchen",
        website: "https://noahchen.design",
        email: "noah@noahchen.design",
        phone: "",
      },
      blocks: [
        "Header",
        "About",
        "Projects",
        "Skills",
        "Experience",
        "Contact",
      ],
      content: {
        profileName: "Noah Chen",
        profileTitle: "Senior UX & Brand Designer",
        aboutHeading: "About",
        aboutText:
          "Crafting crisp SaaS interfaces, interactive prototypes, and calm visual identities for early-stage climate and AI startups.",
        skills: [
          "Product UI",
          "Brand Identity",
          "Figma",
          "Motion",
          "Design Ops",
        ],
        projects: [
          {
            id: 112,
            title: "Verdant Climate UI",
            description:
              "Carbon accounting dashboard and data visualization system for enterprise sustainability teams.",
          },
          {
            id: 113,
            title: "Aero Mobile Kit",
            description:
              "Cross-platform iOS/Android component library with adaptive light and dark tokens.",
          },
        ],
        experiences: [
          {
            id: 213,
            title: "Senior Product Designer",
            details: "Tidewater Labs · 2022 — Present",
          },
        ],
        contactEmail: "noah@noahchen.design",
        contactPhone: "+1 (206) 555-0138",
      },
    },
  },
  {
    id: "espresso-noir-bento",
    name: "Espresso Noir",
    category: "Creative",
    tagline: "Dark Espresso · Bento Grid · Serif",
    description:
      "Warm dark espresso backdrop with gold accents, serif headings, and modular bento cards for directors & studios.",
    preview: "noir-bento",
    config: {
      theme: "noir",
      font: "serif",
      accentColor: "#f59e0b",
      layout: "bento",
      spacing: "normal",
      background: "#181411",
      socialLinks: {
        github: "",
        linkedin: "https://linkedin.com/in/sorenklein",
        website: "https://sorenklein.studio",
        email: "soren@sorenklein.studio",
        phone: "",
      },
      blocks: [
        "Header",
        "About",
        "Skills",
        "Projects",
        "Experience",
        "Contact",
      ],
      content: {
        profileName: "Soren Klein",
        profileTitle: "Creative Director & Brand Strategist",
        aboutHeading: "Studio Notes",
        aboutText:
          "Directing visual storytelling, luxury digital flagships, and editorial web experiences for independent culture and design houses.",
        skills: [
          "Art Direction",
          "Brand Strategy",
          "Editorial Systems",
          "3D Direction",
          "Film",
        ],
        projects: [
          {
            id: 114,
            title: "Maison Sol",
            description:
              "Digital flagship and interactive lookbook for a Lisbon ceramics and lighting studio.",
          },
          {
            id: 115,
            title: "Kino Journal",
            description:
              "Bespoke web publication featuring long-form film essays and warm dark typography.",
          },
        ],
        experiences: [
          {
            id: 214,
            title: "Founder & Creative Director",
            details: "Atelier Klein · 2021 — Present",
          },
        ],
        contactEmail: "soren@sorenklein.studio",
        contactPhone: "+49 30 5557 8210",
      },
    },
  },
];
