import { useState } from "react";
import { Alert, KeyboardAvoidingView, Platform, View, Text, TextInput, TouchableOpacity, ActivityIndicator, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { useCadastrarColaborador } from "@/modules/colaboradores/colaborador.hook";
import { Colors } from "../../assets/colors/paleta01";

export default function CadastroColaboradorScreen(){
    const router = useRouter();
    const {handleCadastrarColaborador, loading, error, success} = useCadastrarColaborador();
    const [nome, setNome] = useState("");
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const [confirmarSenha, setConfirmarSenha] = useState("");
    const nomeValido = nome.trim().length >= 3 && nome.trim().length <= 20;
    const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) && email.length <= 254;
    const senhaValida = /^[a-zA-Z0-9]{8}$/.test(senha);
    const confirmarValido = senhaValida && confirmarSenha === senha;
    const onCadastrarPress = async () => {
        await handleCadastrarColaborador(nome, email, senha, confirmarSenha);
    };
    if (success){
       Alert.alert(
        "Código enviado", 
        "Verifique sua caixa de e-mail.", 
        [
            { 
            text: "Avançar", 
            onPress: () => router.replace({
                pathname: "/confirmarEmail",
                params: { email }
            })
            },
        ]
        );
    };
return (
  <KeyboardAvoidingView
    behavior={Platform.OS === "ios" ? "padding" : "height"}
    style={styles.container}
  >
    <View style={styles.innerContainer}>
      <Text style={styles.logo}>Cadastrar Conta</Text>
      {error && <Text style={styles.errorText}>{error}</Text>}

      <Text style={styles.label}>Nome</Text>
      <TextInput
        style={[styles.input, nome.length > 0 && (nomeValido ? styles.inputValid : styles.inputError)]}
        placeholder="Digite seu nome"
        placeholderTextColor={Colors.brand.gray}
        value={nome}
        onChangeText={setNome}
      />

      <Text style={styles.label}>E-mail</Text>
      <TextInput
        style={[styles.input, email.length > 0 && (emailValido ? styles.inputValid : styles.inputError),]}
        placeholder="Digite seu e-mail"
        placeholderTextColor={Colors.brand.gray}
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
      />

      <Text style={styles.label}>Senha</Text>
      <TextInput
        style={[styles.input, senha.length > 0 && (senhaValida ? styles.inputValid : styles.inputError),]}
        placeholder="Digite sua senha"
        placeholderTextColor={Colors.brand.gray}
        value={senha}
        onChangeText={setSenha}
        secureTextEntry
      />

      <Text style={styles.label}>Confirmar Senha</Text>
      <TextInput
        style={[styles.input,confirmarSenha.length > 0 && (confirmarValido ? styles.inputValid : styles.inputError),]}
        placeholder="Digite a senha novamente"
        placeholderTextColor={Colors.brand.gray}
        value={confirmarSenha}
        onChangeText={setConfirmarSenha}
        secureTextEntry
      />

      <TouchableOpacity
        style={[styles.button, loading && styles.buttonDisabled]}
        onPress={onCadastrarPress}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color={Colors.brand.darkest} />
        ) : (
          <Text style={styles.buttonText}>Cadastrar</Text>
        )}
      </TouchableOpacity>
    </View>
  </KeyboardAvoidingView>
);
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
    marginBottom: 65,
    color: Colors.brand.lightest,
  },
  label: {
    fontSize: 16,
    marginBottom: 5,
    color: Colors.brand.lightest,
  },
  input: {
    backgroundColor: Colors.brand.surface,
    color: Colors.brand.lightest,
    height: 50,
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: Colors.brand.border,
  },
  inputError: {
    borderColor: Colors.brand.red,
  },
  errorText: {
    color: Colors.brand.red,
    textAlign: "center",
    marginBottom: 10,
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
    opacity: 0.6,
  },
  buttonText: {
    color: Colors.brand.darkest,
    fontSize: 18,
    fontWeight: "bold",
  },
  link: {
    marginTop: 20,
    textAlign: "center",
    color: Colors.brand.primary,
    fontSize: 14,
  },
  inputValid: {
  borderColor: Colors.brand.green,
  },
});
