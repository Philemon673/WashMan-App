import * as ImagePicker from "expo-image-picker";
import { useRouter, type Href } from "expo-router";
import {
    ArrowLeft,
    Camera,
    CheckCircle2,
    ChevronRight,
    ShieldCheck,
    Upload,
    X,
} from "lucide-react-native";
import { useState } from "react";
import {
    Alert,
    Image,
    KeyboardAvoidingView,
    Platform,
    Pressable,
    ScrollView,
    Text,
    TextInput,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const ID_TYPES = [
    { id: "cni", label: "National ID Card (CNI)", desc: "Standard Cameroon National ID" },
    { id: "passport", label: "International Passport", desc: "Biometric travel document" },
    { id: "license", label: "Driver's License", desc: "Valid government-issued license" },
];

export default function GovernmentIDVerificationPage() {
    const router = useRouter();
    const [idType, setIdType] = useState("cni");
    const [idNumber, setIdNumber] = useState("");
    const [fullName, setFullName] = useState("");
    const [frontImage, setFrontImage] = useState<string | null>(null);
    const [backImage, setBackImage] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const pickIdImage = async (side: "front" | "back") => {
        const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (!permission.granted) {
            Alert.alert(
                "Permission required",
                "Please allow access to your photo library to upload your ID."
            );
            return;
        }

        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ["images"],
            allowsEditing: true,
            aspect: [16, 10],
            quality: 0.85,
        });

        if (!result.canceled && result.assets?.[0]?.uri) {
            const uri = result.assets[0].uri;
            if (side === "front") setFrontImage(uri);
            else setBackImage(uri);
        }
    };

    const canSubmit =
        idNumber.trim().length >= 4 &&
        Boolean(frontImage) &&
        (idType === "passport" || Boolean(backImage));

    const handleSubmit = () => {
        if (!canSubmit || isSubmitting || isSubmitted) return;
        setIsSubmitting(true);
        setTimeout(() => {
            setIsSubmitting(false);
            setIsSubmitted(true);
            setTimeout(() => {
                router.push("/singleprovider-dashboard/profile/verifications" as Href);
            }, 1200);
        }, 800);
    };

    return (
        <SafeAreaView edges={["top"]} style={{ flex: 1, backgroundColor: "#f0f4f8" }}>
            {/* Header */}
            <View className="px-4 py-3 flex-row items-center justify-between bg-white border-b border-gray-100">
                <Pressable
                    onPress={() => router.back()}
                    accessibilityLabel="Go back"
                    className="w-9 h-9 items-center justify-center rounded-full active:bg-gray-100"
                >
                    <ArrowLeft size={20} color="#1f2937" />
                </Pressable>
                <Text className="text-base font-bold text-gray-900">Government ID</Text>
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
                    <View className="px-1 mt-5 gap-6">
                        {/* Step Indicator */}
                        <View className="px-2">
                            <View className="flex-row items-center justify-between mb-1.5">
                                <Text className="text-sm font-bold text-gray-900">
                                    Identity Document
                                </Text>
                                <Text className="text-sm font-bold text-blue-600">
                                    Step 1 of 3
                                </Text>
                            </View>
                            <View className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                                <View
                                    className="h-full bg-blue-600 rounded-full"
                                    style={{ width: "33%" }}
                                />
                            </View>
                        </View>

                        {/* Title */}
                        <View className="px-2">
                            <Text className="text-2xl font-black text-gray-900 mb-1">
                                Upload Government ID
                            </Text>
                            <Text className="text-sm text-gray-500 leading-relaxed">
                                To build trust with customers and enable payouts, upload a clear photo of your official government ID.
                            </Text>
                        </View>

                        {/* 1. ID Type Selector */}
                        <View className="gap-2 px-1">
                            <Text className="text-xs font-black uppercase tracking-wider text-gray-500 px-1">
                                Document Type
                            </Text>
                            <View className="gap-2.5">
                                {ID_TYPES.map((type) => {
                                    const active = idType === type.id;
                                    return (
                                        <Pressable
                                            key={type.id}
                                            onPress={() => setIdType(type.id)}
                                            className={`p-3.5 rounded-2xl border ${
                                                active
                                                    ? "border-blue-600 bg-blue-50/60 shadow-sm"
                                                    : "border-gray-200 bg-white active:border-gray-300"
                                            }`}
                                        >
                                            <Text className="text-xs font-bold text-gray-900">
                                                {type.label}
                                            </Text>
                                            <Text className="text-[11px] text-gray-500 mt-0.5">
                                                {type.desc}
                                            </Text>
                                        </Pressable>
                                    );
                                })}
                            </View>
                        </View>

                        {/* 2. Document Details */}
                        <View className="gap-4 px-1">
                            <View className="gap-1.5">
                                <Text className="text-xs font-semibold text-gray-700 px-1">
                                    Full Name on Document
                                </Text>
                                <TextInput
                                    placeholder="e.g. John Fru Doe"
                                    placeholderTextColor="#d1d5db"
                                    value={fullName}
                                    onChangeText={setFullName}
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm text-gray-900"
                                />
                            </View>

                            <View className="gap-1.5">
                                <Text className="text-xs font-semibold text-gray-700 px-1">
                                    Document Identification Number
                                </Text>
                                <TextInput
                                    placeholder="e.g. 119827364"
                                    placeholderTextColor="#d1d5db"
                                    value={idNumber}
                                    onChangeText={setIdNumber}
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm text-gray-900"
                                />
                            </View>
                        </View>

                        {/* 3. Photo Uploads (Front & Back) */}
                        <View className="gap-4 px-1">
                            {/* Front Side */}
                            <View className="gap-1.5">
                                <Text className="text-xs font-semibold text-gray-700 px-1">
                                    Front of ID Document
                                </Text>

                                {frontImage ? (
                                    <View className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-gray-200 bg-white shadow-sm">
                                        <Image
                                            source={{ uri: frontImage }}
                                            accessibilityLabel="Front of ID"
                                            className="w-full h-full"
                                            resizeMode="cover"
                                        />
                                        <Pressable
                                            onPress={() => setFrontImage(null)}
                                            accessibilityLabel="Remove front image"
                                            className="absolute top-2 right-2 w-7 h-7 rounded-full bg-black/60 items-center justify-center active:bg-black"
                                        >
                                            <X size={14} color="#ffffff" />
                                        </Pressable>
                                        <View className="absolute bottom-2 left-2 px-2 py-0.5 rounded-md bg-emerald-600/90">
                                            <Text className="text-white text-[10px] font-bold">
                                                Front Side Ready
                                            </Text>
                                        </View>
                                    </View>
                                ) : (
                                    <Pressable
                                        onPress={() => pickIdImage("front")}
                                        className="aspect-[16/10] rounded-2xl border-2 border-dashed border-gray-300 bg-white active:border-blue-400 active:bg-blue-50/30 items-center justify-center gap-2 p-4"
                                    >
                                        <View className="w-10 h-10 rounded-full bg-blue-50 items-center justify-center">
                                            <Camera size={20} color="#2563eb" />
                                        </View>
                                        <View className="items-center">
                                            <Text className="text-xs font-bold text-gray-900">
                                                Upload Front Side
                                            </Text>
                                            <Text className="text-[11px] text-gray-400 mt-0.5">
                                                JPG or PNG • Max 10MB
                                            </Text>
                                        </View>
                                    </Pressable>
                                )}
                            </View>

                            {/* Back Side (optional for passport) */}
                            <View className="gap-1.5">
                                <Text className="text-xs font-semibold text-gray-700 px-1">
                                    {idType === "passport"
                                        ? "Back Cover / Page (Optional)"
                                        : "Back of ID Document"}
                                </Text>

                                {backImage ? (
                                    <View className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-gray-200 bg-white shadow-sm">
                                        <Image
                                            source={{ uri: backImage }}
                                            accessibilityLabel="Back of ID"
                                            className="w-full h-full"
                                            resizeMode="cover"
                                        />
                                        <Pressable
                                            onPress={() => setBackImage(null)}
                                            accessibilityLabel="Remove back image"
                                            className="absolute top-2 right-2 w-7 h-7 rounded-full bg-black/60 items-center justify-center active:bg-black"
                                        >
                                            <X size={14} color="#ffffff" />
                                        </Pressable>
                                        <View className="absolute bottom-2 left-2 px-2 py-0.5 rounded-md bg-emerald-600/90">
                                            <Text className="text-white text-[10px] font-bold">
                                                Back Side Ready
                                            </Text>
                                        </View>
                                    </View>
                                ) : (
                                    <Pressable
                                        onPress={() => pickIdImage("back")}
                                        className="aspect-[16/10] rounded-2xl border-2 border-dashed border-gray-300 bg-white active:border-blue-400 active:bg-blue-50/30 items-center justify-center gap-2 p-4"
                                    >
                                        <View className="w-10 h-10 rounded-full bg-blue-50 items-center justify-center">
                                            <Upload size={20} color="#2563eb" />
                                        </View>
                                        <View className="items-center">
                                            <Text className="text-xs font-bold text-gray-900">
                                                Upload Back Side
                                            </Text>
                                            <Text className="text-[11px] text-gray-400 mt-0.5">
                                                Barcode &amp; details visible
                                            </Text>
                                        </View>
                                    </Pressable>
                                )}
                            </View>
                        </View>

                        {/* Guidelines */}
                        <View className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm gap-2 mx-1">
                            <View className="flex-row items-center gap-1.5">
                                <ShieldCheck size={16} color="#2563eb" />
                                <Text className="text-xs font-bold text-gray-900">
                                    Photo Quality Requirements
                                </Text>
                            </View>
                            <View className="gap-1 pl-1">
                                <Text className="text-xs text-gray-500">
                                    • Document must be currently valid (not expired).
                                </Text>
                                <Text className="text-xs text-gray-500">
                                    • All 4 corners of the card must be visible with no fingers covering text.
                                </Text>
                                <Text className="text-xs text-gray-500">
                                    • Avoid heavy glare, dark shadows, or blurry camera focus.
                                </Text>
                            </View>
                        </View>

                        {/* Success Alert if submitted */}
                        {isSubmitted && (
                            <View className="p-4 mx-1 rounded-2xl bg-emerald-50 border border-emerald-200 flex-row items-center gap-3">
                                <CheckCircle2 size={24} color="#059669" />
                                <View className="flex-1">
                                    <Text className="text-sm font-bold text-emerald-800">
                                        Government ID Uploaded Successfully!
                                    </Text>
                                    <Text className="text-xs text-emerald-700">
                                        Returning to verification center...
                                    </Text>
                                </View>
                            </View>
                        )}

                        {/* Submit Button */}
                        <View className="px-1">
                            <Pressable
                                onPress={handleSubmit}
                                disabled={!canSubmit || isSubmitting || isSubmitted}
                                className={`w-full py-4 rounded-2xl flex-row items-center justify-center gap-2 shadow-md ${
                                    canSubmit && !isSubmitting && !isSubmitted
                                        ? "bg-blue-600 active:scale-[0.98]"
                                        : "bg-gray-200 shadow-none"
                                }`}
                            >
                                <Text
                                    className={`font-bold text-[15px] ${
                                        canSubmit && !isSubmitting && !isSubmitted
                                            ? "text-white"
                                            : "text-gray-400"
                                    }`}
                                >
                                    {isSubmitting
                                        ? "Encrypting & Uploading..."
                                        : isSubmitted
                                        ? "Verified"
                                        : "Submit for Verification"}
                                </Text>
                                {!isSubmitting && !isSubmitted && (
                                    <ChevronRight
                                        size={18}
                                        strokeWidth={2.5}
                                        color={canSubmit ? "#ffffff" : "#9ca3af"}
                                    />
                                )}
                            </Pressable>
                        </View>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}
