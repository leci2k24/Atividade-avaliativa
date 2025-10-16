// components/ItemCard.js
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function ItemCard({ item, onEdit, onDelete }) {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.nome}>{item.nome}</Text>
        <Text style={styles.preco}>R$ {item.preco}</Text>
      </View>

      <Text style={styles.quantidade}>Quantidade: {item.quantidade}</Text>

      <View style={styles.botoes}>
        <TouchableOpacity style={styles.btnEditar} onPress={onEdit}>
          <Text style={styles.txtEditar}>Editar</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.btnExcluir} onPress={onDelete}>
          <Text style={styles.txtExcluir}>Excluir</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 15,
    padding: 18,
    marginVertical: 10,
    marginHorizontal: 5,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 4,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  nome: {
    fontSize: 20,
    fontWeight: '700',
    color: '#333',
  },
  preco: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2a9d8f',
  },
  quantidade: {
    fontSize: 16,
    color: '#555',
    marginTop: 8,
  },
  botoes: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 15,
  },
  btnEditar: {
    backgroundColor: '#2a9d8f',
    paddingVertical: 10,
    paddingHorizontal: 25,
    borderRadius: 10,
  },
  btnExcluir: {
    backgroundColor: '#e63946',
    paddingVertical: 10,
    paddingHorizontal: 25,
    borderRadius: 10,
  },
  txtEditar: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
  txtExcluir: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
});
