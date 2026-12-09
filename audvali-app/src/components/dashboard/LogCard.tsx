import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { IColaboradorLog, ILogAtividade } from "@/modules/log-atividades/log-atividade.model";
import { Colors } from "../../assets/colors/paleta01";

interface Props {
    log: ILogAtividade;
}

const ACAO_LABEL: Record<string, string> = {
    login: "Realizou login",
    logout: "Realizou logout",
    criar: "Criou",
    atualizar: "Atualizou",
    deletar: "Excluiu",
    exportar: "Exportou",
    trocar_senha: "Alterou a senha",
};

export function LogCard({ log }: Props) {
    const data = new Date(log.criadoEm);

    const dataFormatada = data.toLocaleString("pt-BR", {
        dateStyle: "short",
        timeStyle: "short",
    });

    function isColaboradorLog(
        colaborador: IColaboradorLog | string | null
    ): colaborador is IColaboradorLog {
        return (
            typeof colaborador === "object" &&
            colaborador !== null &&
            "_id" in colaborador &&
            "nome" in colaborador
        );
    }

    return (
        <View style={styles.card}>
            <View style={styles.header}>
                <View style={styles.acaoContainer}>
                    <Text style={styles.acao}>
                        {ACAO_LABEL[log.acao] ?? log.acao}
                    </Text>

                    {log.recurso && (
                        <Text style={styles.recurso}>
                            {log.recurso}
                        </Text>
                    )}
                </View>

                <View
                    style={[
                        styles.status,
                        log.sucesso ? styles.sucesso : styles.falha,
                    ]}
                >
                    <Ionicons
                        name={log.sucesso ? "checkmark-circle" : "alert-circle"}
                        size={14}
                        color={log.sucesso ? Colors.brand.green : Colors.brand.red}
                    />

                    <Text
                        style={[
                            styles.statusTexto,
                            {
                                color: log.sucesso
                                    ? Colors.brand.green
                                    : Colors.brand.red,
                            },
                        ]}
                    >
                        {log.sucesso ? "Sucesso" : "Falha"}
                    </Text>
                </View>
            </View>

            <Text style={styles.identificador}>
                Colaborador: {
                    isColaboradorLog(log.colaboradorId)
                        ? log.colaboradorId.nome
                        : "Colaborador não identificado"
                }
            </Text>

            {isColaboradorLog(log.colaboradorId) && (
                <Text style={styles.identificador}>
                    {log.colaboradorId.email}
                </Text>
            )}

            {log.recursoId && (
                <Text style={styles.identificador}>
                    ID do recurso: {log.recursoId}
                </Text>
            )}

            <View style={styles.footer}>
                <Ionicons
                    name="time-outline"
                    size={15}
                    color={Colors.brand.gray}
                />

                <Text style={styles.data}>{dataFormatada}</Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: Colors.brand.surface,
        borderWidth: 1,
        borderColor: Colors.brand.border,
        borderRadius: 12,
        padding: 16,
        gap: 12,
        elevation: 2,
    },

    header: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 8,
    },

    acaoContainer: {
        flex: 1,
        gap: 4,
    },

    acao: {
        fontSize: 15,
        fontWeight: "700",
        color: Colors.brand.lightest,
    },

    recurso: {
        fontSize: 12,
        color: Colors.brand.gray,
        textTransform: "capitalize",
    },

    status: {
        flexDirection: "row",
        alignItems: "center",
        gap: 4,
        paddingHorizontal: 9,
        paddingVertical: 5,
        borderRadius: 20,
    },

    sucesso: {
        backgroundColor: "#123D30",
    },

    falha: {
        backgroundColor: "#4A1717",
    },

    statusTexto: {
        fontSize: 11,
        fontWeight: "600",
    },

    identificador: {
        fontSize: 12,
        color: Colors.brand.gray,
    },

    footer: {
        flexDirection: "row",
        alignItems: "center",
        gap: 6,
        borderTopWidth: 1,
        borderTopColor: Colors.brand.border,
        paddingTop: 10,
    },

    data: {
        fontSize: 12,
        color: Colors.brand.gray,
    },
});