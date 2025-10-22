import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { depoimentoService } from '../services/depoimentoService';
import { Depoimento } from '../types';

const AlunosScreen: React.FC = () => {
  const [depoimentos, setDepoimentos] = useState<Depoimento[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDepoimentos();
  }, []);

  const loadDepoimentos = async () => {
    try {
      const data = await depoimentoService.getDepoimentos(true);
      setDepoimentos(data);
    } catch (error) {
      // Se não houver dados no backend, usar dados estáticos
      setDepoimentos([
        {
          _id: '1',
          nomeAluno: 'Sophia Oliveira',
          depoimento:
            'Excelente professora! Consegui alcançar a nota que precisava para passar no vestibular. Metodologia incrível e muito dedicada.',
          nota: 'Nota 900 na Redação',
          aprovado: true,
        },
        {
          _id: '2',
          nomeAluno: 'Mariana Costa',
          depoimento:
            'As aulas são dinâmicas e eficientes. A professora Luciana realmente se importa com o progresso de cada aluno.',
          nota: 'Nota 980 na Redação',
          aprovado: true,
        },
        {
          _id: '3',
          nomeAluno: 'Matheus Silva',
          depoimento:
            'Graças às aulas da professora Luciana, consegui passar no curso de Letras da UERJ. Muito obrigado por todo o apoio!',
          aprovacao: 'Estudante de Letras UERJ',
          aprovado: true,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#0e244d" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.pageTitle}>Depoimentos</Text>
        <Text style={styles.pageDescription}>
          Veja o que nossos alunos dizem sobre as aulas
        </Text>

        {depoimentos.map((depoimento) => (
          <View key={depoimento._id} style={styles.depoimentoCard}>
            <View style={styles.avatarContainer}>
              <Text style={styles.avatarText}>
                {depoimento.nomeAluno.charAt(0)}
              </Text>
            </View>

            <Text style={styles.nomeAluno}>{depoimento.nomeAluno}</Text>

            {depoimento.nota && (
              <View style={styles.notaContainer}>
                <Text style={styles.notaText}>{depoimento.nota}</Text>
              </View>
            )}

            {depoimento.aprovacao && (
              <View style={styles.aprovacaoContainer}>
                <Text style={styles.aprovacaoText}>{depoimento.aprovacao}</Text>
              </View>
            )}

            <Text style={styles.depoimentoTexto}>
              "{depoimento.depoimento}"
            </Text>
          </View>
        ))}

        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>95%</Text>
            <Text style={styles.statLabel}>Taxa de Aprovação</Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statNumber}>500+</Text>
            <Text style={styles.statLabel}>Alunos Aprovados</Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statNumber}>8</Text>
            <Text style={styles.statLabel}>Anos de Experiência</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9f9f9',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    padding: 16,
  },
  pageTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#0e244d',
    marginBottom: 8,
  },
  pageDescription: {
    fontSize: 16,
    color: '#666',
    marginBottom: 24,
    lineHeight: 24,
  },
  depoimentoCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    alignItems: 'center',
  },
  avatarContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#0e244d',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  avatarText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  nomeAluno: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0e244d',
    marginBottom: 8,
  },
  notaContainer: {
    backgroundColor: '#4caf50',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginBottom: 12,
  },
  notaText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  aprovacaoContainer: {
    backgroundColor: '#2196f3',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginBottom: 12,
  },
  aprovacaoText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  depoimentoTexto: {
    fontSize: 16,
    color: '#666',
    lineHeight: 24,
    textAlign: 'center',
    fontStyle: 'italic',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#0e244d',
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 4,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#ddd',
    textAlign: 'center',
  },
});

export default AlunosScreen;
