import "../../global.css"; 
import React, { useRef, useEffect, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  Image,
  TextInput,
  TouchableOpacity,
  FlatList,
  Dimensions,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { MaterialIcons, FontAwesome } from "@expo/vector-icons";
import { useNavigation, NavigationProp } from "@react-navigation/native";
import { RootStackParamList } from "../../navigation"; 
import { useRouter } from "expo-router";
const router = useRouter();
const { width } = Dimensions.get("window");

export default function HomeScreen() {

  const navigation = useNavigation<NavigationProp<RootStackParamList>>();

  const [currentIndex, setCurrentIndex] = useState(0);

  const products = [
    { id: "1", image: "https://storage.googleapis.com/wayfinder-datalayer-public-bucket/cp_asset/img_assets/google_pixel_10_pro_pro_xl_en_us/a2a_desktop_08_09_17_21_07.webp", title: "iPhone 14 Pro", price: "PKR 240,000" },
    { id: "2", image: "https://images.unsplash.com/photo-1600180758895-5ef9dbb295aa?auto=format&fit=crop&w=800&q=80", title: "Nike Air Max", price: "PKR 19,500" },
    { id: "3", image: "https://images.unsplash.com/photo-1580910051077-c2e58d3b8941?auto=format&fit=crop&w=800&q=80", title: "MacBook Pro 16\"", price: "PKR 320,000" },
    { id: "4", image: "https://images.unsplash.com/photo-1612197520065-8d0fa239c9cb?auto=format&fit=crop&w=800&q=80", title: "Sony Headphones", price: "PKR 12,500" },
    { id: "5", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCA1TEw7qwKnCXJp_fSvd_r9057f7qHqA44A&s", title: "Samsung Galaxy S23", price: "PKR 210,000" },
  ];


  const flatListRef = useRef<FlatList<any>>(null);

  // Auto-scroll carousel
  useEffect(() => {
    const interval = setInterval(() => {
      const nextIndex = (currentIndex + 1) % products.length;
      setCurrentIndex(nextIndex);
      flatListRef.current?.scrollToIndex({ index: nextIndex, animated: true });
    }, 3000);

    return () => clearInterval(interval);
  }, [currentIndex]);

  // CategoryBox component
  const CategoryBox = ({ icon, label }: { icon: string; label: string }) => (
    <TouchableOpacity className="bg-white p-4 rounded-xl items-center w-20 shadow-md">
      <FontAwesome name={icon as any} size={26} color="#6d28d9" />
      <Text className="mt-2 text-sm font-medium text-gray-800">{label}</Text>
    </TouchableOpacity>
  );

  // ProductCard component
  const ProductCard = ({
    image,
    title,
    price,
    className,
  }: {
    image: string;
    title: string;
    price: string;
    className?: string;
  }) => (
    <TouchableOpacity className={`p-3 bg-white rounded-2xl mr-3 shadow-md ${className ?? ""}`}>
      <Image source={{ uri: image }} className="w-full h-28 rounded-lg" />
      <Text className="mt-2 font-semibold text-gray-800">{title}</Text>
      <Text className="mt-1 font-bold text-purple-600">{price}</Text>
    </TouchableOpacity>
  );

  return (
    <View className="flex-1 bg-gray-100">
      {/* Header */}
      <LinearGradient
        colors={["#4c1d95", "#6d28d9"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        className="h-40 pt-12 px-5 flex-row justify-between items-center !rounded-b-2xl"
      >
        <View>
          <Text className="text-lg text-indigo-100">Welcome Back 👋</Text>
          <Text className="text-2xl font-extrabold text-white mb-9">Usama</Text>
        </View>
        <TouchableOpacity
          className="bg-white/20 p-2 rounded-full border border-white/30"
          onPress={() => router.push("/(auth)/login")}
        >
          <MaterialIcons name="person" size={30} color="#fff" />
        </TouchableOpacity>
      </LinearGradient>

      {/* Search Bar */}
      <View className="bg-white flex-row items-center mx-5 -mt-6 p-3 rounded-xl shadow-md">
        <MaterialIcons name="search" size={24} color="#777" />
        <TextInput
          placeholder="Search products..."
          className="ml-2 flex-1 text-base text-black"
          placeholderTextColor="#777"
        />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Categories */}
        <Text className="text-xl font-bold mt-6 ml-5">Categories</Text>
        <View className="flex-row justify-around my-4">
          <CategoryBox icon="mobile" label="Mobiles" />
          <CategoryBox icon="shopping-bag" label="Fashion" />
          <CategoryBox icon="laptop" label="Electronics" />
          <CategoryBox icon="cutlery" label="Food" />
        </View>

        {/* Banner */}
        <LinearGradient colors={["#3b82f6", "#6366f1"]} className="mx-5 my-5 p-6 rounded-xl">
          <Text className="text-2xl font-extrabold text-white">🔥 Big Sale Today</Text>
          <Text className="text-indigo-100 mt-2">Up to 50% off on top brands!</Text>
        </LinearGradient>

        {/* Recommended Carousel */}
        <Text className="text-xl font-bold mt-5 ml-5">Recommended for You</Text>
        <FlatList
          ref={flatListRef}
          data={products}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <ProductCard image={item.image} title={item.title} price={item.price} />
          )}
          className="px-5 mt-3"
        />

        {/* Dots */}
        <View className="flex-row justify-center my-4">
          {products.map((_, i) => (
            <View
              key={i}
              className={`w-2 h-2 rounded-full mx-1 ${
                i === currentIndex ? "bg-purple-700" : "bg-gray-300"
              }`}
            />
          ))}
        </View>
      </ScrollView>
    </View>
  );
}
