import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Image,
  FlatList,
  Alert,
  ImageBackground,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';

export default function App() {
  const [nome, setNome] = useState('');
  const [foto, setFoto] = useState(null);
  const [posts, setPosts] = useState([]);

  async function tirarFoto() {
    const permissao = await ImagePicker.requestCameraPermissionsAsync();

    if (!permissao.granted) {
      Alert.alert('Permissão negada', 'Precisamos de acesso à câmera.');
      return;
    }

    const resultado = await ImagePicker.launchCameraAsync();

    if (!resultado.canceled) {
      setFoto(resultado.assets[0].uri);
    }
  }

  function postar() {
    if (nome === '' || foto === null) {
      Alert.alert('Erro', 'Digite o nome e tire uma foto!!');
      return;
    }

    const novoPost = {
      id: Date.now().toString(),
      nome: nome,
      imagem: foto,
    };

    setPosts([novoPost, ...posts]);
    setNome('');
    setFoto(null);
  }

  const renderizarItem = ({ item }) => (
    <View style={style.card}>
      <Text style={style.usuario}>@{item.nome.toLowerCase()}</Text>
      <Image source={{ uri: item.imagem }} style={style.imagemFeed} />
    </View>
  );

  return (
<ImageBackground 
      source={{ uri: 'https://images.unsplash.com/photo-1517581177682-a085bb7ffb15?q=80&w=2070' }} 
      style={style.background}
      resizeMode="cover"
    >
    <View style={style.fundoescuro}>

    <View style={style.container}>
      <Text style={style.titulo}>URBEX-EXPLORER</Text>

     <View style={style.inputContainer}>
     <Text style={style.label}>EXPLORADOR:</Text>
      <TextInput
        style={style.input}
        placeholder="Seu codinome"
        value={nome}
        onChangeText={setNome}
      />
       
     
     <View style={style.row}>
     <TouchableOpacity style={style.botao} onPress={tirarFoto}>
        <Text style={style.textBotton}> CÂMERA </Text>
      </TouchableOpacity>

      <TouchableOpacity style={style.botaoPost} onPress={postar}>
        <Text style={style.textBotton}> POSTAR </Text>
      </TouchableOpacity>
</View>

 {foto && <Image source={{ uri: foto }} style={style.preview} />}

     </View>
       <Text style={style.subtitulo}>Explorações Recentes</Text>
      
      <FlatList
        data={posts}
        keyExtractor={(item) => item.id}
        renderItem={renderizarItem}
      />
    </View>
    </View>
    </ImageBackground>
  );
}

const style = StyleSheet.create({
  background: {
    flex: 1,
  },
  fundoescuro:{
   flex: 1,
    padding: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.7)', /* escurece a foto do fundo */
  },
  container: {
    marginTop: 60,
    marginBottom: 20,
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 50,
    marginBottom: 20,
    color: '#FFD700', 
  },
  subtitulo: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 50,
    marginBottom: 20,
    borderLeftWidth: 4,
    borderLeftColor: '#FFD700',
    color: '#FFF', 
    paddingLeft:10
  },
  inputContainer: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    padding: 15,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  input: {
    margin: 10,
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
    fontSize:18
  },
 botao: {
    backgroundColor: '#ffffff', 
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 15,
    flex:1,
    marginEnd:20
  },
  textBotton: {
    fontWeight: 'bold',
    color: '#000', 
  },
  preview: {
    width: '100%',
    height: 150,
    borderRadius: 10,
    marginTop: 15,
    borderWidth: 2,
    borderColor: '#FFD700',
  },
  botaoPost: {
    backgroundColor: '#FFD700', 
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 15,
    flex:1
  },
  card: {
    backgroundColor: '#3D3D3D', 
    padding: 10,
    borderRadius: 10,
    marginBottom: 15,
  },
  usuario: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#FFD700',
  },
  imagemFeed: {
    width: '100%',
    height: 250,
    borderRadius: 8,
  },label: {
    fontWeight: 'bold',
    color: '#FFD700',
    fontSize: 18,
    marginBottom: 5,
  },
  row: {
    flexDirection: 'row',
    // justifyContent: 'space-between',

  },
});