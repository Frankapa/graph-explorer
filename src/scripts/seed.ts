import "dotenv/config";
import { driver } from "../config/database.js";

const session = driver.session();

async function seed() {
  try {
    console.log("Starting database seed...");

    await session.run(`
      MATCH (n)
      DETACH DELETE n
    `);

    await session.run(`
      CREATE
        (francis:Developer {
          id: "dev-001",
          name: "Francis",
          role: "Full-Stack Developer"
        }),

        (ada:Developer {
          id: "dev-002",
          name: "Ada",
          role: "Frontend Developer"
        }),

        (michael:Developer {
          id: "dev-003",
          name: "Michael",
          role: "Backend Developer"
        }),

        (wallet:Project {
          id: "project-001",
          name: "Wallet Backend",
          description: "A secure wallet API supporting deposits, withdrawals and transfers."
        }),

        (portfolio:Project {
          id: "project-002",
          name: "RefcryptLabs Portfolio",
          description: "A responsive developer portfolio website."
        }),

        (ecommerce:Project {
          id: "project-003",
          name: "E-Commerce Platform",
          description: "An online shopping platform with authentication and payments."
        }),

        (node:Technology {
          name: "Node.js"
        }),

        (react:Technology {
          name: "React"
        }),

        (typescript:Technology {
          name: "TypeScript"
        }),

        (postgres:Technology {
          name: "PostgreSQL"
        }),

        (express:Technology {
          name: "Express.js"
        }),

        (javascript:Technology {
          name: "JavaScript"
        }),

        (authentication:Task {
          name: "Authentication"
        }),

        (payments:Task {
          name: "Payment Integration"
        }),

        (responsive:Task {
          name: "Responsive UI"
        }),

        (node)-[:RELATED_TO]->(express),
        (react)-[:RELATED_TO]->(typescript),
        (javascript)-[:RELATED_TO]->(typescript),

        (francis)-[:HAS_SKILL]->(node),
        (francis)-[:HAS_SKILL]->(react),
        (francis)-[:HAS_SKILL]->(typescript),
        (francis)-[:HAS_SKILL]->(postgres),
        (francis)-[:HAS_SKILL]->(express),

        (ada)-[:HAS_SKILL]->(react),
        (ada)-[:HAS_SKILL]->(typescript),
        (ada)-[:HAS_SKILL]->(javascript),

        (michael)-[:HAS_SKILL]->(node),
        (michael)-[:HAS_SKILL]->(express),
        (michael)-[:HAS_SKILL]->(postgres),

        (francis)-[:WORKS_ON]->(wallet),
        (francis)-[:WORKS_ON]->(portfolio),

        (ada)-[:WORKS_ON]->(portfolio),
        (ada)-[:WORKS_ON]->(ecommerce),

        (michael)-[:WORKS_ON]->(wallet),
        (michael)-[:WORKS_ON]->(ecommerce),

        (wallet)-[:USES]->(node),
        (wallet)-[:USES]->(express),
        (wallet)-[:USES]->(postgres),

        (portfolio)-[:USES]->(react),
        (portfolio)-[:USES]->(typescript),
        (portfolio)-[:USES]->(javascript),

        (ecommerce)-[:USES]->(react),
        (ecommerce)-[:USES]->(typescript),
        (ecommerce)-[:USES]->(node),

        (wallet)-[:HAS_TASK]->(authentication),
        (wallet)-[:HAS_TASK]->(payments),
        (portfolio)-[:HAS_TASK]->(responsive),
        (ecommerce)-[:HAS_TASK]->(authentication),
        (ecommerce)-[:HAS_TASK]->(payments)
    `);

    console.log("Database seeded successfully!");
  } catch (error) {
    console.error("Database seed failed:", error);
    process.exit(1);
  } finally {
    await session.close();
    await driver.close();
  }
}

seed();