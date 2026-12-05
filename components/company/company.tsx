import images from "@/constants/images";
import { Image, Pressable, Text, View } from "react-native";
import { AddButton, ArrowRightIcon, BulletDot, StarIcon } from "../svgIcons";

const packages = [
  {
    id: "wash",
    name: "Regular Wash & Fold",
    description: "T-shirts, trousers, gym wear, & socks",
    badge: "Fast 24h",
    rating: "4.9",
    reviews: "(2.4k)",
    price: "$2.50 / kg",
    image: images.washFold,
  },
  {
    id: "dry",
    name: "Eco Dry Clean",
    description: "Suits, silks, cashmere, & dresses",
    badge: "Delicate",
    rating: "4.95",
    reviews: "(1.8k)",
    price: "From $6.00",
    image: images.dryClean,
  },
  {
    id: "bedding",
    name: "Bedding & Linens",
    description: "Duvets, heavy comforters, and sheet sets",
    badge: "Thermal Sanitized",
    rating: "4.8",
    reviews: "(950)",
    price: "From $12.00",
    image: images.bedding,
  },
];

const CarePackages = () => {
  return (
    <View className="gap-4">
      {/* Header */}
      <View className="flex-row items-start justify-between px-2">
        <View className="flex-1 pr-3">
          <Text className="text-[17px] font-black text-gray-900">
            Popular Service Providers
          </Text>
          <Text className="text-[12px] text-gray-400">
            Reliable, fast and affordable service
          </Text>
        </View>
        <Pressable
          onPress={() => console.log("view more")}
          className="flex-row items-center gap-1 bg-blue-50 px-3 py-1.5 rounded-xl active:opacity-80"
        >
          <Text className="text-[12px] font-bold text-blue-600">View More</Text>
          <ArrowRightIcon size={14} />
        </Pressable>
      </View>

      {/* Package cards */}
      <View className="gap-3">
        {packages.map((item) => (
          <View
            key={item.id}
            className="flex-row items-center gap-3 rounded-2xl bg-white p-4 shadow-sm border border-gray-100"
          >
            {/* Photo + badge */}
            <View className="h-24 w-24 overflow-hidden rounded-xl">
              <Image
                source={item.image}
                resizeMode="cover"
                className="h-full w-full"
              />
              <View className="absolute bottom-1.5 left-1.5 rounded-lg bg-white/90 px-2 py-0.5">
                <Text className="text-[10px] font-bold text-blue-600">
                  {item.badge}
                </Text>
              </View>
            </View>

            {/* Details */}
            <View className="flex-1 gap-1">
              <Text className="text-[14px] font-bold text-gray-900 leading-tight">
                {item.name}
              </Text>
              <Text className="text-[12px] text-gray-400">
                {item.description}
              </Text>
              <View className="flex-row items-center gap-1 mt-0.5">
                <StarIcon size={14} />
                <Text className="text-[12px] font-bold text-gray-900">
                  {item.rating}
                </Text>
                <Text className="text-[12px] text-gray-400">
                  {item.reviews}
                </Text>
                <View className="px-1">
                  <BulletDot />
                </View>
                <Text className="text-[13px] font-black text-blue-600">
                  {item.price}
                </Text>
              </View>
            </View>

            {/* Add button */}
            <Pressable onPress={() => console.log("add", item.id)}>
              <AddButton />
            </Pressable>
          </View>
        ))}
      </View>
      {/* View More button */}
      <Pressable
        onPress={() => console.log("view more")}
        className="w-full py-3 rounded-2xl border-2 border-blue-100 bg-blue-50 active:bg-blue-100 flex-row items-center justify-center mb-8"
      >
        <Text className="text-[13px] font-bold text-blue-600">View More</Text>
      </Pressable>
    </View>
  );
};

export default CarePackages;