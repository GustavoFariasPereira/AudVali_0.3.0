import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Colors } from "../../assets/colors/paleta01";

interface Props {
    titulo: string;
    valor: number;
    icone: keyof typeof Ionicons.glyphMap;
}

export function IndicadorCard({ titulo, valor, icone }: Props) {
return (
    <View style={styles.card}>
        <View style={styles.iconContainer}>
            <Ionicons
                name={icone}
                size={24}
                color={Colors.brand.primary}
            />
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
        backgroundColor: Colors.brand.surface,
        borderWidth: 1,
        borderColor: Colors.brand.border,
        borderRadius: 12,
        padding: 16,
        gap: 10,
        elevation: 2,
    },

    iconContainer: {
        width: 42,
        height: 42,
        borderRadius: 10,
        backgroundColor: Colors.brand.darkest,
        borderWidth: 1,
        borderColor: Colors.brand.border,
        alignItems: "center",
        justifyContent: "center",
    },

    valor: {
        fontSize: 26,
        fontWeight: "700",
        color: Colors.brand.lightest,
    },

    titulo: {
        fontSize: 13,
        color: Colors.brand.gray,
    },
});