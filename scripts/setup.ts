import { execSync } from 'child_process';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('📦 Executando migrations...');
  execSync('yarn prisma migrate deploy', { stdio: 'inherit' });

  console.log('🔎 Verificando se existem dados no banco...');
  const existingCourse = await prisma.course.findFirst();

  if (!existingCourse) {
    console.log('🌱 Rodando seed...');
    execSync('yarn prisma db seed', { stdio: 'inherit' });
  } else {
    console.log('✅ Banco já populado. Pulando seed.');
  }

  await prisma.$disconnect();
}

main().catch((error) => {
  console.error('❌ Erro no setup:', error);
  process.exit(1);
});
