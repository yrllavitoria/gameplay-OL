import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export  function SignIn() {
  return (
    <View style={styles.container}>
      <Text>Essa tela é a de entrada</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#12b687ff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
