import type { Project } from "../_types/project";

export const projects: Array<Project> = [
  {
    id: "typedintl",
    name: "typedintl",
    tagline: "Type-safe internationalization for TypeScript, React and Next.js",
    description:
      "A lightweight i18n library where catalogs are plain as const objects. TypeScript infers every key and parameter, so a misspelled key or a wrong argument fails the type check instead of reaching production. No code generation, a core of about 2.8 KB gzipped, pluggable ICU and i18next message syntax, and a CLI that checks catalogs and migrates from i18next and next-intl.",
    startDate: "2026-11-01",
    endDate: null,
    status: "active",
    tags: [
      "TypeScript",
      "React",
      "Next.js",
      "i18n",
      "Open Source",
      "Developer Tools",
      "CLI",
    ],
    links: [
      {
        title: "GitHub",
        url: "https://github.com/Kentakoong/typedintl",
        icon: "github",
      },
      {
        title: "GitHub Action",
        url: "https://github.com/Kentakoong/typedintl-action",
        icon: "github",
      },
    ],
    highlights: [
      "Keys and parameters inferred from catalogs with no codegen",
      "Next.js App Router integration with typed localized routing",
      "CLI and GitHub Action for catalog checks in CI",
    ],
    featured: true,
  },
  {
    id: "dubdubsings",
    name: "DubDubSings",
    tagline: "Make Siri sing your favorite song!",
    description:
      "Initially introduced as SiriSings for my WWDC23 Swift Student Challenge Submission, DubDubSings serves as an interactive platform for aspiring songwriters. It utilizes Apple's AVSpeechSynthesizer to convert text into spoken words and bring musical ideas to life with expressive audio controls.",
    startDate: "2023-04-01",
    endDate: null,
    status: "active",
    iconUrl: "/projects/sirisings/icon.png",
    tags: [
      "Swift",
      "SwiftUI",
      "iPadOS",
      "Text-to-Speech",
      "Audio Engineering",
      "AVFoundation",
      "WWDC23",
    ],
    links: [
      {
        title: "WWDC Scholars",
        url: "https://www.wwdcscholars.com",
        icon: "external",
      },
      {
        title: "GitHub",
        url: "https://github.com/inedible-dev/sirisings",
        icon: "github",
      },
    ],
    highlights: [
      "WWDC23 Swift Student Challenge Submission",
      "Featured on WWDC Scholars",
      "Published on App Store",
    ],
    featured: true,
  },
  {
    id: "musicbar",
    name: "MusicBar",
    tagline: "Easy, Lightweight Status Bar Media Visualizer",
    description:
      "A macOS lightweight status bar media visualizer that integrates directly into the macOS status bar. MusicBar provides instant visual feedback on the current media without disrupting your workflow, featuring real-time audio visualization and seamless integration with Apple Music and Spotify.",
    startDate: "2022-11-01",
    endDate: null,
    status: "archived",
    organization: "inedible.dev",
    organizationUrl: "https://inedible.dev",
    iconUrl: "/projects/musicbar/icon.png",
    tags: [
      "Swift",
      "macOS",
      "SwiftUI",
      "Frontend",
      "Astro",
      "Media Visualization",
      "Status Bar",
    ],
    links: [
      {
        title: "Website",
        url: "https://musicbar.inedible.dev/",
        icon: "website",
      },
      {
        title: "GitHub",
        url: "https://github.com/inedible-dev/MusicBar",
        icon: "github",
      },
    ],
    highlights: [
      "Built with SwiftUI for native macOS integration",
      "Real-time audio visualization",
      "Supports Apple Music and Spotify",
    ],
    featured: false,
  },
  {
    id: "mixr",
    name: "mixr",
    tagline: "Lightweight Virtual Mixer",
    description:
      "My WWDC22 Swift Student Challenge submission, a lightweight virtual mixer designed for everyone from beginners to mix engineers. It allows for referencing music on specific Apple devices and provides individual control over each track or instrument in a song.",
    startDate: "2022-04-01",
    endDate: null,
    status: "active",
    iconUrl: "/projects/mixr/icon.png",
    tags: [
      "Swift",
      "iPadOS",
      "Xcode",
      "Audio Engineering",
      "Figma",
      "WWDC22",
      "Music Production",
    ],
    links: [
      {
        title: "GitHub",
        url: "https://github.com/inedible-dev/mixr",
        icon: "github",
      },
      {
        title: "App Store Story",
        url: "https://apps.apple.com/th/story/id1717569875",
        icon: "external",
      },
      {
        title: "WWDC Scholars",
        url: "https://www.wwdcscholars.com",
        icon: "external",
      },
    ],
    highlights: [
      "WWDC22 Swift Student Challenge Submission",
      "Featured in App Store Story",
      "Individual track/instrument control",
    ],
    featured: true,
  },
  {
    id: "mirai-scientific-calculator",
    name: "Mirai Scientific Calculator",
    tagline:
      "Scientific, graphing, statistics and math tools in one calculator",
    description:
      "An open source, reusable React calculator with scientific, graphing, statistics and math tool modes. Built with Vite, TypeScript, Tailwind CSS and shadcn/ui, and deployed for public use at OpenMirai.",
    startDate: "2026-07-01",
    endDate: null,
    status: "active",
    organization: "OpenMirai",
    organizationUrl: "https://github.com/openmirai",
    tags: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "shadcn/ui",
      "Open Source",
    ],
    links: [
      {
        title: "Live",
        url: "https://calculator.openmirai.dev/",
        icon: "website",
      },
      {
        title: "GitHub",
        url: "https://github.com/openmirai/mirai-scientific-calculator",
        icon: "github",
      },
    ],
    highlights: [
      "Scientific, graphing and statistics modes",
      "Reusable React component",
      "Live at calculator.openmirai.dev",
    ],
  },
  {
    id: "typeforge",
    name: "typeforge",
    tagline: "OpenAPI and Swagger to TypeScript, headless",
    description:
      "A headless code generator that reads an OpenAPI 2 or 3 spec and writes typed route enums, request and response types, and typed HTTP caller functions. It never talks to the network, so you own the fetch adapter. Optional TanStack Query hooks and Zod response validation.",
    startDate: "2026-08-01",
    endDate: null,
    status: "active",
    organization: "OpenMirai",
    organizationUrl: "https://github.com/openmirai",
    tags: [
      "TypeScript",
      "OpenAPI",
      "Code Generation",
      "CLI",
      "TanStack Query",
      "Zod",
      "Open Source",
    ],
    links: [
      {
        title: "npm",
        url: "https://www.npmjs.com/package/@openmirai/typeforge",
        icon: "external",
      },
      {
        title: "GitHub",
        url: "https://github.com/openmirai/typeforge",
        icon: "github",
      },
    ],
    highlights: [
      "Published on npm as @openmirai/typeforge",
      "Typed routes, request types and callers from any OpenAPI spec",
      "Optional TanStack Query and Zod integrations",
    ],
  },
  {
    id: "mirai-intl",
    name: "mirai-intl",
    tagline: "Compiler-first, convention-based i18n for OpenMirai",
    description:
      "A compiler-first internationalization toolkit for OpenMirai. App code keeps ordinary namespace and named-key calls while the compiler infers contracts from ICU message syntax, validates the whole source tree, and lowers calls to compact descriptors. It is the predecessor of typedintl.",
    startDate: "2026-07-01",
    endDate: null,
    status: "active",
    organization: "OpenMirai",
    organizationUrl: "https://github.com/openmirai",
    tags: ["TypeScript", "i18n", "Compiler", "Developer Tools", "Open Source"],
    links: [
      {
        title: "GitHub",
        url: "https://github.com/openmirai/mirai-intl",
        icon: "github",
      },
    ],
    highlights: [
      "Contracts inferred from ICU message syntax",
      "Validates the full source tree at build time",
      "Predecessor of typedintl",
    ],
  },
  {
    id: "scaling-on-lanta",
    name: "Scaling on LANTA",
    tagline: "Driving Multi-GPU Efficiency for LLMs",
    description:
      "Optimizing Large Language Model training through scaling techniques. This project explores weak and strong scaling in LLM training using DeepSpeed, Flash Attention 2, and LoRA. We assessed multi-node efficiency, memory usage, and runtime optimization using NCCL configurations, developing custom tools for performance monitoring, fine-tuning automation, and visualization.",
    startDate: "2024-07-01",
    endDate: "2024-09-01",
    status: "completed",
    organization: "NSTDA Supercomputer Center (ThaiSC)",
    organizationUrl: "https://www.thaisc.or.th",
    tags: [
      "HPC",
      "LLMs",
      "Scalability",
      "DeepSpeed",
      "NCCL",
      "Deep Learning",
      "PyTorch",
      "Python",
      "GPU Computing",
    ],
    links: [
      {
        title: "GitHub",
        url: "https://github.com/Kentakoong/optimize-finetuning-llm",
        icon: "github",
      },
    ],
    highlights: [
      "Showcased at AI Thailand Forum 2024",
      "Multi-GPU training optimization",
      "Custom performance monitoring tools",
    ],
  },
  {
    id: "mtnlog",
    name: "mtnlog",
    tagline: "Simple Multinode Performance Logger for Python",
    description:
      "A simple multinode performance logger for Python, designed to be used similarly to Python's built-in logging module but with a focus on performance logging. It provides a simple API for logging performance data including start and end times, and allows for easy integration with other logging systems.",
    startDate: "2024-07-01",
    endDate: "2024-09-01",
    status: "completed",
    organization: "NSTDA Supercomputer Center (ThaiSC)",
    organizationUrl: "https://www.thaisc.or.th",
    tags: ["Python", "Slurm", "HPC", "Logging", "Performance Monitoring"],
    links: [
      {
        title: "PyPI",
        url: "https://pypi.org/project/mtnlog/",
        icon: "external",
      },
      {
        title: "GitHub",
        url: "https://github.com/Kentakoong/mtnlog",
        icon: "github",
      },
    ],
    highlights: [
      "Published on PyPI for easy installation",
      "Simple API similar to Python's logging module",
      "Designed for HPC environments with Slurm",
    ],
  },
];

// Get all unique tags from projects
// The most shared tags, most used first. One-off tags don't filter anything.
const tagCounts = projects
  .flatMap((project) => project.tags)
  .reduce<Map<string, number>>(
    (counts, tag) => counts.set(tag, (counts.get(tag) ?? 0) + 1),
    new Map()
  );

export const projectTags = Array.from(tagCounts)
  .filter(([, count]) => count > 1)
  .sort(([a, x], [b, y]) => y - x || a.localeCompare(b))
  .slice(0, 6)
  .map(([tag]) => tag);

// Get featured projects
export const featuredProjects = projects.filter((p) => p.featured);

// Get active projects
export const activeProjects = projects.filter(
  (p) => p.status === "active" || p.status === "wip"
);
