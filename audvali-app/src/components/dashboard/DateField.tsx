import { useState } from "react";
import {
    View,
    Text,
    TouchableOpacity,
    Modal,
    Platform,
    StyleSheet,
} from "react-native";

import DateTimePicker, {
    DateTimePickerEvent,
} from "@react-native-community/datetimepicker";

interface Props {
    label: string;
    value: Date | null | undefined;
    onChange: (date: Date | null) => void;
}

function formatarData(data?: Date | null) {
    if (!data) return "Selecionar data";

    return data.toLocaleDateString("pt-BR");
}

export function DateField({ label, value, onChange }: Props) {
    const [visivel, setVisivel] = useState(false);
    const [dataTemporaria, setDataTemporaria] = useState(
        value ?? new Date()
    );

    function abrir() {
        setDataTemporaria(value ?? new Date());
        setVisivel(true);
    }

    function tratarAlteracao(
        event: DateTimePickerEvent,
        dataSelecionada?: Date
    ) {
        if (Platform.OS === "android") {
            setVisivel(false);

            if (event.type === "set" && dataSelecionada) {
                onChange(dataSelecionada);
            }

            return;
        }

        if (dataSelecionada) {
            setDataTemporaria(dataSelecionada);
        }
    }

    function confirmar() {
        onChange(dataTemporaria);
        setVisivel(false);
    }

    return (
        <View style={styles.container}>
            <Text style={styles.label}>{label}</Text>

            <TouchableOpacity
                style={styles.campo}
                onPress={abrir}
                activeOpacity={0.7}
            >
                <Text style={styles.valor}>
                    {formatarData(value)}
                </Text>
            </TouchableOpacity>

            {value && (
                <TouchableOpacity
                    onPress={() => onChange(null)}
                    style={styles.limpar}
                >
                    <Text style={styles.textoLimpar}>Limpar</Text>
                </TouchableOpacity>
            )}

            {visivel && Platform.OS === "android" && (
                <DateTimePicker
                    value={dataTemporaria}
                    mode="date"
                    display="default"
                    onChange={tratarAlteracao}
                    maximumDate={new Date()}
                />
            )}

            {Platform.OS === "ios" && (
                <Modal
                    visible={visivel}
                    transparent
                    animationType="slide"
                    onRequestClose={() => setVisivel(false)}
                >
                    <View style={styles.modalFundo}>
                        <View style={styles.modalConteudo}>
                            <View style={styles.modalHeader}>
                                <TouchableOpacity
                                    onPress={() => setVisivel(false)}
                                >
                                    <Text style={styles.acaoModal}>
                                        Cancelar
                                    </Text>
                                </TouchableOpacity>

                                <TouchableOpacity onPress={confirmar}>
                                    <Text style={styles.acaoModal}>
                                        Confirmar
                                    </Text>
                                </TouchableOpacity>
                            </View>

                            <DateTimePicker
                                value={dataTemporaria}
                                mode="date"
                                display="spinner"
                                onChange={tratarAlteracao}
                                maximumDate={new Date()}
                            />
                        </View>
                    </View>
                </Modal>
            )}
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
        minHeight: 46,
        justifyContent: "center",
        backgroundColor: "#FFFFFF",
        borderWidth: 1,
        borderColor: "#CBD5E1",
        borderRadius: 8,
        paddingHorizontal: 12,
    },

    valor: {
        color: "#1E293B",
        fontSize: 13,
    },

    limpar: {
        alignSelf: "flex-end",
    },

    textoLimpar: {
        fontSize: 11,
        color: "#64748B",
    },

    modalFundo: {
        flex: 1,
        justifyContent: "flex-end",
        backgroundColor: "rgba(0,0,0,0.4)",
    },

    modalConteudo: {
        backgroundColor: "#FFFFFF",
        borderTopLeftRadius: 18,
        borderTopRightRadius: 18,
        padding: 16,
    },

    modalHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        paddingBottom: 12,
    },

    acaoModal: {
        color: "#2563EB",
        fontWeight: "600",
    },
});