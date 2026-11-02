type Project = {
  name: string;
  summary: string;
  points: string[];
};

export type Job = {
  company: string;
  role: string;
  period: string;
  summary: string;
  points: string[];
  projects?: Project[];
  stack: string[];
};

export const workHistory: Job[] = [
  {
    company: "Finshape",
    role: "Fullstack Developer",
    period: "Jul 2024 – present",
    summary:
      "Worked on two products for DBOS, Finshape's core banking platform, across the frontend and backend with a focus on the frontend.",
    points: [],
    projects: [
      {
        name: "DBOS configuration tool",
        summary:
          "Electron desktop app for viewing, editing and validating DBOS configuration.",
        points: [
          "Migrated the app from Next.js to Electron and worked on its next major version",
          "Built schema-driven screens that load data models at runtime, including entity details, editable data grids, project settings and workflow graphs",
          "Led UI redesign work across the header, navigation, tabs and data tables, matching the Figma designs",
          "Backend and full-stack features, including validation rules and Git branch management",
          "Virtualized the validation sidebar to handle thousands of issues",
          "Introduced AI-assisted development and code review workflows",
        ],
      },
      {
        name: "DBOS Flow Designer",
        summary:
          "Low-code platform built on Node-RED for designing event-driven integration flows across DBOS services and third-party systems.",
        points: [
          "Built integration nodes for Kafka, GraphQL and workflow services",
          "Refactored the OpenAPI generator used to create DBOS API nodes",
          "Refactored the shared form library behind node edit dialogs and fixed a freeze on large generated APIs with lazy rendering",
          "Added configurable mTLS to server nodes",
          "Led Node-RED platform upgrades, including the move to Node-RED 4, and introduced Turborepo for local development and CI",
        ],
      },
    ],
    stack: [
      "TypeScript",
      "React",
      "Electron",
      "Node.js",
      "Express",
      "MUI",
      "Zustand",
      "TanStack Query",
      "Zod",
      "Node-RED",
      "GraphQL",
      "Kafka",
      "Docker",
      "Turborepo",
      "Vitest",
      "Playwright",
    ],
  },
  {
    company: "Asia&Go - OC Lužiny - Prague",
    role: "Software Engineer",
    period: "Jul 2022 – Aug 2026",
    summary:
      "Built a point-of-sale system from scratch for an Asian import grocery retailer located in Obchodní Centrum Lužiny, as an Electron desktop app with React, TypeScript and SQLite.",
    points: [
      "Payment terminal integration: connected an Ingenico card terminal over TCP using the IFSF POS-EPS protocol, including reversals, daily reconciliation and recovery of card charges when saving a sale fails",
      "Checkout: barcode scanning, discounts, refunds, Czech cash rounding and real-time stock updates",
      "Hardware integration: thermal receipt printer, cash drawer and a customer-facing display over a serial connection",
      "Inventory management: restocking from supplier invoices, write-offs, low-stock thresholds and weighted average cost tracking, with stock and cost recalculated when invoices are backdated",
      "Reports: VAT, profit and margin, top products and unsold stock, with charts and PDF export",
      "Finance: expense tracking, cash and bank balances, and monthly import of accounting data for VAT",
      "Food safety, security, roles, logging, backup, localization, EET features",
    ],
    stack: [
      "Electron",
      "React",
      "TypeScript",
      "Node.js",
      "SQLite",
      "Mantine UI",
    ],
  },
  {
    company: "Kollex, Berlin",
    role: "Senior Frontend Developer",
    period: "Aug 2021 – Mar 2022",
    summary: "B2B platform connecting wholesale suppliers with restaurants.",
    points: [
      "Restaurant ordering: ordering from multiple suppliers in one place",
      "Supplier portal: articles, opening hours, delivery and pickup days, customer-specific prices, minimum order values, promotions, customer invitations, order reminders and reporting",
      "Branded online shops for suppliers",
      "Search and filtering across a large product catalogue",
      "Moved parts of the frontend to TypeScript",
      "Built features for the web app in a team of frontend and backend developers",
      "Helped plan new features and check whether they were feasible before we started",
    ],
    stack: [
      "React",
      "TypeScript",
      "Redux",
      "GraphQL",
      "Node.js",
      "Express",
      "Tailwind",
      "Jest",
      "Testing Library",
    ],
  },
  {
    company: "Smunch, Berlin",
    role: "Medior Frontend Developer",
    period: "Jan 2020 – Aug 2021",
    summary:
      "Online canteen for companies. Teams order lunch from a menu that changes every day.",
    points: [
      "Built ordering up to a week in advance",
      "Added meal allowances so companies could cover part of their team's lunch",
      "Helped build delivery tracking",
      "Built UI components in isolation with Storybook",
      "Refactored older parts of the codebase",
    ],
    stack: [
      "React",
      "Redux Toolkit",
      "Node.js",
      "AWS Lambda",
      "Serverless",
      "styled-components",
      "Storybook",
      "Jest",
      "Testing Library",
    ],
  },
  {
    company: "Zolar GmbH, Berlin",
    role: "Medior Frontend Developer",
    period: "Jun 2018 – Jan 2020",
    summary:
      "Solar panel company. Worked with backend developers and product managers on the internal tools used by sales and installation teams.",
    points: [
      "Internal back office used by installers to plan their trips and panel installations",
      "Configurator that helps salespeople set up solar panel systems for customers",
      "Helped design the app's architecture",
      "Built new features and integrated the REST APIs behind them",
    ],
    stack: [
      "React",
      "Redux",
      "JavaScript",
      "Docker",
      "styled-components",
      "Storybook",
    ],
  },
  {
    company: "MBJ London, Berlin",
    role: "Junior Frontend Developer",
    period: "Sep 2015 – Apr 2018",
    summary:
      "Agency building web apps and websites for clients across different industries.",
    points: [
      "Built responsive client web apps and websites with React, Redux and WordPress, working from the design team's mockups",
      "Maintained live client projects and fixed the issues they reported",
      "Worked with senior developers on several projects at once",
    ],
    stack: [
      "JavaScript",
      "React",
      "Redux",
      "jQuery",
      "WordPress",
      "HTML",
      "CSS",
      "InVision",
      "Photoshop",
    ],
  },
];

export const education = {
  school: "OpenClassrooms",
  degree: "Bachelor-level diploma in Web Development",
  period: "Jun 2017 – Dec 2019",
  summary:
    "Online program covering React and Redux, technical architecture with UML, databases, testing, performance and responsive design.",
};

export const skills = [
  {
    group: "Frontend",
    items: ["JavaScript", "TypeScript", "React", "Redux", "Next.js", "GraphQL"],
  },
  {
    group: "Backend",
    items: ["Node.js", "Express", "MongoDB", "Mongoose", "REST"],
  },
  {
    group: "Languages",
    items: ["English, Czech, Vietnamese (fluent)", "German (intermediate)"],
  },
];
