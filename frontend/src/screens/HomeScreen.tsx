import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useAuth } from '../contexts/AuthContext';

const HomeScreen: React.FC = () => {
  const { user } = useAuth();

  return (
    <ScrollView style={styles.container}>
      <LinearGradient
        colors={['#0e244d', '#1a3a6e']}
        style={styles.header}
      >
        <Text style={styles.greeting}>Olá, {user?.nome || 'Aluno'}!</Text>
        <Text style={styles.headerTitle}>Luciana Machado</Text>
        <Text style={styles.headerSubtitle}>Professora de Português</Text>
      </LinearGradient>

      <View style={styles.content}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Especialidades</Text>
          <View style={styles.tagsContainer}>
            <View style={styles.tag}>
              <Text style={styles.tagText}>Português</Text>
            </View>
            <View style={styles.tag}>
              <Text style={styles.tagText}>Redação</Text>
            </View>
            <View style={styles.tag}>
              <Text style={styles.tagText}>ENEM</Text>
            </View>
            <View style={styles.tag}>
              <Text style={styles.tagText}>Vestibulares</Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Sobre a Professora</Text>
          <Text style={styles.description}>
            Formada em Letras pela UFRJ, com 32 anos e 8 anos de experiência
            como professora. Dedicada à educação de qualidade, oferecendo
            cursos diversificados para pré-vestibulares e preparação para o ENEM.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Promoção Especial</Text>
          <View style={styles.promoCard}>
            <Text style={styles.promoTitle}>Black Friday</Text>
            <Text style={styles.promoText}>
              Use o cupom #SUPEREDAÇÃO e ganhe 30% de desconto!
            </Text>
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
  header: {
    padding: 32,
    paddingTop: 48,
    alignItems: 'center',
  },
  greeting: {
    fontSize: 18,
    color: '#fff',
    marginBottom: 16,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#ddd',
  },
  content: {
    padding: 16,
  },
  section: {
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
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0e244d',
    marginBottom: 12,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tag: {
    backgroundColor: '#0e244d',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  tagText: {
    color: '#fff',
    fontSize: 14,
  },
  description: {
    fontSize: 16,
    color: '#666',
    lineHeight: 24,
  },
  promoCard: {
    backgroundColor: '#ffeb3b',
    borderRadius: 8,
    padding: 16,
  },
  promoTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 8,
  },
  promoText: {
    fontSize: 14,
    color: '#333',
  },
});

export default HomeScreen;
