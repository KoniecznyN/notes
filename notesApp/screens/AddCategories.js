import { StyleSheet, Text, View, TextInput } from "react-native";
import React, { useState, useEffect } from "react";
import { useIsFocused } from "@react-navigation/native";
import { Picker } from "@react-native-picker/picker";

import MyButton from "../components/MyButton";

/// STORE
import * as SecureStore from "expo-secure-store";

const saveItem = async (key, value) => {
  await SecureStore.setItemAsync(key, value);
};
saveItem("all", JSON.stringify([]));

const getItem = async (key) => {
  return await SecureStore.getItemAsync(key);
};

const deleteItem = async (key) => {
  await SecureStore.deleteItemAsync(key);
};

///ADDCATEGORIES
const AddCategories = ({ navigation }) => {
  const [category, changeCategory] = useState("");

  const changeScreen = () => {
    navigation.navigate("notes");
  };
  return (
    <View style={styles.Main}>
      <View style={styles.Element}>
        <TextInput
          style={{ width: "100%", color: "white" }}
          underlineColorAndroid={"#ffd500"}
          placeholder="Enter category..."
          onChangeText={(newText) => {
            changeCategory(newText);
          }}
        />
      </View>
      <View style={styles.Element}>
        <MyButton
          color="black"
          text="Add"
          press={async () => {
            let categories = JSON.parse(await getItem("categories"));
            if (categories.includes(category)) {
              changeScreen();
              return;
            }
            categories.push(category);
            saveItem("categories", JSON.stringify(categories));
            changeScreen();
          }}
        />
      </View>
    </View>
  );
};

export default AddCategories;

const styles = StyleSheet.create({
  Main: {
    flex: 1,
    backgroundColor: "#1c1c1c",
  },
  Element: {
    // flex: 1,
    padding: 15,
    justifyContent: "center",
    alignItems: "center",
  },
});
