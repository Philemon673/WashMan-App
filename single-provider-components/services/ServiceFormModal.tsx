import { LinearGradient } from "expo-linear-gradient";
import { AlertCircle, Clock, Leaf, X } from "lucide-react-native";
import { useEffect, useState } from "react";
import {
    KeyboardAvoidingView,
    Modal,
    Platform,
    Pressable,
    ScrollView,
    Switch,
    Text,
    TextInput,
    View,
} from "react-native";

export const CURRENCY_SYMBOL = "XAF";

export interface ServiceItem {
    id: string;
    name: string;
    category: string;
    price: number;
    unit: string;
    turnaround?: string;
    desc?: string;
    badge?: string;
    popular?: boolean;
    isActive?: boolean;
}

export interface ServiceFormValues {
    name: string;
    category: string;
    price: number;
    unit: string;
    turnaround: string;
    desc: string;
    badge: string;
    popular: boolean;
    isActive: boolean;
}

export const UNIT_SUGGESTIONS = [
    "per load (up to 5kg)",
    "per garment",
    "per suit / formal dress",
    "per piece",
    "per pair",
    "flat rate",
];

export const TURNAROUND_SUGGESTIONS = [
    "Same day express",
    "24h standard",
    "48h careful care",
    "3-4 business days",
];

export const SERVICE_CATEGORY_LABELS = [
    "Wash",
    "Dry Clean",
    "Ironing",
    "Special Care",
];

interface FormState {
    name: string;
    category: string;
    price: string;
    unit: string;
    turnaround: string;
    desc: string;
    badge: string;
    popular: boolean;
    isActive: boolean;
}

export const EMPTY_FORM: FormState = {
    name: "",
    category: "Wash",
    price: "",
    unit: "",
    turnaround: "",
    desc: "",
    badge: "",
    popular: false,
    isActive: true,
};

export const isServiceActive = (service: Pick<ServiceItem, "isActive">): boolean =>
    service.isActive !== false;

export const serviceToForm = (service: ServiceItem): FormState => ({
    name: service.name ?? "",
    category: service.category || EMPTY_FORM.category,
    price: String(service.price ?? ""),
    unit: service.unit ?? "",
    turnaround: service.turnaround ?? "",
    desc: service.desc ?? "",
    badge: service.badge ?? "",
    popular: Boolean(service.popular),
    isActive: isServiceActive(service),
});

export const validateForm = (form: FormState): string => {
    if (!form.name.trim()) return "Service name is required.";
    const price = Number(form.price);
    if (!Number.isFinite(price) || price <= 0) {
        return "Enter a valid price greater than 0.";
    }
    if (!form.unit.trim()) {
        return "Enter how this service is priced (e.g. per garment).";
    }
    return "";
};

interface FieldProps {
    label: string;
    children: React.ReactNode;
}

function Field({ label, children }: FieldProps) {
    return (
        <View className="gap-1.5">
            <Text className="text-[12px] font-bold text-gray-600">{label}</Text>
            {children}
        </View>
    );
}

interface ToggleRowProps {
    title: string;
    description: string;
    checked: boolean;
    onChange: (value: boolean) => void;
}

function ToggleRow({ title, description, checked, onChange }: ToggleRowProps) {
    return (
        <Pressable
            onPress={() => onChange(!checked)}
            className="flex-row items-center justify-between gap-3 rounded-xl border border-gray-100 bg-gray-50 p-3"
        >
            <View className="flex-1">
                <Text className="text-[13px] font-bold text-gray-900">{title}</Text>
                <Text className="text-[11px] text-gray-500">{description}</Text>
            </View>
            <Switch
                value={checked}
                onValueChange={onChange}
                trackColor={{ false: "#d1d5db", true: "#93c5fd" }}
                thumbColor={checked ? "#2563eb" : "#f9fafb"}
            />
        </Pressable>
    );
}

interface ServiceFormModalProps {
    visible: boolean;
    service: ServiceItem | null;
    onSave: (values: ServiceFormValues) => void;
    onClose: () => void;
}

export default function ServiceFormModal({
    visible,
    service,
    onSave,
    onClose,
}: ServiceFormModalProps) {
    const isEditing = Boolean(service);
    const [form, setForm] = useState<FormState>(() =>
        service ? serviceToForm(service) : EMPTY_FORM
    );
    const [error, setError] = useState("");

    useEffect(() => {
        if (visible) {
            setForm(service ? serviceToForm(service) : EMPTY_FORM);
            setError("");
        }
    }, [visible, service]);

    const setField = <K extends keyof FormState>(key: K) => (value: FormState[K]) =>
        setForm((prev) => ({ ...prev, [key]: value }));

    const handleSubmit = () => {
        const message = validateForm(form);
        if (message) {
            setError(message);
            return;
        }
        onSave({
            name: form.name.trim(),
            category: form.category,
            price: Number(form.price),
            unit: form.unit.trim(),
            turnaround: form.turnaround.trim(),
            desc: form.desc.trim(),
            badge: form.badge.trim(),
            popular: form.popular,
            isActive: form.isActive,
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
                className="flex-1 justify-end bg-black/40"
            >
                <Pressable className="flex-1" onPress={onClose} />

                <View className="bg-white rounded-t-3xl max-h-[90%] overflow-hidden">
                    {/* Header */}
                    <View className="flex-row items-center justify-between border-b border-gray-100 bg-white px-5 py-4">
                        <View className="flex-1 pr-3">
                            <Text className="text-[18px] font-black text-gray-900">
                                {isEditing ? "Edit service" : "Add new service"}
                            </Text>
                            <Text className="text-[12px] text-gray-500">
                                Set your pricing and service details
                            </Text>
                        </View>
                        <Pressable
                            onPress={onClose}
                            accessibilityLabel="Close"
                            className="h-10 w-10 items-center justify-center rounded-full bg-gray-100 active:bg-gray-200"
                        >
                            <X size={18} color="#4b5563" />
                        </Pressable>
                    </View>

                    {/* Form */}
                    <ScrollView
                        className="px-5 pt-4"
                        keyboardShouldPersistTaps="handled"
                        showsVerticalScrollIndicator={false}
                        contentContainerStyle={{ paddingBottom: 24 }}
                    >
                        <View className="gap-4">
                            {Boolean(error) && (
                                <View className="flex-row items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-3">
                                    <AlertCircle size={15} color="#dc2626" />
                                    <Text className="flex-1 text-[12px] font-semibold text-red-600">
                                        {error}
                                    </Text>
                                </View>
                            )}

                            <Field label="Service name *">
                                <TextInput
                                    value={form.name}
                                    onChangeText={setField("name")}
                                    placeholder="e.g. Wash & Fold, Suit Dry Cleaning"
                                    placeholderTextColor="#9ca3af"
                                    className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-[14px] font-medium text-gray-900"
                                />
                            </Field>

                            <Field label="Category">
                                <ScrollView
                                    horizontal
                                    showsHorizontalScrollIndicator={false}
                                    contentContainerStyle={{ gap: 8 }}
                                >
                                    {SERVICE_CATEGORY_LABELS.map((label) => {
                                        const selected = form.category === label;
                                        return (
                                            <Pressable
                                                key={label}
                                                onPress={() => setField("category")(label)}
                                                className={`px-3.5 py-2 rounded-full border ${
                                                    selected
                                                        ? "bg-blue-600 border-blue-600"
                                                        : "bg-white border-gray-200"
                                                }`}
                                            >
                                                <Text
                                                    className={`text-[12px] font-bold ${
                                                        selected ? "text-white" : "text-gray-700"
                                                    }`}
                                                >
                                                    {label}
                                                </Text>
                                            </Pressable>
                                        );
                                    })}
                                </ScrollView>
                            </Field>

                            <Field label={`Price (${CURRENCY_SYMBOL}) *`}>
                                <TextInput
                                    keyboardType="numeric"
                                    value={form.price}
                                    onChangeText={setField("price")}
                                    placeholder="e.g. 3500"
                                    placeholderTextColor="#9ca3af"
                                    className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-[14px] font-bold text-gray-900"
                                />
                            </Field>

                            <Field label="Pricing basis *">
                                <TextInput
                                    maxLength={40}
                                    value={form.unit}
                                    onChangeText={setField("unit")}
                                    placeholder="e.g. per garment, per basket"
                                    placeholderTextColor="#9ca3af"
                                    className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-[14px] font-medium text-gray-900"
                                />
                                <ScrollView
                                    horizontal
                                    showsHorizontalScrollIndicator={false}
                                    contentContainerStyle={{ gap: 6, paddingTop: 4 }}
                                >
                                    {UNIT_SUGGESTIONS.map((u) => (
                                        <Pressable
                                            key={u}
                                            onPress={() => setField("unit")(u)}
                                            className="rounded-lg bg-blue-50 px-2.5 py-1 active:bg-blue-100"
                                        >
                                            <Text className="text-[11px] font-semibold text-blue-600">
                                                {u}
                                            </Text>
                                        </Pressable>
                                    ))}
                                </ScrollView>
                            </Field>

                            <Field label="Turnaround time">
                                <View className="flex-row items-center gap-2 rounded-xl border border-gray-200 bg-white px-3.5 py-2.5">
                                    <Clock size={15} color="#9ca3af" />
                                    <TextInput
                                        maxLength={40}
                                        value={form.turnaround}
                                        onChangeText={setField("turnaround")}
                                        placeholder="e.g. 24h standard, ready in 2 days"
                                        placeholderTextColor="#9ca3af"
                                        className="flex-1 text-[14px] font-medium text-gray-900"
                                    />
                                </View>
                                <ScrollView
                                    horizontal
                                    showsHorizontalScrollIndicator={false}
                                    contentContainerStyle={{ gap: 6, paddingTop: 4 }}
                                >
                                    {TURNAROUND_SUGGESTIONS.map((t) => (
                                        <Pressable
                                            key={t}
                                            onPress={() => setField("turnaround")(t)}
                                            className="rounded-lg bg-gray-100 px-2.5 py-1 active:bg-gray-200"
                                        >
                                            <Text className="text-[11px] font-semibold text-gray-600">
                                                {t}
                                            </Text>
                                        </Pressable>
                                    ))}
                                </ScrollView>
                            </Field>

                            <Field label="Description and care details">
                                <TextInput
                                    multiline
                                    numberOfLines={3}
                                    textAlignVertical="top"
                                    value={form.desc}
                                    onChangeText={setField("desc")}
                                    placeholder="Detergents used, steam pressing, fabric handling..."
                                    placeholderTextColor="#9ca3af"
                                    className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-[14px] font-medium text-gray-900 min-h-[84px]"
                                />
                            </Field>

                            <Field label="Highlight tag (optional)">
                                <View className="flex-row items-center gap-2 rounded-xl border border-gray-200 bg-white px-3.5 py-2.5">
                                    <Leaf size={15} color="#9ca3af" />
                                    <TextInput
                                        maxLength={20}
                                        value={form.badge}
                                        onChangeText={setField("badge")}
                                        placeholder="e.g. Eco-friendly"
                                        placeholderTextColor="#9ca3af"
                                        className="flex-1 text-[14px] font-medium text-gray-900"
                                    />
                                </View>
                            </Field>

                            <ToggleRow
                                title="Mark as popular"
                                description="Highlights this service to clients"
                                checked={form.popular}
                                onChange={setField("popular")}
                            />
                            <ToggleRow
                                title="Visible to clients"
                                description="Shows on your public booking page"
                                checked={form.isActive}
                                onChange={setField("isActive")}
                            />
                        </View>
                    </ScrollView>

                    {/* Footer actions */}
                    <View className="flex-row items-center justify-end gap-3 border-t border-gray-100 px-5 py-4 bg-white">
                        <Pressable
                            onPress={onClose}
                            className="rounded-xl border border-gray-200 px-5 py-2.5 active:bg-gray-50"
                        >
                            <Text className="text-[13px] font-bold text-gray-600">
                                Cancel
                            </Text>
                        </Pressable>

                        <Pressable onPress={handleSubmit} className="active:opacity-90">
                            <LinearGradient
                                colors={["#1A3FA8", "#3B82F6"]}
                                start={{ x: 0, y: 0 }}
                                end={{ x: 1, y: 1 }}
                                style={{
                                    borderRadius: 12,
                                    paddingHorizontal: 24,
                                    paddingVertical: 10,
                                }}
                            >
                                <Text className="text-[13px] font-bold text-white">
                                    {isEditing ? "Save changes" : "Create service"}
                                </Text>
                            </LinearGradient>
                        </Pressable>
                    </View>
                </View>
            </KeyboardAvoidingView>
        </Modal>
    );
}
