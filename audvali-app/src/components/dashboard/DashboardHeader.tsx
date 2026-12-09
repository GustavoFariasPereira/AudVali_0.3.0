
import { Colors } from "../../assets/colors/paleta01";
import { StyleSheet, Text, View } from "react-native";

export function DashboardHeader() {
    return (
        <View style={styles.container}>
            <View style={styles.textContainer}>
                <Text style={styles.subtitulo}>
                    AUDVALI • ADMINISTRAÇÃO
                </Text>

                <Text style={styles.titulo}>
                    Dashboard
                </Text>

                <Text style={styles.descricao}>
                    Acompanhe os indicadores, atividades e registros
                    realizados na plataforma.
                </Text>
            </View>

            <View style={styles.indicador}>
                <View style={styles.indicadorPonto} />
                <Text style={styles.indicadorTexto}>
                    Painel administrativo
                </Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        width: "100%",
        gap: 14,
        marginBottom: 24,
    },

    textContainer: {
        gap: 6,
    },

    subtitulo: {
        fontSize: 11,
        fontWeight: "700",
        letterSpacing: 1.2,
        color: Colors.brand.primary,
    },

    titulo: {
        fontSize: 28,
        fontWeight: "800",
        color: Colors.brand.lightest,
    },

    descricao: {
        fontSize: 14,
        lineHeight: 21,
        color: Colors.brand.gray,
    },

    indicador: {
        flexDirection: "row",
        alignItems: "center",
        alignSelf: "flex-start",
        gap: 8,
        backgroundColor: Colors.brand.surface,
        borderWidth: 1,
        borderColor: Colors.brand.border,
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 8,
    },

    indicadorPonto: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: Colors.brand.green,
    },

    indicadorTexto: {
        fontSize: 12,
        fontWeight: "600",
        color: Colors.brand.lightest,
    },
});