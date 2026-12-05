import { Text, View } from "react-native";
import { ArrowRightIcon, ClothIcon, MachineIcon } from "../svgIcons";

const HomeTrack = () => {
    // 0 to 100: how far the order has progressed
    const progress = 65;

    return (
        <View className="gap-3">
            {/* Row: status pills + Track button */}
            <View className="flex-row items-center justify-between gap-2">
                <View className="flex-row flex-1 items-center gap-2">
                    {/* Collected pill */}
                    <View className="h-11 flex-row items-center gap-1 rounded-xl bg-blue-50 px-3">
                        <ClothIcon size={18} />
                        <Text className="text-[12px] font-bold text-blue-600"
                            numberOfLines={1}>
                            Collected
                        </Text>
                    </View>

                    {/* Washing pill */}
                    <View className="h-11 flex-1 flex-row items-center rounded-xl bg-blue-50 px-2">
                        <MachineIcon size={30} />
                        <Text
                            className="flex-1 text-[12px] font-bold text-blue-600"
                            numberOfLines={1}
                        >
                            Washing in process
                        </Text>
                    </View>
                </View>

                {/* Track button */}
                <View className="h-11 flex-row items-center justify-center gap-1 rounded-xl bg-[#345ee8] px-3.5">
                    <Text className="text-[13px] font-semibold text-white">
                        Track
                    </Text>
                    <ArrowRightIcon size={16} />
                </View>
            </View>

            {/* Progress bar */}
            <View className="h-2.5 w-full overflow-hidden rounded-full bg-blue-100">
                <View
                    className="h-full rounded-full bg-blue-600"
                    style={{ width: `${progress}%` }}
                />
            </View>

            {/* Delivery estimate */}
            <Text className="text-[12px] text-gray-400">
                EST: Delivery Today,{" "}
                <Text className="font-bold text-blue-600">5:30 PM</Text>
            </Text>
        </View>
    );
};

export default HomeTrack;