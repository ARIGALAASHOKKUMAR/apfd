import React, { useState } from 'react';
import { Image, ImageBackground, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import Tenders from './Tenders';
import AboutUs from './AboutUs';
import RTI from './RTI';
import ContactDetails from './ContactDetails';
import { myAxios, myAxiosLogin, PROD_BASE_URL } from '../utils/utils';

// Public pages can be opened before the login screen configures the shared clients.
if (!myAxios.defaults.baseURL) myAxios.defaults.baseURL = PROD_BASE_URL;
if (!myAxiosLogin.defaults.baseURL) myAxiosLogin.defaults.baseURL = PROD_BASE_URL;

const sections = [
  { key: 'about', label: 'About us', icon: 'compass' },
  { key: 'tenders', label: 'Tenders', icon: 'file-text' },
  { key: 'rti', label: 'RTI', icon: 'eye' },
  { key: 'contact', label: 'Contact', icon: 'phone' },
];
const sectionTitles = { tenders: 'Current tenders', about: 'About the department', rti: 'Right to Information', contact: 'Contact details' };

export default function PublicHome({ navigation }) {
  const [active, setActive] = useState('about');
  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <StatusBar barStyle="dark-content" backgroundColor="#f5f7f2" />
      <ScrollView contentContainerStyle={styles.page}>
        <View style={styles.topbar}>
          <View style={styles.brandSeal}><Image source={{ uri: 'https://forests.ap.gov.in/uploads/images/aplogo.png' }} style={styles.stateLogo} resizeMode="contain" /></View>
          <View style={styles.brand}><Text style={styles.brandName}>ANDHRA PRADESH</Text><Text style={styles.brandSub}>FOREST DEPARTMENT</Text></View>
          {/* <TouchableOpacity onPress={() => navigation.navigate('Login')} style={styles.login}><Feather name="lock" size={13} color="#1b543a" /><Text style={styles.loginText}>Staff login</Text></TouchableOpacity> */}
          <View style={[styles.brandSeal, styles.departmentSeal]}><Image source={{ uri: 'https://forests.ap.gov.in/uploads/images/apfd-logo-2.png' }} style={styles.deptLogo} resizeMode="contain" /></View>
        </View>
        <ImageBackground source={{ uri: 'https://forests.ap.gov.in/uploads/images/AranyaRamam.png' }} resizeMode="cover" imageStyle={styles.heroImage} style={styles.hero}>
          <View style={styles.heroShade} /><View style={styles.heroCaption}><View style={styles.captionIcon}><Feather name="home" size={16} color="#e4cc8e" /></View><View><Text style={styles.captionTitle}>Aranya Ramam</Text><Text style={styles.captionSub}>Andhra Pradesh Forest Department</Text></View></View>
        </ImageBackground>
        <View style={styles.intro}><Text style={styles.introOverline}>OFFICIAL PUBLIC PORTAL</Text><Text style={styles.introTitle}>Nature thrives{ '\n' }when we protect it.</Text><Text style={styles.introCopy}>Conserving forests and wildlife across Andhra Pradesh.</Text></View>
        <View style={styles.sectionHeading}><View><Text style={styles.sectionEyebrow}>PUBLIC SERVICES</Text><Text style={styles.sectionTitle}>{sectionTitles[active]}</Text></View><View style={styles.sectionMark}><Feather name="arrow-down" size={15} color="#41654b" /></View></View>
        <View style={styles.content}>{active === 'tenders' ? <Tenders /> : active === 'about' ? <AboutUs /> : active === 'rti' ? <RTI /> : <ContactDetails />}</View>
        <View style={styles.footer}><Feather name="shield" size={15} color="#88958b" /><Text style={styles.footerText}>Andhra Pradesh Forest Department</Text></View>
      </ScrollView>
      <View style={styles.bottomNav}>
        {sections.map((item) => {
          const selected = active === item.key;
          return <TouchableOpacity key={item.key} onPress={() => setActive(item.key)} style={styles.bottomTab} accessibilityRole="button" accessibilityState={{ selected }}>
            <View style={[styles.bottomIcon, selected && styles.bottomIconActive]}><Feather name={item.icon} size={17} color={selected ? '#fff' : '#758579'} /></View>
            <Text style={[styles.bottomLabel, selected && styles.bottomLabelActive]}>{item.label}</Text>
          </TouchableOpacity>;
        })}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f6f5ef' },
  page: { paddingBottom: 16 },
  topbar: { minHeight: 76, paddingHorizontal: 14, flexDirection: 'row', alignItems: 'center', backgroundColor: '#f6f5ef' },
  brandSeal: { width: 42, height: 46, borderRadius: 13, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center', marginRight: 9, borderWidth: 1, borderColor: '#e7e8de' },
  stateLogo: { width: 35, height: 37 },
  deptLogo: { width: 36, height: 38 },
  departmentSeal: { marginRight: 0, marginLeft: 9 },
  brand: { flex: 1 },
  brandName: { color: '#173c2e', fontSize: 11, letterSpacing: 0.8, fontWeight: '900' },
  brandSub: { color: '#6c7c6e', fontSize: 8, letterSpacing: 0.8, fontWeight: '700', marginTop: 4 },
  login: { flexDirection: 'row', alignItems: 'center', gap: 5, backgroundColor: '#e6eee5', paddingHorizontal: 10, paddingVertical: 10, borderRadius: 18 },
  loginText: { color: '#1b543a', fontWeight: '800', fontSize: 10 },
  hero: { marginHorizontal: 14, marginTop: 2, borderRadius: 22, height: 190, backgroundColor: '#174b35', overflow: 'hidden', justifyContent: 'flex-end', shadowColor: '#193c2d', shadowOpacity: 0.14, shadowRadius: 12, shadowOffset: { width: 0, height: 6 }, elevation: 3 },
  heroImage: { borderRadius: 22 },
  heroShade: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(7,35,21,0.1)' },
  heroCaption: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 15, paddingVertical: 12, backgroundColor: 'rgba(14,46,30,0.88)' },
  captionIcon: { width: 35, height: 35, borderRadius: 12, backgroundColor: 'rgba(255,255,255,0.13)', alignItems: 'center', justifyContent: 'center' },
  captionTitle: { color: '#fff', fontSize: 13, fontWeight: '800' },
  captionSub: { color: '#d3ddcd', fontSize: 10, marginTop: 3 },
  intro: { paddingHorizontal: 21, paddingTop: 20, paddingBottom: 16 },
  introOverline: { color: '#a77c43', fontSize: 9, fontWeight: '900', letterSpacing: 1.8 },
  introTitle: { color: '#183c2d', fontSize: 30, lineHeight: 34, fontWeight: '800', letterSpacing: -0.7, marginTop: 8 },
  introCopy: { color: '#728074', fontSize: 12, marginTop: 8 },
  bottomNav: { minHeight: 70, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around', paddingHorizontal: 8, paddingTop: 7, paddingBottom: 5, backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: '#e9eae3' },
  bottomTab: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 3 },
  bottomIcon: { width: 34, height: 30, alignItems: 'center', justifyContent: 'center', borderRadius: 11 },
  bottomIconActive: { backgroundColor: '#20583e' },
  bottomLabel: { color: '#7c897e', fontSize: 9, fontWeight: '700' },
  bottomLabelActive: { color: '#20583e', fontWeight: '900' },
  sectionHeading: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, marginTop: 17 },
  sectionEyebrow: { color: '#aa7d43', fontSize: 9, fontWeight: '900', letterSpacing: 1.5 },
  sectionTitle: { color: '#1a3d2d', fontSize: 20, fontWeight: '800', marginTop: 4 },
  sectionMark: { width: 34, height: 34, borderRadius: 12, backgroundColor: '#e8eee5', alignItems: 'center', justifyContent: 'center' },
  content: { marginTop: 0 },
  footer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 7, paddingVertical: 15 },
  footerText: { color: '#87938a', fontSize: 11 },
});
