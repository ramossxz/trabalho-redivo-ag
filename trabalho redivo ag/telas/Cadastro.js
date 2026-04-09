import React, { useState } from 'react';
import { View, Button, Alert } from 'react-native';
import Campo from '../components/Campo';

export default function Cadastro(props) {

  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');

  function salvar() {
    if (nome == '' || email == '') {
      Alert.alert("Preencha os campos");
      return;
    }

    props.navigation.navigate('Lista', {
      nome: nome,
      email: email
    });
  }

  return (
    <View style={{ padding: 15 }}>
      <Campo placeholder="Nome" value={nome} onChangeText={setNome} />
      <Campo placeholder="Email" value={email} onChangeText={setEmail} />

      <Button title="Salvar" onPress={salvar} />
    </View>
  );
}
