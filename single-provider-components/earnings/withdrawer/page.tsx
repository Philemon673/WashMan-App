import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import {
    ArrowLeft,
    ChevronDown,
    Landmark,
    Megaphone,
    ShieldCheck,
    Smartphone,
    User,
    Wallet,
    X,
    type LucideIcon,
} from "lucide-react-native";
import { useState } from "react";
import {
    Alert,
    KeyboardAvoidingView,
    Modal,
    Platform,
    Pressable,
    ScrollView,
    Text,
    TextInput,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Svg, { Circle, Ellipse, Path, Rect } from "react-native-svg";

const CURRENCY_SYMBOL = "XAF";

interface PaymentMethod {
    id: string;
    label: string;
    sub: string;
    subColor: string;
    Icon: LucideIcon;
    iconColor: string;
    iconBg: string;
}

const PAYMENT_METHODS: PaymentMethod[] = [
    {
        id: "mobile_money_MTN",
        label: "MTN",
        sub: "Fast • Secure",
        subColor: "text-blue-500",
        Icon: Smartphone,
        iconColor: "#eab308",
        iconBg: "bg-blue-50",
    },
    {
        id: "mobile_money_ORANGE",
        label: "ORANGE",
        sub: "Fast • Secure",
        subColor: "text-blue-500",
        Icon: Smartphone,
        iconColor: "#f97316",
        iconBg: "bg-blue-50",
    },
    {
        id: "mtn_momo",
        label: "MTN MOMO",
        sub: "1–2 Business Days",
        subColor: "text-gray-400",
        Icon: Landmark,
        iconColor: "#2563eb",
        iconBg: "bg-blue-50",
    },
];

const DIAL_CODES = [{ code: "+237", label: "CM" }];

function WalletIllustration() {
    return (
        <Svg width={96} height={80} viewBox="0 0 96 80" fill="none">
            {/* Coins stack */}
            <Ellipse cx={72} cy={18} rx={14} ry={7} fill="#F9C74F" />
            <Rect x={58} y={11} width={28} height={14} rx={2} fill="#F9C74F" />
            <Ellipse cx={72} cy={11} rx={14} ry={7} fill="#FFD166" />
            <Circle cx={72} cy={11} r={2.5} fill="#B7791F" />

            {/* Coin drop */}
            <Ellipse cx={72} cy={30} rx={8} ry={4} fill="#FFD166" />
            <Rect x={64} y={28} width={16} height={8} rx={2} fill="#FFD166" />
            <Ellipse cx={72} cy={28} rx={8} ry={4} fill="#FFE08A" />

            {/* Wallet body */}
            <Rect x={8} y={30} width={60} height={42} rx={8} fill="#2563EB" />
            <Rect x={8} y={38} width={60} height={10} rx={0} fill="#1D4ED8" />
            <Rect x={14} y={42} width={30} height={6} rx={3} fill="#3B82F6" opacity={0.5} />
            <Path d="M8 30 Q38 22 68 30" fill="#3B82F6" />

            {/* Check badge */}
            <Circle cx={62} cy={64} r={10} fill="#3B82F6" />
            <Path
                d="M56 64 L60 68 L68 60"
                stroke="white"
                strokeWidth={2.5}
                strokeLinecap="round"
                strokeLinejoin="round"
            />

            {/* Sparkle dots */}
            <Circle cx={20} cy={22} r={3} fill="#93C5FD" opacity={0.7} />
            <Circle cx={30} cy={16} r={2} fill="#BAE6FD" opacity={0.6} />
            <Circle cx={10} cy={32} r={2} fill="#93C5FD" opacity={0.5} />
        </Svg>
    );
}

interface WithdrawFundsProps {
    onClose?: () => void;
}

export default function WithdrawFunds({ onClose }: WithdrawFundsProps) {
    const router = useRouter();
    const [dialCode, setDialCode] = useState(DIAL_CODES[0]);
    const [phone, setPhone] = useState("");
    const [selectedMethod, setMethod] = useState<string | null>(null);
    const [amount, setAmount] = useState("");
    const [showDialPicker, setDialPicker] = useState(false);

    const BALANCE = 1240.5;

    const handleClose = () => {
        if (onClose) onClose();
        else router.back();
    };

    const handleMax = () => {
        setAmount(BALANCE.toFixed(2));
    };

    const handleContinue = () => {
        Alert.alert(
            "Withdrawal Requested",
            `Withdrawing ${CURRENCY_SYMBOL} ${amount} via ${selectedMethod} to ${dialCode.code} ${phone}`
        );
    };

    const isValid =
        Boolean(phone.trim()) &&
        Boolean(selectedMethod) &&
        Boolean(amount) &&
        Number(amount) >= 100;

    return (
        <SafeAreaView edges={["top"]} style={{ flex: 1, backgroundColor: "#F0F4F8" }}>
            {/* ── Header ── */}
            <View className="flex-row items-center justify-between border-b border-gray-100 bg-white px-4 py-3">
                <Pressable
                    onPress={handleClose}
                    accessibilityLabel="Go back"
                    className="h-9 w-9 items-center justify-center rounded-full bg-gray-100 active:bg-gray-200"
                >
                    <ArrowLeft size={18} color="#374151" />
                </Pressable>
                <Text className="text-base font-bold text-gray-900">Withdraw Funds</Text>
                <Pressable
                    onPress={handleClose}
                    accessibilityLabel="Close"
                    className="h-9 w-9 items-center justify-center rounded-full bg-gray-100 active:bg-gray-200"
                >
                    <X size={18} color="#374151" />
                </Pressable>
            </View>

            <KeyboardAvoidingView
                behavior={Platform.OS === "ios" ? "padding" : "height"}
                style={{ flex: 1 }}
            >
                <ScrollView
                    style={{ flex: 1 }}
                    showsVerticalScrollIndicator={false}
                    keyboardShouldPersistTaps="handled"
                    contentContainerStyle={{ paddingBottom: 40 }}
                >
                    <View className="px-1 pt-4 gap-5">
                        {/* ── Welcome Banner ── */}
                        <View className="relative overflow-hidden rounded-2xl bg-blue-50 px-5 py-4 flex-row items-center justify-between border border-blue-100">
                            <View className="flex-1 pr-2">
                                <Text className="text-base font-bold text-gray-900">
                                    Welcome back, Alex!
                                </Text>
                                <Text className="text-xs text-gray-500 mt-0.5">
                                    You&apos;re doing great! Keep up the momentum.
                                </Text>
                            </View>
                            <WalletIllustration />
                        </View>

                        {/* ── What's New Banner ── */}
                        <View className="flex-row items-center gap-3 bg-white border border-gray-100 rounded-2xl px-4 py-3 shadow-sm">
                            <View className="w-9 h-9 rounded-xl bg-blue-50 items-center justify-center shrink-0">
                                <Megaphone size={18} color="#3b82f6" />
                            </View>
                            <View className="flex-1">
                                <Text className="text-xs font-bold text-blue-500 mb-0.5">
                                    What&apos;s New
                                </Text>
                                <Text className="text-sm font-semibold text-gray-800 leading-tight">
                                    Withdrawals are now faster!
                                </Text>
                                <Text className="text-xs text-gray-400">
                                    Most requests are processed within minutes.
                                </Text>
                            </View>
                            <View className="bg-blue-50 border border-blue-100 rounded-full px-2.5 py-1 shrink-0">
                                <Text className="text-[10px] font-bold text-blue-600">
                                    New
                                </Text>
                            </View>
                        </View>

                        {/* ── Balance Card ── */}
                        <LinearGradient
                            colors={["#2563eb", "#3b82f6"]}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 1 }}
                            style={{
                                borderRadius: 16,
                                paddingHorizontal: 20,
                                paddingVertical: 18,
                                flexDirection: "row",
                                alignItems: "center",
                                justifyContent: "space-between",
                            }}
                        >
                            <View>
                                <Text className="text-[13px] text-blue-200 font-medium mb-1">
                                    Available Balance
                                </Text>
                                <Text className="text-3xl font-black text-white">
                                    {CURRENCY_SYMBOL}{" "}
                                    {BALANCE.toLocaleString("en-US", {
                                        minimumFractionDigits: 2,
                                    })}
                                </Text>
                            </View>
                            <View className="w-10 h-10 rounded-xl bg-blue-50 items-center justify-center">
                                <Wallet size={20} color="#3b82f6" />
                            </View>
                        </LinearGradient>

                        {/* ── Step 1: Phone Number ── */}
                        <View className="px-1">
                            <Text className="text-sm font-bold text-gray-900 mb-3">
                                1. Enter Phone Number
                            </Text>

                            <View className="flex-row items-center border border-gray-200 rounded-xl bg-white overflow-hidden">
                                <Pressable
                                    onPress={() => setDialPicker(true)}
                                    className="flex-row items-center gap-1.5 px-3 py-3 border-r border-gray-200 active:bg-gray-50"
                                >
                                    <Text className="text-xs font-bold text-blue-600">
                                        {dialCode.label}
                                    </Text>
                                    <Text className="text-sm text-gray-700 font-medium">
                                        {dialCode.code}
                                    </Text>
                                    <ChevronDown size={13} color="#9ca3af" />
                                </Pressable>

                                <TextInput
                                    keyboardType="phone-pad"
                                    placeholder="Enter your phone number"
                                    placeholderTextColor="#d1d5db"
                                    value={phone}
                                    onChangeText={setPhone}
                                    className="flex-1 px-3 py-3 text-sm text-gray-800"
                                />

                                <View className="px-3">
                                    <User size={16} color="#d1d5db" />
                                </View>
                            </View>
                            <Text className="text-xs text-gray-400 mt-1.5 ml-1">
                                We&apos;ll send you a verification code to this number.
                            </Text>
                        </View>

                        {/* ── Step 2: Payment Method ── */}
                        <View className="px-1">
                            <Text className="text-sm font-bold text-gray-900 mb-3">
                                2. Choose Payment Method
                            </Text>

                            <View className="flex-row gap-2">
                                {PAYMENT_METHODS.map((m) => {
                                    const active = selectedMethod === m.id;
                                    const MethodIcon = m.Icon;
                                    return (
                                        <Pressable
                                            key={m.id}
                                            onPress={() => setMethod(m.id)}
                                            className={`flex-1 relative items-center gap-2 rounded-2xl border-2 px-2 py-3 bg-white ${active
                                                ? "border-blue-500 shadow-md"
                                                : "border-gray-100"
                                                }`}
                                        >
                                            {/* Radio dot */}
                                            <View
                                                className={`absolute top-2 left-2 w-4 h-4 rounded-full border-2 items-center justify-center ${active
                                                    ? "border-blue-500"
                                                    : "border-gray-300"
                                                    }`}
                                            >
                                                {active && (
                                                    <View className="w-2 h-2 rounded-full bg-blue-500" />
                                                )}
                                            </View>

                                            <View
                                                className={`w-12 h-12 rounded-xl items-center justify-center mt-2 ${m.iconBg}`}
                                            >
                                                <MethodIcon size={24} color={m.iconColor} />
                                            </View>
                                            <Text className="text-[11px] font-bold text-gray-800 text-center leading-tight">
                                                {m.label}
                                            </Text>
                                            <Text
                                                className={`text-[10px] font-medium text-center leading-tight ${m.subColor}`}
                                            >
                                                {m.sub}
                                            </Text>
                                        </Pressable>
                                    );
                                })}
                            </View>

                            {/* Security note */}
                            <View className="flex-row items-center gap-2.5 bg-blue-50 rounded-xl px-4 py-3 mt-3 border border-blue-100">
                                <ShieldCheck size={18} color="#3b82f6" />
                                <View className="flex-1">
                                    <Text className="text-xs font-bold text-blue-600">
                                        Secure &amp; Protected
                                    </Text>
                                    <Text className="text-[11px] text-gray-500 leading-snug">
                                        Your transactions are encrypted and your data is safe with us.
                                    </Text>
                                </View>
                            </View>
                        </View>

                        {/* ── Step 3: Enter Amount ── */}
                        <View className="px-1">
                            <Text className="text-sm font-bold text-gray-900 mb-3">
                                3. Enter Amount
                            </Text>

                            <View className="flex-row items-center border border-gray-200 rounded-xl bg-white overflow-hidden">
                                <View className="px-3.5 py-3 border-r border-gray-100">
                                    <Text className="text-sm font-bold text-gray-400">
                                        {CURRENCY_SYMBOL}
                                    </Text>
                                </View>
                                <TextInput
                                    keyboardType="decimal-pad"
                                    placeholder="Enter amount to withdraw"
                                    placeholderTextColor="#d1d5db"
                                    value={amount}
                                    onChangeText={setAmount}
                                    className="flex-1 px-3 py-3 text-sm text-gray-800"
                                />
                                <Pressable
                                    onPress={handleMax}
                                    className="mx-2 px-3 py-1.5 bg-blue-50 active:bg-blue-100 rounded-lg"
                                >
                                    <Text className="text-xs font-bold text-blue-600">
                                        Max
                                    </Text>
                                </Pressable>
                            </View>
                            <Text className="text-xs text-gray-400 mt-1.5 ml-1">
                                Minimum withdrawal: {CURRENCY_SYMBOL} 100.00
                            </Text>
                        </View>

                        {/* ── Continue Button ── */}
                        <View className="px-1">
                            <Pressable
                                onPress={handleContinue}
                                disabled={!isValid}
                                className={`w-full py-4 rounded-2xl items-center justify-center shadow-sm ${isValid
                                    ? "bg-blue-600 active:bg-blue-700"
                                    : "bg-blue-300"
                                    }`}
                            >
                                <Text className="text-white font-bold text-sm">
                                    Continue
                                </Text>
                            </Pressable>
                        </View>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>

            {/* Dial Code Picker Modal */}
            <Modal
                visible={showDialPicker}
                transparent
                animationType="fade"
                onRequestClose={() => setDialPicker(false)}
            >
                <Pressable
                    className="flex-1 bg-black/40 justify-center px-6"
                    onPress={() => setDialPicker(false)}
                >
                    <View className="bg-white rounded-2xl overflow-hidden">
                        {DIAL_CODES.map((d) => (
                            <Pressable
                                key={d.code}
                                onPress={() => {
                                    setDialCode(d);
                                    setDialPicker(false);
                                }}
                                className="flex-row items-center gap-3 px-4 py-3.5 border-b border-gray-100 active:bg-blue-50"
                            >
                                <Text className="text-xs font-bold text-blue-600">
                                    {d.label}
                                </Text>
                                <Text className="text-sm font-medium text-gray-800">
                                    {d.code}
                                </Text>
                            </Pressable>
                        ))}
                    </View>
                </Pressable>
            </Modal>
        </SafeAreaView>
    );
}
