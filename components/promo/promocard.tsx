import { CheckBadgeIcon, CopyIcon } from "@/components/svgIcons";
import towel from "../../assets/images/towel.jpg";
import * as Clipboard from "expo-clipboard";
import { LinearGradient } from "expo-linear-gradient";
import { Image, Pressable, Text, View } from "react-native";

type PromoCardProps = {
    badge?: string;
    title?: string;
    description?: string;
    code?: string;
    onClaim?: () => void;
};

const PromoCard = ({
    badge = "NEW CUSTOMER SPECIAL",
    title = "25% OFF Your First Laundry Run",
    description = "Eco-friendly detergents, anti-allergen steam, and gentle fabric restoration.",
    code = "FRESH25",
    onClaim,
}: PromoCardProps) => {
    return (
        <LinearGradient
            colors={["#2563EB", "#3B82F6"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{ borderRadius: 16, padding: 20, overflow: "hidden" }}
        >
            {/* Badge */}
            <View className="flex-row items-center gap-2 self-start rounded-full bg-white/15 px-3 py-1.5">
                <CheckBadgeIcon size={16} />
                <Text className="text-[11px] font-bold tracking-wide text-blue-100">
                    {badge}
                </Text>
            </View>

            {/* Text + image */}
            <View className="mt-4 flex-row items-center gap-4">
                <View className="flex-1 gap-2">
                    <Text className="text-[18px] font-black text-white">
                        {title}
                    </Text>
                    <Text className="text-[12px] text-blue-100">
                        {description}
                    </Text>
                </View>
                <Image
                    source={towel}
                    resizeMode="cover"
                    className="size-24 rounded-2xl"
                />
            </View>

            {/* Code + claim button */}
            <View className="mt-5 flex-row items-center gap-3">
                <Pressable
                    onPress={() => Clipboard.setStringAsync(code)}
                    className="h-12 flex-1 flex-row items-center justify-between rounded-xl bg-white/15 px-4"
                >
                    <View>
                        <Text className="text-[10px] font-semibold text-blue-100">
                            CODE:
                        </Text>
                        <Text className="text-[14px] font-bold text-white">{code}</Text>
                    </View>
                    <CopyIcon size={18} />
                </Pressable>

                <Pressable
                    onPress={onClaim}
                    className="h-12 items-center justify-center rounded-xl bg-white px-5 active:opacity-80"
                >
                    <Text className="text-center text-[13px] font-bold text-blue-600">
                        Claim Offer
                    </Text>
                </Pressable>
            </View>
        </LinearGradient>
    );
};

export default PromoCard;