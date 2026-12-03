import * as ImagePicker from "expo-image-picker";
import { useRouter, type Href } from "expo-router";
import {
    ArrowLeft,
    Camera,
    Image as ImageIcon,
    ScanFace,
    ScanLine,
    ShieldCheck,
    Sun,
    SwitchCamera,
} from "lucide-react-native";
import { useState } from "react";
import { Alert, Image, Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function IdentityVerification() {
    const router = useRouter();
    const [facingMode, setFacingMode] = useState<"user" | "environment">("user");
    const [capturedImage, setCapturedImage] = useState<string | null>(null);

    const handleFlipCamera = () => {
        setFacingMode((prev) => (prev === "user" ? "environment" : "user"));
    };

    const handleCapture = async () => {
        const permission = await ImagePicker.requestCameraPermissionsAsync();
        if (!permission.granted) {
            Alert.alert(
                "Permission required",
                "Please allow camera access to take a verification selfie."
            );
            return;
        }

        const result = await ImagePicker.launchCameraAsync({
            cameraType:
                facingMode === "user"
                    ? ImagePicker.CameraType.front
                    : ImagePicker.CameraType.back,
            allowsEditing: true,
            aspect: [1, 1],
            quality: 0.9,
        });

        if (!result.canceled && result.assets?.[0]?.uri) {
            setCapturedImage(result.assets[0].uri);
        }
    };

    const handleGalleryPick = async () => {
        const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (!permission.granted) {
            Alert.alert(
                "Permission required",
                "Please allow access to your photo library to pick a selfie."
            );
            return;
        }

        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ["images"],
            allowsEditing: true,
            aspect: [1, 1],
            quality: 0.9,
        });

        if (!result.canceled && result.assets?.[0]?.uri) {
            setCapturedImage(result.assets[0].uri);
        }
    };

    const handleAuthorize = () => {
        if (!capturedImage) return;
        router.push("/singleprovider-dashboard/profile/verifications" as Href);
    };

    return (
        <SafeAreaView edges={["top"]} style={{ flex: 1, backgroundColor: "#ffffff" }}>
            {/* ── Header ── */}
            <View className="px-4 py-3 flex-row items-center gap-3">
                <Pressable
                    onPress={() => router.back()}
                    accessibilityLabel="Go back"
                    className="w-9 h-9 items-center justify-center rounded-full active:bg-gray-100"
                >
                    <ArrowLeft size={20} color="#1f2937" />
                </Pressable>
                <Text className="text-base font-bold text-gray-900">
                    Identity Verification
                </Text>
            </View>

            <ScrollView
                style={{ flex: 1 }}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ flexGrow: 1, paddingBottom: 32 }}
            >
                <View className="flex-1 gap-4 px-1">
                    {/* ── Step indicator ── */}
                    <View className="px-2">
                        <Text className="text-xs font-bold text-blue-600 mb-0.5">
                            STEP 2 OF 3
                        </Text>
                        <View className="flex-row items-center justify-between mb-1.5">
                            <Text className="text-sm font-bold text-gray-900">
                                Selfie &amp; Biometric Match
                            </Text>
                            <Text className="text-sm font-semibold text-gray-400">66%</Text>
                        </View>
                        <View className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                            <View
                                className="h-full bg-blue-600 rounded-full"
                                style={{ width: "66%" }}
                            />
                        </View>
                    </View>

                    {/* ── Title ── */}
                    <View className="items-center px-2">
                        <Text className="text-xl font-black text-gray-900 mb-1 text-center">
                            Take a live selfie
                        </Text>
                        <Text className="text-sm text-gray-400 leading-relaxed text-center">
                            Position your face within the circle and ensure you are in a well-lit area without glasses or hats.
                        </Text>
                    </View>

                    {/* ── Camera Viewfinder ── */}
                    <View className="items-center justify-center my-2">
                        <View className="relative w-64 h-64">
                            {/* Outer ring */}
                            <View className="absolute inset-0 rounded-full border-4 border-blue-300" />
                            {/* Dashed inner ring */}
                            <View className="absolute inset-3 rounded-full border-2 border-dashed border-blue-400" />

                            {/* Captured image or placeholder */}
                            <View className="absolute inset-2 rounded-full overflow-hidden bg-gray-100 items-center justify-center">
                                {capturedImage ? (
                                    <Image
                                        source={{ uri: capturedImage }}
                                        accessibilityLabel="Captured selfie"
                                        className="w-full h-full"
                                        resizeMode="cover"
                                    />
                                ) : (
                                    <View className="items-center justify-center p-4 gap-2">
                                        <Camera size={36} color="#9ca3af" />
                                        <Text className="text-xs text-gray-500 text-center">
                                            Tap the camera button below to take a selfie (
                                            {facingMode === "user" ? "Front" : "Back"} camera)
                                        </Text>
                                    </View>
                                )}
                            </View>
                        </View>
                    </View>

                    {/* ── Tips ── */}
                    <View className="flex-row items-center justify-center gap-8">
                        {[
                            { Icon: Sun, label: "GOOD LIGHT" },
                            { Icon: ScanFace, label: "NO GLASSES" },
                            { Icon: ScanLine, label: "STAY STILL" },
                        ].map(({ Icon, label }) => (
                            <View key={label} className="items-center gap-1.5">
                                <View className="w-12 h-12 rounded-full bg-blue-50 items-center justify-center">
                                    <Icon size={22} color="#3b82f6" />
                                </View>
                                <Text className="text-[10px] font-bold text-gray-500 tracking-wide">
                                    {label}
                                </Text>
                            </View>
                        ))}
                    </View>

                    {/* ── Camera Controls ── */}
                    <View className="flex-row items-center justify-center gap-6 mt-1">
                        {/* Gallery */}
                        <Pressable
                            onPress={handleGalleryPick}
                            accessibilityLabel="Pick from gallery"
                            className="w-12 h-12 rounded-full bg-gray-200 active:bg-gray-300 items-center justify-center"
                        >
                            <ImageIcon size={20} color="#4b5563" />
                        </Pressable>

                        {/* Capture / Retake */}
                        <Pressable
                            onPress={handleCapture}
                            accessibilityLabel={capturedImage ? "Retake selfie" : "Take photo"}
                            className="w-16 h-16 rounded-full bg-blue-600 active:bg-blue-700 items-center justify-center shadow-lg"
                        >
                            <Camera size={26} color="#ffffff" />
                        </Pressable>

                        {/* Flip camera */}
                        <Pressable
                            onPress={handleFlipCamera}
                            accessibilityLabel="Flip camera"
                            className="w-12 h-12 rounded-full bg-gray-200 active:bg-gray-300 items-center justify-center"
                        >
                            <SwitchCamera size={20} color="#4b5563" />
                        </Pressable>
                    </View>

                    {/* ── Authorize Button ── */}
                    <View className="mt-auto pt-4 px-2">
                        <Pressable
                            onPress={handleAuthorize}
                            disabled={!capturedImage}
                            className={`w-full py-3.5 rounded-2xl flex-row items-center justify-center gap-2 shadow-sm ${
                                capturedImage
                                    ? "bg-blue-600 active:bg-blue-700"
                                    : "bg-blue-300"
                            }`}
                        >
                            <ShieldCheck size={18} color="#ffffff" />
                            <Text className="text-white font-bold text-sm">
                                Authorize &amp; Match
                            </Text>
                        </Pressable>
                        <Text className="text-[11px] text-gray-400 text-center mt-2 leading-relaxed">
                            By continuing, you agree to let WASHMAN process your biometric data for identity verification purposes.
                        </Text>
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}
