import { Pressable, ScrollView, Text, View } from "react-native";
import {
  ArrowRightIcon,
  BedIcon,
  DropIcon,
  HangerIcon,
  IronIcon,
} from "../svgIcons";

const services = [
  { id: "wash", name: "Wash & Fold", price: "$2.50/kg", Icon: DropIcon },
  { id: "dry", name: "Dry Clean", price: "$6.00/pc", Icon: HangerIcon },
  { id: "iron", name: "Iron & Press", price: "$1.50/pc", Icon: IronIcon },
  { id: "bed", name: "Bedding", price: "From $8", Icon: BedIcon },
];

const Services = () => {
  return (
    <View className="gap-4">
      {/* Header: title + Explore all */}
      <View className="flex-row items-center justify-between px-2">
        <Text className="text-[17px] font-black text-gray-900">
          Services
        </Text>
        <Pressable className="flex-row items-center gap-1 bg-blue-50 px-3 py-1.5 rounded-xl active:opacity-80">
          <Text className="text-[12px] font-bold text-blue-600">
            Explore all
          </Text>
          <ArrowRightIcon size={14} />
        </Pressable>
      </View>

      {/* Service cards */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ gap: 12, paddingRight: 20 }}
      >
        {services.map(({ id, name, price, Icon }) => (
          <View
            key={id}
            className="w-28 items-center gap-3 rounded-2xl bg-white px-3 py-4 shadow-sm border border-gray-100"
          >
            <Icon size={52} />
            <View className="items-center gap-1">
              <Text
                className="text-center text-[13px] font-bold text-gray-900"
                numberOfLines={2}
              >
                {name}
              </Text>
              <Text className="text-center text-[13px] font-black text-blue-600">
                {price}
              </Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

export default Services;