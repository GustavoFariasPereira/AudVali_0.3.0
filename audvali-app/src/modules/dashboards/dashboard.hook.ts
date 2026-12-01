import { useDashboardStore } from "@/stores/useDashboardStore";

export function useDashboard() {
    const dashboard = useDashboardStore(
        (state) => state.dashboard
    );

    const carregandoDashboard = useDashboardStore(
        (state) => state.carregandoDashboard
    );

    const erroDashboard = useDashboardStore(
        (state) => state.erroDashboard
    );

    const logs = useDashboardStore(
        (state) => state.logs
    );

    const filtros = useDashboardStore(
        (state) => state.filtros
    );

    const carregandoLogs = useDashboardStore(
        (state) => state.carregandoLogs
    );

    const erroLogs = useDashboardStore(
        (state) => state.erroLogs
    );

    const buscarIndicadores = useDashboardStore(
        (state) => state.buscarIndicadores
    );

    const buscarLogs = useDashboardStore(
        (state) => state.buscarLogs
    );

    const atualizarFiltros = useDashboardStore(
        (state) => state.atualizarFiltros
    );

    const mudarPagina = useDashboardStore(
        (state) => state.mudarPagina
    );

    return {
        dashboard,
        carregandoDashboard,
        erroDashboard,

        logs,
        filtros,
        carregandoLogs,
        erroLogs,

        buscarIndicadores,
        buscarLogs,
        atualizarFiltros,
        mudarPagina,
    };
}