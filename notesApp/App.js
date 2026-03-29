import { StyleSheet, Text, View, Image } from "react-native";
import * as React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createDrawerNavigator } from "@react-navigation/drawer";
import {
  DrawerContentScrollView,
  DrawerItemList,
  DrawerItem,
} from "@react-navigation/drawer";

import Ionicons from "@expo/vector-icons/Ionicons";

import Notes from "./screens/Notes";
import AddNote from "./screens/AddNote";
import AddCategories from "./screens/AddCategories";
import EditNote from "./screens/EditNote";
import Backup from "./screens/Backup";
import Settings from "./screens/Settings";

const Drawer = createDrawerNavigator();

const CustomDrawerContent = (props) => {
  return (
    <DrawerContentScrollView {...props}>
      <DrawerItemList {...props} />
      <DrawerItem
        label="test"
        icon={() => (
          <Ionicons
            name="ellipsis-horizontal-circle-sharp"
            size={24}
            color="black"
          />
        )}
        onPress={() => console.log("test")}
      />
    </DrawerContentScrollView>
  );
};

const App = () => {
  return (
    <NavigationContainer>
      <Drawer.Navigator
        drawerContent={(props) => <CustomDrawerContent {...props} />}
        screenOptions={{
          drawerStyle: {
            backgroundColor: "#FFB200",
          },
          drawerActiveTintColor: "#000",
          drawerInactiveTintColor: "#000",
          drawerActiveBackgroundColor: "#d19815",
        }}
      >
        <Drawer.Screen
          name="notes"
          component={Notes}
          options={{
            drawerIcon: () => (
              <Ionicons name="alert-circle" size={24} color="black" />
            ),
            headerStyle: { backgroundColor: "#FFB200" },
          }}
        />
        <Drawer.Screen
          name="addnote"
          component={AddNote}
          options={{
            drawerIcon: () => (
              <Ionicons name="add-circle-sharp" size={24} color="black" />
            ),
            headerStyle: { backgroundColor: "#FFB200" },
          }}
        />
        <Drawer.Screen
          name="addcategories"
          component={AddCategories}
          options={{
            drawerIcon: () => (
              <Ionicons name="add-circle-sharp" size={24} color="black" />
            ),
            headerStyle: { backgroundColor: "#FFB200" },
          }}
        />
        <Drawer.Screen
          name="backup"
          component={Backup}
          options={{
            drawerIcon: () => (
              <Ionicons name="add-circle-sharp" size={24} color="black" />
            ),
            headerStyle: { backgroundColor: "#FFB200" },
          }}
        />
        <Drawer.Screen
          name="settings"
          component={Settings}
          options={{
            drawerIcon: () => (
              <Ionicons name="add-circle-sharp" size={24} color="black" />
            ),
            headerStyle: { backgroundColor: "#FFB200" },
          }}
        />
        <Drawer.Screen
          name="editnote"
          component={EditNote}
          options={{
            drawerItemStyle: { display: "none" },
            drawerIcon: () => (
              <Ionicons name="add-circle-sharp" size={24} color="black" />
            ),
            headerStyle: { backgroundColor: "#FFB200" },
          }}
        />
      </Drawer.Navigator>
    </NavigationContainer>
  );
};

export default App;

const styles = StyleSheet.create({});
