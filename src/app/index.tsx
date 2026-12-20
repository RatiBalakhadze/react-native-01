import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';



export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Basic Form</Text>  
      <Text style={styles.subtitle}>Run With Anima plugin for real inputs</Text>
      <TextInput 
        style={styles.input}
        placeholder= "Full Name"
        />
      <TextInput style={styles.input}
        placeholder= "Full Adress"
        />
      <TextInput style={styles.input}
        placeholder= "Email"
        />
      <TextInput style={styles.input}
        placeholder= "Password (Don't put a real one)"
        />
      <Pressable style={styles.button}>
        <Text style={styles.buttonText}>Submit</Text>
      </Pressable>
   </View>    
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "White",
    padding : 10,
    alignItems : "center",
    justifyContent : "center",    
  },
  title : {
    fontSize : 32,
    fontWeight : 700,
    color :"#3B3B3B",
    textAlign : "center",
    marginBottom : 24,  
  },
  subtitle: {
    fontSize : 16,
    fontWeight: 400,
    color : "#000000",
    textAlign : "center",
    marginBottom : 24,  
  },
  input: {
    borderWidth : 1,
    borderColor : "ccc",
    borderRadius : 10,
    height : 50,
    width : "100%",
    //paddingHorizontal : 15,
    marginBottom : 16,
    paddingVertical : 17,
    paddingLeft : 15,
  },
  button: {
    backgroundColor : "#5780FA",
    borderRadius : 10,
    height : 50,
    width : "100%",
    alignItems : "center",
    justifyContent : "center",
  },
  buttonText: {
    color : "#FFFFFF",
    fontSize : 14,
    fontWeight : 700,
  }
});