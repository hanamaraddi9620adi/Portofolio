import type { Project } from "./projects";

export type EventMedia = {
  src: string;
  caption: string;
  alt: string;
  screen?: boolean;
  position?: string;
};

export type Hackathon = {
  name: string;
  date: string;
  venue: string;
  hours: number;
  award?: "Winner" | "Runner-up";
  media: EventMedia[];
};

const assets = "/images/hackathons/";

export const hackathonProjects = [
  {
    slug: "bangalore-house-prices",
    title: "Bengaluru House Price Prediction",
    category: "Machine learning",
    summary:
      "How much does location matter? We built a dashboard that estimates home prices across 20 Bengaluru neighbourhoods and lets buyers explore the effect of metro access.",
    stack: ["Python", "Scikit-learn", "XGBoost", "Streamlit"],
    status: "Dataverse winner · Team PRIME",
    event: {
      name: "Dataverse",
      date: "13 May 2026",
      venue: "VarAInce · BMS College of Engineering, Bengaluru",
      hours: 10,
      award: "Winner",
      media: [
        {
          src: assets + "dataverse-team.webp",
          position: "center 80%",
          alt: "Team PRIME answering questions in front of the Bengaluru housing dashboard",
          caption: "Team PRIME presenting at BMS College of Engineering",
        },
        {
          src: assets + "dataverse-presentation.webp",
          alt: "A team member explaining a breakdown of property types on the classroom display",
          caption: "Explaining the mix of property types",
        },
        {
          src: assets + "dataverse-dashboard.webp",
          alt: "Presentation of a location comparison and a house price distribution chart",
          caption: "Comparing prices across neighbourhoods",
        },
        {
          src: assets + "dataverse-participation.webp",
          alt: "VarAInce certificate of participation for Hanamaraddi Kanakannavar, dated 13 May 2026",
          caption: "Dataverse participation certificate",
        },
      ],
    },
    objective:
      "Two homes with the same floor area can have very different asking prices. Our challenge was to predict prices from property details and explain how location affected the estimate.",
    built:
      "Team PRIME built a Streamlit dashboard for 1,000 property records. Visitors can compare neighbourhoods, enter a home’s details for an estimate and explore nearby metro stations.",
    contribution:
      "I loaded and prepared the data, built the linear regression baseline and trained the prediction pipeline. After the datathon, I adapted the dashboard for deployment on Vercel.",
    architecture: [
      "Housing records",
      "Property and distance features",
      "Stacked regression",
      "Interactive estimate",
    ],
    details: [
      "My linear regression baseline scored 0.6323 on R². We then combined XGBoost, histogram gradient boosting and random forest predictions with ridge regression.",
      "Trained on log-transformed prices and evaluated errors using root mean squared logarithmic error (RMSLE).",
      "When the organisers added a transit challenge, we used geographic coordinates to estimate metro distances and brought them into the dashboard.",
    ],
    results:
      "Team PRIME won the 10-hour inter-college Dataverse datathon at BMSCE. Our presentation showed how a buyer could compare a price estimate with neighbourhood data.",
    limitations:
      "The dataset showed only a weak relationship between metro distance and price. Other factors vary by neighbourhood, so distance alone cannot explain a price difference.",
    repo: "https://github.com/hanamaraddi9620adi/BangaloreHousePricePrediction",
    demo: "https://bangalore-house-price-prediction-silk.vercel.app/",
    art: "housing",
  },
  {
    slug: "satyaseal",
    title: "SatyaSeal",
    category: "Computer vision",
    summary:
      "A printed certificate can carry a valid QR code even after someone changes a grade. SatyaSeal checks the signature and compares each printed field with the signed record.",
    stack: ["FastAPI", "OpenCV", "RapidOCR", "Next.js"],
    status: "Neural Nexus runner-up",
    event: {
      name: "Neural Nexus",
      date: "5 Dec 2026",
      venue: "BMS College of Engineering, Bengaluru",
      hours: 10,
      award: "Runner-up",
      media: [
        {
          src: assets + "satyaseal.webp",
          caption: "SatyaSeal showing a mismatch on a sample certificate",
          alt: "SatyaSeal interface highlighting the grade field on a sample certificate",
          screen: true,
        },
      ],
    },
    objective:
      "How can a reviewer tell whether a paper certificate still matches what the issuer signed, using just a phone photo or scan?",
    built:
      "Our team built a verifier for documents issued with a signed QR code and alignment markers. It checks the signature, straightens the page and highlights fields that need a closer look.",
    contribution:
      "I implemented the stateless FastAPI backend, including the signature checks, page alignment and field comparisons. I also built the initial verification workspace and added labelled samples and upload tests.",
    architecture: [
      "Photo, scan or PDF",
      "QR signature check",
      "Page alignment",
      "Field comparison and report",
    ],
    details: [
      "Verified the signed QR payload with the issuer’s Ed25519 public key.",
      "Used OpenCV to align a photographed page with the original document layout.",
      "Combined OCR with a comparison of the printed ink patterns to flag changes that text recognition could miss.",
    ],
    results:
      "We finished as runners-up at Neural Nexus. The demo shows how an altered grade can be flagged even when the QR signature still checks out.",
    limitations:
      "The verifier expects a supported document layout and a trusted issuer key. Glare, missing corners or blurred text can require another scan.",
    repo: "https://github.com/lochangowda10/Neural-Nexus",
    demo: "https://neural-nexus-amber.vercel.app/",
    art: "satyaseal",
  },
  {
    slug: "launchloop-ai",
    title: "LaunchLoop AI",
    category: "AI applications",
    summary:
      "We built a tool that turns one product pitch into two live landing pages. It uses clicks and written feedback to show founders what visitors misunderstood.",
    stack: ["Next.js", "TypeScript", "PostgreSQL"],
    status: "The Hive · ApplyBee AI Hackathon",
    event: {
      name: "The Hive · ApplyBee AI",
      date: "29–30 Aug 2026",
      venue: "Startup Park, Bengaluru",
      hours: 24,
      media: [
        {
          src: assets + "launchloop.webp",
          caption: "LaunchLoop AI product analysis",
          alt: "LaunchLoop home page with a field for a repository, product link or short pitch",
          screen: true,
        },
        {
          src: assets + "launchloop-demo.webp",
          caption: "A recorded experiment with SwingLens",
          alt: "LaunchLoop’s analysis of the SwingLens repository in a completed experiment",
          screen: true,
        },
      ],
    },
    objective:
      "Founders can see how many people click a button. It is harder to tell what visitors thought they were signing up for. We wanted to capture both.",
    built:
      "LaunchLoop takes a GitHub repository, product URL or short description, writes two different pitches and publishes a landing page for each. Visitors see one version and can explain what they think the product does.",
    contribution:
      "I worked with the team on LaunchLoop during ApplyBee AI’s 24-hour hackathon. We used my SwingLens repository to demonstrate the full experiment, from reading the code to reviewing a revised pitch.",
    architecture: [
      "Product input",
      "Two landing pages",
      "Clicks and written feedback",
      "Founder-approved revision",
    ],
    details: [
      "Split traffic between two versions and collected both call-to-action clicks and written responses.",
      "Stored each experiment in PostgreSQL so founders could return to the results.",
      "Displayed proposed changes line by line for approval before publishing another version.",
    ],
    results:
      "The recorded SwingLens experiment shows both generated pages, the responses and a proposed rewrite. Visitors can follow the entire example without creating an experiment.",
    limitations:
      "The recorded run demonstrates the workflow. A reliable conversion comparison would require enough independent visitors for each version.",
    repo: "https://github.com/lochangowda10/applybee",
    demo: "https://applybee.vercel.app/",
    example: "https://applybee.vercel.app/demo",
    art: "launchloop",
  },
  {
    slug: "phishshield-ai",
    title: "PhishShield AI",
    category: "Cybersecurity awareness",
    summary:
      "Our team explored how AI could help people recognise signs of phishing. We presented the prototype to judges at the Cambridge Institute of Technology.",
    stack: ["AI", "Phishing awareness"],
    status: "Zynex · National-level hackathon",
    event: {
      name: "Zynex",
      date: "22–23 May 2026",
      venue: "GDG on Campus · Cambridge Institute of Technology",
      hours: 24,
      media: [
        {
          src: assets + "zynex-demo.webp",
          position: "center top",
          caption: "Presenting PhishShield AI to a judge",
          alt: "Two team members presenting their laptop demo to a judge in the campus library",
        },
        {
          src: assets + "zynex-event.webp",
          caption: "Zynex at Cambridge Institute of Technology",
          alt: "Hanamaraddi alongside the Zynex national hackathon banner",
        },
        {
          src: assets + "zynex-participation.webp",
          caption: "Zynex participation certificate and event badge",
          alt: "Certificate of participation, badge and lanyard from Zynex",
        },
      ],
    },
    objective:
      "Explore how a person could learn to recognise a suspicious message before acting on it.",
    built:
      "We developed PhishShield AI, a phishing awareness prototype, at the 24-hour Zynex national hackathon.",
    contribution:
      "I helped develop the prototype and presented it with my teammate during the judging session in the college library.",
    architecture: ["Awareness challenge", "Team prototype", "Judging session"],
    details: [
      "Focused the demonstration on the warning signs people can look for in suspicious messages.",
      "Walked the judge through the prototype during the on-campus presentation.",
    ],
    results:
      "Our team took PhishShield AI from an idea to a working demonstration within the 24-hour event.",
    limitations:
      "This was an educational prototype. We did not establish a detection rate on a benchmark dataset.",
    art: "shield",
  },
] satisfies (Project & { event: Hackathon })[];
