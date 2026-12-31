import type { Experience } from "../types/experiences";

export const EXPERIENCES: Experience[] = [
  {
    id: "montran",
    companyName: "Montran Corporation",
    positions: [
      {
        id: "montran-se-2024",
        title: "Software Engineer",
        employmentPeriod: {
          start: "07.2024",
        },
        employmentType: "Full-time",
        icon: "code",
        location: "Mumbai, India",
        locationType: "On-site",
        description: `- Architected a multi-threaded transaction processing system with idempotency and scalable asynchronous processing using Kafka, executors, and CompletableFutures.
- Upgraded 10+ applications to the latest Java and Spring versions; migrated Hibernate from 5.6 to 6.6 aligned with modern JPA standards.
- Designed and delivered the NETC system end-to-end, owning architecture, development, and deployment.
- Improved OAuth2-based authentication with authorization code + PKCE, OTP, async notifications, set-password flows, and authentication policy jobs.
- Built and deployed Spring Boot microservices using API Gateway, Eureka, Config Server, and Redis caching.
- Developed OCR and image-processing solutions (cropping, preprocessing, LLM-based OCR using Spring AI).`,
        skills: [
          "Java",
          "Spring Boot",
          "Kafka",
          "Hibernate",
          "JPA",
          "OAuth2",
          "Microservices",
          "Redis",
          "Spring AI",
          "PostgreSQL",
        ],
        isExpanded: true,
      },
    ],
    isCurrentEmployer: true,
  },
  {
    id: "sov",
    companyName: "SOV Technologies",
    positions: [
      {
        id: "sov-fsd-2023",
        title: "Full Stack Developer",
        employmentPeriod: {
          start: "08.2023",
          end: "06.2024",
        },
        employmentType: "Full-time",
        icon: "code",
        locationType: "Remote",
        description: `- Led frontend and backend microservices development and deployment.
- Performed API and middleware integration; created stored procedures and implemented ORM for database querying.
- Launched products successfully, achieving 100+ daily users to collect real-world feedback and validate platform scalability.`,
        skills: [
          "JavaScript",
          "TypeScript",
          "React",
          "Node.js",
          "Microservices",
          "SQL",
          "ORM",
        ],
      },
    ],
  },
  {
    id: "education",
    companyName: "Education",
    positions: [
      {
        id: "apsh-it",
        title: "A. P. Shah Institute of Technology",
        employmentPeriod: {
          start: "08.2019",
          end: "05.2023",
        },
        icon: "education",
        location: "Mumbai, India",
        description: `- Bachelor of Engineering in Information Technology.
- CGPA: 8.26.`,
        skills: [
          "Information Technology",
          "Software Engineering",
          "Data Structures",
          "Algorithms",
        ],
      },
    ],
  },
];