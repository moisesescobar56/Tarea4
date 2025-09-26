import { StyleSheet } from "react-native";

const globalStyles = StyleSheet.create({
  container:{
    flex: 1, 
    alignItems: "stretch", 
    justifyContent: "flex-start",
    padding: 10
  },
  title: {
    fontSize: 18,
    padding: 10,
    textAlign: "center",
    color: "#000",
    fontWeight: "bold",
    verticalAlign: "top"
  },
  mb1:{
    marginBottom: 5
  }
});

export default globalStyles;