import "dotenv/config";
import { getPrisma } from "../src/lib/prisma";
import bcrypt from "bcryptjs";

const prisma = getPrisma();

async function main() {
  const email = 'admin@surecova.com';
  const password = 'password123'; 

  const existingAdmin = await prisma.user.findUnique({
    where: { email }
  });

  if (existingAdmin) {
    console.log('Admin user already exists!');
    return;
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const admin = await prisma.user.create({
    data: {
      name: 'SureCova Admin',
      email: email,
      password: hashedPassword,
      role: 'ADMIN',
    }
  });

  console.log('✅ Admin user created successfully!');
  console.log(`Email: ${email}`);
  console.log(`Password: ${password}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
