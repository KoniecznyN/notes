import { StyleSheet, View, TextInput } from "react-native";
import React, { useState, useEffect } from "react";
import { useIsFocused } from "@react-navigation/native";
import { Picker } from "@react-native-picker/picker";
import MyButton from "../components/MyButton.js";
import * as SecureStore from "expo-secure-store";

const saveItem = async (key, value) => {
  await SecureStore.setItemAsync(key, value);
};

const getItem = async (key) => {
  return await SecureStore.getItemAsync(key);
};

const EditNote = ({ route, navigation }) => {
  const isFocused = useIsFocused();
  const {
    noteKey,
    initialTitle,
    initialContent,
    initialCategory,
    initialColor,
    initialDate,
  } = route.params;

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [categories, setCategories] = useState([]);
  const [category, setCategory] = useState("");

  useEffect(() => {
    setTitle(initialTitle);
    setContent(initialContent);
    setCategory(initialCategory);
  }, [isFocused]);

  useEffect(() => {
    const fetchCategories = async () => {
      let data = JSON.parse(await getItem("categories")) || [];
      setCategories(data);
    };
    fetchCategories();
  }, []);

  const saveChanges = async () => {
    const updatedNote = {
      key: noteKey,
      title: title,
      content: content,
      category: category,
      color: initialColor,
      date: initialDate,
    };
    await saveItem(noteKey, JSON.stringify(updatedNote));
    navigation.goBack();
  };

  return (
    <View style={styles.Main}>
      <View style={styles.Element}>
        <TextInput
          style={styles.Input}
          underlineColorAndroid={"#ffd500"}
          placeholder="Title"
          value={title}
          onChangeText={(text) => setTitle(text)}
        />
      </View>
      <View style={styles.Element}>
        <TextInput
          style={styles.Input}
          underlineColorAndroid={"#ffd500"}
          placeholder="Edit your note..."
          value={content}
          onChangeText={(text) => setContent(text)}
          multiline
        />
      </View>
      <Picker
        style={styles.Picker}
        selectedValue={category}
        onValueChange={(itemValue) => setCategory(itemValue)}
      >
        {categories.map((cat, i) => (
          <Picker.Item key={i} label={cat} value={cat} color="black" />
        ))}
      </Picker>
      <View style={styles.Element}>
        <MyButton color="black" text="Save Changes" press={saveChanges} />
      </View>
    </View>
  );
};

export default EditNote;

const styles = StyleSheet.create({
  Main: {
    flex: 1,
    backgroundColor: "#1c1c1c",
    padding: 20,
  },
  Element: {
    justifyContent: "center",
    alignItems: "center",
    padding: 15,
  },
  Input: {
    width: "100%",
    color: "white",
    padding: 10,
  },
  Picker: {
    backgroundColor: "#333",
    color: "white",
    marginTop: 10,
  },
});
