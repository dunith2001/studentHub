
import { Image, StyleSheet, Text, View } from "react-native";

export default function DetailsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Digital ID Card</Text>

      <Image
  source={require("../../../assets/images/user.png")}
  style={styles.image}
/>

      <Text style={styles.text}>
        Name: Your Name
      </Text>

      <Text style={styles.text}>
        Student ID: Your Student ID
      </Text>

      <Text style={styles.text}>
        Course: Mobile Application Development
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    alignItems: "center",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 100,
    marginTop: 40,
  },
  text: {
    fontSize: 18,
    marginBottom: 10,
    textAlign: "center",
  },
  image: {
    width: 200,
    height: 200,
    resizeMode: "contain",
    marginBottom: 20,
  },
});
