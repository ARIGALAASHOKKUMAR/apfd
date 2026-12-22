import React, { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Linking,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useDispatch } from 'react-redux';
import { Feather } from '@expo/vector-icons';
import { BASE_SERVER_URL, commonAPICall, GETTENDERS } from '../utils/utils';

const Tenders = () => {
  const dispatch = useDispatch();
  const [tenders, setTenders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const loadTenders = useCallback(async () => {
    setLoading(true);
    setError(false);
    try {
      const res = await commonAPICall(GETTENDERS, {}, 'GET', dispatch);
      if (res?.status === 200) setTenders(res?.data?.tenderDetails || []);
      else setError(true);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, [dispatch]);

  useEffect(() => { loadTenders(); }, [loadTenders]);

  const openPdf = async (path) => {
    if (!path) return;
    const url = path.startsWith('http') ? path : `${BASE_SERVER_URL}${path}`;
    try {
      await Linking.openURL(url);
    } catch {
      setError(true);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.sectionTop}>
        <View style={styles.countPill}><View style={styles.liveDot} /><Text style={styles.countText}>{loading ? 'UPDATING' : `${tenders.length} NOTICES`}</Text></View>
        <TouchableOpacity onPress={loadTenders} style={styles.refresh} accessibilityLabel="Refresh tenders">
          <Feather name="rotate-cw" size={16} color="#315843" />
        </TouchableOpacity>
      </View>

      {loading ? (
        <View style={styles.stateCard}><ActivityIndicator color="#286044" /><Text style={styles.stateText}>Loading current notices…</Text></View>
      ) : error ? (
        <View style={styles.stateCard}>
          <View style={styles.stateIcon}><Feather name="wifi-off" size={19} color="#926842" /></View>
          <Text style={styles.stateTitle}>Notices couldn’t load</Text>
          <Text style={styles.stateText}>Check your connection and try again.</Text>
          <TouchableOpacity onPress={loadTenders} style={styles.tryButton}><Text style={styles.tryText}>Try again</Text><Feather name="arrow-right" size={14} color="#fff" /></TouchableOpacity>
        </View>
      ) : tenders.length === 0 ? (
        <View style={styles.stateCard}>
          <View style={styles.stateIcon}><Feather name="inbox" size={19} color="#567460" /></View>
          <Text style={styles.stateTitle}>No notices right now</Text>
          <Text style={styles.stateText}>New tender announcements will appear here.</Text>
        </View>
      ) : tenders.map((item, index) => (
        <View style={styles.noticeCard} key={item.id || `${item.title}-${index}`}>
          <View style={styles.noticeAccent} />
          <View style={styles.noticeBody}>
            <View style={styles.noticeMetaRow}>
              <Text style={styles.noticeNumber}>NOTICE {String(index + 1).padStart(2, '0')}</Text>
              {item.is_new ? <View style={styles.newBadge}><View style={styles.badgeDot} /><Text style={styles.newText}>NEW</Text></View> : null}
            </View>
            <Text style={styles.noticeTitle}>{item.title || 'Tender notice'}</Text>
            <View style={styles.noticeFooter}>
              <View style={styles.department}><Feather name="shield" size={12} color="#708477" /><Text style={styles.departmentText}>AP Forest Department</Text></View>
              <TouchableOpacity
                style={[styles.pdfButton, !item.pdf && styles.pdfButtonDisabled]}
                onPress={() => openPdf(item.pdf)}
                disabled={!item.pdf}
                accessibilityLabel={`Open PDF for ${item.title || 'tender notice'}`}
              >
                <Feather name="download" size={13} color={item.pdf ? '#fff' : '#a8b0a9'} />
                <Text style={[styles.pdfText, !item.pdf && styles.pdfTextDisabled]}>PDF</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      ))}
      <View style={styles.note}><Feather name="info" size={13} color="#92998e" /><Text style={styles.noteText}>Open a notice PDF for full details and conditions.</Text></View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { paddingHorizontal: 18, paddingTop: 12, paddingBottom: 24 },
  sectionTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  countPill: { flexDirection: 'row', alignItems: 'center', gap: 7, backgroundColor: '#e8eee5', paddingHorizontal: 11, paddingVertical: 7, borderRadius: 20 },
  liveDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: '#4e805a' },
  countText: { color: '#476550', fontSize: 9, fontWeight: '900', letterSpacing: 1 },
  refresh: { width: 35, height: 35, borderRadius: 12, backgroundColor: '#fff', borderWidth: 1, borderColor: '#e9e9df', alignItems: 'center', justifyContent: 'center' },
  noticeCard: { flexDirection: 'row', backgroundColor: '#fff', borderRadius: 17, borderWidth: 1, borderColor: '#e9e9e1', overflow: 'hidden', marginBottom: 10, shadowColor: '#284a35', shadowOpacity: 0.045, shadowRadius: 10, shadowOffset: { width: 0, height: 4 }, elevation: 1 },
  noticeAccent: { width: 4, backgroundColor: '#b69155' },
  noticeBody: { flex: 1, paddingHorizontal: 14, paddingTop: 13, paddingBottom: 12 },
  noticeMetaRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  noticeNumber: { color: '#879287', fontSize: 9, fontWeight: '800', letterSpacing: 1.15 },
  newBadge: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: '#f8eee5', paddingHorizontal: 7, paddingVertical: 4, borderRadius: 8 },
  badgeDot: { width: 5, height: 5, backgroundColor: '#c17748', borderRadius: 3 },
  newText: { color: '#a96035', fontSize: 8, fontWeight: '900', letterSpacing: 0.6 },
  noticeTitle: { color: '#223b2d', fontSize: 14, lineHeight: 21, fontWeight: '700', marginTop: 8 },
  noticeFooter: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 12, paddingTop: 10, borderTopWidth: 1, borderTopColor: '#f0f1eb' },
  department: { flexDirection: 'row', alignItems: 'center', gap: 5, flex: 1 },
  departmentText: { color: '#78857a', fontSize: 10, fontWeight: '600' },
  pdfButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 5, backgroundColor: '#215b3e', paddingHorizontal: 11, paddingVertical: 8, borderRadius: 10 },
  pdfButtonDisabled: { backgroundColor: '#f0f1ed' },
  pdfText: { color: '#fff', fontSize: 10, fontWeight: '800', letterSpacing: 0.4 },
  pdfTextDisabled: { color: '#a8b0a9' },
  stateCard: { minHeight: 145, alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff', borderRadius: 18, borderWidth: 1, borderColor: '#e9e9e1', padding: 20 },
  stateIcon: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center', backgroundColor: '#f1f3eb', borderRadius: 14, marginBottom: 9 },
  stateTitle: { color: '#294634', fontSize: 14, fontWeight: '800' },
  stateText: { color: '#7b877d', fontSize: 12, marginTop: 7, textAlign: 'center' },
  tryButton: { flexDirection: 'row', alignItems: 'center', gap: 7, backgroundColor: '#225b3f', paddingHorizontal: 13, paddingVertical: 9, borderRadius: 10, marginTop: 14 },
  tryText: { color: '#fff', fontSize: 11, fontWeight: '800' },
  note: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, paddingVertical: 11 },
  noteText: { color: '#91988d', fontSize: 10 },
});

export default Tenders;
