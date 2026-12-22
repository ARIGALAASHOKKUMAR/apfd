import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
} from 'react-native';
import { BASE_SERVER_URL_UPLOADS } from '../utils/utils';

const leaders = [
  {
    name: 'Sri Nara Chandrababu Naidu',
    image: BASE_SERVER_URL_UPLOADS + 'images/cbn_img.png',
    position: "Hon'ble Chief Minister, Government Of Andhra Pradesh",
  },
  {
    name: 'Sri Konidala Pawan Kalyan',
    image: BASE_SERVER_URL_UPLOADS + 'images/fileimages/DY_CM.png',
    position:
      "Hon'ble Deputy CM, Govt. Of AP. Minister for Environment, Forests, Science & Technology, Panchayati Raj, Rural Development & Rural Water Supply",
  },
  {
    name: 'Sri Kantilal Dande, IAS',
    image: BASE_SERVER_URL_UPLOADS + 'images/kanthibgree.png',
    position:
      'Principal Secretary to Govt, Environment, Forest, Science and Technology',
  },
  {
    name: 'Dr. P.V. Chalapathi Rao, IFS',
    image: BASE_SERVER_URL_UPLOADS + 'images/chalapathibgree.png',
    position:
      'Prl. Chief Conservator of Forests & Head of Forest Force / VC & MD (FAC), APFDCL',
  },
];

const Home = ({ onOpenTeaching }) => {
  return (
    <ScrollView contentContainerStyle={styles.wrap}>

      <TouchableOpacity
        onPress={onOpenTeaching}
        activeOpacity={0.7}
      >
        <Text style={styles.demoTitle}>
         Teaching and Live Code Demo by Sri B. Sundar, IFS APCCF (Admin & IT)

        </Text>
      </TouchableOpacity>

      {leaders.map((each, index) => (
        <View style={styles.feature} key={index}>
          <Image
            source={{ uri: each.image }}
            style={styles.image}
            resizeMode="contain"
          />

          <View style={styles.copy}>
            <Text style={styles.heading}>
              {each.name}
            </Text>

            <Text style={styles.bodySmall}>
              {each.position}
            </Text>
          </View>
        </View>
      ))}

    </ScrollView>
  );
};

const styles = StyleSheet.create({
  wrap: {
    padding: 20,
    paddingBottom: 32,
  },
  demoTitle: {
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 11,
    color: 'blue',
    textDecorationLine: 'underline',
    marginBottom: 5,
    marginTop:-15
  },
  feature: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#e8eee9',
    padding: 16,
    marginTop: 8,
  },
  image: {
    width: 80,
    height: 80,
    marginRight: 12,
  },
  copy: {
    flex: 1,
  },
  heading: {
    color: '#234633',
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 5,
  },
  bodySmall: {
    color: '#68776d',
    fontSize: 12,
    lineHeight: 19,
  },
});

export default Home;
