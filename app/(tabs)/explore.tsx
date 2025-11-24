import React, { useRef, useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TextInput,
  TouchableOpacity,
  FlatList,
  Dimensions,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { MaterialIcons, FontAwesome } from "@expo/vector-icons";

const { width } = Dimensions.get("window");

export default function HomeScreen() {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Sample product data
  const products = [
    {
      id: "1",
      image: "https://storage.googleapis.com/wayfinder-datalayer-public-bucket/cp_asset/img_assets/google_pixel_10_pro_pro_xl_en_us/a2a_desktop_08_09_17_21_07.webp",
      title: "iPhone 14 Pro",
      price: "PKR 240,000",
    },
    {
      id: "2",
      image: "https://images.unsplash.com/photo-1600180758895-5ef9dbb295aa?auto=format&fit=crop&w=800&q=80",
      title: "Nike Air Max",
      price: "PKR 19,500",
    },
    {
      id: "3",
      image: "https://images.unsplash.com/photo-1580910051077-c2e58d3b8941?auto=format&fit=crop&w=800&q=80",
      title: "MacBook Pro 16\"",
      price: "PKR 320,000",
    },
    {
      id: "4",
      image: "https://images.unsplash.com/photo-1612197520065-8d0fa239c9cb?auto=format&fit=crop&w=800&q=80",
      title: "Sony Headphones",
      price: "PKR 12,500",
    },
    {
      id: "5",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCA1TEw7qwKnCXJp_fSvd_r9057f7qHqA44A&s",
      title: "Samsung Galaxy S23",
      price: "PKR 210,000",
    },
  ];

  const flatListRef = useRef(null);

  // Auto scroll
  useEffect(() => {
    const interval = setInterval(() => {
      const nextIndex = (currentIndex + 1) % products.length;
      setCurrentIndex(nextIndex);
      flatListRef.current?.scrollToIndex({ index: nextIndex, animated: true  });
    }, 3000);

    return () => clearInterval(interval);
  }, [currentIndex]);

  const CategoryBox = ({ icon, label }) => (
    <TouchableOpacity style={styles.categoryBox}>
      <FontAwesome name={icon} size={26} color="#6d28d9" />
      <Text style={styles.categoryLabel}>{label}</Text>
    </TouchableOpacity>
  );

  const ProductCard = ({ image, title, price }) => (
    <TouchableOpacity style={styles.card}>
      <Image source={{ uri: image }} style={styles.cardImg} />
      <Text style={styles.cardTitle}>{title}</Text>
      <Text style={styles.cardPrice}>{price}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <LinearGradient
        colors={["#4c1d95", "#6d28d9"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.header}
      >
        <View>
          <Text style={styles.welcome}>Welcome Back 👋</Text>
          <Text style={styles.username}>Usama</Text>
        </View>
        <TouchableOpacity style={styles.profileButton}>
          <MaterialIcons name="person" size={30} color="#fff" />
        </TouchableOpacity>
      </LinearGradient>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <MaterialIcons name="search" size={24} color="#777" />
        <TextInput
          placeholder="Search products..."
          style={styles.searchInput}
          placeholderTextColor="#777"
        />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Categories */}
        <Text style={styles.sectionTitle}>Categories</Text>
        <View style={styles.categoryRow}>
          <CategoryBox icon="mobile" label="Mobiles" />
          <CategoryBox icon="shopping-bag" label="Fashion" />
          <CategoryBox icon="laptop" label="Electronics" />
          <CategoryBox icon="cutlery" label="Food" />
        </View>

        {/* Featured Banner */}
        <LinearGradient colors={["#3b82f6", "#6366f1"]} style={styles.banner}>
          <Text style={styles.bannerText}>🔥 Big Sale Today</Text>
          <Text style={styles.bannerSub}>Up to 50% off on top brands!</Text>
        </LinearGradient>

        {/* Carousel / Recommended */}
        <Text style={styles.sectionTitle}>Recommended for You</Text>
        <FlatList
          ref={flatListRef}
          data={products}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <ProductCard
              image={item.image}
              title={item.title}
              price={item.price}
            />
          )}
        />

        {/* Dots Indicator */}
        <View style={styles.dotsContainer}>
          {products.map((_, i) => (
            <View
              key={i}
              style={[
                styles.dot,
                { backgroundColor: i === currentIndex ? "#6d28d9" : "#dcdcdc" },
              ]}
            />
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f6fa" },

  header: {
    height: 160,
    paddingTop: 50,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
    flexDirection: "row",
    
    justifyContent: "space-between",
    alignItems: "center",
  },
  welcome: { fontSize: 18, color: "#e0e0ff" },
  username: { fontSize: 26, fontWeight: "800", color: "#fff" },
  profileButton: { backgroundColor: "rgba(255,255,255,0.2)", padding: 8, borderRadius: 50 },

  searchContainer: {
    backgroundColor: "#fff",
    flexDirection: "row",
    alignItems: "center",
    marginTop: -20,
    marginHorizontal: 20,
    padding: 12,
    borderRadius: 12,
    elevation: 4,
  },
  searchInput: { marginLeft: 10, fontSize: 16, flex: 1, color: "#000" },

  sectionTitle: { fontSize: 20, fontWeight: "700", marginTop: 25, marginLeft: 20 },
  categoryRow: { flexDirection: "row", justifyContent: "space-around", marginVertical: 15 },
  categoryBox: {
    backgroundColor: "#fff",
    paddingVertical: 15,
    paddingHorizontal: 10,
    borderRadius: 12,
    alignItems: "center",
    width: 80,
    elevation: 3,
  },
  categoryLabel: { marginTop: 6, fontSize: 13, color: "#333", fontWeight: "500" },

  banner: {
    marginHorizontal: 20,
    marginVertical: 20,
    padding: 25,
    borderRadius: 18,
  },
  bannerText: { fontSize: 22, fontWeight: "800", color: "#fff" },
  bannerSub: { color: "#e0e0ff", marginTop: 8, fontSize: 15 },

  card: {
    width: width * 0.45,
    backgroundColor: "#fff",
    marginHorizontal: 10,
    padding: 12,
    borderRadius: 15,
    elevation: 3,
  },
  cardImg: { width: "100%", height: 110, borderRadius: 10 },
  cardTitle: { marginTop: 8, fontWeight: "600", color: "#333" },
  cardPrice: { marginTop: 3, color: "#6d28d9", fontWeight: "700" },

  dotsContainer: { flexDirection: "row", justifyContent: "center", marginVertical: 15 },
  dot: { width: 8, height: 8, borderRadius: 50, marginHorizontal: 4 },
});
