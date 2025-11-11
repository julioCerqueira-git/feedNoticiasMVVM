import {
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Linking,
} from "react-native";

import { useLocalSearchParams, router } from "expo-router";

export default function NewsDetails() {
  const { title, description, image, source, url } = useLocalSearchParams();

  return (
    <ScrollView style={styles.container}>
      {image && <Image source={{ uri: String(image) }} style={styles.image} />}

      <Text style={styles.title}>{title}</Text>
      <Text style={styles.source}>Fonte: {source}</Text>

      <Text style={styles.description}>{description}</Text>

      <TouchableOpacity style={styles.button} onPress={() => Linking.openURL(String(url))}>
        <Text style={styles.buttonText}>Ler notícia completa</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
        <Text style={styles.backButtonText}>Voltar</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
    padding: 16,
  },
  image: {
    width: "100%",
    height: 220,
    borderRadius: 12,
    marginBottom: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#1E293B",
    marginBottom: 8,
  },
  source: {
    fontSize: 14,
    color: "#64748B",
    marginBottom: 16,
  },
  description: {
    fontSize: 16,
    color: "#334155",
    lineHeight: 24,
    marginBottom: 20,
  },
  button: {
    backgroundColor: "#2E7D32",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  backButton: {
    marginTop: 12,
    backgroundColor: "#E2E8F0",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  backButtonText: {
    color: "#1E293B",
    fontWeight: "bold",
    fontSize: 16,
  },
});
