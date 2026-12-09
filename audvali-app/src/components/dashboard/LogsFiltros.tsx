import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    ActivityIndicator,
} from "react-native";

import {
    ACOES_LOG,
    RECURSOS_LOG,
    IFiltroLogs,
} from "@/modules/log-atividades/log-atividade.model";

import { DateField } from "./DateField";
import { FiltroSelect } from "./FiltroSelect";
import { Colors } from "../../assets/colors/paleta01";

interface Props {
    filtros: IFiltroLogs;
    colaboradores: {
        id: string;
        nome: string;
    }[];
    onAtualizar: (filtros: Partial<IFiltroLogs>) => void;
    onBuscar: () => Promise<void>;
    carregando: boolean;
}

const ACAO_LABEL: Record<string, string> = {
    login: "Login",
    logout: "Logout",
    criar: "Criar",
    atualizar: "Atualizar",
    deletar: "Excluir",
    exportar: "Exportar",
    trocar_senha: "Trocar senha",
};

const RECURSO_LABEL: Record<string, string> = {
    colaborador: "Colaborador",
    auditoria: "Auditoria",
};

export function LogsFiltros({
    filtros,
    colaboradores,
    onAtualizar,
    onBuscar,
    carregando,
}: Props) {
    const periodoInvalido =
        filtros.inicio &&
        filtros.fim &&
        filtros.inicio.getTime() > filtros.fim.getTime();

    const colaboradoresOptions = colaboradores.map((colaborador) => ({
        label: colaborador.nome,
        value: colaborador.id,
    }));

    const acoesOptions = ACOES_LOG.map((acao) => ({
        label: ACAO_LABEL[acao],
        value: acao,
    }));

    const recursosOptions = RECURSOS_LOG.map((recurso) => ({
        label: RECURSO_LABEL[recurso],
        value: recurso,
    }));

    function limparFiltros() {
        onAtualizar({
            colaboradorId: undefined,
            acao: undefined,
            recurso: undefined,
            inicio: undefined,
            fim: undefined,
            pagina: 1,
        });
    }

    async function buscar() {
        if (periodoInvalido || carregando) return;

        await onBuscar();
    }

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.titulo}>
                    Filtros de atividades
                </Text>

                <TouchableOpacity onPress={limparFiltros}>
                    <Text style={styles.limpar}>
                        Limpar filtros
                    </Text>
                </TouchableOpacity>
            </View>

            <FiltroSelect
                label="Colaborador"
                value={filtros.colaboradorId ?? ""}
                options={colaboradoresOptions}
                onChange={(value) =>
                    onAtualizar({
                        colaboradorId: value || undefined,
                        pagina: 1,
                    })
                }
            />

            <View style={styles.linha}>
                <FiltroSelect
                    label="Ação"
                    value={filtros.acao ?? ""}
                    options={acoesOptions}
                    onChange={(value) =>
                        onAtualizar({
                            acao: (value || undefined) as IFiltroLogs["acao"],
                            pagina: 1,
                        })
                    }
                />

                <FiltroSelect
                    label="Recurso"
                    value={filtros.recurso ?? ""}
                    options={recursosOptions}
                    onChange={(value) =>
                        onAtualizar({
                            recurso: (value || undefined) as IFiltroLogs["recurso"],
                            pagina: 1,
                        })
                    }
                />
            </View>

            <View style={styles.linha}>
                <DateField
                    label="Data inicial"
                    value={filtros.inicio}
                    onChange={(data) =>
                        onAtualizar({
                            inicio: data ?? undefined,
                            pagina: 1,
                        })
                    }
                />

                <DateField
                    label="Data final"
                    value={filtros.fim}
                    onChange={(data) =>
                        onAtualizar({
                            fim: data ?? undefined,
                            pagina: 1,
                        })
                    }
                />
            </View>

            {periodoInvalido && (
                <Text style={styles.erro}>
                    A data inicial não pode ser posterior à data final.
                </Text>
            )}

            <TouchableOpacity
                style={[
                    styles.botao,
                    (periodoInvalido || carregando) &&
                        styles.botaoDesabilitado,
                ]}
                onPress={buscar}
                disabled={!!periodoInvalido || carregando}
            >
                {carregando ? (
                    <ActivityIndicator color="#FFFFFF" />
                ) : (
                    <Text style={styles.botaoTexto}>
                        Filtrar atividades
                    </Text>
                )}
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: Colors.brand.surface,
        borderWidth: 1,
        borderColor: Colors.brand.border,
        borderRadius: 12,
        padding: 16,
        gap: 14,
        elevation: 2,
    },

    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },

    titulo: {
        fontSize: 17,
        fontWeight: "700",
        color: Colors.brand.lightest,
    },

    limpar: {
        fontSize: 12,
        color: Colors.brand.primary,
        fontWeight: "600",
    },

    linha: {
        flexDirection: "row",
        gap: 10,
    },

    botao: {
        height: 46,
        backgroundColor: Colors.brand.primary,
        borderRadius: 8,
        justifyContent: "center",
        alignItems: "center",
    },

    botaoDesabilitado: {
        opacity: 0.5,
    },

    botaoTexto: {
        color: Colors.brand.darkest,
        fontWeight: "700",
    },

    erro: {
        color: Colors.brand.red,
        fontSize: 12,
        fontWeight: "500",
    },
});