import React from 'react';
import { Linking, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Feather } from '@expo/vector-icons';

const RTI_ACT_URL = 'https://forests.ap.gov.in/uploads/RTI/RTI-Act.pdf';
const RTI = () => (
  <ScrollView contentContainerStyle={styles.wrap}>
    <Text style={styles.eyebrow}>TRANSPARENCY</Text><Text style={styles.title}>Right to Information</Text>
    <Text style={styles.body}>The Right to Information Act, 2005 helps citizens access information held by public authorities. The Forest Department is committed to transparent, accountable public service.</Text>
    <View style={styles.card}><View style={styles.icon}><Feather name="info" size={21} color="#1d6b4d" /></View><Text style={styles.cardTitle}>How to request information</Text><Text style={styles.bodySmall}>Submit a written application to the designated Public Information Officer. Include the information you are seeking and the prescribed application fee, where applicable.</Text></View>
    <TouchableOpacity style={styles.button} onPress={() => Linking.openURL(RTI_ACT_URL)}><Feather name="file-text" size={17} color="#fff" /><Text style={styles.buttonText}>View RTI Act (PDF)</Text><Feather name="arrow-up-right" size={17} color="#fff" /></TouchableOpacity>
  </ScrollView>
);
const styles = StyleSheet.create({ wrap: { padding: 20, paddingBottom: 32 }, eyebrow: { color: '#b27a3e', fontSize: 11, fontWeight: '800', letterSpacing: 1.5 }, title: { color: '#153b2e', fontSize: 25, fontWeight: '800', marginTop: 6, marginBottom: 12 }, body: { color: '#637268', fontSize: 14, lineHeight: 23 }, card: { backgroundColor: '#fff', borderRadius: 16, borderWidth: 1, borderColor: '#e8eee9', padding: 18, marginTop: 18 }, icon: { width: 42, height: 42, borderRadius: 14, backgroundColor: '#eaf3ed', alignItems: 'center', justifyContent: 'center', marginBottom: 13 }, cardTitle: { color: '#234633', fontSize: 16, fontWeight: '800', marginBottom: 7 }, bodySmall: { color: '#68776d', fontSize: 13, lineHeight: 21 }, button: { marginTop: 16, backgroundColor: '#1d6b4d', borderRadius: 14, padding: 15, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 8 }, buttonText: { color: '#fff', fontWeight: '700', fontSize: 14 } });
export default RTI;
