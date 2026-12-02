import { Request, Response } from "express";
import { atualizarColaborador, buscarColaboradores, criarColaborador, deletarColaborador, loginColaborador, perfilColaborador } from "./colaborador.service";
import { registrarAtividade } from "../log-atividades/log-atividade.service";

export async function cadastrarColaborador(
    req: Request,
    res: Response
) {
    try {
        const { nome, email, senha } = req.body;

        await criarColaborador(nome, email, senha);

        return res.status(201).json({
            mensagem: "Se os dados forem válidos, um código de confirmação será enviado para o e-mail informado.",
        });

    } catch (error: unknown) {
        return res.status(400).json({
            mensagem: error instanceof Error ? error.message : "Não foi possível realizar o cadastro.",
        });
    }
}

export async function logarColaborador(
    req: Request,
    res: Response
) {
    try {
        const { email, senha } = req.body;

        const resultado = await loginColaborador(email, senha);

        await registrarAtividade({
            colaboradorId: resultado.colaboradorResponse.colaboradorId!,
            sessaoId: resultado.colaboradorResponse.sessaoId,
            acao: "login",
            ip: req.ip,
            sucesso: true,
        });

        return res.status(200).json({
            mensagem: "Login realizado com sucesso.",
            token: resultado.token,
        });
    } catch (error: unknown){
        return res.status(400).json({
            mensagem: error instanceof Error ? error.message : "Não foi possível logar colaborador.",
        });
    }
}

export async function perfil(
    req: Request,
    res: Response
){
    try{
        const resultado = await perfilColaborador(req.colaboradorId!);
        return res.status(200).json(resultado);
    } catch (error: unknown){
        return res.status(400).json({
            mensagem: error instanceof Error ? error.message : "Não foi possível encontrar o perfil.",
        });
    }
}

export async function alterarColaborador(
    req: Request,
    res: Response
){
    try{
        const { nome, email, senha} = req.body;
        const { _idColaborador }  = req.params as { _idColaborador: string };
        await atualizarColaborador(_idColaborador, nome, email, senha);
        return res.status(200).json({
            mensagem: "Colaborador atualizado com sucesso.",
        });
    } catch (error: unknown){
        return res.status(400).json({
            mensagem: error instanceof Error ? error.message : "Não foi possível atualizar o colaborador.",
        });
    }
}

export async function procurarColaboradores(
    req: Request,
    res: Response
){
    try {
        const { nome, email } = req.body as { nome?: string, email?: string };
        const resultado = await buscarColaboradores(nome, email);
        return res.status(200).json(resultado);
    } catch (error: unknown){
        return res.status(400).json({
            mensagem: error instanceof Error ? error.message : "Não foi possível buscar o(s) colaborador(es).",
        });
    }
}

export async function apagarColaborador(
    req: Request,
    res: Response
){
    try{
        const { _idColaborador }  = req.params as { _idColaborador: string };
        const colaboradorDeletado = await deletarColaborador(_idColaborador);
        return res.status(200).json({
            mensagem: "Colaborador deletado com sucesso.",
            colaborador: colaboradorDeletado,
        });
    } catch (error: unknown){
        return res.status(400).json({
            mensagem: error instanceof Error ? error.message : "Não foi possível deletar o colaborador.",
        });
    }
}