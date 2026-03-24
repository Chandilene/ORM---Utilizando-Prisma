import { prisma } from "@/prisma";
async function seed() {
  await prisma.user.createMany({
    data: [
      {
        name: "Alexandre Roberto",
        email: "alexandre@gmail.com",
      },
      {
        name: "Roberto Justus",
        email: "jusjus@gmail.com",
      },
      {
        name: "Milena Morais",
        email: "milena@gmail.com",
      },
      {
        name: "Cristina Rocha",
        email: "cris@gmail.com",
      },
      {
        name: "Irene Ravache",
        email: "irene@gmail.com",
      },
    ],
  });
}

seed().then(() => {
  console.log("Database seeded!");
  prisma.$disconnect();
});
