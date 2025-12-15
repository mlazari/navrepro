import { Button, Text } from '@react-navigation/elements';
import { StyleSheet, View } from 'react-native';
import { BigScrollView } from '../components/BigScrollView';
import { SafeAreaView } from 'react-native-safe-area-context';

export function Home() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Button screen="Profile" params={{ user: 'jane' }}>
          Go to Profile
        </Button>
      </View>
      <BigScrollView size={200} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
  },
  header: {
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'white',
    width: '100%',
  }
});
