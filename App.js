import React, { useState, useEffect } from 'react';
import { View, Text, Button, StyleSheet, TextInput, FlatList, TouchableOpacity } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function App() {
  const [tarefa, setTarefa] = useState('');
  const [tarefas, setTarefas] = useState([]);

  useEffect(() => {
    async function carregarTarefas() {
      const tarefasSalvas = await AsyncStorage.getItem('tarefas');
      if (tarefasSalvas) {
        setTarefas(JSON.parse(tarefasSalvas));
      }
    }
    carregarTarefas();
  }, []);

  const adicionarTarefa = async () => {
    if (tarefa === '') {
      alert('Digite uma tarefa primeiro');
      return;
    }
    const novaLista = [...tarefas, tarefa];
    await AsyncStorage.setItem('tarefas', JSON.stringify(novaLista));
    setTarefas(novaLista);
    setTarefa('');
  };

  const excluirTarefa = async (index) => {
    const novaLista = tarefas.filter((_, i) => i !== index);
    await AsyncStorage.setItem('tarefas', JSON.stringify(novaLista));
    setTarefas(novaLista);
  };

  const limparTudo = async () => {
    await AsyncStorage.removeItem('tarefas'); // Remove todas as tarefas do AsyncStorage
    setTarefas([]); // Limpa a lista de tarefas no estado
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Lista de Tarefas 🎶</Text>
      <FlatList
        data={tarefas}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item, index }) => (
          <View style={styles.tarefaContainer}>
            <Text style={styles.tarefaTexto}>{item}</Text>
            <TouchableOpacity onPress={() => excluirTarefa(index)} style={styles.botaoExcluir}>
              <Text style={styles.botaoExcluirTexto}>Excluir</Text>
            </TouchableOpacity>
          </View>
        )}
      />
      <TextInput
        placeholder="Digite uma nova tarefa"
        style={styles.input}
        value={tarefa}
        onChangeText={setTarefa}
      />
      <TouchableOpacity onPress={adicionarTarefa} style={styles.botaoAdicionar}>
        <Text style={styles.botaoAdicionarTexto}>Adicionar</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={limparTudo} style={styles.botaoLimpar}>
        <Text style={styles.botaoLimparTexto}>Limpar Tudo</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#36024d',
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#fff',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginBottom: 20,
    borderRadius: 5,
    color: '#ffff',
    
  },
  tarefaContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#701596',
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
    color: '#ffff',
  },
  tarefaTexto: {
    fontSize: 16,
    color: '#fff',
    
    
  },
  botaoExcluir: {
    backgroundColor: '#9e67b5',
    padding: 5,
    borderRadius: 5,
  },
  botaoExcluirTexto: {
    color: '#fff',
    fontWeight: 'bold',
  },

  Button: {
    backgroundColor: '#9e67b5',
    padding: 10,
    color: '#fff',
},
botaoAdicionar: {
  backgroundColor: '#af05f7', 
  padding: 10,
  borderRadius: 5,
  alignItems: 'center',
  marginTop: 10,
},
botaoAdicionarTexto: {
  color: '#fff',
  fontWeight: 'bold',
  fontSize: 16,
},
botaoLimpar: {
  backgroundColor:' #af05f7',
  padding: 10,
  borderRadius: 5,
  alignItems: 'center',
  marginTop: 10,
  borderWidth: 1,
  borderColor: '#b235e8',
},
botaoLimparTexto: {
  color: '#fff',
  fontWeight: 'bold',
  fontSize: 16,
},
});