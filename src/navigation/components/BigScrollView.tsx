import { ColorValue, ScrollView, StyleSheet, View } from 'react-native';

type Props = {
  color?: ColorValue;
  size: number;
};

export function BigScrollView({ color = 'white', size = 100 }: Props) {
  return (
    <ScrollView style={styles.scrollView}>
      {Array.from(Array(size).keys()).map(i => <Item key={i} color={color} />)}
    </ScrollView>
  );
}

function Item({ color }: { color?: ColorValue }) {
  return (
    <View style={[styles.item, { backgroundColor: color }]} />
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
    width: '100%',
  },
  item: {
    backgroundColor: '#e3e3e3',
    width: '100%',
    height: 100,
    alignItems: 'center',
    justifyContent: 'center',
    margin: 20,
  },
});
