import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Button,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { buscarDetalhesFilme } from '../omdb';

export default function DetalhesScreen({ navigation, route }) {
  const { filme } = route.params;
  const [detalhes, setDetalhes] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  useEffect(() => {
    const controlador = new AbortController();

    setCarregando(true);
    setErro('');
    buscarDetalhesFilme(filme.imdbID, controlador.signal)
      .then(setDetalhes)
      .catch((falha) => {
        if (falha.name !== 'AbortError') {
          setErro(falha.message || 'Não foi possível carregar os detalhes do filme.');
        }
      })
      .finally(() => {
        if (!controlador.signal.aborted) {
          setCarregando(false);
        }
      });

    return () => controlador.abort();
  }, [filme.imdbID]);

  if (carregando) {
    return <ActivityIndicator size="large" style={styles.carregando} />;
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {detalhes && detalhes.Poster !== 'N/A' ? (
        <Image source={{ uri: detalhes.Poster }} style={styles.poster} />
      ) : (
        <View style={[styles.poster, styles.posterVazio]}>
          <Text>Sem imagem</Text>
        </View>
      )}
      <Text style={styles.titulo}>{detalhes ? detalhes.Title : filme.Title}</Text>
      {erro ? <Text style={styles.erro}>{erro}</Text> : null}
      {detalhes ? (
        <View style={styles.informacoes}>
          <Informacao titulo="Ano" valor={detalhes.Year} />
          <Informacao titulo="Gênero" valor={detalhes.Genre} />
          <Informacao titulo="Duração" valor={detalhes.Runtime} />
          <Informacao titulo="Diretor" valor={detalhes.Director} />
          <Informacao titulo="Atores" valor={detalhes.Actors} />
          <Informacao titulo="Idioma" valor={detalhes.Language} />
          <Informacao titulo="Nota IMDb" valor={detalhes.imdbRating} />
          <Informacao titulo="Sinopse" valor={detalhes.Plot} />
        </View>
      ) : null}
      <View style={styles.botao}>
        <Button title="Voltar para os filmes" onPress={() => navigation.goBack()} />
      </View>
    </ScrollView>
  );
}

function Informacao({ titulo, valor }) {
  if (!valor || valor === 'N/A') {
    return null;
  }

  return (
    <Text style={styles.informacao}>
      <Text style={styles.rotulo}>{titulo}: </Text>
      {valor}
    </Text>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    padding: 20,
  },
  carregando: {
    flex: 1,
  },
  poster: {
    width: 220,
    height: 310,
    marginBottom: 16,
    resizeMode: 'contain',
  },
  posterVazio: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#eeeeee',
  },
  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 12,
  },
  informacoes: {
    width: '100%',
  },
  informacao: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 8,
  },
  rotulo: {
    fontWeight: 'bold',
  },
  erro: {
    color: '#b00020',
    textAlign: 'center',
    marginBottom: 12,
  },
  botao: {
    marginTop: 20,
  },
});
