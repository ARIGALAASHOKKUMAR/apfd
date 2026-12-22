import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';

const AboutUs = () => (
  <ScrollView contentContainerStyle={styles.wrap}>
    <Text style={styles.eyebrow}>OUR DEPARTMENT</Text><Text style={styles.title}>About the Forest Department</Text>
    <Text style={styles.body}>The Andhra Pradesh Forest Department works to conserve the State’s forests and wildlife, restore degraded landscapes, and support communities whose lives are closely connected to nature.</Text>
    <View style={styles.feature}><View style={styles.icon}><Feather name="target" size={20} color="#1d6b4d" /></View><View style={styles.copy}><Text style={styles.heading}>Our focus</Text><Text style={styles.bodySmall}>Protect biodiversity, strengthen forest cover, and encourage sustainable stewardship of natural resources.</Text></View></View>
    <View style={styles.feature}><View style={styles.icon}><Feather name="users" size={20} color="#1d6b4d" /></View><View style={styles.copy}><Text style={styles.heading}>Working together</Text><Text style={styles.bodySmall}>Partnering with local communities and public institutions for a greener, resilient Andhra Pradesh.</Text></View></View>
  </ScrollView>
);
const styles = StyleSheet.create({ wrap: { padding: 20, paddingBottom: 32 }, eyebrow: { color: '#b27a3e', fontSize: 11, fontWeight: '800', letterSpacing: 1.5 }, title: { color: '#153b2e', fontSize: 25, lineHeight: 32, fontWeight: '800', marginTop: 6, marginBottom: 12 }, body: { color: '#637268', fontSize: 14, lineHeight: 23 }, feature: { flexDirection: 'row', backgroundColor: '#fff', borderRadius: 16, borderWidth: 1, borderColor: '#e8eee9', padding: 16, marginTop: 14 }, icon: { width: 40, height: 40, borderRadius: 13, backgroundColor: '#eaf3ed', alignItems: 'center', justifyContent: 'center', marginRight: 12 }, copy: { flex: 1 }, heading: { color: '#234633', fontSize: 15, fontWeight: '800', marginBottom: 5 }, bodySmall: { color: '#68776d', fontSize: 13, lineHeight: 20 } });
export default AboutUs;
