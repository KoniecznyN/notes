import { StyleSheet, Text, View, TextInput } from "react-native";
import React, { useEffect, useState } from "react";
import { FlatList } from "react-native-gesture-handler";
import { useIsFocused } from "@react-navigation/native";

import Note from "../components/Note";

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

saveItem("server", JSON.stringify({ ip: "192.168.0.1", port: "20" }));

///NOTES
const Notes = ({ navigation }) => {
  const isFocused = useIsFocused();
  const [notes, setNotes] = useState([]);
  const [filteredNotes, setFilteredNotes] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  const fetchData = async () => {
    let data = JSON.parse(await getItem("all")) || [];
    let tempNotes = [];
    for (const key of data) {
      let note = JSON.parse(await getItem(key));
      tempNotes.push(note);
    }
    setNotes(tempNotes);
    setFilteredNotes(tempNotes);
  };

  useEffect(() => {
    fetchData();
  }, [isFocused]);

  const deleteNote = async (key) => {
    await deleteItem(key);
    let keys = JSON.parse(await getItem("all")) || [];
    keys = keys.filter((k) => k !== key);
    await saveItem("all", JSON.stringify(keys));
    setNotes((prevNotes) => prevNotes.filter((note) => note.key !== key));
    setFilteredNotes((prevNotes) =>
      prevNotes.filter((note) => note.key !== key)
    );
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
    if (query.trim() === "") {
      setFilteredNotes(notes);
    } else {
      const filtered = notes.filter((note) =>
        note.category.toLowerCase().includes(query.toLowerCase())
      );
      setFilteredNotes(filtered);
    }
  };

  return (
    <View style={styles.Main}>
      <TextInput
        style={styles.SearchBar}
        placeholder="Search by category..."
        placeholderTextColor="gray"
        value={searchQuery}
        onChangeText={handleSearch}
      />
      <FlatList
        numColumns={2}
        data={filteredNotes}
        keyExtractor={(item) => item.key}
        renderItem={({ item }) => (
          <Note
            noteKey={item.key}
            title={item.title}
            content={item.content}
            date={item.date}
            color={item.color}
            del={() => deleteNote(item.key)}
            category={item.category}
            navigation={navigation}
          />
        )}
      />
    </View>
  );
};

export default Notes;

const styles = StyleSheet.create({
  Main: {
    flex: 1,
    backgroundColor: "#1c1c1c",
    paddingTop: 10,
  },
  SearchBar: {
    backgroundColor: "#333",
    color: "white",
    padding: 10,
    margin: 10,
    borderRadius: 10,
    fontSize: 16,
  },
});
