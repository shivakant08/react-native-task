import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';


export default function PostDetailsScreen({ route }) {
  const { post } = route.params || {};


  if (!post) {
    return (
      <View style={styles.center}>
        <Text>No post data found.</Text>
      </View>
    );
  }


  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>{post.title}</Text>
      <Text style={styles.meta}>Post ID: {post.id} • User ID: {post.userId}</Text>
      <Text style={styles.body}>{post.body}</Text>
    </ScrollView>
  );
}


const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#fff',
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 8,
  },
  meta: {
    color: '#666',
    marginBottom: 12,
  },
  body: {
    fontSize: 16,
    lineHeight: 22,
  },
});