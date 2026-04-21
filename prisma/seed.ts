import bcrypt from "bcrypt";
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  const hashedPassword = await bcrypt.hash("12341234", 10);
  const admin = {
    name: "Adminstrador(a)",
    email: "admin@admin.com",
    hashedPassword: hashedPassword,
  };

  await prisma.user.upsert({
    where: { email: admin.email },
    update: {},
    create: admin,
  });
}
main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
