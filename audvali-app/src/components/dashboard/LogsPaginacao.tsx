import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    ActivityIndicator,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { Colors } from "../../assets/colors/paleta01";

interface Props {
    pagina: number;
    totalPaginas: number;
    onMudarPagina: (pagina: number) => Promise<void>;
    carregando: boolean;
}

export function LogsPaginacao({
    pagina,
    totalPaginas,
    onMudarPagina,
    carregando,
}: Props) {
    const paginaAnterior = pagina > 1;
    const proximaPagina = pagina < totalPaginas;

    if (totalPaginas <= 1) return null;

    return (
        <View style={styles.container}>
            <TouchableOpacity
                style={[
                    styles.botao,
                    !paginaAnterior && styles.desabilitado,
                ]}
                disabled={!paginaAnterior || carregando}
                onPress={() => onMudarPagina(pagina - 1)}
            >
                <Ionicons
                    name="chevron-back"
                    size={20}
                    color={Colors.brand.primary}
                />

                <Text style={styles.textoBotao}>Anterior</Text>
            </TouchableOpacity>

            <View style={styles.info}>
                {carregando ? (
                    <ActivityIndicator
                        size="small"
                        color={Colors.brand.primary}
                    />
                ) : (
                    <Text style={styles.textoPagina}>
                        {pagina} de {totalPaginas}
                    </Text>
                )}
            </View>

            <TouchableOpacity
                style={[
                    styles.botao,
                    !proximaPagina && styles.desabilitado,
                ]}
                disabled={!proximaPagina || carregando}
                onPress={() => onMudarPagina(pagina + 1)}
            >
                <Text style={styles.textoBotao}>Próxima</Text>

                <Ionicons
                    name="chevron-forward"
                    size={20}
                    color={Colors.brand.primary}
                />
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        backgroundColor: Colors.brand.surface,
        borderWidth: 1,
        borderColor: Colors.brand.border,
        borderRadius: 10,
        padding: 10,
    },

    botao: {
        flexDirection: "row",
        alignItems: "center",
        gap: 4,
        padding: 8,
    },

    desabilitado: {
        opacity: 0.3,
    },

    textoBotao: {
        fontSize: 12,
        fontWeight: "600",
        color: Colors.brand.lightest,
    },

    info: {
        minWidth: 55,
        alignItems: "center",
    },

    textoPagina: {
        fontSize: 13,
        fontWeight: "700",
        color: Colors.brand.lightest,
    },
});