import { LinearGradient } from "expo-linear-gradient";
import { useRouter, type Href } from "expo-router";
import {
    ArrowLeft,
    ChevronRight,
    Clock,
    Droplet,
    Eye,
    EyeOff,
    Leaf,
    Pencil,
    Plus,
    ShieldCheck,
    Shirt,
    Star,
    Tag,
    Trash2,
    Users,
    Wind,
    type LucideIcon,
} from "lucide-react-native";
import { useCallback, useMemo, useState } from "react";
import { Alert, Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ServiceFormModal, {
    CURRENCY_SYMBOL,
    isServiceActive,
    type ServiceFormValues,
    type ServiceItem,
} from "./ServiceFormModal";

const DEFAULT_SERVICES: ServiceItem[] = [
    {
        id: "srv_1",
        name: "Regular Wash & Fold",
        category: "Wash",
        price: 1500,
        unit: "per load (up to 5kg)",
        turnaround: "24h standard",
        desc: "Everyday clothes washed, dried, and neatly folded.",
        badge: "Eco-friendly",
        popular: true,
        isActive: true,
    },
    {
        id: "srv_2",
        name: "Suit Dry Cleaning",
        category: "Dry Clean",
        price: 3500,
        unit: "per suit / formal dress",
        turnaround: "48h careful care",
        desc: "Gentle solvent cleaning with crisp garment steaming.",
        popular: false,
        isActive: true,
    },
    {
        id: "srv_3",
        name: "Steam Iron & Press",
        category: "Ironing",
        price: 800,
        unit: "per garment",
        turnaround: "Same day express",
        desc: "Wrinkle-free finishing for shirts, trousers, and dresses.",
        isActive: true,
    },
];

const CATEGORIES: { label: string; Icon: LucideIcon | null }[] = [
    { label: "All", Icon: null },
    { label: "Wash", Icon: Droplet },
    { label: "Dry Clean", Icon: Shirt },
    { label: "Ironing", Icon: Wind },
    { label: "Special Care", Icon: Star },
];

const UNIT_ICONS: Record<string, LucideIcon> = {
    Wash: Tag,
    "Dry Clean": Shirt,
    Ironing: Shirt,
    "Special Care": ShieldCheck,
};

const formatPrice = (value: number): string =>
    `${CURRENCY_SYMBOL} ${Number(value).toLocaleString()}`;

/* -------------------------------------------------------------------------- */
/*  Page header                                                               */
/* -------------------------------------------------------------------------- */

function PageHeader({ onBack, onAdd }: { onBack: () => void; onAdd: () => void }) {
    return (
        <View className="border-b border-gray-100 bg-white px-4 py-3 flex-row items-center justify-between gap-3">
            <View className="flex-1 flex-row items-center gap-3">
                <Pressable
                    onPress={onBack}
                    accessibilityLabel="Back to profile"
                    className="h-10 w-10 items-center justify-center rounded-full bg-gray-100 active:bg-gray-200"
                >
                    <ArrowLeft size={20} color="#374151" />
                </Pressable>

                <View className="flex-1">
                    <Text
                        className="text-[16px] font-black leading-tight text-gray-900"
                        numberOfLines={1}
                    >
                        Services &amp; Pricing
                    </Text>
                    <Text
                        className="text-[12px] font-medium text-gray-500"
                        numberOfLines={1}
                    >
                        Define what you offer to clients
                    </Text>
                </View>
            </View>

            <Pressable onPress={onAdd} className="active:scale-95">
                <LinearGradient
                    colors={["#1A3FA8", "#3B82F6"]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={{
                        borderRadius: 999,
                        paddingHorizontal: 14,
                        paddingVertical: 9,
                        flexDirection: "row",
                        alignItems: "center",
                        gap: 6,
                    }}
                >
                    <Plus size={16} strokeWidth={2.75} color="#ffffff" />
                    <Text className="text-[13px] font-bold text-white">Add Service</Text>
                </LinearGradient>
            </Pressable>
        </View>
    );
}

/* -------------------------------------------------------------------------- */
/*  Stats                                                                     */
/* -------------------------------------------------------------------------- */

function StatCard({
    Icon,
    label,
    value,
}: {
    Icon: LucideIcon;
    label: string;
    value: string;
}) {
    return (
        <View className="flex-1 flex-row items-center gap-2.5 rounded-2xl border border-blue-100 bg-white p-3 shadow-sm">
            <View className="h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100">
                <Icon size={18} color="#2563eb" />
            </View>
            <View className="flex-1">
                <Text
                    className="text-[10px] font-bold uppercase tracking-wide text-gray-500"
                    numberOfLines={1}
                >
                    {label}
                </Text>
                <Text
                    className="mt-0.5 text-[16px] font-black text-blue-700"
                    numberOfLines={1}
                >
                    {value}
                </Text>
            </View>
            <ChevronRight size={14} color="#d1d5db" />
        </View>
    );
}

/* -------------------------------------------------------------------------- */
/*  Service card                                                              */
/* -------------------------------------------------------------------------- */

function ServiceCard({
    service,
    onEdit,
    onDelete,
    onToggle,
}: {
    service: ServiceItem;
    onEdit: (s: ServiceItem) => void;
    onDelete: (id: string) => void;
    onToggle: (id: string) => void;
}) {
    const active = isServiceActive(service);
    const UnitIcon = UNIT_ICONS[service.category] ?? Tag;

    return (
        <View
            className={`rounded-2xl border p-4 shadow-sm ${
                active ? "border-gray-100 bg-white" : "border-gray-200 bg-gray-50"
            }`}
        >
            <View className="flex-row items-start justify-between gap-3">
                <View className={`flex-1 ${active ? "" : "opacity-70"}`}>
                    {/* Badges */}
                    {(service.popular || service.badge || !active) && (
                        <View className="mb-2 flex-row flex-wrap items-center gap-1.5">
                            {service.popular && (
                                <View className="flex-row items-center gap-1 rounded-full bg-amber-100 px-2.5 py-1">
                                    <Star size={11} color="#f59e0b" fill="#f59e0b" />
                                    <Text className="text-[10.5px] font-extrabold text-amber-800">
                                        Popular
                                    </Text>
                                </View>
                            )}
                            {Boolean(service.badge) && (
                                <View className="flex-row items-center gap-1 rounded-full bg-blue-50 px-2.5 py-1">
                                    <Leaf size={11} color="#2563eb" />
                                    <Text className="text-[10.5px] font-bold text-blue-700">
                                        {service.badge}
                                    </Text>
                                </View>
                            )}
                            {!active && (
                                <View className="flex-row items-center gap-1 rounded-full bg-gray-200 px-2.5 py-1">
                                    <EyeOff size={11} color="#4b5563" />
                                    <Text className="text-[10.5px] font-bold text-gray-600">
                                        Hidden
                                    </Text>
                                </View>
                            )}
                        </View>
                    )}

                    <Text className="text-[16px] font-extrabold leading-snug text-gray-900">
                        {service.name}
                    </Text>

                    <Text className="mt-1 text-[13px] leading-snug text-gray-500">
                        {service.desc || "No description provided."}
                    </Text>
                </View>

                {/* Price */}
                <View
                    className={`items-center justify-center rounded-2xl px-3.5 py-2.5 shrink-0 ${
                        active ? "bg-blue-50" : "bg-gray-100"
                    }`}
                >
                    <Text
                        className={`text-[15px] font-black ${
                            active ? "text-blue-700" : "text-gray-500"
                        }`}
                    >
                        {formatPrice(service.price)}
                    </Text>
                </View>
            </View>

            {/* Tags row */}
            <View
                className={`mt-3 flex-row flex-wrap items-center gap-2 ${
                    active ? "" : "opacity-70"
                }`}
            >
                <View className="flex-row items-center gap-1.5 rounded-lg bg-blue-50 px-2.5 py-1.5">
                    <UnitIcon size={13} color="#2563eb" />
                    <Text className="text-[11.5px] font-semibold text-gray-700">
                        {service.unit}
                    </Text>
                </View>
                {Boolean(service.turnaround) && (
                    <View className="flex-row items-center gap-1.5 rounded-lg bg-blue-50 px-2.5 py-1.5">
                        <Clock size={13} color="#1d4ed8" />
                        <Text className="text-[11.5px] font-semibold text-blue-700">
                            {service.turnaround}
                        </Text>
                    </View>
                )}
            </View>

            {/* Actions */}
            <View className="mt-3.5 flex-row items-center justify-end gap-1 border-t border-gray-100 pt-2.5">
                <Pressable
                    onPress={() => onToggle(service.id)}
                    className="flex-row items-center gap-1.5 rounded-lg px-3 py-1.5 active:bg-gray-100"
                >
                    {active ? (
                        <EyeOff size={14} color="#6b7280" />
                    ) : (
                        <Eye size={14} color="#6b7280" />
                    )}
                    <Text className="text-[13px] font-semibold text-gray-500">
                        {active ? "Hide" : "Show"}
                    </Text>
                </Pressable>

                <Pressable
                    onPress={() => onEdit(service)}
                    className="flex-row items-center gap-1.5 rounded-lg px-3 py-1.5 active:bg-blue-50"
                >
                    <Pencil size={14} color="#374151" />
                    <Text className="text-[13px] font-semibold text-gray-700">Edit</Text>
                </Pressable>

                <Pressable
                    onPress={() => onDelete(service.id)}
                    className="flex-row items-center gap-1.5 rounded-lg px-3 py-1.5 active:bg-red-50"
                >
                    <Trash2 size={14} color="#9ca3af" />
                    <Text className="text-[13px] font-semibold text-gray-400">
                        Delete
                    </Text>
                </Pressable>
            </View>
        </View>
    );
}

function EmptyState({ onAdd }: { onAdd: () => void }) {
    return (
        <View className="items-center justify-center py-16">
            <View className="mb-3 h-14 w-14 items-center justify-center rounded-2xl bg-blue-50">
                <Tag size={28} color="#2563eb" />
            </View>
            <Text className="text-[15px] font-bold text-gray-800">
                No services in this category
            </Text>
            <Text className="mt-1 max-w-xs text-center text-[12px] text-gray-400">
                Add a service to show clients what you offer and what it costs.
            </Text>
            <Pressable
                onPress={onAdd}
                className="mt-4 flex-row items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 active:bg-blue-700"
            >
                <Plus size={15} color="#ffffff" />
                <Text className="text-[13px] font-bold text-white">Add service</Text>
            </Pressable>
        </View>
    );
}

/* -------------------------------------------------------------------------- */
/*  Page                                                                      */
/* -------------------------------------------------------------------------- */

export default function ManageServicesPage() {
    const router = useRouter();
    const [services, setServices] = useState<ServiceItem[]>(DEFAULT_SERVICES);
    const [activeCategory, setActiveCategory] = useState("All");
    const [modalVisible, setModalVisible] = useState(false);
    const [editingService, setEditingService] = useState<ServiceItem | null>(null);

    const handleBack = () => {
        if (router.canGoBack()) router.back();
        else router.push("/(tabs)/account" as Href);
    };

    const openCreateModal = () => {
        setEditingService(null);
        setModalVisible(true);
    };

    const openEditModal = (service: ServiceItem) => {
        setEditingService(service);
        setModalVisible(true);
    };

    const closeModal = useCallback(() => {
        setModalVisible(false);
        setEditingService(null);
    }, []);

    const handleSave = (values: ServiceFormValues) => {
        if (editingService) {
            setServices((prev) =>
                prev.map((s) => (s.id === editingService.id ? { ...s, ...values } : s))
            );
        } else {
            setServices((prev) => [{ id: `srv_${Date.now()}`, ...values }, ...prev]);
        }
        closeModal();
    };

    const handleDelete = (id: string) => {
        Alert.alert("Remove Service", "Remove this service from your profile?", [
            { text: "Cancel", style: "cancel" },
            {
                text: "Remove",
                style: "destructive",
                onPress: () =>
                    setServices((prev) => prev.filter((s) => s.id !== id)),
            },
        ]);
    };

    const handleToggle = (id: string) => {
        setServices((prev) =>
            prev.map((s) =>
                s.id === id ? { ...s, isActive: !isServiceActive(s) } : s
            )
        );
    };

    const filteredServices = useMemo(
        () =>
            activeCategory === "All"
                ? services
                : services.filter((s) => s.category === activeCategory),
        [services, activeCategory]
    );

    const { activeCount, startingPrice } = useMemo(() => {
        const active = services.filter(isServiceActive);
        const min = active.length ? Math.min(...active.map((s) => s.price)) : null;
        return {
            activeCount: active.length,
            startingPrice: min === null ? "N/A" : formatPrice(min),
        };
    }, [services]);

    return (
        <SafeAreaView edges={["top"]} style={{ flex: 1, backgroundColor: "#F0F4F8" }}>
            <PageHeader onBack={handleBack} onAdd={openCreateModal} />

            {/* Stats Row */}
            <View className="flex-row gap-2.5 px-2 pt-4">
                <StatCard
                    Icon={Users}
                    label="Active Services"
                    value={`${activeCount} / ${services.length}`}
                />
                <StatCard Icon={Tag} label="Starting Price" value={startingPrice} />
            </View>

            {/* Category Filter */}
            <View className="py-3">
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={{ gap: 8, paddingHorizontal: 8 }}
                >
                    {CATEGORIES.map(({ label, Icon }) => {
                        const selected = activeCategory === label;
                        return (
                            <Pressable
                                key={label}
                                onPress={() => setActiveCategory(label)}
                                className={`flex-row items-center gap-1.5 rounded-full px-4 py-2 ${
                                    selected
                                        ? "bg-blue-600 shadow-sm"
                                        : "border border-gray-100 bg-white shadow-sm active:bg-gray-50"
                                }`}
                            >
                                {Icon && (
                                    <Icon
                                        size={15}
                                        color={selected ? "#ffffff" : "#2563eb"}
                                    />
                                )}
                                <Text
                                    className={`text-[13px] font-bold ${
                                        selected ? "text-white" : "text-gray-700"
                                    }`}
                                >
                                    {label}
                                </Text>
                            </Pressable>
                        );
                    })}
                </ScrollView>
            </View>

            {/* Services List */}
            <ScrollView
                style={{ flex: 1 }}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: 40, paddingHorizontal: 4 }}
            >
                {filteredServices.length === 0 ? (
                    <EmptyState onAdd={openCreateModal} />
                ) : (
                    <View className="gap-3">
                        {filteredServices.map((service) => (
                            <ServiceCard
                                key={service.id}
                                service={service}
                                onEdit={openEditModal}
                                onDelete={handleDelete}
                                onToggle={handleToggle}
                            />
                        ))}
                    </View>
                )}
            </ScrollView>

            <ServiceFormModal
                visible={modalVisible}
                service={editingService}
                onSave={handleSave}
                onClose={closeModal}
            />
        </SafeAreaView>
    );
}
