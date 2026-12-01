export function dataInicioISO(data?: Date) {
    if (!data) return undefined;

    const inicio = new Date(data);
    inicio.setHours(0, 0, 0, 0);

    return inicio.toISOString();
}

export function dataFimISO(data?: Date) {
    if (!data) return undefined;

    const fim = new Date(data);
    fim.setHours(23, 59, 59, 999);

    return fim.toISOString();
}