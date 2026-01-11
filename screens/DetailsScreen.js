import React from 'react';
import { View, Text, Button } from 'react-native';
import { useTodosStore } from '../store/useTodoStore';  

export default function DetailsScreen({ route, navigation }) {  
  
  
  const removeTodo = useTodosStore((state) => state.removeTodo);
  
 
  const todoId = route?.params?.id;


  const handleDelete = () => {
    removeTodo(todoId);      
    navigation.goBack();     
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Details Screen</Text>
      <Text>ID: {todoId}</Text>
      
      {}
      <Button 
        title="Supprimer" 
        color="red" 
        onPress={handleDelete} 
      />
    </View>
  );
}