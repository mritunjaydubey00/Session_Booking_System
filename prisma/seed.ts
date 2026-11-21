import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;
  if (email && password) {
    const passwordHash = await bcrypt.hash(password, 12);
    await prisma.adminUser.upsert({
      where: { email },
      update: { passwordHash, role: "OWNER" },
      create: { email, passwordHash, name: "Coach Admin", role: "OWNER" },
    });
  }

  await prisma.service.upsert({
    where: { slug: "problem-clarity-strategy" },
    update: {},
    create: {
      name: "Problem Clarity & Strategy Session",
      slug: "problem-clarity-strategy",
      description: "A structured consultation for turning confusion into an actionable plan.",
    },
  });

  console.log("Seed complete.");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
}).finally(() => prisma.$disconnect());
