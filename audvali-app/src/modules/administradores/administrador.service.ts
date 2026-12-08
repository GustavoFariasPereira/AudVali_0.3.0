import { api } from "@/api";
import { validarAdministrador } from "./administrador.validator";
import { AxiosError } from "axios";
import { IUserADM } from "../auths/auth.model";
import { IAuditoria, IAuditoriaResponse } from "../auditorias/auditoria.model";
import { IProduto } from "../produtos/produto.model";

interface IADMResponse {
    mensagem: string;
    colaborador?: any;
    auditoria?: IAuditoriaResponse;
};

export async function criarADM(
    nome: string,
    senha: string
) {
    try{
        validarAdministrador(senha, nome);
        const { data } = await api.post<IADMResponse>("/api/administradores/cadastrar", { nome, senha });
        return data.mensagem;
    } catch(error){
        if (error instanceof AxiosError) {
            throw new Error(error.response?.data.mensagem || "Erro ao cadastrar ADM.");
        }
        throw new Error("Erro desconhecido ao cadastrar ADM" + error);
    }
}

export async function alterarSenhaADM(
    senhaAtual: string,
    novaSenha: string
) {
    try{
        if (!senhaAtual) throw new Error("A senha atual é obrigatória.");
        validarAdministrador(novaSenha);
        const { data } = await api.put<IADMResponse>("/api/administradores/alterarSenha", { senhaAtual, novaSenha });
        return data.mensagem;
    } catch(error){
         if (error instanceof AxiosError) {
            throw new Error(error.response?.data.mensagem || "Erro ao alterar senha do ADM.");
        }
        throw new Error("Erro desconhecido ao alterar senha do ADM" + error);
    }
}

export async function perfilADM(): Promise<IUserADM> {
    try {
        const { data } = await api.get<IUserADM>("/api/administradores/perfil");
        return data;
    } catch (error) {
        if (error instanceof AxiosError) {
            throw new Error(error.response?.data.mensagem || "Erro ao buscar perfil do administrador.");
        }
        throw new Error("Erro desconhecido ao buscar perfil do administrador" + error);
    }
}

export async function atualizarColaboradorADM(
    _id: string, 
    nome?: string,
    email?: string,
    senha?: string
): Promise<IADMResponse> {
    try {
        const { data } = await api.put<IADMResponse>(`/api/administradores/atualizarColaborador/${_id}`, { nome, email, senha });
        return data;
    } catch (error) {
        if (error instanceof AxiosError) {
            throw new Error(error.response?.data.mensagem || "Erro ao atualizar colaborador.");
        }
        throw new Error("Erro desconhecido ao atualizar colaborador" + error);
    }
}

export async function buscarColaboradoresADM(
    nome?: string,
    email?: string
) {
    try {
        const { data } = await api.post("/api/administradores/buscarColaboradores", { nome, email });
        return data;
    } catch (error) {
        if (error instanceof AxiosError) {
            throw new Error(error.response?.data.mensagem || "Erro ao buscar colaborador(es).");
        }
        throw new Error("Erro desconhecido ao buscar colaborador(es)" + error);
    }   
}

export async function deletarColaboradorADM(
    _id: string
) : Promise<IADMResponse> {
    try {
        const { data } = await api.delete<IADMResponse>(`/api/administradores/deletarColaborador/${_id}`);
        return data;
    } catch (error) {
        if (error instanceof AxiosError) {
            throw new Error(error.response?.data.mensagem || "Erro ao deletar colaborador.");
        }
        throw new Error("Erro desconhecido ao deletar colaborador" + error);
    }   
}

export async function atualizarAuditoriaADM(
    _idAuditoria: string, 
    novosDadosAuditoria: Partial<IAuditoria>, 
    novosDadosProdutos?: Partial<IProduto>[], 
    produtosParaRemover?: string[]): Promise<IADMResponse> {
    try{
        const { data } = await api.put<IADMResponse>(`/api/administradores/atualizarAuditoria/${_idAuditoria}`, { novosDadosAuditoria, novosDadosProdutos, produtosParaRemover });
        return data;
    } catch (error){
        if(error instanceof AxiosError){
            throw new Error(error.response?.data.mensagem || "Erro ao atualizar auditoria.");
        }
        throw new Error("Erro desconhecido ao atualizar auditoria" + error);
    }
}

export async function deletarAuditoriaADM(
    _idAuditoria: string
): Promise<IADMResponse>{
    try{
        const { data } = await api.delete<IADMResponse>(`/api/administradores/deletarAuditoria/${_idAuditoria}`);
        return data;
    } catch (error){
        if(error instanceof AxiosError){
            throw new Error(error.response?.data.mensagem || "Erro ao deletar auditoria.");
        }
        throw new Error("Erro desconhecido ao deletar auditoria" + error);
    }
}