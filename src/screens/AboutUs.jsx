import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';

const stats = [
  { icon: 'globe', color: '#FF6F61', number: '37,421', label: 'Recorded forest area', unit: 'sq km' },
  { icon: 'git-branch', color: '#FFA726', number: '1,995.71', label: 'Very Dense Forest', unit: 'sq km' },
  { icon: 'align-left', color: '#29B6F6', number: '13,725.75', label: 'Medium Dense Forest', unit: 'sq km' },
  { icon: 'triangle', color: '#AB47BC', number: '14,363.50', label: 'Open Forest', unit: 'sq km' },
  { icon: 'feather', color: '#EC407A', number: '8,351.62', label: 'Scrub', unit: 'sq km' },
  { icon: 'leaf', color: '#8D6E63', number: '6,104', label: 'Bamboo area', unit: 'sq km' },
  { icon: 'box', color: '#42A5F5', number: '115.71', label: 'Growing stock in forests', unit: 'm cum' },
];

const AboutUs = () => (
  <View>
    <Text style={styles.body}>
      The State is ranked 8th in terms of the Recorded Forest Area (RFA)
      which is 37,258 sq km. Reserved Forest, Protected Forest and
      Unclassed Forest constitute 31,959 sq km, 5,069 sq km and
      230 sq km of the RFA respectively.
    </Text>

    <View style={styles.statsWrap}>
      {stats.map((stat, index) => (
        <View style={styles.statCard} key={index}>
          <View style={[styles.iconWrap, { backgroundColor: stat.color }]}>
            <Feather name={stat.icon} size={18} color="#fff" />
          </View>
          <Text style={styles.statNumber}>{stat.number}</Text>
          <Text style={styles.statLabel}>{stat.label}</Text>
          <Text style={styles.statUnit}>{stat.unit}</Text>
        </View>
      ))}
    </View>
  </View>
);

export default AboutUs;

const styles = StyleSheet.create({
  body: {
    color: '#637268',
    fontSize: 14,
    lineHeight: 23,
    padding: 15,
  },

  statsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    paddingBottom: 10,
  },

  statCard: {
    width: '48%',
    backgroundColor: '#fff',
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 12,
    marginBottom: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e9eae3',
    shadowColor: '#193c2d',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },

  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },

  statNumber: {
    color: '#183c2d',
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: -0.3,
  },

  statLabel: {
    color: '#637268',
    fontSize: 11,
    fontWeight: '600',
    textAlign: 'center',
    marginTop: 4,
    lineHeight: 15,
  },

  statUnit: {
    color: '#9aa79c',
    fontSize: 10,
    fontWeight: '700',
    marginTop: 4,
  },
});