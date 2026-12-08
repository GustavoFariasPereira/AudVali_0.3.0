import { useState } from "react";
import { confirmarSenha, validarAdministrador } from "./administrador.validator";
import { alterarSenhaADM, atualizarAuditoriaADM, atualizarColaboradorADM, buscarColaboradoresADM, criarADM, deletarAuditoriaADM, deletarColaboradorADM } from "./administrador.service";
import { Alert } from "react-native";
import { useAuthStore } from "@/stores/useAuthStore";
import { IAuditoria, IAuditoriaResponse } from "../auditorias/auditoria.model";
import { IProduto } from "../produtos/produto.model";
import { validarAuditoria } from "../auditorias/auditoria.validator";
import { validarProduto } from "../produtos/produto.validator";

export function useCadastrarADM() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState(false);

    const handleCadastrarADM = async (
        nome: string,
        senha: string,
        senhaConfirmada: string
    ): Promise<string | null> => {
        setLoading(true);
        setError(null);
        setSuccess(false);
        try{
            validarAdministrador(senha, nome);
            confirmarSenha(senha, senhaConfirmada);
            const mensagem = await criarADM(nome, senha);
            setSuccess(true);
            return mensagem;
        } catch (error: unknown){
            const mensagemErro = error instanceof Error ? error.message : "Verifique os campos preenchidos e tente novamente.";
            setError(mensagemErro);
            Alert.alert("Erro", mensagemErro);
            return null;
        } finally{
            setLoading(false);
        }
    };
    return {
        handleCadastrarADM,
        loading,
        error,
        success,
    };
}

export function useLogarADM() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState(false);

    const loginADM = useAuthStore((state) => state.loginAdministrador);

    const handleLogarADM = async (
        nome: string,
        senha: string
    ): Promise<string | null> => {
        setLoading(true);
        setError(null);
        setSuccess(false);
        try{
            validarAdministrador(senha, nome);
            await loginADM(nome, senha);
            setSuccess(true);
            return "Login realizado com sucesso.";
        } catch(error: unknown){
            const mensagemErro = error instanceof Error ? error.message : "Verifique as credenciais e tente novamente.";
            setError(mensagemErro);
            Alert.alert("Erro", mensagemErro);
            return null;
        } finally{
            setLoading(false);
        }
    };
    return {
        handleLogarADM,
        loading,
        error,
        success,
    };
}

export function useAlterarSenhaADM() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState(false);

    const handleAlterarSenhaADM = async (
        senhaAtual: string,
        novaSenha: string,
        confirmarNovaSenha: string
    ): Promise<string | null> => {
        setLoading(true);
        setError(null);
        setSuccess(false);
        try{
            if (!senhaAtual) throw new Error("A senha atual é obrigatória.");
            validarAdministrador(novaSenha);
            confirmarSenha(novaSenha, confirmarNovaSenha);
            const mensagem = await alterarSenhaADM(senhaAtual, novaSenha);
            setSuccess(true);
            return mensagem;
        } catch (error: unknown){
            const mensagemErro = error instanceof Error ? error.message : "Verifique os campos preenchidos e tente novamente.";
            setError(mensagemErro);
            Alert.alert("Erro", mensagemErro);
            return null;
        } finally{
            setLoading(false);
        }
    };
    return {
        handleAlterarSenhaADM,
        loading,
        error,
        success,
    };
}

export function useAtualizarColaboradorADM() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState(false);

    const handleAtualizarColaboradorADM = async (
        _id: string,
        nome?: string,
        email?: string,
        senha?: string
    ): Promise<string | null> => {
        setLoading(true);
        setError(null);
        setSuccess(false);
        try{
            const mensagem = await atualizarColaboradorADM(_id, nome, email, senha);
            setSuccess(true);
            return mensagem.mensagem;
        } catch (error: unknown){
            const mensagemErro = error instanceof Error ? error.message : "Verifique os campos preenchidos e tente novamente.";
            setError(mensagemErro);
            Alert.alert("Erro", mensagemErro);
            return null;
        } finally{
            setLoading(false);
        }
    };
    return {
        handleAtualizarColaboradorADM,
        loading,
        error,
        success,
    };
}

export function useBuscarColaboradoresADM() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState(false);
    const [colaboradores, setColaboradores] = useState<any[] | null>(null);

    const handleBuscarColaboradoresADM = async (
        nome?: string,
        email?: string
    ): Promise<any[] | null> => {
        setLoading(true);
        setError(null);
        setSuccess(false);
        try {
            const colaboradores = await buscarColaboradoresADM(nome, email);
            setColaboradores(colaboradores);
            setSuccess(true);
            return colaboradores;
        } catch (error: unknown) {
            const mensagemErro = error instanceof Error ? error.message : "Verifique o(s) campo(s) preenchido(s) e tente novamente.";
            setError(mensagemErro);
            Alert.alert("Erro", mensagemErro);
            return [];
        } finally {
            setLoading(false);
        }
    };
    return {
        handleBuscarColaboradoresADM,
        loading,
        error,
        success,
        colaboradores,
    };
}

export function useDeletarColaboradorADM(){
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState(false);
    const [colaboradorDeletado, setColaboradorDeletado] = useState<any | null>(null);

    const handleDeletarColaboradorADM = async (
        _id: string
    ): Promise<string | null> => {
        setLoading(true);
        setError(null);
        setSuccess(false);
        try {
            const colaboradorDeletado = await deletarColaboradorADM(_id);
            setColaboradorDeletado(colaboradorDeletado.colaborador);
            setSuccess(true);
            return colaboradorDeletado.mensagem;
        } catch (error: unknown) {
            const mensagemErro = error instanceof Error ? error.message : "Colaborador não foi deletado. Tente novamente.";
            setError(mensagemErro);
            Alert.alert("Erro", mensagemErro);
            return null;
        }
        finally {
            setLoading(false);
        }  
    };
    return {
        handleDeletarColaboradorADM,
        loading,
        error,
        success,
        colaboradorDeletado,
    }
}

export function useAtualizarAuditoriaADM() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<String | null>(null);
    const [success, setSuccess] = useState(false);

    const handleAtualizarAuditoriaADM = async (
        _idAuditoria: string,
        novosDadosAuditoria: Partial<IAuditoria>,
        novosDadosProdutos?: Partial<IProduto>[],
        produtosParaRemover?: string[]
    ): Promise<IAuditoriaResponse | null> => {
        setLoading(true);
        setError(null);
        setSuccess(false);
        try {
            validarAuditoria(novosDadosAuditoria.nome, novosDadosAuditoria.criadoPor);
            for (const produto of novosDadosProdutos|| []) {
                validarProduto(produto.codigo, produto.nome, produto.validade?.toString(), produto.quantidade);
            }
            const auditoriaAtualizada = await atualizarAuditoriaADM(_idAuditoria, novosDadosAuditoria, novosDadosProdutos, produtosParaRemover);
            setSuccess(true);
            return auditoriaAtualizada.auditoria || null;
        } catch (error: unknown) {
            const mensagemErro = error instanceof Error ? error.message : "Verifique os campos preenchidos e tente novamente.";
            setError(mensagemErro);
            Alert.alert("Erro", mensagemErro);
            return null;
        } finally {
            setLoading(false);
        }
    };
    return {
        handleAtualizarAuditoriaADM,
        loading,
        error,
        success,
    };
}

export function useDeletarAuditoriaADM() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<String | null>(null);
    const [success, setSuccess] = useState(false);

    const handleDeletarAuditoriaADM = async (_idAuditoria: string): Promise<IAuditoriaResponse | null> => {
        setLoading(true);
        setError(null);
        setSuccess(false);
        try {
            const auditoriaExcluida = await deletarAuditoriaADM(_idAuditoria);
            setSuccess(true);
            return auditoriaExcluida.auditoria || null;
        } catch (error: unknown) {
            const mensagemErro = error instanceof Error ? error.message : "Verifique os campos preenchidos e tente novamente.";
            setError(mensagemErro);
            Alert.alert("Erro", mensagemErro);
            return null;
        } finally {
            setLoading(false);
        }
    };
    return {
        handleDeletarAuditoriaADM,
        loading,
        error,
        success,
    };
}