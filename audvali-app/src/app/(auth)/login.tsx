import { useState } from "react";
import { Alert, KeyboardAvoidingView, Platform, View, Text, TextInput, TouchableOpacity, ActivityIndicator, StyleSheet } from "react-native"
import { useRouter } from "expo-router";
import { useLogin } from "@/modules/auths/auth.hook";
import { Colors } from "../../assets/colors/paleta01";

interface ILoginResponse{
    mensagem: string | null;
    senhaExpirou: boolean;
}

export default function LoginColaboradorScreen(){
    const router = useRouter();
    const { handleLogin, loading, success } = useLogin();
    const [modoAdmin, setModoAdmin] = useState(false);
    const [loginResponse, setLoginResponse] = useState<ILoginResponse | null>(null);
    const [usuario, setUsuario] = useState("");
    const [senha, setSenha] = useState("");
    const onLoginPress = async () =>{
       setLoginResponse(await handleLogin(usuario, senha, modoAdmin));
       if(modoAdmin && loginResponse?.senhaExpirou){
         router.replace("/alterarSenha");
       } 
       else{
         router.replace("/");
       }
    };
    if(success){
        Alert.alert(
            "Login",
            "Logado com sucesso."
        )
    }
    return (
        <KeyboardAvoidingView 
            behavior={Platform.OS === "ios" ? "padding" : "height"}
            style={styles.container}
        >
            <View style={styles.innerContainer}>
                <Text style={styles.logo}>AudVali</Text>

                {modoAdmin && <Text style={styles.subtitulo}>Acesso administrativo</Text>}

                <Text style={styles.label}>{!modoAdmin ? "E-mail" : "Usuário"}</Text>
                <TextInput
                    style={styles.input}
                    placeholder={(!modoAdmin ? "Digite o seu e-mail" : "Digite o seu usuário")}
                    placeholderTextColor={Colors.brand.gray}
                    value={usuario}
                    onChangeText={setUsuario}
                    keyboardType={(!modoAdmin ? "email-address" : "default")}
                    autoCapitalize={(!modoAdmin ? "none" : "words")}
                />

                <Text style={styles.label}>Senha</Text>
                <TextInput
                style={styles.input}
                placeholder="Digite a sua senha"
                placeholderTextColor={Colors.brand.gray}
                value={senha}
                onChangeText={setSenha}
                secureTextEntry
                />

                <TouchableOpacity
                    style={styles.button}
                    onPress={onLoginPress}
                    disabled={loading}
                >
                    {loading ? (
                        <ActivityIndicator color="#FFF" />
                    ) : ( 
                        <Text style={styles.buttonText}>Entrar</Text>
                    )}
                </TouchableOpacity>

                {!modoAdmin && (
                    <TouchableOpacity
                        onPress={() => router.push("/cadastroColaborador")}
                    >
                        <Text style={styles.linkCriarConta}>Criar conta</Text>
                    </TouchableOpacity>
                )}

                <TouchableOpacity onPress={() => setModoAdmin((atual) => !atual)}>
                    <Text style={styles.linkSecundario}>
                        {modoAdmin ? "Sou colaborador" : "Sou administrador"}
                    </Text>
                </TouchableOpacity>
            </View>
            <Text style={styles.footer}>AudVali © 2026 - {new Date().getFullYear()}</Text>
        </KeyboardAvoidingView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.brand.darkest,
    },

    innerContainer: {
        flex: 1,
        justifyContent: "center",
        paddingHorizontal: 30,
    },

    logo: {
        fontSize: 32,
        fontWeight: "bold",
        textAlign: "center",
        marginBottom: 40,
        color: Colors.brand.lightest,
    },

    label: {
        fontSize: 16,
        fontWeight: "600",
        marginBottom: 5,
        color: Colors.brand.lightest,
    },

    input: {
        backgroundColor: Colors.brand.surface,
        height: 50,
        borderRadius: 8,
        paddingHorizontal: 15,
        marginBottom: 20,
        borderWidth: 1,
        borderColor: Colors.brand.border,
        color: Colors.brand.lightest,
        fontSize: 15,
    },

    button: {
        backgroundColor: Colors.brand.primary,
        height: 50,
        borderRadius: 8,
        justifyContent: "center",
        alignItems: "center",
        marginTop: 10,
    },

    buttonDisabled: {
        opacity: 0.7,
    },

    buttonText: {
        color: Colors.brand.darkest,
        fontSize: 18,
        fontWeight: "bold",
    },

    subtitulo: {
        textAlign: "center",
        marginTop: -30,
        marginBottom: 30,
        color: Colors.brand.primary,
        fontSize: 15,
    },

    linkCriarConta: {
        textAlign: "center",
        marginTop: 20,
        color: Colors.brand.primary,
        fontWeight: "600",
        fontSize: 15,
    },

    linkSecundario: {
        textAlign: "center",
        marginTop: 30,
        color: Colors.brand.gray,
        fontSize: 14,
    },
    footer: {
        color: Colors.brand.gray,
        textAlign: "center",
        fontSize: 12,
        marginBottom: 50,
    },
});
