import { View, Text, FlatList, StyleSheet } from "react-native";

import { ILogResponse } from "@/modules/log-atividades/log-atividade.model";

import { LogCard } from "./LogCard";
import { Colors } from "../../assets/colors/paleta01";

interface Props {
    dados: ILogResponse | null;
    carregando: boolean;
    erro: string | null;
}

export function LogsLista({
    dados,
    carregando,
    erro,
}: Props) {
    if (carregando && !dados) {
        return <Text style={styles.info}>Carregando atividades...</Text>;
    }

    if (erro && !dados) {
        return <Text style={styles.erro}>{erro}</Text>;
    }

    if (!dados || dados.itens.length === 0) {
        return (
            <Text style={styles.info}>
                Nenhuma atividade encontrada.
            </Text>
        );
    }

    return (
        <View style={styles.container}>
            <View style={styles.tituloContainer}>
                <Text style={styles.titulo}>Atividades registradas</Text>

                <Text style={styles.total}>
                    {dados.total} registros
                </Text>
            </View>

            {erro && <Text style={styles.erro}>{erro}</Text>}

            {carregando && (
                <Text style={styles.info}>Atualizando atividades...</Text>
            )}

            {dados.itens.map((log) => (
                <LogCard key={log._id} log={log} />
            ))}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        gap: 12,
    },

    tituloContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },

    titulo: {
        fontSize: 17,
        fontWeight: "700",
        color: Colors.brand.lightest,
    },

    total: {
        fontSize: 12,
        color: Colors.brand.primary,
        fontWeight: "600",
    },

    info: {
        color: Colors.brand.gray,
        textAlign: "center",
        padding: 20,
    },

    erro: {
        color: Colors.brand.red,
        fontSize: 13,
        fontWeight: "500",
    },
});