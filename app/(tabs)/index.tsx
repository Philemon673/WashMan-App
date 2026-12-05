import CarePackages from "@/components/company/company";
import HomeTrack from "@/components/hometrackingcard/hometrack";
import BellButton from "@/components/iconsButtons";
import Location from "@/components/location";
import PromoCard from "@/components/promo/promocard";
import SearchBar from "@/components/search";
import Services from "@/components/services/service";
import images from "@/constants/images";
import "@/global.css";
import { Image, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";



export default function App() {
  return (
    <SafeAreaView
      className="flex-1 bg-[#F0F4F8]"
    >
      {/* Header (fixed) */}
      <View className="flex-row items-center justify-between bg-white px-4 py-3 border-b border-gray-100 shadow-sm">
        <View className="relative">
          <BellButton />
          <View
            style={{
              position: "absolute",
              top: -4,
              right: -4,
              width: 12,
              height: 12,
              borderRadius: 6,
              backgroundColor: "#2563eb",
            }}
          />
        </View>

        <View className="flex-row items-center gap-3">
          <Text className="text-[16px] font-bold text-blue-600">
            FreshFold
          </Text>
          <Image
            source={images.avatar}
            className="size-12 rounded-full border-2 border-blue-100"
          />
        </View>
      </View>

      {/* Scrollable content */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 140 }}
      >


        <View className="px-1 pt-4">
          <View className="rounded-2xl bg-white p-4 shadow-sm border border-gray-100">
            <Location address="742 Evergreen Terrace, Apt 4B" />
            <View className="mt-2">
              <SearchBar
                onSearch={(q) => console.log("search:", q)}
                onFilterPress={() => console.log("open filters")}
              />
            </View>
          </View>
        </View>

        <View className="px-1 pt-4">
          <View className="rounded-2xl bg-white p-4 shadow-sm border border-gray-100">
            <HomeTrack />
          </View>
        </View>

        <View className="px-1 pt-4">
          <Services />
        </View>

        <View className="px-1 pt-4">
          <PromoCard />
        </View>
        <View className="px-1 pt-4">
          <CarePackages />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}