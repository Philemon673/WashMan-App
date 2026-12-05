import { useRouter, type Href } from "expo-router";
import {
    ArrowLeft,
    ArrowUpRight,
    CheckCircle,
    ChevronDown,
    ChevronUp,
    Info,
    Wallet,
    type LucideIcon,
} from "lucide-react-native";
import { useMemo, useState } from "react";
import { Modal, Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const CURRENCY_SYMBOL = "XAF";

const MONTHS = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
];

const DAY_LABELS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

interface TransactionItem {
    id: number;
    title: string;
    subtitle: string;
    amount: string;
    status: string;
    amountColor: string;
    Icon: LucideIcon;
    iconColor: string;
    iconBg: string;
}

const TRANSACTIONS: TransactionItem[] = [
    {
        id: 1,
        title: "Booking #WM-8291",
        subtitle: "Laundry Service • Oct 24",
        amount: `+${CURRENCY_SYMBOL} 45.00`,
        status: "Completed",
        amountColor: "text-blue-600",
        Icon: CheckCircle,
        iconColor: "#2563eb",
        iconBg: "bg-blue-50",
    },
    {
        id: 3,
        title: "Withdrawal",
        subtitle: "To Bank Account • Oct 22",
        amount: `-${CURRENCY_SYMBOL} 850.00`,
        status: "Successful",
        amountColor: "text-blue-800",
        Icon: ArrowUpRight,
        iconColor: "#3b82f6",
        iconBg: "bg-blue-50",
    },
    {
        id: 4,
        title: "Booking #WM-8285",
        subtitle: "Dry Cleaning • Oct 21",
        amount: `+${CURRENCY_SYMBOL} 112.50`,
        status: "Completed",
        amountColor: "text-blue-600",
        Icon: CheckCircle,
        iconColor: "#2563eb",
        iconBg: "bg-blue-50",
    },
    {
        id: 5,
        title: "Booking #WM-8280",
        subtitle: "Wash & Fold • Oct 19",
        amount: `+${CURRENCY_SYMBOL} 32.00`,
        status: "Completed",
        amountColor: "text-blue-600",
        Icon: CheckCircle,
        iconColor: "#2563eb",
        iconBg: "bg-blue-50",
    },
    {
        id: 6,
        title: "Booking #WM-8275",
        subtitle: "Premium Pressing • Oct 18",
        amount: `+${CURRENCY_SYMBOL} 28.50`,
        status: "Completed",
        amountColor: "text-blue-600",
        Icon: CheckCircle,
        iconColor: "#2563eb",
        iconBg: "bg-blue-50",
    },
];

const PREVIEW_COUNT = 2;

function pseudoRandEarning(day: number, month: number, year: number): number {
    let h = 0;
    const str = `${day}-${month}-${year}`;
    for (let i = 0; i < str.length; i++) {
        h = (Math.imul(31, h) + str.charCodeAt(i)) | 0;
    }
    const base = [0, 12, 45, 80, 110, 55, 25];
    const dow = new Date(year, month, day).getDay();
    return parseFloat((base[dow] + (Math.abs(h) % 60)).toFixed(2));
}

function getWeekDays(year: number, month: number, weekIdx: number): Date[] {
    const firstDay = new Date(year, month, 1);
    const dow = firstDay.getDay();
    const offset = dow === 0 ? -6 : 1 - dow;
    const monday = new Date(year, month, 1 + offset + weekIdx * 7);
    return Array.from({ length: 7 }, (_, i) => {
        const d = new Date(monday);
        d.setDate(monday.getDate() + i);
        return d;
    });
}

function earningColor(amount: number): string {
    if (amount === 0) return "#B5D4F4";
    if (amount < 30) return "#85B7EB";
    if (amount < 60) return "#378ADD";
    if (amount < 90) return "#185FA5";
    return "#0C447C";
}

function formatDate(d: Date): string {
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

type PickerKind = "month" | "year" | "week" | null;

export default function EarningsWallet() {
    const router = useRouter();
    const now = useMemo(() => new Date(), []);
    const [selectedMonth, setSelectedMonth] = useState(now.getMonth());
    const [selectedYear, setSelectedYear] = useState(now.getFullYear());
    const [selectedWeek, setSelectedWeek] = useState(0);
    const [selectedBarIdx, setSelectedBarIdx] = useState<number | null>(null);
    const [activePicker, setActivePicker] = useState<PickerKind>(null);
    const [showAllTransactions, setShowAllTransactions] = useState(false);

    const yearOptions = useMemo(
        () => Array.from({ length: 4 }, (_, i) => now.getFullYear() - 2 + i),
        [now]
    );

    const { days, earnings, maxEarning, weekTotal, weekRange } = useMemo(() => {
        const weekDays = getWeekDays(selectedYear, selectedMonth, selectedWeek);
        const values = weekDays.map((d) =>
            pseudoRandEarning(d.getDate(), d.getMonth(), d.getFullYear())
        );
        const maxVal = Math.max(...values, 100);
        const total = values.reduce((a, b) => a + b, 0);
        return {
            days: weekDays,
            earnings: values,
            maxEarning: maxVal,
            weekTotal: `${CURRENCY_SYMBOL} ${total.toFixed(2)}`,
            weekRange: `${formatDate(weekDays[0])} – ${formatDate(weekDays[6])}`,
        };
    }, [selectedYear, selectedMonth, selectedWeek]);

    const visibleTransactions = showAllTransactions
        ? TRANSACTIONS
        : TRANSACTIONS.slice(0, PREVIEW_COUNT);

    const pickerOptions: { label: string; value: number }[] =
        activePicker === "month"
            ? MONTHS.map((m, i) => ({ label: m, value: i }))
            : activePicker === "year"
            ? yearOptions.map((y) => ({ label: String(y), value: y }))
            : activePicker === "week"
            ? [0, 1, 2, 3].map((w) => ({ label: `Week ${w + 1}`, value: w }))
            : [];

    const handlePickOption = (val: number) => {
        if (activePicker === "month") setSelectedMonth(val);
        else if (activePicker === "year") setSelectedYear(val);
        else if (activePicker === "week") setSelectedWeek(val);
        setSelectedBarIdx(null);
        setActivePicker(null);
    };

    return (
        <SafeAreaView edges={["top"]} style={{ flex: 1, backgroundColor: "#F0F4F8" }}>
            {/* ── Header ── */}
            <View className="bg-white px-4 py-3 flex-row items-center justify-between border-b border-gray-100">
                <Pressable
                    onPress={() => router.back()}
                    accessibilityLabel="Go back"
                    className="w-9 h-9 items-center justify-center rounded-full active:bg-gray-100"
                >
                    <ArrowLeft size={20} color="#1f2937" />
                </Pressable>
                <Text className="text-base font-bold text-gray-900">
                    Earnings &amp; Wallet
                </Text>
                <Pressable
                    accessibilityLabel="Earnings info"
                    className="w-9 h-9 items-center justify-center rounded-full active:bg-gray-100"
                >
                    <Info size={20} color="#1f2937" />
                </Pressable>
            </View>

            <ScrollView
                style={{ flex: 1 }}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: 48 }}
            >
                <View className="gap-4 px-1 mt-3">
                    {/* ── Balance Card ── */}
                    <View className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                        <View className="flex-row items-center justify-between mb-1">
                            <Text className="text-sm text-gray-400">Available Balance</Text>
                            <View className="w-9 h-9 rounded-xl bg-blue-50 items-center justify-center">
                                <Wallet size={18} color="#2563eb" />
                            </View>
                        </View>
                        <Text className="text-3xl font-black text-gray-900 mb-4">
                            {CURRENCY_SYMBOL} 1,240.50
                        </Text>
                        <Pressable
                            onPress={() =>
                                router.push("/singleprovider-dashboard/earnings/withdrawer" as Href)
                            }
                            className="w-full py-3 rounded-xl bg-blue-600 active:bg-blue-700 flex-row items-center justify-center gap-2 shadow-sm"
                        >
                            <Wallet size={17} color="#ffffff" />
                            <Text className="text-white font-semibold text-sm">
                                Request Withdrawal
                            </Text>
                        </Pressable>
                    </View>

                    {/* ── Stats Row ── */}
                    <View className="flex-row gap-3">
                        <View className="flex-1 bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
                            <Text className="text-[10px] font-semibold text-gray-400 uppercase tracking-wide mb-1">
                                Pending Payouts
                            </Text>
                            <Text className="text-xl font-black text-gray-900">
                                {CURRENCY_SYMBOL} 320.00
                            </Text>
                        </View>
                        <View className="flex-1 bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
                            <Text className="text-[10px] font-semibold text-gray-400 uppercase tracking-wide mb-1">
                                Lifetime Earnings
                            </Text>
                            <Text className="text-xl font-black text-gray-900">
                                {CURRENCY_SYMBOL} 15,840.00
                            </Text>
                        </View>
                    </View>

                    {/* ── Weekly Revenue Chart ── */}
                    <View className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
                        {/* Chart header + dropdown pills */}
                        <View className="flex-row items-center justify-between mb-4">
                            <Text className="text-sm font-bold text-gray-900">
                                Weekly Revenue
                            </Text>
                            <View className="flex-row items-center gap-1.5">
                                <Pressable
                                    onPress={() => setActivePicker("month")}
                                    className="flex-row items-center gap-1 bg-gray-50 border border-gray-200 rounded-lg px-2 py-1 active:bg-gray-100"
                                >
                                    <Text className="text-xs text-gray-600 font-medium">
                                        {MONTHS[selectedMonth].slice(0, 3)}
                                    </Text>
                                    <ChevronDown size={11} color="#9ca3af" />
                                </Pressable>

                                <Pressable
                                    onPress={() => setActivePicker("year")}
                                    className="flex-row items-center gap-1 bg-gray-50 border border-gray-200 rounded-lg px-2 py-1 active:bg-gray-100"
                                >
                                    <Text className="text-xs text-gray-600 font-medium">
                                        {selectedYear}
                                    </Text>
                                    <ChevronDown size={11} color="#9ca3af" />
                                </Pressable>

                                <Pressable
                                    onPress={() => setActivePicker("week")}
                                    className="flex-row items-center gap-1 bg-gray-50 border border-gray-200 rounded-lg px-2 py-1 active:bg-gray-100"
                                >
                                    <Text className="text-xs text-gray-600 font-medium">
                                        Wk {selectedWeek + 1}
                                    </Text>
                                    <ChevronDown size={11} color="#9ca3af" />
                                </Pressable>
                            </View>
                        </View>

                        {/* Selected bar tooltip */}
                        {selectedBarIdx !== null && (
                            <View className="mb-3 px-3 py-2 rounded-xl bg-[#0C447C] flex-row items-center justify-between">
                                <Text className="text-xs font-medium text-[#E6F1FB]">
                                    {days[selectedBarIdx].toLocaleDateString("en-US", {
                                        weekday: "short",
                                        month: "short",
                                        day: "numeric",
                                    })}
                                </Text>
                                <Text className="text-xs font-bold text-[#B5D4F4]">
                                    {CURRENCY_SYMBOL} {earnings[selectedBarIdx].toFixed(2)}
                                </Text>
                            </View>
                        )}

                        {/* Bar chart */}
                        <View className="h-40 flex-row items-end justify-between gap-2 pt-2 border-b border-gray-100 pb-2">
                            {earnings.map((amt, i) => {
                                const heightPct = Math.max(8, Math.round((amt / maxEarning) * 100));
                                return (
                                    <Pressable
                                        key={DAY_LABELS[i]}
                                        onPress={() =>
                                            setSelectedBarIdx((prev) => (prev === i ? null : i))
                                        }
                                        className="flex-1 items-center justify-end h-full"
                                    >
                                        <View
                                            className="w-full max-w-[28px] rounded-t-md"
                                            style={{
                                                height: `${heightPct}%`,
                                                backgroundColor: earningColor(amt),
                                                opacity:
                                                    selectedBarIdx === null || selectedBarIdx === i
                                                        ? 1
                                                        : 0.45,
                                            }}
                                        />
                                    </Pressable>
                                );
                            })}
                        </View>

                        {/* Day labels */}
                        <View className="flex-row items-center justify-between mt-1.5">
                            {DAY_LABELS.map((day) => (
                                <Text
                                    key={day}
                                    className="flex-1 text-center text-[11px] text-gray-400"
                                >
                                    {day}
                                </Text>
                            ))}
                        </View>

                        {/* Week summary */}
                        <View className="flex-row items-center justify-between mt-3 pt-3 border-t border-gray-100">
                            <Text className="text-xs text-gray-400">Week total</Text>
                            <View className="items-end">
                                <Text className="text-sm font-bold text-gray-900">
                                    {weekTotal}
                                </Text>
                                <Text className="text-[10px] text-gray-400">{weekRange}</Text>
                            </View>
                        </View>

                        {/* Color legend */}
                        <View className="flex-row items-center gap-3 mt-3 flex-wrap">
                            {[
                                { color: "#B5D4F4", label: `${CURRENCY_SYMBOL} 0` },
                                { color: "#85B7EB", label: `<${CURRENCY_SYMBOL} 30` },
                                { color: "#378ADD", label: `<${CURRENCY_SYMBOL} 60` },
                                { color: "#185FA5", label: `<${CURRENCY_SYMBOL} 90` },
                                { color: "#0C447C", label: `${CURRENCY_SYMBOL} 90+` },
                            ].map(({ color, label }) => (
                                <View key={label} className="flex-row items-center gap-1">
                                    <View
                                        className="w-2.5 h-2.5 rounded-sm"
                                        style={{ backgroundColor: color }}
                                    />
                                    <Text className="text-[10px] text-gray-400">{label}</Text>
                                </View>
                            ))}
                        </View>
                    </View>

                    {/* ── Recent Transactions ── */}
                    <View>
                        <View className="flex-row items-center justify-between mb-3 px-2">
                            <Text className="text-[17px] font-black text-gray-900">
                                Recent Transactions
                            </Text>
                            <Pressable
                                onPress={() => setShowAllTransactions(!showAllTransactions)}
                                className="bg-blue-50 px-3 py-1.5 rounded-xl active:opacity-80"
                            >
                                <Text className="text-[12px] font-bold text-blue-600">
                                    {showAllTransactions ? "Show Less" : "See All"}
                                </Text>
                            </Pressable>
                        </View>

                        <View className="gap-3">
                            {visibleTransactions.map((tx) => {
                                const TxIcon = tx.Icon;
                                return (
                                    <View
                                        key={tx.id}
                                        className="bg-white rounded-2xl px-4 py-3.5 shadow-sm border border-gray-100 flex-row items-center justify-between"
                                    >
                                        <View className="flex-row items-center gap-3 flex-1 pr-2">
                                            <View
                                                className={`w-11 h-11 rounded-full items-center justify-center shrink-0 ${tx.iconBg}`}
                                            >
                                                <TxIcon size={22} color={tx.iconColor} />
                                            </View>
                                            <View className="flex-1">
                                                <Text className="text-sm font-bold text-gray-900">
                                                    {tx.title}
                                                </Text>
                                                <Text className="text-xs text-gray-400">
                                                    {tx.subtitle}
                                                </Text>
                                            </View>
                                        </View>
                                        <View className="items-end shrink-0">
                                            <Text className={`text-sm font-bold ${tx.amountColor}`}>
                                                {tx.amount}
                                            </Text>
                                            <Text className="text-[11px] text-gray-400">
                                                {tx.status}
                                            </Text>
                                        </View>
                                    </View>
                                );
                            })}
                        </View>

                        {TRANSACTIONS.length > PREVIEW_COUNT && (
                            <Pressable
                                onPress={() => setShowAllTransactions((v) => !v)}
                                className="w-full mt-4 py-3 rounded-2xl border-2 border-blue-100 bg-blue-50 active:bg-blue-100 flex-row items-center justify-center gap-2"
                            >
                                <Text className="text-[13px] font-bold text-blue-600">
                                    {showAllTransactions ? "Show Less" : "See All Transactions"}
                                </Text>
                                {showAllTransactions ? (
                                    <ChevronUp size={15} color="#2563eb" />
                                ) : (
                                    <ChevronDown size={15} color="#2563eb" />
                                )}
                            </Pressable>
                        )}
                    </View>
                </View>
            </ScrollView>

            {/* Filter Picker Modal */}
            <Modal
                visible={activePicker !== null}
                transparent
                animationType="fade"
                onRequestClose={() => setActivePicker(null)}
            >
                <Pressable
                    className="flex-1 bg-black/40 justify-center px-6"
                    onPress={() => setActivePicker(null)}
                >
                    <View className="bg-white rounded-2xl overflow-hidden max-h-[60%]">
                        <ScrollView>
                            {pickerOptions.map((opt) => (
                                <Pressable
                                    key={opt.value}
                                    onPress={() => handlePickOption(opt.value)}
                                    className="px-5 py-3.5 border-b border-gray-100 active:bg-blue-50"
                                >
                                    <Text className="text-sm font-semibold text-gray-800">
                                        {opt.label}
                                    </Text>
                                </Pressable>
                            ))}
                        </ScrollView>
                    </View>
                </Pressable>
            </Modal>
        </SafeAreaView>
    );
}
