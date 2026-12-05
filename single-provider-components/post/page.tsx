import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";
import { Camera, ChevronRight, Link2, Plus, X } from "lucide-react-native";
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

const CURRENCY_SYMBOL = "XAF";

const SUGGESTED_TAGS = [
    "#StainRemoval",
    "#Suits",
    "#DryCleaning",
    "#EcoFriendly",
    "#LaundryTips",
    "#PremiumCare",
];

interface MediaItem {
    id: number;
    url: string;
}

export default function CreateNewPost() {
    const router = useRouter();
    const [media, setMedia] = useState<MediaItem[]>([
        {
            id: 1,
            url: "https://images.unsplash.com/photo-1604335398980-ededc4b73c10?w=400&q=80",
        },
        {
            id: 2,
            url: "https://images.unsplash.com/photo-1582735689369-4fe89db7114c?w=400&q=80",
        },
    ]);
    const [caption, setCaption] = useState("");
    const [tags, setTags] = useState(["#StainRemoval", "#Suits", "#DryCleaning"]);
    const [tagInput, setTagInput] = useState("");

    const handleAddMedia = async () => {
        if (media.length >= 4) return;
        const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (!permission.granted) {
            Alert.alert(
                "Permission required",
                "Please allow access to your photo library to attach media."
            );
            return;
        }

        const remaining = 4 - media.length;
        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ["images", "videos"],
            allowsMultipleSelection: true,
            selectionLimit: remaining,
            quality: 0.85,
        });

        if (!result.canceled && result.assets?.length) {
            const added = result.assets.slice(0, remaining).map((asset, idx) => ({
                id: Date.now() + idx + Math.random(),
                url: asset.uri,
            }));
            setMedia((prev) => [...prev, ...added]);
        }
    };

    const handleRemoveMedia = (id: number) =>
        setMedia((prev) => prev.filter((m) => m.id !== id));

    const handleRemoveTag = (tag: string) =>
        setTags((prev) => prev.filter((t) => t !== tag));

    const handleAddTag = (tag: string) => {
        if (!tags.includes(tag)) setTags((prev) => [...prev, tag]);
    };

    const handleTagSubmit = () => {
        const trimmed = tagInput.trim();
        if (!trimmed) return;
        const newTag = trimmed.startsWith("#") ? trimmed : `#${trimmed}`;
        if (!tags.includes(newTag)) setTags((prev) => [...prev, newTag]);
        setTagInput("");
    };

    const handlePublish = () => {
        Alert.alert("Published", "Your post has been published to the feed.", [
            { text: "OK", onPress: () => router.back() },
        ]);
    };

    return (
        <SafeAreaView edges={["top"]} style={{ flex: 1, backgroundColor: "#F0F4F8" }}>
            {/* Header */}
            <View className="px-4 py-3 flex-row items-center justify-between bg-white border-b border-gray-100">
                <Pressable
                    onPress={() => router.back()}
                    accessibilityLabel="Close"
                    className="w-9 h-9 items-center justify-center rounded-full active:bg-gray-100"
                >
                    <X size={20} color="#1f2937" />
                </Pressable>
                <Text className="text-base font-bold text-gray-900">Create New Post</Text>
                <Pressable className="active:opacity-70">
                    <Text className="text-sm font-bold text-blue-600">Drafts</Text>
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
                    contentContainerStyle={{ paddingBottom: 48 }}
                >
                    <View className="gap-5 px-1 mt-4">
                        {/* Media Section */}
                        <View className="px-1">
                            <View className="flex-row items-center justify-between mb-3 px-1">
                                <Text className="text-base font-bold text-gray-900">
                                    Media
                                </Text>
                                <Text className="text-xs text-gray-400">
                                    Up to 4 photos or videos
                                </Text>
                            </View>

                            <View className="flex-row flex-wrap gap-2">
                                {/* Add media button */}
                                {media.length < 4 && (
                                    <Pressable
                                        onPress={handleAddMedia}
                                        className="w-[48%] aspect-square rounded-2xl border-2 border-dashed border-blue-200 bg-blue-50 items-center justify-center gap-2 active:bg-blue-100"
                                    >
                                        <View className="w-10 h-10 rounded-full bg-blue-100 items-center justify-center">
                                            <Camera size={20} color="#3b82f6" />
                                        </View>
                                        <Text className="text-xs font-bold text-blue-500 tracking-wide">
                                            ADD MEDIA
                                        </Text>
                                    </Pressable>
                                )}

                                {/* Media previews */}
                                {media.map((m) => (
                                    <View
                                        key={m.id}
                                        className="relative w-[48%] aspect-square rounded-2xl overflow-hidden bg-gray-200"
                                    >
                                        <Image
                                            source={{ uri: m.url }}
                                            accessibilityLabel="Post media"
                                            className="w-full h-full"
                                            resizeMode="cover"
                                        />
                                        <Pressable
                                            onPress={() => handleRemoveMedia(m.id)}
                                            accessibilityLabel="Remove media"
                                            className="absolute top-2 right-2 w-7 h-7 rounded-full bg-black/70 items-center justify-center active:bg-black"
                                        >
                                            <X size={13} color="#ffffff" />
                                        </Pressable>
                                    </View>
                                ))}
                            </View>
                        </View>

                        {/* Caption & Description */}
                        <View className="gap-1.5 px-1">
                            <Text className="text-base font-bold text-gray-900 px-1">
                                Caption &amp; Description
                            </Text>
                            <TextInput
                                value={caption}
                                onChangeText={setCaption}
                                placeholder="Tell your customers about this work..."
                                placeholderTextColor="#d1d5db"
                                multiline
                                numberOfLines={4}
                                textAlignVertical="top"
                                className="w-full px-4 py-3 rounded-2xl border border-gray-200 bg-white text-sm text-gray-900 min-h-[100px]"
                            />
                        </View>

                        {/* Add Tags */}
                        <View className="gap-2 px-1">
                            <View className="flex-row items-center justify-between px-1">
                                <Text className="text-base font-bold text-gray-900">
                                    Add Tags
                                </Text>
                                <Pressable
                                    onPress={() => {
                                        const newTag = `#NewTag${tags.length + 1}`;
                                        handleAddTag(newTag);
                                    }}
                                    accessibilityLabel="Add tag"
                                    className="w-7 h-7 rounded-full border border-gray-300 items-center justify-center active:bg-gray-100"
                                >
                                    <Plus size={14} color="#6b7280" />
                                </Pressable>
                            </View>

                            <View className="flex-row flex-wrap gap-2">
                                {tags.map((tag) => (
                                    <View
                                        key={tag}
                                        className="flex-row items-center gap-1 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-100"
                                    >
                                        <Text className="text-xs font-semibold text-blue-600">
                                            {tag}
                                        </Text>
                                        <Pressable
                                            onPress={() => handleRemoveTag(tag)}
                                            accessibilityLabel={`Remove ${tag}`}
                                        >
                                            <X size={11} color="#2563eb" />
                                        </Pressable>
                                    </View>
                                ))}

                                {/* Suggested tags not yet added */}
                                {SUGGESTED_TAGS.filter((t) => !tags.includes(t))
                                    .slice(0, 2)
                                    .map((tag) => (
                                        <Pressable
                                            key={tag}
                                            onPress={() => handleAddTag(tag)}
                                            className="px-3 py-1.5 rounded-full bg-white border border-gray-200 active:border-blue-300"
                                        >
                                            <Text className="text-xs font-semibold text-gray-500">
                                                {tag}
                                            </Text>
                                        </Pressable>
                                    ))}
                            </View>

                            {/* Tag input */}
                            <TextInput
                                value={tagInput}
                                onChangeText={setTagInput}
                                onSubmitEditing={handleTagSubmit}
                                returnKeyType="done"
                                placeholder="Type a tag and press Enter..."
                                placeholderTextColor="#d1d5db"
                                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm text-gray-900"
                            />
                        </View>

                        {/* Link Service */}
                        <View className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden mx-1">
                            <View className="flex-row items-center justify-between px-4 py-3 border-b border-gray-50">
                                <View className="flex-row items-center gap-2">
                                    <Link2 size={16} color="#3b82f6" />
                                    <Text className="text-sm font-bold text-gray-900">
                                        Link Service
                                    </Text>
                                </View>
                                <Pressable className="active:opacity-70">
                                    <Text className="text-xs font-bold text-blue-600">
                                        CHANGE
                                    </Text>
                                </Pressable>
                            </View>
                            <View className="flex-row items-center justify-between px-4 py-3">
                                <View className="flex-row items-center gap-3 flex-1 pr-2">
                                    <View className="w-10 h-10 rounded-xl bg-gray-100 overflow-hidden">
                                        <Image
                                            source={{
                                                uri: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&q=80",
                                            }}
                                            accessibilityLabel="Service"
                                            className="w-full h-full"
                                            resizeMode="cover"
                                        />
                                    </View>
                                    <View className="flex-1">
                                        <Text className="text-sm font-bold text-gray-900">
                                            Premium Suit Cleaning
                                        </Text>
                                        <Text className="text-xs text-gray-400">
                                            Starting from {CURRENCY_SYMBOL} 25.00
                                        </Text>
                                    </View>
                                </View>
                                <ChevronRight size={16} color="#d1d5db" />
                            </View>
                        </View>

                        {/* Publish Button */}
                        <View className="px-1">
                            <Pressable
                                onPress={handlePublish}
                                className="w-full py-3.5 rounded-2xl bg-blue-600 active:bg-blue-700 items-center justify-center shadow-sm"
                            >
                                <Text className="text-white font-bold text-sm">
                                    Publish to Feed
                                </Text>
                            </Pressable>
                            <Text className="text-[11px] text-gray-400 text-center mt-2">
                                By publishing, you agree to Washman&apos;s Provider Guidelines
                            </Text>
                        </View>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}
