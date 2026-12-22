import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, Linking, Modal, Pressable, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useDispatch } from 'react-redux';
import { Feather } from '@expo/vector-icons';
import { commonAPICall, GETCONTACTDETAILSAPI } from '../utils/utils';

const CIRCLE_ORDER = ['O/o PCCF', 'Anantapuram', 'Guntur', 'Kurnool', 'Project Tiger', 'Tirupathi', 'Rajahmundry', 'Vishakapatnam', 'APSF Academy'];
const HELPLINES = [
  { label: 'Wildlife complaints', phone: '18004255909', display: '1800-425-5909' },
  { label: 'Wildlife protection', phone: '9491454031', display: '9491454031' },
];

export default function ContactDetails() {
  const dispatch = useDispatch();
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [activeCircle, setActiveCircle] = useState('');
  const [circleMenuOpen, setCircleMenuOpen] = useState(false);

  const loadContacts = useCallback(async () => {
    setLoading(true);
    setError(false);
    try {
      const res = await commonAPICall(GETCONTACTDETAILSAPI, {}, 'GET', dispatch);
      if (res?.status === 200) setContacts(res?.data?.contactDetails || []);
      else setError(true);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, [dispatch]);

  useEffect(() => { loadContacts(); }, [loadContacts]);

  const grouped = useMemo(() => {
    const groups = {};
    contacts.forEach((contact) => {
      const circle = contact.circle || 'Other';
      if (!groups[circle]) groups[circle] = [];
      groups[circle].push(contact);
    });
    return Object.keys(groups).sort((a, b) => {
      const aIndex = CIRCLE_ORDER.indexOf(a);
      const bIndex = CIRCLE_ORDER.indexOf(b);
      return (aIndex < 0 ? CIRCLE_ORDER.length : aIndex) - (bIndex < 0 ? CIRCLE_ORDER.length : bIndex);
    }).map((circle) => ({ circle, people: groups[circle] }));
  }, [contacts]);

  useEffect(() => {
    if (grouped.length && !grouped.some((group) => group.circle === activeCircle)) setActiveCircle(grouped[0].circle);
  }, [grouped, activeCircle]);

  const selectedGroup = grouped.find((group) => group.circle === activeCircle);
  const openUrl = (url) => Linking.openURL(url).catch(() => {});

  return (
    <View style={styles.container}>
      <Text style={styles.intro}>Reach the Forest Department or contact an officer in your circle.</Text>

      <View style={styles.helplineCard}>
        <View style={styles.helplineTop}><View style={styles.helplineIcon}><Feather name="phone-call" size={17} color="#f0d99b" /></View><View style={styles.helplineCopy}><Text style={styles.helplineEyebrow}>24 × 7 FOREST HELPLINE</Text><Text style={styles.helplineTitle}>Report wildlife concerns</Text></View></View>
        {HELPLINES.map((line) => (
          <TouchableOpacity key={line.phone} style={styles.helplineRow} onPress={() => openUrl(`tel:${line.phone}`)}>
            <View><Text style={styles.helplineLabel}>{line.label}</Text><Text style={styles.helplineNumber}>{line.display}</Text></View>
            <View style={styles.callButton}><Feather name="phone" size={15} color="#24563a" /></View>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.officeCard}>
        <View style={styles.officeHeading}><View style={styles.officeIcon}><Feather name="map-pin" size={17} color="#285d40" /></View><View style={{ flex: 1 }}><Text style={styles.officeEyebrow}>HEAD OFFICE</Text><Text style={styles.officeTitle}>Aranya Bhavan</Text></View></View>
        <Text style={styles.address}>Prl. Chief Conservator of Forests & Head of Forest Force</Text>
        <Text style={styles.address}>P.V.S. Landmark, near APIIC Towers, Mangalagiri, Guntur District – 522503, Andhra Pradesh</Text>
        <View style={styles.officeActions}>
          <TouchableOpacity style={styles.contactAction} onPress={() => openUrl('tel:08632377500')}><Feather name="phone" size={14} color="#276044" /><Text style={styles.actionText}>(0863) 2377500, 599</Text></TouchableOpacity>
          <TouchableOpacity style={styles.contactAction} onPress={() => openUrl('mailto:prlccf_hf_apfd@ap.gov.in')}><Feather name="mail" size={14} color="#276044" /><Text style={styles.actionText}>Email office</Text></TouchableOpacity>
        </View>
        <TouchableOpacity style={styles.mapButton} onPress={() => openUrl('https://maps.google.com/?q=Aranya+Bhavan+Mangalagiri')}><Feather name="navigation" size={14} color="#fff" /><Text style={styles.mapButtonText}>Open location</Text><Feather name="arrow-up-right" size={14} color="#fff" /></TouchableOpacity>
      </View>

      <View style={styles.officerHeader}><View><Text style={styles.officerEyebrow}>CIRCLE DIRECTORY</Text><Text style={styles.officerTitle}>Contact an officer</Text></View><TouchableOpacity style={styles.refresh} onPress={loadContacts} accessibilityLabel="Refresh contacts"><Feather name="rotate-cw" size={15} color="#315843" /></TouchableOpacity></View>

      {loading ? <View style={styles.stateCard}><ActivityIndicator color="#286044" /><Text style={styles.stateText}>Loading circle contacts…</Text></View> : error ? <View style={styles.stateCard}><Feather name="wifi-off" size={20} color="#8d704c" /><Text style={styles.stateTitle}>Contacts couldn’t load</Text><TouchableOpacity onPress={loadContacts}><Text style={styles.retry}>Try again</Text></TouchableOpacity></View> : grouped.length === 0 ? <View style={styles.stateCard}><Text style={styles.stateTitle}>No officer contacts available</Text></View> : (
        <>
          <TouchableOpacity style={styles.circleSelector} onPress={() => setCircleMenuOpen(true)} activeOpacity={0.8} accessibilityRole="button" accessibilityLabel={`Selected circle: ${activeCircle}. Choose another circle.`}>
            <View style={styles.selectorPin}><Feather name="map-pin" size={17} color="#fff" /></View>
            <View style={styles.selectorCopy}><Text style={styles.selectorLabel}>SELECT FOREST CIRCLE</Text><Text style={styles.selectorValue}>{activeCircle || 'Choose a circle'}</Text><Text style={styles.selectorHint}>{grouped.length} circles in the directory</Text></View>
            <View style={styles.selectorChevron}><Feather name="chevron-down" size={17} color="#315b40" /></View>
          </TouchableOpacity>
          {selectedGroup?.people.map((person, index) => (
            <View style={styles.personCard} key={`${person.officer_name}-${index}`}>
              <View style={styles.personAvatar}><Feather name="user" size={18} color="#2b6648" /></View>
              <View style={styles.personInfo}><Text style={styles.personName}>{person.officer_name || 'Forest Department Officer'}</Text>{person.designation ? <Text style={styles.designation}>{person.designation}</Text> : null}
                <View style={styles.personActions}>{person.phone ? <TouchableOpacity style={styles.personAction} onPress={() => openUrl(`tel:${person.phone}`)}><Feather name="phone" size={12} color="#356b4d" /><Text style={styles.personActionText}>{person.phone}</Text></TouchableOpacity> : null}{person.email ? <TouchableOpacity style={styles.personAction} onPress={() => openUrl(`mailto:${person.email}`)}><Feather name="mail" size={12} color="#356b4d" /><Text style={styles.personActionText} numberOfLines={1}>{person.email}</Text></TouchableOpacity> : null}</View>
              </View>
            </View>
          ))}
        </>
      )}

      <Modal visible={circleMenuOpen} transparent animationType="slide" onRequestClose={() => setCircleMenuOpen(false)}>
        <View style={styles.modalRoot}>
          <Pressable style={styles.modalBackdrop} onPress={() => setCircleMenuOpen(false)} />
          <View style={styles.modalSheet}>
            <View style={styles.sheetHandle} />
            <View style={styles.sheetHeading}><View><Text style={styles.sheetEyebrow}>DIRECTORY FILTER</Text><Text style={styles.sheetTitle}>Choose a circle</Text></View><TouchableOpacity style={styles.closeButton} onPress={() => setCircleMenuOpen(false)} accessibilityLabel="Close circle selector"><Feather name="x" size={18} color="#365642" /></TouchableOpacity></View>
            <Text style={styles.sheetDescription}>Select a forest circle to view its officers and contact details.</Text>
            <ScrollView style={styles.circleOptions} showsVerticalScrollIndicator={false}>
              {grouped.map(({ circle, people }) => {
                const selected = activeCircle === circle;
                return <TouchableOpacity key={circle} onPress={() => { setActiveCircle(circle); setCircleMenuOpen(false); }} style={[styles.circleOption, selected && styles.circleOptionSelected]}>
                  <View style={[styles.optionIcon, selected && styles.optionIconSelected]}><Feather name="map-pin" size={15} color={selected ? '#fff' : '#64806b'} /></View>
                  <View style={styles.optionCopy}><Text style={[styles.optionName, selected && styles.optionNameSelected]}>{circle}</Text><Text style={styles.optionCount}>{people.length} {people.length === 1 ? 'officer' : 'officers'}</Text></View>
                  {selected ? <View style={styles.selectedMark}><Feather name="check" size={13} color="#fff" /></View> : <Feather name="chevron-right" size={17} color="#a0aaa0" />}
                </TouchableOpacity>;
              })}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: 18, paddingTop: 12, paddingBottom: 24 },
  intro: { color: '#6f7c70', fontSize: 13, lineHeight: 20, marginBottom: 14 },
  helplineCard: { backgroundColor: '#1e5038', borderRadius: 18, padding: 15, marginBottom: 12 },
  helplineTop: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 7 },
  helplineIcon: { width: 36, height: 36, borderRadius: 12, backgroundColor: 'rgba(255,255,255,0.13)', alignItems: 'center', justifyContent: 'center' },
  helplineCopy: { flex: 1 },
  helplineEyebrow: { color: '#d9c98e', fontSize: 8, fontWeight: '900', letterSpacing: 1.25 },
  helplineTitle: { color: '#fff', fontSize: 14, fontWeight: '800', marginTop: 3 },
  helplineRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.15)', paddingTop: 10, marginTop: 8 },
  helplineLabel: { color: '#d1ddcf', fontSize: 10 },
  helplineNumber: { color: '#fff', fontSize: 17, fontWeight: '800', letterSpacing: 0.3, marginTop: 2 },
  callButton: { width: 33, height: 33, borderRadius: 12, backgroundColor: '#e8edda', alignItems: 'center', justifyContent: 'center' },
  officeCard: { backgroundColor: '#fff', borderRadius: 17, borderWidth: 1, borderColor: '#e9e9e1', padding: 15, marginBottom: 21 },
  officeHeading: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 11 },
  officeIcon: { width: 36, height: 36, borderRadius: 12, backgroundColor: '#eaf1e8', alignItems: 'center', justifyContent: 'center' },
  officeEyebrow: { color: '#9b7847', fontSize: 8, fontWeight: '900', letterSpacing: 1.3 },
  officeTitle: { color: '#244631', fontSize: 16, fontWeight: '800', marginTop: 2 },
  address: { color: '#67766a', fontSize: 12, lineHeight: 18, marginBottom: 5 },
  officeActions: { borderTopWidth: 1, borderTopColor: '#eef0e9', marginTop: 9, paddingTop: 11, gap: 10 },
  contactAction: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  actionText: { color: '#315943', fontSize: 12, fontWeight: '700' },
  mapButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 7, backgroundColor: '#23593e', borderRadius: 11, paddingVertical: 10, marginTop: 13 },
  mapButtonText: { color: '#fff', fontSize: 11, fontWeight: '800' },
  officerHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 11 },
  officerEyebrow: { color: '#a77c43', fontSize: 8, fontWeight: '900', letterSpacing: 1.4 },
  officerTitle: { color: '#244631', fontSize: 17, fontWeight: '800', marginTop: 3 },
  refresh: { width: 34, height: 34, borderRadius: 12, backgroundColor: '#fff', borderWidth: 1, borderColor: '#e9e9e1', alignItems: 'center', justifyContent: 'center' },
  circleSelector: { minHeight: 76, flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 17, borderWidth: 1, borderColor: '#e5e9df', padding: 11, marginBottom: 13, shadowColor: '#284a35', shadowOpacity: 0.04, shadowRadius: 8, shadowOffset: { width: 0, height: 3 }, elevation: 1 },
  selectorPin: { width: 42, height: 42, borderRadius: 14, backgroundColor: '#245b3f', alignItems: 'center', justifyContent: 'center', marginRight: 11 },
  selectorCopy: { flex: 1 },
  selectorLabel: { color: '#9a794c', fontSize: 8, letterSpacing: 1.2, fontWeight: '900' },
  selectorValue: { color: '#254733', fontSize: 15, fontWeight: '800', marginTop: 3 },
  selectorHint: { color: '#8a948a', fontSize: 10, marginTop: 2 },
  selectorChevron: { width: 31, height: 31, borderRadius: 11, backgroundColor: '#eef2eb', alignItems: 'center', justifyContent: 'center', marginLeft: 8 },
  modalRoot: { flex: 1, justifyContent: 'flex-end' },
  modalBackdrop: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(16, 32, 22, 0.48)' },
  modalSheet: { maxHeight: '82%', backgroundColor: '#f8f8f3', borderTopLeftRadius: 25, borderTopRightRadius: 25, paddingTop: 10, paddingHorizontal: 19, paddingBottom: 25 },
  sheetHandle: { width: 38, height: 4, borderRadius: 3, backgroundColor: '#cbd3c7', alignSelf: 'center', marginBottom: 17 },
  sheetHeading: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  sheetEyebrow: { color: '#a27d49', fontSize: 8, fontWeight: '900', letterSpacing: 1.5 },
  sheetTitle: { color: '#1f422e', fontSize: 22, fontWeight: '800', marginTop: 4 },
  closeButton: { width: 36, height: 36, borderRadius: 13, backgroundColor: '#e9eee6', alignItems: 'center', justifyContent: 'center' },
  sheetDescription: { color: '#788579', fontSize: 12, lineHeight: 18, marginTop: 7, marginBottom: 13 },
  circleOptions: { flexGrow: 0 },
  circleOption: { minHeight: 59, flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderWidth: 1, borderColor: '#e9ebe4', borderRadius: 14, paddingHorizontal: 11, paddingVertical: 8, marginBottom: 8 },
  circleOptionSelected: { backgroundColor: '#edf3eb', borderColor: '#a6bba3' },
  optionIcon: { width: 35, height: 35, borderRadius: 12, backgroundColor: '#f0f2ec', alignItems: 'center', justifyContent: 'center', marginRight: 10 },
  optionIconSelected: { backgroundColor: '#245b3f' },
  optionCopy: { flex: 1 },
  optionName: { color: '#34513d', fontSize: 13, fontWeight: '800' },
  optionNameSelected: { color: '#20563b' },
  optionCount: { color: '#89948a', fontSize: 10, marginTop: 2 },
  selectedMark: { width: 24, height: 24, borderRadius: 9, backgroundColor: '#2a6848', alignItems: 'center', justifyContent: 'center' },
  personCard: { flexDirection: 'row', alignItems: 'flex-start', backgroundColor: '#fff', borderRadius: 15, borderWidth: 1, borderColor: '#e9e9e1', padding: 13, marginBottom: 8 },
  personAvatar: { width: 36, height: 36, borderRadius: 12, backgroundColor: '#eaf1e8', alignItems: 'center', justifyContent: 'center', marginRight: 10 },
  personInfo: { flex: 1 },
  personName: { color: '#294835', fontSize: 13, fontWeight: '800' },
  designation: { color: '#7c887d', fontSize: 11, marginTop: 3 },
  personActions: { marginTop: 9, gap: 6 },
  personAction: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  personActionText: { color: '#446b51', fontSize: 11, flexShrink: 1 },
  stateCard: { alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff', borderRadius: 15, borderWidth: 1, borderColor: '#e9e9e1', padding: 20 },
  stateTitle: { color: '#294634', fontSize: 13, fontWeight: '800', marginTop: 8 },
  stateText: { color: '#7b877d', fontSize: 11, marginTop: 7 },
  retry: { color: '#286044', fontSize: 12, fontWeight: '800', marginTop: 10 },
});
