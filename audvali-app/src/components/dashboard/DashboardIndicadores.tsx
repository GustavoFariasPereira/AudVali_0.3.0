import { View, Text, StyleSheet } from "react-native";

import { IDashboard } from "@/modules/dashboards/dashboard.model";

import { IndicadorCard } from "./IndicadorCard";
import { Colors } from "../../assets/colors/paleta01";

interface Props {
    dados: IDashboard | null;
    carregando: boolean;
    erro: string | null;
}

export function DashboardIndicadores({
    dados,
    carregando,
    erro,
}: Props) {
    if (carregando && !dados) {
        return <Text style={styles.info}>Carregando indicadores...</Text>;
    }

    if (erro && !dados) {
        return <Text style={styles.erro}>{erro}</Text>;
    }

    if (!dados) {
        return (
            <Text style={styles.info}>
                Selecione um período para consultar os indicadores.
            </Text>
        );
    }

    return (
        <View style={styles.container}>
            {erro && <Text style={styles.erro}>{erro}</Text>}

            <View style={styles.lista}>
                <IndicadorCard
                    titulo="Colaboradores ativos"
                    valor={dados.colaboradoresAtivos}
                    icone="people-outline"
                />

                <IndicadorCard
                    titulo="Atividades realizadas"
                    valor={dados.atividadesRealizadas}
                    icone="pulse-outline"
                />

                <IndicadorCard
                    titulo="Total de auditorias"
                    valor={dados.totalAuditorias}
                    icone="clipboard-outline"
                />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        gap: 10,
    },

    lista: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 10,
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