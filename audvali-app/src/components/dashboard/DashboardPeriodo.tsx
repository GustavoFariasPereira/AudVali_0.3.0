import { useState } from "react";
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    ActivityIndicator,
} from "react-native";

import { DateField } from "./DateField";

interface Props {
    onBuscar: (inicio: Date, fim: Date) => Promise<void>;
    carregando: boolean;
}

function inicioDoDia(data: Date) {
    const novaData = new Date(data);
    novaData.setHours(0, 0, 0, 0);
    return novaData;
}

function fimDoDia(data: Date) {
    const novaData = new Date(data);
    novaData.setHours(23, 59, 59, 999);
    return novaData;
}

export function DashboardPeriodo({
    onBuscar,
    carregando,
}: Props) {
    const hoje = new Date();

    const [inicio, setInicio] = useState<Date | null>(
        new Date(
            hoje.getFullYear(),
            hoje.getMonth(),
            hoje.getDate() - 7
        )
    );

    const [fim, setFim] = useState<Date | null>(hoje);

    const periodoInvalido =
        !inicio ||
        !fim ||
        inicio.getTime() > fim.getTime();

    async function buscar() {
        if (periodoInvalido || carregando) return;

        await onBuscar(
            inicioDoDia(inicio),
            fimDoDia(fim)
        );
    }

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.titulo}>
                    Indicadores gerais
                </Text>

                <Text style={styles.descricao}>
                    Selecione o período para consulta.
                </Text>
            </View>

            <View style={styles.datas}>
                <DateField
                    label="Data inicial"
                    value={inicio}
                    onChange={setInicio}
                />

                <DateField
                    label="Data final"
                    value={fim}
                    onChange={setFim}
                />
            </View>

            {periodoInvalido && (
                <Text style={styles.erro}>
                    Informe um período válido.
                </Text>
            )}

            <TouchableOpacity
                style={[
                    styles.botao,
                    (periodoInvalido || carregando) &&
                        styles.botaoDesabilitado,
                ]}
                onPress={buscar}
                disabled={periodoInvalido || carregando}
                activeOpacity={0.8}
            >
                {carregando ? (
                    <ActivityIndicator color="#FFFFFF" />
                ) : (
                    <Text style={styles.botaoTexto}>
                        Buscar indicadores
                    </Text>
                )}
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: "#FFFFFF",
        borderRadius: 12,
        padding: 16,
        gap: 14,
        elevation: 2,
    },

    header: {
        gap: 4,
    },

    titulo: {
        fontSize: 17,
        fontWeight: "700",
        color: "#1E293B",
    },

    descricao: {
        fontSize: 12,
        color: "#64748B",
    },

    datas: {
        flexDirection: "row",
        gap: 10,
    },

    botao: {
        height: 46,
        backgroundColor: "#2563EB",
        borderRadius: 8,
        alignItems: "center",
        justifyContent: "center",
    },

    botaoDesabilitado: {
        opacity: 0.5,
    },

    botaoTexto: {
        color: "#FFFFFF",
        fontWeight: "600",
        fontSize: 14,
    },

    erro: {
        color: "#DC2626",
        fontSize: 12,
    },
});