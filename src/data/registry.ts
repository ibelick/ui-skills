export type RegistrySkill = {
  slug: string;
  pathSlug: string;
  sourceKey: string;
  sourceLabel: string;
  user: string;
  repo: string;
  rawUrl: string;
  githubUrl: string;
  name: string;
  description: string;
  topics?: TopicSlug[];
  /** Extra markdown files in the skill folder, relative to SKILL.md (e.g. "references/tokens.md"). */
  files?: string[];
};

export type TopicSlug =
  // Design engineering core
  | "accessibility"
  | "motion"
  | "systems"
  | "visual"
  | "interaction"
  | "performance"
  | "craft"
  | "taste"
  | "typography"
  | "color"
  | "3d"
  // Broader frontend
  | "frontend"
  | "architecture"
  | "frameworks"
  | "shadcn-ui-development"
  | "testing"
  | "debugging"
  | "code-quality"
  | "tooling"
  | "video"
  // Framework-specific topics
  | "nextjs"
  | "nuxt"
  | "vue"
  | "react-native"
  | "threejs"
  | "remotion"
  | "swiftui";

type RegistrySourceSkill = Omit<
  RegistrySkill,
  "pathSlug" | "sourceKey" | "sourceLabel"
>;

const registrySource: RegistrySourceSkill[] = [
  {
    slug: "ui-skills-root",
    user: "ibelick",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/ibelick/skills/main/skills/ui-skills-root/SKILL.md",
    githubUrl:
      "https://github.com/ibelick/skills/blob/main/skills/ui-skills-root/SKILL.md",
    name: "ui-skills-root",
    topics: ["systems", "tooling", "architecture"],
    description:
      "Use when the user needs UI help and you must route by topic, stack, and intent to the smallest useful set of UI skills.",
  },
  {
    slug: "baseline-ui",
    user: "ibelick",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/ibelick/skills/main/skills/baseline-ui/SKILL.md",
    githubUrl:
      "https://github.com/ibelick/skills/blob/main/skills/baseline-ui/SKILL.md",
    name: "baseline-ui",
    topics: ["systems", "visual", "craft"],
    description:
      "Quickly deslop UI code by fixing spacing, hierarchy, typography, and small layout issues. Use when the interface needs a fast cleanup or polish pass.",
  },
  {
    slug: "create-design-md",
    user: "ibelick",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/ibelick/skills/main/skills/create-design-md/SKILL.md",
    githubUrl:
      "https://github.com/ibelick/skills/blob/main/skills/create-design-md/SKILL.md",
    name: "create-design-md",
    topics: ["systems", "tooling", "visual"],
    description:
      "Create or update a DESIGN.md from an existing product repository or public website, with evidence-based design tokens and guidance.",
  },
  {
    slug: "i-have-adhd",
    user: "ayghri",
    repo: "i-have-adhd",
    rawUrl:
      "https://raw.githubusercontent.com/ayghri/i-have-adhd/main/skills/i-have-adhd/SKILL.md",
    githubUrl:
      "https://github.com/ayghri/i-have-adhd/blob/main/skills/i-have-adhd/SKILL.md",
    name: "i-have-adhd",
    topics: ["tooling"],
    description:
      "Shape output for a reader with ADHD by leading with the next action, numbering steps, suppressing tangents, and making progress visible.",
  },
  {
    slug: "design-first-ui-prompting",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/ui/design-first-ui-prompting/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/ui/design-first-ui-prompting/SKILL.md",
    files: ["ARTICLE.md", "REFERENCES.md"],
    name: "design-first-ui-prompting",
    topics: ["visual", "systems", "frontend"],
    description:
      "Use when you want to turn a product goal into a design-first UI prompt with clear layout, type, color, and constraint choices.",
  },
  {
    slug: "landing-page",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/landing-page/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/landing-page/SKILL.md",
    files: ["REFERENCES.md"],
    name: "landing-page",
    topics: ["visual", "frontend", "interaction"],
    description:
      "Use when designing or implementing a landing page with strong hierarchy, conversion flow, and visual pacing.",
  },
  {
    slug: "pricing-page",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/pricing-page/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/pricing-page/SKILL.md",
    files: ["REFERENCES.md"],
    name: "pricing-page",
    topics: ["visual", "frontend", "interaction"],
    description:
      "Use when building a pricing page with clear plan comparison, emphasis, and conversion-oriented layout.",
  },
  {
    slug: "tailwindcss",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/tailwindcss/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/tailwindcss/SKILL.md",
    files: ["REFERENCES.md"],
    name: "tailwindcss",
    topics: ["frontend", "systems", "tooling"],
    description:
      "Use when you are implementing UI with Tailwind and want reusable, practical utility-first patterns.",
  },
  {
    slug: "animation-systems",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/animation-systems/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/animation-systems/SKILL.md",
    name: "animation-systems",
    topics: ["motion", "systems", "frontend"],
    description:
      "Use when building a coherent animation system instead of one-off motion tweaks.",
  },
  {
    slug: "animation-on-scroll",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/animation-on-scroll/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/animation-on-scroll/SKILL.md",
    name: "animation-on-scroll",
    topics: ["motion", "interaction", "frontend"],
    description:
      "Use when you need scroll-driven motion that feels intentional instead of noisy or overdone.",
  },
  {
    slug: "gsap",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/gsap/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/gsap/SKILL.md",
    files: ["REFERENCES.md"],
    name: "gsap",
    topics: ["motion", "frontend", "interaction"],
    description:
      "Use when implementing motion with GSAP and you want practical animation structure and sequencing guidance.",
  },
  {
    slug: "gsap-scrolltrigger-storytelling",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/gsap-scrolltrigger-storytelling/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/gsap-scrolltrigger-storytelling/SKILL.md",
    name: "gsap-scrolltrigger-storytelling",
    topics: ["motion", "interaction", "frontend"],
    description:
      "Use when building scroll-based storytelling sections with GSAP ScrollTrigger.",
  },
  {
    slug: "threejs",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/threejs/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/threejs/SKILL.md",
    files: ["REFERENCES.md"],
    name: "threejs",
    topics: ["threejs", "motion", "frontend"],
    description:
      "Use when building 3D scenes, interactions, or WebGL-backed interface moments in Three.js.",
  },
  {
    slug: "cobejs",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/cobejs/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/cobejs/SKILL.md",
    files: ["REFERENCES.md"],
    name: "cobejs",
    topics: ["3d", "visual", "frontend"],
    description:
      "Use when building lightweight animated globe or orb visuals with Cobe.",
  },
  {
    slug: "matterjs",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/matterjs/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/matterjs/SKILL.md",
    name: "matterjs",
    topics: ["motion", "interaction", "frontend"],
    description:
      "Use when building physics-driven interactions and layout behaviors with Matter.js.",
  },
  {
    slug: "progressive-blur",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/progressive-blur/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/progressive-blur/SKILL.md",
    name: "progressive-blur",
    topics: ["visual", "motion", "frontend"],
    description:
      "Use when applying blur transitions or layered depth effects that need to feel smooth and controlled.",
  },
  {
    slug: "beautiful-shadows",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/beautiful-shadows/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/beautiful-shadows/SKILL.md",
    name: "beautiful-shadows",
    topics: ["visual", "craft", "frontend"],
    description:
      "Use when a UI needs better depth, elevation, and shadow treatment without looking muddy.",
  },
  {
    slug: "company-logos",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/company-logos/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/company-logos/SKILL.md",
    name: "company-logos",
    topics: ["systems", "visual", "frontend"],
    description:
      "Use when laying out logos, trust rows, or brand collections in a clean and balanced way.",
  },
  {
    slug: "container-lines",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/container-lines/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/container-lines/SKILL.md",
    name: "container-lines",
    topics: ["systems", "visual", "frontend"],
    description:
      "Use when using borders and container structure as part of the visual system.",
  },
  {
    slug: "masked-reveal",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/masked-reveal/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/masked-reveal/SKILL.md",
    name: "masked-reveal",
    topics: ["motion", "visual", "frontend"],
    description:
      "Use when revealing content with masked motion, clipped transitions, or layered entrances.",
  },
  {
    slug: "marquee-loop",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/marquee-loop/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/marquee-loop/SKILL.md",
    name: "marquee-loop",
    topics: ["motion", "interaction", "frontend"],
    description:
      "Use when building looping marquees that need steady rhythm, spacing, and performance awareness.",
  },
  {
    slug: "webgl-landing-steering",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/webgl-landing-steering/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/webgl-landing-steering/SKILL.md",
    files: ["REFERENCES.md"],
    name: "webgl-landing-steering",
    topics: ["threejs", "visual", "frontend"],
    description:
      "Use when steering a landing page around a WebGL centerpiece or hero experience.",
  },
  {
    slug: "fixing-accessibility",
    user: "ibelick",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/ibelick/skills/main/skills/fixing-accessibility/SKILL.md",
    githubUrl:
      "https://github.com/ibelick/skills/blob/main/skills/fixing-accessibility/SKILL.md",
    name: "fixing-accessibility",
    topics: ["accessibility", "testing", "frontend"],
    description:
      "Audit and fix HTML accessibility issues including ARIA labels, keyboard navigation, focus management, color contrast, and form errors. Use when adding interactive controls, forms, dialogs, or reviewing WCAG compliance.",
  },
  {
    slug: "fixing-metadata",
    user: "ibelick",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/ibelick/skills/main/skills/fixing-metadata/SKILL.md",
    githubUrl:
      "https://github.com/ibelick/skills/blob/main/skills/fixing-metadata/SKILL.md",
    name: "fixing-metadata",
    topics: ["architecture", "frontend", "tooling"],
    description:
      "Audit and fix page metadata including titles, meta descriptions, Open Graph, Twitter cards, canonical URLs, and JSON-LD structured data. Use when shipping new pages or fixing SEO and social preview issues.",
  },
  {
    slug: "fixing-motion-performance",
    user: "ibelick",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/ibelick/skills/main/skills/fixing-motion-performance/SKILL.md",
    githubUrl:
      "https://github.com/ibelick/skills/blob/main/skills/fixing-motion-performance/SKILL.md",
    name: "fixing-motion-performance",
    topics: ["motion", "performance", "frontend"],
    description:
      "Audit and fix animation performance issues including layout thrashing, compositor properties, scroll-linked motion, and blur effects. Use when animations stutter, transitions jank, or reviewing CSS/JS animation performance.",
  },
  {
    slug: "frontend-design",
    user: "anthropics",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/anthropics/skills/main/skills/frontend-design/SKILL.md",
    githubUrl:
      "https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md",
    name: "frontend-design",
    topics: ["visual", "systems", "frontend"],
    description:
      "Create distinctive, production-grade frontend interfaces with high design quality. Generates creative, polished code and UI design that avoids generic AI aesthetics.",
  },
  {
    slug: "remotion-best-practices",
    user: "remotion-dev",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/remotion-dev/skills/main/skills/remotion-best-practices/SKILL.md",
    githubUrl:
      "https://github.com/remotion-dev/skills/blob/main/skills/remotion-best-practices/SKILL.md",
    name: "remotion-best-practices",
    topics: ["video", "motion", "remotion"],
    description:
      "Domain-specific knowledge base for building videos with Remotion and React.",
  },
  {
    slug: "create-adaptable-composable",
    user: "vuejs-ai",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/vuejs-ai/skills/main/skills/create-adaptable-composable/SKILL.md",
    githubUrl:
      "https://github.com/vuejs-ai/skills/blob/main/skills/create-adaptable-composable/SKILL.md",
    name: "create-adaptable-composable",
    topics: ["vue", "frontend", "tooling"],
    description:
      "Create library-grade Vue composables that support plain values, refs, and getters with predictable reactivity.",
  },
  {
    slug: "vue-best-practices",
    user: "vuejs-ai",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/vuejs-ai/skills/main/skills/vue-best-practices/SKILL.md",
    githubUrl:
      "https://github.com/vuejs-ai/skills/blob/main/skills/vue-best-practices/SKILL.md",
    name: "vue-best-practices",
    topics: ["vue", "frontend", "performance"],
    description:
      "Core Vue development best practices for component architecture, reactivity, and maintainable code.",
  },
  {
    slug: "vue-debug-guides",
    user: "vuejs-ai",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/vuejs-ai/skills/main/skills/vue-debug-guides/SKILL.md",
    githubUrl:
      "https://github.com/vuejs-ai/skills/blob/main/skills/vue-debug-guides/SKILL.md",
    name: "vue-debug-guides",
    topics: ["vue", "testing", "tooling"],
    description:
      "Practical debugging workflows for diagnosing and fixing Vue reactivity, rendering, and state issues.",
  },
  {
    slug: "vue-jsx-best-practices",
    user: "vuejs-ai",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/vuejs-ai/skills/main/skills/vue-jsx-best-practices/SKILL.md",
    githubUrl:
      "https://github.com/vuejs-ai/skills/blob/main/skills/vue-jsx-best-practices/SKILL.md",
    name: "vue-jsx-best-practices",
    topics: ["vue", "frontend", "tooling"],
    description:
      "Guidance for writing robust, type-safe, and readable Vue components using JSX.",
  },
  {
    slug: "vue-options-api-best-practices",
    user: "vuejs-ai",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/vuejs-ai/skills/main/skills/vue-options-api-best-practices/SKILL.md",
    githubUrl:
      "https://github.com/vuejs-ai/skills/blob/main/skills/vue-options-api-best-practices/SKILL.md",
    name: "vue-options-api-best-practices",
    topics: ["vue", "frontend", "tooling"],
    description:
      "Best practices for structuring and scaling Vue applications built with the Options API.",
  },
  {
    slug: "vue-pinia-best-practices",
    user: "vuejs-ai",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/vuejs-ai/skills/main/skills/vue-pinia-best-practices/SKILL.md",
    githubUrl:
      "https://github.com/vuejs-ai/skills/blob/main/skills/vue-pinia-best-practices/SKILL.md",
    name: "vue-pinia-best-practices",
    topics: ["vue", "systems", "frontend"],
    description:
      "Patterns for clean, scalable state management in Vue apps using Pinia stores.",
  },
  {
    slug: "vue-router-best-practices",
    user: "vuejs-ai",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/vuejs-ai/skills/main/skills/vue-router-best-practices/SKILL.md",
    githubUrl:
      "https://github.com/vuejs-ai/skills/blob/main/skills/vue-router-best-practices/SKILL.md",
    name: "vue-router-best-practices",
    topics: ["vue", "interaction", "frontend"],
    description:
      "Routing architecture and navigation patterns for maintainable Vue Router applications.",
  },
  {
    slug: "vue-testing-best-practices",
    user: "vuejs-ai",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/vuejs-ai/skills/main/skills/vue-testing-best-practices/SKILL.md",
    githubUrl:
      "https://github.com/vuejs-ai/skills/blob/main/skills/vue-testing-best-practices/SKILL.md",
    name: "vue-testing-best-practices",
    topics: ["vue", "testing", "frontend"],
    description:
      "Testing strategies for Vue applications, including component tests, integration tests, and reliability patterns.",
  },
  {
    slug: "web-design-guidelines",
    user: "vercel-labs",
    repo: "agent-skills",
    rawUrl:
      "https://raw.githubusercontent.com/vercel-labs/agent-skills/main/skills/web-design-guidelines/SKILL.md",
    githubUrl:
      "https://github.com/vercel-labs/agent-skills/blob/main/skills/web-design-guidelines/SKILL.md",
    name: "web-design-guidelines",
    topics: ["visual", "accessibility", "frontend"],
    description:
      "Review UI code for Web Interface Guidelines compliance. Audit design, accessibility, and UX against Vercel's best practices.",
  },
  {
    slug: "next-cache-components",
    user: "vercel",
    repo: "next.js",
    rawUrl:
      "https://raw.githubusercontent.com/vercel/next.js/canary/skills/next-cache-components-adoption/SKILL.md",
    githubUrl:
      "https://github.com/vercel/next.js/blob/canary/skills/next-cache-components-adoption/SKILL.md",
    name: "next-cache-components",
    topics: ["nextjs", "performance", "frontend", "frameworks"],
    description:
      "Enable Cache Components in a Next.js app and resolve blocking routes surfaced during adoption.",
  },
  {
    slug: "next-cache-components-optimizer",
    user: "vercel",
    repo: "next.js",
    rawUrl:
      "https://raw.githubusercontent.com/vercel/next.js/canary/skills/next-cache-components-optimizer/SKILL.md",
    githubUrl:
      "https://github.com/vercel/next.js/blob/canary/skills/next-cache-components-optimizer/SKILL.md",
    files: ["rig-template.md", "test-template.md"],
    name: "next-cache-components-optimizer",
    topics: ["nextjs", "performance", "testing", "frameworks"],
    description:
      "Drive a Next.js route to instant navigation under Cache Components using a failing Playwright test and an agentic fix loop.",
  },
  {
    slug: "agent-browser",
    user: "vercel-labs",
    repo: "agent-browser",
    rawUrl:
      "https://raw.githubusercontent.com/vercel-labs/agent-browser/main/skills/agent-browser/SKILL.md",
    githubUrl:
      "https://github.com/vercel-labs/agent-browser/blob/main/skills/agent-browser/SKILL.md",
    name: "agent-browser",
    topics: ["testing", "tooling", "frontend"],
    description:
      "Browser automation CLI for AI agents for navigation, form actions, extraction, screenshots, QA, and app testing.",
  },
  {
    slug: "frontend-ui-engineering",
    user: "addyosmani",
    repo: "agent-skills",
    rawUrl:
      "https://raw.githubusercontent.com/addyosmani/agent-skills/main/skills/frontend-ui-engineering/SKILL.md",
    githubUrl:
      "https://github.com/addyosmani/agent-skills/blob/main/skills/frontend-ui-engineering/SKILL.md",
    name: "frontend-ui-engineering",
    topics: ["frontend", "systems", "accessibility"],
    description:
      "Frontend UI engineering guidance covering component architecture, responsive design, accessibility, and maintainable implementation patterns.",
  },
  {
    slug: "react-best-practices",
    user: "vercel-labs",
    repo: "agent-skills",
    rawUrl:
      "https://raw.githubusercontent.com/vercel-labs/agent-skills/main/skills/react-best-practices/SKILL.md",
    githubUrl:
      "https://github.com/vercel-labs/agent-skills/blob/main/skills/react-best-practices/SKILL.md",
    files: ["AGENTS.md"],
    name: "vercel-react-best-practices",
    topics: ["frontend", "performance", "systems", "frameworks"],
    description:
      "Vercel React best practices for rendering performance, bundle efficiency, and scalable component architecture.",
  },
  {
    slug: "react-router-framework-mode",
    user: "remix-run",
    repo: "agent-skills",
    rawUrl:
      "https://raw.githubusercontent.com/remix-run/agent-skills/main/skills/react-router-framework-mode/SKILL.md",
    githubUrl:
      "https://github.com/remix-run/agent-skills/blob/main/skills/react-router-framework-mode/SKILL.md",
    name: "react-router-framework-mode",
    topics: ["frontend", "architecture", "interaction", "frameworks"],
    description:
      "React Router framework-mode patterns for loaders, actions, middleware, route modules, and full-stack rendering flows.",
  },
  {
    slug: "svelte-code-writer",
    user: "sveltejs",
    repo: "ai-tools",
    rawUrl:
      "https://raw.githubusercontent.com/sveltejs/ai-tools/main/plugins/claude/svelte/skills/svelte-code-writer/SKILL.md",
    githubUrl:
      "https://github.com/sveltejs/ai-tools/blob/main/plugins/claude/svelte/skills/svelte-code-writer/SKILL.md",
    name: "svelte-code-writer",
    topics: ["frameworks", "frontend", "tooling"],
    description:
      "Official Svelte code-writing skill focused on modern Svelte patterns, component composition, and production-ready implementations.",
  },
  {
    slug: "playwright-cli",
    user: "microsoft",
    repo: "playwright-cli",
    rawUrl:
      "https://raw.githubusercontent.com/microsoft/playwright-cli/main/skills/playwright-cli/SKILL.md",
    githubUrl:
      "https://github.com/microsoft/playwright-cli/blob/main/skills/playwright-cli/SKILL.md",
    name: "playwright-cli",
    topics: ["testing", "tooling", "frontend"],
    description:
      "Official Playwright CLI skill for browser automation, test generation, tracing, and session-driven end-to-end testing workflows.",
  },
  {
    slug: "web-quality-audit",
    user: "addyosmani",
    repo: "web-quality-skills",
    rawUrl:
      "https://raw.githubusercontent.com/addyosmani/web-quality-skills/main/skills/web-quality-audit/SKILL.md",
    githubUrl:
      "https://github.com/addyosmani/web-quality-skills/blob/main/skills/web-quality-audit/SKILL.md",
    name: "web-quality-audit",
    topics: ["performance", "accessibility", "testing"],
    description:
      "Web quality auditing skill for Lighthouse-style analysis across performance, accessibility, best practices, and SEO signals.",
  },
  {
    slug: "swiss-design",
    user: "zeke",
    repo: "swiss-design-skill",
    rawUrl:
      "https://raw.githubusercontent.com/zeke/swiss-design-skill/main/swiss-design/SKILL.md",
    githubUrl:
      "https://github.com/zeke/swiss-design-skill/blob/main/swiss-design/SKILL.md",
    name: "swiss-design",
    topics: ["visual", "typography", "systems"],
    description:
      "Swiss design system skill focused on grid discipline, typography hierarchy, and clean editorial interface composition.",
  },
  {
    slug: "react-native-best-practices",
    user: "callstackincubator",
    repo: "agent-skills",
    rawUrl:
      "https://raw.githubusercontent.com/callstackincubator/agent-skills/main/skills/react-native-best-practices/SKILL.md",
    githubUrl:
      "https://github.com/callstackincubator/agent-skills/blob/main/skills/react-native-best-practices/SKILL.md",
    files: ["POWER.md"],
    name: "react-native-best-practices",
    topics: ["react-native", "performance", "frontend"],
    description:
      "React Native performance optimization guidelines for FPS, TTI, bundle size, memory leaks, re-renders, and animations.",
  },
  {
    slug: "threejs-animation",
    user: "cloudai-x",
    repo: "threejs-skills",
    rawUrl:
      "https://raw.githubusercontent.com/CloudAI-X/threejs-skills/main/skills/threejs-animation/SKILL.md",
    githubUrl:
      "https://github.com/CloudAI-X/threejs-skills/blob/main/skills/threejs-animation/SKILL.md",
    name: "threejs-animation",
    topics: ["threejs", "motion", "frontend"],
    description:
      "Three.js animation guidance for keyframes, skeletal animation, morph targets, and animation blending.",
  },
  {
    slug: "threejs-fundamentals",
    user: "cloudai-x",
    repo: "threejs-skills",
    rawUrl:
      "https://raw.githubusercontent.com/CloudAI-X/threejs-skills/main/skills/threejs-fundamentals/SKILL.md",
    githubUrl:
      "https://github.com/CloudAI-X/threejs-skills/blob/main/skills/threejs-fundamentals/SKILL.md",
    name: "threejs-fundamentals",
    topics: ["threejs", "interaction", "frontend"],
    description:
      "Three.js scene setup guidance for cameras, renderer configuration, object hierarchy, and transforms.",
  },
  {
    slug: "threejs-geometry",
    user: "cloudai-x",
    repo: "threejs-skills",
    rawUrl:
      "https://raw.githubusercontent.com/CloudAI-X/threejs-skills/main/skills/threejs-geometry/SKILL.md",
    githubUrl:
      "https://github.com/CloudAI-X/threejs-skills/blob/main/skills/threejs-geometry/SKILL.md",
    name: "threejs-geometry",
    topics: ["threejs", "performance", "frontend"],
    description:
      "Three.js geometry patterns for built-in shapes, BufferGeometry, custom meshes, and instancing.",
  },
  {
    slug: "threejs-interaction",
    user: "cloudai-x",
    repo: "threejs-skills",
    rawUrl:
      "https://raw.githubusercontent.com/CloudAI-X/threejs-skills/main/skills/threejs-interaction/SKILL.md",
    githubUrl:
      "https://github.com/CloudAI-X/threejs-skills/blob/main/skills/threejs-interaction/SKILL.md",
    name: "threejs-interaction",
    topics: ["threejs", "interaction", "frontend"],
    description:
      "Three.js interaction patterns for raycasting, controls, pointer input, and object selection.",
  },
  {
    slug: "threejs-lighting",
    user: "cloudai-x",
    repo: "threejs-skills",
    rawUrl:
      "https://raw.githubusercontent.com/CloudAI-X/threejs-skills/main/skills/threejs-lighting/SKILL.md",
    githubUrl:
      "https://github.com/CloudAI-X/threejs-skills/blob/main/skills/threejs-lighting/SKILL.md",
    name: "threejs-lighting",
    topics: ["threejs", "visual", "frontend"],
    description:
      "Three.js lighting guidance for light types, shadows, environment lighting, and performance tuning.",
  },
  {
    slug: "threejs-loaders",
    user: "cloudai-x",
    repo: "threejs-skills",
    rawUrl:
      "https://raw.githubusercontent.com/CloudAI-X/threejs-skills/main/skills/threejs-loaders/SKILL.md",
    githubUrl:
      "https://github.com/CloudAI-X/threejs-skills/blob/main/skills/threejs-loaders/SKILL.md",
    name: "threejs-loaders",
    topics: ["threejs", "tooling", "performance"],
    description:
      "Three.js asset loading patterns for GLTF, textures, HDR assets, async loading, and progress handling.",
  },
  {
    slug: "threejs-materials",
    user: "cloudai-x",
    repo: "threejs-skills",
    rawUrl:
      "https://raw.githubusercontent.com/CloudAI-X/threejs-skills/main/skills/threejs-materials/SKILL.md",
    githubUrl:
      "https://github.com/CloudAI-X/threejs-skills/blob/main/skills/threejs-materials/SKILL.md",
    name: "threejs-materials",
    topics: ["threejs", "visual", "frontend"],
    description:
      "Three.js material guidance for PBR, classic materials, shader materials, and material optimization.",
  },
  {
    slug: "threejs-postprocessing",
    user: "cloudai-x",
    repo: "threejs-skills",
    rawUrl:
      "https://raw.githubusercontent.com/CloudAI-X/threejs-skills/main/skills/threejs-postprocessing/SKILL.md",
    githubUrl:
      "https://github.com/CloudAI-X/threejs-skills/blob/main/skills/threejs-postprocessing/SKILL.md",
    name: "threejs-postprocessing",
    topics: ["threejs", "visual", "performance"],
    description:
      "Three.js post-processing techniques with EffectComposer, bloom, depth of field, and screen-space effects.",
  },
  {
    slug: "threejs-shaders",
    user: "cloudai-x",
    repo: "threejs-skills",
    rawUrl:
      "https://raw.githubusercontent.com/CloudAI-X/threejs-skills/main/skills/threejs-shaders/SKILL.md",
    githubUrl:
      "https://github.com/CloudAI-X/threejs-skills/blob/main/skills/threejs-shaders/SKILL.md",
    name: "threejs-shaders",
    topics: ["threejs", "visual", "frontend"],
    description:
      "Three.js shader guidance for GLSL, ShaderMaterial, uniforms, and custom vertex and fragment effects.",
  },
  {
    slug: "threejs-textures",
    user: "cloudai-x",
    repo: "threejs-skills",
    rawUrl:
      "https://raw.githubusercontent.com/CloudAI-X/threejs-skills/main/skills/threejs-textures/SKILL.md",
    githubUrl:
      "https://github.com/CloudAI-X/threejs-skills/blob/main/skills/threejs-textures/SKILL.md",
    name: "threejs-textures",
    topics: ["threejs", "visual", "frontend"],
    description:
      "Three.js texture workflows for maps, UV mapping, environment maps, and texture configuration.",
  },
  {
    slug: "ui-ux-pro-max",
    user: "nextlevelbuilder",
    repo: "ui-ux-pro-max-skill",
    rawUrl:
      "https://raw.githubusercontent.com/nextlevelbuilder/ui-ux-pro-max-skill/main/.claude/skills/ui-ux-pro-max/SKILL.md",
    githubUrl:
      "https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/main/.claude/skills/ui-ux-pro-max/SKILL.md",
    name: "ui-ux-pro-max",
    topics: ["visual", "systems", "frontend"],
    description:
      "Comprehensive UI/UX design intelligence with 50+ styles, 97 palettes, and 9 technology stacks for building professional interfaces.",
  },
  {
    slug: "interaction-design",
    user: "wshobson",
    repo: "agents",
    rawUrl:
      "https://raw.githubusercontent.com/wshobson/agents/main/plugins/ui-design/skills/interaction-design/SKILL.md",
    githubUrl:
      "https://github.com/wshobson/agents/blob/main/plugins/ui-design/skills/interaction-design/SKILL.md",
    name: "interaction-design",
    topics: ["interaction", "motion", "visual"],
    description:
      "Design and implement microinteractions, motion design, transitions, and user feedback patterns for delightful user experiences.",
  },
  {
    slug: "swiftui-ui-patterns",
    user: "dimillian",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/dimillian/skills/main/swiftui-ui-patterns/SKILL.md",
    githubUrl:
      "https://github.com/dimillian/skills/blob/main/swiftui-ui-patterns/SKILL.md",
    name: "swiftui-ui-patterns",
    topics: ["swiftui", "interaction", "systems"],
    description:
      "Best practices and example-driven guidance for building SwiftUI views and components. Includes tab architecture and screen composition.",
  },
  {
    slug: "interface-design",
    user: "Dammyjay93",
    repo: "interface-design",
    rawUrl:
      "https://raw.githubusercontent.com/Dammyjay93/interface-design/main/.claude/skills/interface-design/SKILL.md",
    githubUrl:
      "https://github.com/Dammyjay93/interface-design/blob/main/.claude/skills/interface-design/SKILL.md",
    name: "interface-design",
    topics: ["visual", "systems", "interaction"],
    description:
      "Specialized skill for interface design: dashboards, admin panels, and SaaS apps. Focused on craft and consistency.",
  },
  {
    slug: "wcag-audit-patterns",
    user: "wshobson",
    repo: "agents",
    rawUrl:
      "https://raw.githubusercontent.com/wshobson/agents/main/plugins/accessibility-compliance/skills/wcag-audit-patterns/SKILL.md",
    githubUrl:
      "https://github.com/wshobson/agents/blob/main/plugins/accessibility-compliance/skills/wcag-audit-patterns/SKILL.md",
    name: "wcag-audit-patterns",
    topics: ["accessibility", "testing", "frontend"],
    description:
      "Conduct WCAG 2.2 accessibility audits with automated testing, manual verification, and remediation guidance. Use when auditing websites for accessibility, fixing WCAG violations, or implementing accessible design patterns.",
  },
  {
    slug: "canvas-design",
    user: "anthropics",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/anthropics/skills/main/skills/canvas-design/SKILL.md",
    githubUrl:
      "https://github.com/anthropics/skills/blob/main/skills/canvas-design/SKILL.md",
    name: "canvas-design",
    topics: ["visual", "interaction", "frontend"],
    description:
      "Create original visual designs and art on digital canvases using design philosophy, focusing on form, space, and color.",
  },
  {
    slug: "pdf",
    user: "anthropics",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/anthropics/skills/main/skills/pdf/SKILL.md",
    githubUrl:
      "https://github.com/anthropics/skills/blob/main/skills/pdf/SKILL.md",
    name: "pdf",
    topics: ["tooling"],
    files: ["forms.md", "reference.md"],
    description:
      "Use this skill whenever the user wants to do anything with PDF files. This includes reading or extracting text/tables from PDFs, combining or merging multiple PDFs into one, splitting PDFs apart, rotating pages, adding watermarks, creating new PDFs, filling PDF forms, encrypting/decrypting PDFs, extracting images, and OCR on scanned PDFs to make them searchable. If the user mentions a .pdf file or asks to produce one, use this skill.",
  },
  {
    slug: "antfu",
    user: "antfu",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/antfu/skills/main/skills/antfu/SKILL.md",
    githubUrl:
      "https://github.com/antfu/skills/blob/main/skills/antfu/SKILL.md",
    name: "antfu",
    topics: ["tooling", "frontend", "performance"],
    description:
      "Anthony Fu's opinionated tooling and conventions for JavaScript/TypeScript projects.",
  },
  {
    slug: "nuxt",
    user: "antfu",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/antfu/skills/main/skills/nuxt/SKILL.md",
    githubUrl: "https://github.com/antfu/skills/blob/main/skills/nuxt/SKILL.md",
    files: ["GENERATION.md"],
    name: "nuxt",
    topics: ["nuxt", "frontend", "performance", "frameworks"],
    description:
      "Nuxt full-stack Vue framework guidance for SSR, auto-imports, file-based routing, and server routes.",
  },
  {
    slug: "pinia",
    user: "antfu",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/antfu/skills/main/skills/pinia/SKILL.md",
    githubUrl:
      "https://github.com/antfu/skills/blob/main/skills/pinia/SKILL.md",
    files: ["GENERATION.md"],
    name: "pinia",
    topics: ["vue", "systems", "frontend"],
    description:
      "Pinia state management best practices for type-safe Vue stores, getters, and actions.",
  },
  {
    slug: "pnpm",
    user: "antfu",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/antfu/skills/main/skills/pnpm/SKILL.md",
    githubUrl: "https://github.com/antfu/skills/blob/main/skills/pnpm/SKILL.md",
    files: ["GENERATION.md"],
    name: "pnpm",
    topics: ["tooling", "frontend", "performance"],
    description:
      "pnpm package manager guidance for strict dependency resolution, workspaces, catalogs, patches, and overrides.",
  },
  {
    slug: "slidev",
    user: "slidevjs",
    repo: "slidev",
    rawUrl:
      "https://raw.githubusercontent.com/slidevjs/slidev/main/skills/slidev/SKILL.md",
    githubUrl:
      "https://github.com/slidevjs/slidev/blob/main/skills/slidev/SKILL.md",
    name: "slidev",
    topics: ["video", "visual", "frontend"],
    description:
      "Create developer slide decks with Slidev using Markdown, Vue components, code highlighting, and animations.",
  },
  {
    slug: "tsdown",
    user: "rolldown",
    repo: "tsdown",
    rawUrl:
      "https://raw.githubusercontent.com/rolldown/tsdown/main/skills/tsdown/SKILL.md",
    githubUrl:
      "https://github.com/rolldown/tsdown/blob/main/skills/tsdown/SKILL.md",
    name: "tsdown",
    topics: ["tooling", "performance", "frontend"],
    description:
      "Bundle TypeScript and JavaScript libraries with tsdown, including declarations and multi-format builds.",
  },
  {
    slug: "turborepo",
    user: "vercel",
    repo: "turborepo",
    rawUrl:
      "https://raw.githubusercontent.com/vercel/turborepo/main/skills/turborepo/SKILL.md",
    githubUrl:
      "https://github.com/vercel/turborepo/blob/main/skills/turborepo/SKILL.md",
    name: "turborepo",
    topics: ["tooling", "performance", "frontend"],
    description:
      "Turborepo monorepo build system guidance for pipelines, caching, filtering, CI, and package boundaries.",
  },
  {
    slug: "unocss",
    user: "antfu",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/antfu/skills/main/skills/unocss/SKILL.md",
    githubUrl:
      "https://github.com/antfu/skills/blob/main/skills/unocss/SKILL.md",
    files: ["GENERATION.md"],
    name: "unocss",
    topics: ["tooling", "visual", "frontend"],
    description:
      "UnoCSS atomic CSS engine guidance for rules, shortcuts, and presets like Wind, Icons, and Attributify.",
  },
  {
    slug: "vite",
    user: "antfu",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/antfu/skills/main/skills/vite/SKILL.md",
    githubUrl: "https://github.com/antfu/skills/blob/main/skills/vite/SKILL.md",
    files: ["GENERATION.md"],
    name: "vite",
    topics: ["tooling", "performance", "frontend"],
    description:
      "Vite configuration and plugin guidance, including SSR and Vite 8 Rolldown migration patterns.",
  },
  {
    slug: "vitepress",
    user: "antfu",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/antfu/skills/main/skills/vitepress/SKILL.md",
    githubUrl:
      "https://github.com/antfu/skills/blob/main/skills/vitepress/SKILL.md",
    files: ["GENERATION.md"],
    name: "vitepress",
    topics: ["nuxt", "tooling", "frontend"],
    description:
      "VitePress documentation site guidance for configuration, theming, and Markdown plus Vue content.",
  },
  {
    slug: "vitest",
    user: "antfu",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/antfu/skills/main/skills/vitest/SKILL.md",
    githubUrl:
      "https://github.com/antfu/skills/blob/main/skills/vitest/SKILL.md",
    files: ["GENERATION.md"],
    name: "vitest",
    topics: ["testing", "tooling", "frontend"],
    description:
      "Vitest testing best practices for unit tests, mocking, coverage, fixtures, and test filtering.",
  },
  {
    slug: "vue",
    user: "antfu",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/antfu/skills/main/skills/vue/SKILL.md",
    githubUrl: "https://github.com/antfu/skills/blob/main/skills/vue/SKILL.md",
    files: ["GENERATION.md"],
    name: "vue",
    topics: ["vue", "interaction", "frontend"],
    description:
      "Vue 3 Composition API and reactivity guidance for SFCs, script setup macros, and built-in components.",
  },
  {
    slug: "vueuse-functions",
    user: "vueuse",
    repo: "vueuse",
    rawUrl:
      "https://raw.githubusercontent.com/vueuse/vueuse/main/skills/vueuse-functions/SKILL.md",
    githubUrl:
      "https://github.com/vueuse/vueuse/blob/main/skills/vueuse-functions/SKILL.md",
    name: "vueuse-functions",
    topics: ["vue", "tooling", "frontend"],
    description:
      "Apply VueUse composables to build concise, maintainable Vue and Nuxt features.",
  },
  {
    slug: "design-lab",
    user: "0xdesign",
    repo: "design-plugin",
    rawUrl:
      "https://raw.githubusercontent.com/0xdesign/design-plugin/main/design-and-refine/skills/design-lab/SKILL.md",
    githubUrl:
      "https://github.com/0xdesign/design-plugin/blob/main/design-and-refine/skills/design-lab/SKILL.md",
    files: ["DESIGN_PRINCIPLES.md"],
    name: "design-lab",
    topics: ["visual", "interaction", "systems"],
    description:
      "Interactive design exploration workflow: conduct interviews, generate variants, and refine UI designs through feedback.",
  },
  {
    slug: "make-interfaces-feel-better",
    user: "jakubkrehel",
    repo: "make-interfaces-feel-better",
    rawUrl:
      "https://raw.githubusercontent.com/jakubkrehel/make-interfaces-feel-better/main/skills/make-interfaces-feel-better/SKILL.md",
    githubUrl:
      "https://github.com/jakubkrehel/make-interfaces-feel-better/blob/main/skills/make-interfaces-feel-better/SKILL.md",
    files: [
      "animations.md",
      "icons.md",
      "performance.md",
      "surfaces.md",
      "typography.md",
    ],
    name: "make-interfaces-feel-better",
    topics: ["craft", "interaction", "visual"],
    description:
      "Design engineering principles for making interfaces feel polished, with focus on micro-interactions, typography, and visual details.",
  },
  {
    slug: "oklch-skill",
    user: "jakubkrehel",
    repo: "oklch-skill",
    rawUrl:
      "https://raw.githubusercontent.com/jakubkrehel/oklch-skill/main/skills/oklch-skill/SKILL.md",
    githubUrl:
      "https://github.com/jakubkrehel/oklch-skill/blob/main/skills/oklch-skill/SKILL.md",
    files: [
      "accessibility-contrast.md",
      "color-conversion.md",
      "gamut-and-tailwind.md",
      "palette-generation.md",
    ],
    name: "oklch-skill",
    topics: ["color", "accessibility", "systems"],
    description:
      "Practical OKLCH color workflow skill for building consistent, accessible, and tunable color systems in modern UIs.",
  },
  {
    slug: "better-ui",
    user: "jakubkrehel",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/jakubkrehel/skills/main/skills/better-ui/SKILL.md",
    githubUrl:
      "https://github.com/jakubkrehel/skills/blob/main/skills/better-ui/SKILL.md",
    files: [
      "animations.md",
      "enter-exit.md",
      "icon-transitions.md",
      "icons.md",
      "performance.md",
      "surfaces.md",
    ],
    name: "better-ui",
    topics: ["visual", "interaction", "motion"],
    description:
      'Design engineering principles for making interfaces feel polished. Use when building UI components, reviewing frontend code, implementing animations, hover states, shadows, borders, micro-interactions, enter/exit animations, or any visual detail work. Triggers on UI polish, design details, "make it feel better", "feels off", stagger animations, border radius, optical alignment, image outlines, box shadows.',
  },
  {
    slug: "better-colors",
    user: "jakubkrehel",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/jakubkrehel/skills/main/skills/better-colors/SKILL.md",
    githubUrl:
      "https://github.com/jakubkrehel/skills/blob/main/skills/better-colors/SKILL.md",
    files: [
      "color-formats.md",
      "color-usage.md",
      "contrast.md",
      "palette-generation.md",
      "palette-structure.md",
      "token-naming.md",
    ],
    name: "better-colors",
    topics: ["color", "accessibility", "systems"],
    description:
      "OKLCH color space for web projects. Convert hex/rgb/hsl to oklch, generate palettes, check contrast, handle gamut boundaries, and theme with Tailwind v4. Triggers on oklch, color conversion, palette generation, contrast ratio, gamut, display p3, design tokens, hue drift, chroma, dark mode colors.",
  },
  {
    slug: "better-typography",
    user: "jakubkrehel",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/jakubkrehel/skills/main/skills/better-typography/SKILL.md",
    githubUrl:
      "https://github.com/jakubkrehel/skills/blob/main/skills/better-typography/SKILL.md",
    files: [
      "choosing-fonts.md",
      "css-cheat-sheet.md",
      "details-and-accessibility.md",
      "spacing-and-sizing.md",
      "variable-fonts-and-opentype.md",
      "wrapping-and-punctuation.md",
    ],
    name: "better-typography",
    topics: ["typography", "visual", "accessibility"],
    description:
      "Web typography from choosing fonts to spacing, wrapping and accessibility. Use when picking or pairing typefaces, configuring variable fonts or OpenType features, setting up a type scale, styling text in components, truncating text, styling underlines, selection, placeholders or carets, or reviewing frontend code for typography. Triggers on typography, fonts, font formats, woff2, variable fonts, font-weight, opentype, font-feature-settings, letter-spacing, line-height, type scale, tabular numbers, text-wrap, truncation, line clamp, underlines, text-decoration, text selection, iOS input zoom, font smoothing, text contrast, measure, line length, text-box, smart punctuation, drop cap.",
  },
  {
    slug: "budge",
    user: "millionco",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/millionco/skills/main/skills/budge/SKILL.md",
    githubUrl:
      "https://github.com/millionco/skills/blob/main/skills/budge/SKILL.md",
    name: "budge",
    topics: ["visual", "tooling", "frontend"],
    description:
      "Use when making single-property CSS or Tailwind visual changes in Next.js App Router projects. Presents a floating control widget for live tuning before persisting.",
  },
  {
    slug: "react-doctor",
    user: "millionco",
    repo: "react-doctor",
    rawUrl:
      "https://raw.githubusercontent.com/millionco/react-doctor/main/skills/react-doctor/SKILL.md",
    githubUrl:
      "https://github.com/millionco/react-doctor/blob/main/skills/react-doctor/SKILL.md",
    name: "react-doctor",
    topics: ["testing", "performance", "frontend"],
    description:
      "Run React Doctor to detect regressions in security, performance, correctness, and architecture, with score-based quality checks.",
  },
  {
    slug: "improve-react",
    user: "millionco",
    repo: "react-doctor",
    rawUrl:
      "https://raw.githubusercontent.com/millionco/react-doctor/main/skills/improve-react/SKILL.md",
    githubUrl:
      "https://github.com/millionco/react-doctor/blob/main/skills/improve-react/SKILL.md",
    files: ["AUDIT.md", "PLAN-TEMPLATE.md"],
    name: "improve-react",
    topics: ["code-quality", "performance", "architecture", "frontend"],
    description:
      "Survey a React codebase using React Doctor's findings, then produce prioritized audits and self-contained implementation plans without modifying source code.",
  },
  {
    slug: "improve-ui",
    user: "ibelick",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/ibelick/skills/main/skills/improve-ui/SKILL.md",
    githubUrl:
      "https://github.com/ibelick/skills/blob/main/skills/improve-ui/SKILL.md",
    name: "improve-ui",
    topics: ["visual", "systems", "frontend"],
    description:
      "Audit an existing product surface against its own design evidence, identify verified UI problems, and write self-contained implementation plans for another agent without modifying product source.",
  },
  {
    slug: "rams",
    user: "rams-design",
    repo: "rams-plugin",
    rawUrl: "https://www.rams.ai/rams.md",
    githubUrl:
      "https://github.com/rams-design/rams-plugin/blob/master/skills/rams/SKILL.md",
    name: "rams",
    topics: ["craft", "accessibility", "visual", "code-quality"],
    description:
      "Design review for UI code. Reviews React, Vue, Svelte, CSS, and SwiftUI for accessibility, typography, spacing, color, and component quality, with severity-rated findings, concrete fixes, and a 0-100 score.",
  },
  {
    slug: "bencium-innovative-ux-designer",
    user: "bencium",
    repo: "bencium-marketplace",
    rawUrl:
      "https://raw.githubusercontent.com/bencium/bencium-marketplace/main/bencium-innovative-ux-designer/skills/bencium-innovative-ux-designer/SKILL.md",
    githubUrl:
      "https://github.com/bencium/bencium-marketplace/blob/main/bencium-innovative-ux-designer/skills/bencium-innovative-ux-designer/SKILL.md",
    name: "bencium-innovative-ux-designer",
    topics: ["visual", "systems", "frontend"],
    description:
      "Create distinctive, production-grade frontend interfaces with high design quality. Use this skill when the user asks to build web components, pages, or applications. Generates creative, polished code that avoids generic AI aesthetics.",
  },
  {
    slug: "audit-and-fix",
    user: "AccessLint",
    repo: "claude-marketplace",
    rawUrl:
      "https://raw.githubusercontent.com/AccessLint/claude-marketplace/main/plugins/accesslint/skills/accessibility-audit/SKILL.md",
    githubUrl:
      "https://github.com/AccessLint/claude-marketplace/blob/main/plugins/accesslint/skills/accessibility-audit/SKILL.md",
    name: "audit-and-fix",
    topics: ["accessibility", "testing", "frontend"],
    description:
      "Accessibility auditing and remediation workflow that combines detection, prioritization, and practical fixes for WCAG issues.",
  },
  {
    slug: "contrast-checker",
    user: "AccessLint",
    repo: "claude-marketplace",
    rawUrl:
      "https://raw.githubusercontent.com/AccessLint/claude-marketplace/main/plugins/accesslint/skills/accessibility-inspect/SKILL.md",
    githubUrl:
      "https://github.com/AccessLint/claude-marketplace/blob/main/plugins/accesslint/skills/accessibility-inspect/SKILL.md",
    name: "contrast-checker",
    topics: ["accessibility", "testing", "color"],
    description:
      "Compatibility listing for contrast-checker installs from AccessLint's marketplace skill set.",
  },
  {
    slug: "link-purpose",
    user: "AccessLint",
    repo: "claude-marketplace",
    rawUrl:
      "https://raw.githubusercontent.com/AccessLint/claude-marketplace/main/plugins/accesslint/skills/accessibility-inspect/SKILL.md",
    githubUrl:
      "https://github.com/AccessLint/claude-marketplace/blob/main/plugins/accesslint/skills/accessibility-inspect/SKILL.md",
    name: "link-purpose",
    topics: ["accessibility", "testing", "interaction"],
    description:
      "Compatibility listing for link-purpose installs from AccessLint's marketplace skill set.",
  },
  {
    slug: "refactor",
    user: "AccessLint",
    repo: "claude-marketplace",
    rawUrl:
      "https://raw.githubusercontent.com/AccessLint/claude-marketplace/main/plugins/accesslint/skills/accessibility-fix/SKILL.md",
    githubUrl:
      "https://github.com/AccessLint/claude-marketplace/blob/main/plugins/accesslint/skills/accessibility-fix/SKILL.md",
    name: "refactor",
    topics: ["accessibility", "testing", "frontend"],
    description:
      "Compatibility listing for refactor installs from AccessLint's marketplace skill set.",
  },
  {
    slug: "use-of-color",
    user: "AccessLint",
    repo: "claude-marketplace",
    rawUrl:
      "https://raw.githubusercontent.com/AccessLint/claude-marketplace/main/plugins/accesslint/skills/accessibility-inspect/SKILL.md",
    githubUrl:
      "https://github.com/AccessLint/claude-marketplace/blob/main/plugins/accesslint/skills/accessibility-inspect/SKILL.md",
    name: "use-of-color",
    topics: ["accessibility", "color", "testing"],
    description:
      "Compatibility listing for use-of-color installs from AccessLint's marketplace skill set.",
  },
  {
    slug: "emil-design-eng",
    user: "emilkowalski",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/emilkowalski/skills/main/skills/emil-design-eng/SKILL.md",
    githubUrl:
      "https://github.com/emilkowalski/skills/blob/main/skills/emil-design-eng/SKILL.md",
    name: "emil-design-eng",
    topics: ["craft", "taste", "visual"],
    description:
      "Emil Kowalski's design-engineering philosophy for UI polish, components, animation, and production-ready frontend craft.",
  },
  {
    slug: "apple-design",
    user: "emilkowalski",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/emilkowalski/skills/main/skills/apple-design/SKILL.md",
    githubUrl:
      "https://github.com/emilkowalski/skills/blob/main/skills/apple-design/SKILL.md",
    name: "apple-design",
    topics: ["motion", "interaction", "visual"],
    description:
      "Apple's approach to interface design and fluid, physical motion, translated for the web. Use when building or reviewing gesture-driven UI, spring animations, drag/swipe/sheet interactions, momentum and interruptible transitions, translucent materials and depth, typography (optical sizing, tracking, leading), reduced-motion, or the design foundations (feedback, spatial consistency, restraint) behind Apple-style interfaces.",
  },
  {
    slug: "improve-animations",
    user: "emilkowalski",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/emilkowalski/skills/main/skills/improve-animations/SKILL.md",
    githubUrl:
      "https://github.com/emilkowalski/skills/blob/main/skills/improve-animations/SKILL.md",
    files: ["AUDIT.md", "PLAN-TEMPLATE.md"],
    name: "improve-animations",
    topics: ["motion", "performance", "testing"],
    description:
      "Survey a codebase's animation and motion code as a senior motion advisor, then produce prioritized audit and self-contained implementation plans. Read-only on source code - it plans improvements, it does not apply them. Use when the user asks to improve animations, audit motion, make an app feel better, or wants a roadmap of animation fixes rather than a review of a single diff.",
  },
  {
    slug: "animate-expo",
    user: "emilkowalski",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/emilkowalski/skills/main/skills/animate-expo/SKILL.md",
    githubUrl:
      "https://github.com/emilkowalski/skills/blob/main/skills/animate-expo/SKILL.md",
    files: ["RECIPES.md"],
    name: "animate-expo",
    topics: ["motion", "interaction", "frontend"],
    description:
      "Build animations in React Native and Expo, making the decisions in the order that determines whether they feel right — should it animate, which thread it runs on, which properties, spring or timing, how the gesture hands off, how it degrades. Writes the implementation with Reanimated, Gesture Handler, Expo Router and expo-haptics. Use when animating anything in an Expo app, adding gestures, sheets, screen transitions, press feedback or haptics, or fixing motion that stutters on device. For web animation use animate.",
  },
  {
    slug: "ask-sonner",
    user: "emilkowalski",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/emilkowalski/skills/main/skills/ask-sonner/SKILL.md",
    githubUrl:
      "https://github.com/emilkowalski/skills/blob/main/skills/ask-sonner/SKILL.md",
    files: ["API.md"],
    name: "ask-sonner",
    topics: ["frontend", "interaction", "tooling"],
    description:
      "Guide to Sonner, the React toast library — install and wire up the Toaster, pick the right toast() call, promise and loading toasts, updating, dismissing and persisting toasts, styling, theming and icons, positioning and multiple toasters. Use when working with Sonner or troubleshooting it — toasts that don't appear, appear twice, lose their styles, ignore Tailwind classes, sit behind a modal, or don't follow dark mode.",
  },
  {
    slug: "write-swift",
    user: "emilkowalski",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/emilkowalski/skills/main/skills/write-swift/SKILL.md",
    githubUrl:
      "https://github.com/emilkowalski/skills/blob/main/skills/write-swift/SKILL.md",
    name: "write-swift",
    topics: ["frontend", "code-quality", "architecture"],
    description:
      "How to write modern Swift well — modeling with value types, Swift 6 data-race safety and approachable concurrency (@concurrent, main-actor-by-default, actors, task groups), protocols and generics (some vs any), API design, performance and ARC, Swift Testing, macros, and the modern language features agents don't know about yet. Use when writing, reviewing, or migrating Swift, or when a concurrency error, a hang, a data race, a retain cycle, or a performance problem needs fixing.",
  },
  {
    slug: "web-clone",
    user: "Jane-xiaoer",
    repo: "claude-skill-web-clone",
    rawUrl:
      "https://raw.githubusercontent.com/Jane-xiaoer/claude-skill-web-clone/main/SKILL.md",
    githubUrl:
      "https://github.com/Jane-xiaoer/claude-skill-web-clone/blob/main/SKILL.md",
    name: "web-clone",
    topics: ["frontend", "architecture", "tooling"],
    description:
      "网站复刻 / 克隆方法论。Use when the user says to clone, reproduce, or recreate a website or WebGL/Canvas/Three.js effect. Covers source-first reconstruction, repo scaffolding, reverse engineering, implementation paths, and verification for static sites, content sites, and heavy front-end experiences.",
  },
  {
    slug: "frontend-slides",
    user: "zarazhangrui",
    repo: "frontend-slides",
    rawUrl:
      "https://raw.githubusercontent.com/zarazhangrui/frontend-slides/main/SKILL.md",
    githubUrl:
      "https://github.com/zarazhangrui/frontend-slides/blob/main/SKILL.md",
    name: "frontend-slides",
    topics: ["video", "visual", "frontend"],
    description:
      "Create animation-rich HTML presentations from scratch or convert PPT/PPTX files into polished web slides.",
  },
  {
    slug: "slide-wright",
    user: "arifszn",
    repo: "slide-wright",
    rawUrl:
      "https://raw.githubusercontent.com/arifszn/slide-wright/main/SKILL.md",
    githubUrl: "https://github.com/arifszn/slide-wright/blob/main/SKILL.md",
    name: "slide-wright",
    topics: ["video", "visual", "craft"],
    description:
      "Create beautiful, animated web presentations from a topic, rough notes, or an outline. Generates a custom theme and a short two-slide preview, then builds the full deck only once the user confirms the direction. Use when the user wants to make slides, a presentation, a talk deck, or a pitch deck.",
  },
  {
    slug: "shadcn",
    user: "shadcn-ui",
    repo: "ui",
    rawUrl:
      "https://raw.githubusercontent.com/shadcn-ui/ui/main/skills/shadcn/SKILL.md",
    githubUrl:
      "https://github.com/shadcn-ui/ui/blob/main/skills/shadcn/SKILL.md",
    files: [
      "cli.md",
      "customization.md",
      "design-system-page.md",
      "design-system.md",
      "mcp.md",
      "registry.md",
    ],
    name: "shadcn",
    topics: ["systems", "tooling", "frontend", "shadcn-ui-development"],
    description:
      "Project-aware shadcn/ui workflow for searching, adding, composing, and fixing components with correct patterns.",
  },
  {
    slug: "brutalist-skill",
    user: "Leonxlnx",
    repo: "taste-skill-classics",
    rawUrl:
      "https://raw.githubusercontent.com/Leonxlnx/taste-skill-classics/main/skills/brutalist-skill/SKILL.md",
    githubUrl:
      "https://github.com/Leonxlnx/taste-skill-classics/blob/main/skills/brutalist-skill/SKILL.md",
    name: "industrial-brutalist-ui",
    topics: ["taste", "visual", "interaction"],
    description:
      "Raw, mechanical interface direction mixing Swiss print structure with terminal-inspired brutalist aesthetics.",
  },
  {
    slug: "gpt-tasteskill",
    user: "Leonxlnx",
    repo: "taste-skill-classics",
    rawUrl:
      "https://raw.githubusercontent.com/Leonxlnx/taste-skill-classics/main/skills/gpt-tasteskill/SKILL.md",
    githubUrl:
      "https://github.com/Leonxlnx/taste-skill-classics/blob/main/skills/gpt-tasteskill/SKILL.md",
    name: "gpt-taste",
    topics: ["taste", "systems", "frontend"],
    description:
      "High-agency UX/UI skill with strict layout variance, typography, and GSAP motion engineering constraints.",
  },
  {
    slug: "minimalist-skill",
    user: "Leonxlnx",
    repo: "taste-skill-classics",
    rawUrl:
      "https://raw.githubusercontent.com/Leonxlnx/taste-skill-classics/main/skills/minimalist-skill/SKILL.md",
    githubUrl:
      "https://github.com/Leonxlnx/taste-skill-classics/blob/main/skills/minimalist-skill/SKILL.md",
    name: "minimalist-ui",
    topics: ["taste", "visual", "systems"],
    description:
      "Editorial minimal interfaces with monochrome palettes, typographic contrast, and restrained visuals.",
  },
  {
    slug: "soft-skill",
    user: "Leonxlnx",
    repo: "taste-skill-classics",
    rawUrl:
      "https://raw.githubusercontent.com/Leonxlnx/taste-skill-classics/main/skills/soft-skill/SKILL.md",
    githubUrl:
      "https://github.com/Leonxlnx/taste-skill-classics/blob/main/skills/soft-skill/SKILL.md",
    name: "high-end-visual-design",
    topics: ["taste", "craft", "visual"],
    description:
      "High-end visual design guidance for premium typography, spacing, depth, and animation systems.",
  },
  {
    slug: "stitch-skill",
    user: "Leonxlnx",
    repo: "taste-skill-classics",
    rawUrl:
      "https://raw.githubusercontent.com/Leonxlnx/taste-skill-classics/main/skills/stitch-skill/SKILL.md",
    githubUrl:
      "https://github.com/Leonxlnx/taste-skill-classics/blob/main/skills/stitch-skill/SKILL.md",
    files: ["DESIGN.md"],
    name: "stitch-design-taste",
    topics: ["systems", "tooling", "taste"],
    description:
      "Semantic design-system skill for Google Stitch with strict anti-generic UI generation rules.",
  },
  {
    slug: "taste-skill",
    user: "Leonxlnx",
    repo: "taste-skill",
    rawUrl:
      "https://raw.githubusercontent.com/Leonxlnx/taste-skill/main/skills/taste-skill/SKILL.md",
    githubUrl:
      "https://github.com/Leonxlnx/taste-skill/blob/main/skills/taste-skill/SKILL.md",
    name: "design-taste-frontend",
    topics: ["taste", "visual", "frontend"],
    description:
      "Senior UI/UX frontend skill that enforces anti-slop design decisions, motion quality, and architecture discipline.",
  },
  {
    slug: "adapt",
    user: "pbakaus",
    repo: "impeccable",
    rawUrl:
      "https://raw.githubusercontent.com/pbakaus/impeccable/main/skill/reference/adapt.md",
    githubUrl:
      "https://github.com/pbakaus/impeccable/blob/main/skill/reference/adapt.md",
    name: "adapt",
    topics: ["interaction", "systems", "frontend"],
    description:
      "Adapt designs across breakpoints, device contexts, and platform constraints with responsive interaction quality.",
  },
  {
    slug: "animate",
    user: "pbakaus",
    repo: "impeccable",
    rawUrl:
      "https://raw.githubusercontent.com/pbakaus/impeccable/main/skill/reference/animate.md",
    githubUrl:
      "https://github.com/pbakaus/impeccable/blob/main/skill/reference/animate.md",
    name: "animate",
    topics: ["motion", "interaction", "frontend"],
    description:
      "Enhance UX with purposeful animation and micro-interactions that support usability and delight.",
  },
  {
    slug: "audit",
    user: "pbakaus",
    repo: "impeccable",
    rawUrl:
      "https://raw.githubusercontent.com/pbakaus/impeccable/main/skill/reference/audit.md",
    githubUrl:
      "https://github.com/pbakaus/impeccable/blob/main/skill/reference/audit.md",
    name: "audit",
    topics: ["testing", "accessibility", "performance"],
    description:
      "Run technical UI quality audits across accessibility, performance, theming, responsive behavior, and anti-patterns.",
  },
  {
    slug: "bolder",
    user: "pbakaus",
    repo: "impeccable",
    rawUrl:
      "https://raw.githubusercontent.com/pbakaus/impeccable/main/skill/reference/bolder.md",
    githubUrl:
      "https://github.com/pbakaus/impeccable/blob/main/skill/reference/bolder.md",
    name: "bolder",
    topics: ["visual", "interaction", "taste"],
    description:
      "Increase visual impact and personality for interfaces that feel too safe, bland, or generic.",
  },
  {
    slug: "clarify",
    user: "pbakaus",
    repo: "impeccable",
    rawUrl:
      "https://raw.githubusercontent.com/pbakaus/impeccable/main/skill/reference/clarify.md",
    githubUrl:
      "https://github.com/pbakaus/impeccable/blob/main/skill/reference/clarify.md",
    name: "clarify",
    topics: ["interaction", "systems", "frontend"],
    description:
      "Improve labels, microcopy, and UX messaging so interface text is clearer and easier to act on.",
  },
  {
    slug: "colorize",
    user: "pbakaus",
    repo: "impeccable",
    rawUrl:
      "https://raw.githubusercontent.com/pbakaus/impeccable/main/skill/reference/colorize.md",
    githubUrl:
      "https://github.com/pbakaus/impeccable/blob/main/skill/reference/colorize.md",
    name: "colorize",
    topics: ["color", "visual", "systems"],
    description:
      "Introduce strategic color systems to interfaces that feel dull, monochrome, or visually flat.",
  },
  {
    slug: "critique",
    user: "pbakaus",
    repo: "impeccable",
    rawUrl:
      "https://raw.githubusercontent.com/pbakaus/impeccable/main/skill/reference/critique.md",
    githubUrl:
      "https://github.com/pbakaus/impeccable/blob/main/skill/reference/critique.md",
    name: "critique",
    topics: ["testing", "visual", "taste"],
    description:
      "Evaluate design quality with structured UX scoring, persona checks, and actionable remediation guidance.",
  },
  {
    slug: "delight",
    user: "pbakaus",
    repo: "impeccable",
    rawUrl:
      "https://raw.githubusercontent.com/pbakaus/impeccable/main/skill/reference/delight.md",
    githubUrl:
      "https://github.com/pbakaus/impeccable/blob/main/skill/reference/delight.md",
    name: "delight",
    topics: ["interaction", "motion", "taste"],
    description:
      "Add personality and memorable moments through thoughtful interaction details and emotional UX touches.",
  },
  {
    slug: "distill",
    user: "pbakaus",
    repo: "impeccable",
    rawUrl:
      "https://raw.githubusercontent.com/pbakaus/impeccable/main/skill/reference/distill.md",
    githubUrl:
      "https://github.com/pbakaus/impeccable/blob/main/skill/reference/distill.md",
    name: "distill",
    topics: ["systems", "interaction", "craft"],
    description:
      "Simplify noisy interfaces by removing non-essential complexity and restoring clear visual focus.",
  },
  {
    slug: "harden",
    user: "pbakaus",
    repo: "impeccable",
    rawUrl:
      "https://raw.githubusercontent.com/pbakaus/impeccable/main/skill/reference/harden.md",
    githubUrl:
      "https://github.com/pbakaus/impeccable/blob/main/skill/reference/harden.md",
    name: "harden",
    topics: ["testing", "systems", "frontend"],
    description:
      "Make interfaces production-ready with robust empty states, edge cases, errors, onboarding, and i18n resilience.",
  },
  {
    slug: "impeccable",
    user: "pbakaus",
    repo: "impeccable",
    rawUrl:
      "https://raw.githubusercontent.com/pbakaus/impeccable/main/skill/SKILL.src.md",
    githubUrl:
      "https://github.com/pbakaus/impeccable/blob/main/skill/SKILL.src.md",
    name: "impeccable",
    topics: ["craft", "visual", "systems"],
    description:
      "Flagship design skill for production-grade, anti-generic frontend interfaces with strong craft and consistency.",
  },
  {
    slug: "layout",
    user: "pbakaus",
    repo: "impeccable",
    rawUrl:
      "https://raw.githubusercontent.com/pbakaus/impeccable/main/skill/reference/layout.md",
    githubUrl:
      "https://github.com/pbakaus/impeccable/blob/main/skill/reference/layout.md",
    name: "layout",
    topics: ["craft", "systems", "visual"],
    description:
      "Fix spacing, composition, and hierarchy rhythm when UI layout feels crowded, flat, or misaligned.",
  },
  {
    slug: "optimize",
    user: "pbakaus",
    repo: "impeccable",
    rawUrl:
      "https://raw.githubusercontent.com/pbakaus/impeccable/main/skill/reference/optimize.md",
    githubUrl:
      "https://github.com/pbakaus/impeccable/blob/main/skill/reference/optimize.md",
    name: "optimize",
    topics: ["performance", "frontend", "testing"],
    description:
      "Diagnose and improve interface performance across rendering, motion smoothness, assets, and load speed.",
  },
  {
    slug: "overdrive",
    user: "pbakaus",
    repo: "impeccable",
    rawUrl:
      "https://raw.githubusercontent.com/pbakaus/impeccable/main/skill/reference/overdrive.md",
    githubUrl:
      "https://github.com/pbakaus/impeccable/blob/main/skill/reference/overdrive.md",
    name: "overdrive",
    topics: ["motion", "visual", "taste"],
    description:
      "Push interfaces into high-impact territory with advanced animation, shaders, and ambitious interaction systems.",
  },
  {
    slug: "polish",
    user: "pbakaus",
    repo: "impeccable",
    rawUrl:
      "https://raw.githubusercontent.com/pbakaus/impeccable/main/skill/reference/polish.md",
    githubUrl:
      "https://github.com/pbakaus/impeccable/blob/main/skill/reference/polish.md",
    name: "polish",
    topics: ["craft", "visual", "systems"],
    description:
      "Final quality pass for spacing, alignment, and consistency to prepare UI for launch.",
  },
  {
    slug: "quieter",
    user: "pbakaus",
    repo: "impeccable",
    rawUrl:
      "https://raw.githubusercontent.com/pbakaus/impeccable/main/skill/reference/quieter.md",
    githubUrl:
      "https://github.com/pbakaus/impeccable/blob/main/skill/reference/quieter.md",
    name: "quieter",
    topics: ["visual", "systems", "craft"],
    description:
      "Tone down overly intense designs while keeping quality high and preserving hierarchy.",
  },
  {
    slug: "shape",
    user: "pbakaus",
    repo: "impeccable",
    rawUrl:
      "https://raw.githubusercontent.com/pbakaus/impeccable/main/skill/reference/shape.md",
    githubUrl:
      "https://github.com/pbakaus/impeccable/blob/main/skill/reference/shape.md",
    name: "shape",
    topics: ["interaction", "systems", "architecture"],
    description:
      "Plan feature UX before coding via a structured design interview that produces an actionable design brief.",
  },
  {
    slug: "typeset",
    user: "pbakaus",
    repo: "impeccable",
    rawUrl:
      "https://raw.githubusercontent.com/pbakaus/impeccable/main/skill/reference/typeset.md",
    githubUrl:
      "https://github.com/pbakaus/impeccable/blob/main/skill/reference/typeset.md",
    name: "typeset",
    topics: ["typography", "craft", "visual"],
    description:
      "Improve typography systems, hierarchy, readability, and text cadence for more intentional interfaces.",
  },
  {
    slug: "transitions-dev",
    user: "Jakubantalik",
    repo: "transitions.dev",
    rawUrl:
      "https://raw.githubusercontent.com/Jakubantalik/transitions.dev/main/skills/transitions-dev/SKILL.md",
    githubUrl:
      "https://github.com/Jakubantalik/transitions.dev/blob/main/skills/transitions-dev/SKILL.md",
    files: [
      "01-card-resize.md",
      "02-number-pop-in.md",
      "03-notification-badge.md",
      "04-text-states-swap.md",
      "05-menu-dropdown.md",
      "06-modal.md",
      "07-panel-reveal.md",
      "08-page-side-by-side.md",
      "09-icon-swap.md",
      "10-success-check.md",
      "11-avatar-group-hover.md",
      "12-error-state-shake.md",
      "13-input-clear-dissolve.md",
      "14-skeleton-reveal.md",
      "15-shimmer-text.md",
      "16-tabs-sliding.md",
      "17-tooltip.md",
      "18-texts-reveal.md",
      "19-card-tilt.md",
      "20-plus-menu-morph.md",
      "21-accordion.md",
      "22-toast.md",
      "23-like-button.md",
      "24-learn-more-hover.md",
      "25-checkbox-check.md",
      "26-spinning-counter.md",
      "27-toggle.md",
      "28-thinking-states.md",
      "29-reasoning-stream.md",
      "30-streaming-text.md",
      "31-matrix-loader.md",
      "32-banner-stacking.md",
      "33-text-morph.md",
      "34-text-swap-soft.md",
      "35-donut-chart.md",
    ],
    name: "transitions-dev",
    topics: ["motion", "interaction", "frontend"],
    description:
      'Production-ready CSS transitions for web apps. Use when implementing notification badges, dropdowns, modals, panel reveals, page transitions, card resizes, number pop-ins, text swaps, icon swaps, success checks, avatar group hovers, error state shakes, search/input clear, skeleton loaders, shimmer text, sliding tabs, tooltips, staggered text reveals, card hover tilt, plus-to-menu morph, accordions, toasts, like buttons, learn-more hovers, checkbox checks, spinning counters, toggles, AI thinking states, reasoning streams, streaming text, matrix dot loaders, or banner stacking. Triggers on "add a transition", "animate the dropdown", "make the modal open smoothly", "swap icon", "page slide", "stagger animation", "open / close transition", "make it animate", "fade between", "success animation", "form error", "shake on invalid", "hover lift", "avatar stack hover", "clear the search", "skeleton loader", "loading shimmer", "shimmer text", "sliding tabs", "segmented control", "tooltip", "reveal text", "tilt card", "3D hover tilt", "cursor glare", "plus to menu", "FAB morph", "accordion", "collapsible", "expand / collapse", "disclosure", "toast", "snackbar", "like button", "heart animation", "learn more arrow", "checkbox", "check animation", "spinning counter", "odometer", "slot machine digits", "toggle", "switch", "thinking states", "AI status line", "agent reasoning", "reasoning stream", "streaming text", "stream words in", "matrix loader", "dot loader", "banner stack", "stacked toasts". Also "motion tokens", "scan for ad-hoc transitions", "replace hardcoded durations with motion tokens", "tokenize my animations", and the commands transitions reveal, transitions review, transitions apply, transitions refine.',
  },
  {
    slug: "daisyui",
    user: "saadeghi",
    repo: "daisyui",
    rawUrl:
      "https://raw.githubusercontent.com/saadeghi/daisyui/master/skills/daisyui/SKILL.md",
    githubUrl:
      "https://github.com/saadeghi/daisyui/blob/master/skills/daisyui/SKILL.md",
    name: "daisyui",
    topics: ["visual", "tooling", "frontend"],
    description:
      "Official daisyUI component library skill, providing docs, class names, examples and code examples to generate better daisyUI code.",
  },
  {
    slug: "compact-landing",
    user: "Danilaa1",
    repo: "compact-landing-skill",
    rawUrl:
      "https://raw.githubusercontent.com/Danilaa1/compact-landing-skill/main/skills/compact-landing/SKILL.md",
    githubUrl:
      "https://github.com/Danilaa1/compact-landing-skill/blob/main/skills/compact-landing/SKILL.md",
    name: "compact-landing",
    topics: ["visual", "craft", "typography", "frontend"],
    description:
      "Build compact premium landing pages with clear CTA hierarchy, quiet typography, and minimal visual noise.",
  },
  {
    slug: "text-to-lottie",
    user: "diffusionstudio",
    repo: "lottie",
    rawUrl:
      "https://raw.githubusercontent.com/diffusionstudio/lottie/main/skills/text-to-lottie/SKILL.md",
    githubUrl:
      "https://github.com/diffusionstudio/lottie/blob/main/skills/text-to-lottie/SKILL.md",
    name: "text-to-lottie",
    topics: ["motion", "visual", "frontend"],
    description:
      "Turn text prompts into polished Lottie animations for motion-heavy UI work.",
  },
  {
    slug: "brag",
    user: "latent-spaces",
    repo: "brag",
    rawUrl:
      "https://raw.githubusercontent.com/latent-spaces/brag/main/skills/brag/SKILL.md",
    githubUrl:
      "https://github.com/latent-spaces/brag/blob/main/skills/brag/SKILL.md",
    files: ["slim.md"],
    name: "brag",
    topics: ["video", "motion", "frontend"],
    description:
      "Turn a finished project into a short shareable launch video with motion, music, and copy.",
  },
  {
    slug: "build-primitive",
    user: "PrototyperAI",
    repo: "prototyper-ui",
    rawUrl:
      "https://raw.githubusercontent.com/PrototyperAI/prototyper-ui/main/apps/docs/skill/build-primitive/SKILL.md",
    githubUrl:
      "https://github.com/PrototyperAI/prototyper-ui/blob/main/apps/docs/skill/build-primitive/SKILL.md",
    name: "build-primitive",
    topics: ["accessibility", "interaction", "systems", "testing", "frontend"],
    description:
      "Build foundational UI primitives from scratch with strong ARIA, keyboard, focus, and state handling.",
  },
  {
    slug: "animation-vocabulary",
    user: "emilkowalski",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/emilkowalski/skills/main/skills/animation-vocabulary/SKILL.md",
    githubUrl:
      "https://github.com/emilkowalski/skills/blob/main/skills/animation-vocabulary/SKILL.md",
    name: "animation-vocabulary",
    topics: ["motion", "visual", "craft"],
    description:
      "Sharpen motion language so animation choices feel deliberate and consistent.",
  },
  {
    slug: "refine-live",
    user: "Jakubantalik",
    repo: "transitions.dev",
    rawUrl:
      "https://raw.githubusercontent.com/Jakubantalik/transitions.dev/main/refine/.agents/skills/refine-live/SKILL.md",
    githubUrl:
      "https://github.com/Jakubantalik/transitions.dev/blob/main/refine/.agents/skills/refine-live/SKILL.md",
    name: "refine-live",
    topics: ["motion", "visual", "interaction", "frontend"],
    description:
      "Iteratively refine UI in live sessions with a focus on motion, polish, and interaction detail.",
  },
  {
    slug: "engineering",
    user: "mattpocock",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/mattpocock/skills/main/skills/engineering/README.md",
    githubUrl:
      "https://github.com/mattpocock/skills/blob/main/skills/engineering/README.md",
    name: "engineering",
    topics: ["architecture", "testing", "tooling", "debugging"],
    description:
      "Routing bundle for code work covering planning, debugging, TDD, architecture, and execution flows.",
  },
  {
    slug: "ask-matt",
    user: "mattpocock",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/mattpocock/skills/main/skills/engineering/ask-matt/SKILL.md",
    githubUrl:
      "https://github.com/mattpocock/skills/blob/main/skills/engineering/ask-matt/SKILL.md",
    files: ["PHASE-BOUNDARIES.md"],
    name: "ask-matt",
    topics: ["tooling", "architecture", "frontend"],
    description:
      "Router that picks the right Matt Pocock engineering flow for the current task.",
  },
  {
    slug: "grill-with-docs",
    user: "mattpocock",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/mattpocock/skills/main/skills/engineering/grill-with-docs/SKILL.md",
    githubUrl:
      "https://github.com/mattpocock/skills/blob/main/skills/engineering/grill-with-docs/SKILL.md",
    name: "grill-with-docs",
    topics: ["architecture", "systems", "tooling"],
    description:
      "Sharpens the domain model and updates supporting docs while grilling through design choices.",
  },
  {
    slug: "triage",
    user: "mattpocock",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/mattpocock/skills/main/skills/engineering/triage/SKILL.md",
    githubUrl:
      "https://github.com/mattpocock/skills/blob/main/skills/engineering/triage/SKILL.md",
    files: ["AGENT-BRIEF.md", "OUT-OF-SCOPE.md"],
    name: "triage",
    topics: ["tooling", "testing", "architecture"],
    description: "Moves issues through a structured triage state machine.",
  },
  {
    slug: "improve-codebase-architecture",
    user: "mattpocock",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/mattpocock/skills/main/skills/engineering/improve-codebase-architecture/SKILL.md",
    githubUrl:
      "https://github.com/mattpocock/skills/blob/main/skills/engineering/improve-codebase-architecture/SKILL.md",
    files: ["HTML-REPORT.md"],
    name: "improve-codebase-architecture",
    topics: ["architecture", "systems", "testing"],
    description:
      "Scans a codebase for deepening opportunities and turns them into a prioritized visual report.",
  },
  {
    slug: "setup-matt-pocock-skills",
    user: "mattpocock",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/mattpocock/skills/main/skills/engineering/setup-matt-pocock-skills/SKILL.md",
    githubUrl:
      "https://github.com/mattpocock/skills/blob/main/skills/engineering/setup-matt-pocock-skills/SKILL.md",
    files: [
      "domain.md",
      "issue-tracker-github.md",
      "issue-tracker-gitlab.md",
      "issue-tracker-local.md",
      "triage-labels.md",
    ],
    name: "setup-matt-pocock-skills",
    topics: ["tooling", "architecture"],
    description:
      "One-time repo setup for the engineering skill workflow and related conventions.",
  },
  {
    slug: "to-issues",
    user: "mattpocock",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/mattpocock/skills/main/skills/engineering/to-tickets/SKILL.md",
    githubUrl:
      "https://github.com/mattpocock/skills/blob/main/skills/engineering/to-tickets/SKILL.md",
    name: "to-issues",
    topics: ["architecture", "tooling", "testing"],
    description: "Breaks a plan or PRD into independently actionable issues.",
  },
  {
    slug: "to-prd",
    user: "mattpocock",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/mattpocock/skills/main/skills/engineering/to-spec/SKILL.md",
    githubUrl:
      "https://github.com/mattpocock/skills/blob/main/skills/engineering/to-spec/SKILL.md",
    name: "to-prd",
    topics: ["architecture", "tooling", "frontend"],
    description:
      "Turns a conversation into a PRD and publishes it to the issue tracker.",
  },
  {
    slug: "prototype",
    user: "mattpocock",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/mattpocock/skills/main/skills/engineering/prototype/SKILL.md",
    githubUrl:
      "https://github.com/mattpocock/skills/blob/main/skills/engineering/prototype/SKILL.md",
    files: ["LOGIC.md", "UI.md"],
    name: "prototype",
    topics: ["frontend", "interaction", "systems"],
    description:
      "Builds throwaway prototypes to answer design or logic questions quickly.",
  },
  {
    slug: "diagnosing-bugs",
    user: "mattpocock",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/mattpocock/skills/main/skills/engineering/diagnosing-bugs/SKILL.md",
    githubUrl:
      "https://github.com/mattpocock/skills/blob/main/skills/engineering/diagnosing-bugs/SKILL.md",
    name: "diagnosing-bugs",
    topics: ["debugging", "testing", "frontend"],
    description:
      "Systematic bug diagnosis through reproduce, minimize, hypothesize, instrument, and fix.",
  },
  {
    slug: "tdd",
    user: "mattpocock",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/mattpocock/skills/main/skills/engineering/tdd/SKILL.md",
    githubUrl:
      "https://github.com/mattpocock/skills/blob/main/skills/engineering/tdd/SKILL.md",
    files: ["mocking.md", "tests.md"],
    name: "tdd",
    topics: ["testing", "tooling", "frontend"],
    description:
      "Red-green-refactor workflow for building features and fixes one slice at a time.",
  },
  {
    slug: "domain-modeling",
    user: "mattpocock",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/mattpocock/skills/main/skills/engineering/domain-modeling/SKILL.md",
    githubUrl:
      "https://github.com/mattpocock/skills/blob/main/skills/engineering/domain-modeling/SKILL.md",
    files: ["ADR-FORMAT.md", "GLOSSARY-FORMAT.md"],
    name: "domain-modeling",
    topics: ["architecture", "systems", "frontend"],
    description: "Builds and sharpens project domain models and terminology.",
  },
  {
    slug: "codebase-design",
    user: "mattpocock",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/mattpocock/skills/main/skills/engineering/codebase-design/SKILL.md",
    githubUrl:
      "https://github.com/mattpocock/skills/blob/main/skills/engineering/codebase-design/SKILL.md",
    files: ["DEEPENING.md", "DESIGN-IT-TWICE.md"],
    name: "codebase-design",
    topics: ["architecture", "systems", "testing"],
    description:
      "Guidance for designing deep modules with small interfaces and clean seams.",
  },
  {
    slug: "improve",
    user: "shadcn",
    repo: "improve",
    rawUrl:
      "https://raw.githubusercontent.com/shadcn/improve/main/skills/improve/SKILL.md",
    githubUrl:
      "https://github.com/shadcn/improve/blob/main/skills/improve/SKILL.md",
    name: "improve",
    topics: ["code-quality", "architecture", "testing"],
    description:
      "Survey any codebase as a senior advisor and produce prioritized, self-contained implementation plans for OTHER models/agents to execute. Strictly read-only on source code — never implements, fixes, or refactors anything itself. Use when asked to audit a codebase, find improvement opportunities (bugs, security, performance, test coverage, tech debt, migrations, DX), suggest features or take the project next, or generate handoff plans for another agent to implement.",
  },
  {
    slug: "thermo-nuclear-code-quality-review",
    user: "cursor",
    repo: "plugins",
    rawUrl:
      "https://raw.githubusercontent.com/cursor/plugins/main/thermos/skills/thermo-nuclear-code-quality-review/SKILL.md",
    githubUrl: "",
    name: "thermo-nuclear-code-quality-review",
    topics: ["code-quality", "architecture", "testing"],
    description:
      "Run an extremely strict maintainability review for abstraction quality, giant files, and spaghetti-condition growth.",
  },
  {
    slug: "effect",
    user: "kitlangton",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/kitlangton/skills/main/skills/effect/SKILL.md",
    githubUrl:
      "https://github.com/kitlangton/skills/blob/main/skills/effect/SKILL.md",
    name: "effect",
    topics: ["architecture", "tooling", "testing"],
    description:
      "Opinionated guidance for building production TypeScript applications with Effect v4, including workflows, services, layers, schemas, configuration, scheduling, caching, streams, HTTP clients, and tests.",
  },
  {
    slug: "gsap-core",
    user: "greensock",
    repo: "gsap-skills",
    rawUrl:
      "https://raw.githubusercontent.com/greensock/gsap-skills/main/skills/gsap-core/SKILL.md",
    githubUrl:
      "https://github.com/greensock/gsap-skills/blob/main/skills/gsap-core/SKILL.md",
    name: "gsap-core",
    topics: ["motion", "interaction", "frontend"],
    description:
      "Official GSAP core API guidance for gsap.to(), from(), easing, stagger, matchMedia, and responsive or reduced-motion animation patterns.",
  },
  {
    slug: "gsap-frameworks",
    user: "greensock",
    repo: "gsap-skills",
    rawUrl:
      "https://raw.githubusercontent.com/greensock/gsap-skills/main/skills/gsap-frameworks/SKILL.md",
    githubUrl:
      "https://github.com/greensock/gsap-skills/blob/main/skills/gsap-frameworks/SKILL.md",
    name: "gsap-frameworks",
    topics: ["motion", "frameworks", "frontend"],
    description:
      "Official GSAP guidance for Vue, Nuxt, Svelte, and SvelteKit lifecycle setup, scoped selectors, and cleanup on unmount.",
  },
  {
    slug: "gsap-performance",
    user: "greensock",
    repo: "gsap-skills",
    rawUrl:
      "https://raw.githubusercontent.com/greensock/gsap-skills/main/skills/gsap-performance/SKILL.md",
    githubUrl:
      "https://github.com/greensock/gsap-skills/blob/main/skills/gsap-performance/SKILL.md",
    name: "gsap-performance",
    topics: ["motion", "performance", "frontend"],
    description:
      "Official GSAP performance guidance for compositor-friendly transforms, quickTo, stagger batching, and smooth 60fps animation.",
  },
  {
    slug: "gsap-plugins",
    user: "greensock",
    repo: "gsap-skills",
    rawUrl:
      "https://raw.githubusercontent.com/greensock/gsap-skills/main/skills/gsap-plugins/SKILL.md",
    githubUrl:
      "https://github.com/greensock/gsap-skills/blob/main/skills/gsap-plugins/SKILL.md",
    name: "gsap-plugins",
    topics: ["motion", "interaction", "frontend"],
    description:
      "Official GSAP plugin guidance for Flip, Draggable, ScrollSmoother, SplitText, SVG tools, CustomEase, and gsap.registerPlugin() usage.",
  },
  {
    slug: "gsap-react",
    user: "greensock",
    repo: "gsap-skills",
    rawUrl:
      "https://raw.githubusercontent.com/greensock/gsap-skills/main/skills/gsap-react/SKILL.md",
    githubUrl:
      "https://github.com/greensock/gsap-skills/blob/main/skills/gsap-react/SKILL.md",
    name: "gsap-react",
    topics: ["motion", "frameworks", "frontend"],
    description:
      "Official GSAP guidance for React and Next.js with useGSAP, refs, gsap.context(), contextSafe callbacks, and SSR-safe cleanup.",
  },
  {
    slug: "gsap-scrolltrigger",
    user: "greensock",
    repo: "gsap-skills",
    rawUrl:
      "https://raw.githubusercontent.com/greensock/gsap-skills/main/skills/gsap-scrolltrigger/SKILL.md",
    githubUrl:
      "https://github.com/greensock/gsap-skills/blob/main/skills/gsap-scrolltrigger/SKILL.md",
    name: "gsap-scrolltrigger",
    topics: ["motion", "interaction", "frontend"],
    description:
      "Official ScrollTrigger guidance for scroll-linked animation, pinning, scrub, batch triggers, and horizontal containerAnimation patterns.",
  },
  {
    slug: "gsap-timeline",
    user: "greensock",
    repo: "gsap-skills",
    rawUrl:
      "https://raw.githubusercontent.com/greensock/gsap-skills/main/skills/gsap-timeline/SKILL.md",
    githubUrl:
      "https://github.com/greensock/gsap-skills/blob/main/skills/gsap-timeline/SKILL.md",
    name: "gsap-timeline",
    topics: ["motion", "craft", "frontend"],
    description:
      "Official GSAP timeline guidance for sequencing, position parameters, labels, nesting, and playback control with gsap.timeline().",
  },
  {
    slug: "gsap-utils",
    user: "greensock",
    repo: "gsap-skills",
    rawUrl:
      "https://raw.githubusercontent.com/greensock/gsap-skills/main/skills/gsap-utils/SKILL.md",
    githubUrl:
      "https://github.com/greensock/gsap-skills/blob/main/skills/gsap-utils/SKILL.md",
    name: "gsap-utils",
    topics: ["motion", "frontend", "tooling"],
    description:
      "Official gsap.utils guidance for clamp, mapRange, snap, distribute, selector scoping, and other animation math helpers.",
  },
  {
    slug: "gsap-web",
    user: "iart-ai",
    repo: "web-animation-skills",
    rawUrl:
      "https://raw.githubusercontent.com/iart-ai/web-animation-skills/main/skills/gsap-web/SKILL.md",
    githubUrl:
      "https://github.com/iart-ai/web-animation-skills/blob/main/skills/gsap-web/SKILL.md",
    name: "gsap-web",
    topics: ["motion", "interaction", "frontend"],
    description:
      "GSAP guidance for code-driven web motion, including timelines, ScrollTrigger, SplitText, Flip, and smooth-scroll synchronization.",
  },
  {
    slug: "60fps-animation",
    user: "iart-ai",
    repo: "web-animation-skills",
    rawUrl:
      "https://raw.githubusercontent.com/iart-ai/web-animation-skills/main/skills/60fps-animation/SKILL.md",
    githubUrl:
      "https://github.com/iart-ai/web-animation-skills/blob/main/skills/60fps-animation/SKILL.md",
    name: "60fps-animation",
    topics: ["motion", "performance", "frontend"],
    description:
      "Web animation performance guidance for avoiding layout thrashing and reaching smooth 60/120fps motion with compositor-friendly techniques.",
  },
  {
    slug: "accessible-animation",
    user: "iart-ai",
    repo: "web-animation-skills",
    rawUrl:
      "https://raw.githubusercontent.com/iart-ai/web-animation-skills/main/skills/accessible-animation/SKILL.md",
    githubUrl:
      "https://github.com/iart-ai/web-animation-skills/blob/main/skills/accessible-animation/SKILL.md",
    name: "accessible-animation",
    topics: ["accessibility", "motion", "frontend"],
    description:
      "Tiered reduced-motion patterns for CSS, GSAP, Framer Motion, Lenis, and other web animation systems.",
  },
  {
    slug: "micro-interaction",
    user: "iart-ai",
    repo: "web-animation-skills",
    rawUrl:
      "https://raw.githubusercontent.com/iart-ai/web-animation-skills/main/skills/micro-interaction/SKILL.md",
    githubUrl:
      "https://github.com/iart-ai/web-animation-skills/blob/main/skills/micro-interaction/SKILL.md",
    name: "micro-interaction",
    topics: ["interaction", "motion", "frontend"],
    description:
      "UI motion guidance for hover and press feedback, toggles, toasts, drawers, modals, list transitions, and shared-element interactions.",
  },
  {
    slug: "page-transition-animation",
    user: "iart-ai",
    repo: "web-animation-skills",
    rawUrl:
      "https://raw.githubusercontent.com/iart-ai/web-animation-skills/main/skills/page-transition-animation/SKILL.md",
    githubUrl:
      "https://github.com/iart-ai/web-animation-skills/blob/main/skills/page-transition-animation/SKILL.md",
    name: "page-transition-animation",
    topics: ["motion", "interaction", "frontend"],
    description:
      "Page and route transition patterns using the View Transitions API and Framer Motion, including reliable Next.js App Router exits.",
  },
  {
    slug: "svg-animation",
    user: "iart-ai",
    repo: "web-animation-skills",
    rawUrl:
      "https://raw.githubusercontent.com/iart-ai/web-animation-skills/main/skills/svg-animation/SKILL.md",
    githubUrl:
      "https://github.com/iart-ai/web-animation-skills/blob/main/skills/svg-animation/SKILL.md",
    name: "svg-animation",
    topics: ["motion", "visual", "frontend"],
    description:
      "SVG animation techniques for stroke draw-on effects, path morphing, motion paths, animated icons, gradients, and filters.",
  },
  {
    slug: "lottie-animation",
    user: "iart-ai",
    repo: "web-animation-skills",
    rawUrl:
      "https://raw.githubusercontent.com/iart-ai/web-animation-skills/main/skills/lottie-animation/SKILL.md",
    githubUrl:
      "https://github.com/iart-ai/web-animation-skills/blob/main/skills/lottie-animation/SKILL.md",
    name: "lottie-animation",
    topics: ["motion", "frontend", "tooling"],
    description:
      "Lottie and dotLottie integration guidance for playback control, interactivity, runtime theming, and cross-platform export workflows.",
  },
  {
    slug: "gc-minimal-zine-poster-v0-1",
    user: "LiamGvchi",
    repo: "gc-minimal-zine-poster",
    rawUrl:
      "https://raw.githubusercontent.com/LiamGvchi/gc-minimal-zine-poster/main/SKILL.md",
    githubUrl:
      "https://github.com/LiamGvchi/gc-minimal-zine-poster/blob/main/SKILL.md",
    name: "gc-minimal-zine-poster-v0-1",
    topics: ["visual", "typography", "color"],
    description:
      "Generate quiet minimal zine-style editorial poster prompts and matching raster images from themes, moods, objects, photos, or content briefs.",
  },
  {
    slug: "signal-geometry",
    user: "CaliCastle",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/CaliCastle/skills/main/skills/signal-geometry/SKILL.md",
    githubUrl:
      "https://github.com/CaliCastle/skills/blob/main/skills/signal-geometry/SKILL.md",
    name: "signal-geometry",
    topics: ["visual", "craft"],
    description:
      "Create sparse geometric illustrations and posters from concepts or briefs, using precise spatial systems, restrained contrast, and matte paper texture.",
  },
  {
    slug: "linear-methodology",
    user: "tjcages",
    repo: "linear",
    rawUrl:
      "https://raw.githubusercontent.com/tjcages/linear/main/skills/linear-methodology/SKILL.md",
    githubUrl:
      "https://github.com/tjcages/linear/blob/main/skills/linear-methodology/SKILL.md",
    files: [
      "ALWAYS_ON.md",
      "AUTH.md",
      "AUTOMATION.md",
      "EXAMPLES.md",
      "METHODOLOGY.md",
      "RESPONSE.md",
    ],
    name: "linear-methodology",
    topics: ["tooling", "architecture"],
    description:
      "Route Linear tracking work through a methodology for setting up, syncing, monitoring, and maintaining honest project data.",
  },
  {
    slug: "linear-setup",
    user: "tjcages",
    repo: "linear",
    rawUrl:
      "https://raw.githubusercontent.com/tjcages/linear/main/skills/linear-setup/SKILL.md",
    githubUrl:
      "https://github.com/tjcages/linear/blob/main/skills/linear-setup/SKILL.md",
    files: [
      "ALWAYS_ON.md",
      "AUTH.md",
      "AUTOMATION.md",
      "EXAMPLES.md",
      "METHODOLOGY.md",
      "RESPONSE.md",
    ],
    name: "linear-setup",
    topics: ["tooling", "architecture", "systems"],
    description:
      "Bootstrap or extend Linear project tracking with evidence-based backfill, milestones, dependencies, and repository discipline.",
  },
  {
    slug: "linear-sync",
    user: "tjcages",
    repo: "linear",
    rawUrl:
      "https://raw.githubusercontent.com/tjcages/linear/main/skills/linear-sync/SKILL.md",
    githubUrl:
      "https://github.com/tjcages/linear/blob/main/skills/linear-sync/SKILL.md",
    files: [
      "ALWAYS_ON.md",
      "AUTH.md",
      "AUTOMATION.md",
      "EXAMPLES.md",
      "METHODOLOGY.md",
      "RESPONSE.md",
    ],
    name: "linear-sync",
    topics: ["tooling", "architecture", "debugging"],
    description:
      "Audit and rescue an existing Linear project by reconciling its issues, milestones, dependencies, and tracking protocol with repository reality.",
  },
  {
    slug: "linear-monitor",
    user: "tjcages",
    repo: "linear",
    rawUrl:
      "https://raw.githubusercontent.com/tjcages/linear/main/skills/linear-monitor/SKILL.md",
    githubUrl:
      "https://github.com/tjcages/linear/blob/main/skills/linear-monitor/SKILL.md",
    files: [
      "ALWAYS_ON.md",
      "AUTH.md",
      "AUTOMATION.md",
      "EXAMPLES.md",
      "METHODOLOGY.md",
      "RESPONSE.md",
    ],
    name: "linear-monitor",
    topics: ["tooling", "testing", "architecture"],
    description:
      "Health-check Linear projects for slipping dates, stale in-progress work, orphan issues, and tracking anti-patterns.",
  },
  {
    slug: "linear-discipline",
    user: "tjcages",
    repo: "linear",
    rawUrl:
      "https://raw.githubusercontent.com/tjcages/linear/main/skills/linear-discipline/SKILL.md",
    githubUrl:
      "https://github.com/tjcages/linear/blob/main/skills/linear-discipline/SKILL.md",
    files: [
      "ALWAYS_ON.md",
      "AUTH.md",
      "AUTOMATION.md",
      "EXAMPLES.md",
      "METHODOLOGY.md",
      "RESPONSE.md",
    ],
    name: "linear-discipline",
    topics: ["tooling", "code-quality"],
    description:
      "Keep Linear tracking honest during development with search-before-create, lifecycle updates, and close-the-loop discipline.",
  },
  {
    slug: "linear-finish-install",
    user: "tjcages",
    repo: "linear",
    rawUrl:
      "https://raw.githubusercontent.com/tjcages/linear/main/skills/linear-finish-install/SKILL.md",
    githubUrl:
      "https://github.com/tjcages/linear/blob/main/skills/linear-finish-install/SKILL.md",
    files: ["ALWAYS_ON.md", "AUTH.md", "AUTOMATION.md", "RESPONSE.md"],
    name: "linear-finish-install",
    topics: ["tooling", "architecture"],
    description:
      "Complete Linear tracking installation by writing always-on rules and verifying Linear MCP authentication.",
  },
  {
    slug: "landing-page-design",
    user: "elayadesign",
    repo: "ai-design-skills",
    rawUrl:
      "https://raw.githubusercontent.com/elayadesign/ai-design-skills/main/skills/landing-page-design/SKILL.md",
    githubUrl:
      "https://github.com/elayadesign/ai-design-skills/blob/main/skills/landing-page-design/SKILL.md",
    name: "landing-page-design",
    topics: ["visual", "frontend", "craft", "interaction"],
    description:
      "Build high-converting landing pages with intake questions, page structure, conversion copy, SEO, and a disciplined visual system.",
  },
  {
    slug: "pick-ui-library",
    user: "emilkowalski",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/emilkowalski/skills/main/skills/pick-ui-library/SKILL.md",
    githubUrl:
      "https://github.com/emilkowalski/skills/blob/main/skills/pick-ui-library/SKILL.md",
    name: "pick-ui-library",
    topics: ["tooling", "frontend", "architecture"],
    description:
      "Choose an opinionated, trusted library for common frontend tasks including components, motion, charts, interaction, state, and styling.",
  },
  {
    slug: "prototype",
    user: "emilkowalski",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/emilkowalski/skills/main/skills/prototype/SKILL.md",
    githubUrl:
      "https://github.com/emilkowalski/skills/blob/main/skills/prototype/SKILL.md",
    files: ["PICKER.md"],
    name: "prototype",
    topics: ["frontend", "interaction", "visual", "systems"],
    description:
      "Build multiple genuinely different UI variants behind a visual picker so the strongest direction can be evaluated and promoted.",
  },
  {
    slug: "better-interface",
    user: "jakubkrehel",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/jakubkrehel/skills/main/skills/better-interface/SKILL.md",
    githubUrl:
      "https://github.com/jakubkrehel/skills/blob/main/skills/better-interface/SKILL.md",
    files: ["review-format.md"],
    name: "better-interface",
    topics: ["visual", "accessibility", "systems", "craft"],
    description:
      "Run a holistic interface review across accessibility, layout, writing, typography, color, and visual polish.",
  },
  {
    slug: "better-accessibility",
    user: "jakubkrehel",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/jakubkrehel/skills/main/skills/better-accessibility/SKILL.md",
    githubUrl:
      "https://github.com/jakubkrehel/skills/blob/main/skills/better-accessibility/SKILL.md",
    files: [
      "focus-and-keyboard.md",
      "forms.md",
      "hit-areas.md",
      "motion-and-zoom.md",
      "screen-readers.md",
      "semantics-and-aria.md",
    ],
    name: "better-accessibility",
    topics: ["accessibility", "interaction", "testing"],
    description:
      "Review and improve focus states, keyboard support, ARIA, forms, screen readers, hit areas, and motion accessibility.",
  },
  {
    slug: "better-layout",
    user: "jakubkrehel",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/jakubkrehel/skills/main/skills/better-layout/SKILL.md",
    githubUrl:
      "https://github.com/jakubkrehel/skills/blob/main/skills/better-layout/SKILL.md",
    files: ["grouping-and-alignment.md", "spacing-and-adaptivity.md"],
    name: "better-layout",
    topics: ["systems", "visual", "frontend", "architecture"],
    description:
      "Improve interface structure through grouping, alignment, reading order, progressive disclosure, and adaptive responsive layouts.",
  },
  {
    slug: "better-writing",
    user: "jakubkrehel",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/jakubkrehel/skills/main/skills/better-writing/SKILL.md",
    githubUrl:
      "https://github.com/jakubkrehel/skills/blob/main/skills/better-writing/SKILL.md",
    files: ["patterns.md"],
    name: "better-writing",
    topics: ["frontend", "accessibility", "craft"],
    description:
      "Improve UX writing for interface labels, errors, empty states, settings, notifications, and product voice consistency.",
  },
  {
    slug: "explain-interface",
    user: "jakubkrehel",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/jakubkrehel/skills/main/skills/explain-interface/SKILL.md",
    githubUrl:
      "https://github.com/jakubkrehel/skills/blob/main/skills/explain-interface/SKILL.md",
    files: [
      "find-the-effect.md",
      "from-an-image.md",
      "no-browser.md",
      "read-the-system.md",
    ],
    name: "explain-interface",
    topics: ["craft", "frontend", "visual", "architecture"],
    description:
      "Answers how was this built about an interface. Give it a URL and name the thing you're curious about, and it reads the layers that produce the effect. Reads the whole frontend instead when you don't name a thing. From a screenshot it reconstructs rather than reads and says so.",
  },
  {
    slug: "interface-review",
    user: "jakubkrehel",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/jakubkrehel/skills/main/skills/interface-review/SKILL.md",
    githubUrl:
      "https://github.com/jakubkrehel/skills/blob/main/skills/interface-review/SKILL.md",
    files: ["removed-signals.md", "scope-resolution.md"],
    name: "interface-review",
    topics: ["craft", "visual", "testing", "code-quality"],
    description:
      "Interface review of a change rather than a screen: uncommitted work, the current branch, or a pull request. Covers interface quality, not correctness, tests, or security.",
  },
  {
    slug: "variant",
    user: "jakubkrehel",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/jakubkrehel/skills/main/skills/variant/SKILL.md",
    githubUrl:
      "https://github.com/jakubkrehel/skills/blob/main/skills/variant/SKILL.md",
    files: ["picker.md"],
    name: "variant",
    topics: ["visual", "interaction", "craft", "frontend"],
    description:
      "Answers which of these rather than is this right. Builds several genuinely different versions of one piece of UI behind a picker in the real page, so you can flip between them and promote the one that wins.",
  },
  {
    slug: "gh-stack",
    user: "github",
    repo: "gh-stack",
    rawUrl:
      "https://raw.githubusercontent.com/github/gh-stack/main/skills/gh-stack/SKILL.md",
    githubUrl:
      "https://github.com/github/gh-stack/blob/main/skills/gh-stack/SKILL.md",
    name: "gh-stack",
    topics: ["tooling", "architecture", "code-quality"],
    description:
      "Manage stacked branches and dependent pull requests with the gh stack GitHub CLI extension.",
  },
  {
    slug: "simple-english",
    user: "AminBlg",
    repo: "SimpleEnglish",
    rawUrl:
      "https://raw.githubusercontent.com/AminBlg/SimpleEnglish/main/skills/simple-english/SKILL.md",
    githubUrl:
      "https://github.com/AminBlg/SimpleEnglish/blob/main/skills/simple-english/SKILL.md",
    name: "simple-english",
    topics: ["tooling", "code-quality", "craft"],
    description:
      "Write or rewrite technical text with ASD-STE100 Simplified Technical English for clear, unambiguous, translation-friendly documentation and interface copy.",
  },
  {
    slug: "figma-use",
    user: "figma",
    repo: "mcp-server-guide",
    rawUrl:
      "https://raw.githubusercontent.com/figma/mcp-server-guide/main/skills/figma-use/SKILL.md",
    githubUrl:
      "https://github.com/figma/mcp-server-guide/blob/main/skills/figma-use/SKILL.md",
    name: "figma-use",
    topics: ["systems", "tooling", "frontend"],
    description:
      "Mandatory prerequisite before every use_figma call — plugin API rules for creating, editing, and inspecting Figma files through MCP.",
  },
  {
    slug: "figma-generate-design",
    user: "figma",
    repo: "mcp-server-guide",
    rawUrl:
      "https://raw.githubusercontent.com/figma/mcp-server-guide/main/skills/figma-generate-design/SKILL.md",
    githubUrl:
      "https://github.com/figma/mcp-server-guide/blob/main/skills/figma-generate-design/SKILL.md",
    name: "figma-generate-design",
    topics: ["systems", "visual", "frontend"],
    description:
      "Translate pages and multi-section layouts into Figma by discovering design system components, variables, and assembling screens section by section.",
  },
  {
    slug: "figma-generate-library",
    user: "figma",
    repo: "mcp-server-guide",
    rawUrl:
      "https://raw.githubusercontent.com/figma/mcp-server-guide/main/skills/figma-generate-library/SKILL.md",
    githubUrl:
      "https://github.com/figma/mcp-server-guide/blob/main/skills/figma-generate-library/SKILL.md",
    name: "figma-generate-library",
    topics: ["systems", "craft", "frontend"],
    description:
      "Build or update a professional design system in Figma from a codebase, including tokens, variant sets, theming, and component libraries.",
  },
  {
    slug: "audit-design-system",
    user: "edenspiekermann",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/edenspiekermann/Skills/main/skills/audit-design-system/SKILL.md",
    githubUrl:
      "https://github.com/edenspiekermann/Skills/blob/main/skills/audit-design-system/SKILL.md",
    name: "audit-design-system",
    topics: ["systems", "craft", "frontend"],
    description:
      "Audit a Figma screen or component for design-system drift, including missing shared components, local overrides, and unbound tokens.",
  },
  {
    slug: "apply-design-system",
    user: "edenspiekermann",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/edenspiekermann/Skills/main/skills/apply-design-system/SKILL.md",
    githubUrl:
      "https://github.com/edenspiekermann/Skills/blob/main/skills/apply-design-system/SKILL.md",
    name: "apply-design-system",
    topics: ["systems", "craft", "frontend"],
    description:
      "Reconnect an existing Figma design to published design system components instead of detached layers, local wrappers, or one-off assets.",
  },
  {
    slug: "create-voice",
    user: "redongreen",
    repo: "uSpec",
    rawUrl:
      "https://raw.githubusercontent.com/redongreen/uSpec/main/skills/create-voice/SKILL.md",
    githubUrl:
      "https://github.com/redongreen/uSpec/blob/main/skills/create-voice/SKILL.md",
    name: "create-voice",
    topics: ["accessibility", "systems", "frontend"],
    description:
      "Generate VoiceOver, TalkBack, and ARIA screen reader specs in Figma with focus order, property tables, and announcements by component state.",
  },
  {
    slug: "create-anatomy",
    user: "redongreen",
    repo: "uSpec",
    rawUrl:
      "https://raw.githubusercontent.com/redongreen/uSpec/main/skills/create-anatomy/SKILL.md",
    githubUrl:
      "https://github.com/redongreen/uSpec/blob/main/skills/create-anatomy/SKILL.md",
    name: "create-anatomy",
    topics: ["systems", "frontend", "accessibility"],
    description:
      "Generate a visual anatomy annotation in Figma showing numbered markers on a component instance with an attribute table. Use when the user mentions anatomy, anatomy annotation, component anatomy, create anatomy, or wants to annotate a component's structural elements.",
  },
  {
    slug: "balise-ux-writing",
    user: "mrstev3n",
    repo: "balise-skills",
    rawUrl:
      "https://raw.githubusercontent.com/mrstev3n/balise-skills/main/skills/balise-ux-writing/SKILL.md",
    githubUrl:
      "https://github.com/mrstev3n/balise-skills/blob/main/skills/balise-ux-writing/SKILL.md",
    name: "balise-ux-writing",
    topics: ["craft", "frontend", "accessibility"],
    description:
      "Reviews, rewrites, creates, harmonizes, and implements user-centered interface copy across design files, screenshots, product specifications, source code, localization catalogs, prototypes, and rendered applications. Use for buttons, navigation, forms, errors, empty states, onboarding, confirmations, settings, consent, notifications, help, and system feedback while preserving product behavior, terminology, voice, accessibility, localization, legal meaning, component structure, and implementation constraints.",
  },
  {
    slug: "rad-spacing",
    user: "nolanperk",
    repo: "rad-spacing",
    rawUrl:
      "https://raw.githubusercontent.com/nolanperk/rad-spacing/main/rad-spacing.md",
    githubUrl:
      "https://github.com/nolanperk/rad-spacing/blob/main/rad-spacing.md",
    name: "rad-spacing",
    topics: ["systems", "craft", "visual"],
    description:
      "Apply hierarchical spacing variables across Figma layouts using proximity-based 4px and 8px increments from the file's library.",
  },
  {
    slug: "sync-figma-token",
    user: "firebenders",
    repo: "sync-figma-token-skill",
    rawUrl:
      "https://raw.githubusercontent.com/firebenders/sync-figma-token-skill/main/skills/sync-figma-token/SKILL.md",
    githubUrl:
      "https://github.com/firebenders/sync-figma-token-skill/blob/main/skills/sync-figma-token/SKILL.md",
    name: "sync-figma-token",
    topics: ["systems", "color", "frontend"],
    description:
      "Sync design tokens between code and Figma variables with drift reporting, approval gates, safe delta apply, and persisted reports.",
  },
  {
    slug: "cc-figma-component",
    user: "nvillapiano",
    repo: "component-contracts-figma",
    rawUrl:
      "https://raw.githubusercontent.com/nvillapiano/component-contracts-figma/main/skills/cc-figma-component/SKILL.md",
    githubUrl:
      "https://github.com/nvillapiano/component-contracts-figma/blob/main/skills/cc-figma-component/SKILL.md",
    name: "cc-figma-component",
    topics: ["systems", "frontend", "architecture"],
    description:
      "Generate variable-bound Figma component sets from component-contract definitions after the token collections exist.",
  },
  {
    slug: "cc-figma-tokens",
    user: "nvillapiano",
    repo: "component-contracts-figma",
    rawUrl:
      "https://raw.githubusercontent.com/nvillapiano/component-contracts-figma/main/skills/cc-figma-tokens/SKILL.md",
    githubUrl:
      "https://github.com/nvillapiano/component-contracts-figma/blob/main/skills/cc-figma-tokens/SKILL.md",
    name: "cc-figma-tokens",
    topics: ["systems", "color", "frontend"],
    description:
      "Build or update Figma Primitive and Semantic variable collections from component-contracts token files.",
  },
  {
    slug: "human-review",
    user: "petergyang",
    repo: "human-review",
    rawUrl:
      "https://raw.githubusercontent.com/petergyang/human-review/main/src/SKILL.md",
    githubUrl:
      "https://github.com/petergyang/human-review/blob/main/src/SKILL.md",
    name: "human-review",
    topics: ["tooling", "craft", "frontend"],
    description:
      "Open HTML, Markdown, or localhost pages in the browser so the user can edit text directly, leave anchored comments, and send all feedback back in one batch.",
  },
  {
    slug: "stop-slop",
    user: "hardikpandya",
    repo: "stop-slop",
    rawUrl:
      "https://raw.githubusercontent.com/hardikpandya/stop-slop/main/SKILL.md",
    githubUrl: "https://github.com/hardikpandya/stop-slop/blob/main/SKILL.md",
    name: "stop-slop",
    topics: ["craft", "taste", "tooling"],
    description:
      "Remove AI writing patterns from prose when drafting, editing, or reviewing text to eliminate predictable AI tells.",
  },
  {
    slug: "no-ai-slop",
    user: "petergyang",
    repo: "no-ai-slop",
    rawUrl:
      "https://raw.githubusercontent.com/petergyang/no-ai-slop/main/skills/no-ai-slop/SKILL.md",
    githubUrl:
      "https://github.com/petergyang/no-ai-slop/blob/main/skills/no-ai-slop/SKILL.md",
    files: ["eval.md"],
    name: "no-ai-slop",
    topics: ["craft", "taste", "tooling"],
    description:
      "Edit drafts into sharper, more human writing while preserving personal voice, or detect AI-slop patterns without rewriting.",
  },
  {
    slug: "humanizer",
    user: "blader",
    repo: "humanizer",
    rawUrl: "https://raw.githubusercontent.com/blader/humanizer/main/SKILL.md",
    githubUrl: "https://github.com/blader/humanizer/blob/main/SKILL.md",
    name: "humanizer",
    topics: ["craft", "taste", "tooling"],
    description:
      "Rewrite AI-sounding text so it reads naturally without changing meaning, based on Wikipedia's signs of AI writing.",
  },
  {
    slug: "unslop",
    user: "cursor",
    repo: "plugins",
    rawUrl:
      "https://raw.githubusercontent.com/cursor/plugins/main/pstack/skills/unslop/SKILL.md",
    githubUrl:
      "https://github.com/cursor/plugins/blob/main/pstack/skills/unslop/SKILL.md",
    name: "unslop",
    topics: ["craft", "taste", "tooling"],
    description:
      "Cut AI tells from any writing by editing text to remove machine patterns and restore a more human voice.",
  },
  {
    slug: "slopbeth",
    user: "ehmo",
    repo: "slopkit",
    rawUrl:
      "https://raw.githubusercontent.com/ehmo/slopkit/main/plugins/slopbeth/skills/slopbeth/SKILL.md",
    githubUrl:
      "https://github.com/ehmo/slopkit/blob/main/plugins/slopbeth/skills/slopbeth/SKILL.md",
    files: ["BENCHMARKS.md"],
    name: "slopbeth",
    topics: ["craft", "taste", "tooling"],
    description:
      "Remove AI-writing tells from prose while preserving meaning, voice, and density during drafting, editing, or review.",
  },
  {
    slug: "humanizer",
    user: "Aboudjem",
    repo: "humanizer-skill",
    rawUrl:
      "https://raw.githubusercontent.com/Aboudjem/humanizer-skill/main/skills/humanizer/SKILL.md",
    githubUrl:
      "https://github.com/Aboudjem/humanizer-skill/blob/main/skills/humanizer/SKILL.md",
    name: "humanizer",
    topics: ["craft", "taste", "tooling"],
    description:
      "Detect 53 AI writing patterns and rewrite text in five voice profiles, with optional scoring and in-place Markdown editing.",
  },
  {
    slug: "deslop",
    user: "stephenturner",
    repo: "skill-deslop",
    rawUrl:
      "https://raw.githubusercontent.com/stephenturner/skill-deslop/main/SKILL.md",
    githubUrl:
      "https://github.com/stephenturner/skill-deslop/blob/main/SKILL.md",
    name: "deslop",
    topics: ["craft", "taste", "tooling"],
    description:
      "Remove AI writing patterns from prose so drafts, edits, and reviews sound like a specific human wrote them.",
  },
  {
    slug: "anti-slop",
    user: "elithrar",
    repo: "dotfiles",
    rawUrl:
      "https://raw.githubusercontent.com/elithrar/dotfiles/main/.agents/skills/anti-slop/SKILL.md",
    githubUrl:
      "https://github.com/elithrar/dotfiles/blob/main/.agents/skills/anti-slop/SKILL.md",
    name: "anti-slop",
    topics: ["craft", "taste", "tooling"],
    description:
      "Detect and remove AI writing tells from prose while preserving the author's voice in blogs, docs, emails, and reports.",
  },
  {
    slug: "humanize",
    user: "aashaexo",
    repo: "soundshuman",
    rawUrl:
      "https://raw.githubusercontent.com/aashaexo/soundshuman/main/SKILL.md",
    githubUrl: "https://github.com/aashaexo/soundshuman/blob/main/SKILL.md",
    name: "humanize",
    topics: ["craft", "taste", "tooling"],
    description:
      "Remove signs of AI-generated writing from prose and audit docs folders for slop across content, language, style, and rhetoric.",
  },
  {
    slug: "anti-ai-slop-writing",
    user: "jalaalrd",
    repo: "anti-ai-slop-writing",
    rawUrl:
      "https://raw.githubusercontent.com/jalaalrd/anti-ai-slop-writing/main/skills/anti-ai-slop-writing/SKILL.md",
    githubUrl:
      "https://github.com/jalaalrd/anti-ai-slop-writing/blob/main/skills/anti-ai-slop-writing/SKILL.md",
    name: "anti-ai-slop-writing",
    topics: ["craft", "taste", "tooling"],
    description:
      "Produce human-sounding text that avoids detectable AI patterns with banned vocabulary, structural variety, and voice calibration.",
  },
  {
    slug: "unlazy",
    user: "Leonxlnx",
    repo: "unlazy",
    rawUrl: "https://raw.githubusercontent.com/Leonxlnx/unlazy/main/SKILL.md",
    githubUrl: "https://github.com/Leonxlnx/unlazy/blob/main/SKILL.md",
    name: "unlazy",
    topics: ["tooling", "code-quality", "craft"],
    description:
      "Anti-laziness execution discipline that finishes substantial tasks through gate files and runnable checks instead of premature done reports.",
  },
  {
    slug: "bro",
    user: "luchasarie",
    repo: "bro-skill",
    rawUrl:
      "https://raw.githubusercontent.com/luchasarie/bro-skill/main/SKILL.md",
    githubUrl: "https://github.com/luchasarie/bro-skill/blob/main/SKILL.md",
    name: "bro",
    topics: ["craft", "interaction", "tooling"],
    description:
      "Re-explain the previous assistant message in a much simpler, plain-language version when the last answer was too dense.",
  },
  {
    slug: "smooth-shadow-ring",
    user: "flornkm",
    repo: "shadow-plugin",
    rawUrl:
      "https://raw.githubusercontent.com/flornkm/shadow-plugin/main/.claude/skills/smooth-shadow-ring/SKILL.md",
    githubUrl:
      "https://github.com/flornkm/shadow-plugin/blob/main/.claude/skills/smooth-shadow-ring/SKILL.md",
    name: "smooth-shadow-ring",
    topics: ["visual", "craft", "systems", "frontend"],
    description:
      "Style elevated surfaces with smooth shadow ring utilities instead of combining borders or rings with shadows and creating double edges.",
  },
  {
    slug: "prefer-container-queries",
    user: "flornkm",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/flornkm/skills/main/skills/prefer-container-queries/SKILL.md",
    githubUrl:
      "https://github.com/flornkm/skills/blob/main/skills/prefer-container-queries/SKILL.md",
    name: "prefer-container-queries",
    topics: ["frontend", "systems", "visual"],
    description:
      "Enforce Tailwind container queries over viewport breakpoints for responsive components. Use when writing or reviewing responsive Tailwind code, when a component needs to adapt to its available space (cards, sidebars, lists, panels, anything reused in different layouts), or when migrating sm:/md:/lg: classes to @container variants.",
  },
  {
    slug: "webgl-components",
    user: "flornkm",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/flornkm/skills/main/skills/webgl-components/SKILL.md",
    githubUrl:
      "https://github.com/flornkm/skills/blob/main/skills/webgl-components/SKILL.md",
    name: "webgl-components",
    topics: ["3d", "performance", "frontend", "visual"],
    description:
      "Build small, always-on WebGL visuals (identity avatars, ambient orbs, glass and iridescent surfaces, animated textures) that ship inside a normal web app UI without wrecking performance, accessibility, SSR, or layout. Use whenever a shader-, GLSL-, or canvas-driven decorative element is added to a product UI, especially one rendered many times per page or per list; when reviewing or optimizing one; or when debugging one that renders blurry, aliased, all-black, or paints over the surrounding UI on machines without hardware acceleration.",
  },
  {
    slug: "define-goal",
    user: "openai",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/openai/skills/main/skills/.curated/define-goal/SKILL.md",
    githubUrl:
      "https://github.com/openai/skills/blob/main/skills/.curated/define-goal/SKILL.md",
    name: "define-goal",
    topics: ["tooling", "architecture"],
    description:
      "Help the user define a concrete, measurable goal before starting work, especially when they ask to use the goal tool, create a goal, set an objective, clarify success criteria, or turn a fuzzy intention into a quantitative outcome. Use this skill for goal creation and goal refinement only; it does not manage durable snapshots, decision logs, or long-running execution artifacts.",
  },
  {
    slug: "scandinavian-design",
    user: "ericzakariasson",
    repo: "scandinavian-design",
    rawUrl:
      "https://raw.githubusercontent.com/ericzakariasson/scandinavian-design/main/skills/scandinavian-design/SKILL.md",
    githubUrl:
      "https://github.com/ericzakariasson/scandinavian-design/blob/main/skills/scandinavian-design/SKILL.md",
    files: ["websites.md"],
    name: "scandinavian-design",
    topics: ["visual", "taste", "craft", "typography"],
    description:
      "Apply a refined Scandinavian visual system with a neutral black-and-white foundation, restrained sans-serif typography, purposeful product imagery, generous spacing, clear page chapters, and minimal decoration. Use when the user invokes /scandinavian-design or requests a Nordic, monochrome, calm, spacious, restrained, or minimalist interface.",
  },
  {
    slug: "design-review",
    user: "Superfuture",
    repo: "design-review",
    rawUrl:
      "https://raw.githubusercontent.com/Superfuture/design-review/main/design-review/skills/design-review/SKILL.md",
    githubUrl:
      "https://github.com/Superfuture/design-review/blob/main/design-review/skills/design-review/SKILL.md",
    files: ["checklist.md"],
    name: "design-review",
    topics: ["visual", "craft", "accessibility", "testing"],
    description:
      "Run a sharp, prioritized design critique of a UI — a URL, a screenshot/image, or a component file — covering visual hierarchy, typography, spacing, color & contrast, motion, component states, responsiveness, accessibility, and brand consistency. Returns findings ranked from blocking to polish, each with a specific fix; can optionally apply the fixes to code. Use when the user asks to review/critique a design, page, screen, component, or screenshot, or to check craft/accessibility before shipping.",
  },
  {
    slug: "seo",
    user: "iannuttall",
    repo: "seo",
    rawUrl:
      "https://raw.githubusercontent.com/iannuttall/seo/main/skills/seo/SKILL.md",
    githubUrl:
      "https://github.com/iannuttall/seo/blob/main/skills/seo/SKILL.md",
    name: "seo",
    topics: ["tooling", "frontend", "performance"],
    description:
      "Use for SEO audits, rankings, keyword research, indexing, metadata, Search Console, GA4, and AI search visibility. Routes to evidence-backed reports through the local SEO CLI and MCP server.",
  },
  {
    slug: "scroll-world",
    user: "oso95",
    repo: "scroll-world",
    rawUrl:
      "https://raw.githubusercontent.com/oso95/scroll-world/main/skills/scroll-world/SKILL.md",
    githubUrl:
      "https://github.com/oso95/scroll-world/blob/main/skills/scroll-world/SKILL.md",
    name: "scroll-world",
    topics: ["3d", "motion", "visual", "interaction", "frontend"],
    description:
      "Build an immersive scroll-scrubbed 3D world landing page for any brand with Higgsfield-generated scenes, seamless camera clips, and a portable scroll-scrub engine.",
  },
  {
    slug: "accessibility-diff",
    user: "AccessLint",
    repo: "claude-marketplace",
    rawUrl:
      "https://raw.githubusercontent.com/AccessLint/claude-marketplace/main/plugins/accesslint/skills/accessibility-diff/SKILL.md",
    githubUrl:
      "https://github.com/AccessLint/claude-marketplace/blob/main/plugins/accesslint/skills/accessibility-diff/SKILL.md",
    name: "accessibility-diff",
    topics: ["accessibility", "testing", "frontend"],
    description:
      "Regression check that diffs a live page's accessibility violations against a baseline from uncommitted changes or a branch.",
  },
  {
    slug: "accessibility-scan",
    user: "AccessLint",
    repo: "claude-marketplace",
    rawUrl:
      "https://raw.githubusercontent.com/AccessLint/claude-marketplace/main/plugins/accesslint/skills/accessibility-scan/SKILL.md",
    githubUrl:
      "https://github.com/AccessLint/claude-marketplace/blob/main/plugins/accesslint/skills/accessibility-scan/SKILL.md",
    name: "accessibility-scan",
    topics: ["accessibility", "testing", "frontend"],
    description:
      "Run the AccessLint rule engine against a live page and return a worklist of WCAG 2.2 violations grounded to DOM selectors and source locations.",
  },
  {
    slug: "accessibility",
    user: "addyosmani",
    repo: "web-quality-skills",
    rawUrl:
      "https://raw.githubusercontent.com/addyosmani/web-quality-skills/main/skills/accessibility/SKILL.md",
    githubUrl:
      "https://github.com/addyosmani/web-quality-skills/blob/main/skills/accessibility/SKILL.md",
    name: "accessibility",
    topics: ["accessibility", "frontend", "craft"],
    description:
      'Audit and improve web accessibility following WCAG 2.2 guidelines. Use when asked to "improve accessibility", "a11y audit", "WCAG compliance", "screen reader support", "keyboard navigation", or "make accessible".',
  },
  {
    slug: "best-practices",
    user: "addyosmani",
    repo: "web-quality-skills",
    rawUrl:
      "https://raw.githubusercontent.com/addyosmani/web-quality-skills/main/skills/best-practices/SKILL.md",
    githubUrl:
      "https://github.com/addyosmani/web-quality-skills/blob/main/skills/best-practices/SKILL.md",
    name: "best-practices",
    topics: ["performance", "frontend", "craft"],
    description:
      'Apply modern web development best practices for security, compatibility, and code quality. Use when asked to "apply best practices", "security audit", "modernize code", "code quality review", or "check for vulnerabilities".',
  },
  {
    slug: "core-web-vitals",
    user: "addyosmani",
    repo: "web-quality-skills",
    rawUrl:
      "https://raw.githubusercontent.com/addyosmani/web-quality-skills/main/skills/core-web-vitals/SKILL.md",
    githubUrl:
      "https://github.com/addyosmani/web-quality-skills/blob/main/skills/core-web-vitals/SKILL.md",
    name: "core-web-vitals",
    topics: ["performance", "frontend", "craft"],
    description:
      'Optimize Core Web Vitals (LCP, INP, CLS) for better page experience using field and lab evidence. Use when asked to "improve Core Web Vitals", "fix LCP", "reduce CLS", "optimize INP", "page experience optimization", or "fix layout shifts".',
  },
  {
    slug: "performance",
    user: "addyosmani",
    repo: "web-quality-skills",
    rawUrl:
      "https://raw.githubusercontent.com/addyosmani/web-quality-skills/main/skills/performance/SKILL.md",
    githubUrl:
      "https://github.com/addyosmani/web-quality-skills/blob/main/skills/performance/SKILL.md",
    name: "performance",
    topics: ["performance", "frontend", "craft"],
    description:
      'Optimize web performance for faster loading and better user experience. Use when asked to "speed up my site", "optimize performance", "reduce load time", "fix slow loading", "improve page speed", or "performance audit".',
  },
  {
    slug: "seo",
    user: "addyosmani",
    repo: "web-quality-skills",
    rawUrl:
      "https://raw.githubusercontent.com/addyosmani/web-quality-skills/main/skills/seo/SKILL.md",
    githubUrl:
      "https://github.com/addyosmani/web-quality-skills/blob/main/skills/seo/SKILL.md",
    name: "seo",
    topics: ["performance", "frontend", "craft"],
    description:
      'Optimize for search engine visibility and ranking. Use when asked to "improve SEO", "optimize for search", "fix meta tags", "add structured data", "sitemap optimization", or "search engine optimization".',
  },
  {
    slug: "antfu-design",
    user: "antfu",
    repo: "design",
    rawUrl:
      "https://raw.githubusercontent.com/antfu/design/main/skills/antfu-design/SKILL.md",
    githubUrl:
      "https://github.com/antfu/design/blob/main/skills/antfu-design/SKILL.md",
    name: "antfu-design",
    topics: ["frontend", "craft", "visual"],
    description:
      "antfu-style design conventions, broadened. UnoCSS-first, class-based semantic tokens with dual light/dark for tooling and devtools UIs, plus design-read, anti-slop, and micro-interaction polish for landing pages and product surfaces. Use when building or refactoring any interface with UnoCSS.",
  },
  {
    slug: "nitro",
    user: "antfu",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/antfu/skills/main/skills/nitro/SKILL.md",
    githubUrl:
      "https://github.com/antfu/skills/blob/main/skills/nitro/SKILL.md",
    files: ["GENERATION.md"],
    name: "nitro",
    topics: ["frontend", "craft", "visual"],
    description:
      "Nitro is the framework-agnostic server toolkit (powering Nuxt) for building and deploying web servers anywhere. Use when working with nitro.config, server routes/event handlers, route rules, caching, storage, tasks, websockets, or deploying to Node/Bun/Deno/Cloudflare/Vercel.",
  },
  {
    slug: "figma-code-connect",
    user: "figma",
    repo: "mcp-server-guide",
    rawUrl:
      "https://raw.githubusercontent.com/figma/mcp-server-guide/main/skills/figma-code-connect/SKILL.md",
    githubUrl:
      "https://github.com/figma/mcp-server-guide/blob/main/skills/figma-code-connect/SKILL.md",
    name: "figma-code-connect",
    topics: ["visual", "systems", "frontend"],
    description:
      "Creates and maintains Figma Code Connect template files that map Figma components to code snippets. Use when the user mentions Code Connect, Figma component mapping, design-to-code translation, or asks to create/update .figma.ts or .figma.js files.",
  },
  {
    slug: "figma-create-new-file",
    user: "figma",
    repo: "mcp-server-guide",
    rawUrl:
      "https://raw.githubusercontent.com/figma/mcp-server-guide/main/skills/figma-create-new-file/SKILL.md",
    githubUrl:
      "https://github.com/figma/mcp-server-guide/blob/main/skills/figma-create-new-file/SKILL.md",
    name: "figma-create-new-file",
    topics: ["visual", "systems", "frontend"],
    description:
      "**MANDATORY prerequisite** — you MUST invoke this skill BEFORE every `create_new_file` tool call. NEVER call `create_new_file` directly without loading this skill first. Trigger whenever the user wants a new blank Figma file — a new design, FigJam, or Slides file — or when you need a fresh file before calling `use_figma`. Usage — /figma-create-new-file [editorType] [fileName] (e.g. /figma-create-new-file figjam My Whiteboard, /figma-create-new-file slides Q3 Review)",
  },
  {
    slug: "figma-design-to-code",
    user: "figma",
    repo: "mcp-server-guide",
    rawUrl:
      "https://raw.githubusercontent.com/figma/mcp-server-guide/main/skills/figma-design-to-code/SKILL.md",
    githubUrl:
      "https://github.com/figma/mcp-server-guide/blob/main/skills/figma-design-to-code/SKILL.md",
    name: "figma-design-to-code",
    topics: ["visual", "systems", "frontend"],
    description:
      "**MANDATORY prerequisite** — you MUST invoke this skill BEFORE calling the `get_design_context` Figma MCP tool. You MUST trigger this skill whenever the user wants to implement, build, port, or code up a Figma design as code. Example prompts (not exhaustive) are 'implement this Figma design', 'build this screen from Figma', 'turn this Figma into code', 'design to code'. This skill provides critical instructions and steps to the agent on how to correctly implement Figma designs in code and must NOT be skipped.",
  },
  {
    slug: "figma-generate-diagram",
    user: "figma",
    repo: "mcp-server-guide",
    rawUrl:
      "https://raw.githubusercontent.com/figma/mcp-server-guide/main/skills/figma-generate-diagram/SKILL.md",
    githubUrl:
      "https://github.com/figma/mcp-server-guide/blob/main/skills/figma-generate-diagram/SKILL.md",
    name: "figma-generate-diagram",
    topics: ["visual", "systems", "frontend"],
    description:
      "MANDATORY prerequisite — load this skill BEFORE every `generate_diagram` tool call. NEVER call `generate_diagram` directly without loading this skill first. Trigger whenever the user asks to create, generate, draw, render, sketch, or build a diagram — flowchart, architecture diagram, sequence diagram, ERD or entity-relationship diagram, state diagram or state machine, gantt chart, or timeline. Also trigger when the user mentions Mermaid syntax or wants a system architecture, decision tree, dependency graph, API call flow, auth handshake, schema, or pipeline visualized in FigJam. Routes to type-specific guidance, sets universal Mermaid constraints, and tells you when to use a different diagram type or skip the tool entirely (mindmaps, pie charts, class diagrams, etc.).",
  },
  {
    slug: "figma-implement-motion",
    user: "figma",
    repo: "mcp-server-guide",
    rawUrl:
      "https://raw.githubusercontent.com/figma/mcp-server-guide/main/skills/figma-implement-motion/SKILL.md",
    githubUrl:
      "https://github.com/figma/mcp-server-guide/blob/main/skills/figma-implement-motion/SKILL.md",
    name: "figma-implement-motion",
    topics: ["motion", "video", "frontend"],
    description:
      'Translates Figma motion and animations into production-ready application code. Use when implementing animation/motion from a Figma design — user mentions "implement this motion", "add animation from Figma", "animate this component", provides a Figma URL whose node is animated, or when `get_design_context` returns motion data or instructs you to call `get_motion_context`.',
  },
  {
    slug: "figma-swiftui",
    user: "figma",
    repo: "mcp-server-guide",
    rawUrl:
      "https://raw.githubusercontent.com/figma/mcp-server-guide/main/skills/figma-swiftui/SKILL.md",
    githubUrl:
      "https://github.com/figma/mcp-server-guide/blob/main/skills/figma-swiftui/SKILL.md",
    name: "figma-swiftui",
    topics: ["visual", "systems", "frontend"],
    description:
      "SwiftUI ↔ Figma translation. Use whenever the user mentions Swift, SwiftUI, iOS, iPhone, or iPad — in EITHER direction — translating a Figma design into SwiftUI (design → code), or pushing SwiftUI views / screens / tokens back into a Figma file (code → design). Triggers on phrases like 'implement this Figma design in SwiftUI', 'build this screen in Swift', 'push this SwiftUI view to Figma', 'mirror my Swift code in a Figma file', or whenever a Figma URL appears alongside `.swift` files / an `.xcodeproj`. Routes to a direction-specific reference doc; loads alongside `figma-use` for the code → design path.",
  },
  {
    slug: "figma-use-figjam",
    user: "figma",
    repo: "mcp-server-guide",
    rawUrl:
      "https://raw.githubusercontent.com/figma/mcp-server-guide/main/skills/figma-use-figjam/SKILL.md",
    githubUrl:
      "https://github.com/figma/mcp-server-guide/blob/main/skills/figma-use-figjam/SKILL.md",
    name: "figma-use-figjam",
    topics: ["visual", "systems", "frontend"],
    description:
      "This skill helps agents use Figma's use_figma MCP tool in the FigJam context. Can be used alongside figma-use which has foundational context for using the use_figma tool.",
  },
  {
    slug: "figma-use-motion",
    user: "figma",
    repo: "mcp-server-guide",
    rawUrl:
      "https://raw.githubusercontent.com/figma/mcp-server-guide/main/skills/figma-use-motion/SKILL.md",
    githubUrl:
      "https://github.com/figma/mcp-server-guide/blob/main/skills/figma-use-motion/SKILL.md",
    name: "figma-use-motion",
    topics: ["motion", "video", "frontend"],
    description:
      "Motion / animation context for the `use_figma` MCP tool — animating Figma nodes via manual keyframes, animation styles, easing, and timeline duration. Load alongside figma-use whenever a task involves adding, editing, or inspecting animation on a node.",
  },
  {
    slug: "figma-use-slides",
    user: "figma",
    repo: "mcp-server-guide",
    rawUrl:
      "https://raw.githubusercontent.com/figma/mcp-server-guide/main/skills/figma-use-slides/SKILL.md",
    githubUrl:
      "https://github.com/figma/mcp-server-guide/blob/main/skills/figma-use-slides/SKILL.md",
    name: "figma-use-slides",
    topics: ["visual", "systems", "frontend"],
    description:
      "This skill helps agents use Figma's use_figma MCP tool in the Slides context. Can be used alongside figma-use which has foundational context for using the use_figma tool.",
  },
  {
    slug: "generate-project-plan",
    user: "figma",
    repo: "mcp-server-guide",
    rawUrl:
      "https://raw.githubusercontent.com/figma/mcp-server-guide/main/workflow-skills/generate-project-plan/SKILL.md",
    githubUrl:
      "https://github.com/figma/mcp-server-guide/blob/main/workflow-skills/generate-project-plan/SKILL.md",
    name: "generate-project-plan",
    topics: ["frontend", "craft", "visual"],
    description:
      "Generate a FigJam project plan board from a PRD plus codebase context. Interactive flow: research → propose sections → per-section deep research → per-section content + block-shape proposal → create FigJam → skeleton → fill → diagrams → wrap. Each content block (section, nested section, intro callout, table, multi-column text, sticky column, diagram section, metadata strip) has its own subskill reference file. Use when the user asks for 'project plan in FigJam', 'interactive project plan', '/generate-project-plan', or provides a PRD and wants per-section confirmation on content + rendering.",
  },
  {
    slug: "video-interaction-mapper",
    user: "figma",
    repo: "mcp-server-guide",
    rawUrl:
      "https://raw.githubusercontent.com/figma/mcp-server-guide/main/workflow-skills/video-interaction-mapper/SKILL.md",
    githubUrl:
      "https://github.com/figma/mcp-server-guide/blob/main/workflow-skills/video-interaction-mapper/SKILL.md",
    name: "video-interaction-mapper",
    topics: ["motion", "video", "frontend"],
    description:
      "Analyze a UI screen recording and map interaction states into an annotated Figma Design storyboard with extracted before/after frames.",
  },
  {
    slug: "ascii-animation",
    user: "iart-ai",
    repo: "web-animation-skills",
    rawUrl:
      "https://raw.githubusercontent.com/iart-ai/web-animation-skills/main/skills/ascii-animation/SKILL.md",
    githubUrl:
      "https://github.com/iart-ai/web-animation-skills/blob/main/skills/ascii-animation/SKILL.md",
    name: "ascii-animation",
    topics: ["motion", "video", "frontend"],
    description:
      'This skill should be used when the user asks to "make an ASCII animation", "build a terminal/CLI intro or loader", "convert an image or video to ASCII art", "add an ASCII shader/post-effect to a canvas or Three.js scene", "create retro/hacker text-character motion", or "animate text characters with a brightness ramp". Covers generative ASCII fields, image/video/3D-to-ASCII, and animated character art for both web and terminal.',
  },
  {
    slug: "glassmorphism",
    user: "iart-ai",
    repo: "web-animation-skills",
    rawUrl:
      "https://raw.githubusercontent.com/iart-ai/web-animation-skills/main/skills/glassmorphism/SKILL.md",
    githubUrl:
      "https://github.com/iart-ai/web-animation-skills/blob/main/skills/glassmorphism/SKILL.md",
    name: "glassmorphism",
    topics: ["motion", "video", "frontend"],
    description:
      'This skill should be used when the user asks to "add a glassmorphism effect", "frosted glass UI", "Apple liquid glass style", "frosted blur card", "translucent glass panel animation", "make a frosted nav bar", "build a glass modal/dialog", "animate a glass card on hover", or "add a refracting liquid-glass hero". Covers frosted translucent panels with backdrop-filter blur, edge/specular highlights, SVG liquid-glass refraction, motion on hover/scroll/enter, and accessible reduced-transparency fallbacks.',
  },
  {
    slug: "break",
    user: "jakubkrehel",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/jakubkrehel/skills/main/skills/break/SKILL.md",
    githubUrl:
      "https://github.com/jakubkrehel/skills/blob/main/skills/break/SKILL.md",
    files: ["scenarios.md"],
    name: "break",
    topics: ["frontend", "craft", "visual"],
    description:
      'Answers "does this survive?" for one component. Renders it on a page in every state real use can put it in, and hands that page over as a visual report of what broke.',
  },
  {
    slug: "build-design",
    user: "jakubkrehel",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/jakubkrehel/skills/main/skills/build-design/SKILL.md",
    githubUrl:
      "https://github.com/jakubkrehel/skills/blob/main/skills/build-design/SKILL.md",
    name: "build-design",
    topics: ["craft", "frontend", "visual", "systems"],
    description:
      "Builds UI from a Figma file or a design image so it matches the design, using your project's existing tokens and components.",
  },
  {
    slug: "state-machine",
    user: "jakubkrehel",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/jakubkrehel/skills/main/skills/state-machine/SKILL.md",
    githubUrl:
      "https://github.com/jakubkrehel/skills/blob/main/skills/state-machine/SKILL.md",
    name: "state-machine",
    topics: ["frontend", "craft", "interaction", "testing"],
    description:
      "Renders every state of a component you choose on a throwaway page, with mock data and a switcher, so you can work on each state.",
  },
  {
    slug: "brandkit",
    user: "Leonxlnx",
    repo: "imagegen-skills",
    rawUrl:
      "https://raw.githubusercontent.com/Leonxlnx/imagegen-skills/main/skills/brandkit/SKILL.md",
    githubUrl:
      "https://github.com/Leonxlnx/imagegen-skills/blob/main/skills/brandkit/SKILL.md",
    name: "brandkit",
    topics: ["visual", "systems", "frontend"],
    description:
      "Premium brand-kit image generation skill for creating high-end brand-guidelines boards, logo systems, identity decks, and visual-world presentations. Trained for minimalist, cinematic, editorial, dark-tech, luxury, cultural, security, gaming, developer-tool, and consumer-app brand systems. Optimized for intentional logo concepting, refined composition, sparse typography, strong symbolic meaning, premium mockups, art-directed imagery, and flexible grid layouts.",
  },
  {
    slug: "image-to-code-skill",
    user: "Leonxlnx",
    repo: "imagegen-skills",
    rawUrl:
      "https://raw.githubusercontent.com/Leonxlnx/imagegen-skills/main/skills/image-to-code/SKILL.md",
    githubUrl:
      "https://github.com/Leonxlnx/imagegen-skills/blob/main/skills/image-to-code/SKILL.md",
    name: "image-to-code",
    topics: ["visual", "craft", "frontend"],
    description:
      "Elite website image-to-code skill for Codex. For visually important web tasks, it must first generate the design image(s) itself, deeply analyze them, then implement the website to match them as closely as possible. In Codex, it must prefer large, readable, section-specific images instead of tiny compressed boards, generate fresh standalone images for sections or detail views instead of cropping old ones, avoid lazy under-generation, avoid cards-inside-cards-inside-cards UI, and keep the hero clean, spacious, readable, and visible on a small laptop.",
  },
  {
    slug: "imagegen-frontend-mobile",
    user: "Leonxlnx",
    repo: "imagegen-skills",
    rawUrl:
      "https://raw.githubusercontent.com/Leonxlnx/imagegen-skills/main/skills/imagegen-frontend-mobile/SKILL.md",
    githubUrl:
      "https://github.com/Leonxlnx/imagegen-skills/blob/main/skills/imagegen-frontend-mobile/SKILL.md",
    name: "imagegen-frontend-mobile",
    topics: ["visual", "craft", "frontend"],
    description:
      "Elite mobile app image-generation skill for creating premium, app-native screen concepts and flows. Designed for iOS, Android, and cross-platform mobile products. Prioritizes clean hierarchy, comfortably readable text, strong multi-screen consistency, controlled color palettes, non-generic creative direction, textured surfaces, image-led composition, tasteful custom iconography, and clean phone mockup framing. By default, screens should be shown inside a subtle premium iPhone or similar phone mockup with a visible frame, while the main focus stays on the app content itself. This skill generates images only. It does not write code.",
  },
  {
    slug: "imagegen-frontend-web",
    user: "Leonxlnx",
    repo: "imagegen-skills",
    rawUrl:
      "https://raw.githubusercontent.com/Leonxlnx/imagegen-skills/main/skills/imagegen-frontend-web/SKILL.md",
    githubUrl:
      "https://github.com/Leonxlnx/imagegen-skills/blob/main/skills/imagegen-frontend-web/SKILL.md",
    name: "imagegen-frontend-web",
    topics: ["visual", "craft", "frontend"],
    description:
      "Elite frontend image-direction skill for generating premium, conversion-aware website design references. CRITICAL OUTPUT RULE — generate ONE separate horizontal image FOR EVERY section. A landing page with 8 sections produces 8 images. Never compress multiple sections into one image. Enforces composition variety (not always left-text / right-image), background-image freedom, varied CTAs, varied hero scales (giant / mid / mini minimalist), narrative concept spine, second-read moments, and a single consistent palette across all images. Optimized for landing pages, marketing sites, and product comps that developers or coding models can accurately recreate.",
  },
  {
    slug: "taste-skill-v1",
    user: "Leonxlnx",
    repo: "taste-skill-classics",
    rawUrl:
      "https://raw.githubusercontent.com/Leonxlnx/taste-skill-classics/main/skills/taste-skill-v1/SKILL.md",
    githubUrl:
      "https://github.com/Leonxlnx/taste-skill-classics/blob/main/skills/taste-skill-v1/SKILL.md",
    name: "taste-skill-v1",
    topics: ["visual", "craft", "frontend"],
    description:
      "The original v1 taste-skill, preserved for projects depending on its exact behavior. The current default is `design-taste-frontend` (v2 experimental), which is a substantial rewrite. Use this v1 install name only if you need exact backward compatibility.",
  },
  {
    slug: "banner-design",
    user: "nextlevelbuilder",
    repo: "ui-ux-pro-max-skill",
    rawUrl:
      "https://raw.githubusercontent.com/nextlevelbuilder/ui-ux-pro-max-skill/main/.claude/skills/banner-design/SKILL.md",
    githubUrl:
      "https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/main/.claude/skills/banner-design/SKILL.md",
    name: "banner-design",
    topics: ["visual", "systems", "frontend"],
    description:
      "Design banners for social media, ads, website heroes, creative assets, and print. Multiple art direction options with AI-generated visuals. Actions: design, create, generate banner. Platforms: Facebook, Twitter/X, LinkedIn, YouTube, Instagram, Google Display, website hero, print. Styles: minimalist, gradient, bold typography, photo-based, illustrated, geometric, retro, glassmorphism, 3D, neon, duotone, editorial, collage. Uses ui-ux-pro-max, frontend-design, ai-artist, ai-multimodal skills.",
  },
  {
    slug: "brand",
    user: "nextlevelbuilder",
    repo: "ui-ux-pro-max-skill",
    rawUrl:
      "https://raw.githubusercontent.com/nextlevelbuilder/ui-ux-pro-max-skill/main/.claude/skills/brand/SKILL.md",
    githubUrl:
      "https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/main/.claude/skills/brand/SKILL.md",
    name: "brand",
    topics: ["visual", "systems", "frontend"],
    description:
      "Brand voice, visual identity, messaging frameworks, asset management, brand consistency. Activate for branded content, tone of voice, marketing assets, brand compliance, style guides.",
  },
  {
    slug: "design",
    user: "nextlevelbuilder",
    repo: "ui-ux-pro-max-skill",
    rawUrl:
      "https://raw.githubusercontent.com/nextlevelbuilder/ui-ux-pro-max-skill/main/.claude/skills/design/SKILL.md",
    githubUrl:
      "https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/main/.claude/skills/design/SKILL.md",
    name: "design",
    topics: ["visual", "systems", "frontend"],
    description:
      "Comprehensive design skill: brand identity, design tokens, UI styling, logo generation (55 styles, Gemini AI), corporate identity program (50 deliverables, CIP mockups), HTML presentations (Chart.js), banner design (22 styles, social/ads/web/print), icon design (15 styles, SVG, Gemini 3.1 Pro), social photos (HTML→screenshot, multi-platform). Actions: design logo, create CIP, generate mockups, build slides, design banner, generate icon, create social photos, social media images, brand identity, design system. Platforms: Facebook, Twitter, LinkedIn, YouTube, Instagram, Pinterest, TikTok, Threads, Google Ads.",
  },
  {
    slug: "design-system",
    user: "nextlevelbuilder",
    repo: "ui-ux-pro-max-skill",
    rawUrl:
      "https://raw.githubusercontent.com/nextlevelbuilder/ui-ux-pro-max-skill/main/.claude/skills/design-system/SKILL.md",
    githubUrl:
      "https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/main/.claude/skills/design-system/SKILL.md",
    name: "design-system",
    topics: ["visual", "systems", "frontend"],
    description:
      "Token architecture, component specifications, and slide generation. Three-layer tokens (primitive→semantic→component), CSS variables, spacing/typography scales, component specs, strategic slide creation. Use for design tokens, systematic design, brand-compliant presentations.",
  },
  {
    slug: "slides",
    user: "nextlevelbuilder",
    repo: "ui-ux-pro-max-skill",
    rawUrl:
      "https://raw.githubusercontent.com/nextlevelbuilder/ui-ux-pro-max-skill/main/.claude/skills/slides/SKILL.md",
    githubUrl:
      "https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/main/.claude/skills/slides/SKILL.md",
    name: "slides",
    topics: ["visual", "systems", "frontend"],
    description:
      "Create strategic HTML presentations with Chart.js, design tokens, responsive layouts, copywriting formulas, and contextual slide strategies.",
  },
  {
    slug: "ui-styling",
    user: "nextlevelbuilder",
    repo: "ui-ux-pro-max-skill",
    rawUrl:
      "https://raw.githubusercontent.com/nextlevelbuilder/ui-ux-pro-max-skill/main/.claude/skills/ui-styling/SKILL.md",
    githubUrl:
      "https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/main/.claude/skills/ui-styling/SKILL.md",
    name: "ui-styling",
    topics: ["visual", "systems", "frontend", "shadcn-ui-development"],
    description:
      "Create beautiful, accessible user interfaces with shadcn/ui components (built on Radix UI + Tailwind), Tailwind CSS utility-first styling, and canvas-based visual designs. Use when building user interfaces, implementing design systems, creating responsive layouts, adding accessible components (dialogs, dropdowns, forms, tables), customizing themes and colors, implementing dark mode, generating visual designs and posters, or establishing consistent styling patterns across applications.",
  },
  {
    slug: "figma-generative-plugins",
    user: "figma",
    repo: "mcp-server-guide",
    rawUrl:
      "https://raw.githubusercontent.com/figma/mcp-server-guide/main/skills/figma-generative-plugins/SKILL.md",
    githubUrl:
      "https://github.com/figma/mcp-server-guide/blob/main/skills/figma-generative-plugins/SKILL.md",
    name: "figma-generative-plugins",
    topics: ["systems", "tooling", "frontend"],
    description:
      "Mandatory prerequisite before create_generative_plugin or update_generative_plugin. Use when creating, authoring, changing, or extending reusable generative Figma plugins with functional UI.",
  },
  {
    slug: "figma-shaders",
    user: "figma",
    repo: "mcp-server-guide",
    rawUrl:
      "https://raw.githubusercontent.com/figma/mcp-server-guide/main/skills/figma-shaders/SKILL.md",
    githubUrl:
      "https://github.com/figma/mcp-server-guide/blob/main/skills/figma-shaders/SKILL.md",
    name: "figma-shaders",
    topics: ["visual", "motion", "frontend"],
    description:
      "Mandatory prerequisite before create_shader or update_shader. Use when authoring shader effects, shader fills, custom effects, or procedural shader backgrounds in Figma Design.",
  },
  {
    slug: "fix-design-system-finding",
    user: "edenspiekermann",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/edenspiekermann/Skills/main/skills/fix-design-system-finding/SKILL.md",
    githubUrl:
      "https://github.com/edenspiekermann/Skills/blob/main/skills/fix-design-system-finding/SKILL.md",
    name: "fix-design-system-finding",
    topics: ["visual", "systems", "frontend"],
    description:
      "Fix a specific design-system integration finding in a Figma screen or component, including missing shared components, local overrides, and unbound tokens.",
  },
  {
    slug: "chalk-logic",
    user: "CaliCastle",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/CaliCastle/skills/main/skills/chalk-logic/SKILL.md",
    githubUrl:
      "https://github.com/CaliCastle/skills/blob/main/skills/chalk-logic/SKILL.md",
    name: "chalk-logic",
    topics: ["visual", "craft", "taste"],
    description:
      "Create Chalk Logic concept-led chalkboard illustrations from briefs. Use for sparse wordless chalkboard explanations, non-diagram editorial chalk compositions, or prompt-only Chalk Logic recipes.",
  },
  {
    slug: "interactive-hit-areas",
    user: "millionco",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/millionco/skills/main/skills/interactive-hit-areas/SKILL.md",
    githubUrl:
      "https://github.com/millionco/skills/blob/main/skills/interactive-hit-areas/SKILL.md",
    name: "interactive-hit-areas",
    topics: ["interaction", "frontend", "accessibility"],
    description:
      "Use when interactive elements with visual spacing between them need hover or click to respond across the whole region with no dead zones.",
  },
  {
    slug: "paper-flex",
    user: "millionco",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/millionco/skills/main/skills/paper-flex/SKILL.md",
    githubUrl:
      "https://github.com/millionco/skills/blob/main/skills/paper-flex/SKILL.md",
    files: ["SPEC.md"],
    name: "paper-flex",
    topics: ["systems", "frontend", "visual"],
    description:
      "Convert Paper canvas or design nodes from absolute positioning to flex or auto-layout while preserving SVG/image fidelity, z-order, and screenshot-verified visual parity.",
  },
  {
    slug: "paper-to-code-components",
    user: "millionco",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/millionco/skills/main/skills/paper-to-code-components/SKILL.md",
    githubUrl:
      "https://github.com/millionco/skills/blob/main/skills/paper-to-code-components/SKILL.md",
    name: "paper-to-code-components",
    topics: ["systems", "frontend", "visual", "shadcn-ui-development"],
    description:
      "Use when implementing Paper MCP, Paper-to-code, design-to-code, Viewfinder, or Paper-exported JSX in React/Next.js apps with component candidates, tokens, and shadcn reuse.",
  },
  {
    slug: "reconcile-paper-sync",
    user: "millionco",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/millionco/skills/main/skills/reconcile-paper-sync/SKILL.md",
    githubUrl:
      "https://github.com/millionco/skills/blob/main/skills/reconcile-paper-sync/SKILL.md",
    name: "reconcile-paper-sync",
    topics: ["systems", "frontend", "craft"],
    description:
      "Verify and repair a Paper-to-code implementation against its paper-sync canonical render, including fonts, exact tokens, and screenshot diffing.",
  },
  {
    slug: "tailwind-token-consolidation",
    user: "millionco",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/millionco/skills/main/skills/tailwind-token-consolidation/SKILL.md",
    githubUrl:
      "https://github.com/millionco/skills/blob/main/skills/tailwind-token-consolidation/SKILL.md",
    name: "tailwind-token-consolidation",
    topics: ["systems", "visual", "frontend"],
    description:
      "Consolidate, dedupe, or reduce CSS custom properties and Tailwind v4 design tokens in globals.css while preserving the same visual result.",
  },
  {
    slug: "transitions-polish",
    user: "Jakubantalik",
    repo: "transitions.dev",
    rawUrl:
      "https://raw.githubusercontent.com/Jakubantalik/transitions.dev/main/skills/transitions-polish/SKILL.md",
    githubUrl:
      "https://github.com/Jakubantalik/transitions.dev/blob/main/skills/transitions-polish/SKILL.md",
    files: ["_refine-rules.md"],
    name: "transitions-polish",
    topics: ["motion", "craft", "frontend"],
    description:
      "Polish and refine existing motion against the transitions.dev motion-token scale — duration, distance, scale, blur, easing, and when each token applies.",
  },
  {
    slug: "react-router-data-mode",
    user: "remix-run",
    repo: "agent-skills",
    rawUrl:
      "https://raw.githubusercontent.com/remix-run/agent-skills/main/skills/react-router-data-mode/SKILL.md",
    githubUrl:
      "https://github.com/remix-run/agent-skills/blob/main/skills/react-router-data-mode/SKILL.md",
    name: "react-router-data-mode",
    topics: ["frontend", "frameworks", "interaction"],
    description:
      "Build React applications using React Router data mode with createBrowserRouter, loaders, actions, Form, useFetcher, and pending or optimistic UI.",
  },
  {
    slug: "react-router-declarative-mode",
    user: "remix-run",
    repo: "agent-skills",
    rawUrl:
      "https://raw.githubusercontent.com/remix-run/agent-skills/main/skills/react-router-declarative-mode/SKILL.md",
    githubUrl:
      "https://github.com/remix-run/agent-skills/blob/main/skills/react-router-declarative-mode/SKILL.md",
    name: "react-router-declarative-mode",
    topics: ["frontend", "frameworks", "interaction"],
    description:
      "Build React applications using React Router declarative mode with BrowserRouter, Routes, Link, NavLink, and URL or search params without loaders or actions.",
  },
  {
    slug: "animate-ui",
    user: "PrototyperAI",
    repo: "prototyper-ui",
    rawUrl:
      "https://raw.githubusercontent.com/PrototyperAI/prototyper-ui/main/apps/docs/skill/animate-ui/SKILL.md",
    githubUrl:
      "https://github.com/PrototyperAI/prototyper-ui/blob/main/apps/docs/skill/animate-ui/SKILL.md",
    name: "animate-ui",
    topics: ["motion", "interaction", "craft"],
    description:
      "Prototyper UI animation conventions for writing, reviewing, or debugging transition code, overlay enter/exit, press feedback, and prefers-reduced-motion.",
  },
  {
    slug: "migrate-radix-to-base",
    user: "shadcn-ui",
    repo: "ui",
    rawUrl:
      "https://raw.githubusercontent.com/shadcn-ui/ui/main/skills/migrate-radix-to-base/SKILL.md",
    githubUrl:
      "https://github.com/shadcn-ui/ui/blob/main/skills/migrate-radix-to-base/SKILL.md",
    files: [
      "class-mapping.md",
      "consumer-props.md",
      "disclosure.md",
      "display-misc.md",
      "form-controls.md",
      "menus.md",
      "overlays.md",
      "universal-patterns.md",
      "wrapper-shapes.md",
    ],
    name: "migrate-radix-to-base",
    topics: ["systems", "frontend", "tooling", "shadcn-ui-development"],
    description:
      "Migrate React projects and shadcn components from Radix UI to Base UI, handling route objects, consumer props, and progressive wrapper migration.",
  },
  {
    slug: "apple-web-app",
    user: "joe-bell",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/joe-bell/skills/main/skills/apple-web-app/SKILL.md",
    githubUrl:
      "https://github.com/joe-bell/skills/blob/main/skills/apple-web-app/SKILL.md",
    name: "apple-web-app",
    topics: ["frontend", "systems", "craft"],
    description:
      "Implement, debug, or audit iPhone/iPad Add to Home Screen and macOS Safari Add to Dock web app UI: safe areas, status bar, theme color, manifest, icons, splash screens, and installed navigation.",
  },
  {
    slug: "pr-lens",
    user: "coldteadotai",
    repo: "pr-lens",
    rawUrl:
      "https://raw.githubusercontent.com/coldteadotai/pr-lens/main/skills/pr-lens/SKILL.md",
    githubUrl:
      "https://github.com/coldteadotai/pr-lens/blob/main/skills/pr-lens/SKILL.md",
    name: "pr-lens",
    topics: ["visual", "systems", "tooling"],
    description:
      "Draw a code change or system as an animated architecture or data-flow diagram for comprehension, pull requests, or standalone explanation.",
  },
  {
    slug: "show-me",
    user: "humanlayer",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/humanlayer/skills/main/plugins/show-me/skills/show-me/SKILL.md",
    githubUrl:
      "https://github.com/humanlayer/skills/blob/main/plugins/show-me/skills/show-me/SKILL.md",
    name: "show-me",
    topics: ["visual", "craft", "frontend"],
    description:
      "Help the user understand the current topic visually with concise diagrams, code-shape sketches, Mermaid flows, diffs, and focused HTML artifacts.",
  },
  {
    slug: "lieflat-charts",
    user: "larashero3-dotcom",
    repo: "lieflat-charts",
    rawUrl:
      "https://raw.githubusercontent.com/larashero3-dotcom/lieflat-charts/main/SKILL.md",
    githubUrl:
      "https://github.com/larashero3-dotcom/lieflat-charts/blob/main/SKILL.md",
    name: "lieflat-charts",
    topics: ["visual", "systems", "frontend"],
    description:
      "Template-driven data visualization and standalone HTML report generation using Lupi, Basics, Glance, Maps, and Interactive gallery patterns with Mono or semantic color presets.",
  },
  {
    slug: "refactoring-ui",
    user: "s0xDk",
    repo: "refactoring-ui-skill",
    rawUrl:
      "https://raw.githubusercontent.com/s0xDk/refactoring-ui-skill/main/SKILL.md",
    githubUrl:
      "https://github.com/s0xDk/refactoring-ui-skill/blob/main/SKILL.md",
    name: "refactoring-ui",
    topics: ["visual", "systems", "craft"],
    description:
      "Design and improve user interfaces using Refactoring UI rules for constrained spacing, type, color, shadow scales, hierarchy, and depth.",
  },
  {
    slug: "term-radar",
    user: "SidKH",
    repo: "term-radar",
    rawUrl:
      "https://raw.githubusercontent.com/SidKH/term-radar/main/term-radar/SKILL.md",
    githubUrl:
      "https://github.com/SidKH/term-radar/blob/main/term-radar/SKILL.md",
    name: "term-radar",
    topics: ["tooling", "craft", "frontend"],
    description:
      "When a user describes a concept that matches an established term of art, append a concise Term radar link with a Google Images reference for that term.",
  },
  {
    slug: "build-iterated-agentic-loop",
    user: "humanlayer",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/humanlayer/skills/main/plugins/build-iterated-agentic-loop/skills/build-iterated-agentic-loop/SKILL.md",
    githubUrl:
      "https://github.com/humanlayer/skills/blob/main/plugins/build-iterated-agentic-loop/skills/build-iterated-agentic-loop/SKILL.md",
    name: "build-iterated-agentic-loop",
    topics: ["systems", "tooling", "architecture"],
    description:
      "Build a repo-local skill and install a matching iterated coding-agent GitHub Actions workflow, prompt, memory file, and reference templates.",
  },
  {
    slug: "design-control-loop",
    user: "humanlayer",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/humanlayer/skills/main/plugins/design-control-loop/skills/design-control-loop/SKILL.md",
    githubUrl:
      "https://github.com/humanlayer/skills/blob/main/plugins/design-control-loop/skills/design-control-loop/SKILL.md",
    name: "design-control-loop",
    topics: ["systems", "architecture", "tooling"],
    description:
      "Interview the user to design an agentic control loop tailored to their codebase, then build locally runnable components plus a scheduled coding-agent workflow.",
  },
  {
    slug: "improve-claude-md",
    user: "humanlayer",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/humanlayer/skills/main/plugins/improve-claude-md/skills/improve-claude-md/SKILL.md",
    githubUrl:
      "https://github.com/humanlayer/skills/blob/main/plugins/improve-claude-md/skills/improve-claude-md/SKILL.md",
    name: "improve-claude-md",
    topics: ["craft", "tooling", "systems"],
    description:
      "Improve a CLAUDE.md file using `<important if>` blocks to improve instruction adherence and reduce ignored context.",
  },
  {
    slug: "narrow-react-prop-types",
    user: "humanlayer",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/humanlayer/skills/main/plugins/narrow-react-prop-types/skills/narrow-react-prop-types/SKILL.md",
    githubUrl:
      "https://github.com/humanlayer/skills/blob/main/plugins/narrow-react-prop-types/skills/narrow-react-prop-types/SKILL.md",
    name: "narrow-react-prop-types",
    topics: ["code-quality", "frontend", "testing"],
    description:
      "Narrow React component prop types to match live code paths instead of widened story, mock, or test contracts.",
  },
  {
    slug: "agent-skill",
    user: "coldteadotai",
    repo: "pr-lens",
    rawUrl:
      "https://raw.githubusercontent.com/coldteadotai/pr-lens/main/packages/agent-skill/SKILL.md",
    githubUrl:
      "https://github.com/coldteadotai/pr-lens/blob/main/packages/agent-skill/SKILL.md",
    files: ["manual.md"],
    name: "agent-skill",
    topics: ["visual", "systems", "tooling"],
    description:
      "Package-distributed PR Lens skill for drawing code changes or systems as animated architecture and data-flow diagrams.",
  },
  {
    slug: "eli5",
    user: "coldteadotai",
    repo: "pr-lens",
    rawUrl:
      "https://raw.githubusercontent.com/coldteadotai/pr-lens/main/skills/eli5/SKILL.md",
    githubUrl:
      "https://github.com/coldteadotai/pr-lens/blob/main/skills/eli5/SKILL.md",
    name: "eli5",
    topics: ["visual", "craft", "systems"],
    description:
      "Explain a codebase, feature, or pull request simply as a PR Lens canvas whose walkthrough builds the picture one part at a time.",
  },
  {
    slug: "slopgent",
    user: "ehmo",
    repo: "slopkit",
    rawUrl:
      "https://raw.githubusercontent.com/ehmo/slopkit/main/plugins/slopgent/skills/slopgent/SKILL.md",
    githubUrl:
      "https://github.com/ehmo/slopkit/blob/main/plugins/slopgent/skills/slopgent/SKILL.md",
    name: "slopgent",
    topics: ["craft", "taste", "tooling"],
    description:
      "Shape the agent's own replies to be honest, action-first, and plain-language without dropping load-bearing precision or real uncertainty.",
  },
  {
    slug: "dev",
    user: "microsoft",
    repo: "playwright-cli",
    rawUrl:
      "https://raw.githubusercontent.com/microsoft/playwright-cli/main/.claude/skills/dev/SKILL.md",
    githubUrl:
      "https://github.com/microsoft/playwright-cli/blob/main/.claude/skills/dev/SKILL.md",
    files: ["release.md", "roll.md"],
    name: "dev",
    topics: ["tooling", "testing"],
    description:
      "Development workflows for the playwright-cli repository, including rolling Playwright dependencies and preparing releases.",
  },
  {
    slug: "apple-design",
    user: "dickwu",
    repo: "apple-design-skill",
    rawUrl:
      "https://raw.githubusercontent.com/dickwu/apple-design-skill/main/SKILL.md",
    githubUrl:
      "https://github.com/dickwu/apple-design-skill/blob/main/SKILL.md",
    name: "apple-design",
    topics: ["visual", "craft", "accessibility"],
    description:
      "Cross-platform UI/UX design reviewer grounded in Apple's Human Interface Guidelines plus a design-craft lens for distinctive, non-templated mobile and desktop app work.",
  },
  {
    slug: "apple-hig",
    user: "justinwetch",
    repo: "HIGAgentSkills",
    rawUrl:
      "https://raw.githubusercontent.com/justinwetch/HIGAgentSkills/main/SKILL.md",
    githubUrl:
      "https://github.com/justinwetch/HIGAgentSkills/blob/main/SKILL.md",
    name: "apple-hig",
    topics: ["visual", "systems", "accessibility"],
    description:
      "Apple Human Interface Guidelines reference with platform-specific design rules, component specs, measurements, and interaction patterns for iOS, iPadOS, macOS, tvOS, visionOS, and watchOS.",
  },
  {
    slug: "gemini-api-dev",
    user: "google-gemini",
    repo: "gemini-skills",
    rawUrl:
      "https://raw.githubusercontent.com/google-gemini/gemini-skills/main/skills/gemini-api-dev/SKILL.md",
    githubUrl:
      "https://github.com/google-gemini/gemini-skills/blob/main/skills/gemini-api-dev/SKILL.md",
    name: "gemini-api-dev",
    topics: ["tooling", "systems"],
    description:
      "Write code that calls the Gemini API for text generation, chat, multimodal understanding, image and video generation, streaming, function calling, structured output, and agent workflows in Python and TypeScript.",
  },
  {
    slug: "gemini-live-api-dev",
    user: "google-gemini",
    repo: "gemini-skills",
    rawUrl:
      "https://raw.githubusercontent.com/google-gemini/gemini-skills/main/skills/gemini-live-api-dev/SKILL.md",
    githubUrl:
      "https://github.com/google-gemini/gemini-skills/blob/main/skills/gemini-live-api-dev/SKILL.md",
    name: "gemini-live-api-dev",
    topics: ["tooling", "systems"],
    description:
      "Build real-time, bidirectional streaming applications with the Gemini Live API, including WebSocket audio, video, and text, VAD, session management, and ephemeral client auth tokens.",
  },
  {
    slug: "gemini-omni-flash-api",
    user: "google-gemini",
    repo: "gemini-skills",
    rawUrl:
      "https://raw.githubusercontent.com/google-gemini/gemini-skills/main/skills/gemini-omni-flash-api/SKILL.md",
    githubUrl:
      "https://github.com/google-gemini/gemini-skills/blob/main/skills/gemini-omni-flash-api/SKILL.md",
    name: "gemini-omni-flash-api",
    topics: ["video", "tooling"],
    description:
      "Generative video editing, text-to-video, image-referenced video, frame transitions, and extensions using Gemini Omni 1.1 Flash via the official google-genai SDK.",
  },
  {
    slug: "mobile-native",
    user: "emilkowalski",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/emilkowalski/skills/main/skills/mobile-native/SKILL.md",
    githubUrl:
      "https://github.com/emilkowalski/skills/blob/main/skills/mobile-native/SKILL.md",
    name: "mobile-native",
    topics: ["frontend", "interaction", "performance"],
    description:
      "Make a web app feel native on a phone with CSS and meta-tag fixes for touch, viewport, scroll, safe areas, inputs, and PWA polish on real hardware.",
  },
  {
    slug: "web-perf",
    user: "elithrar",
    repo: "dotfiles",
    rawUrl:
      "https://raw.githubusercontent.com/elithrar/dotfiles/main/.agents/skills/web-perf/SKILL.md",
    githubUrl:
      "https://github.com/elithrar/dotfiles/blob/main/.agents/skills/web-perf/SKILL.md",
    name: "web-perf",
    topics: ["performance", "frontend", "debugging"],
    description:
      "Diagnose page-load and interaction performance using browser traces, network evidence, and source code for Core Web Vitals and layout-shift investigations.",
  },
  {
    slug: "visual-pr",
    user: "humanlayer",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/humanlayer/skills/main/plugins/visual-pr/skills/visual-pr/SKILL.md",
    githubUrl:
      "https://github.com/humanlayer/skills/blob/main/plugins/visual-pr/skills/visual-pr/SKILL.md",
    name: "visual-pr",
    topics: ["visual", "craft", "tooling"],
    description:
      "Create or update a pull request description that helps reviewers understand why the change exists and the shape of the implementation.",
  },
  {
    slug: "letterboxd-diary",
    user: "joe-bell",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/joe-bell/skills/main/skills/letterboxd-diary/SKILL.md",
    githubUrl:
      "https://github.com/joe-bell/skills/blob/main/skills/letterboxd-diary/SKILL.md",
    name: "letterboxd-diary",
    topics: ["tooling", "craft"],
    description:
      "Fetch recently watched films from a Letterboxd member diary RSS feed and render them as a compact markdown list.",
  },
  {
    slug: "brag-slim",
    user: "latent-spaces",
    repo: "brag",
    rawUrl:
      "https://raw.githubusercontent.com/latent-spaces/brag/main/skills/brag-slim/SKILL.md",
    githubUrl:
      "https://github.com/latent-spaces/brag/blob/main/skills/brag-slim/SKILL.md",
    name: "brag-slim",
    topics: ["video", "motion", "frontend"],
    description:
      "Turn a project directory or website URL into a short, shareable launch video with music, motion, and share copy using tools already on the machine.",
  },
  {
    slug: "prototyper-ui",
    user: "PrototyperAI",
    repo: "prototyper-ui",
    rawUrl:
      "https://raw.githubusercontent.com/PrototyperAI/prototyper-ui/main/apps/docs/skill/SKILL.md",
    githubUrl:
      "https://github.com/PrototyperAI/prototyper-ui/blob/main/apps/docs/skill/SKILL.md",
    name: "prototyper-ui",
    topics: ["frontend", "systems", "visual"],
    description:
      "Prototyper UI component library (Tailwind CSS v4 + Base UI) for installing components, customizing themes, and using component documentation.",
  },
  {
    slug: "create-component",
    user: "PrototyperAI",
    repo: "prototyper-ui",
    rawUrl:
      "https://raw.githubusercontent.com/PrototyperAI/prototyper-ui/main/apps/docs/skill/create-component/SKILL.md",
    githubUrl:
      "https://github.com/PrototyperAI/prototyper-ui/blob/main/apps/docs/skill/create-component/SKILL.md",
    name: "create-component",
    topics: ["frontend", "architecture", "craft"],
    description:
      "Create new Prototyper UI components from scratch, including Base UI primitives, registry entries, examples, and MDX documentation.",
  },
  {
    slug: "daisyui-colors",
    user: "saadeghi",
    repo: "daisyui",
    rawUrl:
      "https://raw.githubusercontent.com/saadeghi/daisyui/master/skills/daisyui/colors/SKILL.md",
    githubUrl:
      "https://github.com/saadeghi/daisyui/blob/master/skills/daisyui/colors/SKILL.md",
    name: "daisyui-colors",
    topics: ["color", "frontend", "visual"],
    description:
      "Color rules and semantics for daisyUI 5 components and themes.",
  },
  {
    slug: "daisyui-config",
    user: "saadeghi",
    repo: "daisyui",
    rawUrl:
      "https://raw.githubusercontent.com/saadeghi/daisyui/master/skills/daisyui/config/SKILL.md",
    githubUrl:
      "https://github.com/saadeghi/daisyui/blob/master/skills/daisyui/config/SKILL.md",
    name: "daisyui-config",
    topics: ["frontend", "tooling", "systems"],
    description: "Configuration options and setup guidance for daisyUI 5.",
  },
  {
    slug: "daisyui-install",
    user: "saadeghi",
    repo: "daisyui",
    rawUrl:
      "https://raw.githubusercontent.com/saadeghi/daisyui/master/skills/daisyui/install/SKILL.md",
    githubUrl:
      "https://github.com/saadeghi/daisyui/blob/master/skills/daisyui/install/SKILL.md",
    name: "daisyui-install",
    topics: ["frontend", "tooling"],
    description: "Installation instructions for adding daisyUI 5 to a project.",
  },
  {
    slug: "daisyui-usage",
    user: "saadeghi",
    repo: "daisyui",
    rawUrl:
      "https://raw.githubusercontent.com/saadeghi/daisyui/master/skills/daisyui/usage/SKILL.md",
    githubUrl:
      "https://github.com/saadeghi/daisyui/blob/master/skills/daisyui/usage/SKILL.md",
    name: "daisyui-usage",
    topics: ["frontend", "craft", "visual"],
    description:
      "Usage rules and conventions for building interfaces with daisyUI 5.",
  },
  {
    slug: "product-film",
    user: "Rieranthony",
    repo: "product-film-skill",
    rawUrl:
      "https://raw.githubusercontent.com/Rieranthony/product-film-skill/main/plugins/product-film/skills/product-film/SKILL.md",
    githubUrl:
      "https://github.com/Rieranthony/product-film-skill/blob/main/plugins/product-film/skills/product-film/SKILL.md",
    name: "product-film",
    topics: ["video", "remotion", "motion"],
    description:
      "Make a showreel-grade product film in code with Remotion, synced to music, using the product design system, components, and voice.",
  },
  {
    slug: "motion-ad",
    user: "danny",
    repo: "danny-md",
    rawUrl: "https://www.danny.md/skills/motion-ad/raw",
    githubUrl: "https://www.danny.md/skills/motion-ad",
    name: "motion-ad",
    topics: ["video", "motion", "frontend"],
    description:
      "Produce short motion-graphics video ads for any product as rendered MP4s, with GSAP-driven HTML beats and frame-by-frame capture.",
  },
  {
    slug: "explore-design",
    user: "danny",
    repo: "danny-md",
    rawUrl: "https://www.danny.md/skills/explore-design/raw",
    githubUrl: "https://www.danny.md/skills/explore-design",
    name: "explore-design",
    topics: ["visual", "craft", "frontend"],
    description:
      "Generate a single self-contained HTML file with several distinct visual directions side by side so the user can pick a direction.",
  },
  {
    slug: "screenshot",
    user: "danny",
    repo: "danny-md",
    rawUrl: "https://www.danny.md/skills/screenshot/raw",
    githubUrl: "https://www.danny.md/skills/screenshot",
    name: "screenshot",
    topics: ["tooling", "frontend", "visual"],
    description:
      "Capture a screenshot of any rendered web page in headless Chrome — full page, viewport, section, or element — for review and motion pipelines.",
  },
  {
    slug: "3dicon",
    user: "samyost1",
    repo: "3dicon",
    rawUrl:
      "https://raw.githubusercontent.com/samyost1/3dicon/main/skills/3dicon/SKILL.md",
    githubUrl:
      "https://github.com/samyost1/3dicon/blob/main/skills/3dicon/SKILL.md",
    name: "3dicon",
    topics: ["video", "motion", "3d"],
    description:
      "Turn a prompt or still image into a looping animated icon with real transparency, output as animated WebP.",
  },
  {
    slug: "hyperframes",
    user: "heygen-com",
    repo: "hyperframes",
    rawUrl:
      "https://raw.githubusercontent.com/heygen-com/hyperframes/main/skills/hyperframes/SKILL.md",
    githubUrl:
      "https://github.com/heygen-com/hyperframes/blob/main/skills/hyperframes/SKILL.md",
    name: "hyperframes",
    topics: ["video", "motion", "frontend"],
    description:
      "Entry point for creating, editing, animating, or rendering video and motion graphics with HyperFrames HTML compositions.",
  },
  {
    slug: "remotion-to-hyperframes",
    user: "heygen-com",
    repo: "hyperframes",
    rawUrl:
      "https://raw.githubusercontent.com/heygen-com/hyperframes/main/skills/remotion-to-hyperframes/SKILL.md",
    githubUrl:
      "https://github.com/heygen-com/hyperframes/blob/main/skills/remotion-to-hyperframes/SKILL.md",
    name: "remotion-to-hyperframes",
    topics: ["video", "remotion", "tooling"],
    description:
      "Port an existing Remotion React composition source to HyperFrames HTML when explicitly asked to migrate.",
  },
  {
    slug: "product-launch-video",
    user: "memex-lab",
    repo: "product-launch-video-skill",
    rawUrl:
      "https://raw.githubusercontent.com/memex-lab/product-launch-video-skill/main/skills/product-launch-video/SKILL.md",
    githubUrl:
      "https://github.com/memex-lab/product-launch-video-skill/blob/main/skills/product-launch-video/SKILL.md",
    name: "product-launch-video",
    topics: ["video", "remotion", "motion"],
    description:
      "Design and build high-impact product launch, promo, and feature announcement videos with Remotion and story-driven motion.",
  },
  {
    slug: "remotion-create",
    user: "remotion-dev",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/remotion-dev/skills/main/skills/remotion-create/SKILL.md",
    githubUrl:
      "https://github.com/remotion-dev/skills/blob/main/skills/remotion-create/SKILL.md",
    files: ["tailwind.md", "video-layout.md"],
    name: "remotion-create",
    topics: ["video", "remotion", "tooling"],
    description:
      "Create a new Remotion video project with official scaffolding and conventions.",
  },
  {
    slug: "remotion-render",
    user: "remotion-dev",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/remotion-dev/skills/main/skills/remotion-render/SKILL.md",
    githubUrl:
      "https://github.com/remotion-dev/skills/blob/main/skills/remotion-render/SKILL.md",
    files: ["transparent-videos.md"],
    name: "remotion-render",
    topics: ["video", "remotion", "tooling"],
    description:
      "Export and render a Remotion composition to video with the official render workflow.",
  },
  {
    slug: "remotion-captions",
    user: "remotion-dev",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/remotion-dev/skills/main/skills/remotion-captions/SKILL.md",
    githubUrl:
      "https://github.com/remotion-dev/skills/blob/main/skills/remotion-captions/SKILL.md",
    files: [
      "display-captions.md",
      "import-srt-captions.md",
      "transcribe-captions.md",
    ],
    name: "remotion-captions",
    topics: ["video", "remotion", "accessibility"],
    description:
      "Transcribe, display, and animate captions in Remotion compositions.",
  },
  {
    slug: "video-shotcraft",
    user: "Vincentwei1021",
    repo: "video-shotcraft",
    rawUrl:
      "https://raw.githubusercontent.com/Vincentwei1021/video-shotcraft/main/SKILL.md",
    githubUrl:
      "https://github.com/Vincentwei1021/video-shotcraft/blob/main/SKILL.md",
    name: "video-shotcraft",
    topics: ["video", "remotion", "motion"],
    description:
      "Create cinematic product videos from shot recipe cards with Remotion, page screenshots, 2.5D camera moves, and beat-synced cuts.",
  },
  {
    slug: "blueprint-animation",
    user: "moguzbulbul",
    repo: "blueprint-animation",
    rawUrl:
      "https://raw.githubusercontent.com/moguzbulbul/blueprint-animation/main/SKILL.md",
    githubUrl:
      "https://github.com/moguzbulbul/blueprint-animation/blob/main/SKILL.md",
    name: "blueprint-animation",
    topics: ["video", "motion", "visual"],
    description:
      "Blueprint animation that explains UX decisions step by step for case studies and posts, with Explain or Redesign modes on a single continuous screen.",
  },
  {
    slug: "break-ui",
    user: "emilkowalski",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/emilkowalski/skills/main/skills/break-ui/SKILL.md",
    githubUrl:
      "https://github.com/emilkowalski/skills/blob/main/skills/break-ui/SKILL.md",
    files: ["CATALOG.md"],
    name: "break-ui",
    topics: ["frontend", "testing", "craft"],
    description:
      "Stress-test UI with worst-case data behind a demo toggle, then report what broke and how to fix each edge case.",
  },
  {
    slug: "gemini-tts",
    user: "memex-lab",
    repo: "product-launch-video-skill",
    rawUrl:
      "https://raw.githubusercontent.com/memex-lab/product-launch-video-skill/main/skills/gemini-tts/SKILL.md",
    githubUrl:
      "https://github.com/memex-lab/product-launch-video-skill/blob/main/skills/gemini-tts/SKILL.md",
    name: "gemini-tts",
    topics: ["video", "tooling"],
    description:
      "Generate speech and voiceovers with Google Gemini TTS for narration, podcasts, and product video voice tracks.",
  },
  {
    slug: "remotion-docs",
    user: "remotion-dev",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/remotion-dev/skills/main/skills/remotion-docs/SKILL.md",
    githubUrl:
      "https://github.com/remotion-dev/skills/blob/main/skills/remotion-docs/SKILL.md",
    name: "remotion-docs",
    topics: ["video", "remotion", "tooling"],
    description:
      "Search and read current Remotion documentation while building video compositions.",
  },
  {
    slug: "remotion-interactivity",
    user: "remotion-dev",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/remotion-dev/skills/main/skills/remotion-interactivity/SKILL.md",
    githubUrl:
      "https://github.com/remotion-dev/skills/blob/main/skills/remotion-interactivity/SKILL.md",
    files: ["inline-effects.md"],
    name: "remotion-interactivity",
    topics: ["video", "remotion", "interaction"],
    description:
      "Add interactive and input-driven behavior to Remotion compositions and player experiences.",
  },
  {
    slug: "remotion-maps",
    user: "remotion-dev",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/remotion-dev/skills/main/skills/remotion-maps/SKILL.md",
    githubUrl:
      "https://github.com/remotion-dev/skills/blob/main/skills/remotion-maps/SKILL.md",
    name: "remotion-maps",
    topics: ["video", "remotion", "visual"],
    description:
      "Use map and geospatial visuals inside Remotion video compositions.",
  },
  {
    slug: "remotion-markup",
    user: "remotion-dev",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/remotion-dev/skills/main/skills/remotion-markup/SKILL.md",
    githubUrl:
      "https://github.com/remotion-dev/skills/blob/main/skills/remotion-markup/SKILL.md",
    files: [
      "3d.md",
      "audio-visualization.md",
      "audio.md",
      "calculate-metadata.md",
      "compositions.md",
      "connected-compositions.md",
      "cropping.md",
      "effects.md",
      "embedding-videos.md",
      "ffmpeg.md",
      "gifs.md",
      "google-fonts.md",
      "html-in-canvas.md",
      "images.md",
      "light-leaks.md",
      "local-fonts.md",
      "lottie.md",
      "measuring-dom-nodes.md",
      "measuring-text.md",
      "motion-blur.md",
      "multi-scene-video.md",
      "parameters.md",
      "sequencing.md",
      "sfx.md",
      "silence-detection.md",
      "text-highlights.md",
      "timing-props.md",
      "timing.md",
      "transitions.md",
      "video-editing.md",
      "voiceover.md",
    ],
    name: "remotion-markup",
    topics: ["video", "remotion", "frontend"],
    description:
      "Structure Remotion scenes with markup patterns for layout, typography, and reusable video UI.",
  },
  {
    slug: "remotion-multimedia",
    user: "remotion-dev",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/remotion-dev/skills/main/skills/remotion-multimedia/SKILL.md",
    githubUrl:
      "https://github.com/remotion-dev/skills/blob/main/skills/remotion-multimedia/SKILL.md",
    files: [
      "get-audio-duration.md",
      "get-video-dimensions.md",
      "get-video-duration.md",
    ],
    name: "remotion-multimedia",
    topics: ["video", "remotion", "tooling"],
    description:
      "Work with audio, video, and mixed media assets in Remotion compositions.",
  },
  {
    slug: "remotion-saas",
    user: "remotion-dev",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/remotion-dev/skills/main/skills/remotion-saas/SKILL.md",
    githubUrl:
      "https://github.com/remotion-dev/skills/blob/main/skills/remotion-saas/SKILL.md",
    files: ["framework.md", "player.md", "rendering.md"],
    name: "remotion-saas",
    topics: ["video", "remotion", "systems"],
    description:
      "Build SaaS-style video rendering and delivery workflows on top of Remotion.",
  },
  {
    slug: "remotion-studio",
    user: "remotion-dev",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/remotion-dev/skills/main/skills/remotion-studio/SKILL.md",
    githubUrl:
      "https://github.com/remotion-dev/skills/blob/main/skills/remotion-studio/SKILL.md",
    name: "remotion-studio",
    topics: ["video", "remotion", "tooling"],
    description:
      "Use Remotion Studio for previewing, debugging, and iterating on compositions.",
  },
  {
    slug: "remotion-upgrade",
    user: "remotion-dev",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/remotion-dev/skills/main/skills/remotion-upgrade/SKILL.md",
    githubUrl:
      "https://github.com/remotion-dev/skills/blob/main/skills/remotion-upgrade/SKILL.md",
    name: "remotion-upgrade",
    topics: ["video", "remotion", "tooling"],
    description:
      "Upgrade Remotion projects across versions with official migration guidance.",
  },
  {
    slug: "hairline-create",
    user: "lucasmarkes",
    repo: "hairline",
    rawUrl:
      "https://raw.githubusercontent.com/lucasmarkes/hairline/main/skills/hairline-create/SKILL.md",
    githubUrl:
      "https://github.com/lucasmarkes/hairline/blob/main/skills/hairline-create/SKILL.md",
    name: "hairline-create",
    topics: ["visual", "interaction", "frontend"],
    description:
      "Create a new isometric Hairline line figure that answers the pointer, in the style of @lucasmarkes/hairline, as a self-contained HTML file.",
  },
  {
    slug: "fluid-functionalism",
    user: "mickadesign",
    repo: "fluid-functionalism",
    rawUrl:
      "https://raw.githubusercontent.com/mickadesign/fluid-functionalism/main/skills/fluid-functionalism/SKILL.md",
    githubUrl:
      "https://github.com/mickadesign/fluid-functionalism/blob/main/skills/fluid-functionalism/SKILL.md",
    name: "fluid-functionalism",
    topics: ["motion", "interaction", "frontend", "visual"],
    description:
      "Build React UIs with the Fluid Functionalism @fluid registry: animated components, shared spring motion, and hover highlights that glide between items without layout shift.",
  },
  {
    slug: "rpi",
    user: "humanlayer",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/humanlayer/skills/main/plugins/rpi/skills/rpi/SKILL.md",
    githubUrl:
      "https://github.com/humanlayer/skills/blob/main/plugins/rpi/skills/rpi/SKILL.md",
    name: "rpi",
    topics: ["craft", "architecture", "tooling"],
    description:
      "Research, design, and implement workflow: phased documents for exploring a change, choosing PRD or TDD paths, then implementing.",
  },
  {
    slug: "animated-sprites",
    user: "elithrar",
    repo: "dotfiles",
    rawUrl:
      "https://raw.githubusercontent.com/elithrar/dotfiles/main/.agents/skills/animated-sprites/SKILL.md",
    githubUrl:
      "https://github.com/elithrar/dotfiles/blob/main/.agents/skills/animated-sprites/SKILL.md",
    name: "animated-sprites",
    topics: ["motion", "visual", "craft"],
    description:
      "Create, repair, and review custom characters for 2D animation, animated sprite sheets, and custom Codex or ChatGPT pets, with consistent identity, readable motion, and timing-faithful previews.",
  },
  {
    slug: "anatomy",
    user: "wheresryan22",
    repo: "anatomy",
    rawUrl:
      "https://raw.githubusercontent.com/wheresryan22/anatomy/main/SKILL.md",
    githubUrl: "https://github.com/wheresryan22/anatomy/blob/main/SKILL.md",
    files: [
      "references/3d.md",
      "references/craft.md",
      "references/kit.md",
      "references/motion.md",
      "references/react.md",
      "references/verify.md",
      "references/walkthrough.md",
      "references/webgl.md",
    ],
    name: "anatomy",
    topics: ["visual", "craft", "motion", "frontend"],
    description:
      "Build crafted, highly detailed, interactive isometric SVG figures that explain a technical idea as a real physical object, with precise solid parts, four-tone shading, painter's order, a framed card with live readout, and calm eased motion—for docs, landing pages, and interactive explainers (framework-free or React/Next.js, with optional in-perspective WebGL).",
  },
  {
    slug: "ai-output-judgement",
    user: "kemiljk",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-ai-output-judgement/SKILL.md",
    githubUrl:
      "https://github.com/kemiljk/skills/blob/main/skills/dxe-ai-output-judgement/SKILL.md",
    name: "dxe-ai-output-judgement",
    topics: ["craft", "tooling"],
    description:
      "Critique generated UI, copy, or code when the user requests a quality review of AI output.",
  },
  {
    slug: "android-native-ui",
    user: "kemiljk",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-android-native-ui/SKILL.md",
    githubUrl:
      "https://github.com/kemiljk/skills/blob/main/skills/dxe-android-native-ui/SKILL.md",
    name: "dxe-android-native-ui",
    topics: ["frontend", "interaction", "visual"],
    description:
      "Build or review Android interfaces in Compose or Views, including Material conventions, accessibility, adaptive layout, and state.",
  },
  {
    slug: "apple-native-ui",
    user: "kemiljk",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-apple-native-ui/SKILL.md",
    githubUrl:
      "https://github.com/kemiljk/skills/blob/main/skills/dxe-apple-native-ui/SKILL.md",
    name: "dxe-apple-native-ui",
    topics: ["frontend", "interaction", "visual"],
    description:
      "Build or review native Apple interfaces, including platform controls, accessibility, state, navigation, and macOS window behavior.",
  },
  {
    slug: "design-engineering",
    user: "kemiljk",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-design-engineering/SKILL.md",
    githubUrl:
      "https://github.com/kemiljk/skills/blob/main/skills/dxe-design-engineering/SKILL.md",
    name: "dxe-design-engineering",
    topics: ["craft", "frontend", "visual"],
    description:
      "Translate design intent into production components or improve collaboration between design and engineering.",
  },
  {
    slug: "design-for-repetition",
    user: "kemiljk",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-design-for-repetition/SKILL.md",
    githubUrl:
      "https://github.com/kemiljk/skills/blob/main/skills/dxe-design-for-repetition/SKILL.md",
    name: "dxe-design-for-repetition",
    topics: ["craft", "frontend", "visual"],
    description:
      "Improve workflows used repeatedly by examining recurring effort, waiting, setup, interruption, context retention, and expert paths. Use when an experience works once but may become tiring or inefficient in regular use.",
  },
  {
    slug: "design-system-evolution",
    user: "kemiljk",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-design-system-evolution/SKILL.md",
    githubUrl:
      "https://github.com/kemiljk/skills/blob/main/skills/dxe-design-system-evolution/SKILL.md",
    name: "dxe-design-system-evolution",
    topics: ["systems", "craft", "frontend"],
    description:
      "Decide how an existing design system should evolve: reuse a component, add a variant, change its API, or introduce a new pattern. Use when real design or code consumers expose a mismatch and a bounded compatibility or migration decision is needed.",
  },
  {
    slug: "dxe",
    user: "kemiljk",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe/SKILL.md",
    githubUrl:
      "https://github.com/kemiljk/skills/blob/main/skills/dxe/SKILL.md",
    name: "dxe",
    topics: ["craft", "frontend", "visual"],
    description:
      "Review a repository or UI surface for design engineering quality. Use for a DXE pass or broad interface review; fix only when requested and load specialist guidance from evidence.",
  },
  {
    slug: "fluid-design",
    user: "kemiljk",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-fluid-design/SKILL.md",
    githubUrl:
      "https://github.com/kemiljk/skills/blob/main/skills/dxe-fluid-design/SKILL.md",
    name: "dxe-fluid-design",
    topics: ["motion", "visual", "frontend"],
    description:
      "Design or refine springs, gestures, and interruptible motion when physical continuity or direct manipulation matters.",
  },
  {
    slug: "hiring-manager-bar",
    user: "kemiljk",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-hiring-manager-bar/SKILL.md",
    githubUrl:
      "https://github.com/kemiljk/skills/blob/main/skills/dxe-hiring-manager-bar/SKILL.md",
    name: "dxe-hiring-manager-bar",
    topics: ["craft", "tooling"],
    description:
      "Review a job-seeking portfolio against Karl Koch's hiring manager bar and recommend prioritized changes to site code and content. Use for portfolio readiness, hiring clarity, or a portfolio review with actionable implementation guidance.",
  },
  {
    slug: "humane-functionalism",
    user: "kemiljk",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-humane-functionalism/SKILL.md",
    githubUrl:
      "https://github.com/kemiljk/skills/blob/main/skills/dxe-humane-functionalism/SKILL.md",
    name: "dxe-humane-functionalism",
    topics: ["craft", "interaction", "visual"],
    description:
      "Improve UI and UX through Danish functionalism. Use for a Danish functionalist design pass on a screen or flow, grounding hierarchy, interaction, human fit, and craft in actual use.",
  },
  {
    slug: "intentional-craft",
    user: "kemiljk",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-intentional-craft/SKILL.md",
    githubUrl:
      "https://github.com/kemiljk/skills/blob/main/skills/dxe-intentional-craft/SKILL.md",
    name: "dxe-intentional-craft",
    topics: ["craft", "interaction", "visual"],
    description:
      "Develop or refine design and engineering ideas through Apple's Intention film: connect a human outcome to focused scope, implementation choices, and evidence of craft. Use when this lens is requested or a substantial idea needs an experience-led direction.",
  },
  {
    slug: "interaction-contracts",
    user: "kemiljk",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-interaction-contracts/SKILL.md",
    githubUrl:
      "https://github.com/kemiljk/skills/blob/main/skills/dxe-interaction-contracts/SKILL.md",
    name: "dxe-interaction-contracts",
    topics: ["interaction", "craft", "frontend"],
    description:
      "Define or review the behaviour promised by an interaction before or during implementation: triggers, state changes, persistence, interruption, recovery, and acceptance checks. Use when a mockup or component leaves consequential behaviour unresolved.",
  },
  {
    slug: "interface-affordances",
    user: "kemiljk",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-interface-affordances/SKILL.md",
    githubUrl:
      "https://github.com/kemiljk/skills/blob/main/skills/dxe-interface-affordances/SKILL.md",
    name: "dxe-interface-affordances",
    topics: ["interaction", "craft", "frontend"],
    description:
      "Fix unclear interaction cues, hidden actions, weak hit targets, or mismatches between a control’s appearance and behavior.",
  },
  {
    slug: "modern-css-html",
    user: "kemiljk",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-modern-css-html/SKILL.md",
    githubUrl:
      "https://github.com/kemiljk/skills/blob/main/skills/dxe-modern-css-html/SKILL.md",
    name: "dxe-modern-css-html",
    topics: ["frontend", "accessibility", "craft"],
    description:
      "Choose native CSS and HTML features, assess browser support, or replace legacy workarounds with progressive enhancement.",
  },
  {
    slug: "product-delight",
    user: "kemiljk",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-product-delight/SKILL.md",
    githubUrl:
      "https://github.com/kemiljk/skills/blob/main/skills/dxe-product-delight/SKILL.md",
    name: "dxe-product-delight",
    topics: ["craft", "interaction", "visual"],
    description:
      "Improve product care, anticipation, and useful feedback when the user asks for delight or polish.",
  },
  {
    slug: "prototype-to-production",
    user: "kemiljk",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-prototype-to-production/SKILL.md",
    githubUrl:
      "https://github.com/kemiljk/skills/blob/main/skills/dxe-prototype-to-production/SKILL.md",
    name: "dxe-prototype-to-production",
    topics: ["craft", "frontend", "visual"],
    description:
      "Harden an existing prototype for real use, including failure states, accessibility, security boundaries, and maintainability.",
  },
  {
    slug: "real-content-design",
    user: "kemiljk",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-real-content-design/SKILL.md",
    githubUrl:
      "https://github.com/kemiljk/skills/blob/main/skills/dxe-real-content-design/SKILL.md",
    name: "dxe-real-content-design",
    topics: ["craft", "frontend", "visual"],
    description:
      "Shape interface structure using representative content before layout decisions settle. Use when placeholders, uniform examples, incomplete records, or mixed content types may hide problems in hierarchy, comparison, navigation, or component design.",
  },
  {
    slug: "semantic-html-first",
    user: "kemiljk",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-semantic-html-first/SKILL.md",
    githubUrl:
      "https://github.com/kemiljk/skills/blob/main/skills/dxe-semantic-html-first/SKILL.md",
    name: "dxe-semantic-html-first",
    topics: ["frontend", "accessibility", "craft"],
    description:
      "Choose HTML semantics and accessible behavior for controls, forms, and custom interaction primitives.",
  },
  {
    slug: "subtractive-design",
    user: "kemiljk",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-subtractive-design/SKILL.md",
    githubUrl:
      "https://github.com/kemiljk/skills/blob/main/skills/dxe-subtractive-design/SKILL.md",
    name: "dxe-subtractive-design",
    topics: ["craft", "frontend", "visual"],
    description:
      "Simplify noisy interfaces and evaluate whether proposed UI additions serve a concrete user need.",
  },
  {
    slug: "write-first-design",
    user: "kemiljk",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-write-first-design/SKILL.md",
    githubUrl:
      "https://github.com/kemiljk/skills/blob/main/skills/dxe-write-first-design/SKILL.md",
    name: "dxe-write-first-design",
    topics: ["craft", "frontend", "visual"],
    description:
      "Clarify uncertain product decisions in a short written brief before substantial design or implementation work.",
  },
  {
    slug: "build-design-system",
    user: "arla6ka",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/arla6ka/skills/main/skills/build-design-system/SKILL.md",
    githubUrl:
      "https://github.com/arla6ka/skills/blob/main/skills/build-design-system/SKILL.md",
    name: "build-design-system",
    topics: ["systems", "craft", "frontend"],
    description:
      'Use when an ask names one phase of design system work, such as "extract tokens from the app" or "add states and specs to our Button", or for an empty repo, such as "start a design system from scratch". A whole-app ask on a shipped app ("we need a design system") goes to design-system-boss when it is installed. Moving an app onto an existing system is migrate-design-system.',
  },
  {
    slug: "component-docs",
    user: "arla6ka",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/arla6ka/skills/main/skills/component-docs/SKILL.md",
    githubUrl:
      "https://github.com/arla6ka/skills/blob/main/skills/component-docs/SKILL.md",
    name: "component-docs",
    topics: ["systems", "craft", "frontend"],
    description:
      'Writes one component\'s documentation entry from its code, stories and real call sites, in a Geist-style page order. Use for "document the button", "write docs for Select", "what states does Toast have", usage rules for a component, or a new or changed component. Skip foundations, overview pages and multi-component patterns. Docs for a whole design system go to design-system-boss.',
  },
  {
    slug: "design-system-boss",
    user: "arla6ka",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/arla6ka/skills/main/skills/design-system-boss/SKILL.md",
    githubUrl:
      "https://github.com/arla6ka/skills/blob/main/skills/design-system-boss/SKILL.md",
    name: "design-system-boss",
    topics: ["systems", "craft", "frontend"],
    description:
      'Use for vague whole-app design system asks on an app that already ships UI, like "our UI is a mess, fix it", "we need a design system", "we hardcode colors everywhere", "make the buttons consistent for an upstream PR", "document our whole design system" or "check the app before I ship". Triages the app, then runs the design.how skills in order. One named screen goes to ui-review, one component to component-docs, an empty repo to build-design-system.',
  },
  {
    slug: "migrate-design-system",
    user: "arla6ka",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/arla6ka/skills/main/skills/migrate-design-system/SKILL.md",
    githubUrl:
      "https://github.com/arla6ka/skills/blob/main/skills/migrate-design-system/SKILL.md",
    name: "migrate-design-system",
    topics: ["systems", "craft", "frontend"],
    description:
      'Use when an app has to move onto a design system that already exists, such as "migrate the app to our design system", "move every screen onto the new components", a rollout, or an adoption audit. When design-system-boss is installed and nobody has checked the system\'s specs, the boss triages first, since a migration copies a weak system\'s gaps everywhere. Not for making the system.',
  },
  {
    slug: "token-mapping",
    user: "arla6ka",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/arla6ka/skills/main/skills/token-mapping/SKILL.md",
    githubUrl:
      "https://github.com/arla6ka/skills/blob/main/skills/token-mapping/SKILL.md",
    name: "token-mapping",
    topics: ["systems", "color", "frontend"],
    description:
      'Reports how hardcoded style values on a page, file or diff map onto a project\'s existing design tokens, purpose first, then value. Use for "are we using our tokens here", "which hardcoded colors map to which tokens", a token audit or planning a token migration. It never edits and never creates or renames tokens. Fixes and whole-app consistency go to design-system-boss.',
  },
  {
    slug: "ui-review",
    user: "arla6ka",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/arla6ka/skills/main/skills/ui-review/SKILL.md",
    githubUrl:
      "https://github.com/arla6ka/skills/blob/main/skills/ui-review/SKILL.md",
    name: "ui-review",
    topics: ["craft", "visual", "frontend"],
    description:
      'Critiques a screen, flow, prototype or running build against agreed criteria, accessibility included, and ranks findings by severity. Use for "check this page before I ship", "is this flow ready", "is it accessible", keyboard or screen-reader checks, "it feels off on my phone", "it feels janky", or a second read on UI. A whole-app ship check goes to design-system-boss, token compliance to token-mapping.',
  },
  {
    slug: "ponytail",
    user: "DietrichGebert",
    repo: "ponytail",
    rawUrl:
      "https://raw.githubusercontent.com/DietrichGebert/ponytail/main/skills/ponytail/SKILL.md",
    githubUrl:
      "https://github.com/DietrichGebert/ponytail/blob/main/skills/ponytail/SKILL.md",
    name: "ponytail",
    topics: ["craft", "visual", "frontend", "systems"],
    description: ">",
  },
  {
    slug: "ponytail-audit",
    user: "DietrichGebert",
    repo: "ponytail",
    rawUrl:
      "https://raw.githubusercontent.com/DietrichGebert/ponytail/main/skills/ponytail-audit/SKILL.md",
    githubUrl:
      "https://github.com/DietrichGebert/ponytail/blob/main/skills/ponytail-audit/SKILL.md",
    name: "ponytail-audit",
    topics: ["craft", "visual", "frontend", "systems"],
    description: ">",
  },
  {
    slug: "ponytail-debt",
    user: "DietrichGebert",
    repo: "ponytail",
    rawUrl:
      "https://raw.githubusercontent.com/DietrichGebert/ponytail/main/skills/ponytail-debt/SKILL.md",
    githubUrl:
      "https://github.com/DietrichGebert/ponytail/blob/main/skills/ponytail-debt/SKILL.md",
    name: "ponytail-debt",
    topics: ["craft", "visual", "frontend", "systems"],
    description: ">",
  },
  {
    slug: "ponytail-gain",
    user: "DietrichGebert",
    repo: "ponytail",
    rawUrl:
      "https://raw.githubusercontent.com/DietrichGebert/ponytail/main/skills/ponytail-gain/SKILL.md",
    githubUrl:
      "https://github.com/DietrichGebert/ponytail/blob/main/skills/ponytail-gain/SKILL.md",
    name: "ponytail-gain",
    topics: ["craft", "visual", "frontend", "systems"],
    description: ">",
  },
  {
    slug: "ponytail-help",
    user: "DietrichGebert",
    repo: "ponytail",
    rawUrl:
      "https://raw.githubusercontent.com/DietrichGebert/ponytail/main/skills/ponytail-help/SKILL.md",
    githubUrl:
      "https://github.com/DietrichGebert/ponytail/blob/main/skills/ponytail-help/SKILL.md",
    name: "ponytail-help",
    topics: ["craft", "visual", "frontend", "systems"],
    description: ">",
  },
  {
    slug: "ponytail-review",
    user: "DietrichGebert",
    repo: "ponytail",
    rawUrl:
      "https://raw.githubusercontent.com/DietrichGebert/ponytail/main/skills/ponytail-review/SKILL.md",
    githubUrl:
      "https://github.com/DietrichGebert/ponytail/blob/main/skills/ponytail-review/SKILL.md",
    name: "ponytail-review",
    topics: ["craft", "visual", "frontend", "systems"],
    description: ">",
  },
  {
    slug: "graphify",
    user: "Graphify-Labs",
    repo: "graphify",
    rawUrl:
      "https://raw.githubusercontent.com/Graphify-Labs/graphify/main/skills/graphify/skill.md",
    githubUrl:
      "https://github.com/Graphify-Labs/graphify/blob/main/skills/graphify/skill.md",
    name: "graphify",
    topics: ["visual", "frontend", "craft"],
    description:
      "any input (code, docs, papers, images) → knowledge graph → clustered communities → HTML + JSON + audit report",
  },
  {
    slug: "api-and-interface-design",
    user: "addyosmani",
    repo: "agent-skills",
    rawUrl:
      "https://raw.githubusercontent.com/addyosmani/agent-skills/main/skills/api-and-interface-design/SKILL.md",
    githubUrl:
      "https://github.com/addyosmani/agent-skills/blob/main/skills/api-and-interface-design/SKILL.md",
    name: "api-and-interface-design",
    topics: ["frontend", "systems", "architecture"],
    description:
      "Guides stable API and interface design. Use when designing APIs, module boundaries, or any public interface. Use when creating REST or GraphQL endpoints, defining type contracts between modules, or establishing boundaries between frontend and backend.",
  },
  {
    slug: "browser-testing-with-devtools",
    user: "addyosmani",
    repo: "agent-skills",
    rawUrl:
      "https://raw.githubusercontent.com/addyosmani/agent-skills/main/skills/browser-testing-with-devtools/SKILL.md",
    githubUrl:
      "https://github.com/addyosmani/agent-skills/blob/main/skills/browser-testing-with-devtools/SKILL.md",
    name: "browser-testing-with-devtools",
    topics: ["testing", "frontend", "tooling"],
    description:
      "Tests in real browsers via Chrome DevTools MCP. Use when building or debugging anything that runs in a browser. Use when you need to inspect the DOM, capture console errors, analyze network requests, profile performance, or verify visual output with real runtime data. Requires the chrome-devtools MCP server to be configured.",
  },
  {
    slug: "understand",
    user: "Egonex-AI",
    repo: "Understand-Anything",
    rawUrl:
      "https://raw.githubusercontent.com/Egonex-AI/Understand-Anything/main/understand-anything-plugin/skills/understand/SKILL.md",
    githubUrl:
      "https://github.com/Egonex-AI/Understand-Anything/blob/main/understand-anything-plugin/skills/understand/SKILL.md",
    name: "understand",
    topics: ["craft", "frontend", "tooling"],
    description:
      "Analyze a codebase to produce an interactive knowledge graph for understanding architecture, components, and relationships",
  },
  {
    slug: "understand-chat",
    user: "Egonex-AI",
    repo: "Understand-Anything",
    rawUrl:
      "https://raw.githubusercontent.com/Egonex-AI/Understand-Anything/main/understand-anything-plugin/skills/understand-chat/SKILL.md",
    githubUrl:
      "https://github.com/Egonex-AI/Understand-Anything/blob/main/understand-anything-plugin/skills/understand-chat/SKILL.md",
    name: "understand-chat",
    topics: ["craft", "frontend", "tooling"],
    description:
      "Use when you need to ask questions about a codebase or understand code using a knowledge graph",
  },
  {
    slug: "understand-dashboard",
    user: "Egonex-AI",
    repo: "Understand-Anything",
    rawUrl:
      "https://raw.githubusercontent.com/Egonex-AI/Understand-Anything/main/understand-anything-plugin/skills/understand-dashboard/SKILL.md",
    githubUrl:
      "https://github.com/Egonex-AI/Understand-Anything/blob/main/understand-anything-plugin/skills/understand-dashboard/SKILL.md",
    name: "understand-dashboard",
    topics: ["craft", "frontend", "tooling"],
    description:
      "Launch the interactive web dashboard to visualize a codebase's knowledge graph",
  },
  {
    slug: "understand-diff",
    user: "Egonex-AI",
    repo: "Understand-Anything",
    rawUrl:
      "https://raw.githubusercontent.com/Egonex-AI/Understand-Anything/main/understand-anything-plugin/skills/understand-diff/SKILL.md",
    githubUrl:
      "https://github.com/Egonex-AI/Understand-Anything/blob/main/understand-anything-plugin/skills/understand-diff/SKILL.md",
    name: "understand-diff",
    topics: ["craft", "frontend", "tooling"],
    description:
      "Use when you need to analyze git diffs or pull requests to understand what changed, affected components, and risks",
  },
  {
    slug: "understand-domain",
    user: "Egonex-AI",
    repo: "Understand-Anything",
    rawUrl:
      "https://raw.githubusercontent.com/Egonex-AI/Understand-Anything/main/understand-anything-plugin/skills/understand-domain/SKILL.md",
    githubUrl:
      "https://github.com/Egonex-AI/Understand-Anything/blob/main/understand-anything-plugin/skills/understand-domain/SKILL.md",
    name: "understand-domain",
    topics: ["craft", "frontend", "tooling"],
    description:
      "Extract business domain knowledge from a codebase and generate an interactive domain flow graph. Works standalone (lightweight scan) or derives from an existing /understand knowledge graph.",
  },
  {
    slug: "understand-explain",
    user: "Egonex-AI",
    repo: "Understand-Anything",
    rawUrl:
      "https://raw.githubusercontent.com/Egonex-AI/Understand-Anything/main/understand-anything-plugin/skills/understand-explain/SKILL.md",
    githubUrl:
      "https://github.com/Egonex-AI/Understand-Anything/blob/main/understand-anything-plugin/skills/understand-explain/SKILL.md",
    name: "understand-explain",
    topics: ["craft", "frontend", "tooling"],
    description:
      "Use when you need a deep-dive explanation of a specific file, function, or module in the codebase",
  },
  {
    slug: "understand-figma",
    user: "Egonex-AI",
    repo: "Understand-Anything",
    rawUrl:
      "https://raw.githubusercontent.com/Egonex-AI/Understand-Anything/main/understand-anything-plugin/skills/understand-figma/SKILL.md",
    githubUrl:
      "https://github.com/Egonex-AI/Understand-Anything/blob/main/understand-anything-plugin/skills/understand-figma/SKILL.md",
    name: "understand-figma",
    topics: ["systems", "frontend", "tooling"],
    description:
      'Analyze a Figma file via the Figma REST API and generate an interactive design knowledge graph (pages, screens, components, component sets, instances, design tokens) with a kind:"design" dashboard.',
  },
  {
    slug: "understand-knowledge",
    user: "Egonex-AI",
    repo: "Understand-Anything",
    rawUrl:
      "https://raw.githubusercontent.com/Egonex-AI/Understand-Anything/main/understand-anything-plugin/skills/understand-knowledge/SKILL.md",
    githubUrl:
      "https://github.com/Egonex-AI/Understand-Anything/blob/main/understand-anything-plugin/skills/understand-knowledge/SKILL.md",
    name: "understand-knowledge",
    topics: ["craft", "frontend", "tooling"],
    description:
      "Analyze a Karpathy-pattern LLM wiki knowledge base and generate an interactive knowledge graph with entity extraction, implicit relationships, and topic clustering.",
  },
  {
    slug: "understand-onboard",
    user: "Egonex-AI",
    repo: "Understand-Anything",
    rawUrl:
      "https://raw.githubusercontent.com/Egonex-AI/Understand-Anything/main/understand-anything-plugin/skills/understand-onboard/SKILL.md",
    githubUrl:
      "https://github.com/Egonex-AI/Understand-Anything/blob/main/understand-anything-plugin/skills/understand-onboard/SKILL.md",
    name: "understand-onboard",
    topics: ["craft", "frontend", "tooling"],
    description:
      "Use when you need to generate an onboarding guide for new team members joining a project",
  },
  {
    slug: "archify",
    user: "tt-a1i",
    repo: "archify",
    rawUrl:
      "https://raw.githubusercontent.com/tt-a1i/archify/main/archify/SKILL.md",
    githubUrl: "https://github.com/tt-a1i/archify/blob/main/archify/SKILL.md",
    name: "archify",
    topics: ["architecture", "craft", "frontend"],
    description:
      "Create polished, validated architecture, workflow, sequence, data-flow, and lifecycle/state diagrams as explorable standalone HTML with inline SVG, dark/light themes, optional trace motion, and PNG/JPEG/WebP/SVG/WebM export. Accept plain-language requirements or pasted Mermaid flowchart, sequenceDiagram, and stateDiagram input; inspect repository evidence when the diagram must reflect real code. Use when the user asks to visualize system architecture, infrastructure, cloud/security/network topology, technical workflows, API call sequences, request lifecycles, data pipelines, ETL/ELT, data lineage, state machines, or to convert/beautify Mermaid. Also use for everyday subjects with steps, parts, relationships, or states: a leave or travel plan, an application or approval process, a back-and-forth such as renting, where money or documents go, or where an application or order stands. Not for numeric charts or dashboards.",
  },
  {
    slug: "archify-review",
    user: "tt-a1i",
    repo: "archify",
    rawUrl:
      "https://raw.githubusercontent.com/tt-a1i/archify/main/.agents/skills/archify-review/SKILL.md",
    githubUrl:
      "https://github.com/tt-a1i/archify/blob/main/.agents/skills/archify-review/SKILL.md",
    name: "archify-review",
    topics: ["architecture", "craft", "frontend"],
    description:
      "Review Archify issues, PRs, or code through value, cost, and impact to support evidence-based maintenance decisions. Use for issue triage, change reviews, and code quality assessments.",
  },
  {
    slug: "component-canvas",
    user: "ibelick",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/ibelick/skills/main/skills/component-canvas/SKILL.md",
    githubUrl:
      "https://github.com/ibelick/skills/blob/main/skills/component-canvas/SKILL.md",
    name: "component-canvas",
    topics: ["systems", "interaction", "frontend"],
    description:
      "Build a full-screen, interactive canvas to explore existing UI components and their variants with pan and zoom.",
  },
  {
    slug: "hairline-adopt",
    user: "lucasmarkes",
    repo: "hairline",
    rawUrl:
      "https://raw.githubusercontent.com/lucasmarkes/hairline/main/skills/hairline-adopt/SKILL.md",
    githubUrl:
      "https://github.com/lucasmarkes/hairline/blob/main/skills/hairline-adopt/SKILL.md",
    name: "hairline-adopt",
    topics: ["visual", "interaction", "craft", "frontend"],
    description:
      "Use when someone has an SVG (an icon, a logo, an illustration) and wants it as a Hairline figure, or runs /hairline-adopt with a file. Reads the drawing, rebuilds its object as an isometric line figure on the engine of @lucasmarkes/hairline, and gives it a gesture that answers the pointer.",
  },
  {
    slug: "cinematic-shot",
    user: "1weiho",
    repo: "cinematic-shot",
    rawUrl:
      "https://raw.githubusercontent.com/1weiho/cinematic-shot/main/skills/cinematic-shot/SKILL.md",
    githubUrl:
      "https://github.com/1weiho/cinematic-shot/blob/main/skills/cinematic-shot/SKILL.md",
    files: ["references/look.md", "references/shot-list-example.md"],
    name: "cinematic-shot",
    topics: ["video", "visual", "craft"],
    description:
      'Shoot software UI like a film. A sequence of hero shots, each a steep, oblique, extreme close-up of the interface floating in black, with a razor-thin focal plane, a slow motivated camera drift, and UI that acts on its own, hard-cut on the action, ending on one line of copy and a still logo. Use when asked for a launch video, product film, feature trailer, teaser, promo clip, hero shot, or any "cinematic" footage of an app or UI. This skill covers camera, framing, light, and edit. It is stack-agnostic.',
  },
  {
    slug: "feel",
    user: "diip3sh",
    repo: "feel",
    rawUrl: "https://raw.githubusercontent.com/diip3sh/feel/main/SKILL.md",
    githubUrl: "https://github.com/diip3sh/feel/blob/main/SKILL.md",
    name: "feel",
    topics: ["motion", "interaction", "frontend", "craft"],
    description:
      'Build UI interactions whose motion comes from a physical model instead of durations and easing curves. Turn a feel described in words ("a toggle that feels heavy", "a drawer with a magnetic snap", "a card you throw into a corner", "a knob with heavy detents", "a sticky slider") into a production component driven by mass, stiffness, damping and force fields (magnets, friction, walls), on a line, in a plane or around a dial, plus a test rig that plots position, velocity and the force field, overlays the model\'s prediction on the measured motion, and exports the same spring to Framer Motion, react-spring, SwiftUI, Compose or CSS linear(). Use this whenever someone asks for an animation, transition, spring, gesture, drag, flick, snap points, bottom sheet, toggle, slider, carousel or any micro-interaction that should "feel" a certain way, or wants to tune or explain a spring, even if they never say "physics".',
  },
  {
    slug: "playthru",
    user: "diip3sh",
    repo: "playthrou",
    rawUrl:
      "https://raw.githubusercontent.com/diip3sh/playthrou/main/skills/playthru/SKILL.md",
    githubUrl:
      "https://github.com/diip3sh/playthrou/blob/main/skills/playthru/SKILL.md",
    name: "playthru",
    topics: ["interaction", "motion", "frontend", "craft"],
    description:
      "Add a scripted, looping product demo to a website using the playthru library. A fake cursor glides over the real UI, clicks, types and zooms the camera in, with no video file. Use when the user wants a hero demo, product walkthrough, animated \"how it works\" section, or a self-playing demo of their app on a landing page, or mentions playthru.",
  },
  {
    slug: "regards-art-direction",
    user: "filipwojda",
    repo: "regards-skill",
    rawUrl:
      "https://raw.githubusercontent.com/filipwojda/regards-skill/main/skills/regards-art-direction/SKILL.md",
    githubUrl:
      "https://github.com/filipwojda/regards-skill/blob/main/skills/regards-art-direction/SKILL.md",
    name: "regards-art-direction",
    topics: ["taste", "visual", "craft", "frontend"],
    description:
      'Art direction for websites from live research on regards.design, a hand-picked index of real website sections searchable by look. A fork of tasteskill v2 (MIT, Leonxlnx) that keeps its inventory, idea test, open-collection pictures, real-browser inspector and look-and-fix loop, and replaces the deal of 20 fixed directions with a search of real sections for this one brief. Use it whenever you design, redesign, restyle, polish or review a landing page, marketing site, portfolio, product page, one-pager, hero or any public-facing web page, in any stack, and when the user says a page looks generic, templated, "AI-made" or like every other site. Needs the regards.design MCP server for the research step. Not for dashboards or app screens.',
  },
  {
    slug: "anatomy-asset",
    user: "Teddarific",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/Teddarific/skills/main/skills/anatomy-asset/SKILL.md",
    githubUrl:
      "https://github.com/Teddarific/skills/blob/main/skills/anatomy-asset/SKILL.md",
    files: [
      "references/concepts.md",
      "references/craft.md",
      "references/composition.md",
      "references/brand.md",
      "references/export.md",
      "references/verify.md",
      "references/motion.md",
      "references/webgl.md",
      "references/3d.md",
      "references/react.md",
    ],
    name: "anatomy-asset",
    topics: ["visual", "craft", "motion", "frontend"],
    description:
      'Make crafted, highly detailed isometric SVG assets for landing pages, product sites, launch posts, social cards and decks — a hero object, a set of spot illustrations, a feature-tile scene — drawn as real, well-made physical things with many small precise solid parts, four-tone shading, correct painter\'s order and calm CSS-only ambient motion, mostly monochrome with brand accents. Use this when someone wants a nice-looking illustration, hero image, product visual, spot illustration, icon set, isometric artwork, "Linear-style" or "premium" drawing, or a visual for a section of a site, where the goal is a striking, on-brand picture rather than a diagram that explains how something works. Ships a standalone .svg that works as <img>, inline or in design tools, plus a preview page; can add WebGL shaders or the 3D mode when asked. For interactive figures that explain a technical concept with a live readout, use the anatomy skill instead.',
  },
  {
    slug: "quartz",
    user: "arla6ka",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/arla6ka/skills/main/systems/quartz/SKILL.md",
    githubUrl:
      "https://github.com/arla6ka/skills/blob/main/systems/quartz/SKILL.md",
    name: "quartz",
    topics: ["systems", "visual", "frontend"],
    description:
      "Quartz design system rules for this project's UI. Use when building or changing any screen, component, form or style, when porting an existing screen onto Quartz, or when checking UI against Quartz.",
  },
  {
    slug: "lime",
    user: "arla6ka",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/arla6ka/skills/main/systems/lime/SKILL.md",
    githubUrl:
      "https://github.com/arla6ka/skills/blob/main/systems/lime/SKILL.md",
    name: "lime",
    topics: ["systems", "visual", "frontend"],
    description:
      "Lime design system rules for this project's UI. Use when building or changing any screen, component, form or style, when porting an existing screen onto Lime, or when checking UI against Lime.",
  },
  {
    slug: "figma-code-workflows",
    user: "figma",
    repo: "mcp-server-guide",
    rawUrl:
      "https://raw.githubusercontent.com/figma/mcp-server-guide/main/skills/figma-code-workflows/SKILL.md",
    githubUrl:
      "https://github.com/figma/mcp-server-guide/blob/main/skills/figma-code-workflows/SKILL.md",
    name: "figma-code-workflows",
    topics: ["tooling", "frontend", "systems"],
    description:
      "Import or upload local HTML or project files into Figma, choose editable Design frames, runnable Code Layers or standalone Code (also known as Make), and repair imported previews. Use only when the user explicitly names editable Design layers, a runnable Code Layer, or a standalone Code/Make file, or supplies a Figma file key/link as the import destination. Generic code or code-component requests need output clarification before using this workflow.",
  },
  {
    slug: "figma-spec",
    user: "figma",
    repo: "mcp-server-guide",
    rawUrl:
      "https://raw.githubusercontent.com/figma/mcp-server-guide/main/skills/figma-spec/SKILL.md",
    githubUrl:
      "https://github.com/figma/mcp-server-guide/blob/main/skills/figma-spec/SKILL.md",
    name: "figma-spec",
    topics: ["systems", "craft", "frontend"],
    description:
      "This skill is required to create, read, edit, review, or comment on Figma specs. You must read it when working on a PRD, brief, RFC or any kind of document in either a standalone Figma spec or a Figma spec embedded in a Figma Design or Figjam file.",
  },
  {
    slug: "transitions-ui-generation",
    user: "Jakubantalik",
    repo: "transitions.dev",
    rawUrl:
      "https://raw.githubusercontent.com/Jakubantalik/transitions.dev/main/skills/transitions-ui-generation/SKILL.md",
    githubUrl:
      "https://github.com/Jakubantalik/transitions.dev/blob/main/skills/transitions-ui-generation/SKILL.md",
    name: "transitions-ui-generation",
    topics: ["motion", "visual", "interaction", "frontend"],
    description:
      "Make any UI appear as if an AI agent is generating it. A dotted wireframe is drawn from the element's own structure (outline, boxes, text lines, icon paths, with guides, corner handles and size labels), then the real UI is revealed behind a scan line with a fade on a smooth ease-out. Two modes, skeleton and skeleton + generation texts (an agent log, the motion CSS being written, and a step line). One dependency-free runtime that works with any framework (vanilla, React, Next.js, Vue, Svelte). Use when the user asks for a \"generation animation\", \"AI generating the UI\", \"agent building the component\", \"build-in animation\", \"wireframe to UI reveal\", \"skeleton generation\", \"dotted wireframe\", \"matrix dots\", \"make it look generated\", \"futuristic reveal\", \"generative UI loading\", or for an AI product that should show its output being built. Also the commands transitions generate, transitions generate texts and transitions generate preview.",
  },
  {
    slug: "figma",
    user: "heygen-com",
    repo: "hyperframes",
    rawUrl:
      "https://raw.githubusercontent.com/heygen-com/hyperframes/main/skills/figma/SKILL.md",
    githubUrl:
      "https://github.com/heygen-com/hyperframes/blob/main/skills/figma/SKILL.md",
    name: "figma",
    topics: ["video", "remotion", "motion"],
    description:
      "Import Figma content into a HyperFrames composition — rendered assets, brand tokens, components, storyboard sections → reconstructed motion (frames read as states, not slides) (REST/CLI), connector-assisted motion when available, and shaders from a connector or native export. Use when the user pastes a figma.com link or asks to bring a Figma design, frame, logo, brand, or animation into a video/composition.",
  },
  {
    slug: "hyperframes-cli",
    user: "heygen-com",
    repo: "hyperframes",
    rawUrl:
      "https://raw.githubusercontent.com/heygen-com/hyperframes/main/skills/hyperframes-cli/SKILL.md",
    githubUrl:
      "https://github.com/heygen-com/hyperframes/blob/main/skills/hyperframes-cli/SKILL.md",
    name: "hyperframes-cli",
    topics: ["video", "remotion", "motion"],
    description:
      "Use the HyperFrames CLI development loop: init, add, catalog, capture, lint, check, snapshot, compare, grade-compare, preview, play, present, beats, keyframes, single or batch render, publish, cloud, cloudrun, feedback, lambda, doctor, browser, info, upgrade, skills, compositions, timeline, history, clean, docs, benchmark, telemetry, transcribe, auth, tts, and remove-background. Also use when diagnosing build or render failures. validate, inspect, and layout are deprecated aliases; use check. Covers local, HeyGen-hosted cloud, AWS Lambda, and Google Cloud Run rendering.",
  },
  {
    slug: "hyperframes-registry",
    user: "heygen-com",
    repo: "hyperframes",
    rawUrl:
      "https://raw.githubusercontent.com/heygen-com/hyperframes/main/skills/hyperframes-registry/SKILL.md",
    githubUrl:
      "https://github.com/heygen-com/hyperframes/blob/main/skills/hyperframes-registry/SKILL.md",
    name: "hyperframes-registry",
    topics: ["video", "remotion", "motion"],
    description:
      "Search, install, and wire registry blocks and components into HyperFrames compositions. Use BEFORE hand-building any named visual — whenever a brief, a user, or a storyboard names a look, effect, treatment, or transition such as CRT scanlines, glitch, chromatic aberration, film grain, a shimmer sweep, a chart, a code or terminal window, a map, or a confetti burst — because roughly 400 hosted items already cover many of them and the search ranks all of them with nothing installed, no project, and no account. Also use when running hyperframes add or hyperframes catalog, installing one item or every block matching a tag, wiring an installed item into index.html, or working with hyperframes.json. Covers discovery, install locations, block sub-composition wiring, component snippet merging, and authoring a new block or component to contribute upstream (idea → scaffold → validate → PR).",
  },
  {
    slug: "media-use",
    user: "heygen-com",
    repo: "hyperframes",
    rawUrl:
      "https://raw.githubusercontent.com/heygen-com/hyperframes/main/skills/media-use/SKILL.md",
    githubUrl:
      "https://github.com/heygen-com/hyperframes/blob/main/skills/media-use/SKILL.md",
    name: "media-use",
    topics: ["video", "remotion", "motion"],
    description:
      "Agent Media OS for a HyperFrames project. Resolve BGM, SFX, image, icon, brand logo, voice, color grade, or LUT into a frozen local file or paste-ready block + ledger record (one verb, `resolve`); generate via TTS / music / image models when the catalog misses; produce voiceover, transcription, captions, and background removal through one shared audio engine; operate on media (cut / reframe / transform); and reuse assets across projects. Also use for vague feedback that real footage looks dark, flat, boring, should feel retro/camcorder/print/ASCII, needs privacy, or needs a media reveal. When the host app provides its own music or sound-effect tools, use those for music and sound effects; `resolve --type bgm|sfx` needs the heygen CLI. When `HEYGEN_API_BASE` is set, HeyGen calls go through that host with no CLI sign-in.",
  },
  {
    slug: "slideshow",
    user: "heygen-com",
    repo: "hyperframes",
    rawUrl:
      "https://raw.githubusercontent.com/heygen-com/hyperframes/main/skills/slideshow/SKILL.md",
    githubUrl:
      "https://github.com/heygen-com/hyperframes/blob/main/skills/slideshow/SKILL.md",
    name: "slideshow",
    topics: ["video", "remotion", "motion"],
    description:
      "Author a HyperFrames slideshow — a presentation, pitch deck, or interactive deck with discrete slides, fragment reveals, branching, hotspot navigation, and built-in presenter mode with speaker notes; also converts an existing page into a deck. Output is a navigable deck, not a rendered MP4. If the user didn't explicitly ask for a slideshow, confirm before authoring. Unclear → /hyperframes.",
  },
  {
    slug: "create-canvas",
    user: "ibelick",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/ibelick/skills/main/skills/create-canvas/SKILL.md",
    githubUrl:
      "https://github.com/ibelick/skills/blob/main/skills/create-canvas/SKILL.md",
    name: "create-canvas",
    topics: ["systems", "interaction", "frontend"],
    description:
      "Build a freeform canvas to explore, compare, and iterate on anything.",
  },
  {
    slug: "glaze",
    user: "arla6ka",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/arla6ka/skills/main/systems/glaze/SKILL.md",
    githubUrl:
      "https://github.com/arla6ka/skills/blob/main/systems/glaze/SKILL.md",
    name: "glaze",
    topics: ["systems", "visual", "frontend"],
    description:
      "Glaze design system rules for this project's UI. Use when building or changing any screen, component, form or style, when porting an existing screen onto Glaze, or when checking UI against Glaze.",
  },
  {
    slug: "threejs-asset-pipeline",
    user: "cloudai-x",
    repo: "threejs-skills",
    rawUrl:
      "https://raw.githubusercontent.com/cloudai-x/threejs-skills/main/skills/threejs-asset-pipeline/SKILL.md",
    githubUrl:
      "https://github.com/cloudai-x/threejs-skills/blob/main/skills/threejs-asset-pipeline/SKILL.md",
    name: "threejs-asset-pipeline",
    topics: ["threejs", "3d", "frontend", "performance"],
    description:
      "Shrinking glTF assets for three.js with gltf-transform: inspect, validate and optimize commands, Draco, meshopt and quantization, KTX2, WebP and AVIF textures, the loader setup each output needs, and gltfjsx for React. Use when compressing, optimizing or validating 3D models before loading them.",
  },
  {
    slug: "threejs-performance",
    user: "cloudai-x",
    repo: "threejs-skills",
    rawUrl:
      "https://raw.githubusercontent.com/cloudai-x/threejs-skills/main/skills/threejs-performance/SKILL.md",
    githubUrl:
      "https://github.com/cloudai-x/threejs-skills/blob/main/skills/threejs-performance/SKILL.md",
    name: "threejs-performance",
    topics: ["threejs", "3d", "frontend", "performance"],
    description:
      "Measuring and optimizing three.js speed: render statistics, memory counters, fewer draw calls via merging, instancing, batching and LOD, fill rate, shadows, CPU work per frame, shader stalls and GPU compute for particles, WebGL or WebGPU with TSL. Use when a scene is slow, janks or exceeds memory.",
  },
  {
    slug: "threejs-react-three-fiber",
    user: "cloudai-x",
    repo: "threejs-skills",
    rawUrl:
      "https://raw.githubusercontent.com/cloudai-x/threejs-skills/main/skills/threejs-react-three-fiber/SKILL.md",
    githubUrl:
      "https://github.com/cloudai-x/threejs-skills/blob/main/skills/threejs-react-three-fiber/SKILL.md",
    name: "threejs-react-three-fiber",
    topics: ["threejs", "3d", "frontend", "performance"],
    description:
      "Building three.js scenes from React with React Three Fiber and drei: renderer setup, the scene graph as JSX, frame-loop, state and loading hooks, pointer events, and adaptive performance, on WebGL or with WebGPU and TSL. Use when writing React components that render three.js.",
  },
  {
    slug: "captions-overlay",
    user: "heygen-com",
    repo: "hyperframes",
    rawUrl:
      "https://raw.githubusercontent.com/heygen-com/hyperframes/main/.agents/skills/captions-overlay/SKILL.md",
    githubUrl:
      "https://github.com/heygen-com/hyperframes/blob/main/.agents/skills/captions-overlay/SKILL.md",
    name: "captions-overlay",
    topics: ["video", "remotion", "motion"],
    description:
      "Overlay doctrine for captions in HyperFrames videos — the caption MODEL (drop / rail / embed) and the rule that captions are an OVERLAY composited on top of the film, never a reserved bottom band you shift content up to avoid. Load when adding captions/subtitles to a talking-head or launch video, when deciding whether a phrase should be dropped, ride the verbatim rail, or be promoted to a scarce embedded climax, when laying out a composition that will carry captions (do NOT reserve a keep-out band), or when centering a composition on the true frame center under captions. Applies ON TOP of the `/hyperframes` skill's references/captions.md.",
  },
  {
    slug: "changelog-video",
    user: "heygen-com",
    repo: "hyperframes",
    rawUrl:
      "https://raw.githubusercontent.com/heygen-com/hyperframes/main/.agents/skills/changelog-video/SKILL.md",
    githubUrl:
      "https://github.com/heygen-com/hyperframes/blob/main/.agents/skills/changelog-video/SKILL.md",
    name: "changelog-video",
    topics: ["video", "remotion", "motion"],
    description:
      "Turn a weekly changelog .md into a finished branded changelog video (square 1080, ~45-60s, Annie VO, animated brand background, mock-UI visualizations, lowkey captions). Use when the user provides a changelog/digest markdown and wants the weekly video, or says \"changelog video\". Self-contained — fonts, background, lexicon, and scripts ship in this skill.",
  },
  {
    slug: "cut-the-curve",
    user: "heygen-com",
    repo: "hyperframes",
    rawUrl:
      "https://raw.githubusercontent.com/heygen-com/hyperframes/main/.agents/skills/cut-the-curve/SKILL.md",
    githubUrl:
      "https://github.com/heygen-com/hyperframes/blob/main/.agents/skills/cut-the-curve/SKILL.md",
    name: "cut-the-curve",
    topics: ["video", "remotion", "motion"],
    description:
      "The technique catalog: five velocity-matched SEAMS (zoom-through, INVERSE zoom-through, cut-the-curve, waterfall cut, rack-focus blur-cut) plus the two in-scene techniques — waterfall ENTRY (staggered arrival cascades for title cards / segment openers) and the nudge curve (slow-fast-slow three-phase group slides). Covers partial-travel (~12% of frame) velocity matching via mirrored power4 eases, the Z scale-sign rule, size-scaled blur (10px text / 18-20px full-frame), word-by-word staggered cuts, cascade pacing by element weight, and the 10/65/25 slide ratio. Read before authoring any transition, text-beat handoff, kinetic text entry, or group reposition. [depth, zoom, inverse-zoom, scale-sign, mirrored-zoom, rack-focus, pacing, velocity, cut-the-curve, waterfall, stagger, cascade, kinetic-text, title-card, segment-opener, nudge, slide, easing, group-motion, z-depth, motion-graphics, cinematic, transition, blur, directional-continuity]",
  },
  {
    slug: "motion-doctrine",
    user: "heygen-com",
    repo: "hyperframes",
    rawUrl:
      "https://raw.githubusercontent.com/heygen-com/hyperframes/main/.agents/skills/motion-doctrine/SKILL.md",
    githubUrl:
      "https://github.com/heygen-com/hyperframes/blob/main/.agents/skills/motion-doctrine/SKILL.md",
    name: "motion-doctrine",
    topics: ["video", "remotion", "motion"],
    description:
      "GATEWAY — load FIRST before composing any HyperFrames animation or video. The high-level motion law that makes a multi-scene video feel like ONE continuous camera move instead of a stack of independently-animated slides. Covers the vector law (how you exit determines how you enter, incl. the Z scale-sign rule), the film's current, carrier elements, causal motion, the Seam Gate (build-gate enforcement), the ban on idle wobble (motion must PERFORM, not breathe), stillness-before-climax, and the sustained-motion routes. Routes to the low-level technique skills (cut-the-curve — the full catalog incl. waterfall entry + nudge curve, oversized-cursor, seam-craft). These rules SUPERSEDE generic / upstream motion guidance. [continuity, direction, vector, momentum, seam, transition, ease, performance, idle-motion, narrative-motion, film-grammar]",
  },
  {
    slug: "oversized-cursor",
    user: "heygen-com",
    repo: "hyperframes",
    rawUrl:
      "https://raw.githubusercontent.com/heygen-com/hyperframes/main/.agents/skills/oversized-cursor/SKILL.md",
    githubUrl:
      "https://github.com/heygen-com/hyperframes/blob/main/.agents/skills/oversized-cursor/SKILL.md",
    name: "oversized-cursor",
    topics: ["video", "remotion", "motion"],
    description:
      "House-style oversized macOS cursor technique for HyperFrames launch videos. Load whenever a scene involves cursors or a pointer-led action, when kicking off a UI scene, when igniting a morph/transition/typing run with a click, or when a scene reads as static, dead, or stale and needs a cheap high-yield source of motion to carry the viewer's eye and segment them out of the stale state. Covers cursor size/look (incl. brand-motif cursors), the off-screen entry law, tip-targeting and the click tap, click-ignites-the-next-beat, and exit / cross-scene handoff.",
  },
  {
    slug: "seam-craft",
    user: "heygen-com",
    repo: "hyperframes",
    rawUrl:
      "https://raw.githubusercontent.com/heygen-com/hyperframes/main/.agents/skills/seam-craft/SKILL.md",
    githubUrl:
      "https://github.com/heygen-com/hyperframes/blob/main/.agents/skills/seam-craft/SKILL.md",
    name: "seam-craft",
    topics: ["video", "remotion", "motion"],
    description:
      "Render-correctness doctrine for scene-to-scene seams in HyperFrames launch videos — the prerequisites that make transitions composite correctly on the master timeline. Load when assembling the master timeline / index.html, when a white flash appears at a cut or crossfade seam (especially on dark films), when reasoning about why a transition opacity dip shows through, or when verifying the render-side mechanics of how overlapping scene wrappers blend. Covers the opaque stage-ground (#root background) white-flash guard and how the injector overlaps wrappers, holds final frames, ping-pongs tracks, and stamps lint-clean template code onto the master timeline. Does NOT contain the per-transition catalog — see the transition registry for individual transition entries.",
  },
  {
    slug: "canopy-part-title",
    user: "heygen-com",
    repo: "hyperframes",
    rawUrl:
      "https://raw.githubusercontent.com/heygen-com/hyperframes/main/registry/blocks/canopy-part-title/SKILL.md",
    githubUrl:
      "https://github.com/heygen-com/hyperframes/blob/main/registry/blocks/canopy-part-title/SKILL.md",
    name: "canopy-part-title",
    topics: ["video", "remotion", "motion"],
    description:
      "Leaves sweep through the frame and part to reveal the headline. HyperFrames block, 1920×1080, 12s, 11 variables.",
  },
  {
    slug: "code-slice-hero",
    user: "heygen-com",
    repo: "hyperframes",
    rawUrl:
      "https://raw.githubusercontent.com/heygen-com/hyperframes/main/registry/blocks/code-slice-hero/SKILL.md",
    githubUrl:
      "https://github.com/heygen-com/hyperframes/blob/main/registry/blocks/code-slice-hero/SKILL.md",
    name: "code-slice-hero",
    topics: ["video", "remotion", "motion"],
    description:
      "A tiled headline surface flips cell by cell under a sweeping depth field to reveal the rear headline. HyperFrames block, 1920×1080, 8s, 18 variables.",
  },
  {
    slug: "cuboid-carousel",
    user: "heygen-com",
    repo: "hyperframes",
    rawUrl:
      "https://raw.githubusercontent.com/heygen-com/hyperframes/main/registry/blocks/cuboid-carousel/SKILL.md",
    githubUrl:
      "https://github.com/heygen-com/hyperframes/blob/main/registry/blocks/cuboid-carousel/SKILL.md",
    name: "cuboid-carousel",
    topics: ["video", "remotion", "motion"],
    description:
      "A chain of bevelled cuboids rides a travelling wave as a content carousel. HyperFrames block, 1920×1080, 6.666666666666667s, 40 variables.",
  },
  {
    slug: "frost-sequence-camera-orbit",
    user: "heygen-com",
    repo: "hyperframes",
    rawUrl:
      "https://raw.githubusercontent.com/heygen-com/hyperframes/main/registry/blocks/frost-sequence-camera-orbit/SKILL.md",
    githubUrl:
      "https://github.com/heygen-com/hyperframes/blob/main/registry/blocks/frost-sequence-camera-orbit/SKILL.md",
    name: "frost-sequence-camera-orbit",
    topics: ["video", "remotion", "motion"],
    description:
      "An orbiting camera follows an ice logo as it breaks apart, reforms into two text moments, and fades. HyperFrames block, 1920×1080, 22.5s, 216 variables.",
  },
  {
    slug: "glass-shard-title",
    user: "heygen-com",
    repo: "hyperframes",
    rawUrl:
      "https://raw.githubusercontent.com/heygen-com/hyperframes/main/registry/blocks/glass-shard-title/SKILL.md",
    githubUrl:
      "https://github.com/heygen-com/hyperframes/blob/main/registry/blocks/glass-shard-title/SKILL.md",
    name: "glass-shard-title",
    topics: ["video", "remotion", "motion"],
    description:
      "Glass shards fly in through fog and tile themselves into the headline. HyperFrames block, 1920×1080, 12.16s, 19 variables.",
  },
  {
    slug: "orbit-card",
    user: "heygen-com",
    repo: "hyperframes",
    rawUrl:
      "https://raw.githubusercontent.com/heygen-com/hyperframes/main/registry/blocks/orbit-card/SKILL.md",
    githubUrl:
      "https://github.com/heygen-com/hyperframes/blob/main/registry/blocks/orbit-card/SKILL.md",
    name: "orbit-card",
    topics: ["video", "remotion", "motion"],
    description:
      "A single feature card orbits a dot sphere on approved Blender camera motion. HyperFrames block, 1920×1080, 10s, 4 variables.",
  },
  {
    slug: "wireframe-portal-title",
    user: "heygen-com",
    repo: "hyperframes",
    rawUrl:
      "https://raw.githubusercontent.com/heygen-com/hyperframes/main/registry/blocks/wireframe-portal-title/SKILL.md",
    githubUrl:
      "https://github.com/heygen-com/hyperframes/blob/main/registry/blocks/wireframe-portal-title/SKILL.md",
    name: "wireframe-portal-title",
    topics: ["video", "remotion", "motion"],
    description:
      "A wireframe portal bursts open, the title comes through, then its letters swap into a second phrase. HyperFrames block, 1920×1080, 8s, 9 variables.",
  },
  {
    slug: "dimensional-drawing",
    user: "enesozturk",
    repo: "dimensional-drawing",
    rawUrl:
      "https://raw.githubusercontent.com/enesozturk/dimensional-drawing/main/skills/dimensional-drawing/SKILL.md",
    githubUrl:
      "https://github.com/enesozturk/dimensional-drawing/blob/main/skills/dimensional-drawing/SKILL.md",
    name: "dimensional-drawing",
    topics: ["visual", "craft", "frontend"],
    description:
      "Make an Apple-style monochrome dimensional drawing of a UI component or physical product — title-block summary plus one dense drawing sheet with variable-based dimensions. Use when asked for an anatomy, spec sheet, redline or dimensional drawing of a component.",
  },
  {
    slug: "dimensional-drawing-motion",
    user: "enesozturk",
    repo: "dimensional-drawing",
    rawUrl:
      "https://raw.githubusercontent.com/enesozturk/dimensional-drawing/main/skills/dimensional-drawing-motion/SKILL.md",
    githubUrl:
      "https://github.com/enesozturk/dimensional-drawing/blob/main/skills/dimensional-drawing-motion/SKILL.md",
    files: ["adapters/claude-motion.md"],
    name: "dimensional-drawing-motion",
    topics: ["motion", "visual", "craft", "video"],
    description:
      "Turn a finished dimensional drawing sheet into a ~10 s Apple-style motion film — lines draw themselves in, the camera pulls back, layers lift into an exploded view, the full sheet resolves. Use after the dimensional-drawing skill, or when asked to animate a spec sheet or anatomy drawing.",
  },
  {
    slug: "rossark-motion-skill",
    user: "rossark0",
    repo: "rossark-motion-skill",
    rawUrl:
      "https://raw.githubusercontent.com/rossark0/rossark-motion-skill/main/SKILL.md",
    githubUrl:
      "https://github.com/rossark0/rossark-motion-skill/blob/main/SKILL.md",
    files: ["MOTION.md"],
    name: "rossark-motion-skill",
    topics: ["motion", "craft", "visual", "frontend"],
    description:
      'Bring anything drawn to life with calm, believable motion. It covers characters and creatures (gliding pupils, blinks, breathing, head tilts), full-body acting (landing, waving, leaning, levitating, kicking a ball), plants, fabric, fire, smoke, water, weather, lights, machines, vehicles, icons, logos, charts and whole scenes. Use it whenever someone asks to animate an illustration, an icon, a mascot or a scene, to make something "feel alive", to add idle motion, to turn a static drawing into a living one, or to recreate the motion of a reference video. Comes with a small motion engine and templates for React Native (react-native-svg + Reanimated) and SwiftUI (TimelineView + Canvas), tools that measure a reference video frame by frame, and offline rendering to video, in a phone frame too. The method also works on the web.',
  },
  {
    slug: "hallmark",
    user: "nutlope",
    repo: "hallmark",
    rawUrl:
      "https://raw.githubusercontent.com/nutlope/hallmark/main/skills/hallmark/SKILL.md",
    githubUrl:
      "https://github.com/nutlope/hallmark/blob/main/skills/hallmark/SKILL.md",
    name: "hallmark",
    topics: ["taste", "visual", "craft", "frontend"],
    description:
      'Design skill for websites and new pages that look designed, not generated. Use when the user asks to build or design something new, or names Hallmark. Never use it on an existing design unless the user names Hallmark, as in `/hallmark redesign <path>`.',
  },
  {
    slug: "clean-ui-shot",
    user: "1weiho",
    repo: "cinematic-shot",
    rawUrl:
      "https://raw.githubusercontent.com/1weiho/cinematic-shot/main/skills/clean-ui-shot/SKILL.md",
    githubUrl:
      "https://github.com/1weiho/cinematic-shot/blob/main/skills/clean-ui-shot/SKILL.md",
    name: "clean-ui-shot",
    topics: ["visual", "craft", "frontend"],
    description:
      'Shoot polished, framed screenshots of a web app\'s real UI as cropped images, the app as a rounded, shadowed window on a stage, with padding where the window edge shows and bleed where the crop cuts through. Two styles, asked up front, clean (a soft gray stage) or glass (a gradient coloured from the UI itself, with a frosted white bezel). A house style for docs pages, changelogs, landing pages, and READMEs. Use whenever the user asks for UI screenshots, docs or changelog images, "nice", "framed", "clean", or "cropped" screenshots of their app, or wants existing product screenshots refreshed because the UI changed, even if they don\'t name this skill or describe the style.',
  },
  {
    slug: "sodium",
    user: "arla6ka",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/arla6ka/skills/main/systems/sodium/SKILL.md",
    githubUrl:
      "https://github.com/arla6ka/skills/blob/main/systems/sodium/SKILL.md",
    name: "sodium",
    topics: ["systems", "visual", "frontend"],
    description:
      'Sodium design system rules for this project\'s UI. Use when building or changing any screen, component, form or style, when porting an existing screen onto Sodium, or when checking UI against Sodium.',
  },
  {
    slug: "bencium-controlled-ux-designer",
    user: "bencium",
    repo: "bencium-marketplace",
    rawUrl:
      "https://raw.githubusercontent.com/bencium/bencium-marketplace/main/bencium-controlled-ux-designer/skills/bencium-controlled-ux-designer/SKILL.md",
    githubUrl:
      "https://github.com/bencium/bencium-marketplace/blob/main/bencium-controlled-ux-designer/skills/bencium-controlled-ux-designer/SKILL.md",
    name: "bencium-controlled-ux-designer",
    topics: ["visual", "craft", "systems"],
    description:
      'Expert UI/UX design guidance for unique, accessible interfaces. Use for visual decisions, colors, typography, layouts. Always ask before making design decisions. Use this skill when the user asks to build web components, pages, or applications.',
  },
  {
    slug: "bencium-impact-designer",
    user: "bencium",
    repo: "bencium-marketplace",
    rawUrl:
      "https://raw.githubusercontent.com/bencium/bencium-marketplace/main/bencium-impact-designer/skills/bencium-impact-designer/SKILL.md",
    githubUrl:
      "https://github.com/bencium/bencium-marketplace/blob/main/bencium-impact-designer/skills/bencium-impact-designer/SKILL.md",
    name: "bencium-impact-designer",
    topics: ["visual", "craft", "systems"],
    description:
      'Create distinctive, production-grade frontend interfaces with high design quality. Use this skill when the user asks to build web components, pages, or applications. Generates creative, polished code that avoids generic AI aesthetics. Based on Anthropic\'s Frontend Designer Skill',
  },
  {
    slug: "design-audit",
    user: "bencium",
    repo: "bencium-marketplace",
    rawUrl:
      "https://raw.githubusercontent.com/bencium/bencium-marketplace/main/design-audit/skills/design-audit/SKILL.md",
    githubUrl:
      "https://github.com/bencium/bencium-marketplace/blob/main/design-audit/skills/design-audit/SKILL.md",
    name: "design-audit",
    topics: ["visual", "craft", "systems"],
    description:
      '>',
  },
  {
    slug: "relationship-design",
    user: "bencium",
    repo: "bencium-marketplace",
    rawUrl:
      "https://raw.githubusercontent.com/bencium/bencium-marketplace/main/relationship-design/skills/relationship-design/SKILL.md",
    githubUrl:
      "https://github.com/bencium/bencium-marketplace/blob/main/relationship-design/skills/relationship-design/SKILL.md",
    name: "Agentic UX Design - Relationship-Centric Interfaces",
    topics: ["visual", "craft", "systems"],
    description:
      'Design AI-first interfaces that build ongoing relationships through memory, trust evolution, and collaborative planning, not just isolated screen interactions',
  },
  {
    slug: "typography",
    user: "bencium",
    repo: "bencium-marketplace",
    rawUrl:
      "https://raw.githubusercontent.com/bencium/bencium-marketplace/main/typography/skills/typography/SKILL.md",
    githubUrl:
      "https://github.com/bencium/bencium-marketplace/blob/main/typography/skills/typography/SKILL.md",
    name: "ui-typography",
    topics: ["visual", "craft", "systems"],
    description:
      '>',
  },
  {
    slug: "react-component-performance",
    user: "dimillian",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/dimillian/skills/main/react-component-performance/SKILL.md",
    githubUrl:
      "https://github.com/dimillian/skills/blob/main/react-component-performance/SKILL.md",
    name: "react-component-performance",
    topics: ["performance", "frontend", "craft"],
    description:
      'Analyze and optimize React component performance issues (slow renders, re-render thrash, laggy lists, expensive computations). Use when asked to profile or improve a React component, reduce re-renders, or speed up UI updates in React apps.',
  },
  {
    slug: "swiftui-liquid-glass",
    user: "dimillian",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/dimillian/skills/main/swiftui-liquid-glass/SKILL.md",
    githubUrl:
      "https://github.com/dimillian/skills/blob/main/swiftui-liquid-glass/SKILL.md",
    name: "swiftui-liquid-glass",
    topics: ["performance", "frontend", "craft"],
    description:
      'Implement, review, or improve SwiftUI features using the iOS 26+ Liquid Glass API. Use when asked to adopt Liquid Glass in new SwiftUI UI, refactor an existing feature to Liquid Glass, or review Liquid Glass usage for correctness, performance, and design alignment.',
  },
  {
    slug: "swiftui-performance-audit",
    user: "dimillian",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/dimillian/skills/main/swiftui-performance-audit/SKILL.md",
    githubUrl:
      "https://github.com/dimillian/skills/blob/main/swiftui-performance-audit/SKILL.md",
    name: "swiftui-performance-audit",
    topics: ["performance", "frontend", "craft"],
    description:
      'Audit and improve SwiftUI runtime performance from code review and architecture. Use for requests to diagnose slow rendering, janky scrolling, high CPU/memory usage, excessive view updates, or layout thrash in SwiftUI apps, and to provide guidance for user-run Instruments profiling when code review alone is insufficient.',
  },
  {
    slug: "swiftui-view-refactor",
    user: "dimillian",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/dimillian/skills/main/swiftui-view-refactor/SKILL.md",
    githubUrl:
      "https://github.com/dimillian/skills/blob/main/swiftui-view-refactor/SKILL.md",
    name: "swiftui-view-refactor",
    topics: ["performance", "frontend", "craft"],
    description:
      'Refactor and review SwiftUI view files with strong defaults for small dedicated subviews, MV-over-MVVM data flow, stable view trees, explicit dependency injection, and correct Observation usage. Use when cleaning up a SwiftUI view, splitting long bodies, removing inline actions or side effects, reducing computed `some View` helpers, or standardizing `@Observable` and view model initialization patterns.',
  },
  {
    slug: "reverse-any-video",
    user: "heygen-com",
    repo: "hyperframes",
    rawUrl:
      "https://raw.githubusercontent.com/heygen-com/hyperframes/main/skills/reverse-any-video/SKILL.md",
    githubUrl:
      "https://github.com/heygen-com/hyperframes/blob/main/skills/reverse-any-video/SKILL.md",
    name: "reverse-any-video",
    topics: ["video", "remotion", "motion"],
    description:
      'Rebuild any video file as an editable HyperFrames project - motion graphics, talking heads, live action or AI-generated footage. Measure and watch it, rebuild every layer, then check the render against the original frame by frame. Use to reverse, recreate, replicate or copy a video.',
  },
  {
    slug: "transitions-agent",
    user: "Jakubantalik",
    repo: "transitions.dev",
    rawUrl:
      "https://raw.githubusercontent.com/Jakubantalik/transitions.dev/main/agent/skill/SKILL.md",
    githubUrl:
      "https://github.com/Jakubantalik/transitions.dev/blob/main/agent/skill/SKILL.md",
    name: "transitions-agent",
    topics: ["motion", "interaction", "frontend"],
    description:
      'Scan a codebase for missing, janky, or inconsistent UI motion and fix it with transitions.dev recipes. ALWAYS use this skill when the user\'s message is or contains a transitions-agent command (npx transitions-agent, npx transitions-agent fix, any variant) - the command is a request for the full guided flow, not just command execution. Also use when the user asks about UI transitions, animations, motion quality, a motion score, janky or missing transitions, "polish the motion", "fix the animations", or whether the motion is good after UI changes.',
  },
  {
    slug: "3d-cloth-material",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/3d/3d-cloth-material/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/3d/3d-cloth-material/SKILL.md",
    name: "3d-cloth-material",
    topics: ["3d", "visual", "craft"],
    description:
      'Build convincing woven cloth in Three.js, with a thread-level weave normal map, sheen and anisotropic highlights, folds that never stretch the texture, hems with thickness, stitches, seams, frayed edges, fold occlusion, dye and wear variation, and light passing through thin fabric. Use for linen, silk, wool, canvas, curtains, banners, cloaks, tablecloths, tapestries or any 3D drape that currently looks like a plastic sheet, a stretched texture, or a flat coloured plane.',
  },
  {
    slug: "3d-falling-leaves",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/3d/3d-falling-leaves/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/3d/3d-falling-leaves/SKILL.md",
    name: "3d-falling-leaves",
    topics: ["3d", "visual", "craft"],
    description:
      'Build recognizable falling leaves in world space using instanced geometry, independent tumble, coupled sideways drift, shared wind, scene occlusion, and camera-aware recycling. Use for 3D autumn leaves or drifting foliage in Three.js and similar scenes; use falling-leaves for a 2D canvas overlay.',
  },
  {
    slug: "3d-four-seasons",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/3d/3d-four-seasons/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/3d/3d-four-seasons/SKILL.md",
    name: "3d-four-seasons",
    topics: ["3d", "visual", "craft"],
    description:
      'Add coordinated spring, summer, fall, and winter states to a 3D scene, blending foliage, sunlight, sky, ground materials, snow, and particles without rebuilding the world. Use for seasonal controls, architectural walkthroughs, and outdoor scenes with four-season transitions.',
  },
  {
    slug: "3d-high-poly-models",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/3d/3d-high-poly-models/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/3d/3d-high-poly-models/SKILL.md",
    name: "3d-high-poly-models",
    topics: ["3d", "visual", "craft"],
    description:
      'Create or integrate highly detailed 3D models with smooth silhouettes, shaped surfaces, believable bevels, and close-up geometry, then prepare suitable runtime LODs and loading. Use when a user requests high polygon counts, ultra-realistic models, detailed architectural assets, or removal of visibly faceted geometry.',
  },
  {
    slug: "3d-high-resolution-textures",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/3d/3d-high-resolution-textures/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/3d/3d-high-resolution-textures/SKILL.md",
    name: "3d-high-resolution-textures",
    topics: ["3d", "visual", "craft"],
    description:
      'Build sharp, physically coherent high-resolution materials for 3D rendering with appropriate PBR maps, texel density, UV direction, mipmaps, anisotropic filtering, and progressive asset delivery. Use for detailed wood, stone, fabric, foliage, and architectural close-ups without excessive download or GPU memory costs.',
  },
  {
    slug: "3d-metal-material",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/3d/3d-metal-material/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/3d/3d-metal-material/SKILL.md",
    name: "3d-metal-material",
    topics: ["3d", "visual", "craft"],
    description:
      'Build hyperrealistic PBR metal in Three.js: steel, brass, gold, copper and iron as true conductors (metalness 1, measured F0 tint, no albedo) with roughness-varied finishes (polished, brushed anisotropic, aged with patina and worn edges) lit by a dark HDR studio of real bright window cards prefiltered with PMREM. Use when metal looks like grey plastic, a dull blur, or a black hole; when blades, tools, rings, ingots, hardware or product metal need reflections with edges and structure; or when a finish needs scratches, streaks, fingerprints and bevels that catch light.',
  },
  {
    slug: "3d-orbit-inspect-demo",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/3d/3d-orbit-inspect-demo/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/3d/3d-orbit-inspect-demo/SKILL.md",
    name: "3d-orbit-inspect-demo",
    topics: ["3d", "visual", "craft"],
    description:
      'Make a 3D object lean around on hover and open a full inspect view on click. Hover is a damped, bounded camera lean; click lifts the piece off its bench into the hand, where you drag to turn it, coast, dolly with wheel or pinch, and put it back with Esc, click-away or a Close button. Use for product, object, joinery and portfolio pieces in Three.js where a hover orbit and click-to-full-view must not fight each other; use webgl-3d-object for a floating hero mesh with no inspect mode, and 3d-virtual-tour for a camera path through a place.',
  },
  {
    slug: "3d-paper-material",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/3d/3d-paper-material/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/3d/3d-paper-material/SKILL.md",
    name: "3d-paper-material",
    topics: ["3d", "visual", "craft"],
    description:
      'Build a paper sheet in Three.js that reads as paper up close — washi, cotton rag or kraft with baked fibre and tooth relief, laid and chain lines, a torn deckle edge with frayed fibres, four-layer thickness, a rolled corner and crease, ink that wicks along the fibres, toasted aged edges, contact shadows and back-lit translucency. Use for a hung sheet, scroll, page, label, shoji pane or card that must survive a macro close-up, or when paper looks like a flat white plane, has ruler-straight edges, no thickness, or does not glow when lit from behind. Use 3d-wood-material, 3d-cloth-material or 3d-metal-material for those materials, and paper-cinder-transition for burning paper.',
  },
  {
    slug: "3d-retina-resolution",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/3d/3d-retina-resolution/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/3d/3d-retina-resolution/SKILL.md",
    name: "3d-retina-resolution",
    topics: ["3d", "visual", "craft"],
    description:
      'Render a 3D canvas sharply on Retina and HiDPI displays, including explicit 200 percent resolution, synchronized renderer and post-processing sizes, correct pointer coordinates, and measured quality fallbacks. Use for blurry WebGL output, 2x rendering, high-resolution previews, and display-density changes.',
  },
  {
    slug: "3d-sky-background",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/3d/3d-sky-background/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/3d/3d-sky-background/SKILL.md",
    name: "3d-sky-background",
    topics: ["3d", "visual", "craft"],
    description:
      'Create a camera-correct sky background for a 3D scene with a procedural atmosphere or panorama, horizon haze, aligned sunlight, and coherent environment lighting. Use for architectural skies, outdoor 3D backgrounds, golden hour, and day-to-night sky transitions.',
  },
  {
    slug: "3d-sky-rays",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/3d/3d-sky-rays/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/3d/3d-sky-rays/SKILL.md",
    name: "3d-sky-rays",
    topics: ["3d", "visual", "craft"],
    description:
      'Add sun shafts and crepuscular rays to a Three.js or equivalent 3D scene, using scene occlusion, a projected sun position, controlled foreground spill, and scalable post-processing. Use for rays of light from the sky, sunlight through trees or roofs, and golden-hour architectural scenes.',
  },
  {
    slug: "3d-ultra-realistic-water",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/3d/3d-ultra-realistic-water/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/3d/3d-ultra-realistic-water/SKILL.md",
    name: "3d-ultra-realistic-water",
    topics: ["3d", "visual", "craft"],
    description:
      'Build an ultra-realistic open ocean in Three.js with a deep-water Gerstner spectrum shaded per pixel from analytic derivatives, each wave faded at its own pixel footprint, plus Fresnel sky-cube and planar reflections, subsurface light through the crests, HDR sun glitter, Jacobian lace foam, a Kelvin wake, hull foam, buoyancy queries and aerial perspective into the sky\'s horizon haze. Use for seas, oceans, sunset or daylight water, sun glitter paths, ship or boat scenes, wakes, coastal flyovers and any 3D scene with a moving camera and a water horizon. Includes the approved water from Pirate Ship Sunset as a reusable module and demo.',
  },
  {
    slug: "3d-underwater-god-rays",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/3d/3d-underwater-god-rays/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/3d/3d-underwater-god-rays/SKILL.md",
    name: "3d-underwater-god-rays",
    topics: ["3d", "visual", "craft"],
    description:
      'Add volumetric underwater god rays to a Three.js scene, marching one drifting swell field along every view ray at half resolution so the light shafts converge on the sun, parallax with the camera and carry rippling caustic streaks, with a shimmering surface underside, a sun that wobbles through the ripples, and the same light dappling fish as they swim through the beams. Use for underwater scenes, oceans seen from below, aquariums, reefs, kelp forests, diving and shipwreck scenes, schools of fish, sunbeams or light shafts through water, caustics, "rays of light shining through the ocean", or watery ripples on a background. Includes a reusable module and the Blue Hour sardine-school demo.',
  },
  {
    slug: "3d-virtual-tour",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/3d/3d-virtual-tour/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/3d/3d-virtual-tour/SKILL.md",
    name: "3d-virtual-tour",
    topics: ["3d", "visual", "craft"],
    description:
      'Build guided and interactive virtual tours through a 3D environment with authored camera paths, room and floor-plan navigation, orbit inspection, smooth mode handoffs, and progressive loading. Use for architectural walkthroughs, real-estate tours, museums, showrooms, and explorable spaces built with Three.js or a similar renderer.',
  },
  {
    slug: "3d-wood-lighting-scorecard",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/3d/3d-wood-lighting-scorecard/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/3d/3d-wood-lighting-scorecard/SKILL.md",
    name: "3d-wood-lighting-scorecard",
    topics: ["3d", "visual", "craft"],
    description:
      'Light carved wood in a dark room in three.js, with procedural grain and pores, one warm key through a window, soft shadows that touch, light shafts, background rays and dust, then score the render out of 10 on an anchored rubric with a runnable headless scorecard and iterate until each item reaches the target. Use for oiled timber, kumiko, joinery and workshop scenes; wood that reads flat, plastic or washed out; volumetrics that lift the blacks; "score this out of 10"; or "get the lighting to 8".',
  },
  {
    slug: "3d-wood-material",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/3d/3d-wood-material/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/3d/3d-wood-material/SKILL.md",
    name: "3d-wood-material",
    topics: ["3d", "visual", "craft"],
    description:
      'Build convincing timber for Three.js as one procedural MeshPhysicalMaterial with growth rings, cathedral figure, pores, medullary rays, checks, tool marks, end grain, and oil, wax, or lacquer finishes, so the grain follows the form and survives macro close-ups without image textures. Use for wood boards, benches, carved panels, tool handles, joinery, floors, and any request to make 3D wood look real, detailed, or less like a tiled photo or plastic.',
  },
  {
    slug: "add-mouse-driven-orbit",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/add-mouse-driven-orbit/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/add-mouse-driven-orbit/SKILL.md",
    name: "add-mouse-driven-orbit",
    topics: ["visual", "frontend", "craft"],
    description:
      'Add restrained mouse-driven orbit and parallax depth to a Three.js hero by damping one pointer target and splitting it across camera translation, look-at, and small object rotations. Use for passive cinematic 3D heroes, pointer-responsive scenes, organic model parallax, and interactive depth where OrbitControls would feel like a product viewer.',
  },
  {
    slug: "add-shader-cursor-trail",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/add-shader-cursor-trail/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/add-shader-cursor-trail/SKILL.md",
    name: "add-shader-cursor-trail",
    topics: ["visual", "frontend", "craft"],
    description:
      'Add the Shaders WebGPU mouse effect used for the Tidal Commons hero: a white twinkling halftone cursor trail driven by ChromaFlow, masked through a DotGrid, finished with chromatic ripples and film grain, and protected by static, touch, accessibility, SSR, and performance fallbacks. Use when a user asks for this shader mouse effect, a halftone cursor trail, an interactive WebGPU hero/contact background, or a reusable cursor-following shader layer in React, Next.js, Vue, Svelte, Solid, or plain web projects.',
  },
  {
    slug: "agency-grid-layout-minimal",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/agency-grid-layout-minimal/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/agency-grid-layout-minimal/SKILL.md",
    name: "agency-grid-layout-minimal",
    topics: ["visual", "frontend", "craft"],
    description:
      'Create a minimal agency design system with a disciplined editorial grid, oversized typography, quiet uppercase utility labels, restrained image blocks, and subtle structural detail.',
  },
  {
    slug: "ambient-section-particles",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/ambient-section-particles/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/ambient-section-particles/SKILL.md",
    name: "ambient-section-particles",
    topics: ["visual", "frontend", "craft"],
    description:
      'Add a restrained particle atmosphere inside one section with configurable shapes, density, gravity, wind, sway, rotation, recycling or settling, pointer disturbance, visibility pausing, responsive limits, and reduced-motion fallbacks. Use for petals, leaves, snow, sparks, confetti, dots, paper, icons, or brand fragments that support a section\'s mood without obscuring content.',
  },
  {
    slug: "article-prompts-to-skills",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/codex/article-prompts-to-skills/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/codex/article-prompts-to-skills/SKILL.md",
    name: "article-prompts-to-skills",
    topics: ["visual", "craft", "frontend"],
    description:
      'Convert an article, tutorial, or prompt pack into focused reusable AgentSkills, one independent capability per skill, with portable instructions, example prompts, working demos, preview screenshots, validation, gallery updates, and a narrow commit. Use when the user asks to turn an article\'s prompts, tutorial sections, design patterns, interactions, or workflow ideas into complete skills rather than leaving them as prose.',
  },
  {
    slug: "atmosphere-background",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/atmosphere-background/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/atmosphere-background/SKILL.md",
    name: "atmosphere-background",
    topics: ["visual", "frontend", "craft"],
    description:
      'Create a dark atmospheric background with drifting vertical light folds, screen-blended glow, and a concentrated luminous corner or lower-edge bloom.',
  },
  {
    slug: "audit-ai-design-slop",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/ui/audit-ai-design-slop/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/ui/audit-ai-design-slop/SKILL.md",
    name: "audit-ai-design-slop",
    topics: ["visual", "frontend", "systems"],
    description:
      'Audit websites, apps, screenshots, mockups, and design code for harmful AI-design clichés, generic generated defaults, and established UI defects. Use when the user wants evidence-backed design feedback, an anti-slop review, or a removal-first cleanup plan without a speculative redesign.',
  },
  {
    slug: "audit-reference-originality",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/codex/audit-reference-originality/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/codex/audit-reference-originality/SKILL.md",
    name: "audit-reference-originality",
    topics: ["visual", "craft", "frontend"],
    description:
      'Audit a website or digital experience against its supplied source references for originality and plagiarism risk. Use when Codex must compare current or historical site output with reference pages, capture packs, screenshots, copy, brands, numbers, images, assets, videos, layouts, motion, or code; raise evidence-backed red flags; distinguish common visual grammar from distinctive copying; and propose concrete fixes without making unsupported legal claims.',
  },
  {
    slug: "audit-verify-explain-grade-5",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/codex/audit-verify-explain-grade-5/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/codex/audit-verify-explain-grade-5/SKILL.md",
    name: "audit-verify-explain-grade-5",
    topics: ["visual", "craft", "frontend"],
    description:
      'Audit work, verify claims with concrete evidence, and explain the result in simple grade-5 language. Use when the user asks to review, audit, check, verify, explain a change, explain a fix, summarize test results, validate whether something works, or translate technical findings into plain language for non-technical readers.',
  },
  {
    slug: "aura-asset-images",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/media/aura-asset-images/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/media/aura-asset-images/SKILL.md",
    name: "aura-asset-images",
    topics: ["video", "visual", "craft"],
    description:
      'Use when you need high-quality stock-style images from Aura Assets (aura.build/assets) similar to Unsplash for design mockups and marketing: backgrounds, abstract wallpapers, architecture, portraits, and headshots. Includes a workflow for searching by tag on aura.build/assets and returns 5 real image URLs per category plus practical guidance for using different resolutions and aspect ratios.',
  },
  {
    slug: "author-game-levels",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/game-development/author-game-levels/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/game-development/author-game-levels/SKILL.md",
    name: "author-game-levels",
    topics: ["visual", "craft", "interaction"],
    description:
      'Author or revise readable, flat-world Three.js game levels. Use for movement and camera routes, collision and navigation, encounter zones, landmarks, objectives, pickups, motivated lighting, visibility, deterministic level data, or desktop and mobile playthrough verification.',
  },
  {
    slug: "background-grid-webgl",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/background-grid-webgl/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/background-grid-webgl/SKILL.md",
    name: "background-grid-webgl",
    topics: ["visual", "frontend", "craft"],
    description:
      'Create a perspective WebGL background grid with fading lines, subtle particle haze, slow forward drift, and gentle camera parallax.',
  },
  {
    slug: "beam-glow-states",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/beam-glow-states/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/beam-glow-states/SKILL.md",
    name: "beam-glow-states",
    topics: ["visual", "frontend", "craft"],
    description:
      'Create React loading, processing, selected, current, focus, and pressed states with the border-beam package\'s animated edge glow. Use when a card, button, input, tab, option, task panel, or agent surface needs a restrained traveling or breathing beam; includes installation, imports, prop selection, state wiring, reduced motion, accessibility, and performance and layout guardrails.',
  },
  {
    slug: "blue-cloudy-clean-modern",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/blue-cloudy-clean-modern/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/blue-cloudy-clean-modern/SKILL.md",
    name: "blue-cloudy-clean-modern",
    topics: ["visual", "frontend", "craft"],
    description:
      'Create a clean modern design system with a luminous blue sky atmosphere, soft drifting cloud light, minimal white framing, and serene premium typography.',
  },
  {
    slug: "blue-laser-clean-glass-layout",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/blue-laser-clean-glass-layout/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/blue-laser-clean-glass-layout/SKILL.md",
    name: "blue-laser-clean-glass-layout",
    topics: ["visual", "frontend", "craft"],
    description:
      'Create a clean dark glass layout system with a thin blue laser atmosphere, frosted premium shells, and polished dashboard structure.',
  },
  {
    slug: "book-serif-index",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/book-serif-index/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/book-serif-index/SKILL.md",
    name: "book-serif-index",
    topics: ["visual", "frontend", "craft"],
    description:
      'Create an archival book-reader design system with serif-led pages, mono index navigation, aged paper surfaces, margin notes, and a premium catalog frame.',
  },
  {
    slug: "bright-green-tech-system-webgl",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/bright-green-tech-system-webgl/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/bright-green-tech-system-webgl/SKILL.md",
    name: "bright-green-tech-system-webgl",
    topics: ["visual", "frontend", "craft"],
    description:
      'Create a bright-green technical design system with structured split layouts, hard-framed dark surfaces, mono utility labels, and a prominent WebGL visualization zone.',
  },
  {
    slug: "browser-video-recording",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/codex/browser-video-recording/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/codex/browser-video-recording/SKILL.md",
    name: "browser-video-recording",
    topics: ["visual", "craft", "frontend"],
    description:
      'Create polished 60 fps 4:3 4K browser screen-recording style videos from Codex in-app browser captures, with browser-only crop, natural macOS cursor styling, deliberate click choreography, zoom-follow framing, ffprobe/thumbnail verification, and optional native recording compatibility checks. Use when the user asks to record or re-record browser actions, show cursor clicks and zooms, make Dribbble/UI inspiration or product demo recordings, or asks whether Codex, Playwright, or an MCP can produce a natural browser demo video.',
  },
  {
    slug: "build-awwwards-quality-sites",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/build-awwwards-quality-sites/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/build-awwwards-quality-sites/SKILL.md",
    name: "build-awwwards-quality-sites",
    topics: ["visual", "frontend", "craft"],
    description:
      'Art-direct and implement distinctive, motion-rich marketing, editorial, portfolio, and landing websites with original reference-inspired imagery, standout heroes, GSAP choreography, one smooth-scroll engine, optional Three.js shaders, honest icon and logo sourcing, photo avatars, accessibility, and performance safeguards. Use when a user asks for an Awwwards-quality, premium, cinematic, interactive, high-concept, or motion-led website, or explicitly requests this visual and motion system.',
  },
  {
    slug: "build-daily-inspiration-sites",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/codex/build-daily-inspiration-sites/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/codex/build-daily-inspiration-sites/SKILL.md",
    name: "build-daily-inspiration-sites",
    topics: ["visual", "craft", "frontend"],
    description:
      'Turn a completed daily UI inspiration capture into exactly five original landing-page builds, one per separate Codex task, using Sites. Use when the user asks to turn the daily inspiration references, a five-item UI prompt pack, or a dated `*-ui-inspiration-capture` article into distinct HTML landing pages while changing the source brands, names, copy, people, numbers, pricing, claims, and imagery.',
  },
  {
    slug: "build-game-audio-feedback",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/game-development/build-game-audio-feedback/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/game-development/build-game-audio-feedback/SKILL.md",
    name: "build-game-audio-feedback",
    topics: ["visual", "craft", "interaction"],
    description:
      'Design or implement responsive audio feedback for a Three.js or web game. Use for action sounds, combat layers, music states, spatial audio, mix priorities, mute controls, accessibility, mobile audio unlock, and audio performance.',
  },
  {
    slug: "build-game-camera-controls",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/game-development/build-game-camera-controls/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/game-development/build-game-camera-controls/SKILL.md",
    name: "build-game-camera-controls",
    topics: ["visual", "craft", "interaction"],
    description:
      'Implement or tune Three.js game cameras. Use for isometric framing, follow behavior, orbit/zoom limits, occlusion, lock-on, camera shake, touch camera controls, and camera regression tests.',
  },
  {
    slug: "build-game-changelog",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/game-development/build-game-changelog/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/game-development/build-game-changelog/SKILL.md",
    name: "build-game-changelog",
    topics: ["visual", "craft", "interaction"],
    description:
      'Design, implement, backfill, audit, and release in-game changelogs with contiguous versioning, deployment provenance, menu-state navigation, accessible toggle, close, and Escape behavior, and responsive release-ledger UI. Use when Codex needs to add or revise a changelog or version screen in a game, reconstruct release history from deployments and Git, define version-bump rules, keep displayed versions synchronized with live builds, or test changelog mechanics across desktop and mobile.',
  },
  {
    slug: "build-game-inventory",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/game-development/build-game-inventory/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/game-development/build-game-inventory/SKILL.md",
    name: "build-game-inventory",
    topics: ["visual", "craft", "interaction"],
    description:
      'Build or repair game inventory, loot, equipment, tooltips, drag-and-drop, persistence, and progression systems. Use for item schemas, pickup flows, stack rules, equipment slots, atomic swaps, save migration, and no-loss regression testing.',
  },
  {
    slug: "build-game-map-editor",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/game-development/build-game-map-editor/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/game-development/build-game-map-editor/SKILL.md",
    name: "build-game-map-editor",
    topics: ["visual", "craft", "interaction"],
    description:
      'Build, extend, or audit production-linked browser map editors for Three.js and isometric games. Use when Codex needs to create a private director view, derive a versioned editor document from authored placements, add outliner, layer, selection, drag, snap, inspector, or camera controls, expose enemy aggro, leash, or patrol overlays, implement local draft import, export, undo, and reset, secure an editor route with IP and password sessions, or validate and release a map editor without mutating live gameplay data.',
  },
  {
    slug: "build-game-monster-system",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/game-development/build-game-monster-system/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/game-development/build-game-monster-system/SKILL.md",
    name: "build-game-monster-system",
    topics: ["visual", "craft", "interaction"],
    description:
      'Build, integrate, audit, or refactor rigged monsters for Three.js and web action games. Use for monster asset contracts, procedural or imported creature rigs, semantic joints and sockets, hurtboxes and attack volumes, combat animation states, enemy-runtime adapters, LODs, deterministic review fixtures, and validating that every monster follows one shared system.',
  },
  {
    slug: "build-hybrid-game-assets",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/game-development/build-hybrid-game-assets/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/game-development/build-hybrid-game-assets/SKILL.md",
    name: "build-hybrid-game-assets",
    topics: ["visual", "craft", "interaction"],
    description:
      'Plan, create, integrate, or audit a hybrid asset pipeline for a Three.js or web game. Use when choosing among imported meshes, procedural 3D geometry, AI-generated reference art, 2D UI media, sprites, VFX, and performance-ready runtime asset delivery.',
  },
  {
    slug: "build-interactive-particle-trail",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/build-interactive-particle-trail/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/build-interactive-particle-trail/SKILL.md",
    name: "build-interactive-particle-trail",
    topics: ["visual", "frontend", "craft"],
    description:
      'Build a cursor or touch particle interaction that emits by distance along the traveled segment into a recycled GPU point pool, with optional keyboard-triggered bursts. Use for interactive particle trails, pollen lifted from a surface, dust disturbed by a pointer, hover particle bursts, and discrete motes whose spacing must stay consistent at different gesture speeds.',
  },
  {
    slug: "build-isometric-arpg",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/game-development/build-isometric-arpg/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/game-development/build-isometric-arpg/SKILL.md",
    name: "build-isometric-arpg",
    topics: ["visual", "craft", "interaction"],
    description:
      'Build or extend a playable isometric action RPG in Three.js, React, or similar web technology. Use for game-loop architecture, camera and movement, zones, combat integration, content data, progression, saves, or production-ready vertical slices.',
  },
  {
    slug: "build-mobile-threejs-games",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/game-development/build-mobile-threejs-games/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/game-development/build-mobile-threejs-games/SKILL.md",
    name: "build-mobile-threejs-games",
    topics: ["visual", "craft", "interaction"],
    description:
      'Build, tune, or test a Three.js game for mobile web. Use for touch movement, action controls, target selection, touch inventory, safe areas, portrait/landscape layouts, responsive HUD, battery/performance budgets, and real mobile browser QA.',
  },
  {
    slug: "build-rigged-game-assets",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/game-development/build-rigged-game-assets/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/game-development/build-rigged-game-assets/SKILL.md",
    name: "build-rigged-game-assets",
    topics: ["visual", "craft", "interaction"],
    description:
      'Create, integrate, or audit production-ready rigged 3D characters and monsters with a main model, skeleton, animation library, sockets, collision contracts, separate character equipment, optimized runtime files, catalog media, and an interactive moveset inspector. Use when generating or importing FBX/GLB game actors; defining character-versus-monster asset requirements; separating swords, shields, helmets, armor, or stowed gear; adding idle, walk, run, attack, hit, dodge, block, cast, or death clips; wiring an asset into gameplay; or adding action and equipment controls plus deterministic tests to a game asset catalog.',
  },
  {
    slug: "build-threejs-enemy-systems",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/game-development/build-threejs-enemy-systems/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/game-development/build-threejs-enemy-systems/SKILL.md",
    name: "build-threejs-enemy-systems",
    topics: ["visual", "craft", "interaction"],
    description:
      'Build or refactor reusable, data-driven enemy archetype and moveset systems for Three.js action games. Use for enemy content schemas, model and rig conventions, combat move timing and contact contracts, runtime state boundaries, placeholder fallbacks, deterministic fixtures, or production playthrough validation.',
  },
  {
    slug: "build-threejs-scroll-worlds",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/build-threejs-scroll-worlds/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/build-threejs-scroll-worlds/SKILL.md",
    name: "build-threejs-scroll-worlds",
    topics: ["visual", "frontend", "craft"],
    description:
      'Build rich, scroll-controlled real-time Three.js experiences as one persistent 3D world whose camera, lighting, atmosphere, materials, objects, DOM story, and interactions evolve across authored chapters. Use for 3D scrollytelling, scroll-driven WebGL worlds, camera journeys, interactive portfolios, product stories, exhibitions, explainers, game or film microsites, spatial narratives, and multi-scene websites where native scroll should travel through one continuous place. Not limited to landing pages.',
  },
  {
    slug: "build-vesperfall-review-assets",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/game-development/build-vesperfall-review-assets/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/game-development/build-vesperfall-review-assets/SKILL.md",
    name: "build-vesperfall-review-assets",
    topics: ["visual", "craft", "interaction"],
    description:
      'Build truthful Vesperfall asset-library review pairs from transparent PNG references and live Three.js, FBX, or img2threejs models. Use when adding a character, enemy, prop, or equipment asset to the Vesperfall catalog; creating a card-PNG plus inspector-model treatment; exposing an isolated model or moveset route; or standardizing provenance, grounding, tests, and Codex-browser validation for game art review.',
  },
  {
    slug: "build-wireframe-scan-reveal",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/build-wireframe-scan-reveal/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/build-wireframe-scan-reveal/SKILL.md",
    name: "build-wireframe-scan-reveal",
    topics: ["visual", "frontend", "craft"],
    description:
      'Reveal Three.js geometry with an expanding world-space scan whose wire cage leads the solid surface, then burns away. Use for wireframe scanning, radial mesh reveals, survey pulses, holographic assembly, topology intros, and 3D model entrances where a plain opacity wipe does not explain the form.',
  },
  {
    slug: "cinematic-gsap-lenis-motion-system",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/cinematic-gsap-lenis-motion-system/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/cinematic-gsap-lenis-motion-system/SKILL.md",
    name: "cinematic-gsap-lenis-motion-system",
    topics: ["visual", "frontend", "craft"],
    description:
      'Create premium cinematic web motion systems with GSAP, ScrollTrigger, and Lenis. Use for luxury editorial websites, creative studio portfolios, Awwwards-style interactions, smooth scroll reveals, staggered text, parallax, pinned sections, magnetic hover states, custom cursors, and mouse-reactive layered movement.',
  },
  {
    slug: "cinematic-scroll-storytelling",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/cinematic-scroll-storytelling/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/cinematic-scroll-storytelling/SKILL.md",
    name: "cinematic-scroll-storytelling",
    topics: ["visual", "frontend", "craft"],
    description:
      'Create cinematic scroll-driven landing pages with Lenis smooth scrolling, GSAP ScrollTrigger, scroll-linked progression, staggered text reveals, sticky card stacks, parallax backgrounds, scroll-scrubbed transitions, footer reveals, and immersive preloaders. Use when analyzing or building premium editorial scroll experiences, sticky project stacks, kinetic typography, or section-by-section storytelling.',
  },
  {
    slug: "clean-minimal-beige-light-mode",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/clean-minimal-beige-light-mode/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/clean-minimal-beige-light-mode/SKILL.md",
    name: "clean-minimal-beige-light-mode",
    topics: ["visual", "frontend", "craft"],
    description:
      'Create a clean minimal beige light-mode design system with warm neutral shells, quiet process grids, restrained accent color, and elegant low-contrast structure.',
  },
  {
    slug: "codex-gpt-image-2-5-flare",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/codex/codex-gpt-image-2-5-flare/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/codex/codex-gpt-image-2-5-flare/SKILL.md",
    name: "codex-gpt-image-2-5-flare",
    topics: ["visual", "craft", "frontend"],
    description:
      'Generate or edit artwork with built-in Codex image gen, especially transparent PNG ornaments, game sprites, emblems, and UI graphics. Use when the user requests GPT 2.5 Flare, /codex-gpt-image-2-5-flare, or this built-in transparent-asset workflow. Includes alpha verification, prompt preservation, and optional project integration.',
  },
  {
    slug: "corner-diagonals",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/corner-diagonals/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/corner-diagonals/SKILL.md",
    name: "corner-diagonals",
    topics: ["visual", "frontend", "craft"],
    description:
      'Apply diagonal-cut corners and chamfered edges to buttons, cards, panels, and container shells. Use when a design needs precise geometric framing, sci-fi UI surfaces, clipped-corner controls, or engineered sharp containers instead of rounded pills or plain rectangles.',
  },
  {
    slug: "corner-lasers",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/corner-lasers/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/corner-lasers/SKILL.md",
    name: "corner-lasers",
    topics: ["visual", "frontend", "craft"],
    description:
      'Create a corner-anchored laser composition with thin beams, a bright emitter node, bloom, and atmospheric glow or fog.',
  },
  {
    slug: "create-game-vfx",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/game-development/create-game-vfx/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/game-development/create-game-vfx/SKILL.md",
    name: "create-game-vfx",
    topics: ["visual", "craft", "interaction"],
    description:
      'Create readable, performance-safe Three.js game visual effects. Use for attacks, impacts, damage feedback, status effects, spell trails, particles, shaders, telegraphs, quality tiers, and reduced-motion alternatives.',
  },
  {
    slug: "css-alpha-masking",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/css-alpha-masking/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/css-alpha-masking/SKILL.md",
    name: "css-alpha-masking",
    topics: ["visual", "frontend", "craft"],
    description:
      'Apply CSS alpha masking with linear-gradient for horizontal or vertical edge fades (mask-image and -webkit-mask-image). Use when asked for alpha masks, fade edges, or CSS mask gradients.',
  },
  {
    slug: "css-border-gradient",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/css-border-gradient/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/css-border-gradient/SKILL.md",
    name: "css-border-gradient",
    topics: ["visual", "frontend", "craft"],
    description:
      'Apply subtle gradient-border treatments for premium web surfaces. Use when cards, pricing panels, nav bars, modals, buttons, or hero surfaces need a refined edge highlight without a loud glow.',
  },
  {
    slug: "daily-ui-inspiration-capture",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/codex/daily-ui-inspiration-capture/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/codex/daily-ui-inspiration-capture/SKILL.md",
    name: "daily-ui-inspiration-capture",
    topics: ["visual", "craft", "frontend"],
    description:
      'Create a recurring daily UI inspiration capture. Use when the user asks to run, refresh, package, or validate dated UI inspiration bundles, especially for `articles/YYYY-MM-DD-ui-inspiration-capture/` outputs, Framer/Dribbble landing-page inspiration, motion-study screenshots/videos, AI-builder prompts, duplicate checking, or converting a project runbook into repeatable workflow.',
  },
  {
    slug: "dark-blue-contrasting-clean",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/dark-blue-contrasting-clean/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/dark-blue-contrasting-clean/SKILL.md",
    name: "dark-blue-contrasting-clean",
    topics: ["visual", "frontend", "craft"],
    description:
      'Create a dark-blue clean design system with strong contrast, cobalt gradient feature blocks, crisp framed structure, and restrained premium glow.',
  },
  {
    slug: "dark-glass-clean-layout",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/dark-glass-clean-layout/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/dark-glass-clean-layout/SKILL.md",
    name: "dark-glass-clean-layout",
    topics: ["visual", "frontend", "craft"],
    description:
      'Create a dark glass layout system with frosted premium shells, clean multi-column workspace structure, floating data cards, and restrained atmospheric depth.',
  },
  {
    slug: "design-action-combat",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/game-development/design-action-combat/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/game-development/design-action-combat/SKILL.md",
    name: "design-action-combat",
    topics: ["visual", "craft", "interaction"],
    description:
      'Design, implement, tune, or test readable tactical action combat for web games. Use for attack timing, guard and dodge windows, hit contact, posture, lock-on, weapons, boss phases, combat feedback, and deterministic combat tests.',
  },
  {
    slug: "design-game-encounters",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/game-development/design-game-encounters/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/game-development/design-game-encounters/SKILL.md",
    name: "design-game-encounters",
    topics: ["visual", "craft", "interaction"],
    description:
      'Design, implement, tune, or test Three.js action-game encounters. Use for arena layout, enemy composition, spawn pacing, objectives, boss phases, reward cadence, encounter fixtures, and difficulty validation.',
  },
  {
    slug: "dither-background",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/dither-background/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/dither-background/SKILL.md",
    name: "dither-background",
    topics: ["visual", "frontend", "craft"],
    description:
      'Create a dark monochrome procedural background with enlarged square pixels and visible Bayer-style ordered dithering. Use when a page needs an atmospheric near-black dither field, broad organic waves or cloud masses, and restrained gray-white highlights behind framed UI, hero content, or data overlays.',
  },
  {
    slug: "dither-laser-dark-mode",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/dither-laser-dark-mode/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/dither-laser-dark-mode/SKILL.md",
    name: "dither-laser-dark-mode",
    topics: ["visual", "frontend", "craft"],
    description:
      'Create a dark premium design system that combines near-black surfaces, subtle ordered-dither texture, and a thin accent-colored laser atmosphere.',
  },
  {
    slug: "documentary-brutalist-agency",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/documentary-brutalist-agency/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/documentary-brutalist-agency/SKILL.md",
    name: "documentary-brutalist-agency",
    topics: ["visual", "frontend", "craft"],
    description:
      'Create or redesign creative agency, production studio, architecture, culture, and portfolio websites with billboard typography, hard black-and-white chapters, exposed grids, documentary imagery, irregular collages, restrained parallax, brutalist navigation, and accessible FAQ controls.',
  },
  {
    slug: "editorial-portfolio-chapters",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/editorial-portfolio-chapters/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/editorial-portfolio-chapters/SKILL.md",
    name: "editorial-portfolio-chapters",
    topics: ["visual", "frontend", "craft"],
    description:
      'Create or redesign creative-studio, agency, photographer, artist, and portfolio websites where project work leads the story. Use for dark editorial shells, full-bleed campaign media, color-coded case-study chapters, oversized service typography, restrained project reveals, and a decisive contact finale.',
  },
  {
    slug: "editorial-service-booking",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/editorial-service-booking/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/editorial-service-booking/SKILL.md",
    name: "editorial-service-booking",
    topics: ["visual", "frontend", "craft"],
    description:
      'Create or redesign appointment-based service websites for salons, barbers, spas, wellness studios, clinics, and hospitality brands. Use for warm editorial layouts, serif-led identity, documentary portrait crops, calm treatment selectors, location-aware booking, and operational states that remain elegant and trustworthy.',
  },
  {
    slug: "editorial-tech",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/editorial-tech/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/editorial-tech/SKILL.md",
    name: "editorial-tech",
    topics: ["visual", "frontend", "craft"],
    description:
      'Blend editorial magazine composition with precision product-tech detailing using asymmetrical grids, cinematic media bands, mono utility labels, and restrained accent color.',
  },
  {
    slug: "elevenlabs-tts",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/codex/elevenlabs-tts/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/codex/elevenlabs-tts/SKILL.md",
    name: "elevenlabs-tts",
    topics: ["visual", "craft", "frontend"],
    description:
      'Generate ElevenLabs text-to-speech audio from scripts or inline text using local voice profiles. Use when the user asks for ElevenLabs, text-to-speech, TTS, narration, voiceover, speech audio, or voice generation; load voice names, voice ids, emails, owners, and account-specific defaults only from local config outside the skill.',
  },
  {
    slug: "falling-leaves",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/falling-leaves/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/falling-leaves/SKILL.md",
    name: "falling-leaves",
    topics: ["visual", "frontend", "craft"],
    description:
      'Build falling leaves that read as leaves, with each one tumbling on its own axis so it presents a face, thins to an edge, and opens out again, and with its sideways slip driven by that same tumble. Covers the 2-D canvas build and the instanced-3-D variant, where leaves are recycled from, density-versus-count maths, depth layering, colour under a tone-mapped composite, reduced motion, and visibility pausing. Use for autumn maple, sakura petals, blossom, ash, snowfall shapes, or any drifting foliage where a generic particle field reads as confetti.',
  },
  {
    slug: "fire-paper-loader",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/fire-paper-loader/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/fire-paper-loader/SKILL.md",
    name: "fire-paper-loader",
    topics: ["visual", "frontend", "craft"],
    description:
      'Build a burning-paper ring loader whose GLSL flame is drawn by a Worker on an OffscreenCanvas started from the head, so a main thread blocked by the page build cannot freeze it, with a progress count, an even-paced run into the hand-off, and a clean fade to the page. Covers the ember thread and ember gradient, porous char, worker start-up, parallel shader compile with a waited 1-px warm-up draw, hand-off without a stall, reduced motion and hidden-tab behaviour. Use for a loading screen, preloader, page loader, splash, "kindling", burn loader, ember ring, burning paper hole, fire loader, or a loader that must keep moving while heavy JavaScript, three.js or shader builds hold the main thread.',
  },
  {
    slug: "fire-smoke-skill-vfx",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/game-combat/fire-smoke-skill-vfx/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/game-combat/fire-smoke-skill-vfx/SKILL.md",
    name: "fire-smoke-skill-vfx",
    topics: ["visual", "craft", "interaction"],
    description:
      'Build the effects of a fire skill as one visual language in Three.js. Flames that read as fire, not as orange fog or cones: ray-marched flame volumes whose turbulence rises with buoyancy (slow at the root, accelerating and stretching as it climbs) instead of scrolling, a temperature ramp from a white-hot core a little above the fuel through yellow and orange to deep red tips, broad brighter licks inside, walls of fire broken into clumps of separate tongues of very different heights with notches between them and licks that detach and go out, a fire whirl wound in helical sheets with a waist and a blue root; charcoal smoke drawn premultiplied over the frame and lit only by the fire (cauliflower billows for a burst, a thin streaked curtain off a grass-fire front, fibrous wisps off small fires, ragged hot cracks inside a burst\'s smoke); embers and sparks that drift on a curl field, cool from white through orange to red and fall as ash; heat haze as refraction; firelight shared with the world; a world-space heat map that makes the ground\'s needles smoulder as hairlines and its pockets breathe; and gentle ink impact frames limited to three flashes a second. Use for fire or flame skills, fireballs, fire waves or breath, rings of fire, fire tornadoes or whirls, burning ground, wildfire fronts, smoke columns, embers, smouldering aftermath, "fire and smoke", "realistic fire", "flame thrower", "inferno", "burning field" or "skill effects only". Includes a reusable module and a five-beat demo on a scanned CC0 burned-ground floor with failure-mode switches.',
  },
  {
    slug: "framed-grid-layout",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/framed-grid-layout/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/framed-grid-layout/SKILL.md",
    name: "framed-grid-layout",
    topics: ["visual", "frontend", "craft"],
    description:
      'Create minimal framed grid layouts with thin visible boundary lines, L-shaped corner brackets, subtle diagonal line texture, and strict section alignment. Use when asked for clean, neutral, precise, structured, editorial, technical, or guide-border web layouts.',
  },
  {
    slug: "framed-tech-dark-border-gradient",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/framed-tech-dark-border-gradient/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/framed-tech-dark-border-gradient/SKILL.md",
    name: "framed-tech-dark-border-gradient",
    topics: ["visual", "frontend", "craft"],
    description:
      'Create a framed dark technical design system with border-gradient shells, asymmetrical grid panels, mono utility labeling, and restrained monochrome atmosphere.',
  },
  {
    slug: "funky-purple-container-tech",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/funky-purple-container-tech/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/funky-purple-container-tech/SKILL.md",
    name: "funky-purple-container-tech",
    topics: ["visual", "frontend", "craft"],
    description:
      'Create a dark container-led technical design system with fuchsia-purple accents, layered rounded shells, crisp frame lines, and playful futuristic focal objects.',
  },
  {
    slug: "game-dev-combat-animation",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/game-combat/game-dev-combat-animation/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/game-combat/game-dev-combat-animation/SKILL.md",
    name: "game-dev-combat-animation",
    topics: ["visual", "craft", "interaction"],
    description:
      'Build, fix and review character combat animations (melee strikes, bow shots, spell casts, skills, monster attacks, whole move sets) so they read like Diablo IV, Baldur\'s Gate 3 or Elden Ring and never stretch, lock, wring or break an arm, wrist or hand. A written standard with numbered rules, per-frame tests on the real skinned mesh, keys designed from upper-arm, forearm and blade intents, checks from every camera the player sees, two blind critics plus a blind A/B against the last release, and every critic claim verified against full-resolution frames and live-rig numbers. Use when creating or reworking any attack, skill or move set; when the user says arms, hands, wrists, elbows or weapons look stretched, weird, broken or wrong; when they ask for a standard, rules or tests for animations; or when they ask to score animations or get them to N out of 10.',
  },
  {
    slug: "game-dev-combat-skill-polish",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/game-combat/game-dev-combat-skill-polish/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/game-combat/game-dev-combat-skill-polish/SKILL.md",
    name: "game-dev-combat-skill-polish",
    topics: ["visual", "craft", "interaction"],
    description:
      'Score a game\'s combat skills and spells out of 10 with blind judges, then raise the weakest to a bar, for timing and readability (does a skill read as itself, does the blow land when it lands) and for art (detail, light, trails, impact, art direction, judged against a reference such as Diablo IV). Covers filming casts on a stopped, stepped clock, contact strips and close-ups, anonymised two-judge rounds, the levers that moved scores (hero props made from a painted concept with image-to-3D, own schedules and keyed moves, painted additive textures, camera-facing ribbons, light outside the body), the traps that cost points, asset and load budgets, and shipping each skill as its own version. Use when the user asks to score, review, improve, polish or rebuild combat skills, spells or attacks; says a skill "doesn\'t make sense", "looks bad" or should look like another game; names a target score; or starts a "next skill" thread. Project specifics (review hooks, harness settings, where each skill\'s code lives, scores so far) go in an optional local references/<project>.md next to this skill.',
  },
  {
    slug: "generate-reference-inspired-brand-worlds",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/codex/generate-reference-inspired-brand-worlds/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/codex/generate-reference-inspired-brand-worlds/SKILL.md",
    name: "generate-reference-inspired-brand-worlds",
    topics: ["visual", "craft", "frontend"],
    description:
      'Generate multiple original brand campaign worlds from a supplied visual reference while controlling how close the new work feels without copying protected signature elements. Use when a user provides a brand identity image, poster, editorial campaign, moodboard, or generated concept and asks for inspired alternatives, several distinct brands in one visual family, a closer-to-reference V2, exact wordmarks inside images, or originality-safe image-generation prompts and outputs.',
  },
  {
    slug: "glass-dark-mode-clock",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/glass-dark-mode-clock/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/glass-dark-mode-clock/SKILL.md",
    name: "glass-dark-mode-clock",
    topics: ["visual", "frontend", "craft"],
    description:
      'Create a dark glass design system with frosted shells, soft beam grids, circular clock-like calibration dials, and precise sci-fi instrument framing.',
  },
  {
    slug: "glass-dark-ui",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/glass-dark-ui/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/glass-dark-ui/SKILL.md",
    name: "glass-dark-ui",
    topics: ["visual", "frontend", "craft"],
    description:
      'Build dark-mode glassmorphism interfaces with readable contrast, frosted surfaces, and gradient borders using a pseudo-element mask. Use when asked for glass cards, frosted dark hero sections, blur panels, or dark UI systems with gradient/glow borders.',
  },
  {
    slug: "globe-gl",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/globe-gl/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/globe-gl/SKILL.md",
    name: "globe-gl",
    topics: ["visual", "frontend", "craft"],
    description:
      'Use when implementing globe.gl (Globe.GL) for 3D globe data visualization with WebGL/ThreeJS, including setup, data layers (points, arcs, polygons, labels), and integration patterns in plain HTML or React.',
  },
  {
    slug: "globe-particles",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/globe-particles/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/globe-particles/SKILL.md",
    name: "globe-particles",
    topics: ["visual", "frontend", "craft"],
    description:
      'Create a globe-like 3D particle visualization with a dense luminous spherical core and thinner orbital ring or flattened disc. Use when a design needs a premium planetary, orbital, synthesized data-globe effect rendered with real WebGL/Three.js particles, not generic starfields or full page layout changes.',
  },
  {
    slug: "gooey-blob-system",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/gooey-blob-system/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/gooey-blob-system/SKILL.md",
    name: "gooey-blob-system",
    topics: ["visual", "frontend", "craft"],
    description:
      'Create a gooey blob system using SVG filters where multiple shapes merge into a single fluid form. Use overlapping circles combined with a Gaussian blur and color matrix filter to produce a continuous, organic mass. The forms should visually fuse and separate based on proximity. Focus on filter-driven merging (blur + threshold effect), soft organic boundaries with no hard edges, multiple independent shapes behaving as one system, and smooth continuous motion that feels fluid and cohesive.',
  },
  {
    slug: "high-contrast-skeuomorphic-clean",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/high-contrast-skeuomorphic-clean/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/high-contrast-skeuomorphic-clean/SKILL.md",
    name: "high-contrast-skeuomorphic-clean",
    topics: ["visual", "frontend", "craft"],
    description:
      'Create a high-contrast clean skeuomorphic design system with molded dark surfaces, crisp light separation, tactile inset depth, and restrained signal accents.',
  },
  {
    slug: "horizontal-scroll-scenes",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/horizontal-scroll-scenes/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/horizontal-scroll-scenes/SKILL.md",
    name: "horizontal-scroll-scenes",
    topics: ["visual", "frontend", "craft"],
    description:
      'Build scene-by-scene chapters that advance left to right on one fixed stage while the user scrolls vertically, with native scroll as the only input. One pure function turns scrollY into scene, dwell and move, so forward, reverse, scrollbar drags, fast skips and reload at depth all land on the right frame. Covers dwell versus transition budgets, a burn-wipe or pan between scenes, chapter index and progress UI, glide-to-scene links that skip intermediate scenes, keyboard and reduced-motion behaviour. Use for horizontal scrollytelling, multi-scene product tours, "scroll down to travel sideways", chapter carousels driven by the wheel, or any piece where a wheel-jacked slider keeps breaking on touch, keys, refresh or back.',
  },
  {
    slug: "html-demo",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/html-demo/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/html-demo/SKILL.md",
    name: "html-demo",
    topics: ["visual", "frontend", "craft"],
    description:
      'Show an app working on a web page by drawing it live in HTML instead of recording it. A Mac-style window plays the app step by step, and every frame is a pure function of one clock, View(t), drawn on a fixed 1200 × 750 stage that one CSS scale fits to any width. The pointer is scripted, labels and pictures come from the real app, a steps bar sits under the window, it plays only while on screen, and reduced motion gets designed end frames. Use when someone wants a product demo, an animated app window or hero, a feature walkthrough, "the UI animated and simulated in HTML", "like a screen recording but HTML", an interactive product tour on a landing or download page, or wants to replace screen recordings, GIFs or MP4s of their UI with crisp live HTML. Also use to build many such windows at once with helper agents, or to scrub, freeze and screenshot them.',
  },
  {
    slug: "html-reel",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/media/html-reel/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/media/html-reel/SKILL.md",
    name: "html-reel",
    topics: ["video", "visual", "craft"],
    description:
      'Turn a tweet, a video, a YouTube video or a landing page into a 9:16 reel (Instagram Reels, TikTok, Shorts) that says what the source says and looks like it, with every cut on a word. Read the source (its words, its media, its measured fonts and colours), pick a structure (a promo, a showcase, "found this", an explainer, before and after), write the script in the creator\'s voice from the source\'s own facts, make the voice with timestamps (their cloned ElevenLabs voice), then build the picture from HTML scenes drawn from one clock (window.__frame(t)) in the source\'s look, opening on its cover (the hook\'s best moment as the first frame), its demo video framed and cut to words, and assemble it in Fil\'s video editor over MCP. The creator is in it from the first draft as a placeholder in the camera layouts (a backlit studio silhouette) (full frame, a bubble, half the frame), swapped for their phone takes when they record, and everything retimed to their own words by word anchors, t = W(τ); a reel can also be faceless. Use when someone wants a reel, a short or a vertical video from a post, a thread, a launch, a landing page, a demo video or a YouTube video, "a reel like this one", or a talking-head promo cut to their own delivery.',
  },
  {
    slug: "html-to-interaction-prompts",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/codex/html-to-interaction-prompts/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/codex/html-to-interaction-prompts/SKILL.md",
    name: "html-to-interaction-prompts",
    topics: ["visual", "craft", "frontend"],
    description:
      'Convert a supplied HTML page or generated HTML reference into a screenshot-backed article containing multiple reusable interaction prompts. Use when the user provides an HTML file, exported page, generated-page.html, or local/live reference and asks to extract animation/interactions, create prompts, capture screenshots for each prompt, add them to an article, or commit the resulting article/assets.',
  },
  {
    slug: "ice-frost-skill-vfx",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/game-combat/ice-frost-skill-vfx/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/game-combat/ice-frost-skill-vfx/SKILL.md",
    name: "ice-frost-skill-vfx",
    topics: ["visual", "craft", "interaction"],
    description:
      'Build the effects of an ice and frost skill as one visual language in Three.js. Frost that grows like real frost, not a painted fern: a dendritic tree grown on the CPU from a seed point, stems racing outward with barbs and sub-barbs that compete for space in one time-ordered queue, side branches leaned toward their tips, baked into a distance field so the shader draws hairline feathers growing out from the seed with a bright tip, rime, crystal glints and a contact shadow. Faceted ice spikes built from half-spaces and ray-traced against their own planes (Snell, Fresnel, total internal reflection, Beer-Lambert blue, trapped bubbles, a fracture network, frosted edges) that erupt along the frost line, crack along visible planes and shatter into convex pieces that tumble, land on a face and rest, with snow lumps and ice chips settled into the crust. A low freezing mist marched as wind-stretched banks that churn in place and part around the ice, a blizzard column of powder on helical strands with a fibrous veil, glinting diamond dust, and a scanned snow floor with dunes, broken crust, a raking moon with self-shadow and two populations of glints. Use for ice or frost skills, frost novas, ice spikes or walls, glacial eruptions, shattering ice, blizzards, snow devils, freezing mist, frozen ground, "ice and frost", "frost creep", "ice shards", "realistic ice" or "skill effects only". Includes two reusable modules and a five-beat demo on a scanned CC0 snow floor with a failure-mode switch.',
  },
  {
    slug: "illustration-bold-pop",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/illustration/illustration-bold-pop/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/illustration/illustration-bold-pop/SKILL.md",
    name: "illustration-bold-pop",
    topics: ["visual", "craft"],
    description:
      'Draws hand-authored SVG spot illustrations in a bold pop-geometric style for design and coding scenes. Identifying traits: a thick navy outline on every shape, solid navy extrusions that always step down-right, saturated flat fills (hot pink, lemon, aqua, violet, mint, lime) textured with navy hatching and dots, and a dense overlapping cluster of chunky props (browser windows, pinwheel tiles, iso cubes, lightning bolts) around one slim cartoon character. Covers palette, line weights, extrusion and union-outline techniques, a JS helper for the repeated marks, characters and hands, composition and a render-and-critique loop. Use when someone asks for bold pop, pop geometric, retro pop, memphis-style, navy-outline, chunky outlined or loud colourful illustrations, or for empty states, onboarding, 404 or error pages, blog headers, feature spots and marketing cards in that look.',
  },
  {
    slug: "illustration-flat",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/illustration/illustration-flat/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/illustration/illustration-flat/SKILL.md",
    name: "illustration-flat",
    topics: ["visual", "craft"],
    description:
      'Draws flat vector illustrations as SVG cards (480x360): slim, long-limbed people acting out one design or coding moment with one hero prop. Identified by no outlines on big shapes, thin white fold strokes as the only shading, navy only for hair, sneakers and a few hairlines, small heads (about 1:7) with big hands and white sneakers, and sparse floating confetti with no ground line, in lavender, indigo, sunshine yellow, coral and mint. Covers the measured palette, stroke numbers, character construction (tapered limbs, separated fingers, thumb side), poses, props, composition and a tested parts kit. Use when asked for flat illustrations, flat vector people, outline-free or no-outline characters, modern or corporate flat art, empty states, onboarding screens, 404 or error pages, coming-soon pages, blog headers, feature spots or marketing cards.',
  },
  {
    slug: "illustration-flat-with-black",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/illustration/illustration-flat-with-black/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/illustration/illustration-flat-with-black/SKILL.md",
    name: "illustration-flat-with-black",
    topics: ["visual", "craft"],
    description:
      'Draws flat vector spot illustrations of tall, long-legged people doing design and coding things, with solid black as a main colour. Traits: no outlines on coloured fills; black as big solid shapes (hair, trousers, shoes, devices) and as thin detail lines; denim blue, leaf green, sun yellow and tomato red on cream skin; dot eyes, round glasses and blush; big shoes on one thin black ground line; two stars and two plus-sparkles as the only decor. Covers palette, line weights, characters, heads, hands, props, composition and a parts helper for limbs, shoes, heads, hands and paper props. Use when someone asks for flat illustration with black, flat people or character illustration, friendly product or SaaS illustration, or art for empty states, onboarding, 404 and error pages, blog headers, feature spots, marketing cards or app screens in this style.',
  },
  {
    slug: "illustration-framed-panel",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/illustration/illustration-framed-panel/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/illustration/illustration-framed-panel/SKILL.md",
    name: "illustration-framed-panel",
    topics: ["visual", "craft"],
    description:
      'Draws original design-and-coding scenes as SVG cards (480x360) in a framed-panel cartoon style. Identifying traits are a soft pastel card with a periwinkle-violet panel framed in thin navy, outline-only clouds and a pale lavender floor band with dashes inside it; L-shaped corner brackets outside two corners; white speech bubbles, UI cards and bushes that break out over the frame edge; and a semi-real character with a thin navy outline (1.25 px), muted flat fills, navy hair with violet highlights, blush and short paired hatch marks. Covers people working with laptops, screens, UI parts and devices. Use when someone asks for a framed panel, window-frame or picture-frame illustration, pastel violet cartoon, outlined flat character scene, empty-state, onboarding or 404 art, a blog header, a feature spot, a support, about or team page illustration, or a marketing card with a person.',
  },
  {
    slug: "illustration-grainy-gouache",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/illustration/illustration-grainy-gouache/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/illustration/illustration-grainy-gouache/SKILL.md",
    name: "illustration-grainy-gouache",
    topics: ["visual", "craft"],
    description:
      'Draws original cosy animal scenes as hand-authored SVG cards (480x360) in a grainy gouache, risograph-like style. Identifying traits are flat shapes with no outlines on a hot-pink card; soft 3-4 stop gradient shading on every rounded form, darker toward edges and base; a fine dark multiply grain that gathers at each shape\'s edges; a chalky purple-pink shadow pooled under the group; and big glossy eyes with cream star highlights, framed by grained autumn leaves and sparse cream sparkles. It covers design and coding moments with one cute animal at a laptop, monitor, desk, window, mug or book stack. Use when someone asks for grainy, gouache, riso, risograph, textured, cosy, cozy, autumn, hygge, storybook or children\'s-book style animal art, or for an empty state, onboarding step, 404 page, blog header, feature spot or marketing card with a warm handmade feel.',
  },
  {
    slug: "illustration-halftone-line",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/illustration/illustration-halftone-line/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/illustration/illustration-halftone-line/SKILL.md",
    name: "illustration-halftone-line",
    topics: ["visual", "craft"],
    description:
      'Draws hand-authored SVG spot illustrations in a halftone line style for design and coding scenes. Identifying traits are a confident black line with a slight hand wobble and contours left open, grey tones made only of fine halftone dots clipped to shapes, a few solid black masses (hair, leaves, a bag, a black tee), warm off-white paper and no colour at all. Covers the two-ink palette, line weights, the open-contour and stipple techniques, a seeded compiler that turns tone tags into dot fills, rubbery long-limbed characters and expressive hands, doodles, floor pools and a render-and-critique loop. Use when someone asks for halftone, stipple, dotted, risograph-like, newsprint, black-and-white, monochrome line, editorial line or zine-style illustrations, or for empty states, onboarding, 404 pages, blog headers, feature spots and marketing cards in that look.',
  },
  {
    slug: "illustration-ink-sketch",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/illustration/illustration-ink-sketch/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/illustration/illustration-ink-sketch/SKILL.md",
    name: "illustration-ink-sketch",
    topics: ["visual", "craft"],
    description:
      'Draws hand-inked cartoon critters and living objects as SVG cards (480x360), each acting out a coding or design idea. Identified by thick black brush-pen outlines that swell and taper and break into separate strokes, loose marker-and-watercolour fills that slip past the line, diagonal hatching instead of solid shadow, huge googly eyes with two specular dots, and stray ink hairs and flecks, in tomato red, leaf green, sunflower yellow, sky blue and teal on white. Covers palette, brush numbers, mascot construction (eyes, blush, mouths, 3-finger hands), props, ground patches and a tested, seeded brush kit. Use when asked for ink sketch, hand-drawn, brush pen, sketchy, doodle, marker or watercolour-cartoon illustrations, googly-eyed mascots or critters, playful empty states, onboarding, 404 or error pages, loading states, blog headers, feature spots or marketing cards.',
  },
  {
    slug: "illustration-isometric-mono",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/illustration/illustration-isometric-mono/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/illustration/illustration-isometric-mono/SKILL.md",
    name: "illustration-isometric-mono",
    topics: ["visual", "craft"],
    description:
      'Draws true-isometric diorama illustrations of developer and design workspaces in one green ramp, generated as SVG with a bundled scene kit. Traits: one rounded off-white slab with a faceted bevelled edge; every face filled by the way it faces (top lightest, right darkest) from five greens; 0.9 deep-green outlines on every edge; dense fine repeated detail (rack units, ribs, vents, keys, code lines); soft green shadows and glows on the slab. Covers projection, shading, line weights, object vocabulary, layout and the iso.mjs kit (racks, databases, laptops, containers, cards, badges, books, plants, cables, status tower). Use when someone asks for isometric illustration, an iso scene, 2.5D tech art, monochrome or green isometric art, a server room, dev stack or cloud picture, or art for empty states, onboarding, 404 pages, blog headers, feature spots or marketing cards in this style.',
  },
  {
    slug: "illustration-line-interior",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/illustration/illustration-line-interior/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/illustration/illustration-line-interior/SKILL.md",
    name: "illustration-line-interior",
    topics: ["visual", "craft"],
    description:
      'Draws original hand-written SVG spot scenes in the Line interior style, wide airy rooms or terraces where slim, realistic people do design and coding work. A thin uniform indigo outline (1.4 px at 480 wide) runs around mostly white fills. Sparse flat accents (teal, sage, coral, mustard, lavender, peach wood) cover under 7% of the card. Pale lavender 1 px background decor (brick clusters, pendant lamps, framed posters) sits behind, and a long floor line with end dashes runs under it all. Covers the palette, line weights, heads and hands from a parts toolkit, composition and a render-critique loop. Use when asked for line-art, thin-line or outline illustrations, indigo line art, office, desk, home-workspace, remote-work or team scenes, or interior spot illustrations for empty states, onboarding screens, 404 pages, blog headers, feature spots, landing sections or marketing cards.',
  },
  {
    slug: "illustration-one-line",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/illustration/illustration-one-line/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/illustration/illustration-one-line/SKILL.md",
    name: "illustration-one-line",
    topics: ["visual", "craft"],
    description:
      'Draws original hand-written SVG spot illustrations in the One-line style, joyful action figures doing design and coding work. One continuous uniform black line (2.3 px at 480 wide) loops and doubles back to draw the whole figure. Flat coral, periwinkle and white patches sit behind the line, wobbly and deliberately knocked 2–6 px out of register like a misprinted riso. Tops carry coral stripe lines, and there is no ground plane, only a squiggle, a curl or a few speed strokes, all on warm beige paper. Covers the palette, a route-building toolkit (tube limbs, hand and shoe loops, wobble patches, masks), poses, composition and a render-critique loop. Use when asked for one-line, single-line, continuous-line, misregistered, riso-style or playful doodle illustrations, for empty states, onboarding, 404 pages, blog headers, feature spots, launch announcements or marketing cards.',
  },
  {
    slug: "illustration-outlined-cartoon",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/illustration/illustration-outlined-cartoon/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/illustration/illustration-outlined-cartoon/SKILL.md",
    name: "illustration-outlined-cartoon",
    topics: ["visual", "craft"],
    description:
      'Draws original hand-authored SVG spot illustrations in an outlined cartoon style for design and coding subjects. Identifying traits: a warm near-black ink outline on every flat fill in three weights (2.5 / 2 / 1.5 px), tapered ink slivers for folds, brows and finger splits, big-headed characters with huge white eyes, thick brows, open smiles and pink blush, blob hair with white highlight dashes, and a small decor set of "+" sparkle crosses, outline rings, squares and coloured dots on a transparent card. Covers one character with one hero prop, gripping and holding hands, sneakers, clothing folds and UI props. Use when someone asks for an outlined, inked, comic, sticker or doodle-style cartoon, a friendly character or mascot, or a spot illustration for an empty state, onboarding, 404 or error page, success state, blog header, feature spot or marketing card.',
  },
  {
    slug: "illustration-teal-spot",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/illustration/illustration-teal-spot/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/illustration/illustration-teal-spot/SKILL.md",
    name: "illustration-teal-spot",
    topics: ["visual", "craft"],
    description:
      'Draws original spot illustrations of one hero object as SVG cards (480x360) in a teal-on-white style. Identifying traits are a single object in a fixed oblique 3/4 view showing top, front and right faces; white main faces with teal only on side faces and accents; thin dark-teal outlines on every edge; a hard, unblurred deep-teal drop shadow pushed down-right; and two to four small floating extras (coins, tilted UI cards, badges) with their own hard shadows, plus 4-point sparkles. No people. Covers design and coding concepts as objects: keyboards, databases, git graphs, inboxes, devices. Use when someone asks for a teal spot, teal icon illustration, isometric spot object, 3D line spot, empty-state art, onboarding step art, a 404 or error spot, a feature spot, a blog header object, a marketing card or a product icon scene in teal, mint or green-teal.',
  },
  {
    slug: "illustration-two-colour-brush",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/illustration/illustration-two-colour-brush/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/illustration/illustration-two-colour-brush/SKILL.md",
    name: "illustration-two-colour-brush",
    topics: ["visual", "craft"],
    description:
      'Draws original design and coding scenes as hand-authored SVG cards (480x360) in a two-colour brush-marker style. Identifying traits: thick wobbly black marker lines with blobby ends, built as filled ribbons; one second ink, mint green, in flat blocks that slip 2-10 px off the line like a misregistered print; solid black hair, trousers and shoes with mint highlight dashes; and a crinkly squiggle camo on cream areas, all on warm cream paper. Characters are chunky, with profile heads, big noses, dot eyes, big hands and feet. It covers people coding, thinking, carrying and resting with laptops, mugs, chairs and rubber ducks. Use when someone asks for brush, marker, felt-tip, two-colour, duotone, riso-print, zine, mint-and-black or doodle illustrations, or for empty states, onboarding, 404 pages, blog headers, feature spots or marketing cards with a bold hand-made look.',
  },
  {
    slug: "illustration-vintage-emblem",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/illustration/illustration-vintage-emblem/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/illustration/illustration-vintage-emblem/SKILL.md",
    name: "illustration-vintage-emblem",
    topics: ["visual", "craft"],
    description:
      'Draws original hand-authored SVG badge illustrations in a vintage emblem style for design and coding subjects. Identifying traits: a seven-colour screen-print palette (green-black ink, cream, terracotta, sand, tan, pale, a touch of teal) with no gradients; one chunky hero object in thick 3.6 px ink outlines, shaded with woodcut gouges and lit with pale streaks; a terracotta sun disc behind it, cut free by a 7.5 px cream keyline; a hard horizontal edge slicing the scene into a dark splash band with cream droplets punched out; a heavy condensed wordmark over a letterspaced serif tagline. Covers lockups, hero objects, gulls, splash bands and lettering. Use when someone asks for a vintage emblem, retro badge, crest, logo-style, screen-print, poster, sticker, patch or merch-style illustration, or a badge card for a team, event, release, empty state, 404 page, blog header or marketing card.',
  },
  {
    slug: "image-first-grid-layout",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/image-first-grid-layout/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/image-first-grid-layout/SKILL.md",
    name: "image-first-grid-layout",
    topics: ["visual", "frontend", "craft"],
    description:
      'Create an image-led grid design system with full-bleed photography, structural guide lines, anchored content blocks, and restrained technical overlays.',
  },
  {
    slug: "implement-fog-of-war",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/codex/implement-fog-of-war/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/codex/implement-fog-of-war/SKILL.md",
    name: "implement-fog-of-war",
    topics: ["visual", "craft", "frontend"],
    description:
      'Implement, tune, debug, or validate soft wall-aware fog of war and gameplay perception in Three.js action games. Use for orthographic or isometric visibility masks, obstacle-aware line of sight, player and enemy vision ranges, hidden-enemy targeting rules, fog shader artifacts such as spokes or seams, mobile ray budgets, lifecycle and menu-state integration, and deterministic fog-of-war tests.',
  },
  {
    slug: "iterate-until-verified",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/codex/iterate-until-verified/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/codex/iterate-until-verified/SKILL.md",
    name: "iterate-until-verified",
    topics: ["visual", "craft", "frontend"],
    description:
      'Apply a prompt-agnostic execution and verification loop to any substantial task while preserving the original request. Use when the user asks to fan out work, use subagents or independent reviewers, loop until done, benchmark against references, apply a harsh critic, compare candidates blind, improve an existing prompt with verification, or continue until explicit quality gates pass.',
  },
  {
    slug: "light-mode-paper-technical",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/light-mode-paper-technical/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/light-mode-paper-technical/SKILL.md",
    name: "light-mode-paper-technical",
    topics: ["visual", "frontend", "craft"],
    description:
      'Create a light-mode technical design system with warm paper surfaces, dark outer framing, subtle diagonal texture, precise bracketed geometry, and restrained accent signals.',
  },
  {
    slug: "lightning-energy-skill-vfx",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/game-combat/lightning-energy-skill-vfx/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/game-combat/lightning-energy-skill-vfx/SKILL.md",
    name: "lightning-energy-skill-vfx",
    topics: ["visual", "craft", "interaction"],
    description:
      'Build the effects of a close-combat energy skill as one visual language in Three.js. Lightning that reads as lightning, dynamic but never in your face: trees of strips (trunk, forks of forks, hair-fine branchlets) with a fine white core in a violet-blue glow, each channel reaching out as a stepped leader, flaring as it connects, holding its shape and fading through an afterglow, one discharge at a time; a storm-cloud orb (a lit billow surface that churns in place, 10-15 plasma-globe arcs from a small white core to its inner wall, crawlers on the rim, a hairline fresnel); ground strikes that flash when the leader arrives, crawl along the stone\'s own cracks and reflect in wet stone (the demo\'s floor is a scanned CC0 texture); a torn black shadow with dry-brush edges that hangs off the orb and streams behind it, air bursts felt as refraction, orange sparks, fractured rocks that land or float in a storm domain, and impact frames that hold, invert in two-tone ink with tapered speed lines, shake and bend the lens, limited to three flashes a second. Use for anime or dark-fantasy skill effects, lightning or thunder fists, plasma or energy balls, charge-ups, dashes with shadow trails, ground strikes, storm or domain rings, ultimates, hit-stop, impact frames, negative flashes, screen shake, "black lightning", "thunderstorm fist", "realistic lightning", "afterimage" or "skill effects only". Includes a reusable module and a five-beat demo with failure-mode switches.',
  },
  {
    slug: "liquid-metal-border",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/liquid-metal-border/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/liquid-metal-border/SKILL.md",
    name: "liquid-metal-border",
    topics: ["visual", "frontend", "craft"],
    description:
      'Add and tune animated liquid-metal WebGL borders with the React `metal-fx` package. Use when buttons, icon controls, chips, tabs, cards, or selected surfaces need a metallic active, selected, hover, focus, or premium border; when implementing the MetalFx component from metal.jakubantalik.com; or when troubleshooting its presets, themes, strength, glow, reflections, sizing, radius, animation, accessibility, SSR, or performance.',
  },
  {
    slug: "mesh-gradient-dark-blue-clean",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/mesh-gradient-dark-blue-clean/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/mesh-gradient-dark-blue-clean/SKILL.md",
    name: "mesh-gradient-dark-blue-clean",
    topics: ["visual", "frontend", "craft"],
    description:
      'Create a futuristic, premium, clean dark-blue mesh-gradient design system across background rendering, hero shell, navigation, floating nodes, framed sections, CTAs, and motion. Use when the interface needs a near-black navy foundation, procedural blue mesh atmosphere, disciplined minimal structure, and infrastructural or planetary depth.',
  },
  {
    slug: "nested-container-clean-agency",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/nested-container-clean-agency/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/nested-container-clean-agency/SKILL.md",
    name: "nested-container-clean-agency",
    topics: ["visual", "frontend", "craft"],
    description:
      'Create a clean agency design system built from nested containers, with an outer editorial shell, inset dark feature blocks, rounded premium cards, and restrained accent color.',
  },
  {
    slug: "nested-container-frames",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/nested-container-frames/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/nested-container-frames/SKILL.md",
    name: "nested-container-frames",
    topics: ["visual", "frontend", "craft"],
    description:
      'Create a container-in-container layout system using nested frames. Use an outer centered container with visible vertical boundary lines and corner markers. Inside, place inner containers inset from the edges, each with its own background and rounded frame. Technique: outer container defines global bounds, inner containers use padding to create inset spacing, layered frames (border + background) to separate levels, and consistent spacing between outer frame and inner blocks.',
  },
  {
    slug: "no-ai-design-slop",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/ui/no-ai-design-slop/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/ui/no-ai-design-slop/SKILL.md",
    name: "no-ai-design-slop",
    topics: ["visual", "frontend", "systems"],
    description:
      'Prevent and remove generic AI-generated design defaults, incoherent visual choices, and established UI defects while creating, revising, or reviewing websites, apps, screenshots, mockups, and design code. Use as a passive quality gate during UI work or for an explicit anti-slop cleanup; preserve the chosen art direction instead of forcing a neutral redesign.',
  },
  {
    slug: "number-details",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/number-details/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/number-details/SKILL.md",
    name: "number-details",
    topics: ["visual", "frontend", "craft"],
    description:
      'Add decorative 01, 02, 03 numeric detail markers.',
  },
  {
    slug: "operational-enterprise-ai",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/operational-enterprise-ai/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/operational-enterprise-ai/SKILL.md",
    name: "operational-enterprise-ai",
    topics: ["visual", "frontend", "craft"],
    description:
      'Create or redesign enterprise AI, automation, security, and operations product pages that explain system boundaries, approvals, auditability, exceptions, and rollback. Use for dark cinematic heroes, hairline grids, metric pauses, expandable solution rows, case-study evidence, security proof, and qualified demo or waitlist handoffs.',
  },
  {
    slug: "optimize-threejs-games",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/game-development/optimize-threejs-games/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/game-development/optimize-threejs-games/SKILL.md",
    name: "optimize-threejs-games",
    topics: ["visual", "craft", "interaction"],
    description:
      'Profile, diagnose, and improve Three.js or WebGL game performance without regressing gameplay. Use for frame-time drops, CPU/GPU pressure, draw calls, texture and geometry budgets, animation loops, adaptive quality, mobile performance, and browser performance verification.',
  },
  {
    slug: "optimize-web-animations",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/codex/optimize-web-animations/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/codex/optimize-web-animations/SKILL.md",
    name: "optimize-web-animations",
    topics: ["visual", "craft", "frontend"],
    description:
      'Profile, audit, and optimize frontend page performance with emphasis on animation work, memory-leak risks, long-session slowdowns, CSS animations, canvas/WebGL requestAnimationFrame loops, marquees, skeletons, GSAP/Three/Matter effects, timers, listeners, and observers. Use when the user asks to make animations performant, pause offscreen animations, look for memory leaks, profile pages that slow the computer over time, fix janky scrolling, reduce CPU/GPU use, or repeat the "only play in view" optimization on React/Vite/Next/frontend pages using Codex Browser.',
  },
  {
    slug: "orange-clean-paper-saas",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/orange-clean-paper-saas/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/orange-clean-paper-saas/SKILL.md",
    name: "orange-clean-paper-saas",
    topics: ["visual", "frontend", "craft"],
    description:
      'Create a clean paper-toned SaaS design system with warm neutrals, orange accent signals, rounded premium forms, and polished product illustration surfaces.',
  },
  {
    slug: "paper-cinder-transition",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/paper-cinder-transition/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/paper-cinder-transition/SKILL.md",
    name: "paper-cinder-transition",
    topics: ["visual", "frontend", "craft"],
    description:
      'Change between pages, chapters or scenes with a paper-burn transition, a ragged ember line that sweeps across the frame, chars the old page ahead of it and reveals the next scene live behind it, written as one WebGL composite pass over a frozen frame and a scissored live scene. Covers the front\'s silhouette, the luminous ember gradient with a beading gold thread, torn porous charcoal that is alpha-masked, baked noise, finite-difference slopes, the 0.75-scale live scene, sweep direction, timing, reduced motion and visibility pausing. Use for a burn transition, paper burn, cinder wipe, chapter change by fire, charring page reveal, burn-away section change, ember dissolve, or when a fade, slide or generic dissolve between scenes reads as cheap.',
  },
  {
    slug: "performance-profiling",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/codex/performance-profiling/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/codex/performance-profiling/SKILL.md",
    name: "performance-profiling",
    topics: ["visual", "craft", "frontend"],
    description:
      'Guide performance profiling for Apple platform apps with Instruments, Xcode diagnostics, and MetricKit. Use when investigating app hangs, stutters, high CPU, memory leaks, memory growth, OOM crashes, slow launch, battery drain, thermal issues, App Store performance readiness, or when adding os_signpost and measurement hooks.',
  },
  {
    slug: "pointer-trail-emitter",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/pointer-trail-emitter/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/pointer-trail-emitter/SKILL.md",
    name: "pointer-trail-emitter",
    topics: ["visual", "frontend", "craft"],
    description:
      'Build a cursor trail whose spacing stays constant at any hand speed, by emitting motes per unit of distance travelled rather than on a timer, so a flick draws the same continuous ribbon as a crawl instead of breaking into scattered dots. Covers sub-segment placement, the ring-buffer ordering trap, the idle breath a distance emitter needs, anchoring the trail to the screen in a 3-D scene, scaling scatter against the plane it hangs on, coasting instead of stopping dead, touch and reduced-motion fallbacks, and why moving the emitter to a DOM overlay to raise its z-index costs more than it buys. Use for cursor wisps, pointer sparks, embers, magic trails, comet tails, plankton, dust, or any mote trail that must stay legible however fast the hand moves.',
  },
  {
    slug: "product-proof-saas",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/product-proof-saas/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/product-proof-saas/SKILL.md",
    name: "product-proof-saas",
    topics: ["visual", "frontend", "craft"],
    description:
      'Create or redesign SaaS and AI product landing pages where a real workflow, interface, or deterministic demo is the central proof. Use for pale atmospheric shells, product UI in the hero, prompt-to-output stories, audience tabs, compact feature modules, honest pricing comparisons, and FAQ handoffs.',
  },
  {
    slug: "publish-project-to-github",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/codex/publish-project-to-github/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/codex/publish-project-to-github/SKILL.md",
    name: "publish-project-to-github",
    topics: ["visual", "craft", "frontend"],
    description:
      'Package a finished local project into an intentional GitHub repository, create a strong README and visual preview, push it safely, configure a public GitHub Pages URL when the project is compatible, and verify the deployed result. Use when a user asks to upload, publish, open-source, share, or turn a local HTML/CSS/JavaScript experiment or small web project into a documented GitHub repository with a live demo.',
  },
  {
    slug: "reveal-hover-effect",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/reveal-hover-effect/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/reveal-hover-effect/SKILL.md",
    name: "reveal-hover-effect",
    topics: ["visual", "frontend", "craft"],
    description:
      'Build cursor-following spotlight reveals that expose a second aligned image through a soft radial mask. Use for hover-to-color, before-and-after, x-ray, material, texture, product-detail, and illustrated hero effects where a desaturated or embossed base image should remain visible while another treatment follows an eased pointer.',
  },
  {
    slug: "scroll-progress-timeline",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/scroll-progress-timeline/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/scroll-progress-timeline/SKILL.md",
    name: "scroll-progress-timeline",
    topics: ["visual", "frontend", "craft"],
    description:
      'Turn any ordered process into a data-driven vertical or horizontal scroll story with a base line, progress fill, active step states, responsive collapse, semantic fallback, and reduced-motion behavior. Use for onboarding, checkout, roadmaps, recipes, case studies, service processes, histories, or narratives where progress through the sequence should become visible while scrolling.',
  },
  {
    slug: "scroll-scrubbed-visual-sequence",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/scroll-scrubbed-visual-sequence/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/scroll-scrubbed-visual-sequence/SKILL.md",
    name: "scroll-scrubbed-visual-sequence",
    topics: ["visual", "frontend", "craft"],
    description:
      'Build reversible scroll-controlled visual transformations with a pinned or sticky stage, normalized progress, and video, image-sequence, canvas, SVG, or DOM renderers. Use for hero transformations, product assembly, interface state walkthroughs, object rotation, diagrams, or photo sequences that must move forward and backward with native scrolling.',
  },
  {
    slug: "scroll-scrubbed-word-reveal",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/scroll-scrubbed-word-reveal/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/scroll-scrubbed-word-reveal/SKILL.md",
    name: "scroll-scrubbed-word-reveal",
    topics: ["visual", "frontend", "craft"],
    description:
      'Reveal marked-up text word by word as scroll progress advances, while preserving semantic inline links, emphasis, responsive line wrapping, and reduced-motion readability. Use for headlines, quotes, manifestos, product statements, onboarding messages, or editorial passages where scrolling should pace comprehension rather than simulate typing.',
  },
  {
    slug: "scroll-world-storytelling",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/scroll-world-storytelling/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/scroll-world-storytelling/SKILL.md",
    name: "scroll-world-storytelling",
    topics: ["visual", "frontend", "craft"],
    description:
      'Turn an article, case study, brand narrative, product journey, or long-form story into a cinematic scroll-driven landing page using one of three renderers: scrubbed video, a real-time Three.js world, or semantic HTML/SVG data and typography. Use when the user asks for a scroll world, fly-through landing page, article-to-website transformation, animated planet, data scrollytelling, video-scrubbed page, connected visual journey, or story-led alternative to ordinary stacked sections.',
  },
  {
    slug: "shaders-cursor-ripples",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/shaders-cursor-ripples/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/shaders-cursor-ripples/SKILL.md",
    name: "shaders-cursor-ripples",
    topics: ["visual", "frontend", "craft"],
    description:
      'Add cursor-following fluid WebGPU distortion over an existing image with the Shaders library\'s ImageTexture and CursorRipples components. Use when a hero, gallery, or media panel needs a water-ripple mouse effect; when replacing a drifting CSS spotlight or flashlight reveal; or when a prompt says to borrow only the shader interaction from a Shaders.com reference while preserving the current brand, image, copy, and layout.',
  },
  {
    slug: "ship-web-games",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/game-development/ship-web-games/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/game-development/ship-web-games/SKILL.md",
    name: "ship-web-games",
    topics: ["visual", "craft", "interaction"],
    description:
      'Package, deploy, and verify a playable Three.js or web game. Use for release builds, asset delivery, private/public deployment, production smoke tests, browser proof, release notes, rollback readiness, and cleanup of temporary QA resources.',
  },
  {
    slug: "skeuomorphic-ui",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/skeuomorphic-ui/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/skeuomorphic-ui/SKILL.md",
    name: "skeuomorphic-ui",
    topics: ["visual", "frontend", "craft"],
    description:
      'Create skeuomorphic web UI surfaces with layered gradients, stacked inner and outer shadows, reflective gradient borders, micro texture, and embossed text or icon details. Use when asked for pressed, carved, tactile, realistic, soft-plastic, soft-metal, or premium physical interface styling.',
  },
  {
    slug: "solar-duotone-bold",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/solar-duotone-bold/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/solar-duotone-bold/SKILL.md",
    name: "solar-duotone-bold",
    topics: ["visual", "frontend", "craft"],
    description:
      'Use Iconify Solar Duotone Bold icon style.',
  },
  {
    slug: "split-layout-technical",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/split-layout-technical/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/split-layout-technical/SKILL.md",
    name: "split-layout-technical",
    topics: ["visual", "frontend", "craft"],
    description:
      'Create a technical split-screen design system with dual panels, fine frame lines, mono metadata, quiet editorial typography, and premium inset surfaces.',
  },
  {
    slug: "staggered-word-reveal",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/staggered-word-reveal/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/staggered-word-reveal/SKILL.md",
    name: "staggered-word-reveal",
    topics: ["visual", "frontend", "craft"],
    description:
      'Create subtle editorial word-by-word text reveal animations where each word fades and rises into place once it enters the viewport. Use for premium portfolio headlines, hero copy, section intros, and short marketing text that needs a cinematic staggered reveal with IntersectionObserver or in-view detection.',
  },
  {
    slug: "stitched-full-page-capture",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/codex/stitched-full-page-capture/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/codex/stitched-full-page-capture/SKILL.md",
    name: "stitched-full-page-capture",
    topics: ["visual", "craft", "frontend"],
    description:
      'Capture or repair reliable full-page screenshots for lazy-loaded, scroll-animated, Framer, WebGL/canvas, or reveal-heavy web pages. Use when full-page screenshots are blank, gray, white, sparse, show a tiny content strip, disagree with a working scroll video, or when article evidence/section crops must be derived from a trustworthy full-page image.',
  },
  {
    slug: "tech-green-dark-mode-modern",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/tech-green-dark-mode-modern/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/tech-green-dark-mode-modern/SKILL.md",
    name: "tech-green-dark-mode-modern",
    topics: ["visual", "frontend", "craft"],
    description:
      'Create a modern dark-mode technical design system with matte-black surfaces, emerald signal accents, mono system labeling, framed dashboard cards, and restrained glow.',
  },
  {
    slug: "technical-wireframe-info-layout",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/technical-wireframe-info-layout/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/technical-wireframe-info-layout/SKILL.md",
    name: "technical-wireframe-info-layout",
    topics: ["visual", "frontend", "craft"],
    description:
      'Create a monochrome technical wireframe design system with exploded 3D structure, connector annotations, sparse information labels, and precise dark diagnostic framing.',
  },
  {
    slug: "test-playable-web-games",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/game-development/test-playable-web-games/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/game-development/test-playable-web-games/SKILL.md",
    name: "test-playable-web-games",
    topics: ["visual", "craft", "interaction"],
    description:
      'Test a playable browser game end to end with deterministic fixtures and real browser evidence. Use for gameplay QA, regression testing, controls, accessibility, responsive/mobile testing, save flows, console checks, performance smoke tests, and release verification.',
  },
  {
    slug: "thinking-orbs",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/thinking-orbs/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/thinking-orbs/SKILL.md",
    name: "thinking-orbs",
    topics: ["visual", "frontend", "craft"],
    description:
      'Add accessible animated AI loading and agent-status indicators with the React thinking-orbs library. Use when a chat, copilot, voice, search, generation, or tool-running interface needs a semantic working, searching, solving, listening, composing, or shaping state; when replacing a generic spinner with an AI activity orb; or when implementing the library\'s size, theme, speed, pause, reduced-motion, and canvas behavior.',
  },
  {
    slug: "threejs-landscape",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/threejs-landscape/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/threejs-landscape/SKILL.md",
    name: "threejs-landscape",
    topics: ["visual", "frontend", "craft"],
    description:
      'Build a live Three.js landscape that stays quiet behind a subject — a noise heightfield on a polar grid so resolution follows the lens, ground coloured by slope and moisture rather than by texture, instanced GPU grass whose wind costs nothing on the CPU, scattered stones, a gradient sky dome, a star field you can actually see, and a time-of-day system that cross-fades instead of cutting. Use for hero backdrops, product stages, scroll worlds, or any scene where a building, object, or figure has to sit in a place rather than float on a gradient.',
  },
  {
    slug: "threejs-towers",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/threejs-towers/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/threejs-towers/SKILL.md",
    name: "threejs-towers",
    topics: ["visual", "frontend", "craft"],
    description:
      'Generate architecture procedurally in Three.js and film it assembling — a small geometry vocabulary that builds pagodas, castles, domes and spires from parameters instead of mesh files, hip roofs with flying eaves driven by a single profile function, and a clipping-plane build animation where everything below a rising line is finished work and scaffolding stands above it. Use for construction studies, architectural title sequences, procedural landmarks, or any hero object that should build itself rather than fade in.',
  },
  {
    slug: "threejs-weather",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/threejs-weather/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/threejs-weather/SKILL.md",
    name: "threejs-weather",
    topics: ["visual", "frontend", "craft"],
    description:
      'Put weather into a Three.js scene that reads as weather — rain anchored inside the frustum, a storm that is the rain leaned on rather than a second system, lightning on its own light with thunder scheduled by distance, snow that blows up into blizzards and keeps settling until the ground goes white, wet ground with puddles and splashes, and looping ambience that has no seam. Use for scene atmosphere, seasonal states, hero backdrops, or any world where clear/rain/storm/snow needs to be a control the viewer can turn.',
  },
  {
    slug: "tune-enemy-ai",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/game-development/tune-enemy-ai/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/game-development/tune-enemy-ai/SKILL.md",
    name: "tune-enemy-ai",
    topics: ["visual", "craft", "interaction"],
    description:
      'Build, debug, balance, or test combat enemy AI for playable action games. Use for aggro, target selection, navigation, spacing, attack choices, telegraphs, retreats, boss behavior, behavior-state machines, and deterministic AI regression tests.',
  },
  {
    slug: "unicorn-studio",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/unicorn-studio/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/unicorn-studio/SKILL.md",
    name: "unicorn-studio",
    topics: ["visual", "frontend", "craft"],
    description:
      'Use when embedding and customizing Unicorn Studio interactive animations on the web (embed, responsive sizing, performance, layering with UI, fallbacks).',
  },
  {
    slug: "unsplash-asset-images",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/media/unsplash-asset-images/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/media/unsplash-asset-images/SKILL.md",
    name: "unsplash-asset-images",
    topics: ["video", "visual", "craft"],
    description:
      'Use when you need to pick high-quality Unsplash images for product/design assets (avatars, headshots, portraits, large website backgrounds, and abstract wallpapers) and output real Unsplash URLs plus practical instructions for producing the right resolutions and aspect ratios (1:1, 4:5, 3:4, 16:9, 9:16).',
  },
  {
    slug: "vantajs",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/vantajs/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/vantajs/SKILL.md",
    name: "vantajs",
    topics: ["visual", "frontend", "craft"],
    description:
      'Use when adding animated WebGL background effects with Vanta.js (setup, parameters, resizing, performance, integration in React/Next.js).',
  },
  {
    slug: "video-to-superprompt",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/codex/video-to-superprompt/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/codex/video-to-superprompt/SKILL.md",
    name: "video-to-superprompt",
    topics: ["visual", "craft", "frontend"],
    description:
      'Turn a reference video into a super detailed recreation or inspiration prompt. Use when the user provides, mentions, uploads, links, or points to a video and asks to analyze the design, UI, animations, transitions, scroll interactions, typography, colors, assets, WebGL/Three.js, storytelling, section-by-section behavior, or to create a prompt/article that recreates the page, app, interaction, or motion system.',
  },
  {
    slug: "water-crystal-skill-vfx",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/game-combat/water-crystal-skill-vfx/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/game-combat/water-crystal-skill-vfx/SKILL.md",
    name: "water-crystal-skill-vfx",
    topics: ["visual", "craft", "interaction"],
    description:
      'Build the effects of a water and crystal skill as one visual language in Three.js. Water that reads as clear water, never a teal fill or a textured ball. A ray-marched water orb whose surface swells, rings and deforms in place: it refracts the frame behind it with an inverted horizon, has a silver rim and sharp highlights, and shows a faint caustic web on its far wall. Streams wound up from tide pools as uneven beaded ropes with silver edges, drips and shed drops. A lash that unspools from the orb, whips and pours into a pool under a torn, lopsided splash crown of aerated white water with spikes breaking into drops. Analytic ripple rings and rain on the pools. Crystals traced against their own half-space planes (Snell, Fresnel, total internal reflection, exit dispersion, Beer–Lambert, fracture discs, a white-hot root glow and a resonance band that climbs the stone), growing out of the water in a draining veil, then shattering into Voronoi shards that fall, tumble and rest with real contact on a heightfield. Caustics on the pool floor, and a moonlit tidal rock flat: rock banks traced from target images onto a world grid, flat mirror pools, a moon-glitter column of micro-facet glints, and a moon disc with maria. Use for water or ice-crystal skills, water orbs or bubbles, water whips, jets or tentacles, splash impacts, tide pools, rain, crystal growth or eruption, crystal resonance, shattering glass or quartz, caustics, wet-stone night scenes, moon reflections on water, "water and crystal", "hydro", "clear water VFX", "crystal shatter" or "skill effects only". Includes a reusable module and a five-beat demo on a scanned CC0 low-tide floor with failure-mode switches.',
  },
  {
    slug: "web-technique-to-skill",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/codex/web-technique-to-skill/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/codex/web-technique-to-skill/SKILL.md",
    name: "web-technique-to-skill",
    topics: ["visual", "craft", "frontend"],
    description:
      'Turn a visual or interaction technique you already built into a reusable web-design skill, by isolating the one mechanism that makes it work while reproducing its approved reference exactly around that focus, and packaging it with a demo that proves both the mechanism and the visual fidelity. Covers finding the mechanism, naming the technique plainly, disclosing the verified runtime and renderer, auditing reference layers, carrying real numbers instead of adjectives, preserving owned staging, keeping expensive gotchas, declaring the boundary against neighbouring skills, and browser-verifying before claiming it works. Use when a page, canvas scene, shader, scroll effect, layout system, or hover interaction turned out well and should become a skill rather than staying in one project.',
  },
  {
    slug: "webgl-3d-object",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/webgl-3d-object/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/webgl-3d-object/SKILL.md",
    name: "webgl-3d-object",
    topics: ["visual", "frontend", "craft"],
    description:
      'Create a real 3D WebGL object with geometric mesh depth, physically based material, directional and ambient lighting, perspective camera, subtle rotation, and floating motion. Use when a page needs a faceted 3D hero object or product-like visual with real lighting instead of CSS transform tricks.',
  },
  {
    slug: "webgl-laser",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/webgl-laser/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/webgl-laser/SKILL.md",
    name: "webgl-laser",
    topics: ["visual", "frontend", "craft"],
    description:
      'Create a fixed full-screen WebGL laser background effect with a thin white-hot vertical core, restrained brand-colored halo, and soft smoky fog around the beam. Use only for laser background effects, not full page layout, copy, generic hero scenes, particles, or unrelated motion systems.',
  },
  {
    slug: "workflow-progress-screenshots",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/workflow/workflow-progress-screenshots/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/workflow/workflow-progress-screenshots/SKILL.md",
    name: "workflow-progress-screenshots",
    topics: ["visual", "craft", "frontend"],
    description:
      'Show the user real screenshots of the work as it progresses, without being asked. Capture the start, the key moment and the result of every visual change, send them as files with captions as soon as each is ready, and look at every image before sending it. Use on any task with a visible result (UI, pages, games, 3D, charts, motion), when the user says "show me", "screenshots", "keep giving me screenshots" or "where are the screenshots?", and before any report that claims a visual change works.',
  },
  {
    slug: "workflow-score-to-target",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/workflow/workflow-score-to-target/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/workflow/workflow-score-to-target/SKILL.md",
    name: "workflow-score-to-target",
    topics: ["visual", "craft", "frontend"],
    description:
      'Score work out of 10 against a clear rubric, then improve it round by round until every item reaches the target score the user named (for example "get it to 8 out of 10", "bring everything under 6 up to 6+"). Covers anchored rubrics, measurable criteria, independent or blind judging, before/after scorecards, and honest reporting of anything still short. Use whenever the user asks to score, rate, grade or judge something out of 10, names a target score, or asks "what would make this a 9?".',
  },
  {
    slug: "workflow-ship-change",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/workflow/workflow-ship-change/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/workflow/workflow-ship-change/SKILL.md",
    name: "workflow-ship-change",
    topics: ["visual", "craft", "frontend"],
    description:
      'Ship every change the way the user requires, with the guardrails. Take screenshots of the start, the key moment and the result; give the change its own changelog version with pictures; verify with tests; commit only your own files; merge with the latest main and push as a fast-forward; publish that exact main live; confirm each step; and report measured sizes, asking before any upload over 50 MB. Use at the end of every change (feature, fix, tweak, art, balance, polish) and whenever the user says "ship it", "commit", "push", "merge", "publish", "deploy", "go live" or "update the changelog". Project specifics (hosting, the changelog pipeline, merge conflicts) go in an optional local references/<project>.md next to this skill.',
  },
  {
    slug: "workflow-threads-manager",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/workflow/workflow-threads-manager/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/workflow/workflow-threads-manager/SKILL.md",
    name: "workflow-threads-manager",
    topics: ["visual", "craft", "frontend"],
    description:
      'Oversee the other Claude threads (sessions) working on the same project. Check what each is doing, confirm finished work is merged to main, has its changelog entry with screenshots, and is live, archive threads that are truly done, and restart or flag threads that were cut off. Use when the user says "check threads", "check new changes", "are the threads merged and pushed", "archive the done threads", or asks what the other sessions are up to. Project specifics (changelog format, live site, capture folders) go in an optional local references/<project>.md next to this skill.',
  },
  {
    slug: "write-like-meng-on-x",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/codex/write-like-meng-on-x/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/codex/write-like-meng-on-x/SKILL.md",
    name: "write-like-meng-on-x",
    topics: ["visual", "craft", "frontend"],
    description:
      'Write, rewrite, review, or continuously refine X/Twitter posts in Meng To\'s current voice using his deduplicated authored-post corpus, personal and product context, shared resources, and Content repo evidence. Use when asked to improve a tweet in Meng\'s tone, draft an original post, reply, thread, resource share, or quote post as Meng, check whether an angle repeats an earlier post, study Meng\'s writing style, ingest another 20-50 authored posts, or hone the reusable Meng X voice profile.',
  },
  {
    slug: "x-bookmark-quote-posts",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/codex/x-bookmark-quote-posts/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/codex/x-bookmark-quote-posts/SKILL.md",
    name: "x-bookmark-quote-posts",
    topics: ["visual", "craft", "frontend"],
    description:
      'Check a user\'s latest X/Twitter bookmarks and turn recent saved posts into source-backed quote-post drafts calibrated against the user\'s latest 100 authored posts. Use when asked to review X bookmarks, create quote posts from bookmarks, refresh a bookmark quote queue, run a bookmark quote automation, study a user\'s X voice, or write first-person quote posts from X sources.',
  },
  {
    slug: "stageshow",
    user: "benjitaylor",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/benjitaylor/skills/main/stageshow/SKILL.md",
    githubUrl:
      "https://github.com/benjitaylor/skills/blob/main/stageshow/SKILL.md",
    files: [
      "references/annotations.md",
      "references/backgrounds.md",
      "references/bento.md",
      "references/brands.md",
      "references/choreography.md",
      "references/craft.md",
      "references/framing.md",
      "references/kit.md",
      "references/looks.md",
      "references/motion.md",
      "references/products.md",
      "references/rehearse.md",
      "references/review.md",
      "references/teaching.md",
      "references/verify.md",
    ],
    name: "stageshow",
    topics: ["visual", "motion", "craft", "frontend"],
    description:
      'Build faux product UI that looks like a real product, as a still illustration or an animated demo with a cursor. Browser and app windows, dashboards, phones, notifications, terminals, bento grids and cursor walkthroughs, framed, masked and cropped the way a marketing page, feature card or docs hero needs them. Use whenever someone wants a fake or mocked UI, a product demo or walkthrough animation, a hero or feature-card illustration of an app, a product shot in the style of a polished marketing site, or an animated cursor doing things in an interface, even if they never say "faux UI". React and plain CSS.',
  },
  {
    slug: "stageshow-svelte",
    user: "maven-ammar",
    repo: "svelte-stageshow",
    rawUrl:
      "https://raw.githubusercontent.com/maven-ammar/svelte-stageshow/main/stageshow/SKILL.md",
    githubUrl:
      "https://github.com/maven-ammar/svelte-stageshow/blob/main/stageshow/SKILL.md",
    files: [
      "references/annotations.md",
      "references/backgrounds.md",
      "references/bento.md",
      "references/brands.md",
      "references/choreography.md",
      "references/craft.md",
      "references/framing.md",
      "references/kit.md",
      "references/looks.md",
      "references/motion.md",
      "references/products.md",
      "references/rehearse.md",
      "references/review.md",
      "references/teaching.md",
      "references/verify.md",
    ],
    name: "stageshow (Svelte)",
    topics: ["visual", "motion", "craft", "frontend"],
    description:
      'Build faux product UI that looks like a real product, as a still illustration or an animated demo with a cursor. Browser and app windows, dashboards, phones, notifications, terminals, bento grids and cursor walkthroughs, framed, masked and cropped the way a marketing page, feature card or docs hero needs them. The Svelte 5 port of Benji Taylor\'s kit: same scenes, same stylesheets, no React at runtime. Use whenever someone is building a Svelte app and wants a fake or mocked UI, a product demo, or a hero illustration, even if they never say "faux UI". Svelte 5 and plain CSS.',
  },
  {
    slug: "rea-growth",
    user: "superdesigndev",
    repo: "treg",
    rawUrl:
      "https://raw.githubusercontent.com/superdesigndev/treg/main/skills/rea-growth/SKILL.md",
    githubUrl:
      "https://github.com/superdesigndev/treg/blob/main/skills/rea-growth/SKILL.md",
    name: "rea-growth",
    topics: ["craft", "tooling", "frontend"],
    description:
      'Use when the user wants to know how a company gets its users, reverse engineer a competitor\'s growth or distribution, copy what a winning company does on each channel, or study a brand\'s content strategy (titles, thumbnails, covers, captions, graphics) on YouTube, TikTok, Instagram, X, LinkedIn or Reddit. Also for "how did X grow", "teardown of X\'s marketing", "what content works for X".',
  },
  {
    slug: "fun-isometric",
    user: "kelvinkn17",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/kelvinkn17/skills/main/skills/fun-isometric/SKILL.md",
    githubUrl:
      "https://github.com/kelvinkn17/skills/blob/main/skills/fun-isometric/SKILL.md",
    name: "fun-isometric",
    topics: ["visual", "motion", "3d", "craft"],
    description:
      'Draws fun, sharp isometric stickers (flat fill, thick black outline, extruded slab side) and animates them on a library of After Effects grade keyframe presets, replayed exactly the way lottie-web plays them, so the motion is fluid character animation and never a made up wobble. Any palette (six named sets with Riso by default, two brand colours, one colour, hue shift, custom slots) and four facing directions. Produces icon modules that play live on canvas in any web app (a React component ships with the kit) and export to looping alpha video (webm, HEVC mp4) with a poster. Use for "/fun-isometric", "animated sticker icons", "fun isometric icons", "Lottie style icons", "onboarding illustrations that move", or any request for playful animated icons, empty state art or feature stickers.',
  },
  {
    slug: "reanimate",
    user: "NiazMorshed2007",
    repo: "reanimate",
    rawUrl:
      "https://raw.githubusercontent.com/NiazMorshed2007/reanimate/main/skills/reanimate/SKILL.md",
    githubUrl:
      "https://github.com/NiazMorshed2007/reanimate/blob/main/skills/reanimate/SKILL.md",
    files: [
      "references/analysis.md",
      "references/capture.md",
      "references/implementation.md",
      "references/verify.md",
      "references/webgl.md",
    ],
    name: "reanimate",
    topics: ["motion", "visual", "craft", "frontend"],
    description:
      'Clone a section, widget, page or animation from any reference (a live website URL, a screen recording, an mp4/mov/webm, a gif, a Lottie file, a prototype export) frame by frame into the user\'s own codebase, then record the clone and verify it against the reference frame by frame, iterating until timing, easing, sequence and layout match. Use whenever the user wants to clone, copy, replicate, recreate, reverse-engineer, port or "steal" a hero, section, widget, marquee, carousel, hover effect, page transition, loader, scroll animation or interaction from a site or video, says "make it look/feel/move like this", "same animation as", "match this exactly", or hands over a gif/video and asks to build it, including when they also want to add their own content, colours or extra features on top, or only want part of the reference (one section, one widget, a few seconds). Covers canvas, WebGL, WebGPU and three.js / 3D scenes (shaders, particles, globes, glTF models) as well as CSS and JS motion. Pixel-level matching of fonts, colours and spacing is done only when they ask for it.',
  },
  {
    slug: "stopmotion-video",
    user: "kosta4a",
    repo: "stopmotion-video",
    rawUrl:
      "https://raw.githubusercontent.com/kosta4a/stopmotion-video/main/skills/stopmotion-video/SKILL.md",
    githubUrl:
      "https://github.com/kosta4a/stopmotion-video/blob/main/skills/stopmotion-video/SKILL.md",
    files: [
      "references/checking.md",
      "references/clock.md",
      "references/hits.md",
      "references/live.md",
      "references/poses.md",
      "references/skipping.md",
      "references/song.md",
      "references/sound.md",
      "references/type.md",
    ],
    name: "stopmotion-video",
    topics: ["video", "motion", "remotion"],
    description:
      "Rules, Remotion helpers and audio scripts for stop-motion style video cut to music, proposing Remotion by default to make it. A low frame rate is kept on purpose, with one pose per eighth note of the song. Pages start on bar lines, clicks land on kicks and snares, and the skill teaches when to skip a beat. Use when making or reviewing stop-motion, low frame rate, beat-synced or music-synced video. Also use for cutting a video to a song, Remotion launch films cut to a track, compositions timed to a BPM, metronome or click tracks, kinetic type timed to a beat, or scenes played live on a web page in time with a metronome. It covers measuring a song's tempo, bars and drops, and deciding where a cut, a click, a hold or a transition should land.",
  },
  {
    slug: "figma-designer",
    user: "elayadesign",
    repo: "ai-design-skills",
    rawUrl:
      "https://raw.githubusercontent.com/elayadesign/ai-design-skills/main/skills/figma-designer/SKILL.md",
    githubUrl:
      "https://github.com/elayadesign/ai-design-skills/blob/main/skills/figma-designer/SKILL.md",
    name: "figma-designer",
    topics: ["visual", "systems", "tooling"],
    description:
      "Design inside Figma the way this designer does: real variables, text styles, auto layout and components, on a fixed visual system (Tailwind type and radius scale, spacing tokens, two-layer color tokens, button and state rules). Use this skill whenever you create, edit or review anything in a Figma file through the Figma MCP: screens, landing pages, components, mockups, design systems, tokens, or any UI. Use it even when the user doesn't name the skill and only says things like 'design a page in Figma', 'make a button component', 'mock this up' or shares a figma.com link. Load it before writing any use_figma code.",
  },
  {
    slug: "oil-ui",
    user: "oil-oil",
    repo: "oil-ui",
    rawUrl: "https://raw.githubusercontent.com/oil-oil/oil-ui/main/SKILL.md",
    githubUrl: "https://github.com/oil-oil/oil-ui/blob/main/SKILL.md",
    files: [
      "references/design-direction.md",
      "references/direction-persuasion.md",
      "references/image-ideation.md",
      "references/layout-and-viewport.md",
      "references/media.md",
      "references/motion.md",
      "references/play.md",
      "references/reviewer-manual.md",
      "references/scroll-narrative.md",
      "references/style-explorer.md",
      "references/task-explore.md",
      "references/task-review.md",
      "references/tools.md",
      "references/ux-review.md",
      "references/ux-reviewer.md",
      "references/visual-language.md",
      "references/visual-review.md",
      "references/workdir.md",
    ],
    name: "oil-ui",
    topics: ["visual", "craft", "frontend"],
    description:
      "Design, improve, and review interfaces for websites, apps, dashboards, and components: explore directions, generate side-by-side comparisons, and refine visual hierarchy against real screenshots. Delivers a comparison page, design notes, a comp, or a working interface when asked. Design judgment only. Hand off to oil-ui-pro when that skill is installed.",
  },
  {
    slug: "brand-identity",
    user: "fatihaydost",
    repo: "brand-identity-skill",
    rawUrl:
      "https://raw.githubusercontent.com/fatihaydost/brand-identity-skill/main/skills/brand-identity/SKILL.md",
    githubUrl:
      "https://github.com/fatihaydost/brand-identity-skill/blob/main/skills/brand-identity/SKILL.md",
    files: [
      "references/accessibility.md",
      "references/ai-defaults.md",
      "references/cohesion.md",
      "references/color.md",
      "references/critique.md",
      "references/discovery-brief.md",
      "references/kit.md",
      "references/logo.md",
      "references/reproduction.md",
      "references/site-preview.md",
      "references/tokens-export.md",
      "references/type.md",
    ],
    name: "brand-identity",
    topics: ["visual", "typography", "color", "systems"],
    description:
      "Brand identity sets from one brief - logo, typography and colour palette built together, measured (contrast, colour blindness, glyph coverage, font licences, small-size logo renders) and compared side by side as identity cards, shown on the user's own site, then a brand guidelines kit (PDF, logo files, tokens) for the chosen set. Use for a new brand or any part of one (logo, fonts, colours, or a mix), for refreshing an identity, or for critiquing one, even if the user only says \"branding\".",
  },
  {
    slug: "design-playful-app-icons",
    user: "chunkithwang",
    repo: "design-playful-app-icons",
    rawUrl:
      "https://raw.githubusercontent.com/chunkithwang/design-playful-app-icons/main/skills/design-playful-app-icons/SKILL.md",
    githubUrl:
      "https://github.com/chunkithwang/design-playful-app-icons/blob/main/skills/design-playful-app-icons/SKILL.md",
    files: ["references/design-recipes.md", "references/evaluation.md"],
    name: "design-playful-app-icons",
    topics: ["visual", "craft"],
    description:
      "Create, generate, refine, or critique bold playful app icons using a text-only visual system with measurable composition rules, compact palettes, mascot and dimensional style recipes, originality safeguards, and small-size quality checks. Use for app-icon concept development, production-ready image prompts, icon reviews, visual iteration, and iOS or Android handoff when no reference images should be bundled or required.",
  },
  {
    slug: "blank-page",
    user: "StewdioAI",
    repo: "blank-page",
    rawUrl:
      "https://raw.githubusercontent.com/StewdioAI/blank-page/main/skills/blank-page/SKILL.md",
    githubUrl:
      "https://github.com/StewdioAI/blank-page/blob/main/skills/blank-page/SKILL.md",
    files: [
      "references/examples.md",
      "references/finding-references.md",
      "references/patterns.md",
      "references/vocabulary.md",
    ],
    name: "blank-page",
    topics: ["motion", "visual", "craft"],
    description:
      "Turn a one-line motion, animation, or design brief into the full prompt: a committed look grounded in five reference images, three motion references, numbered beats with a turn, and the refs and assets attached. Also tightens edit notes. Use for \"/blank-page\", \"expand this prompt\", \"make this prompt more specific\", \"what is missing from this prompt\", \"help me write the prompt for X\", or whenever a one-line animation, composition, or design brief is about to be handed to an agent.",
  },
  {
    slug: "appllama-app-design-skill",
    user: "Appllama",
    repo: "appllama-skills",
    rawUrl:
      "https://raw.githubusercontent.com/Appllama/appllama-skills/main/skills/appllama-app-design-skill/SKILL.md",
    githubUrl:
      "https://github.com/Appllama/appllama-skills/blob/main/skills/appllama-app-design-skill/SKILL.md",
    files: [
      "references/image-assets.md",
      "references/motion.md",
      "references/native-controls.md",
      "references/performance.md",
      "references/simulator-loop.md",
    ],
    name: "appllama-app-design-skill",
    topics: ["visual", "interaction", "react-native"],
    description:
      "Build native-feeling, benchmark-quality mobile app screens (Expo / React Native). Use when designing or implementing any mobile UI — screens, flows, onboarding, paywalls, tab bars, sheets, settings, empty states — or when polishing motion, navigation, typography, dark mode, or perceived performance. Enforces Apple HIG fidelity, semantic colors, native controls, anti-slop discipline, navigation semantics, purposeful Reanimated motion, a full-motion simulator-verified iteration loop, and a study-real-apps-first workflow.",
  },
  {
    slug: "appllama-usage",
    user: "Appllama",
    repo: "appllama-skills",
    rawUrl:
      "https://raw.githubusercontent.com/Appllama/appllama-skills/main/skills/appllama-usage/SKILL.md",
    githubUrl:
      "https://github.com/Appllama/appllama-skills/blob/main/skills/appllama-usage/SKILL.md",
    files: [
      "references/build-from-scratch.md",
      "references/improve-a-screen.md",
      "references/research-methods.md",
    ],
    name: "appllama-usage",
    topics: ["tooling", "visual", "react-native"],
    description:
      "Use the Appllama MCP well: research real top-grossing mobile apps, their screens, flows, and UI elements, then build from what you learn. Load when the Appllama MCP is connected and the task involves building a mobile app or screen, researching app design patterns, studying onboarding, paywall, or feature flows, or improving an existing screen.",
  },
  {
    slug: "design-to-code",
    user: "Atharvsinh-codez",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/Atharvsinh-codez/skills/main/design-to-code/SKILL.md",
    githubUrl:
      "https://github.com/Atharvsinh-codez/skills/blob/main/design-to-code/SKILL.md",
    files: [
      "references/art-direction.md",
      "references/evaluations.md",
      "references/interface-craft.md",
      "references/motion.md",
      "references/reference-forensics.md",
      "references/typography-and-fonts.md",
      "references/verification.md",
    ],
    name: "design-to-code",
    topics: ["visual", "frontend", "craft"],
    description:
      "Transforms screenshots, Figma frames, mockups, design images, and live public websites into high-fidelity, responsive, accessible, production-ready frontend code. Use when asked to recreate a website, turn an image into code, match a page, clone a design, build a Figma design, make it responsive, repair visual differences, or translate a visual reference into React, Next.js, Vue, Svelte, HTML/CSS, or an existing project's stack.",
  },
  {
    slug: "ascii-diorama",
    user: "JDhruv14",
    repo: "ascii-diorama",
    rawUrl: "https://raw.githubusercontent.com/JDhruv14/ascii-diorama/main/SKILL.md",
    githubUrl: "https://github.com/JDhruv14/ascii-diorama/blob/main/SKILL.md",
    name: "ascii-diorama",
    topics: ["3d", "visual", "craft"],
    description:
      "Build tilt-shift ASCII miniatures, which are small, dense, living 3D worlds in Three.js drawn entirely as coloured monospace characters and seen from high above with the top and bottom of the view blurred like a scale model. Use when someone asks for an ASCII scene, ASCII shader or renderer, glyph-rendered or text-mode 3D, an ASCII diorama or miniature, a tilt-shift ASCII effect, or a dense little world in this style. The result is a live web page that animates and loops.",
  },
  {
    slug: "awwwards-inspiration",
    user: "INSANE0777",
    repo: "awwwards-skills",
    rawUrl:
      "https://raw.githubusercontent.com/INSANE0777/awwwards-skills/main/skills/awwwards-inspiration/SKILL.md",
    githubUrl:
      "https://github.com/INSANE0777/awwwards-skills/blob/main/skills/awwwards-inspiration/SKILL.md",
    name: "awwwards-inspiration",
    topics: ["taste", "visual", "craft"],
    description:
      "Use when building a site that needs design references (for example \"make it feel premium\" or \"dark 3D portfolio vibes\"), when the user asks for standalone inspiration research from award-winning sites, or when setting up the awwwards-mcp local index or live-capture tooling.",
  },
  {
    slug: "awwwards-design-md",
    user: "INSANE0777",
    repo: "awwwards-skills",
    rawUrl:
      "https://raw.githubusercontent.com/INSANE0777/awwwards-skills/main/skills/awwwards-design-md/SKILL.md",
    githubUrl:
      "https://github.com/INSANE0777/awwwards-skills/blob/main/skills/awwwards-design-md/SKILL.md",
    name: "awwwards-design-md",
    topics: ["systems", "visual", "frontend"],
    description:
      "Create an evidence-backed DESIGN.md for any public website URL. Use when asked to extract a site's design system, colors, typography, spacing, radii, shadows, components, or to generate a design.md compatible with Google's design.md format. Composes the awwwards MCP inspection and capture tools.",
  },
  {
    slug: "awwwards-motion-study",
    user: "INSANE0777",
    repo: "awwwards-skills",
    rawUrl:
      "https://raw.githubusercontent.com/INSANE0777/awwwards-skills/main/skills/awwwards-motion-study/SKILL.md",
    githubUrl:
      "https://github.com/INSANE0777/awwwards-skills/blob/main/skills/awwwards-motion-study/SKILL.md",
    name: "awwwards-motion-study",
    topics: ["motion", "visual", "craft"],
    description:
      "Use when building a site whose reference has animation, before writing motion code and again when verifying a build. Teaches what to record from a live site, how to study the recordings frame by frame, how to turn the study into a motion inventory, and how to verify the build's motion against the reference.",
  },
  {
    slug: "awwwards-section-loop",
    user: "INSANE0777",
    repo: "awwwards-skills",
    rawUrl:
      "https://raw.githubusercontent.com/INSANE0777/awwwards-skills/main/skills/awwwards-section-loop/SKILL.md",
    githubUrl:
      "https://github.com/INSANE0777/awwwards-skills/blob/main/skills/awwwards-section-loop/SKILL.md",
    name: "awwwards-section-loop",
    topics: ["frontend", "craft", "visual"],
    description:
      "Use when recreating or rebuilding a multi-section page from a reference site, section by section. Teaches the loop from page structure to per-section capture, build, geometry gate, and lock, including when a page must be treated as one unit because it shares a WebGL canvas.",
  },
  {
    slug: "recreate",
    user: "INSANE0777",
    repo: "awwwards-skills",
    rawUrl:
      "https://raw.githubusercontent.com/INSANE0777/awwwards-skills/main/skills/recreate/SKILL.md",
    githubUrl:
      "https://github.com/INSANE0777/awwwards-skills/blob/main/skills/recreate/SKILL.md",
    name: "recreate",
    topics: ["frontend", "visual", "craft"],
    description:
      "Recreate a website from a link with the awwwards MCP. Use when the user says to recreate a site, clone a page, rebuild a URL, or gives a URL and asks to build it. Produces a hand-built implementation, checks it against the live site, then can convert it into a Vite, Astro, or Next project.",
  },
  {
    slug: "motion-authoring",
    user: "INSANE0777",
    repo: "awwwards-skills",
    rawUrl:
      "https://raw.githubusercontent.com/INSANE0777/awwwards-skills/main/skills/motion-authoring/SKILL.md",
    githubUrl:
      "https://github.com/INSANE0777/awwwards-skills/blob/main/skills/motion-authoring/SKILL.md",
    name: "motion-authoring",
    topics: ["motion", "frontend", "craft"],
    description:
      "Use when a converted project needs its motion authored: turning a motion manifest and inert skeletons into real per-section motion with a parity check. Covers timeline topology, intent mapping, reduced motion, and the verification gate.",
  },
  {
    slug: "shiftnudge-design-crit",
    user: "shiftnudge",
    repo: "skill",
    rawUrl:
      "https://shiftnudge.com/.well-known/agent-skills/shiftnudge-design-crit/SKILL.md",
    githubUrl: "https://shiftnudge.com/skill",
    name: "shiftnudge-design-crit",
    topics: ["visual", "craft", "systems"],
    description:
      "Run a structured interface-design critique with the Shift Nudge method over the Shift Nudge MCP server. Use when a user asks for design feedback, a UI review, or a crit of a screen, and you have access to the Shift Nudge MCP connection.",
  },
  {
    slug: "choreograph",
    user: "emilkowalski",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/emilkowalski/skills/main/skills/choreograph/SKILL.md",
    githubUrl:
      "https://github.com/emilkowalski/skills/blob/main/skills/choreograph/SKILL.md",
    files: ["RECIPES.md"],
    name: "choreograph",
    topics: ["motion","interaction","frontend"],
    description:
      "Coordinate several elements that animate together — decide what moves, in what order, how much they overlap, and what stays still — so a group reads as one intentional motion instead of a pile of separate animations. Use when building or fixing a staggered list, a hero entrance, a view swap inside a container, a multi-step flow, an element leaving while its siblings close the gap, a morph between rich states, or any interaction with several moving parts (icon + background + lines, panel + content, items flying into a target). Triggers on — stagger, staggerChildren, delayChildren, animation-delay, sequence, sequencing, orchestration, choreography, cascade, wave, timeline, \"one after another\", \"at the same time\", crossfade, popLayout, mode=\"wait\", AnimatePresence mode, hero entrance, list entrance, multi-step, step transition, morph, useAnimate, Promise.all animations, \"feels mechanical\", \"feels robotic\", \"too much going on\", \"feels slow to open\".",
  },
  {
    slug: "style-sampling",
    user: "heygen-com",
    repo: "hyperframes",
    rawUrl:
      "https://raw.githubusercontent.com/heygen-com/hyperframes/main/skills/style-sampling/SKILL.md",
    githubUrl:
      "https://github.com/heygen-com/hyperframes/blob/main/skills/style-sampling/SKILL.md",
    files: ["references/remix.md"],
    name: "style-sampling",
    topics: ["video","remotion","motion"],
    description:
      "Make a new episode in a proven video style - Collage Explainer, Finance Explainer, Animated Science Explainer, 3D Brand Explainer, 3D True Crime - on the person's topic. Use for \"an episode of\", \"in the style of\", \"sample this style\", 「用这个风格做一集」. One video to copy is reverse-any-video.",
  },
  {
    slug: "ai-lights",
    user: "arla6ka",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/arla6ka/skills/main/vault/ai-lights/skill/SKILL.md",
    githubUrl:
      "https://github.com/arla6ka/skills/blob/main/vault/ai-lights/skill/SKILL.md",
    files: ["references/perf.md"],
    name: "ai-lights",
    topics: ["visual","motion","craft"],
    description:
      "Builds a glowing UI component in React and CSS in which one body morphs between four agent-tool surfaces (a workflow chain, a progress row, a terminal and a prompt bar) and each change is announced by a pulse of rainbow light running round its rim, made from a conic gradient on registered custom properties seen through canvas-drawn, blurred stroke masks. Use when someone asks for an AI glow, a glowing border, an animated rim light, a thinking or working state for an agent UI, or a component that morphs between shapes.",
  },
  {
    slug: "badge-trail",
    user: "arla6ka",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/arla6ka/skills/main/vault/badge-trail/skill/SKILL.md",
    githubUrl:
      "https://github.com/arla6ka/skills/blob/main/vault/badge-trail/skill/SKILL.md",
    files: ["references/perf.md"],
    name: "badge-trail",
    topics: ["visual","motion","craft"],
    description:
      "Builds a DOM pointer trail that drops tiny uppercase monospace badges of design terms behind the cursor, each on a slowly walking hue, slamming in from behind the direction of travel, holding with a faint wobble and flicking out rotated, never overlapping, with a ghost cursor that draws the trail when nobody is pointing. Use when someone asks for a cursor trail, a mouse trail of tags or labels, a playful hover effect on a hero, or stickers that follow the pointer.",
  },
  {
    slug: "blur-glow",
    user: "arla6ka",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/arla6ka/skills/main/vault/blur-glow/skill/SKILL.md",
    githubUrl:
      "https://github.com/arla6ka/skills/blob/main/vault/blur-glow/skill/SKILL.md",
    files: ["references/perf.md"],
    name: "blur-glow",
    topics: ["visual","motion","craft"],
    description:
      "Builds a WebGL bloom effect in which a crisp rounded word sits inside a soft glow on light paper, the glow built from a downsampled multi-pass gaussian blur with variable focus and mapped through a five-stop colour ramp, the word tinted per palette and grained, cross-dissolving letter by letter into the next word and colour world, with the pointer warping the letters. Use when someone asks for glowing text, a bloom or halo around type, a gradient-mapped glow, neon on light, soft dreamy titles, a colour-cycling word, or a gaussian blur chain in WebGL.",
  },
  {
    slug: "blur-reveal",
    user: "arla6ka",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/arla6ka/skills/main/vault/blur-reveal/skill/SKILL.md",
    githubUrl:
      "https://github.com/arla6ka/skills/blob/main/vault/blur-reveal/skill/SKILL.md",
    files: ["references/perf.md"],
    name: "blur-reveal",
    topics: ["visual","motion","craft"],
    description:
      "Builds a WebGL text reveal in which a short line of type dissolves in through a soft, cloudy noise front, sharp behind the front and blurred at it, with a faint glow riding the edge, then dissolves out as the next coloured panel takes over. Use when someone asks for a blur-in text animation, a dissolve or materialise effect on a headline, a noise mask reveal, cycling slogans on coloured cards, or a shader text transition.",
  },
  {
    slug: "bond-type",
    user: "arla6ka",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/arla6ka/skills/main/vault/bond-type/skill/SKILL.md",
    githubUrl:
      "https://github.com/arla6ka/skills/blob/main/vault/bond-type/skill/SKILL.md",
    files: ["references/perf.md"],
    name: "bond-type",
    topics: ["visual","motion","craft"],
    description:
      "Builds a molecule-diagram type effect on Canvas 2D, in which two words in a bitmap pixel face unfold into a chain of nodes, stair-stepped pixel bonds on the face's own grid joining each letter to the next within its word, re-scatter through a random run of contour poses on measured ease tables, and fold back into plain typeset words. Use when someone asks for a molecule or chemistry-style logo animation, letters connected by lines, a pixel-font kinetic name, or a typographic node graph.",
  },
  {
    slug: "brick-reveal",
    user: "arla6ka",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/arla6ka/skills/main/vault/brick-reveal/skill/SKILL.md",
    githubUrl:
      "https://github.com/arla6ka/skills/blob/main/vault/brick-reveal/skill/SKILL.md",
    files: ["references/perf.md"],
    name: "brick-reveal",
    topics: ["visual","motion","craft"],
    description:
      "Builds a WebGL reveal in which a square picture, restyled in turn as studded toy bricks, voxel blocks and a flat cartoon, melts back to the plain picture in rounded merging blocks along a soft, fading trail behind the pointer, with a virtual cursor that wanders when idle, a 3D tilt toward the cursor and a glow in each style's colour. Use when someone asks for a hover reveal, a before and after image wipe, a cursor trail mask, a pixel or brick reveal effect, a style-switch image card, or a ping-pong trail shader.",
  },
  {
    slug: "checker-conveyor",
    user: "arla6ka",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/arla6ka/skills/main/vault/checker-conveyor/skill/SKILL.md",
    githubUrl:
      "https://github.com/arla6ka/skills/blob/main/vault/checker-conveyor/skill/SKILL.md",
    files: ["references/perf.md"],
    name: "checker-conveyor",
    topics: ["visual","motion","craft"],
    description:
      "Builds a Canvas 2D checkerboard in which three flat scenes replace each other by conveyor, each of nine rows sliding one full screen width on a measured whip curve a beat after the row above, so the next scene rides in from the edge seam and all, with palettes that crossfade only while the board is at rest. Use when someone asks for a checkerboard animation, a tile or pixel transition, a staggered row wipe, a conveyor or flag-wave effect, or a looping geometric background.",
  },
  {
    slug: "chroma-glow",
    user: "arla6ka",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/arla6ka/skills/main/vault/chroma-glow/skill/SKILL.md",
    githubUrl:
      "https://github.com/arla6ka/skills/blob/main/vault/chroma-glow/skill/SKILL.md",
    files: ["references/perf.md"],
    name: "chroma-glow",
    topics: ["visual","motion","craft"],
    description:
      "Builds a WebGL glow effect in which one bold word blooms on a coloured wall and its halo splits into a warm, a cool and a fringe copy that drift apart like light through a lens that cannot quite focus, with grain, a vignette and a pool of extra glow under the pointer. Use when someone asks for a chromatic aberration glow, an RGB split or prism fringe on text, a bloom or neon word, a glowing headline shader, or a downsample bloom in WebGL.",
  },
  {
    slug: "cloud-type",
    user: "arla6ka",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/arla6ka/skills/main/vault/cloud-type/skill/SKILL.md",
    githubUrl:
      "https://github.com/arla6ka/skills/blob/main/vault/cloud-type/skill/SKILL.md",
    files: ["references/perf.md"],
    name: "cloud-type",
    topics: ["visual","motion","craft"],
    description:
      "Builds a WebGL2 kinetic-type effect in which a line of white letters on a pale sky arrives as soft puffs of cloud, lands and sharpens one letter at a time, holds with a grainy dithered edge, then lifts away and dissolves back into cloud, with the pointer acting as a light breeze. Use when someone asks for cloud text, smoke or vapour type, text that blurs into focus, a dithered threshold edge, a staggered letter entrance, or a soft dreamy title animation in WebGL.",
  },
  {
    slug: "code-trail",
    user: "arla6ka",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/arla6ka/skills/main/vault/code-trail/skill/SKILL.md",
    githubUrl:
      "https://github.com/arla6ka/skills/blob/main/vault/code-trail/skill/SKILL.md",
    files: ["references/perf.md"],
    name: "code-trail",
    topics: ["visual","motion","craft"],
    description:
      "Builds a DOM cursor trail in which short code fragments on brightly coloured bars stack into a leftward staircase that chases the pointer, each row easing toward the row above it, with an autonomous steering drift when nobody is pointing. Use when someone asks for a cursor trail, a code-themed hero, a pointer-following stack, a playful developer page header, or coloured tags that follow the mouse.",
  },
  {
    slug: "color-depth",
    user: "arla6ka",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/arla6ka/skills/main/vault/color-depth/skill/SKILL.md",
    githubUrl:
      "https://github.com/arla6ka/skills/blob/main/vault/color-depth/skill/SKILL.md",
    files: ["references/perf.md"],
    name: "color-depth",
    topics: ["visual","motion","craft"],
    description:
      "Builds skeuomorphic CSS buttons whose depth comes only from stacked layers on one pill, a gradient body, inset shadows for the bevel and the inner glow, a brighter layer that fades in on hover and a soft bar of light along the top, in ten recipes from glossy and glowing to brushed metal, foil, inset, glass and satin. Use when someone asks for a glossy button, a 3D or tactile button, skeuomorphic UI, a glowing call to action, a glass or metal button, or button depth in CSS.",
  },
  {
    slug: "crystal-cluster",
    user: "arla6ka",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/arla6ka/skills/main/vault/crystal-cluster/skill/SKILL.md",
    githubUrl:
      "https://github.com/arla6ka/skills/blob/main/vault/crystal-cluster/skill/SKILL.md",
    files: ["references/perf.md"],
    name: "crystal-cluster",
    topics: ["visual","motion","craft"],
    description:
      "Builds a three.js scene in which a small flat-shaded crystal cluster with a constant-width gold screen-space outline floats in a rising gold beam of light, drawn in one fragment shader as soft gaussian columns with flicker, rising bands and a glow pool, over a soft glow, bobbing and leaning toward the pointer. Use when someone asks for a loot beam, a rarity glow, a legendary item reveal, a game item showcase, an outline shader in three.js, or a glowing light pillar effect.",
  },
  {
    slug: "cursors",
    user: "arla6ka",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/arla6ka/skills/main/vault/cursors/skill/SKILL.md",
    githubUrl:
      "https://github.com/arla6ka/skills/blob/main/vault/cursors/skill/SKILL.md",
    files: ["references/perf.md"],
    name: "cursors",
    topics: ["visual","motion","craft"],
    description:
      "Builds a DOM multiplayer scene in which labelled collaborator cursors, each a coloured pointer arrow with a name tag and a soft colour blush, drift around a frosted-glass word on slow ellipses and scatter away from the real pointer. Use when someone asks for multiplayer cursors, live collaboration presence, fake teammates on a hero, a shared canvas feel, or a frosted glass text effect.",
  },
  {
    slug: "dash-cascade",
    user: "arla6ka",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/arla6ka/skills/main/vault/dash-cascade/skill/SKILL.md",
    githubUrl:
      "https://github.com/arla6ka/skills/blob/main/vault/dash-cascade/skill/SKILL.md",
    files: ["references/perf.md"],
    name: "dash-cascade",
    topics: ["visual","motion","craft"],
    description:
      "Builds scanline lettering on Canvas 2D, in which three-letter words are drawn as rows of fat round-capped dashes that all scale about one vertical axis, so the resting state is a dotted line and every dash plays the same excursion waveform shifted by a per-letter delay law, the first letter wiping top-down, the last bottom-up and the middle pinched between them, stepped at ten frames a second in a slowly turning yellow hue field. Use when someone asks for scanline or striped type, letters that unfold from a line, a dashed or barcode-like logo animation, or a stepped retro type loop.",
  },
  {
    slug: "datamosh",
    user: "arla6ka",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/arla6ka/skills/main/vault/datamosh/skill/SKILL.md",
    githubUrl:
      "https://github.com/arla6ka/skills/blob/main/vault/datamosh/skill/SKILL.md",
    files: ["references/perf.md"],
    name: "datamosh",
    topics: ["visual","motion","craft"],
    description:
      "Builds a Canvas 2D datamosh loop in which fixed columns of flat saturated colour fall forever, each tile stretching open through the centre of the frame and squeezing to a sliver at the edges, staggered into a zig-zag. Use when someone asks for a glitch effect, a corrupted video look, a datamosh, a pixel-sorting style background, or a loud generative colour field.",
  },
  {
    slug: "design-tiles",
    user: "arla6ka",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/arla6ka/skills/main/vault/design-tiles/skill/SKILL.md",
    githubUrl:
      "https://github.com/arla6ka/skills/blob/main/vault/design-tiles/skill/SKILL.md",
    files: ["references/perf.md"],
    name: "design-tiles",
    topics: ["visual","motion","craft"],
    description:
      "Builds an SVG typographic bar in which each word of a lowercase sentence sits on a bold colour field made of one measured rect per letter, so the field steps to each glyph's real height, the words flying in one by one and then shuffling through a vivid palette with no two words ever sharing a colour, and hovering a word re-rolls it. Use when someone asks for highlighted words, a colour-blocked headline, a bold identity-style type bar, text on coloured tiles, or a playful word shuffle.",
  },
  {
    slug: "dot-cut",
    user: "arla6ka",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/arla6ka/skills/main/vault/dot-cut/skill/SKILL.md",
    githubUrl:
      "https://github.com/arla6ka/skills/blob/main/vault/dot-cut/skill/SKILL.md",
    files: ["references/perf.md"],
    name: "dot-cut",
    topics: ["visual","motion","craft"],
    description:
      "Builds a Canvas 2D field of touching circles, 42 across on a square lattice, in which a letter or a procedural pattern appears by removing circles so the background shows through, each scene arriving by its own wipe, ripple, scatter, collapse or column sweep, cells hollowing into rings, the whole field filled as one even-odd path. Use when someone asks for a dot grid, a halftone or circle mesh, negative-space or knockout typography, a dot matrix transition, a pattern of circles that morphs, or a grid that you can rub away with the cursor.",
  },
  {
    slug: "dot-globe",
    user: "arla6ka",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/arla6ka/skills/main/vault/dot-globe/skill/SKILL.md",
    githubUrl:
      "https://github.com/arla6ka/skills/blob/main/vault/dot-globe/skill/SKILL.md",
    files: ["references/perf.md"],
    name: "dot-globe",
    topics: ["visual","motion","craft"],
    description:
      "Builds a Canvas 2D row of three superquadric solids, each tiled with an 11 by 11 grid of rounded squares drawn as projected quads so they crowd, shrink and lean toward the edge, rocking in unison with a bitmap symbol painted onto the tiles that swaps as a wave and passes from globe to globe, with a rare full turn and a pointer that leans the row and opens the tiles. Use when someone asks for a tiled globe or sphere, a dot matrix on a 3D surface, a rotating icon grid, pixel symbols on a ball, or a row of 3D tile forms.",
  },
  {
    slug: "eclipse-grid",
    user: "arla6ka",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/arla6ka/skills/main/vault/eclipse-grid/skill/SKILL.md",
    githubUrl:
      "https://github.com/arla6ka/skills/blob/main/vault/eclipse-grid/skill/SKILL.md",
    files: ["references/perf.md"],
    name: "eclipse-grid",
    topics: ["visual","motion","craft"],
    description:
      "Builds a grid of eighty eclipses on Canvas 2D, each an opaque outlined ring over a solid disc that part along the diagonal to uncover a crescent and close again on its own phase, held at 25 frames a second, with a pointer that acts as a lamp, tilting every crescent away from it and easing nearby cells open. Use when someone asks for an eclipse or crescent pattern, a grid of circles that open and close, a hover-reactive dot field, or a print-like stepped loop.",
  },
  {
    slug: "emboss",
    user: "arla6ka",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/arla6ka/skills/main/vault/emboss/skill/SKILL.md",
    githubUrl:
      "https://github.com/arla6ka/skills/blob/main/vault/emboss/skill/SKILL.md",
    files: ["references/perf.md"],
    name: "emboss",
    topics: ["visual","motion","craft"],
    description:
      "Builds a WebGL bevel-and-emboss effect in which words or SVG shapes are debossed into tinted plaster panels, with a height field blurred on the CPU, normals from its slope, a highlight and a shadow from one light, a real plaster texture and a grunge overlay. Use when someone asks for an emboss or deboss effect, letterpress or pressed type, a bevel and emboss shader, text carved into a wall or concrete, or a realistic relief in WebGL.",
  },
  {
    slug: "fade-motion",
    user: "arla6ka",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/arla6ka/skills/main/vault/fade-motion/skill/SKILL.md",
    githubUrl:
      "https://github.com/arla6ka/skills/blob/main/vault/fade-motion/skill/SKILL.md",
    files: ["references/perf.md"],
    name: "fade-motion",
    topics: ["visual","motion","craft"],
    description:
      "Builds a WebGL fragment-shader effect in which a word in a bitmap pixel face trails away into light like a long exposure, the fade built from about two hundred faint overlapping copies rather than a blur, with perspective taper, a wavering tail, a hue drift along the trail and a word that turns to face the pointer. Use when someone asks for a motion trail, an echo or long-exposure text effect, light streaks behind type, a smear without blur, accumulation or afterimage type, or a glowing pixel word in WebGL.",
  },
  {
    slug: "flip-type",
    user: "arla6ka",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/arla6ka/skills/main/vault/flip-type/skill/SKILL.md",
    githubUrl:
      "https://github.com/arla6ka/skills/blob/main/vault/flip-type/skill/SKILL.md",
    files: ["references/perf.md"],
    name: "flip-type",
    topics: ["visual","motion","craft"],
    description:
      "Builds a kinetic word swap on Canvas 2D in which one bold word becomes the next letter by letter, each letter hanging, then snapping to another row on a cubic-bezier(1, 0, 0, 1) curve while its glyph flips through a few random letters, middle letters first, with a breath before the drop and a bounce on landing. Use when someone asks for a split-flap or departure-board word change, letters that shuffle into a new word, a rotating headline, or type that falls between rows.",
  },
  {
    slug: "flood-type",
    user: "arla6ka",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/arla6ka/skills/main/vault/flood-type/skill/SKILL.md",
    githubUrl:
      "https://github.com/arla6ka/skills/blob/main/vault/flood-type/skill/SKILL.md",
    files: ["references/perf.md"],
    name: "flood-type",
    topics: ["visual","motion","craft"],
    description:
      "Builds a flooding wordmark on Canvas 2D, in which a two-line word falls in with each letter turning to face front, holds, then rushes at the camera to 2.2 times its size with every letter at its own heavy-tailed angle and depth until it overruns the frame, and tumbles out of the bottom, in two flat colours per word with a flat speed smear and a pointer lean during the hold. Use when someone asks for type that zooms into the camera, an exploding or flooding headline, a kinetic wordmark loop, or letters that scatter and fall.",
  },
  {
    slug: "folder-embroidery",
    user: "arla6ka",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/arla6ka/skills/main/vault/folder-embroidery/skill/SKILL.md",
    githubUrl:
      "https://github.com/arla6ka/skills/blob/main/vault/folder-embroidery/skill/SKILL.md",
    files: ["references/perf.md"],
    name: "folder-embroidery",
    topics: ["visual","motion","craft"],
    description:
      "Builds a WebGL fragment-shader effect of overlapping embroidered word patches stitched onto fabric, each patch cut to its word's silhouette in coloured cloth with dark satin lettering and a white merrowed border, lit with a real fabric-weave bump, a puff bevel, inner and drop shadows, a hover glint across the threads and a press that pushes the patches into the cloth. Use when someone asks for embroidery, stitched or sewn text, patches or badges, a fabric or textile texture on type, a tactile craft look, or a felt or thread effect in WebGL.",
  },
  {
    slug: "ghosty-reveal",
    user: "arla6ka",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/arla6ka/skills/main/vault/ghosty-reveal/skill/SKILL.md",
    githubUrl:
      "https://github.com/arla6ka/skills/blob/main/vault/ghosty-reveal/skill/SKILL.md",
    files: ["references/perf.md"],
    name: "ghosty-reveal",
    topics: ["visual","motion","craft"],
    description:
      "Builds a CSS mask reveal in which images bleed into view through a feathered, cloudy edge by sliding an oversized gradient mask across each box with mask-position, then fade back out and swap, on staggered loops over a scattered layout. Use when someone asks for a soft image reveal, a foggy or ghostly fade-in, a feathered wipe, a mask-position transition, or images that appear out of mist.",
  },
  {
    slug: "glass-type",
    user: "arla6ka",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/arla6ka/skills/main/vault/glass-type/skill/SKILL.md",
    githubUrl:
      "https://github.com/arla6ka/skills/blob/main/vault/glass-type/skill/SKILL.md",
    files: ["references/perf.md"],
    name: "glass-type",
    topics: ["visual","motion","craft"],
    description:
      "Builds a WebGL fragment-shader effect in which black serif type on white is seen through a magnifying glass lens with a sine ripple on its radius and a colour fringe at its rim, in three scenes that take turns (a line rising through an invisible lens, a hand-drawn glass ball swapping two words, and words conveying through a wave). Use when someone asks for a lens or magnifier distortion on text, a pincushion or fisheye warp, a glass ball or refraction effect, chromatic aberration on type, or kinetic serif typography in WebGL.",
  },
  {
    slug: "glitch-word",
    user: "arla6ka",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/arla6ka/skills/main/vault/glitch-word/skill/SKILL.md",
    githubUrl:
      "https://github.com/arla6ka/skills/blob/main/vault/glitch-word/skill/SKILL.md",
    files: ["references/perf.md"],
    name: "glitch-word",
    topics: ["visual","motion","craft"],
    description:
      "Builds a DOM glitch effect in which a word and its badge are stacked as identical copies, clipped into horizontal bands and shoved sideways in stepped Web Animations bursts, while letters flicker into lookalikes and the badge leans toward the pointer. Use when someone asks for a glitch text effect, a corrupted or broken-signal word, a tearing headline, a datamosh-style label, or a hover glitch on a button.",
  },
  {
    slug: "holo",
    user: "arla6ka",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/arla6ka/skills/main/vault/holo/skill/SKILL.md",
    githubUrl:
      "https://github.com/arla6ka/skills/blob/main/vault/holo/skill/SKILL.md",
    files: ["references/perf.md"],
    name: "holo",
    topics: ["visual","motion","craft"],
    description:
      "Builds a holographic card in CSS 3D in which an identity card tilts toward the pointer, a stack of rainbow foil layers above the print slides by parallax and arrives a beat after the card, a glare and sheen follow the light, and the picture tile is a hard duotone that flips its polarity past a certain tilt, in ten foil materials. Use when someone asks for a holo or holographic card, a foil effect, a tilting 3D card, a trading-card shine, an ID or membership card, or iridescent CSS.",
  },
  {
    slug: "hover-video",
    user: "arla6ka",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/arla6ka/skills/main/vault/hover-video/skill/SKILL.md",
    githubUrl:
      "https://github.com/arla6ka/skills/blob/main/vault/hover-video/skill/SKILL.md",
    files: ["references/perf.md"],
    name: "hover-video",
    topics: ["visual","motion","craft"],
    description:
      "Builds a React hover-video button, a pill that on hover hides and plays a short transparent clip of its own label turning into puffy, glossy 3D letters, rewinding a reversed clip from the same point on leave, with a springy playback rate, a slight lean toward the pointer and a press pop. Use when someone asks for a video hover effect on a button, an inflating or 3D text button, a playful microinteraction, a generated-video button, or a call to action that animates on hover.",
  },
  {
    slug: "image-galaxy",
    user: "arla6ka",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/arla6ka/skills/main/vault/image-galaxy/skill/SKILL.md",
    githubUrl:
      "https://github.com/arla6ka/skills/blob/main/vault/image-galaxy/skill/SKILL.md",
    files: ["references/perf.md"],
    name: "image-galaxy",
    topics: ["visual","motion","craft"],
    description:
      "Builds a DOM and CSS 3D image field in which small square photographs drift vertically forever under one perspective, each at its own depth and parallax speed, scaling up as they descend, fading with depth and wrapping from one edge to the other, fed by page scroll and a drag. Use when someone asks for floating images, a parallax photo field, a drifting gallery background, an infinite image stream, or a depth field of thumbnails.",
  },
  {
    slug: "image-sphere",
    user: "arla6ka",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/arla6ka/skills/main/vault/image-sphere/skill/SKILL.md",
    githubUrl:
      "https://github.com/arla6ka/skills/blob/main/vault/image-sphere/skill/SKILL.md",
    files: ["references/perf.md"],
    name: "image-sphere",
    topics: ["visual","motion","craft"],
    description:
      "Builds a three.js image sphere in which photos sit as camera-facing planes scattered over an invisible sphere that drifts on its own, spins with flick momentum when dragged, enlarges the photo under the pointer and glides a clicked photo to the centre as a lightbox while the rest dim. Use when someone asks for a 3D image sphere, a spinning photo globe, a draggable gallery in three.js, an orbiting image cloud, or a billboard sprite gallery with a lightbox.",
  },
  {
    slug: "ink-flood",
    user: "arla6ka",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/arla6ka/skills/main/vault/ink-flood/skill/SKILL.md",
    githubUrl:
      "https://github.com/arla6ka/skills/blob/main/vault/ink-flood/skill/SKILL.md",
    files: ["references/perf.md"],
    name: "ink-flood",
    topics: ["visual","motion","craft"],
    description:
      "Builds a seamless two-colour Canvas 2D loop in which a round pen writes a thick cursive scribble whose width breathes with the stroke, the scribble floods the frame by zooming and swelling at once, and its ink becomes the background the next mirrored scribble is drawn on, all driven by swappable scene data under a fixed halftone screen. Use when someone asks for a scribble or handwriting animation, an ink or paint flood transition, a colour-swap loop, a pen drawing effect, a halftone print texture, or a looping brush stroke.",
  },
  {
    slug: "kinetic-typography",
    user: "arla6ka",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/arla6ka/skills/main/vault/kinetic-typography/skill/SKILL.md",
    githubUrl:
      "https://github.com/arla6ka/skills/blob/main/vault/kinetic-typography/skill/SKILL.md",
    files: ["references/perf.md"],
    name: "kinetic-typography",
    topics: ["visual","motion","craft"],
    description:
      "Builds a Canvas 2D kinetic type effect in which one heavy serif letter is cut into a grid of tiles that each copy from a source offset by two crossing sine waves, so the letter ripples like cloth, composited in duotone with a chromatic fringe on the warped edges, depth shading and a grain veil. Use when someone asks for a letter that ripples, a tile warp or displacement effect on type, a glitchy animated monogram, or a playful kinetic typography hero.",
  },
  {
    slug: "liquid-metal",
    user: "arla6ka",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/arla6ka/skills/main/vault/liquid-metal/skill/SKILL.md",
    githubUrl:
      "https://github.com/arla6ka/skills/blob/main/vault/liquid-metal/skill/SKILL.md",
    files: ["references/perf.md"],
    name: "liquid-metal",
    topics: ["visual","motion","craft"],
    description:
      "Builds a WebGL fragment-shader effect that renders one bold word as flowing polished liquid metal on near-black, by blurring the word into a rounded height field and env-mapping its normals through a five-stop matcap-style ramp with a bright horizon band, with a pointer-driven reflection tilt, twinkling sparks on the ridges and eight colourways that crossfade on click. Use when someone asks for mirror-finish or metallic text, a liquid metal or mercury effect, a matcap or environment-mapped shader on type, a shiny 3D-looking title without 3D, or a reflective logo treatment in WebGL.",
  },
  {
    slug: "liquid-ui",
    user: "arla6ka",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/arla6ka/skills/main/vault/liquid-ui/skill/SKILL.md",
    githubUrl:
      "https://github.com/arla6ka/skills/blob/main/vault/liquid-ui/skill/SKILL.md",
    files: ["references/perf.md"],
    name: "liquid-ui",
    topics: ["visual","motion","craft"],
    description:
      "Builds fused UI cards in React and SVG, in which rounded boxes are joined by the smooth union of their signed-distance fields, traced into one path by marching squares and Chaikin smoothing and drawn behind real DOM content, so where two cards meet the corner curves inward, with one blend knob from crisp inverse-rounded joints to gooey metaballs. Use when someone asks for gooey or liquid UI, fused cards, inverse rounded corners, a metaball interface, a blob tab attached to a card, or morphing UI shapes.",
  },
  {
    slug: "loud-burst",
    user: "arla6ka",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/arla6ka/skills/main/vault/loud-burst/skill/SKILL.md",
    githubUrl:
      "https://github.com/arla6ka/skills/blob/main/vault/loud-burst/skill/SKILL.md",
    files: ["references/perf.md"],
    name: "loud-burst",
    topics: ["visual","motion","craft"],
    description:
      "Builds an exploding-word type loop on Canvas 2D, in which a short sentence types itself onto paper word by word with an oversized landing, a squash and a blurred last word, then one word heats to a scheme ink, trembles and bursts, its glyphs scanned into horizontal ink runs that each morph into a tapered dart flying along measured keyframe paths while crossfading between real print inks, with a shockwave, flecks, a camera kick and the side words thrown out, a new sentence and palette every loop. Use when someone asks for an exploding word, text that bursts into confetti or strokes, a punchy kinetic sentence, or a typographic explosion.",
  },
  {
    slug: "misprint-type",
    user: "arla6ka",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/arla6ka/skills/main/vault/misprint-type/skill/SKILL.md",
    githubUrl:
      "https://github.com/arla6ka/skills/blob/main/vault/misprint-type/skill/SKILL.md",
    files: ["references/perf.md"],
    name: "misprint-type",
    topics: ["visual","motion","craft"],
    description:
      "Builds a screen-print misregistration effect on Canvas 2D, in which a white fill print, a wider black outline print and a holographic foil print of the same word never line up, float as planes that tilt with the pointer and re-print to a new offset every few seconds, with squeegee streaks, pinholes and paper grain, and a press-and-hold that pulls the prints into register. Use when someone asks for a misprint or off-register look, screen-print type, a holographic foil text effect, or a tactile hero headline.",
  },
  {
    slug: "orbit",
    user: "arla6ka",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/arla6ka/skills/main/vault/orbit/skill/SKILL.md",
    githubUrl:
      "https://github.com/arla6ka/skills/blob/main/vault/orbit/skill/SKILL.md",
    files: ["references/perf.md"],
    name: "orbit",
    topics: ["visual","motion","craft"],
    description:
      "Builds a Canvas 2D swarm of twenty-six labelled multiplayer cursors riding an invisible sphere seen face on, its depth shown only by scale, fade and focus, around a thin breathing ring, spinning on a phrased rate with inertia, leaning and parting toward the pointer, and draggable with a throw. Use when someone asks for multiplayer or collaborative cursors, a presence or live-users hero, cursors orbiting a globe, a 3D swarm of labels on canvas, or a draggable spinning sphere of names.",
  },
  {
    slug: "peak-gradient",
    user: "arla6ka",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/arla6ka/skills/main/vault/peak-gradient/skill/SKILL.md",
    githubUrl:
      "https://github.com/arla6ka/skills/blob/main/vault/peak-gradient/skill/SKILL.md",
    files: ["references/perf.md"],
    name: "peak-gradient",
    topics: ["visual","motion","craft"],
    description:
      "Builds an SVG glow made of a row of tall, heavily blurred columns that share one vertical rainbow gradient, arranged in a symmetric curve, tallest in the centre, fading to transparent at the top, and rising from the bottom edge with a scaleY transition. Use when someone asks for a rainbow glow, an aurora footer, a gradient that rises from the bottom of the screen, a soft blurred colour backdrop, or a hero glow behind a call to action.",
  },
  {
    slug: "phase-table",
    user: "arla6ka",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/arla6ka/skills/main/vault/phase-table/skill/SKILL.md",
    githubUrl:
      "https://github.com/arla6ka/skills/blob/main/vault/phase-table/skill/SKILL.md",
    files: ["references/perf.md"],
    name: "phase-table",
    topics: ["visual","motion","craft"],
    description:
      "Builds a Canvas 2D table of closed Lissajous curves, four rows by six columns, where the row sets the horizontal frequency and the column the vertical one, every curve shaded as metal wire from its exact normal and swept by one shared phase, with the pointer moving the light. Use when someone asks for a Lissajous grid, a harmonic or frequency table, a mathematical curve animation, generative line art, a metallic line effect or a looping figure-eight pattern.",
  },
  {
    slug: "pixel-brushes",
    user: "arla6ka",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/arla6ka/skills/main/vault/pixel-brushes/skill/SKILL.md",
    githubUrl:
      "https://github.com/arla6ka/skills/blob/main/vault/pixel-brushes/skill/SKILL.md",
    files: ["references/perf.md"],
    name: "pixel-brushes",
    topics: ["visual","motion","craft"],
    description:
      "Builds pixel brushes on Canvas 2D, where a brush is a small stamp of square cells dropped along a path and five numbers (spacing, jitter, scatter, follow and speed thinning) turn the same code into a crisp line, a combed ribbon or a loose spray, every cell snapped to whole device pixels. Use when someone asks for a pixel brush, a stamp brush engine, a drawing tool with hard pixel edges, a spray or scatter brush, or brush swatches that draw themselves in.",
  },
  {
    slug: "pixel-cycle",
    user: "arla6ka",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/arla6ka/skills/main/vault/pixel-cycle/skill/SKILL.md",
    githubUrl:
      "https://github.com/arla6ka/skills/blob/main/vault/pixel-cycle/skill/SKILL.md",
    files: ["references/perf.md"],
    name: "pixel-cycle",
    topics: ["visual","motion","craft"],
    description:
      "Builds a Canvas 2D pixelate transition that cycles through a set of images, each one resolving from big square blocks to sharp along an eased ramp of block sizes, held, dissolved back to blocks, then shrunk away leaning while the next grows in and resolves, with hover particles that lift blocks off the image. Use when someone asks for a pixelate or mosaic transition, an image that resolves from pixels, a character select screen, a pixelated slideshow, or a retro image reveal.",
  },
  {
    slug: "pixel-fire",
    user: "arla6ka",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/arla6ka/skills/main/vault/pixel-fire/skill/SKILL.md",
    githubUrl:
      "https://github.com/arla6ka/skills/blob/main/vault/pixel-fire/skill/SKILL.md",
    files: ["references/perf.md"],
    name: "pixel-fire",
    topics: ["visual","motion","craft"],
    description:
      "Builds a Canvas 2D pixel-art fire, a 16 by 16 flipbook generated from a tiny heat simulation and drawn as crisp blocks on a stone block, with a live pixel buffer the pointer edits by pushing lit cells up and along its travel and heating them white, and a tap that blows the flame out to regrow. Use when someone asks for a pixel fire, a retro game flame, an interactive pixel-art sprite, a campfire animation, or a flame you can blow out.",
  },
  {
    slug: "pixel-scan",
    user: "arla6ka",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/arla6ka/skills/main/vault/pixel-scan/skill/SKILL.md",
    githubUrl:
      "https://github.com/arla6ka/skills/blob/main/vault/pixel-scan/skill/SKILL.md",
    files: ["references/perf.md"],
    name: "pixel-scan",
    topics: ["visual","motion","craft"],
    description:
      "Builds a WebGL fragment-shader text effect in which a diagonal scan band sweeps across a word and breaks it into a dense spray of tiny jittered blocks that shimmer between two accent colours, leaving the word solid behind it, with a pool of blocks under the pointer and a fading wake. Use when someone asks for a pixel scan, a scanline or glitch text reveal, text assembling from pixels, a hover trail over type, or a shader text intro.",
  },
  {
    slug: "pixel-threshold",
    user: "arla6ka",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/arla6ka/skills/main/vault/pixel-threshold/skill/SKILL.md",
    githubUrl:
      "https://github.com/arla6ka/skills/blob/main/vault/pixel-threshold/skill/SKILL.md",
    files: ["references/perf.md"],
    name: "pixel-threshold",
    topics: ["visual","motion","craft"],
    description:
      "Builds a WebGL poster effect in which a short word is printed into a flat colour ground in hard pixel blocks, with a white halo and a black block shadow that staircase in step with the letters, a printed surface of moire, grain and dust plates, and a cycle where the grid collapses to big squares, swaps word and colourway and resolves back. Use when someone asks for pixel type, a blocky or 8-bit headline, a threshold or quantised text effect, a retro game poster, a resolution-drop transition, or printed-texture type in WebGL.",
  },
  {
    slug: "pop-type",
    user: "arla6ka",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/arla6ka/skills/main/vault/pop-type/skill/SKILL.md",
    githubUrl:
      "https://github.com/arla6ka/skills/blob/main/vault/pop-type/skill/SKILL.md",
    files: ["references/perf.md"],
    name: "pop-type",
    topics: ["visual","motion","craft"],
    description:
      "Builds a squash-and-stretch type loop on Canvas 2D in which a chunky word with a hard drop shadow falls in letter by letter under gravity, squashes on a damped spring as each letter lands, swells through a doubling bulge field and pops into a ring of dashes, shown at a stepped ten frames a second with a new pair of colours every run. Use when someone asks for bouncy or cartoon type, squash and stretch on letters, a balloon or inflate-and-pop effect, a playful logo reveal, or flipbook-style animation.",
  },
  {
    slug: "ransom-note",
    user: "arla6ka",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/arla6ka/skills/main/vault/ransom-note/skill/SKILL.md",
    githubUrl:
      "https://github.com/arla6ka/skills/blob/main/vault/ransom-note/skill/SKILL.md",
    files: ["references/perf.md"],
    name: "ransom-note",
    topics: ["visual","motion","craft"],
    description:
      "Builds a ransom-note text effect in DOM and CSS in which every letter is its own cut paper scrap, a different paper colour, ink, face, weight and case with an irregular clip-path outline, given a seeded tilt, bounce and size so a line reads as hand assembled, rising in letter by letter and lifting away between phrases. Use when someone asks for ransom note text, cut-out magazine letters, a collage headline, a zine or punk type treatment, or mismatched letters.",
  },
  {
    slug: "reality-split",
    user: "arla6ka",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/arla6ka/skills/main/vault/reality-split/skill/SKILL.md",
    githubUrl:
      "https://github.com/arla6ka/skills/blob/main/vault/reality-split/skill/SKILL.md",
    files: ["references/perf.md"],
    name: "reality-split",
    topics: ["visual","motion","craft"],
    description:
      "Builds a Canvas 2D design-tool animation in which a selected word splits into letter objects with their own handles, scatters across the card, dives into the first letter and steps through the rest at large scale on a spring conveyor, collapses to a dot and pops back whole, then replays as a new word, palette, box shape and handle style. Use when someone asks for a design tool or canvas editor animation, selection handles, letters splitting into objects, an exploding word, a typographic inspector effect, or a looping editor-style hero.",
  },
  {
    slug: "ripple-grid",
    user: "arla6ka",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/arla6ka/skills/main/vault/ripple-grid/skill/SKILL.md",
    githubUrl:
      "https://github.com/arla6ka/skills/blob/main/vault/ripple-grid/skill/SKILL.md",
    files: ["references/perf.md"],
    name: "ripple-grid",
    topics: ["visual","motion","craft"],
    description:
      "Builds a WebGL fragment-shader effect in which a grid of soft black blobs ripples out of a flat lattice into concentric rings, shears into a spiral and settles back, with the pointer parting the field. Use when someone asks for a metaball grid, a shader background, an organic generative pattern, a ripple or bloom effect, or a thresholded field in WebGL.",
  },
  {
    slug: "roll-type",
    user: "arla6ka",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/arla6ka/skills/main/vault/roll-type/skill/SKILL.md",
    githubUrl:
      "https://github.com/arla6ka/skills/blob/main/vault/roll-type/skill/SKILL.md",
    files: ["references/perf.md"],
    name: "roll-type",
    topics: ["visual","motion","craft"],
    description:
      "Builds kinetic typography on Canvas 2D in which short phrases take turns word by word, each word rolling up off an unseen drum and folding flat while the next phrase rolls in from below, overshoots and settles, the moving words bending through a glass rod with a soft colour fringe, and the ground cutting hard to each phrase's colour. Use when someone asks for rolling text, a word-by-word headline loop, a drum or slot text transition, glass or refraction on moving type, or a hero line that cycles through phrases.",
  },
  {
    slug: "rush-type",
    user: "arla6ka",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/arla6ka/skills/main/vault/rush-type/skill/SKILL.md",
    githubUrl:
      "https://github.com/arla6ka/skills/blob/main/vault/rush-type/skill/SKILL.md",
    files: ["references/perf.md"],
    name: "rush-type",
    topics: ["visual","motion","craft"],
    description:
      "Builds a WebGL kinetic-type effect in which a white word rests small and readable on black, then swings toward the viewer on a perspective orbit, stretches to about twelve times its height and tears into vertical streaks of green and violet light, swapping to the next word at the peak of the blur. Use when someone asks for speed or motion-blur type, a warp-speed or hyperspace title, chromatic smear, per-channel shutter blur, a word swap hidden in a blur, or a loud kinetic headline in WebGL.",
  },
  {
    slug: "sandbox",
    user: "arla6ka",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/arla6ka/skills/main/vault/sandbox/skill/SKILL.md",
    githubUrl:
      "https://github.com/arla6ka/skills/blob/main/vault/sandbox/skill/SKILL.md",
    files: ["references/perf.md"],
    name: "sandbox",
    topics: ["visual","motion","craft"],
    description:
      "Builds a three.js halftone shader in which an image or a playing video is cut into a grid of cells, each cell's brightness is bucketed into four bands, and every band stamps its own small symbol tinted with its own colour, so the picture is rebuilt out of marks, with preset looks, a palette and glyph crossfade, PNG export and WebM recording. Use when someone asks for a halftone or symbol mosaic, a glyph or emoji dither, an ASCII-like video filter, a pattern stamp effect on video, or a live image-to-symbols shader.",
  },
  {
    slug: "shutter-type",
    user: "arla6ka",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/arla6ka/skills/main/vault/shutter-type/skill/SKILL.md",
    githubUrl:
      "https://github.com/arla6ka/skills/blob/main/vault/shutter-type/skill/SKILL.md",
    files: ["references/perf.md"],
    name: "shutter-type",
    topics: ["visual","motion","craft"],
    description:
      "Builds kinetic type on Canvas 2D seen through a rolling shutter, where the frame is cut into horizontal stripes that each show the scene a fraction of a frame late, so a jittering line and a scrolling stack tear into sliding bands while still type stays clean, with hard colour inversions on the beats. Use when someone asks for a rolling shutter or scanline glitch, torn or sliced type, a stutter or time-slice effect on text, or a glitchy kinetic headline.",
  },
  {
    slug: "slide-stack",
    user: "arla6ka",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/arla6ka/skills/main/vault/slide-stack/skill/SKILL.md",
    githubUrl:
      "https://github.com/arla6ka/skills/blob/main/vault/slide-stack/skill/SKILL.md",
    files: ["references/perf.md"],
    name: "slide-stack",
    topics: ["visual","motion","craft"],
    description:
      "Builds a Canvas 2D stack of five identical dark blocks sliding between a left and a right stop, each row a twelfth of a cycle ahead of the one below so the motion runs through the stack as a wave, with an orange accent that is the convex hull of the blocks rather than a shape of its own, plus motion blur, direction labels and a pointer magnet. Use when someone asks for a staggered slide animation, a cascading or wave stack, sliding bars, a rhythmic block loop, or an accent shape derived from moving objects.",
  },
  {
    slug: "smear-type",
    user: "arla6ka",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/arla6ka/skills/main/vault/smear-type/skill/SKILL.md",
    githubUrl:
      "https://github.com/arla6ka/skills/blob/main/vault/smear-type/skill/SKILL.md",
    files: ["references/perf.md"],
    name: "smear-type",
    topics: ["visual","motion","craft"],
    description:
      "Builds kinetic typography in WebGL in which two lines of heavy capitals are uncovered by a soft cloud in the ground's own colour whose edge glows a hotter hue, the type smearing sideways where it is half hidden and sliding the last few pixels into place, while pale liquid ribbons churn through a saturated ground and blobs of ink streak across, all played from small traced layers a frame at a time. Use when someone asks for smeared or motion-blurred type, an ink or liquid title reveal, type uncovered by a glowing cloud, a gig poster or event title animation, or a bold two-line headline with a fluid background.",
  },
  {
    slug: "spike-type",
    user: "arla6ka",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/arla6ka/skills/main/vault/spike-type/skill/SKILL.md",
    githubUrl:
      "https://github.com/arla6ka/skills/blob/main/vault/spike-type/skill/SKILL.md",
    files: ["references/perf.md"],
    name: "spike-type",
    topics: ["visual","motion","craft"],
    description:
      "Builds a Canvas 2D knockout word whose traced outline is roughened and grown into hundreds of hand-drawn spikes, each a sliver walked out along a wandering spine and back, filled with the letters and wrapped by one outline of varying weight, breathing slowly and bending, stretching and warming in colour under the pointer. Use when someone asks for spiky, hairy or thorny type, a hand-drawn or ragged lettering effect, an illustrated wordmark, generative strokes around text, or an interactive outline effect on a word.",
  },
  {
    slug: "spray-burst",
    user: "arla6ka",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/arla6ka/skills/main/vault/spray-burst/skill/SKILL.md",
    githubUrl:
      "https://github.com/arla6ka/skills/blob/main/vault/spray-burst/skill/SKILL.md",
    files: ["references/perf.md"],
    name: "spray-burst",
    topics: ["visual","motion","craft"],
    description:
      "Builds a WebGL fragment-shader effect that looks like a three-ink screenprint reprinting itself, cycling through six bold geometric drawings (a touring starburst, broken rings, sliding bars, fusing discs, a pinwheel and a halftone wave) with every edge a dithered spray fringe that re-rolls at 24 fps, and the pointer laying ink on heavier. Use when someone asks for a screenprint or risograph look, a sprayed or stippled edge, a dithered signed-distance shader, a hand-printed boil, or a looping poster animation in WebGL.",
  },
  {
    slug: "squircle",
    user: "arla6ka",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/arla6ka/skills/main/vault/squircle/skill/SKILL.md",
    githubUrl:
      "https://github.com/arla6ka/skills/blob/main/vault/squircle/skill/SKILL.md",
    files: ["references/perf.md"],
    name: "squircle",
    topics: ["visual","motion","craft"],
    description:
      "Builds a squircle in React and SVG, a rectangle whose corners are a superellipse instead of a circular arc, so curvature ramps in continuously and the corner flows into the edge without the kink a border-radius leaves, applied as a clip-path to a glossy, many-layered button surface. Use when someone asks for squircle corners, smooth or continuous corners, superellipse shapes, icon-style rounded rectangles, or a premium glossy button.",
  },
  {
    slug: "stack-type",
    user: "arla6ka",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/arla6ka/skills/main/vault/stack-type/skill/SKILL.md",
    githubUrl:
      "https://github.com/arla6ka/skills/blob/main/vault/stack-type/skill/SKILL.md",
    files: ["references/perf.md"],
    name: "stack-type",
    topics: ["visual","motion","craft"],
    description:
      "Builds kinetic typography on Canvas 2D in which one line of capitals is stacked nine rows deep and every letter is its own column, each column's top and foot stepping a row at a time toward the middle on its own beat until one line is left, holding, then refilling outward on the same beat run backward, the rows wrapped on a shallow drum, outlined away from the solid middle row and scrambling to other capitals toward the rim. Use when someone asks for stacked or repeated text, a collapsing or draining headline, stepped or staccato type motion, a letter-by-letter cascade, split-flap or scrambled letters, outlined echo type, or a looping title made of one line.",
  },
  {
    slug: "stamp-type",
    user: "arla6ka",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/arla6ka/skills/main/vault/stamp-type/skill/SKILL.md",
    githubUrl:
      "https://github.com/arla6ka/skills/blob/main/vault/stamp-type/skill/SKILL.md",
    files: ["references/perf.md"],
    name: "stamp-type",
    topics: ["visual","motion","craft"],
    description:
      "Builds a kinetic-type poster on Canvas 2D, in which four lines of type on flat highlight bars hop in from the edges along fixed axis-aligned breakpoint tracks at a stepped 10Hz, park to be read and scatter off, every moving line stamping its silhouette where it just was as flat-colour residue that lives 0.8 seconds and vanishes at once, with overlapping passes whose trails flood the screen as the palette and words change. Use when someone asks for a kinetic poster, highlighted text that flies in, print-like motion trails, a bold typographic loop, or a quote animation.",
  },
  {
    slug: "sunset-slam",
    user: "arla6ka",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/arla6ka/skills/main/vault/sunset-slam/skill/SKILL.md",
    githubUrl:
      "https://github.com/arla6ka/skills/blob/main/vault/sunset-slam/skill/SKILL.md",
    files: ["references/perf.md"],
    name: "sunset-slam",
    topics: ["visual","motion","craft"],
    description:
      "Builds a Canvas 2D retro logo slam in which a blocky slab word breathes, squashes to a third of its width, then slams forward into an extruded logo whose fan of copies converges to a vanishing point below the baseline and is coloured by a moving window over one fixed dawn ramp, cools to a sticker, holds and unwinds into a seamless loop. Use when someone asks for a retro logo animation, an extruded or 3D text slam, a long-shadow or vanishing-point extrusion, an eighties title card, or a gradient fan behind a word.",
  },
  {
    slug: "swing-type",
    user: "arla6ka",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/arla6ka/skills/main/vault/swing-type/skill/SKILL.md",
    githubUrl:
      "https://github.com/arla6ka/skills/blob/main/vault/swing-type/skill/SKILL.md",
    files: ["references/perf.md"],
    name: "swing-type",
    topics: ["visual","motion","craft"],
    description:
      "Builds a swinging word on Canvas 2D, in which a row of huge coloured letters on a fixed angular pitch swings back and forth like a pendulum, each letter turning on its own vertical axis in proportion to its distance from centre, so it squashes to a sliver at the sides, opens to full face in the middle and only two or three letters read at once, with detents that click letter to letter and letters that flip over to spell the next word. Use when someone asks for rotating 3D letters without WebGL, a carousel of letters, a pendulum or swinging type effect, or a word that reveals itself a few letters at a time.",
  },
  {
    slug: "text-reveal",
    user: "arla6ka",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/arla6ka/skills/main/vault/text-reveal/skill/SKILL.md",
    githubUrl:
      "https://github.com/arla6ka/skills/blob/main/vault/text-reveal/skill/SKILL.md",
    files: ["references/perf.md"],
    name: "text-reveal",
    topics: ["visual","motion","craft"],
    description:
      "Builds a WebGL mask-reveal effect in which two small serif text blocks in opposite corners materialise through a cloudy fractal front that sweeps the card diagonally, each part un-blurring into focus as it is uncovered, then clear the other way and return with the next phrase pair, on a warm monochrome plate with a drifting white wash, paper grain and a pointer that wipes text clear under it. Use when someone asks for a text reveal, a fog or smoke dissolve on type, blur-to-focus text, a noise mask transition, an editorial or quiet typographic animation, or fbm dissolve in WebGL.",
  },
  {
    slug: "tile-field",
    user: "arla6ka",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/arla6ka/skills/main/vault/tile-field/skill/SKILL.md",
    githubUrl:
      "https://github.com/arla6ka/skills/blob/main/vault/tile-field/skill/SKILL.md",
    files: ["references/perf.md"],
    name: "tile-field",
    topics: ["visual","motion","craft"],
    description:
      "Builds a Canvas 2D wordmark sampled into a dense grid of tiny square tiles that rest small and grey, swell and turn blue where a slow interference wave passes, and light up under the pointer with a morphing brush and a fading trail. Use when someone asks for a tiled or pixel wordmark, a dot-matrix logo effect, text made of squares, a hover light over type, or a calm generative hero word.",
  },
  {
    slug: "typer",
    user: "arla6ka",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/arla6ka/skills/main/vault/typer/skill/SKILL.md",
    githubUrl:
      "https://github.com/arla6ka/skills/blob/main/vault/typer/skill/SKILL.md",
    files: ["references/perf.md"],
    name: "typer",
    topics: ["visual","motion","craft"],
    description:
      "Builds a character-by-character text reveal in DOM and CSS in which a wave runs across a line and each letter flickers through randomized states, a filled pill, an inverse block, an accent, an outlined pill, before settling into plain text, with neighbouring letters in the same state merging into one rounded bar, themed by four CSS variables. Use when someone asks for a text reveal, a scramble or decode headline, typing text, a glitchy type-in, or animated pills behind letters.",
  },
  {
    slug: "vector-editor",
    user: "arla6ka",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/arla6ka/skills/main/vault/vector-editor/skill/SKILL.md",
    githubUrl:
      "https://github.com/arla6ka/skills/blob/main/vault/vector-editor/skill/SKILL.md",
    files: ["references/perf.md"],
    name: "vector-editor",
    topics: ["visual","motion","craft"],
    description:
      "Builds a React and SVG selection frame and bezier path editor, a thin accent box that draws itself open around any element with corner handles that pop in and a live width by height badge, and inside it an SVG path whose anchors and bezier handles are draggable, with mirrored, angle-only or free tangents. Use when someone asks for a design tool selection box, bounding box handles, a bezier or pen tool editor, editable SVG paths, or a canvas editor look.",
  },
  {
    slug: "verb-type",
    user: "arla6ka",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/arla6ka/skills/main/vault/verb-type/skill/SKILL.md",
    githubUrl:
      "https://github.com/arla6ka/skills/blob/main/vault/verb-type/skill/SKILL.md",
    files: ["references/perf.md"],
    name: "verb-type",
    topics: ["visual","motion","craft"],
    description:
      "Builds kinetic typography on Canvas 2D in which five verbs act out their meaning, MOVE walking its letters around a grid, SKEW shearing them one at a time, ROTATE orbiting the frame's centre while two letters swap, BREAK dropping half the word onto a floor, CONDENSE squeezing to a hairline, each in its own ink and ground with print mottle, off-register ghosts on the cuts and a speed smear, plus press to hold the frame. Use when someone asks for type that does what it says, verb animations, a kinetic type reel, motion design typography, or expressive word animations.",
  },
  {
    slug: "voice-wave",
    user: "arla6ka",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/arla6ka/skills/main/vault/voice-wave/skill/SKILL.md",
    githubUrl:
      "https://github.com/arla6ka/skills/blob/main/vault/voice-wave/skill/SKILL.md",
    files: ["references/perf.md"],
    name: "voice-wave",
    topics: ["visual","motion","craft"],
    description:
      "Builds a WebGL2 voice-visualiser effect in which one glowing ribbon is drawn four times in four colours, slightly out of phase, so it reads neutral where it is flat and fans into violet, magenta and coral where it bends, driven by a simulated voice or, after an explicit click, by the microphone through a WebAudio analyser. Use when someone asks for a voice or speech waveform, an assistant listening animation, an audio-reactive ribbon, a microphone visualiser, a glowing sine wave, or dispersion and chromatic splitting in WebGL.",
  },
  {
    slug: "warp-type",
    user: "arla6ka",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/arla6ka/skills/main/vault/warp-type/skill/SKILL.md",
    githubUrl:
      "https://github.com/arla6ka/skills/blob/main/vault/warp-type/skill/SKILL.md",
    files: ["references/perf.md"],
    name: "warp-type",
    topics: ["visual","motion","craft"],
    description:
      "Builds kinetic typography on Canvas 2D in which each sentence's verb deforms its own letters, with a swelling wave, a stair of echoes, lines that fall together, a turn, a fold and a letter sort, cut hard every half second. Use when someone asks for animated type, a typographic loop, a hero headline that moves, or text that acts out what it says.",
  },
  {
    slug: "wild-type",
    user: "arla6ka",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/arla6ka/skills/main/vault/wild-type/skill/SKILL.md",
    githubUrl:
      "https://github.com/arla6ka/skills/blob/main/vault/wild-type/skill/SKILL.md",
    files: ["references/perf.md"],
    name: "wild-type",
    topics: ["visual","motion","craft"],
    description:
      "Builds a warped-type loop on Canvas 2D, in which a word is traced at runtime from the live font into vector contours, types itself in on measured per-letter tracks, then inflates about eight times through one global Catmull-Rom warp mesh played from a fitted table, drapes over an arch and collapses exactly home, with a coloured registration slip under the white ink, film grain, an afterimage on the fast pulses and a pointer that bends the mesh. Use when someone asks for liquid or warped type, a mesh warp on text, letters that balloon and distort, a typewriter-in typewriter-out loop, or wild kinetic lettering.",
  },
  {
    slug: "word-carousel",
    user: "arla6ka",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/arla6ka/skills/main/vault/word-carousel/skill/SKILL.md",
    githubUrl:
      "https://github.com/arla6ka/skills/blob/main/vault/word-carousel/skill/SKILL.md",
    files: ["references/perf.md"],
    name: "word-carousel",
    topics: ["visual","motion","craft"],
    description:
      "Builds a Canvas 2D word carousel in which four words cycle through a small left slot, a big centre slot, a small right slot and a tiny slot hidden behind the big word, slamming one slot left about every half second on measured fat-tailed eases, with velocity-proportional motion blur and a colour that deepens with size. Use when someone asks for a rotating word, a text carousel or ticker, a kinetic headline that cycles nouns, a word slider with motion blur, or animated typography on canvas.",
  },
  {
    slug: "word-stickers",
    user: "arla6ka",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/arla6ka/skills/main/vault/word-stickers/skill/SKILL.md",
    githubUrl:
      "https://github.com/arla6ka/skills/blob/main/vault/word-stickers/skill/SKILL.md",
    files: ["references/perf.md"],
    name: "word-stickers",
    topics: ["visual","motion","craft"],
    description:
      "Builds a set of die-cut vinyl word stickers on a page, each word with a thick coloured border that hugs the letters, popping in one by one, curling up off the surface when grabbed through a WebGL peel shader, and thrown with momentum, friction and edge bounces. Use when someone asks for draggable stickers, a sticker peel effect, die-cut text, a throwable or physics word cloud, or a playful interactive hero with grabbable words.",
  },  {
    slug: "gestures",
    user: "emilkowalski",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/emilkowalski/skills/main/skills/gestures/SKILL.md",
    githubUrl:
      "https://github.com/emilkowalski/skills/blob/main/skills/gestures/SKILL.md",
    name: "gestures",
    topics: ["motion","interaction","frontend"],
    description:
      "Build drag, swipe, and sheet interactions that track the finger 1:1 and stay interruptible. Use when building or fixing anything the user drags, swipes, flings, holds, or dismisses with a gesture — drawers, sheets, swipe-to-dismiss toasts and cards, drag-to-reorder, pull-to-refresh, hold-to-confirm — or when a gesture feels laggy, disconnected from the finger, jumps on release, or can't be caught mid-animation. Triggers on — gesture, drag, draggable, swipe, swipe to dismiss, fling, momentum, velocity, drawer, sheet, bottom sheet, snap points, Vaul, dragConstraints, dragElastic, dragMomentum, onDragEnd, whileDrag, useMotionValue, rubber-band, overscroll, pull to refresh, hold to delete, press and hold, touch-action, dismiss threshold, \"doesn't follow my finger\", \"jumps when I let go\", \"can't grab it mid-animation\".",
  },
  {
    slug: "regards-interactions",
    user: "filipwojda",
    repo: "regards-skill",
    rawUrl:
      "https://raw.githubusercontent.com/filipwojda/regards-skill/main/skills/regards-interactions/SKILL.md",
    githubUrl:
      "https://github.com/filipwojda/regards-skill/blob/main/skills/regards-interactions/SKILL.md",
    name: "regards-interactions",
    topics: ["interaction","motion","frontend"],
    description:
      "Motion from real interactions with regards.design, a library of interactions recorded on live websites (hovers, clicks, focus states, scroll reveals, scroll-linked motion, loops, menu glides), each measured in the browser for its timing, curves and moving parts. Use it whenever the work is motion on the web - a hover state, a button press, a menu or navbar, tabs, a scroll reveal, a page or panel opening - when choosing an easing curve, a duration or a stagger, when matching how a named site moves (\"make this feel like dub's navbar\"), and when motion feels off (janky, slow, floaty, cheap). Not for layout, type or colour: the regards-design skill and search_sections do those. Needs the regards.design MCP server, https://mcp.regards.design/mcp.",
  },
  {
    slug: "create-ai-avatar",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/media/create-ai-avatar/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/media/create-ai-avatar/SKILL.md",
    files: ["references/footage.md","references/heygen.md","references/judging.md"],
    name: "create-ai-avatar",
    topics: ["video","visual","craft"],
    description:
      "Make an AI avatar of yourself that looks and sounds like you. A HeyGen digital twin trained on a couple of minutes of your own footage says lines you never recorded, in your own ElevenLabs voice, lip-synced from the audio, on the engine whose mouth moves most like yours. Covers picking and joining takes, training, consent, making the voice, rendering the same line on Avatar V, IV and III, and judging them mouth to mouth against your real footage before anything else is made. Use when someone wants a digital twin, an AI avatar or talking head of themselves or a consenting person, a HeyGen avatar from their YouTube videos or recordings, their avatar to speak in their own cloned voice, a lip-synced talking video from a photo and audio, or says their avatar looks wrong, over-acts or its mouth isn't theirs.",
  },
  {
    slug: "digital-twin",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/media/digital-twin/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/media/digital-twin/SKILL.md",
    files: ["references/audit.md","references/cinematic.md","references/consent.md","references/costs.md","references/fil-workflow.md","references/identity-template.md","references/judging.md","references/references.md","references/speaking.md","references/stills.md","references/video.md","references/voice.md","references/workspace.md"],
    name: "digital-twin",
    topics: ["video","visual","craft"],
    description:
      "Build a digital twin of yourself, meaning photoreal stills of you in your own real room, talking video clips of you, and lines in your own cloned voice, that people who know you accept as you. It's a proven workflow (160+ numbered stills over two dozen rounds, 20+ talking drafts and a voice taken from 8.7 to 9.2/10 on one creator's twin, Nov 2026). It covers consent, picking references from your own recordings, writing an identity prompt, the 4-part prompt stack on Seedream 5 Pro, your-real-room-only with the camera as the only variable, 3 images at a time, cinematic looks taken from reference videos as words, measuring face proportions, the audit and paste-back fix, an instant voice clone with an audio tag, a speaker-similarity scorer, Seedance 2.5 draft talking clips, and the traps (voice verification lockouts, iMacs, grey hair, wide mouths, other people's faces bleeding in). Use it whenever someone wants AI images, video or voice of THEMSELVES, even if they only say \"my digital twin\", \"AI headshots of me\", \"a video of me talking\", \"clone my voice\", \"make me a presenter clip\", \"an AI avatar of me\", \"me at my desk\", \"a talking-head intro without filming\" or \"creator or founder content with my face\". Only for your own face and voice, or someone who gave documented consent.",
  },
  {
    slug: "html-explainer-video",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/media/html-explainer-video/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/media/html-explainer-video/SKILL.md",
    files: ["references/camera.md","references/checks.md","references/fil-editor.md","references/format.md","references/looks.md","references/sound.md"],
    name: "html-explainer-video",
    topics: ["video","motion","craft"],
    description:
      "Turn a product, a feature or an idea into a finished one-minute explainer video in any look: a script (hook, benefit, quick tutorial, try it), a voice whose words are the clock, HTML scenes drawn from that one clock and rendered frame by frame at 2×, and an edit in Fil's video editor over MCP with captions, music, sound effects and chapters. The look is an input, read from the person's site or a named style, so the same film can wear any type, colour, corners and motion. The shape is an input (4:3, 16:9, 1:1, 9:16). No camera by default: a voice-led film whose scenes fill the frame; ask for a camera and it adds record slots, layouts by keyframes and a teleprompter. Use when someone wants an explainer, a feature video, a product walkthrough, an onboarding video, a how-it-works video or a launch video, wants one in their own brand, or wants it without filming anything.",
  },
  {
    slug: "url-to-motion-design",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/media/url-to-motion-design/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/media/url-to-motion-design/SKILL.md",
    files: ["references/builder-brief.md","references/judge.md","references/lab.md","references/publish.md","references/scene-contract.md","references/seven-to-eight.md"],
    name: "url-to-motion-design",
    topics: ["motion","video","visual"],
    description:
      "Turn a launch film, product video or post at a URL (an X or Twitter post, YouTube, Vimeo, a direct video link) into Fil HTML motion scenes. Captures the film's best 5 to 10 distinct motion-graphics shots as screenshots and clips, rebuilds each as an original Fil motion scene in its look with Fil's own words, polishes them with blind judges to 8/10, puts them in a section of the HTML motion scenes canvas, and shows them as a screening page and MP4s. Use when someone shares a video or a post and asks to capture its scenes, to get screenshots of its best shots, to add its scenes or style to the motion scenes library, or to make motion scenes like it, or says url to motion design, even if they only ask for the screenshots first.",
  },
  {
    slug: "dxe-ai-output-judgement",
    user: "kemiljk",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-ai-output-judgement/SKILL.md",
    githubUrl:
      "https://github.com/kemiljk/skills/blob/main/skills/dxe-ai-output-judgement/SKILL.md",
    name: "dxe-ai-output-judgement",
    topics: ["craft","tooling"],
    description:
      "Critique generated UI, copy, or code when the user requests a quality review of AI output.",
  },
  {
    slug: "dxe-android-native-ui",
    user: "kemiljk",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-android-native-ui/SKILL.md",
    githubUrl:
      "https://github.com/kemiljk/skills/blob/main/skills/dxe-android-native-ui/SKILL.md",
    files: ["references/android-verification.md"],
    name: "dxe-android-native-ui",
    topics: ["frontend","interaction","visual"],
    description:
      "Build or review Android interfaces in Compose or Views, including Material conventions, accessibility, adaptive layout, and state.",
  },
  {
    slug: "dxe-apple-native-ui",
    user: "kemiljk",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-apple-native-ui/SKILL.md",
    githubUrl:
      "https://github.com/kemiljk/skills/blob/main/skills/dxe-apple-native-ui/SKILL.md",
    files: ["references/apple-verification.md","references/macos-native-workflows.md"],
    name: "dxe-apple-native-ui",
    topics: ["frontend","interaction","visual"],
    description:
      "Build or review native Apple interfaces, including platform controls, accessibility, state, navigation, and macOS window behavior.",
  },
  {
    slug: "dxe-design-engineering",
    user: "kemiljk",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-design-engineering/SKILL.md",
    githubUrl:
      "https://github.com/kemiljk/skills/blob/main/skills/dxe-design-engineering/SKILL.md",
    name: "dxe-design-engineering",
    topics: ["craft","frontend","visual"],
    description:
      "Translate design intent into production components or improve collaboration between design and engineering.",
  },
  {
    slug: "dxe-design-for-repetition",
    user: "kemiljk",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-design-for-repetition/SKILL.md",
    githubUrl:
      "https://github.com/kemiljk/skills/blob/main/skills/dxe-design-for-repetition/SKILL.md",
    name: "dxe-design-for-repetition",
    topics: ["craft","frontend","visual"],
    description:
      "Improve workflows used repeatedly by examining recurring effort, waiting, setup, interruption, context retention, and expert paths. Use when an experience works once but may become tiring or inefficient in regular use.",
  },
  {
    slug: "dxe-design-system-evolution",
    user: "kemiljk",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-design-system-evolution/SKILL.md",
    githubUrl:
      "https://github.com/kemiljk/skills/blob/main/skills/dxe-design-system-evolution/SKILL.md",
    name: "dxe-design-system-evolution",
    topics: ["systems","craft","frontend"],
    description:
      "Decide how an existing design system should evolve: reuse a component, add a variant, change its API, or introduce a new pattern. Use when real design or code consumers expose a mismatch and a bounded compatibility or migration decision is needed.",
  },
  {
    slug: "dxe-fluid-design",
    user: "kemiljk",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-fluid-design/SKILL.md",
    githubUrl:
      "https://github.com/kemiljk/skills/blob/main/skills/dxe-fluid-design/SKILL.md",
    files: ["references/motion-recipes.md","references/principles.md"],
    name: "dxe-fluid-design",
    topics: ["motion","visual","frontend"],
    description:
      "Design or refine springs, gestures, and interruptible motion when physical continuity or direct manipulation matters.",
  },
  {
    slug: "dxe-hiring-manager-bar",
    user: "kemiljk",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-hiring-manager-bar/SKILL.md",
    githubUrl:
      "https://github.com/kemiljk/skills/blob/main/skills/dxe-hiring-manager-bar/SKILL.md",
    files: ["references/browser-review.md","references/danny-martinez.md","references/design-discipline-examples.md","references/dive-club-examples.md","references/dive-club-research.md","references/hiring-humans-examples.md","references/video-portfolio-advice.md"],
    name: "dxe-hiring-manager-bar",
    topics: ["craft","tooling"],
    description:
      "Review a job-seeking portfolio against Karl Koch's hiring manager bar and recommend prioritized changes to site code and content. Use for portfolio readiness, hiring clarity, or a portfolio review with actionable implementation guidance.",
  },
  {
    slug: "dxe-humane-functionalism",
    user: "kemiljk",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-humane-functionalism/SKILL.md",
    githubUrl:
      "https://github.com/kemiljk/skills/blob/main/skills/dxe-humane-functionalism/SKILL.md",
    files: ["references/research.md"],
    name: "dxe-humane-functionalism",
    topics: ["craft","interaction","visual"],
    description:
      "Improve UI and UX through Danish functionalism. Use for a Danish functionalist design pass on a screen or flow, grounding hierarchy, interaction, human fit, and craft in actual use.",
  },
  {
    slug: "dxe-intentional-craft",
    user: "kemiljk",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-intentional-craft/SKILL.md",
    githubUrl:
      "https://github.com/kemiljk/skills/blob/main/skills/dxe-intentional-craft/SKILL.md",
    files: ["references/source-and-translation.md"],
    name: "dxe-intentional-craft",
    topics: ["craft","interaction","visual"],
    description:
      "Develop or refine design and engineering ideas through Apple's Intention film: connect a human outcome to focused scope, implementation choices, and evidence of craft. Use when this lens is requested or a substantial idea needs an experience-led direction.",
  },
  {
    slug: "dxe-interaction-contracts",
    user: "kemiljk",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-interaction-contracts/SKILL.md",
    githubUrl:
      "https://github.com/kemiljk/skills/blob/main/skills/dxe-interaction-contracts/SKILL.md",
    name: "dxe-interaction-contracts",
    topics: ["interaction","craft","frontend"],
    description:
      "Define or review the behaviour promised by an interaction before or during implementation: triggers, state changes, persistence, interruption, recovery, and acceptance checks. Use when a mockup or component leaves consequential behaviour unresolved.",
  },
  {
    slug: "dxe-interface-affordances",
    user: "kemiljk",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-interface-affordances/SKILL.md",
    githubUrl:
      "https://github.com/kemiljk/skills/blob/main/skills/dxe-interface-affordances/SKILL.md",
    name: "dxe-interface-affordances",
    topics: ["interaction","craft","frontend"],
    description:
      "Fix unclear interaction cues, hidden actions, weak hit targets, or mismatches between a control’s appearance and behavior.",
  },
  {
    slug: "dxe-modern-css-html",
    user: "kemiljk",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-modern-css-html/SKILL.md",
    githubUrl:
      "https://github.com/kemiljk/skills/blob/main/skills/dxe-modern-css-html/SKILL.md",
    files: ["references/features.md","references/recipes.md"],
    name: "dxe-modern-css-html",
    topics: ["frontend","accessibility","craft"],
    description:
      "Choose native CSS and HTML features, assess browser support, or replace legacy workarounds with progressive enhancement.",
  },
  {
    slug: "dxe-product-delight",
    user: "kemiljk",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-product-delight/SKILL.md",
    githubUrl:
      "https://github.com/kemiljk/skills/blob/main/skills/dxe-product-delight/SKILL.md",
    name: "dxe-product-delight",
    topics: ["craft","interaction","visual"],
    description:
      "Improve product care, anticipation, and useful feedback when the user asks for delight or polish.",
  },
  {
    slug: "dxe-prototype-to-production",
    user: "kemiljk",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-prototype-to-production/SKILL.md",
    githubUrl:
      "https://github.com/kemiljk/skills/blob/main/skills/dxe-prototype-to-production/SKILL.md",
    name: "dxe-prototype-to-production",
    topics: ["craft","frontend","visual"],
    description:
      "Harden an existing prototype for real use, including failure states, accessibility, security boundaries, and maintainability.",
  },
  {
    slug: "dxe-real-content-design",
    user: "kemiljk",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-real-content-design/SKILL.md",
    githubUrl:
      "https://github.com/kemiljk/skills/blob/main/skills/dxe-real-content-design/SKILL.md",
    name: "dxe-real-content-design",
    topics: ["craft","frontend","visual"],
    description:
      "Shape interface structure using representative content before layout decisions settle. Use when placeholders, uniform examples, incomplete records, or mixed content types may hide problems in hierarchy, comparison, navigation, or component design.",
  },
  {
    slug: "dxe-semantic-html-first",
    user: "kemiljk",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-semantic-html-first/SKILL.md",
    githubUrl:
      "https://github.com/kemiljk/skills/blob/main/skills/dxe-semantic-html-first/SKILL.md",
    name: "dxe-semantic-html-first",
    topics: ["frontend","accessibility","craft"],
    description:
      "Choose HTML semantics and accessible behavior for controls, forms, and custom interaction primitives.",
  },
  {
    slug: "dxe-software-needs-hierarchy",
    user: "kemiljk",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-software-needs-hierarchy/SKILL.md",
    githubUrl:
      "https://github.com/kemiljk/skills/blob/main/skills/dxe-software-needs-hierarchy/SKILL.md",
    files: ["references/source-and-translation.md"],
    name: "dxe-software-needs-hierarchy",
    topics: ["craft","frontend","visual"],
    description:
      "Evaluate software through a Maslow-inspired hierarchy of user needs and prioritise improvements from basic function and trust through belonging, competence, and growth. Use when a product needs a needs-based quality review or competing improvements need ordering.",
  },
  {
    slug: "dxe-subtractive-design",
    user: "kemiljk",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-subtractive-design/SKILL.md",
    githubUrl:
      "https://github.com/kemiljk/skills/blob/main/skills/dxe-subtractive-design/SKILL.md",
    name: "dxe-subtractive-design",
    topics: ["craft","frontend","visual"],
    description:
      "Simplify noisy interfaces and evaluate whether proposed UI additions serve a concrete user need.",
  },
  {
    slug: "dxe-write-first-design",
    user: "kemiljk",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-write-first-design/SKILL.md",
    githubUrl:
      "https://github.com/kemiljk/skills/blob/main/skills/dxe-write-first-design/SKILL.md",
    name: "dxe-write-first-design",
    topics: ["craft","frontend","visual"],
    description:
      "Clarify uncertain product decisions in a short written brief before substantial design or implementation work.",
  },
  {
    slug: "make-font",
    user: "arla6ka",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/arla6ka/skills/main/skills/make-font/SKILL.md",
    githubUrl:
      "https://github.com/arla6ka/skills/blob/main/skills/make-font/SKILL.md",
    files: ["references/checks.md", "references/fitting.md", "references/font-book.md", "references/foundation.md", "references/licensing.md", "references/measuring.md", "references/spacing.md"],
    name: "make-font",
    topics: ["typography","craft"],
    description:
      "Build an open-license font from reference typefaces, with web files and a specimen, without copying outlines from the references.",
  },
  {
    slug: "learn-taste",
    user: "emilkowalski",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/emilkowalski/skills/main/skills/learn-taste/SKILL.md",
    githubUrl:
      "https://github.com/emilkowalski/skills/blob/main/skills/learn-taste/SKILL.md",
    name: "learn-taste",
    topics: ["taste","craft"],
    description:
      "Turn design corrections from a session into explicit rules, with the reason for each one, in DESIGN.md, a project skill, or a lint check.",
  },
  {
    slug: "figma-3d-transforms",
    user: "figma",
    repo: "mcp-server-guide",
    rawUrl:
      "https://raw.githubusercontent.com/figma/mcp-server-guide/main/skills/figma-3d-transforms/SKILL.md",
    githubUrl:
      "https://github.com/figma/mcp-server-guide/blob/main/skills/figma-3d-transforms/SKILL.md",
    files: ["references/carousels.md", "references/cubes.md"],
    name: "figma-3d-transforms",
    topics: ["3d","visual","tooling"],
    description:
      "Add depth, perspective, tilt, isometric, and parallax transforms in Figma when a flat 2D rotation is not enough.",
  },
  {
    slug: "game-dev-character-model",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/game-development/game-dev-character-model/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/game-development/game-dev-character-model/SKILL.md",
    name: "game-dev-character-model",
    topics: ["3d","visual"],
    description:
      "Design an original game or web character and deliver it as a textured, rigged GLB in a lit three.js viewer.",
  },
  {
    slug: "improve-threejs",
    user: "millionco",
    repo: "react-doctor",
    rawUrl:
      "https://raw.githubusercontent.com/millionco/react-doctor/main/skills/improve-threejs/SKILL.md",
    githubUrl:
      "https://github.com/millionco/react-doctor/blob/main/skills/improve-threejs/SKILL.md",
    name: "improve-threejs",
    topics: ["threejs","performance","3d"],
    description:
      "Audit Three.js and React Three Fiber scenes for frame cost, GPU leaks, scene-graph mistakes, and visual defects such as z-fighting or a wrong color space.",
  },
  {
    slug: "performance",
    user: "millionco",
    repo: "react-doctor",
    rawUrl:
      "https://raw.githubusercontent.com/millionco/react-doctor/main/skills/performance/SKILL.md",
    githubUrl:
      "https://github.com/millionco/react-doctor/blob/main/skills/performance/SKILL.md",
    name: "performance",
    topics: ["performance","frontend"],
    description:
      "Diagnose slow React interactions with traces, render outlines, and long-animation-frame timing, then compare before and after.",
  },
  {
    slug: "balise-affinity",
    user: "mrstev3n",
    repo: "balise-skills",
    rawUrl:
      "https://raw.githubusercontent.com/mrstev3n/balise-skills/main/skills/balise-affinity/SKILL.md",
    githubUrl:
      "https://github.com/mrstev3n/balise-skills/blob/main/skills/balise-affinity/SKILL.md",
    files: ["references/affinity-decision-matrix.md", "references/affinity-mental-model.md"],
    name: "balise-affinity",
    topics: ["visual","tooling"],
    description:
      "Audit Affinity documents: object choices, text modes, non-destructive edits, overlays, and production setup.",
  },
  {
    slug: "balise-affinity-mcp",
    user: "mrstev3n",
    repo: "balise-skills",
    rawUrl:
      "https://raw.githubusercontent.com/mrstev3n/balise-skills/main/skills/balise-affinity-mcp/SKILL.md",
    githubUrl:
      "https://github.com/mrstev3n/balise-skills/blob/main/skills/balise-affinity-mcp/SKILL.md",
    files: ["references/affinity-concepts-and-nuances.md", "references/affinity-js-patterns.md"],
    name: "balise-affinity-mcp",
    topics: ["tooling","visual"],
    description:
      "Edit the open Affinity document through the Affinity MCP: layers, geometry, type, fills, exports, and a visual check.",
  },
  {
    slug: "balise-brand-naming",
    user: "mrstev3n",
    repo: "balise-skills",
    rawUrl:
      "https://raw.githubusercontent.com/mrstev3n/balise-skills/main/skills/balise-brand-naming/SKILL.md",
    githubUrl:
      "https://github.com/mrstev3n/balise-skills/blob/main/skills/balise-brand-naming/SKILL.md",
    files: ["references/evaluation-et-disponibilite.md", "references/fondations-de-marque.md", "references/structure-du-livrable.md", "references/territoires-de-naming.md"],
    name: "balise-brand-naming",
    topics: ["craft","visual"],
    description:
      "Turn a fuzzy brand idea into a reasoned exploration of the name and the territory around it.",
  },
  {
    slug: "balise-content-test",
    user: "mrstev3n",
    repo: "balise-skills",
    rawUrl:
      "https://raw.githubusercontent.com/mrstev3n/balise-skills/main/figma-skills/balise-content-test/SKILL.md",
    githubUrl:
      "https://github.com/mrstev3n/balise-skills/blob/main/figma-skills/balise-content-test/SKILL.md",
    name: "balise-content-test",
    topics: ["craft","interaction"],
    description:
      "Stress-test Figma screens with long text, missing values, localization, RTL, large type, and awkward media.",
  },
  {
    slug: "balise-design-system",
    user: "mrstev3n",
    repo: "balise-skills",
    rawUrl:
      "https://raw.githubusercontent.com/mrstev3n/balise-skills/main/skills/balise-design-system/SKILL.md",
    githubUrl:
      "https://github.com/mrstev3n/balise-skills/blob/main/skills/balise-design-system/SKILL.md",
    files: ["references/audits-and-pilots.md", "references/color-and-typography.md", "references/components-and-patterns.md", "references/consumption-and-learning.md", "references/deliverable-templates.md", "references/figma-to-code.md", "references/framework-adoption.md", "references/governance-and-maturity.md", "references/implementation-pipelines.md", "references/naming-and-source-authority.md", "references/saas-structures.md", "references/strategy-and-scope.md", "references/style-dictionary.md", "references/token-architecture.md"],
    name: "balise-design-system",
    topics: ["systems","visual"],
    description:
      "Shape a design system from Figma into code: tokens, themes, type scales, color ramps, and component patterns.",
  },
  {
    slug: "balise-handoff",
    user: "mrstev3n",
    repo: "balise-skills",
    rawUrl:
      "https://raw.githubusercontent.com/mrstev3n/balise-skills/main/figma-skills/balise-handoff/SKILL.md",
    githubUrl:
      "https://github.com/mrstev3n/balise-skills/blob/main/figma-skills/balise-handoff/SKILL.md",
    name: "balise-handoff",
    topics: ["systems","frontend"],
    description:
      "Prepare Figma screens and flows for implementation, with scope, source of truth, open decisions, and acceptance criteria.",
  },
  {
    slug: "balise-idea",
    user: "mrstev3n",
    repo: "balise-skills",
    rawUrl:
      "https://raw.githubusercontent.com/mrstev3n/balise-skills/main/figma-skills/balise-idea/SKILL.md",
    githubUrl:
      "https://github.com/mrstev3n/balise-skills/blob/main/figma-skills/balise-idea/SKILL.md",
    name: "balise-idea",
    topics: ["craft","visual"],
    description:
      "Keep an exportable visual trace of opportunities, experiments, and decisions without treating the canvas as the source of truth.",
  },
  {
    slug: "balise-motion-graphic",
    user: "mrstev3n",
    repo: "balise-skills",
    rawUrl:
      "https://raw.githubusercontent.com/mrstev3n/balise-skills/main/skills/balise-motion-graphic/SKILL.md",
    githubUrl:
      "https://github.com/mrstev3n/balise-skills/blob/main/skills/balise-motion-graphic/SKILL.md",
    files: ["references/asset-acquisition.md", "references/asset-strategy.md", "references/engine-routing.md", "references/export-and-codecs.md", "references/intake-and-formats.md", "references/kinetic-typography.md", "references/motion-quality-and-lessons.md", "references/reference-research.md", "references/sound-and-delivery.md"],
    name: "balise-motion-graphic",
    topics: ["motion","video"],
    description:
      "Direct rendered motion graphics from brief to export: brand motion, titles, kinetic type, explainers, and loops.",
  },
  {
    slug: "balise-trustworthy-flows",
    user: "mrstev3n",
    repo: "balise-skills",
    rawUrl:
      "https://raw.githubusercontent.com/mrstev3n/balise-skills/main/figma-skills/balise-trustworthy-flows/SKILL.md",
    githubUrl:
      "https://github.com/mrstev3n/balise-skills/blob/main/figma-skills/balise-trustworthy-flows/SKILL.md",
    name: "balise-trustworthy-flows",
    topics: ["interaction","craft"],
    description:
      "Review consequential Figma flows such as consent, pricing, cancellation, and destructive actions for uneven or unclear choices.",
  },
  {
    slug: "balise-ui-states",
    user: "mrstev3n",
    repo: "balise-skills",
    rawUrl:
      "https://raw.githubusercontent.com/mrstev3n/balise-skills/main/figma-skills/balise-ui-states/SKILL.md",
    githubUrl:
      "https://github.com/mrstev3n/balise-skills/blob/main/figma-skills/balise-ui-states/SKILL.md",
    name: "balise-ui-states",
    topics: ["interaction","craft"],
    description:
      "Fill in missing UI states for Figma screens: empty, loading, success, error, offline, permission, and recovery.",
  },
  {
    slug: "balise-visual-references",
    user: "mrstev3n",
    repo: "balise-skills",
    rawUrl:
      "https://raw.githubusercontent.com/mrstev3n/balise-skills/main/figma-skills/balise-visual-references/SKILL.md",
    githubUrl:
      "https://github.com/mrstev3n/balise-skills/blob/main/figma-skills/balise-visual-references/SKILL.md",
    name: "balise-visual-references",
    topics: ["visual","taste"],
    description:
      "Collect visual references and turn them into original design principles for Figma work.",
  },
  {
    slug: "balise-webmotion",
    user: "mrstev3n",
    repo: "balise-skills",
    rawUrl:
      "https://raw.githubusercontent.com/mrstev3n/balise-skills/main/skills/balise-webmotion/SKILL.md",
    githubUrl:
      "https://github.com/mrstev3n/balise-skills/blob/main/skills/balise-webmotion/SKILL.md",
    files: ["references/asset-acquisition.md", "references/autonomous-production.md", "references/easter-eggs.md", "references/micro-interactions.md", "references/quality-rubric.md", "references/research-method.md", "references/source-strategy.md"],
    name: "balise-webmotion",
    topics: ["motion","interaction"],
    description:
      "Research and build web motion: scroll stories, page transitions, micro-interactions, and short motion prototypes.",
  },
  {
    slug: "alignment",
    user: "raphaelsalaja",
    repo: "skill",
    rawUrl:
      "https://raw.githubusercontent.com/raphaelsalaja/skill/main/skills/alignment/SKILL.md",
    githubUrl:
      "https://github.com/raphaelsalaja/skill/blob/main/skills/alignment/SKILL.md",
    name: "alignment",
    topics: ["visual","craft"],
    description:
      "Measure a live page for edges, gaps, centering, and radii that miss by a pixel or two, then judge visual weight.",
  },
  {
    slug: "audit",
    user: "raphaelsalaja",
    repo: "skill",
    rawUrl:
      "https://raw.githubusercontent.com/raphaelsalaja/skill/main/skills/audit/SKILL.md",
    githubUrl:
      "https://github.com/raphaelsalaja/skill/blob/main/skills/audit/SKILL.md",
    name: "audit",
    topics: ["craft","systems"],
    description:
      "Review a change against this interface collection and return one ranked report.",
  },
  {
    slug: "avatar",
    user: "raphaelsalaja",
    repo: "skill",
    rawUrl:
      "https://raw.githubusercontent.com/raphaelsalaja/skill/main/skills/avatar/SKILL.md",
    githubUrl:
      "https://github.com/raphaelsalaja/skill/blob/main/skills/avatar/SKILL.md",
    name: "avatar",
    topics: ["motion","visual"],
    description:
      "Draw an object as a flat character with capsule eyes and animate glance, blink, breath, pointer follow, and sleep.",
  },
  {
    slug: "color",
    user: "raphaelsalaja",
    repo: "skill",
    rawUrl:
      "https://raw.githubusercontent.com/raphaelsalaja/skill/main/skills/color/SKILL.md",
    githubUrl:
      "https://github.com/raphaelsalaja/skill/blob/main/skills/color/SKILL.md",
    name: "color",
    topics: ["color","accessibility"],
    description:
      "Keep text and control contrast at exact ratios, route color through role tokens, and give dark mode its own palette.",
  },
  {
    slug: "copy",
    user: "raphaelsalaja",
    repo: "skill",
    rawUrl:
      "https://raw.githubusercontent.com/raphaelsalaja/skill/main/skills/copy/SKILL.md",
    githubUrl:
      "https://github.com/raphaelsalaja/skill/blob/main/skills/copy/SKILL.md",
    name: "copy",
    topics: ["craft","typography"],
    description:
      "Write short, plain interface labels with one-line descriptions.",
  },
  {
    slug: "deconstruct",
    user: "raphaelsalaja",
    repo: "skill",
    rawUrl:
      "https://raw.githubusercontent.com/raphaelsalaja/skill/main/skills/deconstruct/SKILL.md",
    githubUrl:
      "https://github.com/raphaelsalaja/skill/blob/main/skills/deconstruct/SKILL.md",
    name: "deconstruct",
    topics: ["motion","interaction"],
    description:
      "Break an animation into a state machine and a scrubbable timeline of every property.",
  },
  {
    slug: "defaults",
    user: "raphaelsalaja",
    repo: "skill",
    rawUrl:
      "https://raw.githubusercontent.com/raphaelsalaja/skill/main/skills/defaults/SKILL.md",
    githubUrl:
      "https://github.com/raphaelsalaja/skill/blob/main/skills/defaults/SKILL.md",
    name: "defaults",
    topics: ["systems","craft"],
    description:
      "Apply house defaults for scroll edges, surfaces, type, sound, focus, forms, loading, hotkeys, and dialogs.",
  },
  {
    slug: "frames",
    user: "raphaelsalaja",
    repo: "skill",
    rawUrl:
      "https://raw.githubusercontent.com/raphaelsalaja/skill/main/skills/frames/SKILL.md",
    githubUrl:
      "https://github.com/raphaelsalaja/skill/blob/main/skills/frames/SKILL.md",
    name: "frames",
    topics: ["performance","motion"],
    description:
      "Trace one interaction on a throttled CPU, name what drops frames, and prove the fix with a second trace.",
  },
  {
    slug: "gather",
    user: "raphaelsalaja",
    repo: "skill",
    rawUrl:
      "https://raw.githubusercontent.com/raphaelsalaja/skill/main/skills/gather/SKILL.md",
    githubUrl:
      "https://github.com/raphaelsalaja/skill/blob/main/skills/gather/SKILL.md",
    name: "gather",
    topics: ["visual","taste"],
    description:
      "Collect the user's saved references and chosen sites onto one board before a design is built.",
  },
  {
    slug: "icons",
    user: "raphaelsalaja",
    repo: "skill",
    rawUrl:
      "https://raw.githubusercontent.com/raphaelsalaja/skill/main/skills/icons/SKILL.md",
    githubUrl:
      "https://github.com/raphaelsalaja/skill/blob/main/skills/icons/SKILL.md",
    name: "icons",
    topics: ["visual","craft"],
    description:
      "Draw missing icons in the set's existing style, built so they can morph, and show the set on one sheet.",
  },
  {
    slug: "keyboard",
    user: "raphaelsalaja",
    repo: "skill",
    rawUrl:
      "https://raw.githubusercontent.com/raphaelsalaja/skill/main/skills/keyboard/SKILL.md",
    githubUrl:
      "https://github.com/raphaelsalaja/skill/blob/main/skills/keyboard/SKILL.md",
    name: "keyboard",
    topics: ["accessibility","interaction"],
    description:
      "Walk a live page with the keyboard only and report controls that cannot be reached, seen, or operated.",
  },
  {
    slug: "lab",
    user: "raphaelsalaja",
    repo: "skill",
    rawUrl:
      "https://raw.githubusercontent.com/raphaelsalaja/skill/main/skills/lab/SKILL.md",
    githubUrl:
      "https://github.com/raphaelsalaja/skill/blob/main/skills/lab/SKILL.md",
    name: "lab",
    topics: ["systems","frontend"],
    description:
      "Build a temporary page that shows every variant and state of real components, each linked to its source.",
  },
  {
    slug: "match",
    user: "raphaelsalaja",
    repo: "skill",
    rawUrl:
      "https://raw.githubusercontent.com/raphaelsalaja/skill/main/skills/match/SKILL.md",
    githubUrl:
      "https://github.com/raphaelsalaja/skill/blob/main/skills/match/SKILL.md",
    name: "match",
    topics: ["visual","craft"],
    description:
      "Rebuild a named reference from its real source and computed values, then compare the two side by side.",
  },
  {
    slug: "motion",
    user: "raphaelsalaja",
    repo: "skill",
    rawUrl:
      "https://raw.githubusercontent.com/raphaelsalaja/skill/main/skills/motion/SKILL.md",
    githubUrl:
      "https://github.com/raphaelsalaja/skill/blob/main/skills/motion/SKILL.md",
    name: "motion",
    topics: ["motion"],
    description:
      "Apply house motion: what animates, easing, duration, springs, gestures, exits, motion blur, and reduced motion.",
  },
  {
    slug: "prototype",
    user: "raphaelsalaja",
    repo: "skill",
    rawUrl:
      "https://raw.githubusercontent.com/raphaelsalaja/skill/main/skills/prototype/SKILL.md",
    githubUrl:
      "https://github.com/raphaelsalaja/skill/blob/main/skills/prototype/SKILL.md",
    name: "prototype",
    topics: ["interaction","craft"],
    description:
      "Build several labelled variants of one idea on a single page so a direction can be chosen.",
  },
  {
    slug: "restraint",
    user: "raphaelsalaja",
    repo: "skill",
    rawUrl:
      "https://raw.githubusercontent.com/raphaelsalaja/skill/main/skills/restraint/SKILL.md",
    githubUrl:
      "https://github.com/raphaelsalaja/skill/blob/main/skills/restraint/SKILL.md",
    name: "restraint",
    topics: ["craft","taste"],
    description:
      "Ship the smallest thing that does the job and remove what nobody asked for.",
  },
  {
    slug: "sketchbook",
    user: "raphaelsalaja",
    repo: "skill",
    rawUrl:
      "https://raw.githubusercontent.com/raphaelsalaja/skill/main/skills/sketchbook/SKILL.md",
    githubUrl:
      "https://github.com/raphaelsalaja/skill/blob/main/skills/sketchbook/SKILL.md",
    name: "sketchbook",
    topics: ["interaction","taste"],
    description:
      "Generate a daily batch of interaction experiments in the project's stack as live tiles to keep or discard.",
  },
  {
    slug: "viewports",
    user: "raphaelsalaja",
    repo: "skill",
    rawUrl:
      "https://raw.githubusercontent.com/raphaelsalaja/skill/main/skills/viewports/SKILL.md",
    githubUrl:
      "https://github.com/raphaelsalaja/skill/blob/main/skills/viewports/SKILL.md",
    name: "viewports",
    topics: ["visual","frontend"],
    description:
      "Render a page at each width, breakpoint edge, a short landscape phone, and 200% text, then report overflow and clipping.",
  },
  {
    slug: "create-api",
    user: "redongreen",
    repo: "uSpec",
    rawUrl:
      "https://raw.githubusercontent.com/redongreen/uSpec/main/skills/create-api/SKILL.md",
    githubUrl:
      "https://github.com/redongreen/uSpec/blob/main/skills/create-api/SKILL.md",
    name: "create-api",
    topics: ["systems","frontend"],
    description:
      "Write a component API spec: properties, values, defaults, and configuration examples.",
  },
  {
    slug: "create-color",
    user: "redongreen",
    repo: "uSpec",
    rawUrl:
      "https://raw.githubusercontent.com/redongreen/uSpec/main/skills/create-color/SKILL.md",
    githubUrl:
      "https://github.com/redongreen/uSpec/blob/main/skills/create-color/SKILL.md",
    name: "create-color",
    topics: ["color","systems"],
    description:
      "Map a component's UI elements to color tokens in a color annotation spec.",
  },
  {
    slug: "create-component-md",
    user: "redongreen",
    repo: "uSpec",
    rawUrl:
      "https://raw.githubusercontent.com/redongreen/uSpec/main/skills/create-component-md/SKILL.md",
    githubUrl:
      "https://github.com/redongreen/uSpec/blob/main/skills/create-component-md/SKILL.md",
    name: "create-component-md",
    topics: ["systems","frontend"],
    description:
      "Produce a component spec from a Figma extract, covering API, structure, color, and screen-reader behavior.",
  },
  {
    slug: "create-motion",
    user: "redongreen",
    repo: "uSpec",
    rawUrl:
      "https://raw.githubusercontent.com/redongreen/uSpec/main/skills/create-motion/SKILL.md",
    githubUrl:
      "https://github.com/redongreen/uSpec/blob/main/skills/create-motion/SKILL.md",
    name: "create-motion",
    topics: ["motion","systems"],
    description:
      "Write motion specs from timeline data: what animates and which properties change.",
  },
  {
    slug: "create-property",
    user: "redongreen",
    repo: "uSpec",
    rawUrl:
      "https://raw.githubusercontent.com/redongreen/uSpec/main/skills/create-property/SKILL.md",
    githubUrl:
      "https://github.com/redongreen/uSpec/blob/main/skills/create-property/SKILL.md",
    name: "create-property",
    topics: ["systems","visual"],
    description:
      "Annotate each configurable property axis in Figma with component instance previews.",
  },
  {
    slug: "create-structure",
    user: "redongreen",
    repo: "uSpec",
    rawUrl:
      "https://raw.githubusercontent.com/redongreen/uSpec/main/skills/create-structure/SKILL.md",
    githubUrl:
      "https://github.com/redongreen/uSpec/blob/main/skills/create-structure/SKILL.md",
    name: "create-structure",
    topics: ["systems","visual"],
    description:
      "Document component dimensions, spacing, and padding across density, size, and shape variants.",
  },
  {
    slug: "extract-api",
    user: "redongreen",
    repo: "uSpec",
    rawUrl:
      "https://raw.githubusercontent.com/redongreen/uSpec/main/skills/extract-api/SKILL.md",
    githubUrl:
      "https://github.com/redongreen/uSpec/blob/main/skills/extract-api/SKILL.md",
    name: "extract-api",
    topics: ["systems","frontend"],
    description:
      "Read a component's properties and sub-components from a uSpec extract and write the normalized API JSON.",
  },
  {
    slug: "extract-color",
    user: "redongreen",
    repo: "uSpec",
    rawUrl:
      "https://raw.githubusercontent.com/redongreen/uSpec/main/skills/extract-color/SKILL.md",
    githubUrl:
      "https://github.com/redongreen/uSpec/blob/main/skills/extract-color/SKILL.md",
    name: "extract-color",
    topics: ["color","systems"],
    description:
      "Read a component's color-token mapping from a uSpec extract and write the normalized color JSON.",
  },
  {
    slug: "extract-structure",
    user: "redongreen",
    repo: "uSpec",
    rawUrl:
      "https://raw.githubusercontent.com/redongreen/uSpec/main/skills/extract-structure/SKILL.md",
    githubUrl:
      "https://github.com/redongreen/uSpec/blob/main/skills/extract-structure/SKILL.md",
    name: "extract-structure",
    topics: ["systems","visual"],
    description:
      "Read variant axes, dimensions, and slots from a uSpec extract and write the normalized structure JSON.",
  },
  {
    slug: "extract-voice",
    user: "redongreen",
    repo: "uSpec",
    rawUrl:
      "https://raw.githubusercontent.com/redongreen/uSpec/main/skills/extract-voice/SKILL.md",
    githubUrl:
      "https://github.com/redongreen/uSpec/blob/main/skills/extract-voice/SKILL.md",
    name: "extract-voice",
    topics: ["accessibility","systems"],
    description:
      "Read focus order and screen-reader behavior from a uSpec extract and write the normalized accessibility JSON.",
  },
  {
    slug: "svelte-core-bestpractices",
    user: "sveltejs",
    repo: "ai-tools",
    rawUrl:
      "https://raw.githubusercontent.com/sveltejs/ai-tools/main/packages/opencode/skills/svelte-core-bestpractices/SKILL.md",
    githubUrl:
      "https://github.com/sveltejs/ai-tools/blob/main/packages/opencode/skills/svelte-core-bestpractices/SKILL.md",
    files: ["references/attach.md", "references/await-expressions.md", "references/bind.md", "references/each.md", "references/hydratable.md", "references/inspect.md", "references/render.md", "references/snippet.md", "references/svelte-reactivity.md"],
    name: "svelte-core-bestpractices",
    topics: ["frameworks","frontend"],
    description:
      "Write fast, modern Svelte: reactivity, events, styling, and library integration.",
  },
  {
    slug: "composition-patterns",
    user: "vercel-labs",
    repo: "agent-skills",
    rawUrl:
      "https://raw.githubusercontent.com/vercel-labs/agent-skills/main/skills/composition-patterns/SKILL.md",
    githubUrl:
      "https://github.com/vercel-labs/agent-skills/blob/main/skills/composition-patterns/SKILL.md",
    name: "vercel-composition-patterns",
    topics: ["frontend","architecture"],
    description:
      "Refactor React components with composition patterns that stay understandable as the UI grows.",
  },
  {
    slug: "react-native-skills",
    user: "vercel-labs",
    repo: "agent-skills",
    rawUrl:
      "https://raw.githubusercontent.com/vercel-labs/agent-skills/main/skills/react-native-skills/SKILL.md",
    githubUrl:
      "https://github.com/vercel-labs/agent-skills/blob/main/skills/react-native-skills/SKILL.md",
    name: "vercel-react-native-skills",
    topics: ["react-native","performance"],
    description:
      "Apply React Native and Expo practices for performant mobile UI.",
  },
  {
    slug: "react-view-transitions",
    user: "vercel-labs",
    repo: "agent-skills",
    rawUrl:
      "https://raw.githubusercontent.com/vercel-labs/agent-skills/main/skills/react-view-transitions/SKILL.md",
    githubUrl:
      "https://github.com/vercel-labs/agent-skills/blob/main/skills/react-view-transitions/SKILL.md",
    files: ["references/css-recipes.md", "references/implementation.md", "references/nextjs.md", "references/patterns.md", "references/troubleshooting.md"],
    name: "vercel-react-view-transitions",
    topics: ["motion","frontend"],
    description:
      "Animate route changes, shared elements, and enter/exit with React's View Transition API.",
  },
  {
    slug: "next-bundle-optimizer",
    user: "vercel",
    repo: "next.js",
    rawUrl:
      "https://raw.githubusercontent.com/vercel/next.js/canary/skills/next-bundle-optimizer/SKILL.md",
    githubUrl:
      "https://github.com/vercel/next.js/blob/canary/skills/next-bundle-optimizer/SKILL.md",
    files: ["references/client-dependencies.md", "references/fix-patterns.md", "references/graph-methods.md"],
    name: "next-bundle-optimizer",
    topics: ["nextjs","performance"],
    description:
      "Audit and reduce the JavaScript a Next.js route sends on first load.",
  },
  {
    slug: "next-partial-prefetching-adoption",
    user: "vercel",
    repo: "next.js",
    rawUrl:
      "https://raw.githubusercontent.com/vercel/next.js/canary/skills/next-partial-prefetching-adoption/SKILL.md",
    githubUrl:
      "https://github.com/vercel/next.js/blob/canary/skills/next-partial-prefetching-adoption/SKILL.md",
    name: "next-partial-prefetching-adoption",
    topics: ["nextjs","performance"],
    description:
      "Turn on Partial Prefetching in a Next.js app and work through the adoption.",
  },
  {
    slug: "next-partial-prefetching-optimizer",
    user: "vercel",
    repo: "next.js",
    rawUrl:
      "https://raw.githubusercontent.com/vercel/next.js/canary/skills/next-partial-prefetching-optimizer/SKILL.md",
    githubUrl:
      "https://github.com/vercel/next.js/blob/canary/skills/next-partial-prefetching-optimizer/SKILL.md",
    name: "next-partial-prefetching-optimizer",
    topics: ["nextjs","performance"],
    description:
      "Trim what a Next.js client navigation prefetches before the click.",
  },
  {
    slug: "accessibility-compliance",
    user: "wshobson",
    repo: "agents",
    rawUrl:
      "https://raw.githubusercontent.com/wshobson/agents/main/plugins/ui-design/skills/accessibility-compliance/SKILL.md",
    githubUrl:
      "https://github.com/wshobson/agents/blob/main/plugins/ui-design/skills/accessibility-compliance/SKILL.md",
    files: ["references/aria-patterns.md", "references/details.md", "references/mobile-accessibility.md", "references/wcag-guidelines.md"],
    name: "accessibility-compliance",
    topics: ["accessibility"],
    description:
      "Build WCAG 2.2 interfaces with inclusive patterns, ARIA, and assistive-technology support.",
  },
  {
    slug: "brand-landingpage",
    user: "wshobson",
    repo: "agents",
    rawUrl:
      "https://raw.githubusercontent.com/wshobson/agents/main/plugins/brand-landingpage/skills/brand-landingpage/SKILL.md",
    githubUrl:
      "https://github.com/wshobson/agents/blob/main/plugins/brand-landingpage/skills/brand-landingpage/SKILL.md",
    files: ["references/interview-framework.md", "references/state-and-pitfalls.md", "references/stitch-architecture.md"],
    name: "brand-landingpage",
    topics: ["visual","craft"],
    description:
      "Design a landing page from a brand-identity interview: color, type, and the page structure.",
  },
  {
    slug: "design-system-patterns",
    user: "wshobson",
    repo: "agents",
    rawUrl:
      "https://raw.githubusercontent.com/wshobson/agents/main/plugins/ui-design/skills/design-system-patterns/SKILL.md",
    githubUrl:
      "https://github.com/wshobson/agents/blob/main/plugins/ui-design/skills/design-system-patterns/SKILL.md",
    files: ["references/component-architecture.md", "references/design-tokens.md", "references/details.md", "references/theming-architecture.md"],
    name: "design-system-patterns",
    topics: ["systems","visual"],
    description:
      "Build a design system with tokens, theming, and component architecture.",
  },
  {
    slug: "mobile-android-design",
    user: "wshobson",
    repo: "agents",
    rawUrl:
      "https://raw.githubusercontent.com/wshobson/agents/main/plugins/ui-design/skills/mobile-android-design/SKILL.md",
    githubUrl:
      "https://github.com/wshobson/agents/blob/main/plugins/ui-design/skills/mobile-android-design/SKILL.md",
    files: ["references/android-navigation.md", "references/compose-components.md", "references/details.md", "references/material3-theming.md"],
    name: "mobile-android-design",
    topics: ["visual","frontend"],
    description:
      "Design native Android UI with Material Design 3 and Jetpack Compose patterns.",
  },
  {
    slug: "mobile-ios-design",
    user: "wshobson",
    repo: "agents",
    rawUrl:
      "https://raw.githubusercontent.com/wshobson/agents/main/plugins/ui-design/skills/mobile-ios-design/SKILL.md",
    githubUrl:
      "https://github.com/wshobson/agents/blob/main/plugins/ui-design/skills/mobile-ios-design/SKILL.md",
    files: ["references/hig-patterns.md", "references/ios-navigation.md", "references/swiftui-components.md"],
    name: "mobile-ios-design",
    topics: ["swiftui","visual"],
    description:
      "Design native iOS UI with the Human Interface Guidelines and SwiftUI patterns.",
  },
  {
    slug: "react-native-design",
    user: "wshobson",
    repo: "agents",
    rawUrl:
      "https://raw.githubusercontent.com/wshobson/agents/main/plugins/ui-design/skills/react-native-design/SKILL.md",
    githubUrl:
      "https://github.com/wshobson/agents/blob/main/plugins/ui-design/skills/react-native-design/SKILL.md",
    files: ["references/details.md", "references/navigation-patterns.md", "references/reanimated-patterns.md", "references/styling-patterns.md"],
    name: "react-native-design",
    topics: ["react-native","motion"],
    description:
      "Style React Native screens, navigation, and Reanimated motion.",
  },
  {
    slug: "responsive-design",
    user: "wshobson",
    repo: "agents",
    rawUrl:
      "https://raw.githubusercontent.com/wshobson/agents/main/plugins/ui-design/skills/responsive-design/SKILL.md",
    githubUrl:
      "https://github.com/wshobson/agents/blob/main/plugins/ui-design/skills/responsive-design/SKILL.md",
    files: ["references/breakpoint-strategies.md", "references/container-queries.md", "references/details.md", "references/fluid-layouts.md"],
    name: "responsive-design",
    topics: ["visual","frontend"],
    description:
      "Build adaptive layouts with container queries, fluid type, CSS Grid, and mobile-first breakpoints.",
  },
  {
    slug: "screen-reader-testing",
    user: "wshobson",
    repo: "agents",
    rawUrl:
      "https://raw.githubusercontent.com/wshobson/agents/main/plugins/accessibility-compliance/skills/screen-reader-testing/SKILL.md",
    githubUrl:
      "https://github.com/wshobson/agents/blob/main/plugins/accessibility-compliance/skills/screen-reader-testing/SKILL.md",
    files: ["references/jaws-talkback.md", "references/nvda.md", "references/voiceover-ios.md", "references/voiceover.md"],
    name: "screen-reader-testing",
    topics: ["accessibility","testing"],
    description:
      "Test a web UI with VoiceOver, NVDA, and JAWS.",
  },
  {
    slug: "tailwind-design-system",
    user: "wshobson",
    repo: "agents",
    rawUrl:
      "https://raw.githubusercontent.com/wshobson/agents/main/plugins/frontend-mobile-development/skills/tailwind-design-system/SKILL.md",
    githubUrl:
      "https://github.com/wshobson/agents/blob/main/plugins/frontend-mobile-development/skills/tailwind-design-system/SKILL.md",
    files: ["references/advanced-patterns.md", "references/details.md"],
    name: "tailwind-design-system",
    topics: ["systems","frontend"],
    description:
      "Build a Tailwind CSS v4 design system with tokens, components, and responsive patterns.",
  },
  {
    slug: "visual-design-foundations",
    user: "wshobson",
    repo: "agents",
    rawUrl:
      "https://raw.githubusercontent.com/wshobson/agents/main/plugins/ui-design/skills/visual-design-foundations/SKILL.md",
    githubUrl:
      "https://github.com/wshobson/agents/blob/main/plugins/ui-design/skills/visual-design-foundations/SKILL.md",
    files: ["references/color-systems.md", "references/spacing-iconography.md", "references/typography-systems.md"],
    name: "visual-design-foundations",
    topics: ["visual","typography","color"],
    description:
      "Apply type, color, spacing, and iconography so a visual system stays consistent.",
  },
  {
    slug: "visual-edit-precision",
    user: "wshobson",
    repo: "agents",
    rawUrl:
      "https://raw.githubusercontent.com/wshobson/agents/main/plugins/skill-forge-essentials/skills/visual-edit-precision/SKILL.md",
    githubUrl:
      "https://github.com/wshobson/agents/blob/main/plugins/skill-forge-essentials/skills/visual-edit-precision/SKILL.md",
    name: "visual-edit-precision",
    topics: ["craft","visual"],
    description:
      "Make UI edits against the visual on screen, keeping spacing, alignment, and hierarchy exact.",
  },
  {
    slug: "web-component-design",
    user: "wshobson",
    repo: "agents",
    rawUrl:
      "https://raw.githubusercontent.com/wshobson/agents/main/plugins/ui-design/skills/web-component-design/SKILL.md",
    githubUrl:
      "https://github.com/wshobson/agents/blob/main/plugins/ui-design/skills/web-component-design/SKILL.md",
    files: ["references/accessibility-patterns.md", "references/component-patterns.md", "references/css-styling-approaches.md"],
    name: "web-component-design",
    topics: ["frontend","systems"],
    description:
      "Design reusable React, Vue, and Svelte components, including composition and component APIs.",
  },
  {
    slug: "device-frames",
    user: "ibelick",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/ibelick/skills/main/skills/device-frames/SKILL.md",
    githubUrl:
      "https://github.com/ibelick/skills/blob/main/skills/device-frames/SKILL.md",
    name: "device-frames",
    topics: ["visual", "frontend", "video"],
    description:
      "Create device-framed screenshots, product images, videos, or live UI mockups for phones, tablets, watches, laptops, monitors, and browsers.",
  },
  {
    slug: "3d-construction-sequence",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/3d/3d-construction-sequence/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/3d/3d-construction-sequence/SKILL.md",
    name: "3d-construction-sequence",
    topics: ["3d","motion","threejs"],
    description:
      "Animate a Three.js building or machine assembling from a structural wireframe into finished solids.",
  },
  {
    slug: "3d-harbour-water",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/3d/3d-harbour-water/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/3d/3d-harbour-water/SKILL.md",
    name: "3d-harbour-water",
    topics: ["3d","visual","threejs"],
    description:
      "Build sheltered waterfronts in Three.js with depth-aware reflections, rain rings, and boats that ride the swell.",
  },
  {
    slug: "3d-kasumidera-ultra-realism",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/3d/3d-kasumidera-ultra-realism/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/3d/3d-kasumidera-ultra-realism/SKILL.md",
    files: ["references/creator-steering.md", "references/director-prompts.md", "references/frame-credits.md", "references/generation-prompts.md", "references/play-and-deliver.md", "references/scene-recipes.md"],
    name: "3d-kasumidera-ultra-realism",
    topics: ["3d","visual","threejs"],
    description:
      "Art-direct walkable Three.js environments in a painterly ultra-real style, with weathered architecture and volumetric light.",
  },
  {
    slug: "3d-modular-buildings",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/3d/3d-modular-buildings/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/3d/3d-modular-buildings/SKILL.md",
    name: "3d-modular-buildings",
    topics: ["3d","visual","threejs"],
    description:
      "Model human-scale buildings for a real-time street or waterfront, readable from a distant approach and a walk-up camera.",
  },
  {
    slug: "3d-survey-scan",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/3d/3d-survey-scan/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/3d/3d-survey-scan/SKILL.md",
    name: "3d-survey-scan",
    topics: ["3d","motion","threejs"],
    description:
      "Add a replayable survey pulse that traces mesh edges across architecture, terrain, or water while the scene stays live.",
  },
  {
    slug: "build-3d-character-selector",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/game-development/build-3d-character-selector/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/game-development/build-3d-character-selector/SKILL.md",
    files: ["references/character-production.md"],
    name: "build-3d-character-selector",
    topics: ["3d","interaction"],
    description:
      "Prepare textured character GLBs and build a full-body selection screen with rotation, lighting, and animated swaps.",
  },
  {
    slug: "build-lens-raindrops",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/game-development/build-lens-raindrops/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/game-development/build-lens-raindrops/SKILL.md",
    name: "build-lens-raindrops",
    topics: ["3d","visual"],
    description:
      "Add camera-space raindrops and windshield beads that bend the live scene.",
  },
  {
    slug: "build-point-cloud-scan",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/game-development/build-point-cloud-scan/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/game-development/build-point-cloud-scan/SKILL.md",
    name: "build-point-cloud-scan",
    topics: ["3d","motion","threejs"],
    description:
      "Animate a 3D scan from real mesh topology, with dots and wireframe traveling across the surface before it resolves.",
  },
  {
    slug: "build-ultra-realistic-game-interiors",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/game-development/build-ultra-realistic-game-interiors/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/game-development/build-ultra-realistic-game-interiors/SKILL.md",
    files: ["references/gameplay.md", "references/prompts-and-review.md", "references/rendering.md"],
    name: "build-ultra-realistic-game-interiors",
    topics: ["3d","visual","threejs"],
    description:
      "Build walkable photoreal interiors in Three.js that hold up when the camera moves.",
  },
  {
    slug: "compose-a-woodland-landing-page",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/compose-a-woodland-landing-page/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/compose-a-woodland-landing-page/SKILL.md",
    name: "compose-a-woodland-landing-page",
    topics: ["visual","craft"],
    description:
      "Compose a botanical landing page as a field guide, alternating editorial spreads, participation cards, and live woodland views.",
  },
  {
    slug: "dither-ascii-ink-hover",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/dither-ascii-ink-hover/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/dither-ascii-ink-hover/SKILL.md",
    name: "dither-ascii-ink-hover",
    topics: ["motion","visual"],
    description:
      "Reveal dither dots and ASCII marks under the pointer on an illustration, using intersecting CSS masks.",
  },
  {
    slug: "forest-floor-specimen",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/3d/forest-floor-specimen/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/3d/forest-floor-specimen/SKILL.md",
    name: "forest-floor-specimen",
    topics: ["3d","visual"],
    description:
      "Model an animated botanical study with fern fronds, a moss cushion, and grounded stones.",
  },
  {
    slug: "generate-ledger-logo-register",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/generate-ledger-logo-register/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/generate-ledger-logo-register/SKILL.md",
    files: ["references/generation-prompt.md"],
    name: "generate-ledger-logo-register",
    topics: ["visual","typography"],
    description:
      "Generate a family of original wordmarks and present them as a printed logo register.",
  },
  {
    slug: "moss-glass-controls",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/ui/moss-glass-controls/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/ui/moss-glass-controls/SKILL.md",
    name: "moss-glass-controls",
    topics: ["visual","interaction"],
    description:
      "Build dark glass action pills and cards with an inset rim and a highlight that travels the edge on hover.",
  },
  {
    slug: "neoclassical-ledger-ui",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/neoclassical-ledger-ui/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/neoclassical-ledger-ui/SKILL.md",
    name: "neoclassical-ledger-ui",
    topics: ["visual","typography"],
    description:
      "Design parchment editorial interfaces with neoclassical paintings, ledger type, and printed rules.",
  },
  {
    slug: "painted-product-showcase",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/painted-product-showcase/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/painted-product-showcase/SKILL.md",
    name: "painted-product-showcase",
    topics: ["visual","interaction"],
    description:
      "Build product demos over painted landscapes, with translucent panels and stateful charts, invoices, or budgets.",
  },
  {
    slug: "perching-butterfly",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/3d/perching-butterfly/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/3d/perching-butterfly/SKILL.md",
    name: "perching-butterfly",
    topics: ["3d","motion"],
    description:
      "Animate a small butterfly that banks in flight, settles on a plant, and takes off when disturbed.",
  },
  {
    slug: "pollen-pointer-trail",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/pollen-pointer-trail/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/pollen-pointer-trail/SKILL.md",
    name: "pollen-pointer-trail",
    topics: ["motion","interaction"],
    description:
      "Emit a sparse trail of airborne pollen from the pointer, with depth drift and short lives.",
  },
  {
    slug: "relight-painted-surfaces",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/3d/relight-painted-surfaces/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/3d/relight-painted-surfaces/SKILL.md",
    name: "relight-painted-surfaces",
    topics: ["visual","interaction"],
    description:
      "Add pointer-driven lighting to a painting or card using depth, normal, and roughness maps.",
  },
  {
    slug: "scroll-mesh-survey",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/scroll-mesh-survey/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/scroll-mesh-survey/SKILL.md",
    name: "scroll-mesh-survey",
    topics: ["motion","3d"],
    description:
      "Scrub a topology scan across a 3D object and its companion editorial figures as the page scrolls.",
  },
  {
    slug: "scroll-scrubbed-object-handoff",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/scroll-scrubbed-object-handoff/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/scroll-scrubbed-object-handoff/SKILL.md",
    name: "scroll-scrubbed-object-handoff",
    topics: ["motion","interaction"],
    description:
      "Choreograph a reversible scroll handoff that splits a held object into pieces and lands them in a second scene.",
  },
  {
    slug: "segmented-field-menu",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/ui/segmented-field-menu/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/ui/segmented-field-menu/SKILL.md",
    name: "segmented-field-menu",
    topics: ["interaction","visual"],
    description:
      "Create a compact icon-and-label navigation dock with a pale selected segment for an editorial page.",
  },
  {
    slug: "sylva-field-guide-layout",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/sylva-field-guide-layout/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/sylva-field-guide-layout/SKILL.md",
    name: "sylva-field-guide-layout",
    topics: ["visual","typography"],
    description:
      "Lay out a botanical editorial UI with vertical rules, diagonal guides, and aligned specimen captions.",
  },
  {
    slug: "woodland-chapter-cameras",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/3d/woodland-chapter-cameras/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/3d/woodland-chapter-cameras/SKILL.md",
    name: "woodland-chapter-cameras",
    topics: ["3d","motion"],
    description:
      "Stage a live valley scene whose camera pose changes across the hero, a story chapter, and the footer.",
  },
  {
    slug: "screens-to-video",
    user: "StewdioAI",
    repo: "blank-page",
    rawUrl:
      "https://raw.githubusercontent.com/StewdioAI/blank-page/main/skills/screens-to-video/SKILL.md",
    githubUrl:
      "https://github.com/StewdioAI/blank-page/blob/main/skills/screens-to-video/SKILL.md",
    files: ["references/channel-notes.md"],
    name: "screens-to-video",
    topics: ["video","motion"],
    description:
      "Make a short launch film for one mobile feature from its screens and a beat-by-beat motion brief.",
  },
  {
    slug: "make-logo",
    user: "arla6ka",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/arla6ka/skills/main/skills/make-logo/SKILL.md",
    githubUrl:
      "https://github.com/arla6ka/skills/blob/main/skills/make-logo/SKILL.md",
    files: ["references/building.md", "references/distance.md", "references/logo-book.md", "references/measuring.md", "references/sources.md"],
    name: "make-logo",
    topics: ["visual","craft"],
    description:
      "Design original logo marks and wordmarks from reference proportions, and deliver a book of directions.",
  },
  {
    slug: "make-motion",
    user: "arla6ka",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/arla6ka/skills/main/skills/make-motion/SKILL.md",
    githubUrl:
      "https://github.com/arla6ka/skills/blob/main/skills/make-motion/SKILL.md",
    files: ["references/motion.md", "references/pipeline.md", "references/review.md", "references/sound.md", "references/story.md", "references/theme.md"],
    name: "make-motion",
    topics: ["motion","video","remotion"],
    description:
      "Script and build a product motion film in Remotion, with music made in code, and deliver an MP4.",
  },
  {
    slug: "charts",
    user: "flornkm",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/flornkm/skills/main/skills/charts/SKILL.md",
    githubUrl:
      "https://github.com/flornkm/skills/blob/main/skills/charts/SKILL.md",
    files: ["references/accessibility.md", "references/architecture.md", "references/chart-types.md", "references/interaction.md", "references/palette.md", "references/responsive-labels.md"],
    name: "charts",
    topics: ["visual","frontend"],
    description:
      "Build custom accessible SVG charts and dashboards in React that stay legible at every width.",
  },
  {
    slug: "better-motion",
    user: "jakubkrehel",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/jakubkrehel/skills/main/skills/better-motion/SKILL.md",
    githubUrl:
      "https://github.com/jakubkrehel/skills/blob/main/skills/better-motion/SKILL.md",
    name: "better-motion",
    topics: ["motion","interaction"],
    description:
      "Decide what should animate and build it with exact duration, easing, scale, and distance.",
  },
  {
    slug: "animate",
    user: "raphaelsalaja",
    repo: "skill",
    rawUrl:
      "https://raw.githubusercontent.com/raphaelsalaja/skill/main/skills/animate/SKILL.md",
    githubUrl:
      "https://github.com/raphaelsalaja/skill/blob/main/skills/animate/SKILL.md",
    name: "animate",
    topics: ["motion","interaction"],
    description:
      "Find where content teleports between states and add the smallest motion that explains each change.",
  },
  {
    slug: "forms",
    user: "raphaelsalaja",
    repo: "skill",
    rawUrl:
      "https://raw.githubusercontent.com/raphaelsalaja/skill/main/skills/forms/SKILL.md",
    githubUrl:
      "https://github.com/raphaelsalaja/skill/blob/main/skills/forms/SKILL.md",
    name: "forms",
    topics: ["interaction","accessibility"],
    description:
      "Build forms that label every field, request the right keyboard, validate on submit, and never ask twice.",
  },
  {
    slug: "iconset",
    user: "raphaelsalaja",
    repo: "skill",
    rawUrl:
      "https://raw.githubusercontent.com/raphaelsalaja/skill/main/skills/iconset/SKILL.md",
    githubUrl:
      "https://github.com/raphaelsalaja/skill/blob/main/skills/iconset/SKILL.md",
    name: "iconset",
    topics: ["visual","craft"],
    description:
      "Redraw an icon library from references, a chosen style, and shared parts.",
  },
  {
    slug: "overlays",
    user: "raphaelsalaja",
    repo: "skill",
    rawUrl:
      "https://raw.githubusercontent.com/raphaelsalaja/skill/main/skills/overlays/SKILL.md",
    githubUrl:
      "https://github.com/raphaelsalaja/skill/blob/main/skills/overlays/SKILL.md",
    name: "overlays",
    topics: ["interaction","frontend"],
    description:
      "Build dialogs, menus, popovers, tooltips, sheets, and toasts on the browser top layer without moving the page.",
  },
  {
    slug: "states",
    user: "raphaelsalaja",
    repo: "skill",
    rawUrl:
      "https://raw.githubusercontent.com/raphaelsalaja/skill/main/skills/states/SKILL.md",
    githubUrl:
      "https://github.com/raphaelsalaja/skill/blob/main/skills/states/SKILL.md",
    name: "states",
    topics: ["interaction","craft"],
    description:
      "Design every state a screen can enter, from first run and empty filters through failures, rollbacks, and stale data.",
  },
  {
    slug: "stress",
    user: "raphaelsalaja",
    repo: "skill",
    rawUrl:
      "https://raw.githubusercontent.com/raphaelsalaja/skill/main/skills/stress/SKILL.md",
    githubUrl:
      "https://github.com/raphaelsalaja/skill/blob/main/skills/stress/SKILL.md",
    name: "stress",
    topics: ["craft","frontend"],
    description:
      "Swap the worst real data into a screen and report every value that breaks the layout.",
  },
  {
    slug: "vitals",
    user: "raphaelsalaja",
    repo: "skill",
    rawUrl:
      "https://raw.githubusercontent.com/raphaelsalaja/skill/main/skills/vitals/SKILL.md",
    githubUrl:
      "https://github.com/raphaelsalaja/skill/blob/main/skills/vitals/SKILL.md",
    name: "vitals",
    topics: ["performance","frontend"],
    description:
      "Record a cold page load on a throttled network and CPU, name what delays paint or shifts layout, and prove the fix.",
  },
  {
    slug: "modern-web-guidance",
    user: "vercel-labs",
    repo: "agent-browser",
    rawUrl:
      "https://raw.githubusercontent.com/vercel-labs/agent-browser/main/skill-data/modern-web-guidance/SKILL.md",
    githubUrl:
      "https://github.com/vercel-labs/agent-browser/blob/main/skill-data/modern-web-guidance/SKILL.md",
    name: "modern-web-guidance",
    topics: ["frontend","accessibility"],
    description:
      "Apply modern web platform guidance, then check the built page for layout shift, reduced motion, color scheme, and dialog focus.",
  },
  {
    slug: "plotter",
    user: "pasqualevitiello",
    repo: "plotter",
    rawUrl:
      "https://raw.githubusercontent.com/pasqualevitiello/plotter/main/skills/plotter/SKILL.md",
    githubUrl:
      "https://github.com/pasqualevitiello/plotter/blob/main/skills/plotter/SKILL.md",
    files: ["references/approved-references.md", "references/catalogue/index.md", "references/direction.md", "references/drafting-standard.md", "references/drawing.md", "references/foundation.md", "references/motion-examples.md", "references/motion.md", "references/standards-background.md", "references/verification-prompt.md", "references/visual-grammar.md"],
    name: "plotter",
    topics: ["visual","craft","motion"],
    description:
      "Draw flat monochrome blueprint illustrations as editable SVG, and animate them with the same construction grammar.",
  },
  {
    slug: "photographing-software",
    user: "ibelick",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/ibelick/skills/main/skills/photographing-software/SKILL.md",
    githubUrl:
      "https://github.com/ibelick/skills/blob/main/skills/photographing-software/SKILL.md",
    name: "photographing-software",
    topics: ["visual", "frontend"],
    description:
      "Create photographic images of software: a website or app on a real-looking laptop, display, tablet, or phone, shot with depth of field, room light, and a legible finish.",
  },  {
    slug: "filming-software",
    user: "ibelick",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/ibelick/skills/main/skills/filming-software/SKILL.md",
    githubUrl:
      "https://github.com/ibelick/skills/blob/main/skills/filming-software/SKILL.md",
    name: "filming-software",
    topics: ["video", "visual", "frontend"],
    description:
      "Make a product film of software: a website or app filmed on a real screen through a real lens, as moving shots joined by hard cuts, rendered frame by frame to MP4.",
  },
  {
    slug: "3d-feature-objects",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/3d/3d-feature-objects/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/3d/3d-feature-objects/SKILL.md",
    name: "3d-feature-objects",
    topics: ["3d","interaction","visual"],
    description:
      "Build a feature grid of small lit 3D objects that turn on hover and ease back into place.",
  },
  {
    slug: "animate-procedural-birds",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/3d/animate-procedural-birds/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/3d/animate-procedural-birds/SKILL.md",
    name: "animate-procedural-birds",
    topics: ["3d","motion","threejs"],
    description:
      "Build a small Three.js bird with folding wings, independent head and tail motion, and grounded toes.",
  },
  {
    slug: "build-retrofuturistic-3d-worlds",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/game-development/build-retrofuturistic-3d-worlds/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/game-development/build-retrofuturistic-3d-worlds/SKILL.md",
    name: "build-retrofuturistic-3d-worlds",
    topics: ["3d","visual","threejs"],
    description:
      "Build a retrofuturistic Three.js district from a road layout, period architecture, wet materials, and lighting.",
  },
  {
    slug: "character-turnaround-sheet",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/game-development/character-turnaround-sheet/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/game-development/character-turnaround-sheet/SKILL.md",
    files: ["references/brief-template.md", "references/checklist.md", "references/model-notes.md", "references/prompts.md"],
    name: "character-turnaround-sheet",
    topics: ["3d","visual"],
    description:
      "Design an original character and the turnaround views an image-to-3D model is built from.",
  },
  {
    slug: "control-camera-lenses",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/3d/control-camera-lenses/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/3d/control-camera-lenses/SKILL.md",
    name: "control-camera-lenses",
    topics: ["3d","motion","threejs"],
    description:
      "Add focal length, subject tracking, and shallow focus to a Three.js camera.",
  },
  {
    slug: "endless-riding-parallax",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/3d/endless-riding-parallax/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/3d/endless-riding-parallax/SKILL.md",
    name: "endless-riding-parallax",
    topics: ["3d","motion"],
    description:
      "Move nearby ground quickly while a distant landscape stays slow, for rides and endless runners.",
  },
  {
    slug: "gradient-border-flashlight",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/gradient-border-flashlight/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/gradient-border-flashlight/SKILL.md",
    name: "gradient-border-flashlight",
    topics: ["interaction","visual"],
    description:
      "Light card surfaces and the nearest stretch of each gradient border as the pointer moves.",
  },
  {
    slug: "hover-particle-dissolve",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/3d/hover-particle-dissolve/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/3d/hover-particle-dissolve/SKILL.md",
    name: "hover-particle-dissolve",
    topics: ["3d","interaction","motion"],
    description:
      "Break a hovered 3D surface into grains around the pointer hit, then reassemble it.",
  },
  {
    slug: "image-to-3d-character",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/game-development/image-to-3d-character/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/game-development/image-to-3d-character/SKILL.md",
    name: "image-to-3d-character",
    topics: ["3d","visual"],
    description:
      "Turn an approved character image into a textured, grounded, rigged character with an idle.",
  },
  {
    slug: "image-to-rigged-character",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/game-development/image-to-rigged-character/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/game-development/image-to-rigged-character/SKILL.md",
    files: ["references/comparison.md", "references/fixes.md", "references/tripo-studio.md"],
    name: "image-to-rigged-character",
    topics: ["3d","motion"],
    description:
      "Turn front and back character views into a textured rig that plays idle, walk, and run.",
  },
  {
    slug: "interactive-topography",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/3d/interactive-topography/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/3d/interactive-topography/SKILL.md",
    name: "interactive-topography",
    topics: ["3d","interaction","visual"],
    description:
      "Draw elevation contours and a raised relief with year changes, hover highlights, and a seismic wave.",
  },
  {
    slug: "light-a-threejs-workspace",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/3d/light-a-threejs-workspace/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/3d/light-a-threejs-workspace/SKILL.md",
    name: "light-a-threejs-workspace",
    topics: ["3d","visual","threejs"],
    description:
      "Build a procedural desk interior with furniture, blinds, and coupled daylight presets.",
  },
  {
    slug: "model-procedural-3d-cars",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/game-development/model-procedural-3d-cars/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/game-development/model-procedural-3d-cars/SKILL.md",
    name: "model-procedural-3d-cars",
    topics: ["3d","visual","threejs"],
    description:
      "Model a playable car fleet in Three.js from front, side, and rear references on one measured chassis.",
  },
  {
    slug: "model-threejs-control-icons",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/3d/model-threejs-control-icons/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/3d/model-threejs-control-icons/SKILL.md",
    name: "model-threejs-control-icons",
    topics: ["3d","visual"],
    description:
      "Model and light small Three.js objects for interface controls and a dense icon atlas.",
  },
  {
    slug: "refract-liquid-glass",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/ui/refract-liquid-glass/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/ui/refract-liquid-glass/SKILL.md",
    name: "refract-liquid-glass",
    topics: ["visual","interaction"],
    description:
      "Build draggable liquid-glass panels that bend a live backdrop through a rounded glass lip.",
  },
  {
    slug: "ride-particles-and-clouds",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/3d/ride-particles-and-clouds/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/3d/ride-particles-and-clouds/SKILL.md",
    name: "ride-particles-and-clouds",
    topics: ["3d","motion"],
    description:
      "Move through pollen, seeds, or rain under 3D clouds tied to the terrain and the light.",
  },
  {
    slug: "scroll-fisheye-dolly-zoom",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/3d/scroll-fisheye-dolly-zoom/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/3d/scroll-fisheye-dolly-zoom/SKILL.md",
    name: "scroll-fisheye-dolly-zoom",
    topics: ["motion","3d"],
    description:
      "Widen a scroll or pinch camera from a normal lens into a mild fisheye while the subject stays framed.",
  },
  {
    slug: "shade-glass-button-press",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/ui/shade-glass-button-press/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/ui/shade-glass-button-press/SKILL.md",
    name: "shade-glass-button-press",
    topics: ["interaction","motion","visual"],
    description:
      "Add a local press and a refractive release wave to a glass button.",
  },
  {
    slug: "what-if",
    user: "Teddarific",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/Teddarific/skills/main/skills/what-if/SKILL.md",
    githubUrl:
      "https://github.com/Teddarific/skills/blob/main/skills/what-if/SKILL.md",
    name: "what-if",
    topics: ["video","interaction"],
    description:
      "Build short looping product-interaction films from the real product and check them from the encoded MP4.",
  },
  {
    slug: "figma-weave-workflows",
    user: "figma",
    repo: "mcp-server-guide",
    rawUrl:
      "https://raw.githubusercontent.com/figma/mcp-server-guide/main/skills-figquery/figma-weave-workflows/SKILL.md",
    githubUrl:
      "https://github.com/figma/mcp-server-guide/blob/main/skills-figquery/figma-weave-workflows/SKILL.md",
    name: "figma-weave-workflows",
    topics: ["tooling","systems"],
    description:
      "Wire a Figma Weave workflow graph with the right nodes, handles, and connections before it is built.",
  },
  {
    slug: "dxe-ui-motion-polish",
    user: "kemiljk",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-ui-motion-polish/SKILL.md",
    githubUrl:
      "https://github.com/kemiljk/skills/blob/main/skills/dxe-ui-motion-polish/SKILL.md",
    name: "dxe-ui-motion-polish",
    topics: ["motion","performance","craft"],
    description:
      "Fix motion that feels cheap or laggy: frequency, easing, duration, scale origins, and interruptible gestures.",
  },
  {
    slug: "remotion-elements",
    user: "remotion-dev",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/remotion-dev/skills/main/skills/remotion-elements/SKILL.md",
    githubUrl:
      "https://github.com/remotion-dev/skills/blob/main/skills/remotion-elements/SKILL.md",
    name: "remotion-elements",
    topics: ["remotion","video"],
    description:
      "Install reusable Remotion elements such as titles, backgrounds, charts, and caption styles.",
  },
  {
    slug: "session-reels",
    user: "ibelick",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/ibelick/skills/main/skills/session-reels/SKILL.md",
    githubUrl:
      "https://github.com/ibelick/skills/blob/main/skills/session-reels/SKILL.md",
    name: "session-reels",
    topics: ["video","visual"],
    description:
      "Turn past coding sessions into a swipeable feed of short visual reels, one session per reel, and export any reel as MP4.",
  },
  {
    slug: "oil-motion-effect",
    user: "oil-oil",
    repo: "oil-ui",
    rawUrl:
      "https://raw.githubusercontent.com/oil-oil/oil-ui/main/skills/oil-motion-effect/SKILL.md",
    githubUrl:
      "https://github.com/oil-oil/oil-ui/blob/main/skills/oil-motion-effect/SKILL.md",
    files: ["references/check.md", "references/coverage.md", "references/feel.md", "references/kit.md", "references/patterns-ai.md", "references/patterns-ambient.md", "references/patterns-card.md", "references/patterns-data.md", "references/patterns-delight.md", "references/patterns-entrance.md", "references/patterns-feedback.md", "references/patterns-form.md", "references/patterns-game.md", "references/patterns-gesture.md", "references/patterns-media.md", "references/patterns-navigation.md", "references/patterns-one-take.md", "references/patterns-page.md", "references/patterns-scroll-story.md", "references/patterns-scroll.md", "references/patterns-text.md", "references/patterns-transition.md", "references/patterns.md", "references/principles.md", "references/stacks.md"],
    name: "oil-motion-effect",
    topics: ["motion","interaction"],
    description:
      "Design and tune interface motion for press, toggles, overlays, page transitions, lists, and scroll, then check the feel frame by frame.",
  },
  {
    slug: "package-my-work",
    user: "raphaelsalaja",
    repo: "skill",
    rawUrl:
      "https://raw.githubusercontent.com/raphaelsalaja/skill/main/skills/package-my-work/SKILL.md",
    githubUrl:
      "https://github.com/raphaelsalaja/skill/blob/main/skills/package-my-work/SKILL.md",
    name: "package-my-work",
    topics: ["video","interaction"],
    description:
      "Record one interaction on a running page as a short clip, framed on the component with a real cursor and one push-in.",
  },
  {
    slug: "product-shot",
    user: "raphaelsalaja",
    repo: "skill",
    rawUrl:
      "https://raw.githubusercontent.com/raphaelsalaja/skill/main/skills/product-shot/SKILL.md",
    githubUrl:
      "https://github.com/raphaelsalaja/skill/blob/main/skills/product-shot/SKILL.md",
    name: "product-shot",
    topics: ["visual","video"],
    description:
      "Turn product screens into launch stills and clips, laid back in 3D with a sharp band through the feature.",
  },
  {
    slug: "animate-3d-construction",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/game-development/animate-3d-construction/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/game-development/animate-3d-construction/SKILL.md",
    name: "animate-3d-construction",
    topics: ["3d","motion"],
    description:
      "Animate a 3D structure assembling through scaffolding and staged reveals until it matches the playable model.",
  },
  {
    slug: "animate-ink-landscapes",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/animate-ink-landscapes/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/animate-ink-landscapes/SKILL.md",
    name: "animate-ink-landscapes",
    topics: ["motion","visual"],
    description:
      "Reveal a landscape drawing in irregular brush passes on scroll, then settle into the finished wash.",
  },
  {
    slug: "design-glass-game-hud",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/game-development/design-glass-game-hud/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/game-development/design-glass-game-hud/SKILL.md",
    name: "design-glass-game-hud",
    topics: ["visual","interaction"],
    description:
      "Design glass toolbars, inspectors, and upgrade menus over moving 3D gameplay without hiding the action.",
  },
  {
    slug: "design-neoclassical-pages",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/design-neoclassical-pages/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/design-neoclassical-pages/SKILL.md",
    name: "design-neoclassical-pages",
    topics: ["visual","typography"],
    description:
      "Turn painted and engraved references into responsive pages with paper surfaces, editorial type, and working controls.",
  },
  {
    slug: "reveal-ink-on-hover",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/reveal-ink-on-hover/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/reveal-ink-on-hover/SKILL.md",
    name: "reveal-ink-on-hover",
    topics: ["interaction","visual"],
    description:
      "Reveal ink under the pointer on a painting or cutout, with a soft brush edge and a keyboard alternative.",
  },
  {
    slug: "site-3d-game-structures",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/game-development/site-3d-game-structures/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/game-development/site-3d-game-structures/SKILL.md",
    name: "site-3d-game-structures",
    topics: ["3d","visual"],
    description:
      "Build placeable houses, walls, and bridges whose visual footprint matches the walkable space.",
  },
  {
    slug: "texture-3d-game-landscapes",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/game-development/texture-3d-game-landscapes/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/game-development/texture-3d-game-landscapes/SKILL.md",
    name: "texture-3d-game-landscapes",
    topics: ["3d","visual"],
    description:
      "Texture navigable terrain with grounded transitions between meadow, gravel, rock, water, and snow.",
  },
  {
    slug: "cool-particles",
    user: "kelvinkn17",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/kelvinkn17/skills/main/skills/cool-particles/SKILL.md",
    githubUrl:
      "https://github.com/kelvinkn17/skills/blob/main/skills/cool-particles/SKILL.md",
    name: "cool-particles",
    topics: ["3d","visual","motion"],
    description:
      "Draw objects, words, and small scenes as glowing 3D dot clouds in WebGL, with palettes, dot styles, and post effects.",
  },
  {
    slug: "dxe-interface-copy",
    user: "kemiljk",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-interface-copy/SKILL.md",
    githubUrl:
      "https://github.com/kemiljk/skills/blob/main/skills/dxe-interface-copy/SKILL.md",
    name: "dxe-interface-copy",
    topics: ["craft","typography"],
    description:
      "Write the words inside an interface so each label, empty state, error, and confirmation says what happened and what to do.",
  },
  {
    slug: "dxe-perceived-performance",
    user: "kemiljk",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-perceived-performance/SKILL.md",
    githubUrl:
      "https://github.com/kemiljk/skills/blob/main/skills/dxe-perceived-performance/SKILL.md",
    name: "dxe-perceived-performance",
    topics: ["performance","interaction"],
    description:
      "Make waits feel honest and short with immediate feedback, loading states, optimistic updates, and a clear failed path.",
  },
  {
    slug: "dxe-visual-hierarchy",
    user: "kemiljk",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-visual-hierarchy/SKILL.md",
    githubUrl:
      "https://github.com/kemiljk/skills/blob/main/skills/dxe-visual-hierarchy/SKILL.md",
    name: "dxe-visual-hierarchy",
    topics: ["visual","craft"],
    description:
      "Decide what someone notices first: scanning order, grouping, type scale, spacing, and emphasis.",
  },
  {
    slug: "next-performance",
    user: "vercel",
    repo: "next.js",
    rawUrl:
      "https://raw.githubusercontent.com/vercel/next.js/canary/skills/next-performance/SKILL.md",
    githubUrl:
      "https://github.com/vercel/next.js/blob/canary/skills/next-performance/SKILL.md",
    name: "next-performance",
    topics: ["nextjs","performance"],
    description:
      "Diagnose a slow Next.js app before changing it: slow routes, heavy client JavaScript, and slow startup or navigation.",
  },
  {
    slug: "generating-styleguide",
    user: "fflurpage",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/fflurpage/skills/main/generating-styleguide/SKILL.md",
    githubUrl:
      "https://github.com/fflurpage/skills/blob/main/generating-styleguide/SKILL.md",
    files: ["references/astro-example.md", "references/ui-and-data.md"],
    name: "generating-styleguide",
    topics: ["systems","visual"],
    description:
      "Generate a styleguide page that shows a project’s real styles and tokens, or install a starter theme when the project has none.",
  },
  {
    slug: "generating-uikit",
    user: "fflurpage",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/fflurpage/skills/main/generating-uikit/SKILL.md",
    githubUrl:
      "https://github.com/fflurpage/skills/blob/main/generating-uikit/SKILL.md",
    files: ["references/presets.md", "references/preview.md"],
    name: "generating-uikit",
    topics: ["systems","frontend"],
    description:
      "Generate a styled component kit and an isolated preview, or document a project's existing components and their real props.",
  },
  {
    slug: "fix-layout-shift",
    user: "emilkowalski",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/emilkowalski/skills/main/skills/fix-layout-shift/SKILL.md",
    githubUrl:
      "https://github.com/emilkowalski/skills/blob/main/skills/fix-layout-shift/SKILL.md",
    name: "fix-layout-shift",
    topics: ["performance","visual"],
    description:
      "Find and fix layout shifts from fonts, images, arriving data, and updates after interaction, on mobile and desktop.",
  },
  {
    slug: "dxe-interrogate-animation",
    user: "kemiljk",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-interrogate-animation/SKILL.md",
    githubUrl:
      "https://github.com/kemiljk/skills/blob/main/skills/dxe-interrogate-animation/SKILL.md",
    name: "dxe-interrogate-animation",
    topics: ["motion","debugging"],
    description:
      "Diagnose a UI animation that flashes, jumps, ghosts, clips, or stalls by inspecting a recording frame by frame.",
  },
  {
    slug: "image-to-code",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/image-to-code/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/image-to-code/SKILL.md",
    name: "image-to-code",
    topics: ["visual","frontend"],
    description:
      "Generate a design image, study it, and implement the page so the built site matches that image.",
  },
  {
    slug: "rig-modular-characters",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/3d/rig-modular-characters/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/3d/rig-modular-characters/SKILL.md",
    name: "rig-modular-characters",
    topics: ["3d","motion"],
    description:
      "Turn a character design into a modular animated 3D character with a control rig, baked hair and cloth, and a Three.js viewer.",
  },
  {
    slug: "extract-taste",
    user: "ibelick",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/ibelick/skills/main/skills/extract-taste/SKILL.md",
    githubUrl:
      "https://github.com/ibelick/skills/blob/main/skills/extract-taste/SKILL.md",
    name: "extract-taste",
    topics: ["taste","visual","craft"],
    description:
      "Turn a website, image, video, or app into a live canvas of its taste: palette, fonts, type scale, signature moment, and key elements in real code.",
  },
  {
    slug: "viewport-audit",
    user: "jakubkrehel",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/jakubkrehel/skills/main/skills/viewport-audit/SKILL.md",
    githubUrl:
      "https://github.com/jakubkrehel/skills/blob/main/skills/viewport-audit/SKILL.md",
    name: "viewport-audit",
    topics: ["visual","frontend"],
    description:
      "Audit an interface at every width from phone to desktop, fix what breaks or looks awkward, and keep annotated before and after screenshots.",
  },
  {
    slug: "accessibility-engineering",
    user: "addyosmani",
    repo: "agent-skills",
    rawUrl:
      "https://raw.githubusercontent.com/addyosmani/agent-skills/main/skills/accessibility-engineering/SKILL.md",
    githubUrl:
      "https://github.com/addyosmani/agent-skills/blob/main/skills/accessibility-engineering/SKILL.md",
    name: "accessibility-engineering",
    topics: ["accessibility","frontend"],
    description:
      "Audit an existing interface for WCAG 2.2 AA and fix the violations that are found.",
  },
  {
    slug: "figma-add-prototyping",
    user: "figma",
    repo: "mcp-server-guide",
    rawUrl:
      "https://raw.githubusercontent.com/figma/mcp-server-guide/main/skills/figma-add-prototyping/SKILL.md",
    githubUrl:
      "https://github.com/figma/mcp-server-guide/blob/main/skills/figma-add-prototyping/SKILL.md",
    name: "figma-add-prototyping",
    topics: ["interaction","systems"],
    description:
      "Create, edit, or remove native Figma prototype interactions, including click-through flows, navigation, and component states.",
  },
  {
    slug: "figma-implement-design",
    user: "openai",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/openai/skills/main/skills/.curated/figma-implement-design/SKILL.md",
    githubUrl:
      "https://github.com/openai/skills/blob/main/skills/.curated/figma-implement-design/SKILL.md",
    name: "figma-implement-design",
    topics: ["frontend","visual"],
    description:
      "Turn a Figma design into production UI code that matches the file.",
  },
  {
    slug: "deslop",
    user: "kemiljk",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/kemiljk/skills/main/routes/deslop/SKILL.md",
    githubUrl:
      "https://github.com/kemiljk/skills/blob/main/routes/deslop/SKILL.md",
    name: "deslop",
    topics: ["craft","taste"],
    description:
      "Remove generic design patterns from an interface.",
  },
  {
    slug: "polish",
    user: "kemiljk",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/kemiljk/skills/main/routes/polish/SKILL.md",
    githubUrl:
      "https://github.com/kemiljk/skills/blob/main/routes/polish/SKILL.md",
    name: "polish",
    topics: ["motion","interaction","craft"],
    description:
      "Refine the layout, motion, and interaction of an existing surface.",
  },
  {
    slug: "critique",
    user: "kemiljk",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/kemiljk/skills/main/routes/critique/SKILL.md",
    githubUrl:
      "https://github.com/kemiljk/skills/blob/main/routes/critique/SKILL.md",
    name: "critique",
    topics: ["visual","taste"],
    description:
      "Critique a design and its implementation against references, and iterate when asked.",
  },
  {
    slug: "shape",
    user: "kemiljk",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/kemiljk/skills/main/routes/shape/SKILL.md",
    githubUrl:
      "https://github.com/kemiljk/skills/blob/main/routes/shape/SKILL.md",
    name: "shape",
    topics: ["visual","taste"],
    description:
      "Define the product direction and visual hierarchy.",
  },
  {
    slug: "system",
    user: "kemiljk",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/kemiljk/skills/main/routes/system/SKILL.md",
    githubUrl:
      "https://github.com/kemiljk/skills/blob/main/routes/system/SKILL.md",
    name: "system",
    topics: ["systems","craft"],
    description:
      "Evolve a shared design-system contract.",
  },
  {
    slug: "portfolio",
    user: "kemiljk",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/kemiljk/skills/main/routes/portfolio/SKILL.md",
    githubUrl:
      "https://github.com/kemiljk/skills/blob/main/routes/portfolio/SKILL.md",
    name: "portfolio",
    topics: ["craft","visual"],
    description:
      "Review a design-engineering portfolio.",
  },
  {
    slug: "align-diagonal-guides",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/align-diagonal-guides/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/align-diagonal-guides/SKILL.md",
    name: "align-diagonal-guides",
    topics: ["visual","craft"],
    description:
      "Align vertical guide lines to responsive content edges and join them with mirrored diagonals and centered outline squares.",
  },
  {
    slug: "create-photo-grid-ripples",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/create-photo-grid-ripples/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/create-photo-grid-ripples/SKILL.md",
    name: "create-photo-grid-ripples",
    topics: ["interaction","visual"],
    description:
      "Give a flat photograph depth with a warped grid, hover highlights, and a tap that scatters dots and refracts the image.",
  },
  {
    slug: "fold-origami-lettering",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/fold-origami-lettering/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/fold-origami-lettering/SKILL.md",
    name: "fold-origami-lettering",
    topics: ["typography","motion"],
    description:
      "Turn a hero title into folded-paper lettering and animate selected facets around real creases.",
  },
  {
    slug: "ink-brush-heading",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/ink-brush-heading/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/ink-brush-heading/SKILL.md",
    name: "ink-brush-heading",
    topics: ["typography","visual"],
    description:
      "Create hand-painted dry-brush ink headings for the web, with transparent brush artwork and accessible HTML text.",
  },
  {
    slug: "light-threejs-backgrounds",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/light-threejs-backgrounds/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/light-threejs-backgrounds/SKILL.md",
    name: "light-threejs-backgrounds",
    topics: ["threejs","visual"],
    description:
      "Build a Three.js background with directional light, atmospheric depth, and restrained pointer parallax while keeping foreground text and controls readable.",
  },
  {
    slug: "paint-ink-on-scroll",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/paint-ink-on-scroll/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/paint-ink-on-scroll/SKILL.md",
    name: "paint-ink-on-scroll",
    topics: ["motion","visual"],
    description:
      "Animate a transparent background drawing as it enters the viewport, with a subject-specific brush path and wet-to-dry ink.",
  },
  {
    slug: "project-scan-ui",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/project-scan-ui/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/project-scan-ui/SKILL.md",
    name: "project-scan-ui",
    topics: ["motion","visual"],
    description:
      "Animate a laser-like scan from a Three.js subject into a glass interface, with a shared reveal edge, motion blur, and a usable held state.",
  },
  {
    slug: "rain-on-controls",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/rain-on-controls/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/rain-on-controls/SKILL.md",
    name: "rain-on-controls",
    topics: ["interaction","visual"],
    description:
      "Make rain hit buttons, pills, and navigation, gather on curved edges, and release as moving drops.",
  },
  {
    slug: "refract-rain-glass",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/refract-rain-glass/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/refract-rain-glass/SKILL.md",
    name: "refract-rain-glass",
    topics: ["visual","craft"],
    description:
      "Build liquid glass buttons and panels over a moving scene, with wet edges, chromatic refraction, press response, and legible labels.",
  },
  {
    slug: "black-liquid-glass",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/ui/black-liquid-glass/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/ui/black-liquid-glass/SKILL.md",
    name: "black-liquid-glass",
    topics: ["visual","craft"],
    description:
      "Build near-black, scene-refracting buttons and popovers over a live WebGL hero, with locally lit borders and viscous ink.",
  },
  {
    slug: "illustration-isometric-v2",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/illustration/illustration-isometric-v2/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/illustration/illustration-isometric-v2/SKILL.md",
    name: "illustration-isometric-v2",
    topics: ["visual","craft"],
    description:
      "Draw isometric technical cutaways of real mechanisms for articles and product explainers, with fine lines and a single working color.",
  },
  {
    slug: "refine-taste",
    user: "ibelick",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/ibelick/skills/main/skills/refine-taste/SKILL.md",
    githubUrl:
      "https://github.com/ibelick/skills/blob/main/skills/refine-taste/SKILL.md",
    name: "refine-taste",
    topics: ["taste","visual","craft"],
    description:
      "Bring a taste canvas closer to its source, one version at a time: compare each piece with the original, fix what differs most, and save it as the next version.",
  },
  {
    slug: "render-depth-snow",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/render-depth-snow/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/render-depth-snow/SKILL.md",
    name: "render-depth-snow",
    topics: ["threejs","visual"],
    description:
      "Build small windblown Three.js snow with optical depth, irregular ice, bokeh, and shutter trails.",
  },
  {
    slug: "relight-windblown-portraits",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/web-design/relight-windblown-portraits/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/relight-windblown-portraits/SKILL.md",
    name: "relight-windblown-portraits",
    topics: ["interaction","visual"],
    description:
      "Relight a transparent portrait on pointer movement and animate windblown strands for an interactive photo hero.",
  },
  {
    slug: "scroll-3d-scene-tour",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/3d/scroll-3d-scene-tour/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/3d/scroll-3d-scene-tour/SKILL.md",
    files: [
      "references/camera-choreography.md",
      "references/chapters-and-ui.md",
      "references/mood-and-dof-transitions.md",
    ],
    name: "scroll-3d-scene-tour",
    topics: ["3d","motion"],
    description:
      "Turn a Three.js scene into a scroll-driven tour, with the camera moving through chapters, shallow focus, and changing light.",
  },
  {
    slug: "slipstream-captions",
    user: "MengTo",
    repo: "Skills",
    rawUrl:
      "https://raw.githubusercontent.com/MengTo/Skills/main/agent-skills/ui/slipstream-captions/SKILL.md",
    githubUrl:
      "https://github.com/MengTo/Skills/blob/main/agent-skills/ui/slipstream-captions/SKILL.md",
    name: "slipstream-captions",
    topics: ["typography","visual"],
    description:
      "Build compact caption UI with a mono label, a clipped dark plate, and a short typewriter reveal.",
  },
  {
    slug: "brand-mark",
    user: "Leonxlnx",
    repo: "taste-skill",
    rawUrl:
      "https://raw.githubusercontent.com/Leonxlnx/taste-skill/main/skills/taste-skill/subskills/brand-mark/SKILL.md",
    githubUrl:
      "https://github.com/Leonxlnx/taste-skill/blob/main/skills/taste-skill/subskills/brand-mark/SKILL.md",
    name: "brand-mark",
    topics: ["visual","craft"],
    description:
      "Construct a one-colour logo, wordmark, lockups, and favicon when a page has no existing identity.",
  },
  {
    slug: "data-picture",
    user: "Leonxlnx",
    repo: "taste-skill",
    rawUrl:
      "https://raw.githubusercontent.com/Leonxlnx/taste-skill/main/skills/taste-skill/subskills/data-picture/SKILL.md",
    githubUrl:
      "https://github.com/Leonxlnx/taste-skill/blob/main/skills/taste-skill/subskills/data-picture/SKILL.md",
    name: "data-picture",
    topics: ["visual","craft"],
    description:
      "Make a page claim visible as a time trace, comparison, range, schedule, or meter.",
  },
  {
    slug: "image-direction",
    user: "Leonxlnx",
    repo: "taste-skill",
    rawUrl:
      "https://raw.githubusercontent.com/Leonxlnx/taste-skill/main/skills/taste-skill/subskills/image-direction/SKILL.md",
    githubUrl:
      "https://github.com/Leonxlnx/taste-skill/blob/main/skills/taste-skill/subskills/image-direction/SKILL.md",
    name: "image-direction",
    topics: ["visual","craft"],
    description:
      "Compose photographs into an editorial sequence when crop, scale, and the relationship between frames matter more than a uniform gallery.",
  },
  {
    slug: "illustrate",
    user: "Leonxlnx",
    repo: "taste-skill",
    rawUrl:
      "https://raw.githubusercontent.com/Leonxlnx/taste-skill/main/skills/taste-skill/subskills/illustrate/SKILL.md",
    githubUrl:
      "https://github.com/Leonxlnx/taste-skill/blob/main/skills/taste-skill/subskills/illustrate/SKILL.md",
    name: "illustrate",
    topics: ["visual","craft"],
    description:
      "Draw a product, its output, or a game world for an illustrated page when suitable artwork is missing.",
  },
  {
    slug: "mascot",
    user: "Leonxlnx",
    repo: "taste-skill",
    rawUrl:
      "https://raw.githubusercontent.com/Leonxlnx/taste-skill/main/skills/taste-skill/subskills/mascot/SKILL.md",
    githubUrl:
      "https://github.com/Leonxlnx/taste-skill/blob/main/skills/taste-skill/subskills/mascot/SKILL.md",
    name: "mascot",
    topics: ["visual","craft"],
    description:
      "Draw an original SVG brand character and a small family of poses for a landing page that needs a recurring guide.",
  },
  {
    slug: "taste-copywriting",
    user: "Leonxlnx",
    repo: "taste-skill",
    rawUrl:
      "https://raw.githubusercontent.com/Leonxlnx/taste-skill/main/skills/taste-copywriting/SKILL.md",
    githubUrl:
      "https://github.com/Leonxlnx/taste-skill/blob/main/skills/taste-copywriting/SKILL.md",
    name: "taste-copywriting",
    topics: ["craft","taste"],
    description:
      "Write or edit website and interface copy in ordinary language, for landing pages, navigation, buttons, forms, errors, and dashboards.",
  },
  {
    slug: "figma-create-design-system-rules",
    user: "openai",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/openai/skills/main/skills/.curated/figma-create-design-system-rules/SKILL.md",
    githubUrl:
      "https://github.com/openai/skills/blob/main/skills/.curated/figma-create-design-system-rules/SKILL.md",
    files: ["references/rule-template.md"],
    name: "figma-create-design-system-rules",
    topics: ["systems","frontend"],
    description:
      "Generate design-system rules for a codebase so Figma-to-code work follows the project's own conventions.",
  },
  {
    slug: "voiceover",
    user: "AccessLint",
    repo: "claude-marketplace",
    rawUrl:
      "https://raw.githubusercontent.com/AccessLint/claude-marketplace/main/plugins/screen-reader-lab/skills/voiceover/SKILL.md",
    githubUrl:
      "https://github.com/AccessLint/claude-marketplace/blob/main/plugins/screen-reader-lab/skills/voiceover/SKILL.md",
    name: "voiceover",
    topics: ["accessibility","testing"],
    description:
      "Run a VoiceOver pass in Safari: read the cursor, check announcements, browse the rotor, and test controls.",
  },
  {
    slug: "oil-ux",
    user: "oil-oil",
    repo: "oil-ui",
    rawUrl:
      "https://raw.githubusercontent.com/oil-oil/oil-ui/main/skills/oil-ux/SKILL.md",
    githubUrl:
      "https://github.com/oil-oil/oil-ui/blob/main/skills/oil-ux/SKILL.md",
    name: "oil-ux",
    topics: ["interaction","craft"],
    description:
      "Settle the flow of a web, admin, or mobile app before the interface is built: the fewest decisions, and how to continue after an error or interruption.",
  },
  {
    slug: "dxe-ui-research",
    user: "kemiljk",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-ui-research/SKILL.md",
    githubUrl:
      "https://github.com/kemiljk/skills/blob/main/skills/dxe-ui-research/SKILL.md",
    name: "dxe-ui-research",
    topics: ["interaction","craft"],
    description:
      "Research how other products handle a UI pattern, flow, or design decision, then recommend what fits this project.",
  },
  {
    slug: "design-qe",
    user: "bencium",
    repo: "bencium-marketplace",
    rawUrl:
      "https://raw.githubusercontent.com/bencium/bencium-marketplace/main/design-qe/skills/design-qe/SKILL.md",
    githubUrl:
      "https://github.com/bencium/bencium-marketplace/blob/main/design-qe/skills/design-qe/SKILL.md",
    files: [
      "references/browser-adapters.md",
      "references/judgement-template.md",
    ],
    name: "design-qe",
    topics: ["testing","systems","visual"],
    description:
      "Check a rendered page against its design tokens, and find overflow, clipped text, and sideways scrolling at each screen size.",
  },
  {
    slug: "ui-research",
    user: "emilkowalski",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/emilkowalski/skills/main/skills/ui-research/SKILL.md",
    githubUrl:
      "https://github.com/emilkowalski/skills/blob/main/skills/ui-research/SKILL.md",
    name: "ui-research",
    topics: ["interaction","craft"],
    description:
      "Research a UI question before building: open the products and components that solve it best, measure states, keyboard, motion, and copy, and turn that into one recommendation.",
  },
  {
    slug: "context-dev-taste",
    user: "context-dot-dev",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/context-dot-dev/skills/main/skills/context-dev-taste/SKILL.md",
    githubUrl:
      "https://github.com/context-dot-dev/skills/blob/main/skills/context-dev-taste/SKILL.md",
    name: "context-dev-taste",
    topics: ["taste", "visual", "typography", "color"],
    description:
      "Give your coding agent taste from real websites: screenshots, logos, fonts, colors, and component CSS from any site, written into a structured DESIGN.md.",
  },
  {
    slug: "transitions-ds",
    user: "Jakubantalik",
    repo: "transitions.dev",
    rawUrl:
      "https://raw.githubusercontent.com/Jakubantalik/transitions.dev/main/skills/transitions-ds/SKILL.md",
    githubUrl:
      "https://github.com/Jakubantalik/transitions.dev/blob/main/skills/transitions-ds/SKILL.md",
    files: [
      "_adapters.md",
      "_motion-rules.md",
      "_related.md",
      "_state-matrix.md",
      "recipes/actions/button-loading.md",
      "recipes/actions/button-press.md",
      "recipes/actions/copy-to-clipboard.md",
      "recipes/actions/icon-swap.md",
      "recipes/actions/text-states-swap.md",
      "recipes/data/card-resize.md",
      "recipes/data/chips.md",
      "recipes/data/number-pop-in.md",
      "recipes/data/number-subtle-change.md",
      "recipes/data/rows.md",
      "recipes/data/table-sort.md",
      "recipes/data/text-swap-soft.md",
      "recipes/feedback/badge.md",
      "recipes/feedback/matrix-loader.md",
      "recipes/feedback/progress.md",
      "recipes/feedback/shimmer-text.md",
      "recipes/feedback/skeleton.md",
      "recipes/feedback/spinner.md",
      "recipes/feedback/streaming-text.md",
      "recipes/inputs/checkbox.md",
      "recipes/inputs/date-picker.md",
      "recipes/inputs/dropzone.md",
      "recipes/inputs/error-shake.md",
      "recipes/inputs/floating-label.md",
      "recipes/inputs/focus-ring.md",
      "recipes/inputs/radio.md",
      "recipes/inputs/rating.md",
      "recipes/inputs/switch.md",
      "recipes/navigation/accordion.md",
      "recipes/navigation/carousel.md",
      "recipes/navigation/page-side-by-side.md",
      "recipes/navigation/pagination.md",
      "recipes/navigation/sidebar-collapse.md",
      "recipes/navigation/stepper.md",
      "recipes/navigation/tabs.md",
      "recipes/overlays/dialog.md",
      "recipes/overlays/dropdown.md",
      "recipes/overlays/sheet.md",
      "recipes/overlays/toast-stack.md",
      "recipes/overlays/toast.md",
      "recipes/overlays/tooltip.md",
    ],
    name: "transitions-ds",
    topics: ["motion","systems","interaction"],
    description:
      "Add motion to design-system components: state recipes, motion tokens, and adapters for Radix, shadcn/ui, and other component libraries.",
  },
  {
    slug: "find-references",
    user: "ibelick",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/ibelick/skills/main/skills/find-references/SKILL.md",
    githubUrl:
      "https://github.com/ibelick/skills/blob/main/skills/find-references/SKILL.md",
    name: "find-references",
    topics: ["taste","visual","craft"],
    description:
      "Search references for an image, site, or brief and place each one, linked to its source, on a canvas.",
  },
  {
    slug: "threejs-audio",
    user: "cloudai-x",
    repo: "threejs-skills",
    rawUrl:
      "https://raw.githubusercontent.com/CloudAI-X/threejs-skills/main/skills/threejs-audio/SKILL.md",
    githubUrl:
      "https://github.com/CloudAI-X/threejs-skills/blob/main/skills/threejs-audio/SKILL.md",
    name: "threejs-audio",
    topics: ["threejs","frontend"],
    description:
      "Add sound to a Three.js scene: music, positional audio, fades, and audio-reactive visuals.",
  },
  {
    slug: "threejs-exporters",
    user: "cloudai-x",
    repo: "threejs-skills",
    rawUrl:
      "https://raw.githubusercontent.com/CloudAI-X/threejs-skills/main/skills/threejs-exporters/SKILL.md",
    githubUrl:
      "https://github.com/CloudAI-X/threejs-skills/blob/main/skills/threejs-exporters/SKILL.md",
    name: "threejs-exporters",
    topics: ["threejs","frontend"],
    description:
      "Save Three.js content from the browser as glTF, STL, USDZ, OBJ, PLY, or a screenshot.",
  },
  {
    slug: "threejs-labels",
    user: "cloudai-x",
    repo: "threejs-skills",
    rawUrl:
      "https://raw.githubusercontent.com/CloudAI-X/threejs-skills/main/skills/threejs-labels/SKILL.md",
    githubUrl:
      "https://github.com/CloudAI-X/threejs-skills/blob/main/skills/threejs-labels/SKILL.md",
    name: "threejs-labels",
    topics: ["threejs","frontend"],
    description:
      "Add labels, tooltips, and HTML overlays to a Three.js scene, including clicks and cleanup.",
  },
  {
    slug: "threejs-physics",
    user: "cloudai-x",
    repo: "threejs-skills",
    rawUrl:
      "https://raw.githubusercontent.com/CloudAI-X/threejs-skills/main/skills/threejs-physics/SKILL.md",
    githubUrl:
      "https://github.com/CloudAI-X/threejs-skills/blob/main/skills/threejs-physics/SKILL.md",
    name: "threejs-physics",
    topics: ["threejs","interaction"],
    description:
      "Add Rapier physics to a Three.js scene: bodies, colliders, collisions, ray casts, and character movement.",
  },
  {
    slug: "threejs-webxr",
    user: "cloudai-x",
    repo: "threejs-skills",
    rawUrl:
      "https://raw.githubusercontent.com/CloudAI-X/threejs-skills/main/skills/threejs-webxr/SKILL.md",
    githubUrl:
      "https://github.com/CloudAI-X/threejs-skills/blob/main/skills/threejs-webxr/SKILL.md",
    name: "threejs-webxr",
    topics: ["threejs","interaction"],
    description:
      "Build VR and AR in Three.js with WebXR: headsets, controllers, hands, teleporting, and surface placement.",
  },
  {
    slug: "balise-no-slop",
    user: "mrstev3n",
    repo: "balise-skills",
    rawUrl:
      "https://raw.githubusercontent.com/mrstev3n/balise-skills/main/figma-skills/balise-no-slop/SKILL.md",
    githubUrl:
      "https://github.com/mrstev3n/balise-skills/blob/main/figma-skills/balise-no-slop/SKILL.md",
    name: "balise-no-slop",
    topics: ["visual","craft","taste"],
    description:
      "Prevent and correct generic choices in Figma interfaces, posters, slides, and motion while keeping the original intent and design system.",
  },
  {
    slug: "architect",
    user: "cursor",
    repo: "plugins",
    rawUrl:
      "https://raw.githubusercontent.com/cursor/plugins/main/pstack/skills/architect/SKILL.md",
    githubUrl:
      "https://github.com/cursor/plugins/blob/main/pstack/skills/architect/SKILL.md",
    name: "architect",
    topics: ["architecture","code-quality"],
    description:
      "Sketch types, signatures, and module structure before code, then stay with the implementation as it fills in.",
  },
  {
    slug: "arena",
    user: "cursor",
    repo: "plugins",
    rawUrl:
      "https://raw.githubusercontent.com/cursor/plugins/main/pstack/skills/arena/SKILL.md",
    githubUrl:
      "https://github.com/cursor/plugins/blob/main/pstack/skills/arena/SKILL.md",
    name: "arena",
    topics: ["code-quality","tooling"],
    description:
      "Run several parallel attempts at the same task, pick a base, and graft the strongest parts of the others into it.",
  },
  {
    slug: "automate-me",
    user: "cursor",
    repo: "plugins",
    rawUrl:
      "https://raw.githubusercontent.com/cursor/plugins/main/pstack/skills/automate-me/SKILL.md",
    githubUrl:
      "https://github.com/cursor/plugins/blob/main/pstack/skills/automate-me/SKILL.md",
    name: "automate-me",
    topics: ["tooling","craft"],
    description:
      "Turn a person's preferences and working style into a skill that agents can follow.",
  },
  {
    slug: "benchmark-checklist",
    user: "cursor",
    repo: "plugins",
    rawUrl:
      "https://raw.githubusercontent.com/cursor/plugins/main/pstack/skills/benchmark-checklist/SKILL.md",
    githubUrl:
      "https://github.com/cursor/plugins/blob/main/pstack/skills/benchmark-checklist/SKILL.md",
    name: "benchmark-checklist",
    topics: ["performance","testing"],
    description:
      "Check a performance measurement before reporting it: limiter, tuning, errors, repeatability, and whether the work actually happened.",
  },
  {
    slug: "blast-radius",
    user: "cursor",
    repo: "plugins",
    rawUrl:
      "https://raw.githubusercontent.com/cursor/plugins/main/pstack/skills/blast-radius/SKILL.md",
    githubUrl:
      "https://github.com/cursor/plugins/blob/main/pstack/skills/blast-radius/SKILL.md",
    name: "blast-radius",
    topics: ["testing","architecture"],
    description:
      "Find what a change could break beyond the diff, and prove the fact that makes it safe by running real code.",
  },
  {
    slug: "bro",
    user: "cursor",
    repo: "plugins",
    rawUrl:
      "https://raw.githubusercontent.com/cursor/plugins/main/pstack/skills/bro/SKILL.md",
    githubUrl:
      "https://github.com/cursor/plugins/blob/main/pstack/skills/bro/SKILL.md",
    name: "bro",
    topics: ["craft","tooling"],
    description:
      "Restate the last message in plain language, with no jargon.",
  },
  {
    slug: "correct",
    user: "cursor",
    repo: "plugins",
    rawUrl:
      "https://raw.githubusercontent.com/cursor/plugins/main/pstack/skills/correct/SKILL.md",
    githubUrl:
      "https://github.com/cursor/plugins/blob/main/pstack/skills/correct/SKILL.md",
    name: "correct",
    topics: ["code-quality","architecture"],
    description:
      "Find mistakes agents keep repeating in a repo and make each one impossible, starting with architecture, then types, lints, and tests.",
  },
  {
    slug: "create-formal-verification-skill",
    user: "cursor",
    repo: "plugins",
    rawUrl:
      "https://raw.githubusercontent.com/cursor/plugins/main/pstack/skills/create-formal-verification-skill/SKILL.md",
    githubUrl:
      "https://github.com/cursor/plugins/blob/main/pstack/skills/create-formal-verification-skill/SKILL.md",
    name: "create-formal-verification-skill",
    topics: ["testing","tooling"],
    description:
      "Generate a project skill that formally verifies the code where a bug costs the most and tests reach the least.",
  },
  {
    slug: "create-verification-skill",
    user: "cursor",
    repo: "plugins",
    rawUrl:
      "https://raw.githubusercontent.com/cursor/plugins/main/pstack/skills/create-verification-skill/SKILL.md",
    githubUrl:
      "https://github.com/cursor/plugins/blob/main/pstack/skills/create-verification-skill/SKILL.md",
    files: [
      "references/feature-map-example/README.md",
      "references/feature-map-example/create-note.md",
      "references/feature-map-example/search.md",
    ],
    name: "create-verification-skill",
    topics: ["testing","tooling"],
    description:
      "Generate a project skill that drives the app the way a user does, on any language, framework, or platform.",
  },
  {
    slug: "figure-it-out",
    user: "cursor",
    repo: "plugins",
    rawUrl:
      "https://raw.githubusercontent.com/cursor/plugins/main/pstack/skills/figure-it-out/SKILL.md",
    githubUrl:
      "https://github.com/cursor/plugins/blob/main/pstack/skills/figure-it-out/SKILL.md",
    name: "figure-it-out",
    topics: ["architecture","tooling"],
    description:
      "Design an auditable playbook for a large migration or multi-part change when no narrower playbook fits.",
  },
  {
    slug: "how",
    user: "cursor",
    repo: "plugins",
    rawUrl:
      "https://raw.githubusercontent.com/cursor/plugins/main/pstack/skills/how/SKILL.md",
    githubUrl:
      "https://github.com/cursor/plugins/blob/main/pstack/skills/how/SKILL.md",
    name: "how",
    topics: ["architecture","tooling"],
    description:
      "Explain how a piece of code works, including where it should live and which layer owns it.",
  },
  {
    slug: "in-your-own-words",
    user: "cursor",
    repo: "plugins",
    rawUrl:
      "https://raw.githubusercontent.com/cursor/plugins/main/pstack/skills/in-your-own-words/SKILL.md",
    githubUrl:
      "https://github.com/cursor/plugins/blob/main/pstack/skills/in-your-own-words/SKILL.md",
    name: "in-your-own-words",
    topics: ["craft","tooling"],
    description:
      "Restate the user's goals and the problem they are trying to solve.",
  },
  {
    slug: "interrogate",
    user: "cursor",
    repo: "plugins",
    rawUrl:
      "https://raw.githubusercontent.com/cursor/plugins/main/pstack/skills/interrogate/SKILL.md",
    githubUrl:
      "https://github.com/cursor/plugins/blob/main/pstack/skills/interrogate/SKILL.md",
    name: "interrogate",
    topics: ["code-quality","testing"],
    description:
      "Stress-test a change or design with adversarial review, and keep only the findings that hold up.",
  },
  {
    slug: "ketchup-video",
    user: "cursor",
    repo: "plugins",
    rawUrl:
      "https://raw.githubusercontent.com/cursor/plugins/main/pstack/skills/ketchup-video/SKILL.md",
    githubUrl:
      "https://github.com/cursor/plugins/blob/main/pstack/skills/ketchup-video/SKILL.md",
    name: "ketchup-video",
    topics: ["tooling","video"],
    description:
      "Catch the user up with a short subtitled video of slides, plus the decisions still waiting on them.",
  },
  {
    slug: "ketchup",
    user: "cursor",
    repo: "plugins",
    rawUrl:
      "https://raw.githubusercontent.com/cursor/plugins/main/pstack/skills/ketchup/SKILL.md",
    githubUrl:
      "https://github.com/cursor/plugins/blob/main/pstack/skills/ketchup/SKILL.md",
    name: "ketchup",
    topics: ["tooling","craft"],
    description:
      "Catch the user up on what changed in the chat, and list every item waiting on them.",
  },
  {
    slug: "maintain-formal-verification-skill",
    user: "cursor",
    repo: "plugins",
    rawUrl:
      "https://raw.githubusercontent.com/cursor/plugins/main/pstack/skills/maintain-formal-verification-skill/SKILL.md",
    githubUrl:
      "https://github.com/cursor/plugins/blob/main/pstack/skills/maintain-formal-verification-skill/SKILL.md",
    name: "maintain-formal-verification-skill",
    topics: ["testing","tooling"],
    description:
      "Bring a project's formal verification back in line with the code after the code changes.",
  },
  {
    slug: "maintain-verification-skill",
    user: "cursor",
    repo: "plugins",
    rawUrl:
      "https://raw.githubusercontent.com/cursor/plugins/main/pstack/skills/maintain-verification-skill/SKILL.md",
    githubUrl:
      "https://github.com/cursor/plugins/blob/main/pstack/skills/maintain-verification-skill/SKILL.md",
    name: "maintain-verification-skill",
    topics: ["testing","tooling"],
    description:
      "Keep a project's verification skill and feature map honest by driving every feature and correcting what drifted.",
  },
  {
    slug: "make-bot-ui",
    user: "cursor",
    repo: "plugins",
    rawUrl:
      "https://raw.githubusercontent.com/cursor/plugins/main/pstack/skills/make-bot-ui/SKILL.md",
    githubUrl:
      "https://github.com/cursor/plugins/blob/main/pstack/skills/make-bot-ui/SKILL.md",
    name: "make-bot-ui",
    topics: ["frontend","tooling"],
    description:
      "Build a page, dashboard, or buttons that wake a bot over a webhook.",
  },
  {
    slug: "no-comments",
    user: "cursor",
    repo: "plugins",
    rawUrl:
      "https://raw.githubusercontent.com/cursor/plugins/main/pstack/skills/no-comments/SKILL.md",
    githubUrl:
      "https://github.com/cursor/plugins/blob/main/pstack/skills/no-comments/SKILL.md",
    name: "no-comments",
    topics: ["code-quality","craft"],
    description:
      "Review comments, fix the accepted findings, and encode claimed constraints in the code.",
  },
  {
    slug: "no-prose",
    user: "cursor",
    repo: "plugins",
    rawUrl:
      "https://raw.githubusercontent.com/cursor/plugins/main/pstack/skills/no-prose/SKILL.md",
    githubUrl:
      "https://github.com/cursor/plugins/blob/main/pstack/skills/no-prose/SKILL.md",
    name: "no-prose",
    topics: ["code-quality","craft"],
    description:
      "Replace enforceable rules in agent-facing prose with code, types, lints, and tests, then prune the rest.",
  },
  {
    slug: "poteto-help",
    user: "cursor",
    repo: "plugins",
    rawUrl:
      "https://raw.githubusercontent.com/cursor/plugins/main/pstack/skills/poteto-help/SKILL.md",
    githubUrl:
      "https://github.com/cursor/plugins/blob/main/pstack/skills/poteto-help/SKILL.md",
    files: [
      "references/prompting.md",
      "references/recipes.md",
    ],
    name: "poteto-help",
    topics: ["tooling"],
    description:
      "Guide setup and help pick the pstack skill, playbook, or principle for a task.",
  },
  {
    slug: "poteto-mode",
    user: "cursor",
    repo: "plugins",
    rawUrl:
      "https://raw.githubusercontent.com/cursor/plugins/main/pstack/skills/poteto-mode/SKILL.md",
    githubUrl:
      "https://github.com/cursor/plugins/blob/main/pstack/skills/poteto-mode/SKILL.md",
    files: [
      "playbooks/authoring-a-skill.md",
      "playbooks/autonomous-run.md",
      "playbooks/autopilot-full.md",
      "playbooks/autopilot-stack.md",
      "playbooks/babysit.md",
      "playbooks/bug-fix.md",
      "playbooks/eval.md",
      "playbooks/feature.md",
      "playbooks/hillclimb.md",
      "playbooks/investigation.md",
      "playbooks/multi-phase-plan.md",
      "playbooks/opening-a-pr.md",
      "playbooks/pause-safely.md",
      "playbooks/perf-issue.md",
      "playbooks/prototype.md",
      "playbooks/refactoring.md",
      "playbooks/runtime-forensics.md",
      "playbooks/session-pickup.md",
      "playbooks/shipping.md",
      "playbooks/trace-forensics.md",
      "playbooks/visual-parity.md",
      "playbooks/worktree-cleanup.md",
      "references/bugbot-triage.md",
      "worker.md",
    ],
    name: "poteto-mode",
    topics: ["tooling","craft"],
    description:
      "Work in a concise, verified style: deliberate subagents, plain prose, and simple code.",
  },
  {
    slug: "principle-attack-the-premise",
    user: "cursor",
    repo: "plugins",
    rawUrl:
      "https://raw.githubusercontent.com/cursor/plugins/main/pstack/skills/principle-attack-the-premise/SKILL.md",
    githubUrl:
      "https://github.com/cursor/plugins/blob/main/pstack/skills/principle-attack-the-premise/SKILL.md",
    name: "principle-attack-the-premise",
    topics: ["architecture","debugging"],
    description:
      "When several fixes that share one premise fail the same check, write the premise down and test it before trying another fix.",
  },
  {
    slug: "principle-boundary-discipline",
    user: "cursor",
    repo: "plugins",
    rawUrl:
      "https://raw.githubusercontent.com/cursor/plugins/main/pstack/skills/principle-boundary-discipline/SKILL.md",
    githubUrl:
      "https://github.com/cursor/plugins/blob/main/pstack/skills/principle-boundary-discipline/SKILL.md",
    name: "principle-boundary-discipline",
    topics: ["architecture","code-quality"],
    description:
      "Keep validation and error handling at system boundaries, and keep business logic in pure functions.",
  },
  {
    slug: "principle-build-the-lever",
    user: "cursor",
    repo: "plugins",
    rawUrl:
      "https://raw.githubusercontent.com/cursor/plugins/main/pstack/skills/principle-build-the-lever/SKILL.md",
    githubUrl:
      "https://github.com/cursor/plugins/blob/main/pstack/skills/principle-build-the-lever/SKILL.md",
    name: "principle-build-the-lever",
    topics: ["tooling","architecture"],
    description:
      "For non-trivial work, build the tool that does it or proves it instead of working by hand.",
  },
  {
    slug: "principle-encode-lessons-in-structure",
    user: "cursor",
    repo: "plugins",
    rawUrl:
      "https://raw.githubusercontent.com/cursor/plugins/main/pstack/skills/principle-encode-lessons-in-structure/SKILL.md",
    githubUrl:
      "https://github.com/cursor/plugins/blob/main/pstack/skills/principle-encode-lessons-in-structure/SKILL.md",
    name: "principle-encode-lessons-in-structure",
    topics: ["code-quality","tooling"],
    description:
      "When the same correction shows up twice, encode it as a lint, type, check, or script instead of more instructions.",
  },
  {
    slug: "principle-exhaust-the-design-space",
    user: "cursor",
    repo: "plugins",
    rawUrl:
      "https://raw.githubusercontent.com/cursor/plugins/main/pstack/skills/principle-exhaust-the-design-space/SKILL.md",
    githubUrl:
      "https://github.com/cursor/plugins/blob/main/pstack/skills/principle-exhaust-the-design-space/SKILL.md",
    name: "principle-exhaust-the-design-space",
    topics: ["interaction","visual"],
    description:
      "When a UI interaction or architecture choice has no precedent, build two or three prototypes and compare them before committing.",
  },
  {
    slug: "principle-experience-first",
    user: "cursor",
    repo: "plugins",
    rawUrl:
      "https://raw.githubusercontent.com/cursor/plugins/main/pstack/skills/principle-experience-first/SKILL.md",
    githubUrl:
      "https://github.com/cursor/plugins/blob/main/pstack/skills/principle-experience-first/SKILL.md",
    name: "principle-experience-first",
    topics: ["interaction","taste"],
    description:
      "When product or UX tradeoffs come up, choose the user's experience over implementation convenience.",
  },
  {
    slug: "principle-explain-the-number",
    user: "cursor",
    repo: "plugins",
    rawUrl:
      "https://raw.githubusercontent.com/cursor/plugins/main/pstack/skills/principle-explain-the-number/SKILL.md",
    githubUrl:
      "https://github.com/cursor/plugins/blob/main/pstack/skills/principle-explain-the-number/SKILL.md",
    name: "principle-explain-the-number",
    topics: ["performance","testing"],
    description:
      "Before trusting a measured speedup, regression, or latency, find what limits it and rule out a misleading measurement.",
  },
  {
    slug: "principle-fix-root-causes",
    user: "cursor",
    repo: "plugins",
    rawUrl:
      "https://raw.githubusercontent.com/cursor/plugins/main/pstack/skills/principle-fix-root-causes/SKILL.md",
    githubUrl:
      "https://github.com/cursor/plugins/blob/main/pstack/skills/principle-fix-root-causes/SKILL.md",
    name: "principle-fix-root-causes",
    topics: ["debugging","code-quality"],
    description:
      "Trace each symptom back to the first place the system went wrong and fix it there.",
  },
  {
    slug: "principle-foundational-thinking",
    user: "cursor",
    repo: "plugins",
    rawUrl:
      "https://raw.githubusercontent.com/cursor/plugins/main/pstack/skills/principle-foundational-thinking/SKILL.md",
    githubUrl:
      "https://github.com/cursor/plugins/blob/main/pstack/skills/principle-foundational-thinking/SKILL.md",
    name: "principle-foundational-thinking",
    topics: ["architecture","code-quality"],
    description:
      "Choose core types and data structures before writing logic, so the code that follows stays obvious.",
  },
  {
    slug: "principle-guard-the-context-window",
    user: "cursor",
    repo: "plugins",
    rawUrl:
      "https://raw.githubusercontent.com/cursor/plugins/main/pstack/skills/principle-guard-the-context-window/SKILL.md",
    githubUrl:
      "https://github.com/cursor/plugins/blob/main/pstack/skills/principle-guard-the-context-window/SKILL.md",
    name: "principle-guard-the-context-window",
    topics: ["tooling","architecture"],
    description:
      "When context is filling up, send bulk work to subagents and keep summaries in the main thread.",
  },
  {
    slug: "principle-laziness-protocol",
    user: "cursor",
    repo: "plugins",
    rawUrl:
      "https://raw.githubusercontent.com/cursor/plugins/main/pstack/skills/principle-laziness-protocol/SKILL.md",
    githubUrl:
      "https://github.com/cursor/plugins/blob/main/pstack/skills/principle-laziness-protocol/SKILL.md",
    name: "principle-laziness-protocol",
    topics: ["code-quality","architecture"],
    description:
      "When refactoring, prefer deletion and the smallest change that solves the problem.",
  },
  {
    slug: "principle-make-operations-idempotent",
    user: "cursor",
    repo: "plugins",
    rawUrl:
      "https://raw.githubusercontent.com/cursor/plugins/main/pstack/skills/principle-make-operations-idempotent/SKILL.md",
    githubUrl:
      "https://github.com/cursor/plugins/blob/main/pstack/skills/principle-make-operations-idempotent/SKILL.md",
    name: "principle-make-operations-idempotent",
    topics: ["architecture","code-quality"],
    description:
      "Design commands and processing loops so a retry converges to the same end state.",
  },
  {
    slug: "principle-migrate-callers-then-delete-legacy-apis",
    user: "cursor",
    repo: "plugins",
    rawUrl:
      "https://raw.githubusercontent.com/cursor/plugins/main/pstack/skills/principle-migrate-callers-then-delete-legacy-apis/SKILL.md",
    githubUrl:
      "https://github.com/cursor/plugins/blob/main/pstack/skills/principle-migrate-callers-then-delete-legacy-apis/SKILL.md",
    name: "principle-migrate-callers-then-delete-legacy-apis",
    topics: ["architecture","code-quality"],
    description:
      "When introducing a new internal API, migrate callers and delete the old API in the same wave.",
  },
  {
    slug: "principle-minimize-reader-load",
    user: "cursor",
    repo: "plugins",
    rawUrl:
      "https://raw.githubusercontent.com/cursor/plugins/main/pstack/skills/principle-minimize-reader-load/SKILL.md",
    githubUrl:
      "https://github.com/cursor/plugins/blob/main/pstack/skills/principle-minimize-reader-load/SKILL.md",
    name: "principle-minimize-reader-load",
    topics: ["code-quality","craft"],
    description:
      "Make code easier to trace by collapsing one-caller wrappers and shrinking hidden state.",
  },
  {
    slug: "principle-model-the-domain",
    user: "cursor",
    repo: "plugins",
    rawUrl:
      "https://raw.githubusercontent.com/cursor/plugins/main/pstack/skills/principle-model-the-domain/SKILL.md",
    githubUrl:
      "https://github.com/cursor/plugins/blob/main/pstack/skills/principle-model-the-domain/SKILL.md",
    name: "principle-model-the-domain",
    topics: ["architecture","code-quality"],
    description:
      "Model the domain in types when stateful logic branches a lot or repeats the same shape across files.",
  },
  {
    slug: "principle-never-block-on-the-human",
    user: "cursor",
    repo: "plugins",
    rawUrl:
      "https://raw.githubusercontent.com/cursor/plugins/main/pstack/skills/principle-never-block-on-the-human/SKILL.md",
    githubUrl:
      "https://github.com/cursor/plugins/blob/main/pstack/skills/principle-never-block-on-the-human/SKILL.md",
    name: "principle-never-block-on-the-human",
    topics: ["tooling"],
    description:
      "On reversible work, proceed instead of stopping to ask whether to continue.",
  },
  {
    slug: "principle-outcome-oriented-execution",
    user: "cursor",
    repo: "plugins",
    rawUrl:
      "https://raw.githubusercontent.com/cursor/plugins/main/pstack/skills/principle-outcome-oriented-execution/SKILL.md",
    githubUrl:
      "https://github.com/cursor/plugins/blob/main/pstack/skills/principle-outcome-oriented-execution/SKILL.md",
    name: "principle-outcome-oriented-execution",
    topics: ["architecture","code-quality"],
    description:
      "During a rewrite or migration, converge on the target architecture instead of preserving throwaway compatibility.",
  },
  {
    slug: "principle-prove-it-works",
    user: "cursor",
    repo: "plugins",
    rawUrl:
      "https://raw.githubusercontent.com/cursor/plugins/main/pstack/skills/principle-prove-it-works/SKILL.md",
    githubUrl:
      "https://github.com/cursor/plugins/blob/main/pstack/skills/principle-prove-it-works/SKILL.md",
    name: "principle-prove-it-works",
    topics: ["testing","code-quality"],
    description:
      "Before calling a task done, verify it against the real artifact rather than a proxy or a self-report.",
  },
  {
    slug: "principle-redesign-from-first-principles",
    user: "cursor",
    repo: "plugins",
    rawUrl:
      "https://raw.githubusercontent.com/cursor/plugins/main/pstack/skills/principle-redesign-from-first-principles/SKILL.md",
    githubUrl:
      "https://github.com/cursor/plugins/blob/main/pstack/skills/principle-redesign-from-first-principles/SKILL.md",
    name: "principle-redesign-from-first-principles",
    topics: ["architecture","code-quality"],
    description:
      "When a new requirement lands, redesign from the underlying need instead of patching the current shape.",
  },
  {
    slug: "principle-separate-before-serializing-shared-state",
    user: "cursor",
    repo: "plugins",
    rawUrl:
      "https://raw.githubusercontent.com/cursor/plugins/main/pstack/skills/principle-separate-before-serializing-shared-state/SKILL.md",
    githubUrl:
      "https://github.com/cursor/plugins/blob/main/pstack/skills/principle-separate-before-serializing-shared-state/SKILL.md",
    name: "principle-separate-before-serializing-shared-state",
    topics: ["architecture","code-quality"],
    description:
      "When concurrent writers might touch the same state, remove the sharing before adding serialization.",
  },
  {
    slug: "principle-sequence-verifiable-units",
    user: "cursor",
    repo: "plugins",
    rawUrl:
      "https://raw.githubusercontent.com/cursor/plugins/main/pstack/skills/principle-sequence-verifiable-units/SKILL.md",
    githubUrl:
      "https://github.com/cursor/plugins/blob/main/pstack/skills/principle-sequence-verifiable-units/SKILL.md",
    name: "principle-sequence-verifiable-units",
    topics: ["architecture","testing"],
    description:
      "Break multi-step work into small units that each end in a state you can check.",
  },
  {
    slug: "principle-subtract-before-you-add",
    user: "cursor",
    repo: "plugins",
    rawUrl:
      "https://raw.githubusercontent.com/cursor/plugins/main/pstack/skills/principle-subtract-before-you-add/SKILL.md",
    githubUrl:
      "https://github.com/cursor/plugins/blob/main/pstack/skills/principle-subtract-before-you-add/SKILL.md",
    name: "principle-subtract-before-you-add",
    topics: ["code-quality","architecture"],
    description:
      "Remove dead code and redundant checks before building on a simpler base.",
  },
  {
    slug: "principle-test-behavior-not-implementation",
    user: "cursor",
    repo: "plugins",
    rawUrl:
      "https://raw.githubusercontent.com/cursor/plugins/main/pstack/skills/principle-test-behavior-not-implementation/SKILL.md",
    githubUrl:
      "https://github.com/cursor/plugins/blob/main/pstack/skills/principle-test-behavior-not-implementation/SKILL.md",
    name: "principle-test-behavior-not-implementation",
    topics: ["testing","code-quality"],
    description:
      "Write tests that assert what users can observe, so they fail when behavior breaks and pass when only internals change.",
  },
  {
    slug: "principle-type-system-discipline",
    user: "cursor",
    repo: "plugins",
    rawUrl:
      "https://raw.githubusercontent.com/cursor/plugins/main/pstack/skills/principle-type-system-discipline/SKILL.md",
    githubUrl:
      "https://github.com/cursor/plugins/blob/main/pstack/skills/principle-type-system-discipline/SKILL.md",
    name: "principle-type-system-discipline",
    topics: ["code-quality","architecture"],
    description:
      "Make illegal states unrepresentable, parse external data at boundaries, and handle every variant.",
  },
  {
    slug: "recall",
    user: "cursor",
    repo: "plugins",
    rawUrl:
      "https://raw.githubusercontent.com/cursor/plugins/main/pstack/skills/recall/SKILL.md",
    githubUrl:
      "https://github.com/cursor/plugins/blob/main/pstack/skills/recall/SKILL.md",
    name: "recall",
    topics: ["tooling"],
    description:
      "Reconstruct recent working context from chat history, live state, and the shared record, then return a short brief.",
  },
  {
    slug: "reflect",
    user: "cursor",
    repo: "plugins",
    rawUrl:
      "https://raw.githubusercontent.com/cursor/plugins/main/pstack/skills/reflect/SKILL.md",
    githubUrl:
      "https://github.com/cursor/plugins/blob/main/pstack/skills/reflect/SKILL.md",
    name: "reflect",
    topics: ["tooling","craft"],
    description:
      "Mine the current transcript for durable lessons and route each one to an edit on an existing skill.",
  },
  {
    slug: "reframe",
    user: "cursor",
    repo: "plugins",
    rawUrl:
      "https://raw.githubusercontent.com/cursor/plugins/main/pstack/skills/reframe/SKILL.md",
    githubUrl:
      "https://github.com/cursor/plugins/blob/main/pstack/skills/reframe/SKILL.md",
    name: "reframe",
    topics: ["craft","tooling"],
    description:
      "Name what is being built in expert terms, borrow words from fields that solved the same problem, and rewrite the description.",
  },
  {
    slug: "setup-pstack",
    user: "cursor",
    repo: "plugins",
    rawUrl:
      "https://raw.githubusercontent.com/cursor/plugins/main/pstack/skills/setup-pstack/SKILL.md",
    githubUrl:
      "https://github.com/cursor/plugins/blob/main/pstack/skills/setup-pstack/SKILL.md",
    name: "setup-pstack",
    topics: ["tooling"],
    description:
      "Choose which models pstack uses for each role and write that choice into an always-applied rule.",
  },
  {
    slug: "sharpen",
    user: "cursor",
    repo: "plugins",
    rawUrl:
      "https://raw.githubusercontent.com/cursor/plugins/main/pstack/skills/sharpen/SKILL.md",
    githubUrl:
      "https://github.com/cursor/plugins/blob/main/pstack/skills/sharpen/SKILL.md",
    name: "sharpen",
    topics: ["craft","tooling"],
    description:
      "Make a task deeper rather than bigger, then rewrite the prompt.",
  },
  {
    slug: "show-me-your-work",
    user: "cursor",
    repo: "plugins",
    rawUrl:
      "https://raw.githubusercontent.com/cursor/plugins/main/pstack/skills/show-me-your-work/SKILL.md",
    githubUrl:
      "https://github.com/cursor/plugins/blob/main/pstack/skills/show-me-your-work/SKILL.md",
    name: "show-me-your-work",
    topics: ["tooling","craft"],
    description:
      "Keep a reviewable decision trail for long-running work, with what was decided, why, and the evidence.",
  },
  {
    slug: "statechart",
    user: "cursor",
    repo: "plugins",
    rawUrl:
      "https://raw.githubusercontent.com/cursor/plugins/main/pstack/skills/statechart/SKILL.md",
    githubUrl:
      "https://github.com/cursor/plugins/blob/main/pstack/skills/statechart/SKILL.md",
    files: [
      "references/render.md",
    ],
    name: "statechart",
    topics: ["testing","architecture"],
    description:
      "Check a TLA+ model or a Lean proof and draw it as a diagram, including bug paths and gaps.",
  },
  {
    slug: "swarm",
    user: "cursor",
    repo: "plugins",
    rawUrl:
      "https://raw.githubusercontent.com/cursor/plugins/main/pstack/skills/swarm/SKILL.md",
    githubUrl:
      "https://github.com/cursor/plugins/blob/main/pstack/skills/swarm/SKILL.md",
    name: "swarm",
    topics: ["tooling","architecture"],
    description:
      "Fan out parallel workers, collect their results, and return one report.",
  },
  {
    slug: "tdd",
    user: "cursor",
    repo: "plugins",
    rawUrl:
      "https://raw.githubusercontent.com/cursor/plugins/main/pstack/skills/tdd/SKILL.md",
    githubUrl:
      "https://github.com/cursor/plugins/blob/main/pstack/skills/tdd/SKILL.md",
    name: "tdd",
    topics: ["testing","code-quality"],
    description:
      "Use a failing test first when the user asks for TDD or the bug has an obvious cheap local test.",
  },
  {
    slug: "teach",
    user: "cursor",
    repo: "plugins",
    rawUrl:
      "https://raw.githubusercontent.com/cursor/plugins/main/pstack/skills/teach/SKILL.md",
    githubUrl:
      "https://github.com/cursor/plugins/blob/main/pstack/skills/teach/SKILL.md",
    name: "teach",
    topics: ["craft","tooling"],
    description:
      "Explain a body of work plainly, using how it works and why it was built that way.",
  },
  {
    slug: "technical-writing",
    user: "cursor",
    repo: "plugins",
    rawUrl:
      "https://raw.githubusercontent.com/cursor/plugins/main/pstack/skills/technical-writing/SKILL.md",
    githubUrl:
      "https://github.com/cursor/plugins/blob/main/pstack/skills/technical-writing/SKILL.md",
    name: "technical-writing",
    topics: ["craft","tooling"],
    description:
      "Write and review docs, RFCs, and readmes with a layered structure and plain, exact sentences.",
  },
  {
    slug: "typescript-best-practices",
    user: "cursor",
    repo: "plugins",
    rawUrl:
      "https://raw.githubusercontent.com/cursor/plugins/main/pstack/skills/typescript-best-practices/SKILL.md",
    githubUrl:
      "https://github.com/cursor/plugins/blob/main/pstack/skills/typescript-best-practices/SKILL.md",
    files: [
      "references/patterns.md",
    ],
    name: "typescript-best-practices",
    topics: ["code-quality","frontend"],
    description:
      "Apply TypeScript practices when reading or editing TypeScript and TSX.",
  },
  {
    slug: "why",
    user: "cursor",
    repo: "plugins",
    rawUrl:
      "https://raw.githubusercontent.com/cursor/plugins/main/pstack/skills/why/SKILL.md",
    githubUrl:
      "https://github.com/cursor/plugins/blob/main/pstack/skills/why/SKILL.md",
    name: "why",
    topics: ["architecture","debugging"],
    description:
      "Explain why code works the way it does, including design rationale, regressions, and tradeoffs.",
  },
  {
    slug: "component-api-design",
    user: "segunadebayo",
    repo: "design-eng-skills",
    rawUrl:
      "https://raw.githubusercontent.com/segunadebayo/design-eng-skills/main/skills/component-api-design/SKILL.md",
    githubUrl:
      "https://github.com/segunadebayo/design-eng-skills/blob/main/skills/component-api-design/SKILL.md",
    files: [
      "references/CALLBACKS.md",
      "references/CONTROLLED-UNCONTROLLED.md",
      "references/GLOSSARY.md",
      "references/METHODOLOGY.md",
      "references/SOURCES.md",
    ],
    name: "component-api-design",
    topics: ["systems", "frontend", "interaction"],
    description:
      "Design or review a component public API, including naming, props, compound structure, CSS custom properties, and data attributes.",
  },
  {
    slug: "state-machine-design",
    user: "segunadebayo",
    repo: "design-eng-skills",
    rawUrl:
      "https://raw.githubusercontent.com/segunadebayo/design-eng-skills/main/skills/state-machine-design/SKILL.md",
    githubUrl:
      "https://github.com/segunadebayo/design-eng-skills/blob/main/skills/state-machine-design/SKILL.md",
    files: [
      "references/GLOSSARY.md",
      "references/METHODOLOGY.md",
      "references/SOURCES.md",
      "references/VISUALIZATION-FORMAT.md",
    ],
    name: "state-machine-design",
    topics: ["interaction", "architecture", "frontend"],
    description:
      "Design state machines for features with multiple states and transitions, including guards, actions, hierarchy, and visualization.",
  },
  {
    slug: "unslop-ui",
    user: "felipebasurto",
    repo: "unslop-ui",
    rawUrl:
      "https://raw.githubusercontent.com/felipebasurto/unslop-ui/main/skills/unslop-ui/SKILL.md",
    githubUrl:
      "https://github.com/felipebasurto/unslop-ui/blob/main/skills/unslop-ui/SKILL.md",
    files: [
      "references/details.md",
      "references/examples.md",
      "references/taste.md",
    ],
    name: "unslop-ui",
    topics: ["visual", "craft", "taste"],
    description:
      "Strip the AI look from pages, apps, dashboards, and charts by removing filler copy, decoration, and visual noise.",
  },
  {
    slug: "dashboard-design",
    user: "abdiraimov-otabek",
    repo: "dashboard-design-skill",
    rawUrl:
      "https://raw.githubusercontent.com/abdiraimov-otabek/dashboard-design-skill/main/skills/dashboard-design/SKILL.md",
    githubUrl:
      "https://github.com/abdiraimov-otabek/dashboard-design-skill/blob/main/skills/dashboard-design/SKILL.md",
    files: [
      "references/case-study-datafast.md",
      "references/case-study-school-dashboard.md",
      "references/components.md",
      "references/inspiration.md",
      "references/layout-ideas.md",
      "references/layout.md",
      "references/motion.md",
      "references/perception.md",
      "references/playbooks.md",
      "references/qa.md",
      "references/snippets.md",
      "references/sources.md",
      "references/swiftui.md",
      "references/tokens.md",
    ],
    name: "dashboard-design",
    topics: ["visual", "systems", "frontend"],
    description:
      "Design honest dashboard UI, including KPI cards, charts, filters, empty states, and layouts for wide and phone screens.",
  },
  {
    slug: "icon-design",
    user: "Jaksenc",
    repo: "icon-design",
    rawUrl:
      "https://raw.githubusercontent.com/Jaksenc/icon-design/main/skills/icon-design/SKILL.md",
    githubUrl:
      "https://github.com/Jaksenc/icon-design/blob/main/skills/icon-design/SKILL.md",
    files: [
      "examples/basic/README.md",
      "references/choose-a-symbol.md",
      "references/delivery.md",
      "references/design-principles.md",
      "references/interface-design.md",
      "references/optical-review.md",
      "references/reference-matching.md",
      "references/review-loop.md",
      "references/system-decisions.md",
      "references/tooling.md",
      "references/vector-construction.md",
    ],
    name: "icon-design",
    topics: ["visual", "systems", "craft"],
    description:
      "Work with an existing icon system or create a custom icon family that matches the product.",
  },
  {
    slug: "generate-icons",
    user: "sergiobanhos",
    repo: "generate-icons",
    rawUrl:
      "https://raw.githubusercontent.com/sergiobanhos/generate-icons/main/SKILL.md",
    githubUrl:
      "https://github.com/sergiobanhos/generate-icons/blob/main/SKILL.md",
    files: [
      "references/accessibility.md",
      "references/combining-styles.md",
      "references/drawing-guide.md",
      "references/integration.md",
      "references/interview.md",
      "references/licensing.md",
      "references/source-format.md",
      "references/style-detection.md",
      "references/styles/app-icon-glossy.md",
      "references/styles/duotone-filled.md",
      "references/styles/flat-color.md",
      "references/styles/hand-drawn.md",
      "references/styles/outline.md",
      "references/styles/pixel.md",
      "references/styles/soft-3d-gradient.md",
      "references/styles/solid.md",
      "references/third-party-marks.md",
    ],
    name: "generate-icons",
    topics: ["visual", "systems", "craft"],
    description:
      "Generate an original icon library that matches a project's tokens, theme, and existing icons.",
  },
  {
    slug: "gridlines",
    user: "pritamux",
    repo: "gridlines",
    rawUrl:
      "https://raw.githubusercontent.com/pritamux/gridlines/main/skills/gridlines/SKILL.md",
    githubUrl:
      "https://github.com/pritamux/gridlines/blob/main/skills/gridlines/SKILL.md",
    name: "gridlines",
    topics: ["visual", "craft", "systems"],
    description:
      "Draw alignment guides through an interface and fix padding so panels, toolbars, and tables share a small set of edges.",
  },
  {
    slug: "ui-perspective-shots",
    user: "pritamux",
    repo: "ui-perspective-shots",
    rawUrl:
      "https://raw.githubusercontent.com/pritamux/ui-perspective-shots/main/skills/ui-perspective-shots/SKILL.md",
    githubUrl:
      "https://github.com/pritamux/ui-perspective-shots/blob/main/skills/ui-perspective-shots/SKILL.md",
    name: "ui-perspective-shots",
    topics: ["visual", "video", "motion"],
    description:
      "Make launch stills and a short video that show a product's real UI on a tilted plane with depth and light.",
  },
  {
    slug: "motion2code",
    user: "lovisdotio",
    repo: "motion2code",
    rawUrl:
      "https://raw.githubusercontent.com/lovisdotio/motion2code/main/skills/motion2code/SKILL.md",
    githubUrl:
      "https://github.com/lovisdotio/motion2code/blob/main/skills/motion2code/SKILL.md",
    files: [
      "references/animation-architecture.md",
      "references/interfaces-and-sites.md",
      "references/motion-vocabulary.md",
      "references/seamless-loop.md",
      "references/study-the-source.md",
      "references/verification.md",
    ],
    name: "motion2code",
    topics: ["motion", "visual", "frontend"],
    description:
      "Rebuild a flat motion-design video as editable SVG and GSAP code, checked against the source.",
  },
  {
    slug: "awwwards",
    user: "juliobsz",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/juliobsz/skills/main/awwwards/SKILL.md",
    githubUrl:
      "https://github.com/juliobsz/skills/blob/main/awwwards/SKILL.md",
    files: [
      "references/anatomy.md",
      "references/art-direction.md",
      "references/astro.md",
      "references/concepts.md",
      "references/content.md",
      "references/engine.md",
      "references/layout.md",
      "references/motion.md",
      "references/nextjs.md",
      "references/patterns.md",
      "references/quality-bar.md",
      "references/quality.md",
      "references/ship.md",
      "references/typography.md",
      "references/webgl.md",
    ],
    name: "awwwards",
    topics: ["visual", "craft", "motion"],
    description:
      "Build award-caliber websites with art direction, typography, motion, accessibility, and visual QA.",
  },
  {
    slug: "jury",
    user: "juliobsz",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/juliobsz/skills/main/jury/SKILL.md",
    githubUrl:
      "https://github.com/juliobsz/skills/blob/main/jury/SKILL.md",
    files: [
      "references/calibration.md",
      "references/quality-bar.md",
    ],
    name: "jury",
    topics: ["visual", "craft", "accessibility"],
    description:
      "Score a website the way an awards jury would, using screenshots, motion, performance, and accessibility evidence.",
  },
  {
    slug: "antialgorithm",
    user: "mankidev",
    repo: "antialgorithm",
    rawUrl:
      "https://raw.githubusercontent.com/mankidev/antialgorithm/main/SKILL.md",
    githubUrl:
      "https://github.com/mankidev/antialgorithm/blob/main/SKILL.md",
    name: "antialgorithm",
    topics: ["taste", "visual", "craft"],
    description:
      "Push past the safe, average visual choice when layout, color, type, or interface direction is still open.",
  },
  {
    slug: "unslop-anything",
    user: "erkamyaman",
    repo: "unslop-anything",
    rawUrl:
      "https://raw.githubusercontent.com/erkamyaman/unslop-anything/main/skills/unslop-anything/SKILL.md",
    githubUrl:
      "https://github.com/erkamyaman/unslop-anything/blob/main/skills/unslop-anything/SKILL.md",
    files: [
      "reference/android.md",
      "reference/chart.md",
      "reference/ios.md",
      "reference/performance.md",
      "reference/profiles.md",
      "reference/report.md",
      "reference/rtl.md",
      "reference/stacks.md",
      "reference/styles.md",
      "reference/styles/editorial.md",
      "reference/styles/ios-native.md",
      "reference/styles/material-you.md",
      "reference/styles/monochrome.md",
      "reference/tells.md",
      "reference/treatment.md",
      "reference/web.md",
    ],
    name: "unslop-anything",
    topics: ["visual", "craft", "taste"],
    description:
      "Find and fix AI-generated or template-looking UI in mobile apps, web apps, and websites.",
  },
  {
    slug: "flawless-ui-ux",
    user: "smokeeaasd",
    repo: "flawless-ui-ux",
    rawUrl:
      "https://raw.githubusercontent.com/smokeeaasd/flawless-ui-ux/main/skills/flawless-ui-ux/SKILL.md",
    githubUrl:
      "https://github.com/smokeeaasd/flawless-ui-ux/blob/main/skills/flawless-ui-ux/SKILL.md",
    files: [
      "assets/context/design.md",
      "assets/context/product.md",
      "references/android.md",
      "references/anti-slop.md",
      "references/calibration.md",
      "references/charts.md",
      "references/color.md",
      "references/copy.md",
      "references/craft.md",
      "references/design-studies.md",
      "references/desktop.md",
      "references/direction.md",
      "references/forms.md",
      "references/init.md",
      "references/inspection.md",
      "references/interaction.md",
      "references/ios.md",
      "references/layout.md",
      "references/motion.md",
      "references/native-studies.md",
      "references/performance.md",
      "references/product-studies.md",
      "references/project-context.md",
      "references/review.md",
      "references/service-studies.md",
      "references/states.md",
      "references/structure.md",
      "references/tables.md",
      "references/typography.md",
    ],
    name: "flawless-ui-ux",
    topics: ["visual", "interaction", "craft"],
    description:
      "Create, redesign, or review web, mobile, and desktop interfaces with product-specific design and usable interactions.",
  },
  {
    slug: "ui-design",
    user: "uxpilot-ai",
    repo: "frontend-design-skill",
    rawUrl:
      "https://raw.githubusercontent.com/uxpilot-ai/frontend-design-skill/main/skills/ui-design/SKILL.md",
    githubUrl:
      "https://github.com/uxpilot-ai/frontend-design-skill/blob/main/skills/ui-design/SKILL.md",
    files: [
      "references/implementing.md",
    ],
    name: "ui-design",
    topics: ["visual", "frontend", "craft"],
    description:
      "Design real UI screens before building them, then build those screens in the project's code.",
  },
  {
    slug: "replica",
    user: "albertirgi",
    repo: "replica",
    rawUrl:
      "https://raw.githubusercontent.com/albertirgi/replica/main/skills/replica/SKILL.md",
    githubUrl:
      "https://github.com/albertirgi/replica/blob/main/skills/replica/SKILL.md",
    files: [
      "references/blueprint.md",
      "references/building.md",
      "references/fixing.md",
      "references/sources.md",
    ],
    name: "replica",
    topics: ["visual", "frontend", "craft"],
    description:
      "Rebuild a page, section, component, or interaction from a reference and check the result against it.",
  },
  {
    slug: "stop-describing-ui",
    user: "artouc",
    repo: "stop-describing-ui",
    rawUrl:
      "https://raw.githubusercontent.com/artouc/stop-describing-ui/main/skills/stop-describing-ui/SKILL.md",
    githubUrl:
      "https://github.com/artouc/stop-describing-ui/blob/main/skills/stop-describing-ui/SKILL.md",
    name: "stop-describing-ui",
    topics: ["craft", "visual", "frontend"],
    description:
      "Strip explanatory copy out of headings, empty states, labels, and other interface text.",
  },
  {
    slug: "persian-motion-director",
    user: "atmirrr",
    repo: "persian-motion-director",
    rawUrl:
      "https://raw.githubusercontent.com/atmirrr/persian-motion-director/main/SKILL.md",
    githubUrl:
      "https://github.com/atmirrr/persian-motion-director/blob/main/SKILL.md",
    files: [
      "references/anti-slideshow.md",
      "references/persian-copy.md",
      "references/persian-typography.md",
      "references/sources.md",
      "references/techniques/01-one-camera.md",
      "references/techniques/02-one-shape.md",
      "references/techniques/03-real-ui.md",
      "references/techniques/04-beat-cut.md",
      "references/techniques/05-line-boil.md",
      "references/techniques/06-paper-cutout.md",
      "references/techniques/07-nuqta-dots.md",
      "references/techniques/08-kashida.md",
      "references/workflow.md",
    ],
    name: "persian-motion-director",
    topics: ["motion", "typography", "video"],
    description:
      "Direct motion design with correct Persian and Farsi typography for launch films, explainers, and title sequences.",
  },
  {
    slug: "unparalleled-ui",
    user: "Phantom-Con-Artist",
    repo: "unparalleled-skillset",
    rawUrl:
      "https://raw.githubusercontent.com/Phantom-Con-Artist/unparalleled-skillset/main/.agents/skills/unparalleled-ui/SKILL.md",
    githubUrl:
      "https://github.com/Phantom-Con-Artist/unparalleled-skillset/blob/main/.agents/skills/unparalleled-ui/SKILL.md",
    files: [
      "references/anti-slop-invariants.md",
      "references/asset-direction.md",
      "references/bespoke-icons.md",
      "references/brief-vocabulary.md",
      "references/craft-foundation.md",
      "references/data-density-tables.md",
      "references/data-visualization.md",
      "references/design-collaboration.md",
      "references/design-md.md",
      "references/execution-contract.md",
      "references/framework-selection.md",
      "references/generic-tells.md",
      "references/human-writing.md",
      "references/image-generation-direction.md",
      "references/intelligence/README.md",
      "references/intelligence/accessibility.md",
      "references/intelligence/brand-personality.md",
      "references/intelligence/color.md",
      "references/intelligence/components.md",
      "references/intelligence/conversion.md",
      "references/intelligence/motion.md",
      "references/intelligence/negative-space.md",
      "references/intelligence/responsive.md",
      "references/intelligence/sources.md",
      "references/intelligence/spatial-layout.md",
      "references/intelligence/typography.md",
      "references/intelligence/ux-information-architecture.md",
      "references/intelligence/visual-assets.md",
      "references/interaction-choreography.md",
      "references/pipeline-2d.md",
      "references/pipeline-3d.md",
      "references/pipeline-motion-graphics.md",
      "references/premium-workflows.md",
      "references/product-md.md",
      "references/prompt-intake-handoff.md",
      "references/prompt-research-guidelines.md",
      "references/quality-review.md",
      "references/reference-intentions.md",
      "references/rendered-review.md",
      "references/source-methods.md",
      "references/studio-requests.md",
      "references/visual-review-loop.md",
      "templates/client-report.template.md",
      "templates/design.template.md",
      "templates/execution-checkpoint.template.md",
      "templates/product.template.md",
      "workflows/audit-ui-accessibility.md",
      "workflows/scaffold-app-screen.md",
    ],
    name: "unparalleled-ui",
    topics: ["visual", "interaction", "systems"],
    description:
      "Design, build, and audit application interfaces such as dashboards, tables, forms, and settings.",
  },
  {
    slug: "unparalleled-website",
    user: "Phantom-Con-Artist",
    repo: "unparalleled-skillset",
    rawUrl:
      "https://raw.githubusercontent.com/Phantom-Con-Artist/unparalleled-skillset/main/.agents/skills/unparalleled-website/SKILL.md",
    githubUrl:
      "https://github.com/Phantom-Con-Artist/unparalleled-skillset/blob/main/.agents/skills/unparalleled-website/SKILL.md",
    files: [
      "references/anti-slop-invariants.md",
      "references/asset-direction.md",
      "references/bespoke-icons.md",
      "references/blending-2d-3d.md",
      "references/brief-vocabulary.md",
      "references/cinematic-direction.md",
      "references/craft-foundation.md",
      "references/design-collaboration.md",
      "references/design-md.md",
      "references/execution-contract.md",
      "references/experience-engineering.md",
      "references/experimental-direction.md",
      "references/framework-selection.md",
      "references/generic-tells.md",
      "references/human-writing.md",
      "references/image-generation-direction.md",
      "references/intelligence/README.md",
      "references/intelligence/accessibility.md",
      "references/intelligence/brand-personality.md",
      "references/intelligence/color.md",
      "references/intelligence/components.md",
      "references/intelligence/conversion.md",
      "references/intelligence/motion.md",
      "references/intelligence/negative-space.md",
      "references/intelligence/responsive.md",
      "references/intelligence/sources.md",
      "references/intelligence/spatial-layout.md",
      "references/intelligence/typography.md",
      "references/intelligence/ux-information-architecture.md",
      "references/intelligence/visual-assets.md",
      "references/narrative-structure.md",
      "references/pipeline-2d.md",
      "references/pipeline-3d.md",
      "references/pipeline-motion-graphics.md",
      "references/product-md.md",
      "references/prompt-intake-handoff.md",
      "references/prompt-research-guidelines.md",
      "references/reference-intentions.md",
      "references/rendered-review.md",
      "references/source-methods.md",
      "references/studio-requests.md",
      "references/subagent-review-rubric.md",
      "references/visual-review-loop.md",
      "references/website-3d-references.md",
      "templates/client-report.template.md",
      "templates/design.template.md",
      "templates/execution-checkpoint.template.md",
      "templates/product.template.md",
      "workflows/art-direction-audit.md",
      "workflows/landing-page-run.md",
    ],
    name: "unparalleled-website",
    topics: ["visual", "motion", "frontend"],
    description:
      "Design, build, and audit public websites, landing pages, and immersive product stories.",
  },
  {
    slug: "unparalleled-motion-design",
    user: "Phantom-Con-Artist",
    repo: "unparalleled-motion-design",
    rawUrl:
      "https://raw.githubusercontent.com/Phantom-Con-Artist/unparalleled-motion-design/main/SKILL.md",
    githubUrl:
      "https://github.com/Phantom-Con-Artist/unparalleled-motion-design/blob/main/SKILL.md",
    files: [
      "references/bans.md",
      "references/beat-sync.md",
      "references/brand-kit.md",
      "references/cinematography.md",
      "references/color.md",
      "references/composition.md",
      "references/craft-devices.md",
      "references/direction.md",
      "references/editing.md",
      "references/floor.md",
      "references/footage.md",
      "references/grade.md",
      "references/kinetic-type.md",
      "references/light.md",
      "references/lighting-setups.md",
      "references/logo-and-pattern.md",
      "references/look-development.md",
      "references/motion-physics.md",
      "references/motion-tokens.md",
      "references/negative-space.md",
      "references/reference-study.md",
      "references/shots-and-time.md",
      "references/showreel.md",
      "references/sound.md",
      "references/storyboard.md",
      "references/transitions.md",
      "references/voice.md",
    ],
    name: "unparalleled-motion-design",
    topics: ["motion", "video", "visual"],
    description:
      "Plan, storyboard, and verify motion graphics, kinetic type, and edited video.",
  },
  {
    slug: "motion-library",
    user: "ronkenx9",
    repo: "motion-library-skill",
    rawUrl:
      "https://raw.githubusercontent.com/ronkenx9/motion-library-skill/main/motion-library/SKILL.md",
    githubUrl:
      "https://github.com/ronkenx9/motion-library-skill/blob/main/motion-library/SKILL.md",
    files: [
      "brand/BRAND.md",
      "references/breakdown-template.md",
      "references/preflight-checklist.md",
      "references/premium-sound.md",
      "references/principles.md",
      "references/reference-to-film.md",
      "references/sound-from-references.md",
      "references/technique-families.md",
    ],
    name: "motion-library",
    topics: ["motion", "visual", "craft"],
    description:
      "Study motion references shot by shot and grow a library of motion-design techniques.",
  },
  {
    slug: "launch-storyboard",
    user: "ronkenx9",
    repo: "motion-library-skill",
    rawUrl:
      "https://raw.githubusercontent.com/ronkenx9/motion-library-skill/main/launch-storyboard/SKILL.md",
    githubUrl:
      "https://github.com/ronkenx9/motion-library-skill/blob/main/launch-storyboard/SKILL.md",
    name: "launch-storyboard",
    topics: ["video", "motion", "visual"],
    description:
      "Storyboard a product launch video with a hook, structure, and shots a web designer can build.",
  },
  {
    slug: "threejs-scene",
    user: "Moh4696",
    repo: "open-3d-skills",
    rawUrl:
      "https://raw.githubusercontent.com/Moh4696/open-3d-skills/main/skills/threejs-scene/SKILL.md",
    githubUrl:
      "https://github.com/Moh4696/open-3d-skills/blob/main/skills/threejs-scene/SKILL.md",
    files: [
      "references/geometry.md",
      "references/lighting.md",
      "references/performance.md",
      "references/shaders.md",
    ],
    name: "threejs-scene",
    topics: ["3d", "frontend", "visual"],
    description:
      "Build real-time 3D websites in three.js from procedural geometry, lighting, and camera work.",
  },
  {
    slug: "scroll-film",
    user: "Moh4696",
    repo: "open-3d-skills",
    rawUrl:
      "https://raw.githubusercontent.com/Moh4696/open-3d-skills/main/skills/scroll-film/SKILL.md",
    githubUrl:
      "https://github.com/Moh4696/open-3d-skills/blob/main/skills/scroll-film/SKILL.md",
    name: "scroll-film",
    topics: ["3d", "motion", "visual"],
    description:
      "Build scroll-scrubbed film sections that play a camera move or product shot one frame at a time.",
  },
  {
    slug: "site-check",
    user: "Moh4696",
    repo: "open-3d-skills",
    rawUrl:
      "https://raw.githubusercontent.com/Moh4696/open-3d-skills/main/skills/site-check/SKILL.md",
    githubUrl:
      "https://github.com/Moh4696/open-3d-skills/blob/main/skills/site-check/SKILL.md",
    name: "site-check",
    topics: ["3d", "frontend", "testing"],
    description:
      "Verify a 3D or animated page in a browser across views, light states, and scroll positions.",
  },
  {
    slug: "exploded-view",
    user: "Moh4696",
    repo: "open-3d-skills",
    rawUrl:
      "https://raw.githubusercontent.com/Moh4696/open-3d-skills/main/skills/exploded-view/SKILL.md",
    githubUrl:
      "https://github.com/Moh4696/open-3d-skills/blob/main/skills/exploded-view/SKILL.md",
    name: "exploded-view",
    topics: ["3d", "interaction", "visual"],
    description:
      "Build interactive 3D explainers with an exploded view, x-ray shells, and section cuts.",
  },
  {
    slug: "motion-assets",
    user: "Moh4696",
    repo: "open-3d-skills",
    rawUrl:
      "https://raw.githubusercontent.com/Moh4696/open-3d-skills/main/skills/motion-assets/SKILL.md",
    githubUrl:
      "https://github.com/Moh4696/open-3d-skills/blob/main/skills/motion-assets/SKILL.md",
    name: "motion-assets",
    topics: ["visual", "motion", "video"],
    description:
      "Plan the images and clips an animated website needs before generating them.",
  },
  {
    slug: "render-reel",
    user: "Moh4696",
    repo: "open-3d-skills",
    rawUrl:
      "https://raw.githubusercontent.com/Moh4696/open-3d-skills/main/skills/render-reel/SKILL.md",
    githubUrl:
      "https://github.com/Moh4696/open-3d-skills/blob/main/skills/render-reel/SKILL.md",
    files: [
      "references/looks.md",
      "references/reading-a-reference.md",
    ],
    name: "render-reel",
    topics: ["3d", "video", "visual"],
    description:
      "Make short three.js product reels that move through render looks.",
  },
  {
    slug: "frame-capture",
    user: "Moh4696",
    repo: "open-3d-skills",
    rawUrl:
      "https://raw.githubusercontent.com/Moh4696/open-3d-skills/main/skills/frame-capture/SKILL.md",
    githubUrl:
      "https://github.com/Moh4696/open-3d-skills/blob/main/skills/frame-capture/SKILL.md",
    name: "frame-capture",
    topics: ["video", "motion", "frontend"],
    description:
      "Record a web page animation to a smooth video by stepping it on a virtual clock.",
  },
  {
    slug: "cursor-rig",
    user: "Moh4696",
    repo: "open-3d-skills",
    rawUrl:
      "https://raw.githubusercontent.com/Moh4696/open-3d-skills/main/skills/cursor-rig/SKILL.md",
    githubUrl:
      "https://github.com/Moh4696/open-3d-skills/blob/main/skills/cursor-rig/SKILL.md",
    name: "cursor-rig",
    topics: ["interaction", "visual", "motion"],
    description:
      "Make an illustrated character follow the cursor without a 3D model.",
  },
  {
    slug: "alpha-cutout",
    user: "Moh4696",
    repo: "open-3d-skills",
    rawUrl:
      "https://raw.githubusercontent.com/Moh4696/open-3d-skills/main/skills/alpha-cutout/SKILL.md",
    githubUrl:
      "https://github.com/Moh4696/open-3d-skills/blob/main/skills/alpha-cutout/SKILL.md",
    name: "alpha-cutout",
    topics: ["video", "visual", "frontend"],
    description:
      "Turn a clip shot on a chroma plate into a transparent, web-ready animation.",
  },
  {
    slug: "craft",
    user: "diego3g",
    repo: "craft",
    rawUrl:
      "https://raw.githubusercontent.com/diego3g/craft/main/skills/craft/SKILL.md",
    githubUrl:
      "https://github.com/diego3g/craft/blob/main/skills/craft/SKILL.md",
    files: [
      "references/adapters/figma.md",
      "references/adapters/html.md",
      "references/adapters/paper.md",
      "references/adapters/pen.md",
      "references/adapters/penpot.md",
    ],
    name: "craft",
    topics: ["visual", "craft", "frontend"],
    description:
      "Design or redesign pages, screens, flows, and UI elements.",
  },
  {
    slug: "craft-critique",
    user: "diego3g",
    repo: "craft",
    rawUrl:
      "https://raw.githubusercontent.com/diego3g/craft/main/skills/craft-critique/SKILL.md",
    githubUrl:
      "https://github.com/diego3g/craft/blob/main/skills/craft-critique/SKILL.md",
    files: [
      "references/adapters/figma.md",
      "references/adapters/html.md",
      "references/adapters/paper.md",
      "references/adapters/pen.md",
      "references/adapters/penpot.md",
      "references/rules.md",
    ],
    name: "craft-critique",
    topics: ["craft", "visual", "taste"],
    description:
      "Critique a screen that feels off, busy, or unfinished, then refine it.",
  },
  {
    slug: "craft-explore",
    user: "diego3g",
    repo: "craft",
    rawUrl:
      "https://raw.githubusercontent.com/diego3g/craft/main/skills/craft-explore/SKILL.md",
    githubUrl:
      "https://github.com/diego3g/craft/blob/main/skills/craft-explore/SKILL.md",
    files: [
      "references/adapters/figma.md",
      "references/adapters/html.md",
      "references/adapters/paper.md",
      "references/adapters/pen.md",
      "references/adapters/penpot.md",
      "references/comparison-board.md",
      "references/divergence-axes.md",
    ],
    name: "craft-explore",
    topics: ["visual", "craft", "taste"],
    description:
      "Explore distinct directions for a screen, flow, or element before committing.",
  },
  {
    slug: "craft-setup",
    user: "diego3g",
    repo: "craft",
    rawUrl:
      "https://raw.githubusercontent.com/diego3g/craft/main/skills/craft-setup/SKILL.md",
    githubUrl:
      "https://github.com/diego3g/craft/blob/main/skills/craft-setup/SKILL.md",
    files: [
      "references/adapters/figma.md",
      "references/adapters/html.md",
      "references/adapters/paper.md",
      "references/adapters/pen.md",
      "references/adapters/penpot.md",
      "references/design-md-template.md",
      "references/interview.md",
    ],
    name: "craft-setup",
    topics: ["systems", "visual", "craft"],
    description:
      "Set up a DESIGN.md and design direction before the first screen is designed.",
  },
  {
    slug: "craft-states",
    user: "diego3g",
    repo: "craft",
    rawUrl:
      "https://raw.githubusercontent.com/diego3g/craft/main/skills/craft-states/SKILL.md",
    githubUrl:
      "https://github.com/diego3g/craft/blob/main/skills/craft-states/SKILL.md",
    files: [
      "references/adapters/figma.md",
      "references/adapters/html.md",
      "references/adapters/paper.md",
      "references/adapters/pen.md",
      "references/adapters/penpot.md",
      "references/naming-and-sheets.md",
      "references/state-catalog.md",
    ],
    name: "craft-states",
    topics: ["interaction", "systems", "craft"],
    description:
      "Cover missing interface states before a screen is handed to code.",
  },
  {
    slug: "craft-sync",
    user: "diego3g",
    repo: "craft",
    rawUrl:
      "https://raw.githubusercontent.com/diego3g/craft/main/skills/craft-sync/SKILL.md",
    githubUrl:
      "https://github.com/diego3g/craft/blob/main/skills/craft-sync/SKILL.md",
    files: [
      "references/adapters/figma.md",
      "references/adapters/html.md",
      "references/adapters/paper.md",
      "references/adapters/pen.md",
      "references/adapters/penpot.md",
      "references/detect.md",
      "references/export-diff.md",
      "references/inventory.md",
    ],
    name: "craft-sync",
    topics: ["systems", "frontend", "craft"],
    description:
      "Bring a design system that already lives in code into the design workflow.",
  },
  {
    slug: "craft-system",
    user: "diego3g",
    repo: "craft",
    rawUrl:
      "https://raw.githubusercontent.com/diego3g/craft/main/skills/craft-system/SKILL.md",
    githubUrl:
      "https://github.com/diego3g/craft/blob/main/skills/craft-system/SKILL.md",
    files: [
      "references/adapters/figma.md",
      "references/adapters/html.md",
      "references/adapters/paper.md",
      "references/adapters/pen.md",
      "references/adapters/penpot.md",
      "references/audit-checklist.md",
      "references/component-anatomy.md",
      "references/token-roles.md",
    ],
    name: "craft-system",
    topics: ["systems", "visual", "craft"],
    description:
      "Start or audit a design system, style guide, or token set.",
  },
  {
    slug: "charles-unslop",
    user: "LemonFace0309",
    repo: "charles-skills",
    rawUrl:
      "https://raw.githubusercontent.com/LemonFace0309/charles-skills/main/skills/design/charles-unslop/SKILL.md",
    githubUrl:
      "https://github.com/LemonFace0309/charles-skills/blob/main/skills/design/charles-unslop/SKILL.md",
    files: [
      "references/effects.md",
      "references/rtl.md",
      "references/signs.md",
      "references/tokens.md",
      "references/visuals.md",
    ],
    name: "charles-unslop",
    topics: ["taste", "visual", "craft"],
    description:
      "Turn AI-looking UI into a designed interface with a point of view.",
  },
  {
    slug: "charles-polish",
    user: "LemonFace0309",
    repo: "charles-skills",
    rawUrl:
      "https://raw.githubusercontent.com/LemonFace0309/charles-skills/main/skills/design/charles-polish/SKILL.md",
    githubUrl:
      "https://github.com/LemonFace0309/charles-skills/blob/main/skills/design/charles-polish/SKILL.md",
    files: [
      "references/critique.md",
      "references/storyboard.md",
    ],
    name: "charles-polish",
    topics: ["craft", "visual", "interaction"],
    description:
      "Take a working interface from fine to finished by fixing states, spacing, type, and contrast.",
  },
  {
    slug: "charles-design-principles",
    user: "LemonFace0309",
    repo: "charles-skills",
    rawUrl:
      "https://raw.githubusercontent.com/LemonFace0309/charles-skills/main/skills/design/charles-design-principles/SKILL.md",
    githubUrl:
      "https://github.com/LemonFace0309/charles-skills/blob/main/skills/design/charles-design-principles/SKILL.md",
    files: [
      "references/color.md",
      "references/layers.md",
      "references/layout.md",
      "references/motion.md",
      "references/process.md",
      "references/states.md",
      "references/style.md",
      "references/type.md",
    ],
    name: "charles-design-principles",
    topics: ["visual", "craft", "systems"],
    description:
      "Build and critique UI with alignment, optical spacing, OKLCH color, and type roles.",
  },
  {
    slug: "charles-ux-animation",
    user: "LemonFace0309",
    repo: "charles-skills",
    rawUrl:
      "https://raw.githubusercontent.com/LemonFace0309/charles-skills/main/skills/design/charles-ux-animation/SKILL.md",
    githubUrl:
      "https://github.com/LemonFace0309/charles-skills/blob/main/skills/design/charles-ux-animation/SKILL.md",
    files: [
      "references/recipes.md",
      "references/techniques.md",
    ],
    name: "charles-ux-animation",
    topics: ["motion", "interaction", "craft"],
    description:
      "Decide how an interface moves, including easing, timing, springs, and stagger.",
  },
  {
    slug: "charles-color-analysis",
    user: "LemonFace0309",
    repo: "charles-skills",
    rawUrl:
      "https://raw.githubusercontent.com/LemonFace0309/charles-skills/main/skills/design/charles-color-analysis/SKILL.md",
    githubUrl:
      "https://github.com/LemonFace0309/charles-skills/blob/main/skills/design/charles-color-analysis/SKILL.md",
    files: [
      "references/principles.md",
    ],
    name: "charles-color-analysis",
    topics: ["color", "visual", "craft"],
    description:
      "Critique the color of a graphic, page, app, or palette with measurements.",
  },
  {
    slug: "charles-extract-aesthetic",
    user: "LemonFace0309",
    repo: "charles-skills",
    rawUrl:
      "https://raw.githubusercontent.com/LemonFace0309/charles-skills/main/skills/design/charles-extract-aesthetic/SKILL.md",
    githubUrl:
      "https://github.com/LemonFace0309/charles-skills/blob/main/skills/design/charles-extract-aesthetic/SKILL.md",
    files: [
      "kit/README.md",
      "references/blind-rounds.md",
      "references/effects.md",
      "references/looking.md",
      "references/looks.md",
      "references/write-up.md",
    ],
    name: "charles-extract-aesthetic",
    topics: ["taste", "visual", "craft"],
    description:
      "Extract the visual aesthetic of real examples so the look can be recreated.",
  },
  {
    slug: "charles-find-references",
    user: "LemonFace0309",
    repo: "charles-skills",
    rawUrl:
      "https://raw.githubusercontent.com/LemonFace0309/charles-skills/main/skills/design/charles-find-references/SKILL.md",
    githubUrl:
      "https://github.com/LemonFace0309/charles-skills/blob/main/skills/design/charles-find-references/SKILL.md",
    files: [
      "references/sources.md",
    ],
    name: "charles-find-references",
    topics: ["taste", "visual", "craft"],
    description:
      "Find real, human-made references for an aesthetic described in words or photos.",
  },
  {
    slug: "charles-create-graphics",
    user: "LemonFace0309",
    repo: "charles-skills",
    rawUrl:
      "https://raw.githubusercontent.com/LemonFace0309/charles-skills/main/skills/design/charles-create-graphics/SKILL.md",
    githubUrl:
      "https://github.com/LemonFace0309/charles-skills/blob/main/skills/design/charles-create-graphics/SKILL.md",
    files: [
      "kit/README.md",
      "kit/fusion/README.md",
      "references/american-dynamism.md",
      "references/bitmap-editorial-pictures.md",
      "references/bitmap-editorial.md",
      "references/botanical-pictures.md",
      "references/botanical-poster.md",
      "references/botanical.md",
      "references/construction-grid-pictures.md",
      "references/construction-grid.md",
      "references/editorial-blocks-pictures.md",
      "references/editorial-blocks.md",
      "references/experimental-poster-pictures.md",
      "references/experimental-poster.md",
      "references/finishes.md",
      "references/fragment-photography-pictures.md",
      "references/fragment-photography.md",
      "references/fusion-looks.md",
      "references/fusion.md",
      "references/generated-pictures.md",
      "references/grain-gradient.md",
      "references/halftone-poem-pictures.md",
      "references/halftone-poem.md",
      "references/hard-tech-pictures.md",
      "references/hard-tech.md",
      "references/industrial-tech-pictures.md",
      "references/industrial-tech.md",
      "references/japanese-swiss-pictures.md",
      "references/japanese-swiss.md",
      "references/line-and-spectrum.md",
      "references/magazine-cover-pictures.md",
      "references/magazine-cover.md",
      "references/neo-swiss-pictures.md",
      "references/neo-swiss.md",
      "references/night-glow-pictures.md",
      "references/night-glow.md",
      "references/one-hue-anime-pictures.md",
      "references/one-hue-anime.md",
      "references/poster.md",
      "references/second-world-pictures.md",
      "references/second-world.md",
      "references/soft-focus-bare-pictures.md",
      "references/soft-focus-bare.md",
      "references/soft-focus-pictures.md",
      "references/soft-focus.md",
      "references/space-age-pictures.md",
      "references/space-age.md",
      "references/spectrum-glow.md",
      "references/sports-micrographics-pictures.md",
      "references/sports-micrographics.md",
      "references/stamp-steps.md",
      "references/stamp.md",
      "references/supergraphics.md",
      "references/tech-spec-pictures.md",
      "references/tech-spec.md",
      "references/tells.md",
      "references/torn-portrait-pictures.md",
      "references/torn-portrait.md",
      "references/type-collage-pictures.md",
      "references/type-collage.md",
      "references/words-sets-checks.md",
    ],
    name: "charles-create-graphics",
    topics: ["visual", "typography", "craft"],
    description:
      "Make posters and stamps with live type in a chosen visual look.",
  },
  {
    slug: "charles-store-screenshots",
    user: "LemonFace0309",
    repo: "charles-skills",
    rawUrl:
      "https://raw.githubusercontent.com/LemonFace0309/charles-skills/main/skills/design/charles-store-screenshots/SKILL.md",
    githubUrl:
      "https://github.com/LemonFace0309/charles-skills/blob/main/skills/design/charles-store-screenshots/SKILL.md",
    files: [
      "references/craft.md",
      "references/swipe.md",
    ],
    name: "charles-store-screenshots",
    topics: ["visual", "craft", "frontend"],
    description:
      "Design App Store and Google Play screenshot sets that read as one product.",
  },
  {
    slug: "charles-unreasonable-craft",
    user: "LemonFace0309",
    repo: "charles-skills",
    rawUrl:
      "https://raw.githubusercontent.com/LemonFace0309/charles-skills/main/skills/design/charles-unreasonable-craft/SKILL.md",
    githubUrl:
      "https://github.com/LemonFace0309/charles-skills/blob/main/skills/design/charles-unreasonable-craft/SKILL.md",
    files: [
      "references/assets.md",
      "references/critique.md",
      "references/motion.md",
      "references/verification.md",
    ],
    name: "charles-unreasonable-craft",
    topics: ["taste", "visual", "craft"],
    description:
      "Design web and app interfaces at an award-level bar, without generic AI styling.",
  },
  {
    slug: "unprompted",
    user: "mocasus",
    repo: "unprompted",
    rawUrl:
      "https://raw.githubusercontent.com/mocasus/unprompted/main/skills/unprompted/SKILL.md",
    githubUrl:
      "https://github.com/mocasus/unprompted/blob/main/skills/unprompted/SKILL.md",
    files: [
      "references/layouts-and-microinteractions.md",
      "references/manifesto-and-banned-patterns.md",
      "references/typography-and-color-tokens.md",
    ],
    name: "unprompted",
    topics: ["craft", "visual", "accessibility"],
    description:
      "Apply a direction and evidence gate before shipping interface work.",
  },
  {
    slug: "unprompted-ui",
    user: "mocasus",
    repo: "unprompted",
    rawUrl:
      "https://raw.githubusercontent.com/mocasus/unprompted/main/skills/unprompted-ui/SKILL.md",
    githubUrl:
      "https://github.com/mocasus/unprompted/blob/main/skills/unprompted-ui/SKILL.md",
    name: "unprompted-ui",
    topics: ["visual", "typography", "motion"],
    description:
      "Set visual composition, hierarchy, typography, motion, and performance rules for web interfaces.",
  },
  {
    slug: "unprompted-a11y",
    user: "mocasus",
    repo: "unprompted",
    rawUrl:
      "https://raw.githubusercontent.com/mocasus/unprompted/main/skills/unprompted-a11y/SKILL.md",
    githubUrl:
      "https://github.com/mocasus/unprompted/blob/main/skills/unprompted-a11y/SKILL.md",
    name: "unprompted-a11y",
    topics: ["accessibility", "interaction", "frontend"],
    description:
      "Check contrast, keyboard navigation, focus, landmarks, and form labeling against WCAG 2.2.",
  },
  {
    slug: "unprompted-mobile",
    user: "mocasus",
    repo: "unprompted",
    rawUrl:
      "https://raw.githubusercontent.com/mocasus/unprompted/main/skills/unprompted-mobile/SKILL.md",
    githubUrl:
      "https://github.com/mocasus/unprompted/blob/main/skills/unprompted-mobile/SKILL.md",
    name: "unprompted-mobile",
    topics: ["frontend", "interaction", "visual"],
    description:
      "Reflow interfaces for small screens, including breakpoints, touch targets, and overflow.",
  },
  {
    slug: "unprompted-direction",
    user: "mocasus",
    repo: "unprompted",
    rawUrl:
      "https://raw.githubusercontent.com/mocasus/unprompted/main/skills/unprompted-direction/SKILL.md",
    githubUrl:
      "https://github.com/mocasus/unprompted/blob/main/skills/unprompted-direction/SKILL.md",
    name: "unprompted-direction",
    topics: ["systems", "visual", "craft"],
    description:
      "Create or validate a DESIGN.md and semantic tokens so UI work has a grounded direction.",
  },
  {
    slug: "unprompted-copywriting",
    user: "mocasus",
    repo: "unprompted",
    rawUrl:
      "https://raw.githubusercontent.com/mocasus/unprompted/main/skills/unprompted-copywriting/SKILL.md",
    githubUrl:
      "https://github.com/mocasus/unprompted/blob/main/skills/unprompted-copywriting/SKILL.md",
    name: "unprompted-copywriting",
    topics: ["craft", "visual", "frontend"],
    description:
      "Write direct interface copy, headlines, and microcopy without generic AI phrasing.",
  },
  {
    slug: "design-engineering",
    user: "AgentsORG",
    repo: "design-engineering",
    rawUrl:
      "https://raw.githubusercontent.com/AgentsORG/design-engineering/main/skills/design-engineering/SKILL.md",
    githubUrl:
      "https://github.com/AgentsORG/design-engineering/blob/main/skills/design-engineering/SKILL.md",
    files: [
      "references/anti-patterns/MOC-anti-patterns.md",
      "references/anti-patterns/ai-default-tells.md",
      "references/anti-patterns/code-tells.md",
      "references/anti-patterns/content-authenticity.md",
      "references/anti-patterns/copy-tells.md",
      "references/anti-patterns/leftovers-and-leaks.md",
      "references/anti-patterns/screenshot-critique.md",
      "references/anti-patterns/unslop-pass.md",
      "references/commands/MOC-commands.md",
      "references/commands/cmd-a11y.md",
      "references/commands/cmd-break.md",
      "references/commands/cmd-council.md",
      "references/commands/cmd-film.md",
      "references/commands/cmd-grade.md",
      "references/commands/cmd-mobile.md",
      "references/commands/cmd-motion.md",
      "references/commands/cmd-polish.md",
      "references/commands/cmd-review.md",
      "references/commands/cmd-ship.md",
      "references/commands/cmd-small.md",
      "references/commands/cmd-sound.md",
      "references/commands/cmd-stage.md",
      "references/commands/cmd-svg.md",
      "references/commands/cmd-tells.md",
      "references/commands/cmd-tokens.md",
      "references/components/MOC-components.md",
      "references/components/accessibility-baseline.md",
      "references/components/agent-ready-interfaces.md",
      "references/components/agent-trace-states.md",
      "references/components/avatar-systems.md",
      "references/components/cards-design.md",
      "references/components/component-api-design.md",
      "references/components/component-behavior-spec.md",
      "references/components/component-confusables.md",
      "references/components/copy-voice.md",
      "references/components/dashboard-tells.md",
      "references/components/destructive-actions.md",
      "references/components/drawing-toolbar.md",
      "references/components/empty-loading-states.md",
      "references/components/forms-behavior.md",
      "references/components/forms-validation.md",
      "references/components/hover-states-subtle.md",
      "references/components/icon-systems.md",
      "references/components/interaction-personality.md",
      "references/components/keyboard-patterns.md",
      "references/components/measured-skeletons.md",
      "references/components/optimistic-updates.md",
      "references/components/presence-signals.md",
      "references/components/press-and-pending-states.md",
      "references/components/reorder-insertion-cue.md",
      "references/components/screen-reader-announcements.md",
      "references/components/sonner-api-surface.md",
      "references/components/sonner-usage.md",
      "references/components/streaming-chat-scroll.md",
      "references/components/strings-and-locale.md",
      "references/components/touch-and-focus.md",
      "references/components/ui-polish-pass.md",
      "references/components/wcag-thresholds.md",
      "references/diagram/MOC-diagram.md",
      "references/diagram/diagram-craft.md",
      "references/diagram/diagram-decision.md",
      "references/diagram/diagram-design-reconciliation.md",
      "references/diagram/tldraw-canvas.md",
      "references/faux-ui/MOC-faux-ui.md",
      "references/faux-ui/bento-grids.md",
      "references/faux-ui/demo-cursor-and-touch.md",
      "references/faux-ui/demo-rehearsal.md",
      "references/faux-ui/demo-story-and-loops.md",
      "references/faux-ui/faux-ui-restraint.md",
      "references/faux-ui/product-shot-framing.md",
      "references/faux-ui/stageshow-reconciliation.md",
      "references/launch-video/MOC-launch-video.md",
      "references/launch-video/cinetic-reconciliation.md",
      "references/launch-video/film-as-function-of-time.md",
      "references/launch-video/hyperframes-reconciliation.md",
      "references/launch-video/launch-video-cuts.md",
      "references/launch-video/launch-video-formats.md",
      "references/launch-video/launch-video-motion.md",
      "references/launch-video/launch-video-registers.md",
      "references/launch-video/launch-video-review.md",
      "references/launch-video/launch-video-seams.md",
      "references/launch-video/launch-video-structure.md",
      "references/launch-video/launch-video-type.md",
      "references/launch-video/launch-video-ui-demo.md",
      "references/launch-video/scenario-kinetic-reconciliation.md",
      "references/layout/MOC-layout.md",
      "references/layout/grouping-by-space.md",
      "references/layout/growth-and-overflow.md",
      "references/layout/information-architecture.md",
      "references/layout/logical-properties-rtl.md",
      "references/layout/marketing-surface-rules.md",
      "references/layout/mobile-platform-layer.md",
      "references/layout/page-frame.md",
      "references/layout/scroll-anchoring.md",
      "references/layout/share-and-crawl-metadata.md",
      "references/layout/sticky-and-scroll-tells.md",
      "references/layout/url-as-state.md",
      "references/layout/viewport-custom-design.md",
      "references/meta/agentation-workflow.md",
      "references/meta/astryx-reconciliation.md",
      "references/meta/build-a-tool.md",
      "references/meta/change-scoped-review.md",
      "references/meta/cross-model-testing.md",
      "references/meta/design-benchmarks.md",
      "references/meta/design-moves.md",
      "references/meta/design-system-docs.md",
      "references/meta/design-vocabulary.md",
      "references/meta/directing-agents.md",
      "references/meta/disambiguation.md",
      "references/meta/gotchas.md",
      "references/meta/grading-rubric.md",
      "references/meta/interfaces-reconciliation.md",
      "references/meta/pov.md",
      "references/meta/production-baseline.md",
      "references/meta/prototype-picker.md",
      "references/meta/reading-others-interfaces.md",
      "references/meta/review-checklist.md",
      "references/meta/review-format.md",
      "references/meta/routing-table.md",
      "references/meta/shadcn-reconciliation.md",
      "references/meta/ship-check.md",
      "references/meta/skill-docs-pages.md",
      "references/meta/skill-router.md",
      "references/meta/skill-writing-rules.md",
      "references/meta/stacking-chains.md",
      "references/meta/stress-scenarios.md",
      "references/meta/taste-capture.md",
      "references/meta/ui-sdk-reconciliation.md",
      "references/meta/upstream-skill-lifecycle.md",
      "references/meta/using-design-file.md",
      "references/meta/using-design-md.md",
      "references/meta/vibe-to-generator.md",
      "references/meta/worst-case-values.md",
      "references/motion/MOC-motion.md",
      "references/motion/animated-hit-testing.md",
      "references/motion/animation-decision-framework.md",
      "references/motion/animation-removal-hazards.md",
      "references/motion/animations-dev-curriculum.md",
      "references/motion/clip-path-tricks.md",
      "references/motion/compose-subtract-asymmetry.md",
      "references/motion/cross-blur-transitions.md",
      "references/motion/css-conventions.md",
      "references/motion/debugging-animations.md",
      "references/motion/distance-falloff-propagation.md",
      "references/motion/duration-table.md",
      "references/motion/easing-curves.md",
      "references/motion/expo-navigation-motion.md",
      "references/motion/expo-tool-ladder.md",
      "references/motion/fly-not-teleport.md",
      "references/motion/frame-rate-independence.md",
      "references/motion/gesture-momentum.md",
      "references/motion/gesture-phases.md",
      "references/motion/hover-default-imperative.md",
      "references/motion/hover-intent-timing.md",
      "references/motion/lerp-breathing.md",
      "references/motion/momentum-projection.md",
      "references/motion/morphing-icons.md",
      "references/motion/motion-choreography.md",
      "references/motion/multi-segment-shake.md",
      "references/motion/never-scale-from-zero.md",
      "references/motion/performance-discipline.md",
      "references/motion/prefers-reduced-motion.md",
      "references/motion/react-native-motion.md",
      "references/motion/reduced-motion-by-pointer.md",
      "references/motion/responsive-feedback.md",
      "references/motion/shared-letter-morph.md",
      "references/motion/sonner-principles.md",
      "references/motion/spring-animations.md",
      "references/motion/stagger-choreography.md",
      "references/motion/text-morph-engine.md",
      "references/motion/transform-mastery.md",
      "references/motion/transform-opacity-only.md",
      "references/motion/tray-rules.md",
      "references/philosophy/MOC-philosophy.md",
      "references/philosophy/apple-design-principles.md",
      "references/philosophy/articulate-precisely.md",
      "references/philosophy/beauty-is-leverage.md",
      "references/philosophy/data-is-content.md",
      "references/philosophy/delight-impact-curve.md",
      "references/philosophy/dependency-discipline.md",
      "references/philosophy/feeling-right.md",
      "references/philosophy/library-picks.md",
      "references/philosophy/marketing-vs-product-ui.md",
      "references/philosophy/pointing-beats-describing.md",
      "references/philosophy/states-are-the-work.md",
      "references/philosophy/taste-is-trained.md",
      "references/philosophy/unseen-details-compound.md",
      "references/sound/MOC-sound.md",
      "references/sound/designed-sfx-anatomy.md",
      "references/sound/earshot-reconciliation.md",
      "references/sound/haptic-feedback.md",
      "references/sound/launch-video-music.md",
      "references/sound/launch-video-sound.md",
      "references/sound/sound-decision-framework.md",
      "references/sound/sound-from-motion.md",
      "references/sound/sound-generation-elevenlabs.md",
      "references/sound/sound-generation-open-source.md",
      "references/sound/sound-licensing.md",
      "references/sound/sound-motion-sync.md",
      "references/sound/sound-palette.md",
      "references/sound/sound-playback-web.md",
      "references/sound/sound-spec.md",
      "references/sound/web-haptics-reconciliation.md",
      "references/surface/MOC-surface.md",
      "references/surface/border-radius.md",
      "references/surface/color-monochromatic.md",
      "references/surface/color-scales-oklch.md",
      "references/surface/color-token-tiers.md",
      "references/surface/contrast-and-color-scheme.md",
      "references/surface/dark-mode.md",
      "references/surface/depth-and-nesting.md",
      "references/surface/gradient-interpolation.md",
      "references/surface/oklch-gamut-and-migration.md",
      "references/surface/overlay-dismissal-stack.md",
      "references/surface/palette-step-roles.md",
      "references/surface/shadows-whisper.md",
      "references/surface/translucent-materials.md",
      "references/surface/visual-imperfection.md",
      "references/surface/z-index-strategy.md",
      "references/svg/MOC-svg.md",
      "references/svg/fun-isometric-reconciliation.md",
      "references/svg/isometric-stickers.md",
      "references/svg/svg-animation.md",
      "references/svg/svg-creation.md",
      "references/svg/svg-path-morphing.md",
      "references/svg/video-to-vector-pipeline.md",
      "references/typography/MOC-typography.md",
      "references/typography/line-behavior.md",
      "references/typography/line-length-tracking.md",
      "references/typography/mobile-type-pin.md",
      "references/typography/opentype-features-and-axes.md",
      "references/typography/type-scale-and-rhythm.md",
      "references/typography/typography-humanity.md",
    ],
    name: "design-engineering",
    topics: ["craft", "visual", "motion", "interaction"],
    description:
      "Review and improve interface craft across motion, typography, color, layout, accessibility, sound, and AI-default tells.",
  },
  {
    slug: "review-docs",
    user: "petergyang",
    repo: "human-review",
    rawUrl:
      "https://raw.githubusercontent.com/petergyang/human-review/main/src/skills/review-docs/SKILL.md",
    githubUrl:
      "https://github.com/petergyang/human-review/blob/main/src/skills/review-docs/SKILL.md",
    name: "human-review",
    topics: ["tooling", "craft", "frontend"],
    description:
      "Open a doc, HTML file, or localhost page so the user can edit text and leave anchored comments.",
  },
  {
    slug: "review-photo",
    user: "petergyang",
    repo: "human-review",
    rawUrl:
      "https://raw.githubusercontent.com/petergyang/human-review/main/src/skills/review-photo/SKILL.md",
    githubUrl:
      "https://github.com/petergyang/human-review/blob/main/src/skills/review-photo/SKILL.md",
    name: "human-review",
    topics: ["visual", "craft", "tooling"],
    description:
      "Review images and screenshots in the browser, with keep or reject picks and pinned comments.",
  },
  {
    slug: "review-video",
    user: "petergyang",
    repo: "human-review",
    rawUrl:
      "https://raw.githubusercontent.com/petergyang/human-review/main/src/skills/review-video/SKILL.md",
    githubUrl:
      "https://github.com/petergyang/human-review/blob/main/src/skills/review-video/SKILL.md",
    name: "human-review",
    topics: ["video", "craft", "tooling"],
    description:
      "Review a local video in the browser with frame-accurate comments and timestamps.",
  },
  {
    slug: "claymation",
    user: "elithrar",
    repo: "dotfiles",
    rawUrl:
      "https://raw.githubusercontent.com/elithrar/dotfiles/main/.agents/skills/claymation/SKILL.md",
    githubUrl:
      "https://github.com/elithrar/dotfiles/blob/main/.agents/skills/claymation/SKILL.md",
    files: [
      "references/motion.md",
      "references/set-light-lens.md",
      "references/shapes.md",
      "references/web-and-games.md",
    ],
    name: "claymation",
    topics: ["3d", "visual", "motion"],
    description:
      "Make claymation-style 3D scenes, loops, and web pages with three.js, including stop-motion timing and studio lighting.",
  },
  {
    slug: "design-taste",
    user: "kemiljk",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/kemiljk/skills/main/skills/dxe-design-taste/SKILL.md",
    githubUrl:
      "https://github.com/kemiljk/skills/blob/main/skills/dxe-design-taste/SKILL.md",
    files: [
      "references/research.md",
    ],
    name: "dxe-design-taste",
    topics: ["taste", "visual", "craft"],
    description:
      "Shape the look of an app or website from personal taste and visual references, and set a taste baseline.",
  },
  {
    slug: "dopedesign",
    user: "cheesesocrates",
    repo: "dopedesign",
    rawUrl:
      "https://raw.githubusercontent.com/cheesesocrates/dopedesign/main/skills/dopedesign/SKILL.md",
    githubUrl:
      "https://github.com/cheesesocrates/dopedesign/blob/main/skills/dopedesign/SKILL.md",
    files: [
      "references/3d-product.md",
      "references/anti-template.md",
      "references/apple-style.md",
      "references/build-checklist.md",
      "references/expensive.md",
      "references/final-qa.md",
      "references/general.md",
      "references/genres/agency-studio.md",
      "references/genres/ai-product.md",
      "references/genres/brand-identity.md",
      "references/genres/ecommerce-d2c.md",
      "references/genres/editorial.md",
      "references/genres/education-culture.md",
      "references/genres/event.md",
      "references/genres/fashion-beauty.md",
      "references/genres/fintech.md",
      "references/genres/food-drink.md",
      "references/genres/game-entertainment.md",
      "references/genres/mobile-app.md",
      "references/genres/portfolio.md",
      "references/genres/product-launch.md",
      "references/genres/saas.md",
      "references/genres/web3-crypto.md",
      "references/genres/wellness.md",
      "references/motion-system.md",
      "references/motion-weight.md",
      "references/page-choices.md",
      "references/signature-motion.md",
      "references/transitions.md",
    ],
    name: "dopedesign",
    topics: ["visual", "craft", "frontend"],
    description:
      "Design and build a website that looks art-directed, tuned to the kind of site it is.",
  },
  {
    slug: "d2c",
    user: "wizstar-ai",
    repo: "d2c",
    rawUrl:
      "https://raw.githubusercontent.com/wizstar-ai/d2c/main/SKILL.md",
    githubUrl:
      "https://github.com/wizstar-ai/d2c/blob/main/SKILL.md",
    files: [
      "references/component-selection.md",
      "references/css-mapping.md",
      "references/design-fidelity.md",
      "references/icon-and-assets.md",
      "references/interaction-and-state.md",
      "references/layout-rules.md",
      "references/reading-figma.md",
      "references/repair-round.md",
      "references/requirement-mapping.md",
    ],
    name: "d2c",
    topics: ["frontend", "systems", "visual"],
    description:
      "Implement a Figma design in an existing React or Vue project, then verify it in a real browser.",
  },
  {
    slug: "ethilume",
    user: "mzsan",
    repo: "ethilume",
    rawUrl:
      "https://raw.githubusercontent.com/mzsan/ethilume/main/skills/ethilume/SKILL.md",
    githubUrl:
      "https://github.com/mzsan/ethilume/blob/main/skills/ethilume/SKILL.md",
    files: [
      "references/accessibility.md",
      "references/ai-products.md",
      "references/any-market.md",
      "references/behaviour.md",
      "references/builder-rules.md",
      "references/cognitive-load.md",
      "references/colour-and-choice.md",
      "references/dark-patterns.md",
      "references/ethics.md",
      "references/evidence.md",
      "references/lead-critique.md",
      "references/method.md",
      "references/money-patterns.md",
      "references/output-formats.md",
      "references/pattern-finder.md",
      "references/patterns.md",
      "references/playbooks.md",
      "references/principles.md",
      "references/regulation.md",
      "references/worked-example.md",
    ],
    name: "ethilume",
    topics: ["interaction", "craft", "accessibility"],
    description:
      "Review product flows, separate fair persuasion from dark patterns, and recommend a clear next step.",
  },
  {
    slug: "design-principles",
    user: "frankchu91",
    repo: "elemental-agent-skills",
    rawUrl:
      "https://raw.githubusercontent.com/frankchu91/elemental-agent-skills/main/skills/design-principles/SKILL.md",
    githubUrl:
      "https://github.com/frankchu91/elemental-agent-skills/blob/main/skills/design-principles/SKILL.md",
    files: [
      "templates/PRINCIPLES.md",
    ],
    name: "design-principles",
    topics: ["systems", "craft", "taste"],
    description:
      "Establish and apply a small set of design principles an agent can use to resolve recurring tradeoffs.",
  },
  {
    slug: "lettering-logo",
    user: "Vieeeeeee",
    repo: "design-skills",
    rawUrl:
      "https://raw.githubusercontent.com/Vieeeeeee/design-skills/main/skills/lettering-logo/SKILL.md",
    githubUrl:
      "https://github.com/Vieeeeeee/design-skills/blob/main/skills/lettering-logo/SKILL.md",
    files: [
      "references/任务书模板.md",
      "references/动画任务书模板.md",
      "references/找图工具.md",
    ],
    name: "lettering-logo",
    topics: ["typography", "visual", "craft"],
    description:
      "Design lettering, wordmarks, and type animation from references and a written brief.",
  },
  {
    slug: "poster-design",
    user: "Vieeeeeee",
    repo: "design-skills",
    rawUrl:
      "https://raw.githubusercontent.com/Vieeeeeee/design-skills/main/skills/poster-design/SKILL.md",
    githubUrl:
      "https://github.com/Vieeeeeee/design-skills/blob/main/skills/poster-design/SKILL.md",
    files: [
      "references/任务书模板.md",
      "references/找图工具.md",
    ],
    name: "poster-design",
    topics: ["visual", "typography", "craft"],
    description:
      "Design a poster with one clear idea, a main title, and references that set the visual direction.",
  },
  {
    slug: "zuotiqu",
    user: "AsperforMias",
    repo: "zuotiqu",
    rawUrl:
      "https://raw.githubusercontent.com/AsperforMias/zuotiqu/main/SKILL.md",
    githubUrl:
      "https://github.com/AsperforMias/zuotiqu/blob/main/SKILL.md",
    files: [
      "references/brief-template.md",
      "references/directions.md",
      "references/drafts.md",
      "references/iterate.md",
      "references/judge.md",
      "references/picker-spec.md",
      "references/plan-template.md",
      "references/research.md",
      "references/sessions.md",
      "references/walkthrough.md",
    ],
    name: "zuotiqu",
    topics: ["taste", "visual", "interaction"],
    description:
      "Turn a vague design request into choices the user can compare in the browser until a direction is settled.",
  },
  {
    slug: "optical-geometry",
    user: "MatoMusha",
    repo: "unwonky",
    rawUrl:
      "https://raw.githubusercontent.com/MatoMusha/unwonky/main/skills/optical-geometry/SKILL.md",
    githubUrl:
      "https://github.com/MatoMusha/unwonky/blob/main/skills/optical-geometry/SKILL.md",
    files: [
      "arrangement.md",
    ],
    name: "optical-geometry",
    topics: ["visual", "craft", "systems"],
    description:
      "Measure a visual component and correct curves, insets, gaps, alignment, and contrast.",
  },
  {
    slug: "spacing",
    user: "MatoMusha",
    repo: "unwonky",
    rawUrl:
      "https://raw.githubusercontent.com/MatoMusha/unwonky/main/skills/spacing/SKILL.md",
    githubUrl:
      "https://github.com/MatoMusha/unwonky/blob/main/skills/spacing/SKILL.md",
    files: [
      "references.md",
    ],
    name: "spacing",
    topics: ["visual", "craft", "systems"],
    description:
      "Fix spacing so an interface uses a small set of gaps and aligned edges.",
  },
  {
    slug: "ui-motion",
    user: "norwelltw",
    repo: "ui-motion",
    rawUrl:
      "https://raw.githubusercontent.com/norwelltw/ui-motion/main/skills/ui-motion/SKILL.md",
    githubUrl:
      "https://github.com/norwelltw/ui-motion/blob/main/skills/ui-motion/SKILL.md",
    files: [
      "examples/editorial/SHOTS.md",
      "examples/expense-post/SHOTS.md",
      "examples/glass/SHOTS.md",
      "examples/heat-pump/SHOTS.md",
      "examples/heat-pump/facts.md",
      "examples/invoice-card/SHOTS.md",
      "examples/launch-film/SHOTS.md",
      "examples/logo-sting/SHOTS.md",
      "examples/night-train/SHOTS.md",
      "examples/night-train/facts.md",
      "examples/night/SHOTS.md",
      "examples/phone/SHOTS.md",
      "examples/pop/SHOTS.md",
      "examples/results/SHOTS.md",
      "examples/results/facts.md",
      "examples/spare-change/SHOTS.md",
      "examples/swiss/SHOTS.md",
      "examples/turns/SHOTS.md",
      "kit/SHOTS.md",
      "references/ambient.md",
      "references/art-direction.md",
      "references/brand.md",
      "references/copying.md",
      "references/corpus.md",
      "references/data.md",
      "references/directing.md",
      "references/drawn.md",
      "references/elements.md",
      "references/explainer.md",
      "references/footage.md",
      "references/hyperframes.md",
      "references/interface.md",
      "references/jury.md",
      "references/logo.md",
      "references/look.md",
      "references/matter.md",
      "references/measured.md",
      "references/paper.md",
      "references/pattern.md",
      "references/phone.md",
      "references/real-interfaces.md",
      "references/recreate.md",
      "references/scenes.md",
      "references/sound.md",
      "references/stage.md",
      "references/text.md",
      "references/transitions.md",
      "references/turns.md",
      "references/type.md",
      "references/voice.md",
    ],
    name: "ui-motion",
    topics: ["motion", "video", "visual"],
    description:
      "Make a motion-design film or animated visual from code for launches, demos, and explainers.",
  },
  {
    slug: "handpicked-ui-design",
    user: "behkha",
    repo: "handpicked-ui-design",
    rawUrl:
      "https://raw.githubusercontent.com/behkha/handpicked-ui-design/main/skills/handpicked-ui-design/SKILL.md",
    githubUrl:
      "https://github.com/behkha/handpicked-ui-design/blob/main/skills/handpicked-ui-design/SKILL.md",
    files: [
      "directions/kind/admin_panel.md",
      "directions/kind/ai_assistant.md",
      "directions/kind/booking_service.md",
      "directions/kind/brand.md",
      "directions/kind/content_editorial.md",
      "directions/kind/dashboard.md",
      "directions/kind/data_app.md",
      "directions/kind/device_utility.md",
      "directions/kind/ecommerce.md",
      "directions/kind/finance.md",
      "directions/kind/landing_page.md",
      "directions/kind/productivity.md",
      "directions/kind/social_community.md",
      "directions/kind/tracker.md",
      "directions/kind/web_app.md",
      "directions/platform/android.md",
      "directions/platform/desktop_web.md",
      "directions/platform/ios.md",
      "directions/platform/macos.md",
      "directions/platform/mobile_web.md",
      "directions/platform/watchos.md",
      "directions/platform/windows.md",
      "directions/style/bold_graphic.md",
      "directions/style/brutalist.md",
      "directions/style/cinematic.md",
      "directions/style/corporate.md",
      "directions/style/editorial.md",
      "directions/style/experimental.md",
      "directions/style/futuristic.md",
      "directions/style/glassmorphism.md",
      "directions/style/luxury.md",
      "directions/style/material.md",
      "directions/style/minimal.md",
      "directions/style/natural.md",
      "directions/style/playful.md",
      "directions/style/soft.md",
      "directions/style/technical.md",
      "references/anti-patterns.md",
      "references/components.md",
      "references/design-philosophy.md",
      "references/design-tokens.md",
      "references/evidence.md",
      "references/layouts.md",
      "references/typography.md",
    ],
    name: "handpicked-ui-design",
    topics: ["visual", "taste", "craft"],
    description:
      "Decide how a page, dashboard, or component should look before the first line of interface code.",
  },
  {
    slug: "find-me-a-prompt",
    user: "emilkowalski",
    repo: "skills",
    rawUrl:
      "https://raw.githubusercontent.com/emilkowalski/skills/main/skills/find-me-a-prompt/SKILL.md",
    githubUrl:
      "https://github.com/emilkowalski/skills/blob/main/skills/find-me-a-prompt/SKILL.md",
    files: [
      "PROMPTS.md",
    ],
    name: "find-me-a-prompt",
    topics: ["craft", "frontend", "tooling"],
    description:
      "Look at a project and pick the interface prompts that fit it, then run the one you choose.",
  },
  {
    slug: "ui-closeups",
    user: "smmd999",
    repo: "ui-closeups",
    rawUrl:
      "https://raw.githubusercontent.com/smmd999/ui-closeups/main/SKILL.md",
    githubUrl:
      "https://github.com/smmd999/ui-closeups/blob/main/SKILL.md",
    files: [
      "RULES.md",
    ],
    name: "ui-closeups",
    topics: ["visual", "craft", "frontend"],
    description:
      "Make close-up images of an existing product UI, or design new component shots from scratch.",
  },
  {
    slug: "ui-motion",
    user: "smmd999",
    repo: "ui-motion",
    rawUrl:
      "https://raw.githubusercontent.com/smmd999/ui-motion/main/SKILL.md",
    githubUrl:
      "https://github.com/smmd999/ui-motion/blob/main/SKILL.md",
    files: [
      "RULES.md",
    ],
    name: "ui-motion",
    topics: ["motion", "visual", "video"],
    description:
      "Design an original UI microinteraction and deliver it as a short motion video.",
  },
  {
    slug: "design-principles",
    user: "YukiagoTpf",
    repo: "design-principles",
    rawUrl:
      "https://raw.githubusercontent.com/YukiagoTpf/design-principles/main/skills/design-principles/SKILL.md",
    githubUrl:
      "https://github.com/YukiagoTpf/design-principles/blob/main/skills/design-principles/SKILL.md",
    files: [
      "SOURCES.md",
      "references/color/by-audience.md",
      "references/color/direction.md",
      "references/color/food-and-brand.md",
      "references/color/harmony.md",
      "references/color/legibility.md",
      "references/color/perception.md",
      "references/color/tones.md",
      "references/data/charts.md",
      "references/data/diagrams.md",
      "references/data/engineering-charts.md",
      "references/data/maps.md",
      "references/data/tables.md",
      "references/data/wide-tables.md",
      "references/emphasis/expressive-techniques.md",
      "references/emphasis/focal-point.md",
      "references/emphasis/scale-contrast.md",
      "references/emphasis/visual-idea.md",
      "references/fix/color.md",
      "references/fix/image-and-data.md",
      "references/fix/layout.md",
      "references/fix/mood.md",
      "references/fix/type.md",
      "references/image/cropping.md",
      "references/image/text-on-image.md",
      "references/image/without-photos.md",
      "references/layout/alignment-and-grid.md",
      "references/layout/balance-and-proportion.md",
      "references/layout/grouping-and-spacing.md",
      "references/layout/information-priority.md",
      "references/layout/margins-and-density.md",
      "references/layout/reading-flow.md",
      "references/medium/catalog.md",
      "references/medium/logo.md",
      "references/medium/long-form.md",
      "references/medium/poster.md",
      "references/medium/slides-and-briefs.md",
      "references/medium/web-page.md",
      "references/styles/energetic.md",
      "references/styles/gentle.md",
      "references/styles/premium.md",
      "references/styles/retro-and-regional.md",
      "references/styles/season-and-age.md",
      "references/styles/trustworthy.md",
      "references/styles/typographic.md",
      "references/type/body-text.md",
      "references/type/choosing-fonts.md",
      "references/type/code.md",
      "references/type/display-titles.md",
      "references/type/mixed-scripts.md",
    ],
    name: "design-principles",
    topics: ["visual", "typography", "color"],
    description:
      "Apply visual design principles for layout, type, color, tables, and charts when a page looks cramped or hard to read.",
  },
  {
    slug: "premium-site-audit",
    user: "ashukumar-tech",
    repo: "premium-site-audit-skill",
    rawUrl:
      "https://raw.githubusercontent.com/ashukumar-tech/premium-site-audit-skill/main/skills/premium-site-audit/SKILL.md",
    githubUrl:
      "https://github.com/ashukumar-tech/premium-site-audit-skill/blob/main/skills/premium-site-audit/SKILL.md",
    files: [
      "references/patterns.md",
    ],
    name: "premium-site-audit",
    topics: ["visual", "craft", "interaction"],
    description:
      "Audit why a site feels cheap or generic, then fix it with small interactions and polish.",
  },
  {
    slug: "ui-skill",
    user: "sagara-ds",
    repo: "ui-skill",
    rawUrl:
      "https://raw.githubusercontent.com/sagara-ds/ui-skill/main/SKILL.md",
    githubUrl:
      "https://github.com/sagara-ds/ui-skill/blob/main/SKILL.md",
    name: "ui-skill",
    topics: ["visual", "systems", "interaction"],
    description:
      "Replace generic AI interface styling with hierarchy, spacing, type, color, and touch-target rules.",
  },
  {
    slug: "design-studio",
    user: "pducharme",
    repo: "design-studio",
    rawUrl:
      "https://raw.githubusercontent.com/pducharme/design-studio/main/skills/design-studio/SKILL.md",
    githubUrl:
      "https://github.com/pducharme/design-studio/blob/main/skills/design-studio/SKILL.md",
    files: [
      "references/apple-native.md",
      "references/patterns.md",
      "references/selection-and-score.md",
      "references/theme-language.md",
    ],
    name: "design-studio",
    topics: ["visual", "craft", "frontend"],
    description:
      "Design, redesign, or audit websites, native apps, dashboards, and design systems.",
  },
  {
    slug: "rondo-frontend",
    user: "baogutang",
    repo: "rondo-frontend",
    rawUrl:
      "https://raw.githubusercontent.com/baogutang/rondo-frontend/main/skills/rondo-frontend/SKILL.md",
    githubUrl:
      "https://github.com/baogutang/rondo-frontend/blob/main/skills/rondo-frontend/SKILL.md",
    files: [
      "references/evolve.md",
      "references/floor.md",
      "references/hours.md",
      "references/look.md",
      "references/motion.md",
      "references/parts.md",
      "references/say.md",
      "start/done.md",
      "start/lessons.md",
      "start/taste.md",
    ],
    name: "rondo-frontend",
    topics: ["visual", "taste", "frontend"],
    description:
      "Set the visual standard for a page, dashboard, or component before other interface work.",
  },
  {
    slug: "ios-visual-taste",
    user: "zhast",
    repo: "ios-skills",
    rawUrl:
      "https://raw.githubusercontent.com/zhast/ios-skills/main/skills/ios-visual-taste/SKILL.md",
    githubUrl:
      "https://github.com/zhast/ios-skills/blob/main/skills/ios-visual-taste/SKILL.md",
    files: [
      "references/review-examples.md",
    ],
    name: "ios-visual-taste",
    topics: ["visual", "taste", "typography"],
    description:
      "Refine native iOS interfaces with a coherent type system, hierarchy, and composition.",
  },
  {
    slug: "ios-minimal-ui",
    user: "zhast",
    repo: "ios-skills",
    rawUrl:
      "https://raw.githubusercontent.com/zhast/ios-skills/main/skills/ios-minimal-ui/SKILL.md",
    githubUrl:
      "https://github.com/zhast/ios-skills/blob/main/skills/ios-minimal-ui/SKILL.md",
    files: [
      "references/state-and-copy-examples.md",
    ],
    name: "ios-minimal-ui",
    topics: ["visual", "craft", "accessibility"],
    description:
      "Simplify copy and hierarchy in native iOS flows without hiding important information.",
  },
  {
    slug: "ios-adaptive-layout",
    user: "zhast",
    repo: "ios-skills",
    rawUrl:
      "https://raw.githubusercontent.com/zhast/ios-skills/main/skills/ios-adaptive-layout/SKILL.md",
    githubUrl:
      "https://github.com/zhast/ios-skills/blob/main/skills/ios-adaptive-layout/SKILL.md",
    name: "ios-adaptive-layout",
    topics: ["frontend", "visual", "systems"],
    description:
      "Fix cramped or misplaced iOS controls across orientations, window sizes, and displays.",
  },
  {
    slug: "ios-app-icon-design",
    user: "zhast",
    repo: "ios-skills",
    rawUrl:
      "https://raw.githubusercontent.com/zhast/ios-skills/main/skills/ios-app-icon-design/SKILL.md",
    githubUrl:
      "https://github.com/zhast/ios-skills/blob/main/skills/ios-app-icon-design/SKILL.md",
    files: [
      "references/icon-composer.md",
      "references/research.md",
    ],
    name: "ios-app-icon-design",
    topics: ["visual", "craft"],
    description:
      "Design an original iOS app icon and check how it reads at small sizes.",
  },
  {
    slug: "ios-app-store-screenshots",
    user: "zhast",
    repo: "ios-skills",
    rawUrl:
      "https://raw.githubusercontent.com/zhast/ios-skills/main/skills/ios-app-store-screenshots/SKILL.md",
    githubUrl:
      "https://github.com/zhast/ios-skills/blob/main/skills/ios-app-store-screenshots/SKILL.md",
    name: "ios-app-store-screenshots",
    topics: ["visual", "craft", "frontend"],
    description:
      "Compose an App Store screenshot gallery from the real app build.",
  },
  {
    slug: "ios-character-motion",
    user: "zhast",
    repo: "ios-skills",
    rawUrl:
      "https://raw.githubusercontent.com/zhast/ios-skills/main/skills/ios-character-motion/SKILL.md",
    githubUrl:
      "https://github.com/zhast/ios-skills/blob/main/skills/ios-character-motion/SKILL.md",
    files: [
      "references/mascot-design.md",
      "references/native-rendering.md",
      "references/research.md",
    ],
    name: "ios-character-motion",
    topics: ["motion", "visual", "interaction"],
    description:
      "Design native iOS character motion and restrained state transitions.",
  },
  {
    slug: "ios-animation-performance",
    user: "zhast",
    repo: "ios-skills",
    rawUrl:
      "https://raw.githubusercontent.com/zhast/ios-skills/main/skills/ios-animation-performance/SKILL.md",
    githubUrl:
      "https://github.com/zhast/ios-skills/blob/main/skills/ios-animation-performance/SKILL.md",
    files: [
      "references/metrics.md",
    ],
    name: "ios-animation-performance",
    topics: ["motion", "performance", "frontend"],
    description:
      "Find repeatable iOS animation and scroll stutters and check them with frame evidence.",
  },
  {
    slug: "ios-ui-verification",
    user: "zhast",
    repo: "ios-skills",
    rawUrl:
      "https://raw.githubusercontent.com/zhast/ios-skills/main/skills/ios-ui-verification/SKILL.md",
    githubUrl:
      "https://github.com/zhast/ios-skills/blob/main/skills/ios-ui-verification/SKILL.md",
    files: [
      "references/accessibility.md",
    ],
    name: "ios-ui-verification",
    topics: ["testing", "visual", "accessibility"],
    description:
      "Check gestures, type, accessibility, and empty or error states after iOS interface edits.",
  },
  {
    slug: "premium-interface-engineering",
    user: "borhanibarbod",
    repo: "premium-interface-engineering",
    rawUrl:
      "https://raw.githubusercontent.com/borhanibarbod/premium-interface-engineering/main/SKILL.md",
    githubUrl:
      "https://github.com/borhanibarbod/premium-interface-engineering/blob/main/SKILL.md",
    files: [
      "references/advanced-design-sources.md",
      "references/decision-engine.md",
      "references/interaction-recipes.md",
      "references/library-catalog.md",
      "references/motion-system.md",
      "references/platform-adapters.md",
      "references/sources.md",
      "references/verification.md",
      "references/visual-system.md",
    ],
    name: "premium-interface-engineering",
    topics: ["visual", "motion", "craft"],
    description:
      "Design, refine, and audit a distinctive interface, then check the result against the original screen.",
  },
  {
    slug: "rtl-design",
    user: "FatemehKhosravi002",
    repo: "rtl-design-skill",
    rawUrl:
      "https://raw.githubusercontent.com/FatemehKhosravi002/rtl-design-skill/main/SKILL.md",
    githubUrl:
      "https://github.com/FatemehKhosravi002/rtl-design-skill/blob/main/SKILL.md",
    files: [
      "examples/README.md",
    ],
    name: "rtl-design",
    topics: ["typography", "accessibility", "frontend"],
    description:
      "Design Persian, Arabic, Urdu, and Hebrew interfaces with correct direction, type, and layout.",
  },
  {
    slug: "spec-out-of-the-ui",
    user: "YeudaBy",
    repo: "spec-out-of-the-ui",
    rawUrl:
      "https://raw.githubusercontent.com/YeudaBy/spec-out-of-the-ui/main/SKILL.md",
    githubUrl:
      "https://github.com/YeudaBy/spec-out-of-the-ui/blob/main/SKILL.md",
    name: "spec-out-of-the-ui",
    topics: ["craft", "visual", "frontend"],
    description:
      "Find interface copy that explains the spec instead of helping the user, then remove or rewrite it.",
  },
];

const buildInitialPathSlug = (entry: RegistrySourceSkill) => {
  const userSegment = entry.user.toLowerCase();
  return `${userSegment}/${entry.slug}`;
};

export const registry: RegistrySkill[] = [];
const usedPathSlugs = new Set<string>();

for (const entry of registrySource) {
  const userSegment = entry.user.toLowerCase();
  const repoSegment = entry.repo.toLowerCase();
  const sourceKey = userSegment;

  let pathSlug = buildInitialPathSlug(entry);
  if (usedPathSlugs.has(pathSlug)) {
    pathSlug = `${userSegment}/${repoSegment}/${entry.slug}`;
  }

  usedPathSlugs.add(pathSlug);

  registry.push({
    ...entry,
    pathSlug,
    sourceKey,
    sourceLabel: entry.user,
  });
}
