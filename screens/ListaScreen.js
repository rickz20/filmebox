import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Button,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { buscarFilmes } from '../omdb';
import FilmeCard from '../components/FilmeCard';

export default function ListaScreen({ navigation, route }) {
  const buscaInicial = route.params?.busca || '';
  const [busca, setBusca] = useState(buscaInicial);
  const [termoPesquisa, setTermoPesquisa] = useState(buscaInicial);
  const [filmes, setFilmes] = useState([]);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState('');

  useEffect(() => {
    if (buscaInicial) {
      setBusca(buscaInicial);
      setTermoPesquisa(buscaInicial);
    }
  }, [buscaInicial]);

  useEffect(() => {
    if (!termoPesquisa) {
      setFilmes([]);
      return undefined;
    }

    const controlador = new AbortController();
    setCarregando(true);
    setErro('');

    buscarFilmes(termoPesquisa, controlador.signal)
      .then((dados) => {
        setFilmes(dados.Search || []);
      })
      .catch((falha) => {
        if (falha.name !== 'AbortError') {
          setFilmes([]);
          setErro(falha.message || 'Não foi possível acessar a API. Verifique a conexão.');
        }
      })
      .finally(() => {
        if (!controlador.signal.aborted) {
          setCarregando(false);
        }
      });

    return () => controlador.abort();
  }, [termoPesquisa]);

  function pesquisar() {
    const termo = busca.trim();
    if (termo) {
      navigation.setParams({ busca: termo });
      setTermoPesquisa(termo);
    }
  }

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Digite o nome de um filme"
        value={busca}
        onChangeText={setBusca}
        onSubmitEditing={pesquisar}
        returnKeyType="search"
      />
      <Button title="Buscar" onPress={pesquisar} />
      <View style={styles.voltar}>
        <Button title="Voltar ao início" onPress={() => navigation.goBack()} />
      </View>
      {carregando ? (
        <ActivityIndicator size="large" style={styles.carregando} />
      ) : erro ? (
        <Text style={styles.mensagem}>{erro}</Text>
      ) : (
        <FlatList
          data={filmes}
          keyExtractor={(filme) => filme.imdbID}
          ListEmptyComponent={
            <Text style={styles.mensagem}>Pesquise um filme para ver os resultados.</Text>
          }
          renderItem={({ item }) => (
            <FilmeCard
              filme={item}
              onPress={() => navigation.navigate('Detalhes', { filme: item })}
            />
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: '#999999',
    padding: 10,
    marginBottom: 8,
  },
  voltar: {
    marginVertical: 8,
  },
  carregando: {
    marginTop: 20,
  },
  mensagem: {
    textAlign: 'center',
    margin: 16,
  },
});