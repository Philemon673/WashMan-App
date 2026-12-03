import { useRouter, type Href } from "expo-router";
import {
    AlertCircle,
    ArrowLeft,
    BadgeCheck,
    Camera,
    CheckCircle,
    ChevronRight,
    Clock,
    CreditCard,
    FileText,
    ShieldCheck,
    Timer,
    type LucideIcon,
} from "lucide-react-native";
import { Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface VerificationDoc {
    id: number;
    title: string;
    subtitle: string;
    Icon: LucideIcon;
    status: string;
    statusBg: string;
    statusTextClass: string;
    statusIconColor: string;
    StatusIcon: LucideIcon;
    route: Href;
}

const DOCUMENTS: VerificationDoc[] = [
    {
        id: 1,
        title: "Government ID",
        subtitle: "National ID Card",
        Icon: CreditCard,
        status: "APPROVED",
        statusBg: "bg-green-100",
        statusTextClass: "text-green-600",
        statusIconColor: "#16a34a",
        StatusIcon: CheckCircle,
        route: "/singleprovider-dashboard/profile/verifications/government-id" as Href,
    },
    {
        id: 2,
        title: "Proof of Business",
        subtitle: "Submit valid documents",
        Icon: FileText,
        status: "UNDER REVIEW",
        statusBg: "bg-blue-50",
        statusTextClass: "text-blue-600",
        statusIconColor: "#2563eb",
        StatusIcon: Timer,
        route: "/singleprovider-dashboard/profile/verifications/business" as Href,
    },
    {
        id: 3,
        title: "Photos",
        subtitle: "Clear selfie",
        Icon: Camera,
        status: "NEEDS ATTENTION",
        statusBg: "bg-red-50",
        statusTextClass: "text-red-500",
        statusIconColor: "#ef4444",
        StatusIcon: AlertCircle,
        route: "/singleprovider-dashboard/profile/verifications/selfie" as Href,
    },
];

export default function VerificationStatus() {
    const router = useRouter();

    return (
        <SafeAreaView edges={["top"]} style={{ flex: 1, backgroundColor: "#f0f4f8" }}>
            {/* ── Header ── */}
            <View className="flex-row items-center justify-between px-4 py-4 bg-white border-b border-gray-200 shadow-sm">
                <Pressable
                    onPress={() => router.back()}
                    accessibilityLabel="Go back"
                    className="w-9 h-9 items-center justify-center rounded-full active:bg-gray-100"
                >
                    <ArrowLeft size={20} color="#1f2937" />
                </Pressable>
                <Text className="text-base font-bold text-gray-900">
                    Verification Status
                </Text>
                <View className="w-9" />
            </View>

            <ScrollView
                style={{ flex: 1 }}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: 48 }}
            >
                <View className="gap-4 px-1 mt-7">
                    {/* ── Status Card ── */}
                    <View className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 items-center">
                        <View className="relative w-20 h-20 mb-4">
                            <View className="w-20 h-20 rounded-full bg-blue-100 items-center justify-center">
                                <ShieldCheck size={36} color="#2563eb" strokeWidth={1.8} />
                            </View>
                            <View className="absolute bottom-0 right-0 w-7 h-7 rounded-full bg-green-400 items-center justify-center shadow-md">
                                <Clock size={14} color="#ffffff" />
                            </View>
                        </View>

                        <Text className="text-xl font-black text-gray-900 mb-2 text-center">
                            Verification Pending
                        </Text>
                        <Text className="text-sm text-gray-400 leading-relaxed mb-5 px-2 text-center">
                            We&apos;re reviewing your documents. This process usually takes 24-48 hours. You&apos;ll be
                            notified once your profile is active.
                        </Text>

                        <View className="w-full">
                            <View className="flex-row items-center justify-between mb-1.5">
                                <Text className="text-xs text-gray-400">Overall Progress</Text>
                                <Text className="text-xs font-semibold text-gray-600">
                                    75% Complete
                                </Text>
                            </View>
                            <View className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden">
                                <View
                                    className="h-full bg-blue-600 rounded-full"
                                    style={{ width: "75%" }}
                                />
                            </View>
                        </View>
                    </View>

                    {/* ── Submitted Documents ── */}
                    <View>
                        <Text className="text-xs font-black text-gray-500 uppercase tracking-widest mb-3 px-2">
                            Submitted Documents
                        </Text>
                        <View className="gap-3">
                            {DOCUMENTS.map((doc) => {
                                const DocIcon = doc.Icon;
                                const StatusIcon = doc.StatusIcon;

                                return (
                                    <Pressable
                                        key={doc.id}
                                        onPress={() => router.push(doc.route)}
                                        className="bg-white rounded-2xl px-4 py-3.5 shadow-sm border border-gray-100 flex-row items-center justify-between active:bg-gray-50 active:scale-[0.98]"
                                    >
                                        <View className="flex-1 flex-row items-center gap-3 pr-2">
                                            <View className="w-10 h-10 rounded-xl bg-gray-100 items-center justify-center shrink-0">
                                                <DocIcon size={20} color="#6b7280" />
                                            </View>
                                            <View className="flex-1">
                                                <Text className="text-sm font-bold text-gray-900">
                                                    {doc.title}
                                                </Text>
                                                <Text className="text-xs text-gray-400">
                                                    {doc.subtitle}
                                                </Text>
                                            </View>
                                        </View>

                                        <View className="flex-row items-center gap-2 shrink-0">
                                            <View
                                                className={`flex-row items-center gap-1 px-2.5 py-1 rounded-full ${doc.statusBg}`}
                                            >
                                                <StatusIcon size={13} color={doc.statusIconColor} />
                                                <Text
                                                    className={`text-[10px] font-bold ${doc.statusTextClass}`}
                                                >
                                                    {doc.status}
                                                </Text>
                                            </View>
                                            <ChevronRight size={14} color="#d1d5db" />
                                        </View>
                                    </Pressable>
                                );
                            })}
                        </View>
                    </View>

                    {/* ── Coming Soon Banner ── */}
                    <View className="relative rounded-2xl overflow-hidden bg-blue-600 p-5 shadow-sm">
                        <View className="absolute -bottom-6 -right-6 w-28 h-28 rounded-full bg-blue-500/40" />
                        <View className="absolute -bottom-2 right-10 w-14 h-14 rounded-full bg-blue-500/30" />
                        <View className="flex-row items-start justify-between relative z-10">
                            <View className="flex-1 pr-4">
                                <Text className="text-white font-black text-lg mb-1">
                                    Coming Soon
                                </Text>
                                <Text className="text-blue-100 text-xs leading-relaxed">
                                    Your &quot;Verified Washman&quot; badge will appear on your public profile once approved.
                                </Text>
                            </View>
                            <View className="w-12 h-12 rounded-2xl bg-white/20 items-center justify-center shrink-0 border border-white/30">
                                <BadgeCheck size={24} color="#ffffff" />
                            </View>
                        </View>
                    </View>

                    {/* ── Footer note ── */}
                    <Text className="text-xs text-gray-400 text-center leading-relaxed">
                        You can browse jobs and set up your schedule while we verify your account.
                    </Text>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}
