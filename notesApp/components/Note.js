import {
  StyleSheet,
  Text,
  View,
  Dimensions,
  TouchableOpacity,
} from "react-native";
import React from "react";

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

///NOTE
const Note = ({
  noteKey,
  title,
  content,
  date,
  color,
  del,
  category,
  navigation,
}) => {
  const changeScreen = () => {
    navigation.navigate("editnote", {
      noteKey: noteKey,
      initialTitle: title,
      initialContent: content,
      initialCategory: category,
      initialDate: date,
      initialColor: color,
    });
  };
  return (
    <View style={[styles.Main, { backgroundColor: color }]}>
      <Text style={[styles.Category, { color: color }]}>{category}</Text>
      <Text style={styles.Date}>{date}</Text>
      <Text style={styles.Title} numberOfLines={1}>
        {title}
      </Text>
      <Text style={styles.Content} numberOfLines={4}>
        {content}
      </Text>
      <View style={styles.Buttons}>
        <TouchableOpacity
          style={styles.Edit}
          onPress={() => {
            changeScreen();
          }}
        >
          <Text
            style={{
              flex: 1,
              textAlign: "center",
              textAlignVertical: "center",
              color: "white",
            }}
          >
            edytuj
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.Delete}
          onPress={() => {
            del();
          }}
        >
          <Text
            style={{
              flex: 1,
              textAlign: "center",
              textAlignVertical: "center",
              color: "white",
            }}
          >
            usuń
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Note;

let width = Dimensions.get("screen").width;
let height = Dimensions.get("screen").height;

const styles = StyleSheet.create({
  Main: {
    width: width / 2 - 20,
    height: width / 2 - 20,
    // backgroundColor: "#ffd500",
    borderRadius: 20,
    margin: 10,
    padding: 10,
  },
  Category: {
    textAlign: "center",
    borderRadius: 10,
    padding: 3,
    backgroundColor: "white",
  },
  Date: {
    textAlign: "right",
    color: "white",
  },
  Title: {
    color: "white",
    fontSize: 35,
  },
  Content: {
    color: "white",
    fontSize: 15,
  },
  Buttons: {
    flex: 1,
    flexDirection: "row",
  },
  Edit: {
    width: (width / 2 - 20 - 25) / 2,
    height: "25",
    marginTop: 5,
    marginRight: 5,
    backgroundColor: "#039dfc",
    borderColor: "white",
    borderWidth: 1,
    borderRadius: 15,
  },
  Delete: {
    width: (width / 2 - 20 - 25) / 2,
    height: "25",
    marginTop: 5,
    marginRight: 5,
    backgroundColor: "red",
    borderColor: "white",
    borderWidth: 1,
    borderRadius: 15,
  },
});
