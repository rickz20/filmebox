import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';

export default function FilmeDestaqueCard({ filme }) {
  return (
    <View style={styles.card}>
      {filme.Poster && filme.Poster !== 'N/A' ? (
        <Image source={{ uri: filme.Poster }} style={styles.poster} />
      ) : (
        <View style={[styles.poster, styles.posterVazio]}>
          <Text>Sem imagem</Text>
        </View>
      )}
      <Text style={styles.titulo}>{filme.Title}</Text>
      <Text>{filme.Year}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: 'center',
    backgroundColor: '#f2f2f2',
    borderRadius: 10,
    padding: 14,
    marginBottom: 16,
  },
  poster: {
    width: 160,
    height: 220,
    marginBottom: 12,
    resizeMode: 'contain',
  },
  posterVazio: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#eeeeee',
  },
  titulo: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
    textAlign: 'center',
  },
});
