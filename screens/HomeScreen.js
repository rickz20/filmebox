import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Button, StyleSheet, Text, View } from 'react-native';
import { buscarFilmes } from '../omdb';
import FilmeDestaqueCard from '../components/FilmeDestaqueCard';

export default function HomeScreen({ navigation }) {
  const [destaque, setDestaque] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  useEffect(() => {
    const controlador = new AbortController();

    buscarFilmes('Batman', controlador.signal)
      .then((dados) => setDestaque(dados.Search[0] || null))
      .catch((falha) => {
        if (falha.name !== 'AbortError') {
          setErro('Não foi possível carregar o filme em destaque. Verifique a conexão.');
        }
      })
      .finally(() => {
        if (!controlador.signal.aborted) {
          setCarregando(false);
        }
      });

    return () => controlador.abort();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>FilmeBox</Text>
      <Text style={styles.texto}>Explore filmes e descubra mais sobre cada um.</Text>
      {carregando ? (
        <ActivityIndicator size="large" style={styles.destaque} />
      ) : destaque ? (
        <FilmeDestaqueCard filme={destaque} />
      ) : (
        <Text style={styles.erro}>{erro || 'Nenhum filme em destaque disponível.'}</Text>
      )}
      <Button
        title="Ver filmes"
        onPress={() => navigation.navigate('Lista', { busca: 'Batman' })}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  texto: {
    fontSize: 16,
    marginBottom: 16,
    textAlign: 'center',
  },
  destaque: {
    height: 220,
    marginBottom: 12,
  },
  erro: {
    marginVertical: 20,
    textAlign: 'center',
  },
});
