import Colors from "@/services/Colors";
import { useNavigation } from "expo-router";
import { useEffect } from "react";
import { Image, StyleSheet, Text, View } from "react-native";

export default function Index() {

  const navigation = useNavigation()

  useEffect(() => {
    navigation.setOptions({
      headerShown: false,
    })
  }, []);
  
  return (
    <View style={styles.container}>
      <Image
        source={require("./../assets/images/favicon.png")}
        style={{
          width: 90,
          height: 90,
          marginTop: 50,
          marginBottom: 0,
          margin: "auto",
        }}
      />

      <Text style={styles.heading}>Welcome to</Text>
      <Text style={styles.subheading}>Business Directory</Text>

      <View
        style={{
          padding: 20,
          backgroundColor: Colors.WHITE,
          margin: 20,
          borderRadius: 20,
        }}
      >
        <Text
          style={{
            fontFamily: "appFont",
            fontSize: 20,
            textAlign: "center",
          }}
        >
          Discover thousands of local businesses all in one place
        </Text>

        <View style={[styles.button, {
          display: "flex",
          flexDirection: "row",
          justifyContent: "center",
          alignItems: "center",
          gap: 10
        }]}>
          <Image source={require('./../assets/images/google.png')} style={{
            width: 30,
            height: 30
          }} />
          <Text style={{
            fontFamily: "appFont",
            fontSize: 18,
            textAlign: "center",
          }}>Sign in with Google</Text>
        </View>

        <View style={[styles.button, {
          backgroundColor: Colors.PRIMARY,
          borderColor: Colors.PRIMARY,
        }]}>
          <Text style={{
            fontFamily: "appFont",
            fontSize: 18,
            textAlign: "center",
            color: Colors.WHITE
          }}>Skip</Text>
        </View>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.PRIMARY,
    height: "100%",
  },
  heading: {
    fontFamily: "appFontBold",
    fontSize: 40,
    color: Colors.WHITE,
    textAlign: "center",
  },
  subheading: {
    fontFamily: "appFont",
    fontSize: 20,
    color: Colors.WHITE,
    textAlign: "center",
  },
  button: {
    borderWidth: 1,
    borderRadius: 99,
    padding: 15,
    marginTop: 20
  },
});
