import React, { useContext } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { AuthContext } from "../context/AuthContext";
import NativeStack from "../navigation/NativeStack";

export default function AppBar({ title, back }) {
  const { logout } = useContext(AuthContext);
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <View style={styles.left}>
        {back ? (
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.back}>&larr; Retour</Text>
          </TouchableOpacity>
        ) : null}
      </View>

      <Text style={styles.title}>{title}</Text>

      <TouchableOpacity onPress={logout}>
        <Text style={styles.logout}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
  <Drawer.Screen
  name="NativeFeatures"
  component={NativeStack}
  options={{ title: "Fonctionnalités natives" }}
/>

}

const styles = StyleSheet.create({
  container: {
    height: 60,
    backgroundColor: "#6200ee",
    paddingHorizontal: 15,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  title: {
    color: "white",
    fontSize: 22,
    fontWeight: "bold",
    position: "absolute",
    left: 0,
    right: 0,
    textAlign: "center",
  },
  logout: {
    color: "white",
    fontSize: 16,
  },
  left: {
    width: 120,
  },
  back: {
    color: "white",
    fontSize: 16,
  },
});