import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const SobreScreen: React.FC = () => {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.card}>
          <View style={styles.iconContainer}>
            <Ionicons name="person-circle" size={48} color="#0e244d" />
          </View>
          <Text style={styles.cardTitle}>Sobre Mim</Text>
          <Text style={styles.cardText}>
            Formada em Letras pela UFRJ, com 32 anos de idade e uma paixão
            genuína pelo ensino da língua portuguesa.
          </Text>
        </View>

        <View style={styles.card}>
          <View style={styles.iconContainer}>
            <Ionicons name="star" size={48} color="#0e244d" />
          </View>
          <Text style={styles.cardTitle}>Experiência</Text>
          <Text style={styles.cardText}>
            8 anos de experiência como professora particular, dedicada a
            oferecer educação de qualidade e resultados comprovados.
          </Text>
        </View>

        <View style={styles.card}>
          <View style={styles.iconContainer}>
            <Ionicons name="book" size={48} color="#0e244d" />
          </View>
          <Text style={styles.cardTitle}>Aulas</Text>
          <Text style={styles.cardText}>
            Cursos diversificados para pré-vestibulares, vestibulares e
            preparação para redação do ENEM com metodologia comprovada.
          </Text>
        </View>

        <View style={styles.infoSection}>
          <Text style={styles.infoTitle}>Metodologia</Text>
          <Text style={styles.infoText}>
            Minha abordagem combina teoria, prática e métodos lúdicos para
            garantir o melhor aprendizado. Utilizo tecnologia integrada e
            acompanhamento personalizado para cada aluno.
          </Text>
        </View>

        <View style={styles.infoSection}>
          <Text style={styles.infoTitle}>Formação</Text>
          <Text style={styles.infoText}>
            • Graduação em Letras - UFRJ{'\n'}
            • Especialização em Redação para ENEM{'\n'}
            • 8 anos de experiência em preparação para vestibulares
          </Text>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0e244d',
  },
  content: {
    padding: 16,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 24,
    marginBottom: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  iconContainer: {
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0e244d',
    marginBottom: 12,
    textAlign: 'center',
  },
  cardText: {
    fontSize: 16,
    color: '#666',
    lineHeight: 24,
    textAlign: 'center',
  },
  infoSection: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
  },
  infoTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0e244d',
    marginBottom: 12,
  },
  infoText: {
    fontSize: 16,
    color: '#666',
    lineHeight: 24,
  },
});

export default SobreScreen;
