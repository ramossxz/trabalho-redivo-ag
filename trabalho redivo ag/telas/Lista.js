import React, { useState, useEffect } from 'react';
import { View, Text, Button } from 'react-native';

export default function Lista(props) {

  const [lista, setLista] = useState([]);

  useEffect(() => {
    if (props.route.params) {
      setLista([...lista, props.route.params]);
    }
  }, [props.route.params]);

  return (
    <View style={{ padding: 15 }}>

      <Button
        title="Cadastrar"
        onPress={() => props.navigation.navigate('Cadastro')}
      />

      {lista.map((item, i) => (
        <View key={i}>
          <Text>{item.nome}</Text>
          <Text>{item.email}</Text>
        </View>
      ))}

    </View>
  );
}
