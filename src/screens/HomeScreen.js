import React, { useEffect, useState } from 'react';
import { View, FlatList, TouchableOpacity, Text, StyleSheet } from 'react-native';
import ItemCard from './componentes/ItemCard';

export default function HomeScreen({ navigation }) {
  const [produtos, setProdutos] = useState([]);
  const api = 'https://68f0e5fa0b966ad500349e54.mockapi.io/compras';

  const carregarProdutos = async () => {
    try {
      const response = await fetch(api);
      const data = await response.json();
      setProdutos(data);
    } catch (error) {
      console.error('Erro ao carregar produtos:', error);
    }
  };

  const deletarProduto = async (id) => {
    try {
      await fetch(`${api}/${id}`, { method: 'DELETE' });
      carregarProdutos();
    } catch (error) {
      console.error('Erro ao deletar produto:', error);
    }
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', carregarProdutos);
    return unsubscribe;
  }, [navigation]);

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>🛒 Lista de Compras</Text>

      <TouchableOpacity
        style={styles.botaoAdicionar}
        onPress={() => navigation.navigate('Adicionar Produto')}
      >
        <Text style={styles.textoBotao}>+ Adicionar Produto</Text>
      </TouchableOpacity>

      {produtos.length === 0 ? (
        <Text style={styles.vazio}>Nenhum produto adicionado ainda.</Text>
      ) : (
        <FlatList
          data={produtos}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <ItemCard
              item={item}
              onEdit={() => navigation.navigate('Editar Produto', { item })}
              onDelete={() => deletarProduto(item.id)}
            />
          )}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 30 }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f7f9fb',
    paddingHorizontal: 20,
    paddingTop: 40,
  },
  titulo: {
    fontSize: 28,
    fontWeight: '800',
    color: '#264653',
    marginBottom: 20,
    textAlign: 'center',
  },
  botaoAdicionar: {
    backgroundColor: '#2a9d8f',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#2a9d8f',
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
  },
  textoBotao: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
  vazio: {
    textAlign: 'center',
    marginTop: 40,
    color: '#888',
    fontSize: 16,
  },
});
