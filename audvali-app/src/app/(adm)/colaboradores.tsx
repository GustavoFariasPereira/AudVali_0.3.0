
import { useState } from "react";
import {
    ActivityIndicator,
    Alert,
    FlatList,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

import { useBuscarColaboradoresADM, useAtualizarColaboradorADM, useDeletarColaboradorADM } from "@/modules/administradores/administrador.hook";

import type { IColaboradorADM } from "@/modules/administradores/administrador.model";
import { Colors } from "../../assets/colors/paleta01";

export default function ColaboradoresADM() {
    // Hooks
    const {
        handleBuscarColaboradoresADM,
        loading: carregandoBusca,
        colaboradores,
    } = useBuscarColaboradoresADM();

    const {
        handleAtualizarColaboradorADM,
        loading: carregandoAtualizacao,
    } = useAtualizarColaboradorADM();

    const {
        handleDeletarColaboradorADM,
        loading: carregandoExclusao,
    } = useDeletarColaboradorADM();

    // Pesquisa
    const [nomeBusca, setNomeBusca] = useState("");
    const [emailBusca, setEmailBusca] = useState("");
    const [buscaRealizada, setBuscaRealizada] = useState(false);

    // Seleção e edição
    const [colaboradorSelecionado, setColaboradorSelecionado] =
        useState<IColaboradorADM | null>(null);

    const [nome, setNome] = useState("");
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");

    // Executar pesquisa
    async function buscarColaboradores() {
        setBuscaRealizada(true);
        setColaboradorSelecionado(null);
        limparFormulario();

        const resultado = await handleBuscarColaboradoresADM(
            nomeBusca.trim() || undefined,
            emailBusca.trim() || undefined
        );

        if (resultado && resultado.length === 0) {
            Alert.alert(
                "Pesquisa",
                "Nenhum colaborador foi encontrado."
            );
        }
    }

    // Limpar formulário
    function limparFormulario() {
        setNome("");
        setEmail("");
        setSenha("");
    }

    // Selecionar colaborador
    function selecionarColaborador(
        colaborador: IColaboradorADM
    ) {
        setColaboradorSelecionado(colaborador);
        setNome(colaborador.nome);
        setEmail(colaborador.email);
        setSenha("");
    }

    // Cancelar edição
    function cancelarEdicao() {
        setColaboradorSelecionado(null);
        limparFormulario();
    }

    // Atualizar colaborador
    async function atualizarColaborador() {
        if (!colaboradorSelecionado) {
            Alert.alert(
                "Atenção",
                "Selecione um colaborador antes de atualizar."
            );
            return;
        }

        if (!nome.trim() || !email.trim()) {
            Alert.alert(
                "Atenção",
                "Nome e e-mail são obrigatórios."
            );
            return;
        }

        const mensagem = await handleAtualizarColaboradorADM(
            colaboradorSelecionado._id,
            nome.trim(),
            email.trim(),
            senha.trim() || undefined
        );

        if (mensagem) {
            Alert.alert("Sucesso", mensagem.toString());

            // Atualiza os dados na lista local
            const colaboradorAtualizado = {
                ...colaboradorSelecionado,
                nome: nome.trim(),
                email: email.trim(),
            };

            setColaboradorSelecionado(colaboradorAtualizado);

            limparSenha();
        }
    }

    function limparSenha() {
        setSenha("");
    }

    // Card de colaborador
    function renderColaborador({
        item,
    }: {
        item: IColaboradorADM;
    }) {
        const selecionado =
            colaboradorSelecionado?._id === item._id;

        return (
            <TouchableOpacity
                style={[
                    styles.card,
                    selecionado && styles.cardSelecionado,
                ]}
                onPress={() => selecionarColaborador(item)}
                disabled={carregandoAtualizacao}
                activeOpacity={0.7}
            >
                <View style={styles.cardConteudo}>
                    <View style={styles.avatar}>
                        <Text style={styles.avatarTexto}>
                            {item.nome.charAt(0).toUpperCase()}
                        </Text>
                    </View>

                    <View style={styles.cardInformacoes}>
                        <Text style={styles.cardNome}>
                            {item.nome}
                        </Text>

                        <Text style={styles.cardEmail}>
                            {item.email}
                        </Text>
                    </View>
                </View>

                <Text style={styles.cardAcao}>
                    {selecionado ? "Selecionado" : "Editar"}
                </Text>
            </TouchableOpacity>
        );
    }

    async function deletarColaborador() {
        if (!colaboradorSelecionado) {
            Alert.alert(
                "Atenção",
                "Selecione um colaborador antes de excluir."
            );
            return;
        }

        Alert.alert(
            "Confirmar exclusão",
            `Deseja realmente excluir o colaborador ${colaboradorSelecionado.nome}?`,
            [
                {
                    text: "Cancelar",
                    style: "cancel",
                },
                {
                    text: "Excluir",
                    style: "destructive",
                    onPress: async () => {
                        const mensagem = await handleDeletarColaboradorADM(
                            colaboradorSelecionado._id
                        );

                        if (mensagem) {
                            setColaboradorSelecionado(null);
                            limparFormulario();

                            // Atualiza os resultados da busca
                            await handleBuscarColaboradoresADM(
                                nomeBusca.trim() || undefined,
                                emailBusca.trim() || undefined
                            );

                            Alert.alert("Sucesso", mensagem);
                        }
                    },
                },
            ]
        );
    }

    return (
        <FlatList
            data={(colaboradores ?? []) as IColaboradorADM[]}
            keyExtractor={(item) => item._id}
            renderItem={renderColaborador}
            contentContainerStyle={styles.container}
            keyboardShouldPersistTaps="handled"
            ListHeaderComponent={
                <View>
                    {/* Cabeçalho */}
                    <Text style={styles.titulo}>
                        Gerenciar colaboradores
                    </Text>

                    <Text style={styles.descricao}>
                        Pesquise, consulte e atualize os dados
                        dos colaboradores cadastrados.
                    </Text>

                    {/* Pesquisa */}
                    <View style={styles.secao}>
                        <Text style={styles.secaoTitulo}>
                            Buscar colaboradores
                        </Text>

                        <Text style={styles.label}>
                            Nome
                        </Text>

                        <TextInput
                            style={styles.input}
                            placeholder="Digite o nome"
                            placeholderTextColor={Colors.brand.gray}
                            value={nomeBusca}
                            onChangeText={setNomeBusca}
                            autoCapitalize="words"
                        />

                        <Text style={styles.label}>
                            E-mail
                        </Text>

                        <TextInput
                            style={styles.input}
                            placeholder="Digite o e-mail"
                            placeholderTextColor={Colors.brand.gray}
                            value={emailBusca}
                            onChangeText={setEmailBusca}
                            keyboardType="email-address"
                            autoCapitalize="none"
                        />

                        <TouchableOpacity
                            style={styles.botaoPrincipal}
                            onPress={buscarColaboradores}
                            disabled={carregandoBusca}
                        >
                            {carregandoBusca ? (
                                <ActivityIndicator color="#fff" />
                            ) : (
                                <Text style={styles.botaoPrincipalTexto}>
                                    Buscar
                                </Text>
                            )}
                        </TouchableOpacity>

                        <Text style={styles.dica}>
                            Deixe os campos vazios para buscar todos
                            os colaboradores.
                        </Text>
                    </View>

                    {/* Resultados */}
                    {buscaRealizada && (
                        <View style={styles.secao}>
                            <Text style={styles.secaoTitulo}>
                                Resultados da busca
                            </Text>

                            <Text style={styles.resultadoQuantidade}>
                                {colaboradores?.length ?? 0} colaborador(es)
                                encontrado(s)
                            </Text>
                        </View>
                    )}

                    {/* Formulário de edição */}
                    {colaboradorSelecionado && (
                        <View style={styles.secao}>
                            <Text style={styles.secaoTitulo}>
                                Editar colaborador
                            </Text>

                            <Text style={styles.label}>
                                Nome
                            </Text>

                            <TextInput
                                style={styles.input}
                                value={nome}
                                onChangeText={setNome}
                                placeholder="Nome do colaborador"
                                placeholderTextColor={Colors.brand.gray}
                            />

                            <Text style={styles.label}>
                                E-mail
                            </Text>

                            <TextInput
                                style={styles.input}
                                value={email}
                                onChangeText={setEmail}
                                placeholder="E-mail do colaborador"
                                placeholderTextColor={Colors.brand.gray}
                                keyboardType="email-address"
                                autoCapitalize="none"
                            />

                            <Text style={styles.label}>
                                Nova senha
                            </Text>

                            <TextInput
                                style={styles.input}
                                value={senha}
                                onChangeText={setSenha}
                                placeholder="Deixe vazio para manter a atual"
                                placeholderTextColor={Colors.brand.gray}
                                secureTextEntry
                                autoCapitalize="none"
                            />

                            <Text style={styles.dica}>
                                A senha só será alterada se você preencher
                                esse campo.
                            </Text>

                            <TouchableOpacity
                                style={styles.botaoPrincipal}
                                onPress={atualizarColaborador}
                                disabled={carregandoAtualizacao}
                            >
                                {carregandoAtualizacao ? (
                                    <ActivityIndicator color="#fff" />
                                ) : (
                                    <Text style={styles.botaoPrincipalTexto}>
                                        Salvar alterações
                                    </Text>
                                )}
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={styles.botaoExcluir}
                                onPress={deletarColaborador}
                                disabled={carregandoExclusao || carregandoAtualizacao}
                            >
                                {carregandoExclusao ? (
                                    <ActivityIndicator color="#fff" />
                                ) : (
                                    <Text style={styles.botaoExcluirTexto}>
                                        Excluir colaborador
                                    </Text>
                                )}
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={styles.botaoCancelar}
                                onPress={cancelarEdicao}
                                disabled={carregandoAtualizacao}
                            >
                                <Text style={styles.botaoCancelarTexto}>
                                    Cancelar edição
                                </Text>
                            </TouchableOpacity>
                        </View>
                    )}
                </View>
            }
            ListEmptyComponent={
                buscaRealizada && !carregandoBusca ? (
                    <Text style={styles.listaVazia}>
                        Nenhum colaborador para exibir.
                    </Text>
                ) : undefined
            }
        />
    );
}


const styles = StyleSheet.create({
    container: {
        padding: 20,
        paddingBottom: 40,
        backgroundColor: Colors.brand.darkest,
        flexGrow: 1,
    },

    titulo: {
        fontSize: 25,
        fontWeight: "800",
        color: Colors.brand.lightest,
        marginBottom: 6,
    },

    descricao: {
        fontSize: 14,
        color: Colors.brand.gray,
        lineHeight: 21,
        marginBottom: 24,
    },

    secao: {
        backgroundColor: Colors.brand.surface,
        borderRadius: 12,
        padding: 16,
        marginBottom: 20,
        borderWidth: 1,
        borderColor: Colors.brand.border,
    },

    secaoTitulo: {
        fontSize: 17,
        fontWeight: "700",
        color: Colors.brand.lightest,
        marginBottom: 14,
    },

    label: {
        fontSize: 13,
        fontWeight: "600",
        color: Colors.brand.lightest,
        marginBottom: 7,
        marginTop: 10,
    },

    input: {
        height: 46,
        borderWidth: 1,
        borderColor: Colors.brand.border,
        borderRadius: 8,
        paddingHorizontal: 12,
        fontSize: 14,
        color: Colors.brand.lightest,
        backgroundColor: Colors.brand.darkest,
    },

    botaoPrincipal: {
        height: 46,
        backgroundColor: Colors.brand.primary,
        borderRadius: 8,
        alignItems: "center",
        justifyContent: "center",
        marginTop: 18,
    },

    botaoPrincipalTexto: {
        color: Colors.brand.darkest,
        fontSize: 14,
        fontWeight: "700",
    },

    dica: {
        fontSize: 12,
        color: Colors.brand.gray,
        marginTop: 10,
        lineHeight: 18,
    },

    resultadoQuantidade: {
        color: Colors.brand.primary,
        fontSize: 13,
        fontWeight: "600",
    },

    card: {
        backgroundColor: Colors.brand.surface,
        borderWidth: 1,
        borderColor: Colors.brand.border,
        borderRadius: 10,
        padding: 14,
        marginBottom: 10,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },

    cardSelecionado: {
        borderColor: Colors.brand.primary,
        backgroundColor: "#56201D",
    },

    cardConteudo: {
        flexDirection: "row",
        alignItems: "center",
        flex: 1,
    },

    avatar: {
        width: 42,
        height: 42,
        borderRadius: 21,
        backgroundColor: Colors.brand.darkest,
        borderWidth: 1,
        borderColor: Colors.brand.border,
        alignItems: "center",
        justifyContent: "center",
        marginRight: 12,
    },

    avatarTexto: {
        fontSize: 17,
        fontWeight: "700",
        color: Colors.brand.primary,
    },

    cardInformacoes: {
        flex: 1,
    },

    cardNome: {
        fontSize: 14,
        fontWeight: "700",
        color: Colors.brand.lightest,
    },

    cardEmail: {
        fontSize: 12,
        color: Colors.brand.gray,
        marginTop: 4,
    },

    cardAcao: {
        color: Colors.brand.primary,
        fontSize: 12,
        fontWeight: "700",
        marginLeft: 8,
    },

    botaoCancelar: {
        alignItems: "center",
        padding: 12,
        marginTop: 8,
    },

    botaoCancelarTexto: {
        color: Colors.brand.gray,
        fontWeight: "600",
        fontSize: 13,
    },

    listaVazia: {
        textAlign: "center",
        color: Colors.brand.gray,
        padding: 20,
    },

    botaoExcluir: {
        height: 46,
        backgroundColor: Colors.brand.red,
        borderRadius: 8,
        alignItems: "center",
        justifyContent: "center",
        marginTop: 10,
    },

    botaoExcluirTexto: {
        color: Colors.brand.lightest,
        fontSize: 14,
        fontWeight: "700",
    },
});
