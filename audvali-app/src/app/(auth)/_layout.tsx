import { TouchableOpacity,Text } from "react-native";
import { Colors } from "../../assets/colors/paleta01";
import { router, Stack } from "expo-router";
import Ionicons from "@expo/vector-icons/build/Ionicons";

export default function AuthLayout(){
    return (
        <Stack
            screenOptions={{
                headerStyle: {
                backgroundColor: Colors.brand.surface || "#1A1A1A",
                },
                headerTintColor: Colors.brand.lightest,
                headerTitleStyle: {
                fontWeight: "bold",
                fontSize: 18,
                },
                headerShadowVisible: false,
                contentStyle: {
                backgroundColor: Colors.brand.darkest || "#121212",
                },
                animation: "slide_from_right",
            }}
        >
            <Stack.Screen
                name="login"
                options={{
                    title: "Login",
                }}
            />
            <Stack.Screen
                name="cadastroColaborador"
                options={{
                title: "             Cadastro",
                                headerLeft: () => (
                    <TouchableOpacity
                    onPress={() => router.back()}
                    style={{
                        flexDirection: "row",
                        alignItems: "center",
                        marginLeft: 5,
                    }}
                    >
                    <Ionicons
                        name="arrow-back"
                        size={24}
                        color={Colors.brand.lightest}
                    />
                    <Text
                        style={{
                        color: Colors.brand.lightest,
                        marginLeft: 5,
                        fontSize: 16,
                        }}
                    >
                        Voltar
                    </Text>
                    </TouchableOpacity>
                ),
                }}
            />
            <Stack.Screen
                name="confirmarEmail"
                options={{
                    title: "Verificação de E-mail",
                }}
            />
        </Stack>
    );
}