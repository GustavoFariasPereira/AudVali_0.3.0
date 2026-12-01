import { api } from "@/api";
import { IFiltroLogs, ILogAtividade, ILogResponse } from "./log-atividade.model";
import { dataFimISO, dataInicioISO } from "@/utils/dataISO";



export async function logAtividade(filtro: IFiltroLogs): Promise<ILogResponse>{
    try{
        const { data } = await api.get<ILogResponse>("/api/atividades/logs", { params: 
                {   ...filtro,
                    inicio: dataInicioISO(filtro.inicio),
                    fim: dataFimISO(filtro.fim),
                } 
            });
        return data;
    } catch (error: any) {
        const mensagemErro = error.response?.data?.mensagem || "Erro ao obter logs.";
        
        console.error("Erro ao obter logs:", mensagemErro);
        
        throw new Error(mensagemErro);
    }
}