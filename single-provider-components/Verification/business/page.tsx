import { useRouter } from "expo-router";
import { ArrowLeft, Crosshair, Lock, Plus, ShieldCheck } from "lucide-react-native";
import { useEffect, useRef, useState } from "react";
import {
    KeyboardAvoidingView,
    NativeSyntheticEvent,
    Platform,
    Pressable,
    ScrollView,
    Text,
    TextInput,
    TextInputKeyPressEventData,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Svg, { Defs, Path, Pattern, Rect } from "react-native-svg";

export default function KYCVerification() {
    const router = useRouter();
    const [regNumber, setRegNumber] = useState("");
    const [address, setAddress] = useState("");
    const [phone, setPhone] = useState("555-674");
    const [otp, setOtp] = useState(["", "", "", "", "", ""]);
    const [countdown, setCountdown] = useState(45);
    const [counting, setCounting] = useState(false);
    const otpRefs = useRef<(TextInput | null)[]>([]);
    const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

    const handleSendOtp = () => {
        if (timerRef.current) clearInterval(timerRef.current);
        setCounting(true);
        setCountdown(45);
    };

    useEffect(() => {
        if (counting) {
            timerRef.current = setInterval(() => {
                setCountdown((prev) => {
                    if (prev <= 1) {
                        if (timerRef.current) clearInterval(timerRef.current);
                        setCounting(false);
                        return 0;
                    }
                    return prev - 1;
                });
            }, 1000);
        }
        return () => {
            if (timerRef.current) clearInterval(timerRef.current);
        };
    }, [counting]);

    const handleOtpChange = (value: string, index: number) => {
        if (!/^\d?$/.test(value)) return;
        const updated = [...otp];
        updated[index] = value;
        setOtp(updated);
        if (value && index < 5) otpRefs.current[index + 1]?.focus();
    };

    const handleOtpKeyPress = (
        e: NativeSyntheticEvent<TextInputKeyPressEventData>,
        index: number
    ) => {
        if (e.nativeEvent.key === "Backspace" && !otp[index] && index > 0) {
            otpRefs.current[index - 1]?.focus();
        }
    };

    return (
        <SafeAreaView edges={["top"]} style={{ flex: 1, backgroundColor: "#f0f4f8" }}>
            {/* Header */}
            <View className="px-4 pt-3 pb-3 flex-row items-center justify-between bg-[#f0f4f8]">
                <Pressable
                    onPress={() => router.back()}
                    accessibilityLabel="Go back"
                    className="w-9 h-9 items-center justify-center rounded-full active:bg-white/60"
                >
                    <ArrowLeft size={20} color="#1f2937" />
                </Pressable>
                <Text className="text-base font-bold text-gray-900">
                    Business Verification
                </Text>
                <View className="w-9" />
            </View>

            <KeyboardAvoidingView
                behavior={Platform.OS === "ios" ? "padding" : "height"}
                style={{ flex: 1 }}
            >
                <ScrollView
                    style={{ flex: 1 }}
                    showsVerticalScrollIndicator={false}
                    keyboardShouldPersistTaps="handled"
                    contentContainerStyle={{ paddingBottom: 48 }}
                >
                    <View className="px-1 gap-5 mt-2">
                        {/* Step indicator */}
                        <View className="px-2">
                            <View className="flex-row items-center justify-between mb-1.5">
                                <Text className="text-sm font-bold text-gray-900">
                                    Business &amp; Address Details
                                </Text>
                                <Text className="text-sm font-bold text-blue-600">
                                    Step 3 of 4
                                </Text>
                            </View>
                            <View className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                                <View
                                    className="h-full bg-blue-600 rounded-full"
                                    style={{ width: "75%" }}
                                />
                            </View>
                        </View>

                        {/* Title */}
                        <View className="px-2">
                            <Text className="text-2xl font-black text-gray-900 mb-1">
                                Register your business
                            </Text>
                            <Text className="text-sm text-gray-400">
                                Please provide accurate information for verification purposes.
                            </Text>
                        </View>

                        {/* Business Registration Number */}
                        <View className="gap-1.5 px-1">
                            <Text className="text-sm font-semibold text-gray-700">
                                Business Registration Number (Optional)
                            </Text>
                            <TextInput
                                value={regNumber}
                                onChangeText={setRegNumber}
                                placeholder="e.g. 12345678-000"
                                placeholderTextColor="#d1d5db"
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm text-gray-900"
                            />
                        </View>

                        {/* Shop/Office Address */}
                        <View className="gap-1.5 px-1">
                            <Text className="text-sm font-semibold text-gray-700">
                                Shop/Office Address
                            </Text>
                            <TextInput
                                value={address}
                                onChangeText={setAddress}
                                placeholder="Enter full street address, building name, and unit number"
                                placeholderTextColor="#d1d5db"
                                multiline
                                numberOfLines={3}
                                textAlignVertical="top"
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm text-gray-900 min-h-[84px]"
                            />
                        </View>

                        {/* Pin on Map */}
                        <View className="gap-1.5 px-1">
                            <Text className="text-sm font-semibold text-gray-700">
                                Pin on Map
                            </Text>
                            <View className="relative w-full h-44 rounded-2xl overflow-hidden border border-gray-200 bg-[#e8efd8] items-center justify-center">
                                {/* Fake map grid */}
                                <Svg
                                    width="100%"
                                    height="100%"
                                    style={{ position: "absolute", inset: 0, opacity: 0.3 }}
                                >
                                    <Defs>
                                        <Pattern
                                            id="grid"
                                            width="30"
                                            height="30"
                                            patternUnits="userSpaceOnUse"
                                        >
                                            <Path
                                                d="M 30 0 L 0 0 0 30"
                                                fill="none"
                                                stroke="#9aad6e"
                                                strokeWidth="0.5"
                                            />
                                        </Pattern>
                                    </Defs>
                                    <Rect width="100%" height="100%" fill="url(#grid)" />
                                </Svg>

                                {/* Fake road lines */}
                                <Svg
                                    width="100%"
                                    height="100%"
                                    viewBox="0 0 300 180"
                                    preserveAspectRatio="none"
                                    style={{ position: "absolute", inset: 0 }}
                                >
                                    <Path
                                        d="M 0 80 Q 150 60 300 90"
                                        stroke="white"
                                        strokeWidth="8"
                                        fill="none"
                                        opacity={0.8}
                                    />
                                    <Path
                                        d="M 100 0 Q 110 90 120 180"
                                        stroke="white"
                                        strokeWidth="6"
                                        fill="none"
                                        opacity={0.8}
                                    />
                                    <Path
                                        d="M 0 130 Q 200 120 300 140"
                                        stroke="white"
                                        strokeWidth="5"
                                        fill="none"
                                        opacity={0.6}
                                    />
                                </Svg>

                                {/* Pin */}
                                <View className="items-center -mt-4">
                                    <View className="w-10 h-10 rounded-full bg-blue-600 items-center justify-center shadow-lg border-2 border-white">
                                        <Plus size={18} color="#ffffff" />
                                    </View>
                                    <View className="w-2 h-2 rounded-full bg-blue-600 mt-0.5" />
                                </View>

                                {/* Recenter Pressable */}
                                <Pressable className="absolute bottom-3 right-3 flex-row items-center gap-1.5 px-3 py-1.5 bg-white rounded-xl shadow active:bg-gray-50">
                                    <Crosshair size={13} color="#6b7280" />
                                    <Text className="text-xs font-semibold text-gray-700">
                                        Recenter
                                    </Text>
                                </Pressable>
                            </View>
                        </View>

                        {/* Phone Verification */}
                        <View className="bg-blue-50 rounded-2xl p-4 gap-3 border border-blue-100">
                            <View className="flex-row items-center gap-3">
                                <View className="w-9 h-9 rounded-xl bg-blue-100 items-center justify-center">
                                    <ShieldCheck size={18} color="#2563eb" />
                                </View>
                                <View>
                                    <Text className="text-sm font-bold text-gray-900">
                                        Phone Verification
                                    </Text>
                                    <Text className="text-xs text-gray-400">
                                        Verify your primary contact number
                                    </Text>
                                </View>
                            </View>

                            {/* Phone input + Send OTP */}
                            <View className="flex-row gap-2">
                                <View className="flex-1 flex-row items-center gap-2 px-3 py-2 bg-white rounded-xl border border-gray-200">
                                    <Text className="text-sm font-semibold text-gray-500">
                                        +237
                                    </Text>
                                    <View className="w-px h-4 bg-gray-200" />
                                    <TextInput
                                        keyboardType="phone-pad"
                                        value={phone}
                                        onChangeText={setPhone}
                                        className="flex-1 text-sm text-gray-800 py-0.5"
                                    />
                                </View>
                                <Pressable
                                    onPress={handleSendOtp}
                                    className="px-3.5 py-2.5 rounded-xl bg-blue-600 active:bg-blue-700 items-center justify-center"
                                >
                                    <Text className="text-white text-xs font-bold">
                                        Send OTP
                                    </Text>
                                </Pressable>
                            </View>

                            {/* OTP boxes */}
                            <View>
                                <Text className="text-xs font-semibold text-gray-600 mb-2">
                                    Enter 6-digit code
                                </Text>
                                <View className="flex-row gap-2">
                                    {otp.map((digit, i) => (
                                        <TextInput
                                            key={i}
                                            ref={(el) => {
                                                otpRefs.current[i] = el;
                                            }}
                                            keyboardType="number-pad"
                                            maxLength={1}
                                            value={digit}
                                            onChangeText={(val) => handleOtpChange(val, i)}
                                            onKeyPress={(e) => handleOtpKeyPress(e, i)}
                                            className="flex-1 aspect-square text-center text-base font-bold bg-white border border-gray-200 rounded-xl text-gray-800"
                                        />
                                    ))}
                                </View>
                                <View className="flex-row items-center mt-2">
                                    <Text className="text-xs text-gray-400">
                                        Didn&apos;t receive code?{" "}
                                    </Text>
                                    {counting ? (
                                        <Text className="text-xs text-blue-600 font-semibold">
                                            Resend in 0:{countdown.toString().padStart(2, "0")}
                                        </Text>
                                    ) : (
                                        <Pressable onPress={handleSendOtp}>
                                            <Text className="text-xs text-blue-600 font-semibold">
                                                Resend now
                                            </Text>
                                        </Pressable>
                                    )}
                                </View>
                            </View>
                        </View>

                        {/* Next Step */}
                        <Pressable className="w-full py-3.5 rounded-2xl bg-blue-600 active:bg-blue-700 flex-row items-center justify-center gap-2 shadow-sm">
                            <Text className="text-white font-bold text-sm">
                                Next Step →
                            </Text>
                        </Pressable>

                        {/* Save as Draft */}
                        <Pressable className="w-full py-3.5 rounded-2xl bg-white border border-gray-200 active:bg-gray-50 items-center justify-center">
                            <Text className="text-gray-500 font-semibold text-sm">
                                Save as Draft
                            </Text>
                        </Pressable>

                        {/* Footer */}
                        <View className="flex-row items-center justify-center gap-2 pb-2">
                            <Lock size={12} color="#9ca3af" />
                            <Text className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                                End-to-End Encrypted Verification
                            </Text>
                        </View>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}
