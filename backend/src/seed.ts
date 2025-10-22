import dotenv from 'dotenv';
import { connectDatabase } from './config/database';
import Plano from './models/Plano';
import Depoimento from './models/Depoimento';
import Servico from './models/Servico';
import User from './models/User';

dotenv.config();

const seedDatabase = async () => {
  try {
    await connectDatabase();

    console.log('🌱 Iniciando seed do banco de dados...\n');

    // Limpar dados existentes
    await Plano.deleteMany({});
    await Depoimento.deleteMany({});
    await Servico.deleteMany({});
    await User.deleteMany({});

    console.log('🗑️  Dados antigos removidos\n');

    // Criar usuário admin
    const admin = await User.create({
      nome: 'Luciana Machado',
      email: 'luciana@aulasparticulares.com',
      senha: 'admin123',
      telefone: '(21) 98765-4321',
      role: 'admin',
    });

    console.log('👤 Admin criado:', admin.email);

    // Criar planos
    const planos = await Plano.insertMany([
      {
        nome: 'Plano Mensal',
        preco: 24.90,
        periodo: 'mensal',
        acessoDuracao: '1 mês',
        aulasPorSemana: 4,
        horasPorDia: 6,
        correcoesPorSemana: 2,
        destaque: false,
        descricao: 'Ideal para quem quer começar',
      },
      {
        nome: 'Plano Anual',
        preco: 13.90,
        periodo: 'anual',
        acessoDuracao: '1 ano',
        aulasPorSemana: 8,
        horasPorDia: 12,
        correcoesPorSemana: 5,
        destaque: true,
        descricao: 'Melhor custo-benefício! Economia de mais de 40%',
      },
      {
        nome: 'Plano Semestral',
        preco: 19.90,
        periodo: 'semestral',
        acessoDuracao: '6 meses',
        aulasPorSemana: 6,
        horasPorDia: 8,
        correcoesPorSemana: 4,
        destaque: false,
        descricao: 'Equilíbrio perfeito entre tempo e valor',
      },
    ]);

    console.log(`📦 ${planos.length} planos criados\n`);

    // Criar depoimentos
    const depoimentos = await Depoimento.insertMany([
      {
        nomeAluno: 'Sophia Oliveira',
        depoimento: 'Excelente professora! Consegui alcançar a nota que precisava para passar no vestibular. Metodologia incrível e muito dedicada.',
        nota: 'Nota 900 na Redação',
        aprovado: true,
      },
      {
        nomeAluno: 'Mariana Costa',
        depoimento: 'As aulas são dinâmicas e eficientes. A professora Luciana realmente se importa com o progresso de cada aluno.',
        nota: 'Nota 980 na Redação',
        aprovado: true,
      },
      {
        nomeAluno: 'Matheus Silva',
        depoimento: 'Graças às aulas da professora Luciana, consegui passar no curso de Letras da UERJ. Muito obrigado por todo o apoio!',
        aprovacao: 'Estudante de Letras UERJ',
        aprovado: true,
      },
    ]);

    console.log(`💬 ${depoimentos.length} depoimentos criados\n`);

    // Criar serviços
    const servicos = await Servico.insertMany([
      {
        titulo: 'Aulas do Ensino Fundamental',
        descricao: 'Abordagem lúdica, teórica e prática para crianças e adolescentes, focando no desenvolvimento da linguagem e interpretação de textos.',
        ordem: 1,
      },
      {
        titulo: 'Métodos Inovadores',
        descricao: 'Tecnologia integrada ao aprendizado para melhor compreensão. Uso de plataformas digitais e recursos multimídia.',
        ordem: 2,
      },
      {
        titulo: 'Eventos e Projetos Especiais',
        descricao: 'Participação em eventos escolares e desenvolvimento de projetos especiais de leitura e escrita criativa.',
        ordem: 3,
      },
    ]);

    console.log(`📚 ${servicos.length} serviços criados\n`);

    console.log('✅ Seed completado com sucesso!\n');
    console.log('📋 Resumo:');
    console.log(`   - Admin: ${admin.email} / senha: admin123`);
    console.log(`   - ${planos.length} planos`);
    console.log(`   - ${depoimentos.length} depoimentos`);
    console.log(`   - ${servicos.length} serviços\n`);

    process.exit(0);
  } catch (error) {
    console.error('❌ Erro ao executar seed:', error);
    process.exit(1);
  }
};

seedDatabase();
