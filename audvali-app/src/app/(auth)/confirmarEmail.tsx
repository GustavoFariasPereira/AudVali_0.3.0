import { useState, useEffect } from "react";
import { Alert, KeyboardAvoidingView, Platform, View, Text, TextInput, TouchableOpacity, ActivityIndicator, StyleSheet } from "react-native"
import { useLocalSearchParams, useRouter } from "expo-router";
import { useConfirmarEmail, useReenviarCodigo } from "@/modules/emails/email.hook";
import { Colors } from "../../assets/colors/paleta01";

export default function ConfirmaEmailScreen(){
    const router = useRouter();
    const { email } = useLocalSearchParams<{ email: string }>();
    const {handleConfirmarEmail, loading: loadingConfirmar, error: errorConfirmar, success: successConfirmar} = useConfirmarEmail();
    const {handleReenviarCodigo, loading: loadingReenviar, error: errorReenviar, success: successReenviar} = useReenviarCodigo();
    const [codigo, setCodigo] = useState("");
    const [tempoRestante, setTempoRestante] = useState(0);

    useEffect(() => {
    if (tempoRestante === 0) return;

    const intervalo = setInterval(() => {
        setTempoRestante((tempo) => tempo - 1);
    }, 1000);

    return () => clearInterval(intervalo);
    }, [tempoRestante]);

    const onConfirmarEmailPress = async () => {
        await handleConfirmarEmail(email, codigo);
    };
    const onReenviarCodigoPress = async () => {
        await handleReenviarCodigo(email);
        setTempoRestante(60);
    };
    if(successConfirmar){
        Alert.alert("Sucesso", "E-mail confirmado",[
            {
                text: "Avançar",
                onPress: () => router.replace("/(auth)/login")
            }
        ]);
    };
return (
    <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.container}
    >
        <View style={styles.innerContainer}>
        <Text style={styles.logo}>Confirmar E-mail</Text>
        {(errorConfirmar || errorReenviar) && (
            <Text style={styles.errorText}>
            {errorConfirmar || errorReenviar}
            </Text>
        )}

        <Text style={styles.label}>Código de Confirmação</Text>
        <TextInput
            style={[styles.input, errorConfirmar && !codigo && styles.inputError]}
            placeholder="Digite o código enviado para o seu e-mail."
            placeholderTextColor={Colors.brand.gray}
            value={codigo}
            onChangeText={setCodigo}
            keyboardType="numeric"
            maxLength={6}
        />

        <TouchableOpacity
            style={[
            styles.button,
            styles.secondaryButton,
            (tempoRestante > 0 || loadingReenviar) && styles.buttonDisabled,
            ]}
            onPress={onReenviarCodigoPress}
            disabled={tempoRestante > 0 || loadingReenviar}
        >
            <Text style={styles.secondaryButtonText}>
            {tempoRestante > 0
                ? `Reenviar código (${tempoRestante}s)`
                : "Reenviar código"}
            </Text>
        </TouchableOpacity>

        <TouchableOpacity
            style={[styles.button, loadingConfirmar && styles.buttonDisabled]}
            onPress={onConfirmarEmailPress}
            disabled={loadingConfirmar}
        >
            {loadingConfirmar ? (
            <ActivityIndicator color={Colors.brand.darkest} />
            ) : (
            <Text style={styles.buttonText}>Confirmar</Text>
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
    marginBottom: 40,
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
  secondaryButton: {
    backgroundColor: Colors.brand.surface,
    borderWidth: 1,
    borderColor: Colors.brand.border,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: Colors.brand.darkest,
    fontSize: 18,
    fontWeight: "bold",
  },
  secondaryButtonText: {
    color: Colors.brand.lightest,
    fontSize: 16,
    fontWeight: "600",
  },
  link: {
    marginTop: 20,
    textAlign: "center",
    color: Colors.brand.primary,
    fontSize: 14,
  },
});