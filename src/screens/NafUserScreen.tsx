import React from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Linking,
} from "react-native";

import {
  ServiceRequest,
  TrainingMaterial,
} from "../models/Models";

interface DashboardProps {
  userName: string;
}

export function NafDashboardScreen({ userName }: DashboardProps) {
  const highlights = [
    "28/06/2026 - Mutirão no bairro São Vicente realizou 74 orientações fiscais.",
    "24/06/2026 - Equipe NAF apoiou 19 MEIs.",
    "20/06/2026 - Educação fiscal em 3 escolas."
  ];

  return (
    <FlatList
      ListHeaderComponent={
        <>
          <Text style={styles.title}>
            Bem-vindo, {userName}
          </Text>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>
              Atendimento social com impacto real
            </Text>

            <Text>
              O NAF conecta extensão universitária e orientação fiscal para apoiar quem mais precisa.
            </Text>

            <Text style={styles.subtitle}>
              Notícias recentes
            </Text>
          </View>
        </>
      }
      data={highlights}
      renderItem={({ item }) => (
        <View style={styles.card}>
          <Text>{item}</Text>
        </View>
      )}
    />
  );
}

interface QueueProps {
  queue: ServiceRequest[];
  onOpenRequest(id: string): void;
}

export function NafQueueScreen({
  queue,
  onOpenRequest,
}: QueueProps) {

  return (
    <FlatList
      data={queue}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <TouchableOpacity
          style={styles.card}
          onPress={() => onOpenRequest(item.id)}
        >
          <Text style={styles.cardTitle}>
            {item.id} - {item.requesterName}
          </Text>

          <Text>Categoria: {item.category.label}</Text>

          <Text>Status: {item.status.label}</Text>

          <Text>Data: {item.dateLabel}</Text>
        </TouchableOpacity>
      )}
    />
  );
}

interface TrainingProps {
  materials: TrainingMaterial[];
}

export function TrainingScreen({
  materials,
}: TrainingProps) {

  return (
    <FlatList
      data={materials}
      keyExtractor={(item) => item.title}
      renderItem={({ item }) => (
        <TouchableOpacity
          style={styles.card}
          onPress={() => Linking.openURL(item.url)}
        >
          <Text style={styles.cardTitle}>
            {item.title}
          </Text>

          <Text>{item.source}</Text>

          <Text>{item.url}</Text>
        </TouchableOpacity>
      )}
    />
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 24,
    fontWeight: "bold",
    margin: 20,
  },

  subtitle: {
    marginTop: 20,
    fontWeight: "bold",
    fontSize: 18,
  },

  card: {
    backgroundColor: "#fff",
    marginHorizontal: 20,
    marginVertical: 8,
    padding: 16,
    borderRadius: 12,
    elevation: 3,
  },

  cardTitle: {
    fontWeight: "bold",
    marginBottom: 6,
    fontSize: 16,
  },
});