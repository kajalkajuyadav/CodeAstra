import { StatusBar, StyleSheet, Text, View } from "react-native";
import React from "react";
import MyStack from "./MyStack";

const App = () => {
  return (
    <View style={{flex:1}}>
      <StatusBar barStyle="dark-content" />
      <MyStack/>
    </View>
  );
};

export default App;

const styles = StyleSheet.create({});
