import { useState } from "react";
import {
    View,
    Text,
    TouchableOpacity,
    Modal,
    FlatList,
    StyleSheet,
} from "react-native";

interface Opcao {
    label: string;
    value: string;
}

interface Props {
    label: string;
    value: string;
    options: Opcao[];
    onChange: (value: string) => void;
}

export function FiltroSelect({
    label,
    value,
    options,
    onChange,
}: Props) {
    const [visivel, setVisivel] = useState(false);

    const selecionado = options.find(
        (opcao) => opcao.value === value
    );

    return (
        <View style={styles.container}>
            <Text style={styles.label}>{label}</Text>

            <TouchableOpacity
                style={styles.campo}
                onPress={() => setVisivel(true)}
                activeOpacity={0.7}
            >
                <Text style={styles.valor} numberOfLines={1}>
                    {selecionado?.label ?? "Todos"}
                </Text>
            </TouchableOpacity>

            <Modal
                visible={visivel}
                transparent
                animationType="fade"
                onRequestClose={() => setVisivel(false)}
            >
                <View style={styles.fundo}>
                    <View style={styles.modal}>
                        <Text style={styles.titulo}>
                            {label}
                        </Text>

                        <FlatList
                            data={[
                                { label: "Todos", value: "" },
                                ...options,
                            ]}
                            keyExtractor={(item) => item.value || "todos"}
                            renderItem={({ item }) => {
                                const ativo = item.value === value;

                                return (
                                    <TouchableOpacity
                                        style={styles.opcao}
                                        onPress={() => {
                                            onChange(item.value);
                                            setVisivel(false);
                                        }}
                                    >
                                        <Text
                                            style={[
                                                styles.opcaoTexto,
                                                ativo && styles.opcaoAtiva,
                                            ]}
                                        >
                                            {item.label}
                                        </Text>
                                    </TouchableOpacity>
                                );
                            }}
                        />

                        <TouchableOpacity
                            style={styles.fechar}
                            onPress={() => setVisivel(false)}
                        >
                            <Text style={styles.fecharTexto}>
                                Fechar
                            </Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        gap: 6,
    },

    label: {
        fontSize: 13,
        fontWeight: "600",
        color: "#475569",
    },

    campo: {
        height: 46,
        justifyContent: "center",
        paddingHorizontal: 12,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: "#CBD5E1",
        backgroundColor: "#FFFFFF",
    },

    valor: {
        fontSize: 13,
        color: "#1E293B",
    },

    fundo: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.4)",
        justifyContent: "center",
        padding: 24,
    },

    modal: {
        maxHeight: "75%",
        backgroundColor: "#FFFFFF",
        borderRadius: 14,
        padding: 18,
    },

    titulo: {
        fontSize: 17,
        fontWeight: "700",
        color: "#1E293B",
        marginBottom: 12,
    },

    opcao: {
        paddingVertical: 14,
        borderBottomWidth: 1,
        borderBottomColor: "#F1F5F9",
    },

    opcaoTexto: {
        color: "#475569",
        fontSize: 14,
    },

    opcaoAtiva: {
        color: "#2563EB",
        fontWeight: "700",
    },

    fechar: {
        alignItems: "center",
        padding: 12,
        marginTop: 8,
    },

    fecharTexto: {
        color: "#2563EB",
        fontWeight: "600",
    },
});