import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function FilmeCard({ filme, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      {filme.Poster !== 'N/A' ? (
        <Image source={{ uri: filme.Poster }} style={styles.poster} />
      ) : (
        <View style={[styles.poster, styles.posterVazio]}>
          <Text>Sem imagem</Text>
        </View>
      )}
      <View style={styles.info}>
        <Text style={styles.titulo}>{filme.Title}</Text>
        <Text>{filme.Year}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f2f2f2',
    borderRadius: 10,
    padding: 10,
    marginVertical: 5,
  },
  poster: {
    width: 60,
    height: 80,
    marginRight: 15,
  },
  posterVazio: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#eeeeee',
  },
  info: {
    flex: 1,
  },
  titulo: {
    fontSize: 16,
    fontWeight: 'bold',
  },
});
