import {
  View,
  Text,
  TextInput,
  FlatList,
  Image,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
} from "react-native";

import { router } from "expo-router";
import { useNewsViewModel } from "../viewModel/useNewsViewModel";

export default function Home() {
  const { articles, loading, error, query, setQuery, fetchNews } = useNewsViewModel();

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Feed de Notícias</Text>

      <TextInput
        placeholder="Buscar por tema..."
        value={query}
        onChangeText={setQuery}
        onSubmitEditing={fetchNews}
        style={styles.input}
      />

      {loading && <ActivityIndicator size="large" color="#2E7D32" />}
      {error && <Text style={styles.error}>{error}</Text>}

      <FlatList
        data={articles}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() =>
              router.push({
                pathname: "/newsDetails",
                params: {
                  title: item.title,
                  description: item.description,
                  image: item.urlToImage,
                  source: item.source?.name,
                  url: item.url,
                },
              })
            }
          >
            <View style={styles.card}>
              {item.urlToImage && (
                <Image source={{ uri: item.urlToImage }} style={styles.image} />
              )}
              <View style={styles.cardBody}>
                <Text style={styles.cardTitle}>{item.title}</Text>
                <Text numberOfLines={3} style={styles.cardDescription}>
                  {item.description}
                </Text>
                <Text style={styles.cardSource}>Fonte: {item.source?.name}</Text>
              </View>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#F9FAFB",
  },
  header: {
    fontSize: 26,
    fontWeight: "bold",
    textAlign: "center",
    color: "#1E293B",
    marginBottom: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 10,
    padding: 12,
    marginBottom: 16,
    backgroundColor: "#fff",
    fontSize: 16,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  image: {
    width: "100%",
    height: 180,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },
  cardBody: {
    padding: 12,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1E293B",
    marginBottom: 4,
  },
  cardDescription: {
    color: "#475569",
  },
  cardSource: {
    marginTop: 6,
    fontSize: 12,
    color: "#64748B",
  },
  error: {
    color: "#DC2626",
    textAlign: "center",
    marginTop: 10,
  },
});
