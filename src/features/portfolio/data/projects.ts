import type { Project } from "../types/projects";

export const PROJECTS: Project[] = [
  {
    id: "expense-tracker",
    title: "Expense Tracker App",
    link: "https://github.com/Sameersawant77",
    skills: [
      "Java",
      "Spring Boot",
      "Kafka",
      "Microservices",
      "Spring Security",
      "JWT",
      "LLM",
    ],
    description: `Personal expense tracker integrated with an LLM service to fetch and process mobile notifications from banks.
- Microservices architecture with Kafka for streaming, logging, and real-time updates.
- JWT authentication with access and refresh tokens via Spring Security filters.`,
    isExpanded: true,
  },
  {
    id: "learnx",
    title: "LearnX Article Summarizer",
    link: "https://learnx-article-summarizer.netlify.app/",
    skills: ["React", "RapidAPI", "Bootstrap", "Git"],
    description: `Article summarizer using RapidAPI extraction and OpenAI summarization APIs.
- Local storage for faster access to previous summaries.
- [Repository](https://github.com/Sameersawant77/LearnX_Article_Summarizer)`,
    logo: "/images/project-logos/learnx.svg",
  },
  {
    id: "decentralized-file-sharing",
    title: "Decentralized File Sharing System",
    link: "https://github.com/Sameersawant77",
    skills: [
      "Blockchain",
      "Solidity",
      "Pinata",
      "HardHat",
      "IPFS",
      "Ethereum",
    ],
    description: `Decentralized file sharing using Pinata and IPFS for rapid access and secure storage.
- Ethereum smart contracts with HardHat; MetaMask authentication; distributed shared access.`,
  },
];