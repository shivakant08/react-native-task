import React, { useState } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';


export default function CounterScreen() {
  const [count, setCount] = useState(0);


  return (
    <View style={styles.container}>
      <View style={styles.counterRow}>
        <Button title="-" onPress={() => setCount((c) => c - 1)} />
        <Text style={styles.count}>{count}</Text>
        <Button title="+" onPress={() => setCount((c) => c + 1)} />
      </View>
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
    padding: 16,
  },
  counterRow: {
    width: '80%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  count: {
    fontSize: 32,
    fontWeight: '800',
  },
});