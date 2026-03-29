import { StyleSheet, Text, View, TextInput } from "react-native";
import React, { useState, useEffect } from "react";
import { useIsFocused } from "@react-navigation/native";
import Dialog from "react-native-dialog";

import MyButton from "../components/MyButton.js";

/// STORE
import * as SecureStore from "expo-secure-store";

const saveItem = async (key, value) => {
  await SecureStore.setItemAsync(key, value);
};

const getItem = async (key) => {
  return await SecureStore.getItemAsync(key);
};

const Settings = ({ navigation }) => {
  const isFocused = useIsFocused();
  const [visible, changeVisibility] = useState(false);
  const [ip, setIp] = useState("");
  const [port, setPort] = useState("");

  const [tempIp, changeTempIp] = useState("");
  const [tempPort, changeTempPort] = useState("");

  const fetchData = async () => {
    let data = JSON.parse(await getItem("server"));
    setIp(data.ip);
    setPort(data.port);
  };

  useEffect(() => {
    fetchData();
  }, [isFocused, ip, port]);

  const showDialog = () => {
    if (visible) {
      changeVisibility(false);
    } else changeVisibility(true);
  };

  const changeScreen = () => {
    navigation.navigate("notes");
  };

  const setSettings = async () => {
    saveItem("server", JSON.stringify({ ip: tempIp, port: tempPort }));
    fetchData();
    showDialog();
  };
  return (
    <View style={styles.Main}>
      <View style={styles.Element}>
        <Text style={styles.Header}>Current IP:</Text>
        <Text style={styles.Content}>{ip}</Text>
        <Text style={styles.Header}>Current Port:</Text>
        <Text style={styles.Content}>{port}</Text>
      </View>
      <View style={styles.Element}>
        <MyButton
          color="black"
          text="Change settings"
          press={showDialog}
        ></MyButton>
      </View>
      <View>
        <Dialog.Container visible={visible}>
          <Dialog.Title>Change server settings:</Dialog.Title>
          <Dialog.Input label="New ip:" onChangeText={changeTempIp}>
            {ip}
          </Dialog.Input>
          <Dialog.Input label="New port:" onChangeText={changeTempPort}>
            {port}
          </Dialog.Input>
          <Dialog.Button label="Cancel" onPress={showDialog} />
          <Dialog.Button label="Delete" onPress={setSettings} />
        </Dialog.Container>
      </View>
    </View>
  );
};

export default Settings;

const styles = StyleSheet.create({
  Main: {
    flex: 1,
    backgroundColor: "#1c1c1c",
  },
  Element: {
    padding: 15,
    justifyContent: "center",
    alignItems: "center",
  },
  Header: {
    width: "100%",
    margin: 5,
    color: "#FFB200",
    fontSize: 20,
  },
  Content: {
    margin: 5,
    width: "100%",
    color: "white",
    fontSize: 20,
  },
});
