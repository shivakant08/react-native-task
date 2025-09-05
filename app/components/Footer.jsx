import React from 'react';
import { View, Text, StyleSheet } from 'react-native';


export default function Footer() {
    return (
        <View style={styles.footer}>
            <Text style={styles.footerText}>End of List</Text>
        </View>
    );
}


const styles = StyleSheet.create({
    footer: {
        paddingVertical: 12,
        alignItems: 'center',
        justifyContent: 'center',
        borderTopWidth: 1,
        borderTopColor: '#eee',
        backgroundColor: '#fafafa',
    },
    footerText: {
        color: '#666',
    },
});