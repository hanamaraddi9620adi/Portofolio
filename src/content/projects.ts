import { hackathonProjects, type Hackathon } from "./hackathons";

export type Project = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  stack: string[];
  status: string;
  objective: string;
  built: string;
  contribution: string;
  architecture: string[];
  details: string[];
  results: string;
  limitations: string;
  repo?: string;
  demo?: string;
  example?: string;
  event?: Hackathon;
  demoAccessNote?: string;
  image?: string;
  video?: {
    src: string;
    poster: string;
    duration: string;
    description: string;
  };
  art: string;
};
const github = "https://github.com/hanamaraddi9620adi/";
export const otherProjects: Project[] = [
  {
    slug: "swinglens",
    title: "SwingLens",
    category: "Full-stack / Financial research",
    summary:
      "I built a stock research app that brings price charts, technical indicators and AI explanations into one view. Watch the walkthrough to see how I use it.",
    stack: ["Python", "FastAPI", "React"],
    status: "Deployed research application · Video walkthrough",
    objective:
      "Make stock-chart research easier to explore by connecting market data, calculated indicators and explanations in one interface.",
    built:
      "A stock-research application with a Python/FastAPI backend and React interface. The supplied recording demonstrates the market overview, research conversations and chart-analysis workflow.",
    contribution:
      "I developed SwingLens as a personal project and recorded a walkthrough of the research workflow.",
    architecture: [
      "React interface",
      "FastAPI endpoints",
      "Market data & indicator calculations",
      "Research explanations",
    ],
    details: [
      "The analysis engine computes RSI, ATR and swing pivots.",
      "The project separates calculated numerical facts from AI-generated explanations.",
      "The walkthrough shows how the charts and research conversations work together.",
    ],
    results:
      "A deployed application and a 7-minute, 26-second recorded walkthrough. No investment returns or prediction-accuracy figures are claimed.",
    limitations:
      "For research and education. Market-data availability and AI responses depend on their providers. Charts and explanations are not investment advice. The portfolio does not independently validate financial outputs.",
    repo: github + "swinglens",
    demo: "https://swinglens-cyan.vercel.app/",
    image: "/images/projects/swinglens-market-preview.webp",
    video: {
      src: "/videos/swinglens-walkthrough.mp4",
      poster: "/images/projects/swinglens-market-preview.webp",
      duration: "7:26",
      description:
        "My recorded explanation of SwingLens, including its market overview, research interface and stock-chart workflow.",
    },
    art: "swinglens",
  },
  {
    slug: "sprig",
    title: "Sprig",
    category: "Applied AI / Job search",
    summary: "Ask about an Alumnx program, check the source and match a résumé to live openings without uploading the file.",
    stack: ["React", "Node.js", "MiniLM", "MCP"],
    status: "Live assistant · 44 automated tests",
    objective: "How can a learner verify program costs and find relevant roles without sending a full résumé to a job board?",
    built: "A chat interface that cites the Alumnx guide, remembers the last topic and explains skill matches and gaps for each role.",
    contribution: "I used AI coding assistance to build and deploy this project for the Alumnx FDE Talent Hunt. The design keeps document parsing in the browser and limits the server to two job search tools.",
    architecture: ["Local PDF or DOCX reader", "React profile review", "Node.js routing", "MiniLM retrieval or MCP search", "Ranked results and feedback"],
    details: [
      "MiniLM and keyword matching select from 42 passages with links to the program guide. A low-confidence question gets a clear explanation of what could not be verified.",
      "The browser extracts skills, degree and experience. The learner can remove skills before searching. The original document stays local.",
      "Analytics show human feedback separately from sentiment estimates and break down text volume by processing stage."
    ],
    results: "All 44 automated tests passed. A fictional résumé in PDF and DOCX produced the same 12 skills in the deployed app. Both keyword and résumé searches returned live listings.",
    limitations: "Scanned files need OCR first. The guide needs manual updates, and chat history is specific to one browser. Job listings change over time.",
    repo: github + "sprig-alumnx",
    demo: "https://sprig-alumnx.vercel.app/",
    art: "sprig",
    image: "/images/projects/sprig.jpg",
  },
  {
    slug: "segment-lab",
    title: "Segment Lab",
    category: "Data science",
    summary:
      "Explore the spending patterns of 440 wholesale customers and see how a new customer would be grouped.",
    stack: ["Python", "K-Means", "JavaScript"],
    status: "Interactive study · 440 records",
    objective:
      "Can spending alone reveal useful groups of wholesale customers? I left sales channel and region out of the model to test that question.",
    built:
      "The dashboard pairs a two-dimensional map with a searchable table. Select a customer to inspect spending or enter six amounts to try a new example.",
    contribution:
      "I connected the Python clustering pipeline to a browser predictor and checked that both implementations assigned every source record to the same cluster.",
    architecture: [
      "UCI Wholesale Customers",
      "Log transform and scaling",
      "K-Means clustering",
      "Browser prediction",
    ],
    details: [
      "The browser uses the fitted means, scales and centroids exported from Python.",
      "Each prediction compares the transformed spending values with the two cluster centers.",
      "The test suite checks all 440 assignments and rejects missing, negative and non-finite inputs.",
    ],
    results:
      "K-Means grouped 252 customers in one cluster and 188 in the other. The silhouette score of 0.2903 suggests that the groups overlap.",
    limitations:
      "The groups change with preprocessing. Compare the spending profiles before using either group to guide a decision.",
    repo: github + "Customer-Segmentation-Using-Unsupervised-Machine-Learning-and-K-Means-Clustering-",
    demo: "https://segment-lab-customers.vercel.app/",
    art: "segments",
  },
  {
    slug: "navia",
    title: "NAVIA",
    category: "AI applications / Financial analysis",
    summary:
      "An AI swing trading copilot exploring how financial research can become a more understandable workflow.",
    stack: ["Python", "FastAPI", "React"],
    status: "Hackathon prototype · AMD ACT II",
    objective:
      "Explore AI-assisted financial analysis and swing-trading workflows as a team hackathon project.",
    built:
      "A Python/FastAPI backend and a React-based frontend. Source inspection confirmed an analysis endpoint that delegates a stock symbol to an analysis service.",
    contribution:
      "I worked on the backend while two teammates built the frontend.",
    architecture: [
      "React interface",
      "FastAPI endpoint",
      "Analysis service",
      "Research response",
    ],
    details: [
      "The /analyze/{symbol} route is implemented in the backend.",
      "The repository contains separate backend and frontend2 source directories.",
      "The frontend package uses React and Next.js.",
    ],
    results:
      "A structured team prototype with backend analysis routing and a React interface. No measured model quality or financial returns are claimed.",
    limitations:
      "Source inspection is not an end-to-end runtime validation. External services and full workflow behavior have not been tested here. Research prototype; not investment advice.",
    repo: github + "AMD_Hackathon",
    art: "navia",
  },
  {
    slug: "employee-management",
    title: "Employee Management System",
    category: "Backend engineering / APIs",
    summary:
      "A Java backend connecting employee records, REST endpoints and a tested Redis caching layer.",
    stack: ["Spring Boot", "MySQL", "Redis"],
    status: "Learning project",
    objective:
      "Build a structured backend for creating, reading, updating and deleting employee records.",
    built:
      "REST APIs backed by Spring Data JPA, Hibernate and MySQL, with Redis caching integration.",
    contribution:
      "Implemented backend CRUD, database integration, application properties, CORS configuration and cache behavior testing, using Postman and Swagger.",
    architecture: [
      "REST client",
      "Spring Boot",
      "JPA / Hibernate",
      "MySQL + Redis",
    ],
    details: [
      "Tested REST endpoints through Postman and Swagger/OpenAPI.",
      "Integrated Redis and tested cache hits and cache misses.",
      "Configured application properties and CORS.",
    ],
    results:
      "Implemented and exercised the documented CRUD and caching workflows. No load-test or latency measurements are available.",
    limitations:
      "Source repository was not supplied. Authentication, role permissions and production deployment are not claimed.",
    art: "systems",
  },
  {
    slug: "crypto-profit-calculator",
    title: "Crypto Profit Calculator",
    category: "FinTech / Web application",
    summary:
      "A focused utility for exploring potential profit, loss, portfolio value and return on investment.",
    stack: ["Web application", "Financial calculations"],
    status: "Personal project",
    objective: "Make basic investment arithmetic easier to explore.",
    built:
      "A calculator for potential profit or loss, investment amount, portfolio value and ROI.",
    contribution:
      "I implemented the profit, loss and percentage return calculations.",
    architecture: ["User inputs", "Calculation logic", "Profit / loss & ROI"],
    details: [
      "Supports investment amount and portfolio-value calculations.",
      "Reports return on investment.",
    ],
    results:
      "The calculator displays both the change in portfolio value and the percentage return.",
    limitations:
      "Repository and live URL are pending. No exchange connection or investment recommendation is claimed.",
    art: "crypto",
  },
  {
    slug: "quantedge-ai",
    title: "QuantEdge AI",
    category: "Data engineering / FinTech",
    summary:
      "A financial research prototype with a deterministic, simulated market-data provider.",
    stack: ["Python", "FastAPI", "Next.js"],
    status: "Prototype · Simulated data",
    objective:
      "Explore the architecture of a stock-research application using reproducible synthetic market data.",
    built:
      "A repository with a FastAPI API, Next.js interface and mock data provider. Inspected provider code implements quotes, OHLCV ranges and index histories from a generated data store.",
    contribution:
      "I explored how to structure a research app around a reproducible market simulation.",
    architecture: [
      "Synthetic data store",
      "Mock provider",
      "FastAPI",
      "Next.js interface",
    ],
    details: [
      "MockMarketDataProvider reads from MockDataStore.",
      "OHLCV methods resample generated data to weekly and monthly intervals.",
      "The README explicitly labels the default data as synthetic.",
    ],
    results:
      "Source supports a reproducible simulated-data research architecture; no real-market performance is reported.",
    limitations:
      "All showcased market data is simulated. Runtime, backtest correctness and deployment have not been verified. Not investment advice.",
    repo: github + "Stock_Market",
    art: "quant",
  },
];
export const projects: Project[] = [...hackathonProjects, ...otherProjects];

export const repositoryNotes = [
  {
    name: "CareerForge",
    repo:
      github +
      "AI-Powered-Digital-Commerce-Platform-for-Creators-and-Professionals.",
    text: "Career-tool platform under development. Provider-dependent capabilities require separate configuration and verification.",
  },
  {
    name: "DSA Discipline",
    repo: github + "LeetCode-Solutions",
    text: "Learning repository with C and C++ algorithm exercises. Presented as ongoing practice.",
  },
  {
    name: "Sri Ramakrishna Students Home",
    repo: github + "SRKSHome",
    text: "Next.js website project with an implemented database-backed enquiry route. Deployment not verified.",
  },
];
