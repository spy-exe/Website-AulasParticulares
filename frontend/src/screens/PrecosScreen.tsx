import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { planoService } from '../services/planoService';
import { Plano } from '../types';

const PrecosScreen: React.FC = () => {
  const [planos, setPlanos] = useState<Plano[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPlanos();
  }, []);

  const loadPlanos = async () => {
    try {
      const data = await planoService.getPlanos();
      setPlanos(data);
    } catch (error) {
      // Se não houver dados no backend, usar dados estáticos
      setPlanos([
        {
          _id: '1',
          nome: 'Plano Mensal',
          preco: 24.90,
          periodo: 'mensal',
          acessoDuracao: '1 mês',
          aulasPorSemana: 4,
          horasPorDia: 6,
          correcoesPorSemana: 2,
          destaque: false,
        },
        {
          _id: '2',
          nome: 'Plano Anual',
          preco: 13.90,
          periodo: 'anual',
          acessoDuracao: '1 ano',
          aulasPorSemana: 8,
          horasPorDia: 12,
          correcoesPorSemana: 5,
          destaque: true,
        },
        {
          _id: '3',
          nome: 'Plano Semestral',
          preco: 19.90,
          periodo: 'semestral',
          acessoDuracao: '6 meses',
          aulasPorSemana: 6,
          horasPorDia: 8,
          correcoesPorSemana: 4,
          destaque: false,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleAssinar = (plano: Plano) => {
    Alert.alert(
      'Assinar Plano',
      `Deseja assinar o ${plano.nome}?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Confirmar',
          onPress: () => Alert.alert('Sucesso', 'Em breve você será redirecionado para o pagamento!'),
        },
      ]
    );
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
        <Text style={styles.pageTitle}>Nossos Planos</Text>
        <Text style={styles.pageDescription}>
          Escolha o plano ideal para você e comece sua jornada de aprendizado
        </Text>

        {planos.map((plano) => (
          <View
            key={plano._id}
            style={[
              styles.planoCard,
              plano.destaque && styles.planoCardDestaque,
            ]}
          >
            {plano.destaque && (
              <View style={styles.destaqueTag}>
                <Text style={styles.destaqueText}>MAIS POPULAR</Text>
              </View>
            )}

            <Text style={styles.planoNome}>{plano.nome}</Text>

            <View style={styles.precoContainer}>
              <Text style={styles.precoCifrao}>R$</Text>
              <Text style={styles.precoValor}>
                {plano.preco.toFixed(2).replace('.', ',')}
              </Text>
              <Text style={styles.precoPeriodo}>/mês</Text>
            </View>

            <View style={styles.caracteristicas}>
              <Text style={styles.caracteristica}>
                ✓ {plano.acessoDuracao} de acesso
              </Text>
              <Text style={styles.caracteristica}>
                ✓ {plano.aulasPorSemana} aulas/semana
              </Text>
              <Text style={styles.caracteristica}>
                ✓ {plano.horasPorDia} horas/dia
              </Text>
              <Text style={styles.caracteristica}>
                ✓ {plano.correcoesPorSemana} correções/semana
              </Text>
            </View>

            <TouchableOpacity
              style={[
                styles.assinarButton,
                plano.destaque && styles.assinarButtonDestaque,
              ]}
              onPress={() => handleAssinar(plano)}
            >
              <Text
                style={[
                  styles.assinarButtonText,
                  plano.destaque && styles.assinarButtonTextDestaque,
                ]}
              >
                Assinar
              </Text>
            </TouchableOpacity>
          </View>
        ))}

        <View style={styles.promoBox}>
          <Text style={styles.promoTitle}>Promoção Black Friday!</Text>
          <Text style={styles.promoText}>
            Use o cupom #SUPEREDAÇÃO e ganhe 30% de desconto em qualquer plano!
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
  planoCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 24,
    marginBottom: 16,
    borderWidth: 2,
    borderColor: '#ddd',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  planoCardDestaque: {
    borderColor: '#0e244d',
    transform: [{ scale: 1.02 }],
  },
  destaqueTag: {
    backgroundColor: '#0e244d',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
    alignSelf: 'flex-start',
    marginBottom: 12,
  },
  destaqueText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  planoNome: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0e244d',
    marginBottom: 16,
  },
  precoContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  precoCifrao: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0e244d',
    marginTop: 8,
  },
  precoValor: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#0e244d',
  },
  precoPeriodo: {
    fontSize: 16,
    color: '#666',
    marginTop: 16,
    marginLeft: 4,
  },
  caracteristicas: {
    marginBottom: 20,
  },
  caracteristica: {
    fontSize: 16,
    color: '#666',
    marginBottom: 8,
    lineHeight: 24,
  },
  assinarButton: {
    backgroundColor: '#fff',
    borderWidth: 2,
    borderColor: '#0e244d',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
  },
  assinarButtonDestaque: {
    backgroundColor: '#0e244d',
  },
  assinarButtonText: {
    color: '#0e244d',
    fontSize: 16,
    fontWeight: 'bold',
  },
  assinarButtonTextDestaque: {
    color: '#fff',
  },
  promoBox: {
    backgroundColor: '#ffeb3b',
    borderRadius: 12,
    padding: 20,
    marginTop: 8,
    marginBottom: 24,
  },
  promoTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 8,
  },
  promoText: {
    fontSize: 16,
    color: '#333',
    lineHeight: 24,
  },
});

export default PrecosScreen;
