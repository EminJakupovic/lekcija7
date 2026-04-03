import { useRouter} from 'expo-router';
import { Button, StyleSheet, Text, View} from 'react-native';

export default function MenuScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Welcome to Menu Screen</Text>
      <Button
        title="Go to List Screen"
        onPress={() => router.push('/list')}
        />
    </View>
  );
}

const styles = StyleSheet.create ({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  text: {
    fontSize: 20,
    marginBottom: 20
  }
});