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
import { Colors } from "../../assets/colors/paleta01";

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
                    themeVariant="dark"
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
        color: Colors.brand.lightest,
    },

    campo: {
        minHeight: 46,
        justifyContent: "center",
        backgroundColor: Colors.brand.darkest,
        borderWidth: 1,
        borderColor: Colors.brand.border,
        borderRadius: 8,
        paddingHorizontal: 12,
    },

    valor: {
        color: Colors.brand.lightest,
        fontSize: 13,
    },

    limpar: {
        alignSelf: "flex-end",
    },

    textoLimpar: {
        fontSize: 11,
        color: Colors.brand.primary,
        fontWeight: "600",
    },

    modalFundo: {
        flex: 1,
        justifyContent: "flex-end",
        backgroundColor: "rgba(0,0,0,0.65)",
    },

    modalConteudo: {
        backgroundColor: Colors.brand.surface,
        borderTopLeftRadius: 18,
        borderTopRightRadius: 18,
        padding: 16,
        borderWidth: 1,
        borderColor: Colors.brand.border,
    },

    modalHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        paddingBottom: 12,
    },

    acaoModal: {
        color: Colors.brand.primary,
        fontWeight: "700",
        fontSize: 14,
    },
});  