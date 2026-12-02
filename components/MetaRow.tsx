// components/MetaRow.tsx
import { Fragment } from "react";
import { Text, View } from "react-native";


export function Dot({ className = "bg-gray-400" }: { className?: string }) {
    return <View className={`w-1 h-1 rounded-full mx-1.5 ${className}`} />;
}

type MetaRowProps = {
    items: (string | undefined)[];
    textClassName?: string;
};

export function MetaRow({ items, textClassName = "text-[12px] text-gray-400" }: MetaRowProps) {
    const visible = items.filter(Boolean);
    return (
        <View className="flex-row items-center">
            {visible.map((item, i) => (
                <Fragment key={i}>
                    {i > 0 && <Dot />}
                    <Text className={textClassName}>{item}</Text>
                </Fragment>
            ))}
        </View>
    );
}