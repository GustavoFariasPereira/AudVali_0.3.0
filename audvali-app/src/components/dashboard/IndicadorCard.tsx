import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

interface Props {
    titulo: string;
    valor: number;
    icone: keyof typeof Ionicons.glyphMap;
}

export function IndicadorCard({ titulo, valor, icone }: Props) {
    return (
        <View style={styles.card}>
            <View style={styles.iconContainer}>
                <Ionicons name={icone} size={24} color="#2563EB" />
            </View>

            <Text style={styles.valor}>{valor}</Text>

            <Text style={styles.titulo}>{titulo}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        flex: 1,
        minWidth: 145,
        backgroundColor: "#FFFFFF",
        borderRadius: 12,
        padding: 16,
        gap: 10,
        elevation: 2,
    },

    iconContainer: {
        width: 42,
        height: 42,
        borderRadius: 10,
        backgroundColor: "#EFF6FF",
        alignItems: "center",
        justifyContent: "center",
    },

    valor: {
        fontSize: 26,
        fontWeight: "700",
        color: "#1E293B",
    },

    titulo: {
        fontSize: 13,
        color: "#64748B",
    },
});