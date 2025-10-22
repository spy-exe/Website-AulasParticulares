import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { servicoService } from '../services/servicoService';
import { Servico } from '../types';

const ServicosScreen: React.FC = () => {
  const [servicos, setServicos] = useState<Servico[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadServicos();
  }, []);

  const loadServicos = async () => {
    try {
      const data = await servicoService.getServicos();
      setServicos(data);
    } catch (error) {
      // Se não houver dados no backend, usar dados estáticos
      setServicos([
        {
          _id: '1',
          titulo: 'Aulas do Ensino Fundamental',
          descricao: 'Abordagem lúdica, teórica e prática para crianças e adolescentes.',
          ordem: 1,
        },
        {
          _id: '2',
          titulo: 'Métodos Inovadores',
          descricao: 'Tecnologia integrada ao aprendizado para melhor compreensão.',
          ordem: 2,
        },
        {
          _id: '3',
          titulo: 'Eventos e Projetos Especiais',
          descricao: 'Participação em eventos escolares e desenvolvimento de projetos.',
          ordem: 3,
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
        <Text style={styles.pageTitle}>Nossos Serviços</Text>
        <Text style={styles.pageDescription}>
          Conheça os serviços oferecidos e como podemos ajudar no seu aprendizado
        </Text>

        {servicos.map((servico, index) => (
          <View key={servico._id} style={styles.card}>
            <Text style={styles.cardTitle}>{servico.titulo}</Text>
            <Text style={styles.cardDescription}>{servico.descricao}</Text>
          </View>
        ))}

        <View style={styles.infoBox}>
          <Text style={styles.infoTitle}>Diferenciais</Text>
          <Text style={styles.infoText}>
            ✓ Aulas personalizadas para cada aluno{'\n'}
            ✓ Material didático completo{'\n'}
            ✓ Acompanhamento individualizado{'\n'}
            ✓ Horários flexíveis{'\n'}
            ✓ Aulas online ou presenciais
          </Text>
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
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0e244d',
    marginBottom: 12,
  },
  cardDescription: {
    fontSize: 16,
    color: '#666',
    lineHeight: 24,
  },
  infoBox: {
    backgroundColor: '#0e244d',
    borderRadius: 12,
    padding: 20,
    marginTop: 8,
    marginBottom: 24,
  },
  infoTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 12,
  },
  infoText: {
    fontSize: 16,
    color: '#fff',
    lineHeight: 28,
  },
});

export default ServicosScreen;
