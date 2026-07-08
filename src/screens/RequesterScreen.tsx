import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

import {
  ServiceRequest,
  ServiceStatus,
} from "../models/Models";

interface Props {
  request?: ServiceRequest;

  onStatusUpdate(status: ServiceStatus): void;

  onSaveGuidance(text: string): void;
}

export default function RequesterScreen({
  request,
  onStatusUpdate,
  onSaveGuidance,
}: Props) {

  const [guidance, setGuidance] = useState(
    request?.guidance ?? ""
  );

  if (!request) {
    return (
      <View style={styles.container}>
        <Text>Solicitação não encontrada.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        {request.requesterName}
      </Text>

      <Text>Perfil: {request.requesterProfileType.label}</Text>

      <Text>Categoria: {request.category.label}</Text>

      <Text style={{ marginVertical: 10 }}>
        {request.description}
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() =>
          onStatusUpdate(ServiceStatus.PENDING)
        }
      >
        <Text>Pendente</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={() =>
          onStatusUpdate(ServiceStatus.IN_PROGRESS)
        }
      >
        <Text>Em andamento</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={() =>
          onStatusUpdate(ServiceStatus.COMPLETED)
        }
      >
        <Text>Concluído</Text>
      </TouchableOpacity>

      <TextInput
        multiline
        style={styles.input}
        value={guidance}
        onChangeText={setGuidance}
        placeholder="Orientações"
      />

      <TouchableOpacity
        style={styles.save}
        onPress={() => onSaveGuidance(guidance)}
      >
        <Text style={{ color: "#fff" }}>
          Salvar orientações
        </Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({

  container:{
    flex:1,
    padding:20,
  },

  title:{
    fontWeight:"bold",
    fontSize:22,
    marginBottom:15,
  },

  button:{
    backgroundColor:"#ddd",
    padding:12,
    marginVertical:5,
    borderRadius:8,
  },

  input:{
    borderWidth:1,
    borderColor:"#999",
    borderRadius:8,
    marginTop:20,
    height:120,
    padding:10,
    textAlignVertical:"top",
  },

  save:{
    marginTop:20,
    backgroundColor:"#1565C0",
    padding:15,
    alignItems:"center",
    borderRadius:8,
  }

});