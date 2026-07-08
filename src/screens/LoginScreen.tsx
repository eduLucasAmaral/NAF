import React, { useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  Alert,
} from "react-native";

import { AppUiState } from "../context/AppContext";

interface Props {
  uiState: AppUiState;

  onEmailChanged: (value: string) => void;

  onPasswordChanged: (value: string) => void;

  onLoginClicked: () => void;

  onCreateAccountClicked: () => void;
}

export default function LoginScreen({
  uiState,
  onEmailChanged,
  onPasswordChanged,
  onLoginClicked,
  onCreateAccountClicked,
}: Props) {
  useEffect(() => {
    if (uiState.loginError) {
      Alert.alert("Erro", uiState.loginError);
    }
  }, [uiState.loginError]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>NAF UNIVALI</Text>

      <Text style={styles.subtitle}>
        Núcleo de Apoio Contábil e Fiscal
      </Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>
          Acesse com seus dados
        </Text>

        <TextInput
          style={styles.input}
          placeholder="E-mail"
          value={uiState.email}
          onChangeText={onEmailChanged}
          autoCapitalize="none"
        />

        <TextInput
          style={styles.input}
          placeholder="Senha"
          secureTextEntry
          value={uiState.password}
          onChangeText={onPasswordChanged}
        />

        {uiState.loginError && (
          <Text style={styles.error}>
            {uiState.loginError}
          </Text>
        )}

        <Pressable
          style={styles.button}
          onPress={onLoginClicked}
        >
          <Text style={styles.buttonText}>
            Entrar
          </Text>
        </Pressable>

        <Pressable
          style={styles.outlinedButton}
          onPress={onCreateAccountClicked}
        >
          <Text style={styles.outlinedText}>
            Criar Conta
          </Text>
        </Pressable>

        <Text style={styles.demo}>
          Dados fictícios:

          {"\n\n"}

          Estudante:

          {"\n"}

          estudante.naf@edu.univali.br

          {"\n"}

          senha: naf123

          {"\n\n"}

          MEI:

          {"\n"}

          mei.silva@email.com

          {"\n"}

          senha: mei123
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({

  container:{
    flex:1,
    justifyContent:"center",
    padding:20,
    backgroundColor:"#F7F7F7"
  },

  title:{
    fontSize:30,
    fontWeight:"bold",
    color:"#1565C0"
  },

  subtitle:{
    fontSize:16,
    marginBottom:20,
    color:"#666"
  },

  card:{
    backgroundColor:"#FFF",
    borderRadius:12,
    padding:20,
    elevation:3
  },

  cardTitle:{
    fontSize:20,
    fontWeight:"600",
    marginBottom:15
  },

  input:{
    borderWidth:1,
    borderColor:"#CCC",
    borderRadius:8,
    paddingHorizontal:12,
    paddingVertical:10,
    marginBottom:12
  },

  error:{
    color:"red",
    marginBottom:10
  },

  button:{
    backgroundColor:"#1565C0",
    padding:14,
    borderRadius:8,
    alignItems:"center",
    marginTop:8
  },

  buttonText:{
    color:"#FFF",
    fontWeight:"bold",
    fontSize:16
  },

  outlinedButton:{
    marginTop:12,
    borderWidth:2,
    borderColor:"#1565C0",
    padding:14,
    borderRadius:8,
    alignItems:"center"
  },

  outlinedText:{
    color:"#1565C0",
    fontWeight:"bold"
  },

  demo:{
    marginTop:20,
    fontSize:13,
    color:"#555"
  }

});