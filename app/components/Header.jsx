import React from 'react';
import { View, Text, StyleSheet } from 'react-native';


export default function Header({ title = 'Header' }) {
    return (
        <View style={styles.header}>
            <Text style={styles.title}>{title}</Text>
        </View>
    );
}


const styles = StyleSheet.create({
    header: {
        paddingVertical: 16,
        // paddingHorizontal: ,
        backgroundColor: '#f2f2f2',
        borderBottomWidth: 1,
        borderBottomColor: '#ddd',
    },
    title: {
        fontSize: 20,
        fontWeight: '600',
    },
});