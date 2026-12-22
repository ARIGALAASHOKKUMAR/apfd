import React, { useState, useRef, useEffect } from 'react';
import {
  Image,
  ImageBackground,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Dimensions,
  FlatList,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';

import Tenders from './Tenders';
import RTI from './RTI';
import ContactDetails from './ContactDetails';

import { BASE_SERVER_URL_UPLOADS, myAxios, myAxiosLogin, PROD_BASE_URL } from '../utils/utils';
import Home from './Home';
import AboutUs from './AboutUs';
import Teachingandlivedemo from './Teachingandlivedemo';

// Public pages can be opened before login configures shared clients.
if (!myAxios.defaults.baseURL) myAxios.defaults.baseURL = PROD_BASE_URL;
if (!myAxiosLogin.defaults.baseURL) myAxiosLogin.defaults.baseURL = PROD_BASE_URL;

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const sections = [
  { key: 'home', label: 'Home', icon: 'home' },
  { key: 'about', label: 'About us', icon: 'compass' },
  { key: 'tenders', label: 'Tenders', icon: 'file-text' },
  { key: 'rti', label: 'RTI', icon: 'eye' },
  { key: 'contact', label: 'Contact', icon: 'phone' },
];

// Carousel images — includes the realHill import placeholder; replace with your actual local require if needed
const carouselImages = [
  BASE_SERVER_URL_UPLOADS + "images/AranyaRamam.png",
  BASE_SERVER_URL_UPLOADS + "images/Deer-2.png",
  // realHill, // <-- replace with your local image require if needed, e.g. require('../assets/realHill.jpg')
  BASE_SERVER_URL_UPLOADS + "images/Deers.png",
  BASE_SERVER_URL_UPLOADS + "images/Lion-2.png",
  BASE_SERVER_URL_UPLOADS + "images/Bison.jpg",
  BASE_SERVER_URL_UPLOADS + "images/parrothd.JPG",
  BASE_SERVER_URL_UPLOADS + "images/blackbuckhd.jpg",
  BASE_SERVER_URL_UPLOADS + "images/Leopord.jpg",
  BASE_SERVER_URL_UPLOADS + "images/Deer.jpg",
  BASE_SERVER_URL_UPLOADS + "images/Lion.jpg",
  BASE_SERVER_URL_UPLOADS + "images/CarousalBird.png",
  BASE_SERVER_URL_UPLOADS + "images/NanyalaElephants.jpg",
];

export default function PublicHome({ navigation }) {
  const [active, setActive] = useState('home');
  const [showTeaching, setShowTeaching] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const flatListRef = useRef(null);

  // Auto-play carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => {
        const next = (prev + 1) % carouselImages.length;
        flatListRef.current?.scrollToIndex({
          index: next,
          animated: true,
        });
        return next;
      });
    }, 3500);

    return () => clearInterval(interval);
  }, []);

  // Handle scroll index updates
  const onViewableItemsChanged = useRef(({ viewableItems }) => {
    if (viewableItems.length > 0) {
      setCurrentSlide(viewableItems[0].index);
    }
  }).current;

  const viewabilityConfig = useRef({ viewAreaCoveragePercentThreshold: 50 }).current;

  // Navigate to a specific slide
  const goToSlide = (index) => {
    const total = carouselImages.length;
    const next = ((index % total) + total) % total;
    flatListRef.current?.scrollToIndex({ index: next, animated: true });
    setCurrentSlide(next);
  };

  const goPrev = () => goToSlide(currentSlide - 1);
  const goNext = () => goToSlide(currentSlide + 1);

  const renderCarouselItem = ({ item }) => (
    <View style={styles.carouselSlide}>
      <Image
        source={{ uri: item }}
        style={styles.carouselImage}
        resizeMode="cover"
      />
      <View style={styles.heroShade} />
    </View>
  );

  const renderContent = () => {
    if (showTeaching) return <Teachingandlivedemo />;

    switch (active) {
      case 'home':
        return <Home onOpenTeaching={() => setShowTeaching(true)} />;

      case 'about':
        return <AboutUs />;

      case 'tenders':
        return <Tenders />;

      case 'rti':
        return <RTI />;

      case 'contact':
        return <ContactDetails />;

      default:
        return <Home />;
    }
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <StatusBar barStyle="dark-content" backgroundColor="#f5f7f2" />

      <ScrollView contentContainerStyle={styles.page}>

        {/* Header */}
        <View style={styles.topbar}>
          {/* Left group: state logo + brand text */}
          <View style={styles.topbarLeft}>
            <View style={styles.brandSeal}>
              <Image
                source={{
                  uri: 'https://forests.ap.gov.in/uploads/images/aplogo.png',
                }}
                style={styles.stateLogo}
                resizeMode="contain"
              />
            </View>

            <View style={styles.brand}>
              <Text style={styles.brandName}>Government of Andhra Pradesh</Text>
              <Text style={styles.brandSub}>FOREST DEPARTMENT</Text>
            </View>
            <View style={[styles.brandSeal, styles.departmentSeal]}>
            <Image
              source={{
                uri: 'https://forests.ap.gov.in/uploads/images/apfd-logo-2.png',
              }}
              style={styles.deptLogo}
              resizeMode="contain"
            />
          </View>
          </View>

          {/* Staff Login (commented out) */}
          {/* 
          <TouchableOpacity
            onPress={() => navigation.navigate('Login')}
            style={styles.login}
          >
            <Feather name="lock" size={13} color="#1b543a" />
            <Text style={styles.loginText}>Staff login</Text>
          </TouchableOpacity>
          */}

          {/* Right: department logo pinned to the far right */}
          
        </View>

        {/* ===== CAROUSEL ===== */}
        <View style={styles.carouselContainer}>
          <FlatList
            ref={flatListRef}
            data={carouselImages}
            keyExtractor={(item, index) => index.toString()}
            renderItem={renderCarouselItem}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onViewableItemsChanged={onViewableItemsChanged}
          />

          {/* Left arrow */}
          <TouchableOpacity
            onPress={goPrev}
            style={[styles.arrowBtn, styles.arrowLeft]}
            accessibilityRole="button"
            accessibilityLabel="Previous image"
            activeOpacity={0.7}
          >
            <Feather name="chevron-left" size={20} color="#fff" />
          </TouchableOpacity>

          {/* Right arrow */}
          <TouchableOpacity
            onPress={goNext}
            style={[styles.arrowBtn, styles.arrowRight]}
            accessibilityRole="button"
            accessibilityLabel="Next image"
            activeOpacity={0.7}
          >
            <Feather name="chevron-right" size={20} color="#fff" />
          </TouchableOpacity>

          {/* Dots indicator — pinned to the bottom of the carousel */}
          <View style={styles.dotsContainer}>
            {carouselImages.map((_, index) => (
              <View
                key={index}
                style={[
                  styles.dot,
                  currentSlide === index && styles.dotActive,
                ]}
              />
            ))}
          </View>
        </View>

        {/* Dynamic Content */}
        <View style={styles.content}>
          {renderContent()}
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Feather name="shield" size={15} color="#88958b" />
          <Text style={styles.footerText}>
            Andhra Pradesh Forest Department
          </Text>
        </View>

      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        {sections.map((item) => {
          const selected = active === item.key;

          return (
            <TouchableOpacity
              key={item.key}
              onPress={() => {
                setShowTeaching(false);
                setActive(item.key);
              }}
              style={styles.bottomTab}
              accessibilityRole="button"
              accessibilityState={{ selected }}
            >
              <View
                style={[
                  styles.bottomIcon,
                  selected && styles.bottomIconActive,
                ]}
              >
                <Feather
                  name={item.icon}
                  size={17}
                  color={selected ? '#fff' : '#758579'}
                />
              </View>

              <Text
                style={[
                  styles.bottomLabel,
                  selected && styles.bottomLabelActive,
                ]}
              >
                {item.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#f6f5ef',
  },

  page: {
    paddingBottom: 16,
  },

  // ===== Header (3 elements side by side, last pinned right) =====
  topbar: {
    minHeight: 76,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#f6f5ef',
  },

  topbarLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flexShrink: 1,
    marginRight: 8,
  },

  brandSeal: {
    width: 42,
    height: 46,
    borderRadius: 13,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 9,
    borderWidth: 1,
    borderColor: '#e7e8de',
  },

  stateLogo: {
    width: 35,
    height: 37,
  },

  deptLogo: {
    width: 36,
    height: 38,
  },

  departmentSeal: {
    marginRight: 0,
    marginLeft: 10,
    flexShrink: 0,
  },

  brand: {
    flexShrink: 1,
  },

  brandName: {
    color: 'rgb(47, 118, 182)',
    fontSize: 11,
    letterSpacing: 0.8,
    fontWeight: '900',
  },

  brandSub: {
    color: 'rgb(25 135 84)',
    fontSize: 8,
    letterSpacing: 0.8,
    fontWeight: '700',
    marginTop: 4,
  },

  login: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: '#e6eee5',
    paddingHorizontal: 10,
    paddingVertical: 10,
    borderRadius: 18,
  },

  loginText: {
    color: '#1b543a',
    fontWeight: '800',
    fontSize: 10,
  },

  // ===== Carousel styles =====
  carouselContainer: {
    marginHorizontal: 14,
    marginTop: 2,
    borderRadius: 22,
    overflow: 'hidden',
    backgroundColor: '#174b35',
    shadowColor: '#193c2d',
    shadowOpacity: 0.14,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 3,
  },

  carouselSlide: {
    width: SCREEN_WIDTH - 28,
    height: 190,
    justifyContent: 'flex-end',
  },

  carouselImage: {
    ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
  },

  heroShade: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(7,35,21,0.1)',
  },

  arrowBtn: {
    position: 'absolute',
    top: '50%',
    marginTop: -18,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(14,46,30,0.55)',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 3,
  },

  arrowLeft: {
    left: 10,
  },

  arrowRight: {
    right: 10,
  },

  heroCaption: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 15,
    paddingVertical: 12,
    backgroundColor: 'rgba(14,46,30,0.88)',
  },

  captionIcon: {
    width: 35,
    height: 35,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.13)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  captionTitle: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '800',
  },

  captionSub: {
    color: '#d3ddcd',
    fontSize: 10,
    marginTop: 3,
  },

  dotsContainer: {
    position: 'absolute',
    bottom: 10,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 5,
    zIndex: 2,
  },

  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(255,255,255,0.45)',
  },

  dotActive: {
    backgroundColor: '#e4cc8e',
    width: 16,
  },

  // ===== Existing styles =====
  intro: {
    paddingHorizontal: 21,
    paddingTop: 20,
    paddingBottom: 16,
  },

  introOverline: {
    color: '#a77c43',
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 1.8,
  },

  introTitle: {
    color: '#183c2d',
    fontSize: 30,
    lineHeight: 34,
    fontWeight: '800',
    letterSpacing: -0.7,
    marginTop: 8,
  },

  introCopy: {
    color: '#728074',
    fontSize: 12,
    marginTop: 8,
  },

  bottomNav: {
    minHeight: 70,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: 8,
    paddingTop: 7,
    paddingBottom: 5,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#e9eae3',
  },

  bottomTab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
  },

  bottomIcon: {
    width: 34,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 11,
  },

  bottomIconActive: {
    backgroundColor: '#20583e',
  },

  bottomLabel: {
    color: '#7c897e',
    fontSize: 9,
    fontWeight: '700',
  },

  bottomLabelActive: {
    color: '#20583e',
    fontWeight: '900',
  },

  sectionHeading: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: 17,
  },

  sectionEyebrow: {
    color: '#aa7d43',
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 1.5,
  },

  sectionTitle: {
    color: '#1a3d2d',
    fontSize: 20,
    fontWeight: '800',
    marginTop: 4,
  },

  sectionMark: {
    width: 34,
    height: 34,
    borderRadius: 12,
    backgroundColor: '#e8eee5',
    alignItems: 'center',
    justifyContent: 'center',
  },

  content: {
    marginTop: 0,
  },

  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    paddingVertical: 15,
  },

  footerText: {
    color: '#87938a',
    fontSize: 11,
  },
});