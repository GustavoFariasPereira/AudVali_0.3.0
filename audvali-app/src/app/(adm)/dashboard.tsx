import { ScrollView, StyleSheet, View } from "react-native";

import { useDashboard } from "@/modules/dashboards/dashboard.hook";

import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { DashboardPeriodo } from "@/components/dashboard/DashboardPeriodo";
import { DashboardIndicadores } from "@/components/dashboard/DashboardIndicadores";
import { LogsFiltros } from "@/components/dashboard/LogsFiltros";
import { LogsLista } from "@/components/dashboard/LogsLista";
import { LogsPaginacao } from "@/components/dashboard/LogsPaginacao";
import { useEffect } from "react";
import { IColaboradorLog } from "@/modules/log-atividades/log-atividade.model";
import { Colors } from "../../assets/colors/paleta01";

export default function DashboardScreen() {
    const {
        dashboard,
        carregandoDashboard,
        erroDashboard,
        buscarIndicadores,

        logs,
        filtros,
        carregandoLogs,
        erroLogs,
        buscarLogs,
        atualizarFiltros,
        mudarPagina,
    } = useDashboard();

    useEffect(() => {
        buscarLogs({ pagina: 1 });
    }, [buscarLogs]);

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

    const colaboradores = [
        ...new Map(
            (logs?.itens ?? [])
                .map((log) => {
                    const colaborador = log.colaboradorId;

                    if (!isColaboradorLog(colaborador)) {
                        return null;
                    }

                    return [
                        colaborador._id,
                        {
                            id: colaborador._id,
                            nome: colaborador.nome,
                        },
                    ] as const;
                })
                .filter((item) => item !== null)
        ).values(),
    ];

    return (
        <ScrollView
            style={styles.container}
            contentContainerStyle={styles.content}
            showsVerticalScrollIndicator={false}
        >
            <DashboardHeader />

            <DashboardPeriodo
                onBuscar={buscarIndicadores}
                carregando={carregandoDashboard}
            />

            <DashboardIndicadores
                dados={dashboard}
                carregando={carregandoDashboard}
                erro={erroDashboard}
            />

            <View style={styles.separador} />

            <LogsFiltros
                filtros={filtros}
                colaboradores={colaboradores}
                onAtualizar={atualizarFiltros}
                onBuscar={() => buscarLogs({ pagina: 1 })}
                carregando={carregandoLogs}
            />

            <LogsLista
                dados={logs}
                carregando={carregandoLogs}
                erro={erroLogs}
            />

            {logs && (
                <LogsPaginacao
                    pagina={logs.pagina}
                    totalPaginas={logs.totalPaginas}
                    onMudarPagina={mudarPagina}
                    carregando={carregandoLogs}
                />
            )}
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.brand.darkest,
    },

    content: {
        padding: 16,
        paddingBottom: 32,
        gap: 20,
    },

    separador: {
        height: 1,
        backgroundColor: Colors.brand.border,
    },
});