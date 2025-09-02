import { PrismaClient, Status } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // 1. Cria temas (first)
  await prisma.theme.createMany({
    data: [
      { id: '1', name: 'Tecnologia' },
      { id: '2', name: 'Inovação' },
      { id: '3', name: 'Marketing' },
      { id: '4', name: 'Empreendedorismo' },
      { id: '5', name: 'Agro' },
    ],
    skipDuplicates: true,
  });

  // 2. Recupera os temas para associar depois
  const allThemes = await prisma.theme.findMany();
  const getThemeId = (name: string) =>
    allThemes.find((t) => t.name.toLowerCase() === name.toLowerCase())?.id;

  // 3. Cria cursos (sem o campo themes!)
  const course1 = await prisma.course.create({
    data: {
      title: 'Java Avançado',
      description: 'Aprenda Java em profundidade, do básico ao avançado.',
      imageUrl: 'https://example.com/java.jpg',
    },
  });

  const course2 = await prisma.course.create({
    data: {
      title: 'Marketing Digital',
      description:
        'Táticas modernas de marketing online para alavancar seu negócio.',
      imageUrl: 'https://example.com/marketing.jpg',
    },
  });

  // 4. Relaciona temas aos cursos
  await prisma.courseTheme.createMany({
    data: [
      // Java Avançado -> Tecnologia, Inovação
      {
        courseId: course1.id,
        themeId: getThemeId('Tecnologia')!,
      },
      {
        courseId: course1.id,
        themeId: getThemeId('Inovação')!,
      },
      // Marketing Digital -> Marketing, Empreendedorismo
      {
        courseId: course2.id,
        themeId: getThemeId('Marketing')!,
      },
      {
        courseId: course2.id,
        themeId: getThemeId('Empreendedorismo')!,
      },
    ],
    skipDuplicates: true,
  });

  // 5. Cria turmas (classes)
  const class1 = await prisma.class.create({
    data: {
      title: 'Java Avançado - Turma Matutina',
      description: 'Turma para iniciantes até avançado em Java.',
      vacancies: 10,
      status: Status.DISPONIVEL,
      startDate: new Date(),
      endDate: new Date(Date.now() + 86400000 * 20),
      courseId: course1.id,
    },
  });

  const class2 = await prisma.class.create({
    data: {
      title: 'Marketing Digital - Intensivo',
      description: 'Curso rápido sobre marketing digital.',
      vacancies: 15,
      status: Status.DISPONIVEL,
      startDate: new Date(),
      endDate: new Date(Date.now() + 86400000 * 20),
      courseId: course2.id,
    },
  });

  // 6. Cria usuários
  const user1 = await prisma.user.create({
    data: {
      name: 'Marcos Vinicius',
      email: 'marcos@example.com',
    },
  });

  const user2 = await prisma.user.create({
    data: {
      name: 'Maria Oliveira',
      email: 'maria@example.com',
    },
  });

  // 7. Cria matrículas
  await prisma.enrollment.createMany({
    data: [
      { userId: user1.id, classId: class1.id },
      { userId: user2.id, classId: class2.id },
    ],
    skipDuplicates: true,
  });

  console.log('✅ Seed finalizada com sucesso!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
