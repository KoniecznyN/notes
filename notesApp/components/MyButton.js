import { Button, StyleSheet, Text, View, TouchableOpacity } from "react-native";
import React from "react";

const MyButton = ({ color, text, press }) => {
  return (
    <TouchableOpacity
      style={styles.button}
      onPress={() => {
        press();
      }}
    >
      <Text style={styles.text}>{text}</Text>
    </TouchableOpacity>
  );
};

export default MyButton;

const styles = StyleSheet.create({
  button: {
    justifyContent: "center",
    alignItems: "center",

    width: 100,
    height: 50,
    backgroundColor: "#FFB200",
    borderRadius: 20,
  },
  text: {
    color: "black",
    textAlign: "center",
    fontWeight: "900",
  },
});
