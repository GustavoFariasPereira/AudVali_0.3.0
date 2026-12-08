import { Router } from "express";
import { alterarSenhaADMRateLimit, cadastroADMRateLimit } from "../middlewares/admRateLimit";
import { cadastrarADM, logarADM, atualizarSenhaADM, perfilADM } from "./administrador.controller";
import { alterarColaborador, apagarColaborador, procurarColaboradores } from "../colaboradores/colaborador.controller";
import { loginLimit } from "../middlewares/loginRateLimit";
import { apenasAdministrador, authMiddleware, exigirSenhaAtualizada } from "../middlewares/authMiddleware";
import { alterarAuditoriaADM, excluirAuditoriaADM } from "../auditorias/auditoria.controller";

const router = Router();

const adminGuard = [authMiddleware, apenasAdministrador, exigirSenhaAtualizada];

router.post("/cadastrar", cadastroADMRateLimit, cadastrarADM);
router.post("/login", loginLimit, logarADM);
router.put("/alterarSenha", alterarSenhaADMRateLimit, authMiddleware, apenasAdministrador, atualizarSenhaADM);
router.get("/perfil", adminGuard, perfilADM);
router.put("/atualizarColaborador/:_idColaborador", adminGuard, alterarColaborador);
router.post("/buscarColaboradores", adminGuard, procurarColaboradores);
router.delete("/deletarColaborador/:_idColaborador", adminGuard, apagarColaborador);
router.put("/atualizarAuditoria/:_idAuditoria", adminGuard, alterarAuditoriaADM);
router.delete("/deletarAuditoria/:_idAuditoria", adminGuard, excluirAuditoriaADM);

export default router;