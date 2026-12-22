import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Linking,
} from "react-native";

const Teachingandlivedemo = () => {

  const images = [
    "https://api.apfd.apcfss.in/socialwelfaredms/user-defined-path/file-download/bucket/documents.socialwlfare.apcfss.in/APFD/UPLOADS/1797499823233_WhatsAppImage2026-12-17at2.36.30PM.jpeg",

    "https://api.apfd.apcfss.in/socialwelfaredms/user-defined-path/file-download/bucket/documents.socialwlfare.apcfss.in/APFD/UPLOADS/1797499819771_WhatsAppImage2026-12-17at2.36.29PM.jpeg",

    "https://api.apfd.apcfss.in/socialwelfaredms/user-defined-path/file-download/bucket/documents.socialwlfare.apcfss.in/APFD/UPLOADS/1797500311266_WhatsAppImage2026-12-17at2.36.29PM(2).jpeg",
  ];

  const documentUrl = "https://api.apfd.apcfss.in/socialwelfaredms/user-defined-path/file-download/bucket/documents.socialwlfare.apcfss.in/APFD/UPLOADS/1797960568031_vconcarbon(1).pdf";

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
    <ScrollView style={styles.container}>
      <View style={styles.card}>

        {/* Table Header */}
        <View style={styles.header}>
          <Text style={[styles.headerText, { width: "12%" }]}>S.No</Text>
          <Text style={[styles.headerText, { flex: 1 }]}>Topic</Text>
          <Text style={[styles.headerText, { width: "20%" }]}>Document</Text>
        </View>

        {/* Table Content */}
        <View style={styles.row}>

          <Text style={styles.serialNo}>1</Text>

          <View style={styles.topicContainer}>
            <Text style={styles.topic}>
              Carbon Sequestration in Krishna District
            </Text>

            <Text style={styles.description}>
              For the period 2021–2025 using Machine Learning.
            </Text>
          </View>

          <TouchableOpacity
            style={styles.downloadButton}
            onPress={() => Linking.openURL(documentUrl)}
          >
            <Text style={styles.downloadText}>↓</Text>
          </TouchableOpacity>

        </View>

        {/* Images */}
        <View style={styles.imageSection}>
          <Text style={styles.imageTitle}>Images</Text>

          <View style={styles.imageContainer}>
            {images.map((image, index) => (
              <TouchableOpacity
                key={index}
                onPress={() => openPdf(image, "image")}
              >
                <Image
                  source={{ uri: image }}
                  style={styles.image}
                  resizeMode="cover"
                />
              </TouchableOpacity>
            ))}
          </View>
        </View>

      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    padding: 12,
  },
  card: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 6,
    overflow: "hidden",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#e9ecef",
    padding: 12,
    borderBottomWidth: 1,
    borderColor: "#ddd",
  },
  headerText: {
    fontWeight: "bold",
    fontSize: 13,
    color: "#333",
    textAlign: "center",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    borderBottomWidth: 1,
    borderColor: "#ddd",
  },
  serialNo: {
    width: "12%",
    textAlign: "center",
    fontSize: 14,
  },
  topicContainer: {
    flex: 1,
    paddingHorizontal: 5,
  },
  topic: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#222",
  },
  description: {
    fontSize: 12,
    color: "#777",
    marginTop: 6,
  },
  downloadButton: {
    width: "20%",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#007bff",
    borderRadius: 5,
    padding: 8,
  },
  downloadText: {
    color: "#007bff",
    fontSize: 22,
    fontWeight: "bold",
  },
  imageSection: {
    padding: 12,
  },
  imageTitle: {
    fontSize: 14,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#333",
  },
  imageContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 10,
  },
  image: {
    width: 100,
    height: 100,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: "#ddd",
  },
});

export default Teachingandlivedemo;