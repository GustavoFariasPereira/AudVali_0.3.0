import { create } from "zustand";

import { obterDashboard } from "@/modules/dashboards/dashboard.service";
import { logAtividade } from "@/modules/log-atividades/log-atividade.service";

import { IDashboard } from "@/modules/dashboards/dashboard.model";

import type {
    IFiltroLogs,
    ILogResponse,
} from "@/modules/log-atividades/log-atividade.model";

interface IDashboardStore {
    // Indicadores
    dashboard: IDashboard | null;
    carregandoDashboard: boolean;
    erroDashboard: string | null;

    // Logs
    logs: ILogResponse | null;
    filtros: IFiltroLogs;
    carregandoLogs: boolean;
    erroLogs: string | null;

    // Ações
    buscarIndicadores: (inicio: Date, fim: Date) => Promise<void>;

    buscarLogs: (filtros?: Partial<IFiltroLogs>) => Promise<void>;

    atualizarFiltros: (filtros: Partial<IFiltroLogs>) => void;

    mudarPagina: (pagina: number) => Promise<void>;

    limparDashboard: () => void;
}

const filtrosIniciais: IFiltroLogs = {
    pagina: 1,
    limite: 10,
};

export const useDashboardStore = create<IDashboardStore>(
    (set, get) => ({
        dashboard: null,
        carregandoDashboard: false,
        erroDashboard: null,

        logs: null,
        filtros: filtrosIniciais,
        carregandoLogs: false,
        erroLogs: null,

        async buscarIndicadores(inicio, fim) {
            set({
                carregandoDashboard: true,
                erroDashboard: null,
            });

            try {
                const dados =
                    await obterDashboard(
                        inicio,
                        fim
                    );

                set({
                    dashboard: dados,
                });
            } catch {
                set({
                    erroDashboard: "Não foi possível carregar os indicadores.",
                });
            } finally {
                set({
                    carregandoDashboard: false,
                });
            }
        },

        async buscarLogs(novosFiltros) {
            const filtrosAtuais = get().filtros;

            const filtrosAtualizados = {
                ...filtrosAtuais,
                ...novosFiltros,
            };

            set({
                filtros: filtrosAtualizados,
                carregandoLogs: true,
                erroLogs: null,
            });

            try {
                const dados =
                    await logAtividade(
                        filtrosAtualizados
                    );

                set({
                    logs: dados,
                });
            } catch {
                set({
                    erroLogs: "Não foi possível carregar os registros.",
                });
            } finally {
                set({
                    carregandoLogs: false,
                });
            }
        },

        atualizarFiltros(novosFiltros) {
            set((state) => ({
                filtros: {
                    ...state.filtros,
                    ...novosFiltros,
                },
            }));
        },

        async mudarPagina(pagina) {
            await get().buscarLogs({ pagina });
        },

        limparDashboard() {
            set({
                dashboard: null,
                logs: null,
                filtros: filtrosIniciais,
                erroDashboard: null,
                erroLogs: null,
                carregandoDashboard: false,
                carregandoLogs: false,
            });
        },
    })
);