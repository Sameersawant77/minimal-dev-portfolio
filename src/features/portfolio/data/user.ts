import type { User } from "@/features/portfolio/types/user";

export const USER = {
  firstName: "Sameer",
  lastName: "Sawant",
  displayName: "Sameer Sawant",
  username: "Sameersawant77",
  gender: "male",
  pronouns: "he/him",
  bio: "Building reliable backends and full-stack systems.",
  flipSentences: [
    "Building reliable backends and full-stack systems.",
    "Software Engineer",
    "Java & Spring Boot",
    "Microservices & Kafka",
  ],
  address: "Mumbai, India",
  phoneNumber: "KzkxOTA4MjQxMjU3MA==", // E.164 +919082412570, base64 encoded
  email: "c2FtZWVyc2F3YW50Nzc3MEBnbWFpbC5jb20=", // base64 encoded
  website: "https://sameer-sawant.netlify.app",
  jobTitle: "Software Engineer",
  jobs: [
    {
      title: "Software Engineer",
      company: "Montran Corporation",
      website: "https://www.montran.com",
    },
    {
      title: "Full Stack Developer",
      company: "SOV Technologies",
    },
  ],
  about: `
- **Software Engineer** at Montran Corporation, focused on transaction processing, microservices, and secure authentication for banking systems.
- Experienced with **Java**, **Spring Boot**, **Kafka**, **Hibernate/JPA**, **PostgreSQL**, and cloud-native patterns including API Gateway, Eureka, Config Server, and Redis.
- Previously **Full Stack Developer** at SOV Technologies, shipping microservices and frontend integrations that supported 100+ daily active users.
- Personal projects span expense tracking with LLM integrations, article summarization, and decentralized file sharing on **Ethereum** and **IPFS**.
`,
  avatar: "/images/avatar.jpg",
  ogImage: "/images/og-image.png",
  namePronunciationUrl: "",
  timeZone: "Asia/Kolkata",
  keywords: [
    "sameer sawant",
    "Sameersawant77",
    "software engineer",
    "java developer",
    "spring boot",
    "kafka",
    "microservices",
    "mumbai",
    "full stack developer",
  ],
  dateCreated: "2024-08-01",
} satisfies User;