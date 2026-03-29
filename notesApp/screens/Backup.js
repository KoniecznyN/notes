import { StyleSheet, Text, View, TextInput } from "react-native";
import React, { useEffect, useState } from "react";
import { FlatList } from "react-native-gesture-handler";
import { useIsFocused } from "@react-navigation/native";

import MyButton from "../components/MyButton.js";

///STORE
import * as SecureStore from "expo-secure-store";

const saveItem = async (key, value) => {
  await SecureStore.setItemAsync(key, value);
};

const getItem = async (key) => {
  return await SecureStore.getItemAsync(key);
};

const deleteItem = async (key) => {
  await SecureStore.deleteItemAsync(key);
};

const Backup = () => {
  const [notes, setNotes] = useState([]);
  const [ip, setIp] = useState("");
  const [port, setPort] = useState("");
  const isFocused = useIsFocused();

  const fetchData = async () => {
    let data = JSON.parse(await getItem("all")) || [];
    let tempNotes = [];
    for (const key of data) {
      let note = JSON.parse(await getItem(key));
      tempNotes.push(note);
    }
    setNotes(tempNotes);

    data = JSON.parse(await getItem("server"));
    setIp(data.ip);
    setPort(data.port);
  };

  useEffect(() => {
    fetchData();
  }, [isFocused]);

  const makeBackup = async (notes) => {
    const address = `http://${ip}:${port}/makeBackup`;
    const res = await fetch(address, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(notes),
    });
    const data = await res.json();
    return data;
  };

  const restoreBackup = async () => {
    const address = `http://${ip}:${port}/restoreBackup`;
    const res = await fetch(address, {
      method: "GET",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
    });
    const data = await res.json();
    console.log(data);
    let notes = JSON.parse(await getItem("all")) || [];
    console.log(notes);
    for (const element of data) {
      if (!notes.includes(element.key)) {
        await saveItem(element.key, JSON.stringify(element));
        console.log(element.key);
        notes.push(element.key);
      }
    }
    console.log(notes);
    await saveItem("all", JSON.stringify(notes));
    console.log(await getItem("all"));
  };

  return (
    <View>
      <Text>Backup</Text>
      <MyButton
        text="make backup"
        press={() => {
          makeBackup(notes);
        }}
      ></MyButton>
      <MyButton
        text="restore backup"
        press={() => {
          restoreBackup(notes);
        }}
      ></MyButton>
    </View>
  );
};

export default Backup;

const styles = StyleSheet.create({});
