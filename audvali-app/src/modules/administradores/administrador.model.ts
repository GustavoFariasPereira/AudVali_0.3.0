export interface IAdministrador {
    nome: string;
    senha: string;
    senhaAtualizadaEm: Date;
}


export interface IColaboradorADM {
    _id: string;
    nome: string;
    email: string;
}
