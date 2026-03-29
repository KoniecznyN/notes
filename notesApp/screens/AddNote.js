import { StyleSheet, Text, View, TextInput } from "react-native";
import React, { useState, useEffect } from "react";
import { useIsFocused } from "@react-navigation/native";
import { Picker } from "@react-native-picker/picker";

import MyButton from "../components/MyButton.js";

/// STORE
import * as SecureStore from "expo-secure-store";

const saveItem = async (key, value) => {
  await SecureStore.setItemAsync(key, value);
};

const getItem = async (key) => {
  return await SecureStore.getItemAsync(key);
};

///ADDNOTE
const AddNote = ({ navigation }) => {
  const isFocused = useIsFocused();
  const [title, changeTitle] = useState("");
  const [content, changeContent] = useState("");
  const [categories, setCategories] = useState([]);
  const [category, changeCategory] = useState("");
  const colors = ["#FFB200", "#EB5B00", "#D91656", "#640D5F"];

  const fetchData = async () => {
    let dataString = await getItem("categories");
    let data = dataString ? JSON.parse(dataString) : [];
    setCategories(data.length ? data : ["ogólne", "ważne"]);

    if (!data.length) {
      await saveItem("categories", JSON.stringify(["ogólne", "ważne"]));
    }
  };

  useEffect(() => {
    changeTitle("");
    changeContent("");
    changeCategory(categories[0]);
    fetchData();
  }, [isFocused]);

  const changeScreen = () => {
    navigation.navigate("notes");
  };

  const addNote = async () => {
    const color = colors[Math.floor(Math.random() * colors.length)];
    const date = new Date().toJSON().slice(0, 10).replace(/-/g, "/");
    let key = JSON.stringify(Date.now());

    let keysString = await getItem("all");
    let keys = keysString ? JSON.parse(keysString) : [];

    keys.push(key);
    await saveItem("all", JSON.stringify(keys));

    await saveItem(
      key,
      JSON.stringify({
        key: key,
        title: title,
        content: content,
        date: date,
        color: color,
        category: category,
      })
    );

    changeScreen();
  };

  return (
    <View style={styles.Main}>
      <View style={styles.Element}>
        <TextInput
          style={{ width: "100%", color: "white" }}
          underlineColorAndroid={"#ffd500"}
          placeholder="Title"
          value={title}
          onChangeText={changeTitle}
        />
      </View>
      <View style={styles.Element}>
        <TextInput
          style={{ width: "100%", color: "white" }}
          underlineColorAndroid={"#ffd500"}
          placeholder="Write down your note here..."
          value={content}
          onChangeText={changeContent}
        />
      </View>
      <Picker
        style={{ backgroundColor: "#333", color: "white", marginTop: 10 }}
        selectedValue={category}
        onValueChange={changeCategory}
      >
        {categories.map((category, i) => (
          <Picker.Item
            key={i}
            label={category}
            value={category}
            color="black"
          />
        ))}
      </Picker>

      <View style={styles.Element}>
        <MyButton color="black" text="Add" press={addNote} />
      </View>
    </View>
  );
};

export default AddNote;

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
});
