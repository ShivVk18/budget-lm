## Day 1 — 2026-05-24

**Hours worked:** 6

**What I did:**
Set up the initial Next.js 15 project with TypeScript, Tailwind CSS, shadcn/ui, and Prisma ORM. Designed the initial product structure and finalized the product direction as an AI spend auditing platform called BudgetLM. Implemented the core pricing data structure for multiple AI tools including ChatGPT, Claude, Cursor, Copilot, Gemini, and Windsurf.

Built the first version of the audit engine with rule-based recommendations and savings calculations. Created API routes for generating audits and tested them through Postman. Integrated Prisma with PostgreSQL and created database models for audits and audit tools.

Built the landing page UI and the first working version of the audit form using shadcn/ui. Added audit results cards with savings summaries and recommendation sections. Implemented dynamic shareable audit pages using Next.js App Router and Prisma.

Debugged multiple issues related to Prisma schema mismatches, dynamic route params, server/client component boundaries, and audit object structure inconsistencies.

**What I learned:**
I learned more about handling server vs client components properly in the Next.js App Router, especially when using Prisma. I also learned how important consistent naming conventions are across database schemas, APIs, and frontend objects. Dynamic route handling in newer versions of Next.js was another area I explored deeply today.

**Blockers / what I'm stuck on:**
Still need to properly integrate Claude API for AI-generated summaries. I also need to improve the audit engine logic so recommendations feel more financially accurate and realistic instead of hardcoded MVP-level rules.

**Plan for tomorrow:**
Integrate Claude API for personalized audit summaries, improve audit recommendation quality, add lead capture flow, and polish the public audit report UI further. I also want to begin adding validations and automated tests for the audit engine.



## Day 2 — 2026-05-25

**Hours worked:** 7

**What I did:**
Continued building BudgetLM and focused on transforming the project from a simple MVP into a more complete SaaS-style platform. Implemented Prisma database persistence for audits and audit tools, including dynamic public audit URLs using Next.js App Router dynamic routes.

Built the public audit report page that fetches audit data directly from Prisma and displays detailed recommendation cards, savings summaries, and AI-generated insights. Integrated OpenAI GPT API to generate professional AI-powered audit summaries dynamically for each audit report.

Implemented lead capture functionality with a dedicated Lead model in Prisma and a lead capture form placed after users receive audit value. Added backend API routes for storing leads and connected them to the frontend flow.

Worked on Open Graph metadata and social sharing support for public audit pages. Added dynamic metadata generation and started implementing dynamic OG image generation using Next.js ImageResponse API for social previews.

Improved the overall UI polish across audit pages using shadcn/ui, framer-motion animations, premium card layouts, and dashboard-inspired styling.

Spent a significant amount of time debugging Prisma schema mismatches, route parameter issues in newer Next.js versions, client/server component boundary problems, TypeScript errors, and API response inconsistencies.

**What I learned:**
Learned more about dynamic metadata generation in Next.js and how Open Graph/Twitter cards work for social sharing. Explored server-side image generation using ImageResponse and improved my understanding of App Router dynamic routes and async params handling.

I also learned how important schema consistency is between Prisma models, frontend objects, and API responses. Handling Prisma relations and nested creates became much clearer today.

**Blockers / what I'm stuck on:**
Still need to improve the audit engine logic beyond hardcoded recommendations. Some parts of the data model feel slightly inconsistent and may need refactoring later for better scalability. Need to implement tests and CI pipeline next.

**Plan for tomorrow:**
Implement audit engine tests using Vitest, add GitHub Actions CI pipeline, improve loading/empty states, and start writing project documentation including README, architecture notes, GTM strategy, economics, and reflection documents.
