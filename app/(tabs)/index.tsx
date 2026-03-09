import { useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function HomeScreen() {

  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");

  const validatePhone = (number: string) => {
    const regex = /^[0-9]{10}$/;
    return regex.test(number);
  };

  const handleChange = (text: string) => {

    const cleaned = text.replace(/\D/g,"");
    setPhone(cleaned);

    if (!validatePhone(cleaned)) {
      setError("Số điện thoại không đúng định dạng");
    } else {
      setError("");
    }

  };

  const handleSubmit = () => {

    if (!validatePhone(phone)) {

      alert("Số điện thoại không đúng định dạng. Vui lòng nhập lại");

      return;
    }

    alert("Số điện thoại hợp lệ");

  };

  return (
    <View style={styles.container}>

      <Text style={styles.title}>Đăng nhập</Text>

      <Text>Nhập số điện thoại</Text>

      <TextInput
        placeholder="Nhập số điện thoại của bạn"
        keyboardType="numeric"
        value={phone}
        onChangeText={handleChange}
        style={styles.input}
      />

      {error !== "" && (
        <Text style={styles.error}>{error}</Text>
      )}

      <TouchableOpacity style={styles.button} onPress={handleSubmit}>
        <Text style={styles.buttonText}>Tiếp tục</Text>
      </TouchableOpacity>

    </View>
  );

}

const styles = StyleSheet.create({

  container:{
    flex:1,
    padding:20,
    marginTop:50,
    backgroundColor:"white",
    justifyContent:"flex-start"
  },

  title:{
    fontSize:22,
    fontWeight:"bold",
    marginBottom:20
  },

  input:{
    borderBottomWidth:1,
    padding:8,
    marginTop:10
  },

  error:{
    color:"red",
    marginTop:5
  },

  button:{
    backgroundColor:"blue",
    marginTop:30,
    padding:15,
    borderRadius:5
  },

  buttonText:{
    color:"white",
    textAlign:"center",
    fontWeight:"bold"
  }

});