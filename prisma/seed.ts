import { PrismaClient } from "@prisma/client";
const db = new PrismaClient();

async function main() {
  // Ensure a stable demo project exists
  const project = await db.project.upsert({
    where: { id: "seed-project" },
    update: {},
    create: { id: "seed-project", name: "Demo Project" },
  });

  // Add a couple of demo issues if they aren't there yet
  await db.issue.createMany({
    data: [
      {
        projectId: project.id,
        title: "Can't save issue",
        description: "500 on POST /api/issues",
      },
      {
        projectId: project.id,
        title: "UI freezes on drag",
        description: "Happens on Chrome, macOS",
      },
    ],
    skipDuplicates: true,
  });

  console.log("✅ Seeded Demo Project + Issues");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await db.$disconnect();
  });
