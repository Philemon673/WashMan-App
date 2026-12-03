import * as ImagePicker from "expo-image-picker";
import {
    Briefcase,
    Camera,
    Check,
    FileText,
    MapPin,
    Upload,
    User,
    X,
} from "lucide-react-native";
import React, { useEffect, useState } from "react";
import {
    Alert,
    Image,
    KeyboardAvoidingView,
    Modal,
    Platform,
    Pressable,
    ScrollView,
    Text,
    TextInput,
    View,
} from "react-native";

export interface ProfileFormData {
    cover?: string;
    avatar?: string;
    name?: string;
    title?: string;
    experience?: string;
    location?: string;
    about?: string;
}

interface EditProfileModalProps {
    visible: boolean;
    onClose: () => void;
    initialData: ProfileFormData;
    onSave: (updated: ProfileFormData) => void;
}

export default function EditProfileModal({
    visible,
    onClose,
    initialData,
    onSave,
}: EditProfileModalProps) {
    const [form, setForm] = useState<ProfileFormData>(initialData);

    useEffect(() => {
        if (visible) {
            setForm(initialData);
        }
    }, [visible, initialData]);

    const updateField = (key: keyof ProfileFormData, value: string) => {
        setForm((prev) => ({ ...prev, [key]: value }));
    };

    const pickImage = async (target: "avatar" | "cover") => {
        const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (!permission.granted) {
            Alert.alert(
                "Permission required",
                "Please allow access to your photo library to upload an image."
            );
            return;
        }

        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ["images"],
            allowsEditing: true,
            aspect: target === "avatar" ? [1, 1] : [16, 9],
            quality: 0.85,
        });

        if (!result.canceled && result.assets?.[0]?.uri) {
            updateField(target, result.assets[0].uri);
        }
    };

    const handleSave = () => {
        onSave({
            ...form,
            name: form.name?.trim() || initialData.name,
            title: form.title?.trim() || initialData.title,
            experience: form.experience?.trim() || initialData.experience,
            location: form.location?.trim() || initialData.location,
            about: form.about?.trim() ?? "",
            avatar: form.avatar?.trim() || initialData.avatar,
            cover: form.cover?.trim() || initialData.cover,
        });
    };

    return (
        <Modal
            visible={visible}
            transparent
            animationType="slide"
            onRequestClose={onClose}
        >
            <KeyboardAvoidingView
                behavior={Platform.OS === "ios" ? "padding" : "height"}
                className="flex-1 justify-end bg-black/50"
            >
                <Pressable className="flex-1" onPress={onClose} />

                <View className="bg-white rounded-t-3xl max-h-[90%] overflow-hidden">
                    {/* Header */}
                    <View className="flex-row items-center justify-between px-5 py-4 border-b border-gray-100">
                        <View>
                            <Text className="text-[18px] font-black text-gray-900">
                                Edit Profile
                            </Text>
                            <Text className="text-[12px] text-gray-400">
                                Update your public provider details
                            </Text>
                        </View>

                        <Pressable
                            onPress={onClose}
                            accessibilityLabel="Close edit profile modal"
                            className="w-9 h-9 rounded-full bg-gray-100 items-center justify-center active:opacity-70"
                        >
                            <X size={18} color="#4B5563" />
                        </Pressable>
                    </View>

                    {/* Form */}
                    <ScrollView
                        className="px-5 pt-4"
                        contentContainerStyle={{ paddingBottom: 24 }}
                        keyboardShouldPersistTaps="handled"
                        showsVerticalScrollIndicator={false}
                    >
                        {/* Avatar & Cover Preview with Tap-to-Upload */}
                        <View className="mb-5 rounded-2xl overflow-hidden border border-gray-100 bg-gray-50">
                            <Pressable
                                onPress={() => pickImage("cover")}
                                accessibilityLabel="Change banner image"
                                className="relative active:opacity-90"
                            >
                                <Image
                                    source={{
                                        uri:
                                            form.cover ||
                                            "https://images.unsplash.com/photo-1545173168-9f1947eebb7f?w=600&q=80",
                                    }}
                                    className="w-full h-28"
                                    resizeMode="cover"
                                />
                                <View className="absolute right-2.5 bottom-2.5 flex-row items-center gap-1.5 bg-black/60 px-2.5 py-1.5 rounded-full">
                                    <Camera size={13} color="#fff" />
                                    <Text className="text-[11px] font-semibold text-white">
                                        Change Banner
                                    </Text>
                                </View>
                            </Pressable>

                            <View className="px-4 pb-3 flex-row items-center gap-3">
                                <Pressable
                                    onPress={() => pickImage("avatar")}
                                    accessibilityLabel="Change profile photo"
                                    className="relative -mt-8 active:opacity-90"
                                >
                                    <Image
                                        source={{
                                            uri:
                                                form.avatar ||
                                                "https://images.unsplash.com/photo-1564564321837-a57b7070ac4f?w=100&q=80",
                                        }}
                                        className="w-16 h-16 rounded-xl border-2 border-white bg-white"
                                        resizeMode="cover"
                                    />
                                    <View className="absolute -right-1 -bottom-1 w-6 h-6 rounded-full bg-[#345ee8] border-2 border-white items-center justify-center">
                                        <Camera size={11} color="#fff" />
                                    </View>
                                </Pressable>

                                <View className="flex-1 pt-1">
                                    <Text className="text-[14px] font-bold text-gray-900" numberOfLines={1}>
                                        {form.name || "Washman John"}
                                    </Text>
                                    <Text className="text-[12px] text-gray-400" numberOfLines={1}>
                                        {form.title || "Owner & Master Cleaner"}
                                    </Text>
                                </View>
                            </View>
                        </View>

                        {/* Device Image Upload Buttons */}
                        <View className="flex-row gap-3 mb-4">
                            <Pressable
                                onPress={() => pickImage("avatar")}
                                className="flex-1 flex-row items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-blue-50 border border-blue-100 active:opacity-80"
                            >
                                <Upload size={14} color="#2563EB" />
                                <Text className="text-[12px] font-bold text-blue-600">
                                    Profile Photo
                                </Text>
                            </Pressable>

                            <Pressable
                                onPress={() => pickImage("cover")}
                                className="flex-1 flex-row items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-blue-50 border border-blue-100 active:opacity-80"
                            >
                                <Upload size={14} color="#2563EB" />
                                <Text className="text-[12px] font-bold text-blue-600">
                                    Banner Image
                                </Text>
                            </Pressable>
                        </View>

                        {/* Display Name */}
                        <View className="mb-4">
                            <Text className="text-[12px] font-bold text-gray-700 mb-1.5">
                                Business / Display Name
                            </Text>
                            <View className="flex-row items-center gap-2.5 bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5">
                                <User size={16} color="#9CA3AF" />
                                <TextInput
                                    value={form.name}
                                    onChangeText={(v) => updateField("name", v)}
                                    placeholder="Washman John"
                                    placeholderTextColor="#9CA3AF"
                                    className="flex-1 text-[14px] text-gray-900"
                                />
                            </View>
                        </View>

                        {/* Role / Title */}
                        <View className="mb-4">
                            <Text className="text-[12px] font-bold text-gray-700 mb-1.5">
                                Role / Title
                            </Text>
                            <View className="flex-row items-center gap-2.5 bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5">
                                <Briefcase size={16} color="#9CA3AF" />
                                <TextInput
                                    value={form.title}
                                    onChangeText={(v) => updateField("title", v)}
                                    placeholder="Owner & Master Cleaner"
                                    placeholderTextColor="#9CA3AF"
                                    className="flex-1 text-[14px] text-gray-900"
                                />
                            </View>
                        </View>

                        {/* Experience & Location */}
                        <View className="flex-row gap-3 mb-4">
                            <View className="flex-1">
                                <Text className="text-[12px] font-bold text-gray-700 mb-1.5">
                                    Experience
                                </Text>
                                <View className="flex-row items-center gap-2 bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5">
                                    <Briefcase size={15} color="#9CA3AF" />
                                    <TextInput
                                        value={form.experience}
                                        onChangeText={(v) => updateField("experience", v)}
                                        placeholder="8 Years Exp."
                                        placeholderTextColor="#9CA3AF"
                                        className="flex-1 text-[13px] text-gray-900"
                                    />
                                </View>
                            </View>

                            <View className="flex-1">
                                <Text className="text-[12px] font-bold text-gray-700 mb-1.5">
                                    Location
                                </Text>
                                <View className="flex-row items-center gap-2 bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5">
                                    <MapPin size={15} color="#9CA3AF" />
                                    <TextInput
                                        value={form.location}
                                        onChangeText={(v) => updateField("location", v)}
                                        placeholder="Douala, Bonaberi"
                                        placeholderTextColor="#9CA3AF"
                                        className="flex-1 text-[13px] text-gray-900"
                                    />
                                </View>
                            </View>
                        </View>

                        {/* About */}
                        <View className="mb-2">
                            <Text className="text-[12px] font-bold text-gray-700 mb-1.5">
                                About
                            </Text>
                            <View className="flex-row items-start gap-2.5 bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5">
                                <FileText size={16} color="#9CA3AF" style={{ marginTop: 2 }} />
                                <TextInput
                                    value={form.about}
                                    onChangeText={(v) => updateField("about", v)}
                                    placeholder="Tell clients about your laundry experience and specialties..."
                                    placeholderTextColor="#9CA3AF"
                                    multiline
                                    numberOfLines={4}
                                    textAlignVertical="top"
                                    className="flex-1 text-[14px] text-gray-900 min-h-[84px]"
                                />
                            </View>
                        </View>
                    </ScrollView>

                    {/* Footer actions */}
                    <View className="flex-row gap-3 px-5 py-4 border-t border-gray-100 bg-white">
                        <Pressable
                            onPress={onClose}
                            className="flex-1 py-3 rounded-xl bg-gray-100 items-center justify-center active:opacity-80"
                        >
                            <Text className="text-[14px] font-bold text-gray-700">
                                Cancel
                            </Text>
                        </Pressable>

                        <Pressable
                            onPress={handleSave}
                            className="flex-1 flex-row gap-2 py-3 rounded-xl bg-[#345ee8] items-center justify-center active:opacity-80"
                        >
                            <Check size={16} color="#fff" />
                            <Text className="text-[14px] font-bold text-white">
                                Save Changes
                            </Text>
                        </Pressable>
                    </View>
                </View>
            </KeyboardAvoidingView>
        </Modal>
    );
}
