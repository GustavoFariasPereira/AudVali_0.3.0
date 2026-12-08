import { Router } from "express";
import { alterarSenhaADMRateLimit, cadastroADMRateLimit } from "../middlewares/admRateLimit";
import { cadastrarADM, logarADM, atualizarSenhaADM, perfilADM } from "./administrador.controller";
import { alterarColaborador, apagarColaborador, procurarColaboradores } from "../colaboradores/colaborador.controller";
import { loginLimit } from "../middlewares/loginRateLimit";
import { apenasAdministrador, authMiddleware, exigirSenhaAtualizada } from "../middlewares/authMiddleware";
import { alterarAuditoriaADM } from "../auditorias/auditoria.controller";

const router = Router();

router.post("/cadastrar", cadastroADMRateLimit, cadastrarADM);
router.post("/login", loginLimit, logarADM);
router.put("/alterarSenha", alterarSenhaADMRateLimit, authMiddleware, atualizarSenhaADM);
router.get("/perfil", authMiddleware, perfilADM);
router.put("/atualizarColaborador/:_idColaborador", authMiddleware, apenasAdministrador, exigirSenhaAtualizada, alterarColaborador);
router.post("/buscarColaboradores", authMiddleware, apenasAdministrador, exigirSenhaAtualizada, procurarColaboradores);
router.delete("/deletarColaborador/:_idColaborador", authMiddleware, apenasAdministrador, exigirSenhaAtualizada, apagarColaborador);
router.put("/atualizarAuditoria/:_idAuditoria", authMiddleware, apenasAdministrador, exigirSenhaAtualizada, alterarAuditoriaADM);

export default router;