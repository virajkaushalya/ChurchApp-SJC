import React, { useEffect } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView
} from "react-native";
import { database } from "../Services/database";
import * as SQLite from "expo-sqlite";


const Menu = ({ navigation }) => {
  useEffect(() => {
    check_db();
  });

  const check_db = () => {
    let version = 0;
    console.log("check_azd");

    return new Promise((resolve, reject) => {
      database.update_database();
      const db = SQLite.openDatabase("church.db");
      db.transaction(
        function (tx) {
          tx.executeSql(
            "select Id from TbContent order by Id desc limit 1;",
            [],
            function (tx, results) {
              let row = results.rows.item(0);
              if (row != null) {
                version = row.Id;
              }
              database.load_api(version);
              resolve(true);
            },
            function (tx, error) {
              console.log(error.message);
              reject(error.message);
            }
          );
        },
        function (error) {
          console.log(error.message);
          reject(error.message);
        }
      );
    });
  };
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.box}>
        <TouchableOpacity
          onPress={() => navigation.navigate("Mass")}
          style={styles.inner}
        >
          <Image
            source={require("../assets/mass.png")}
            style={{ width: 30, height: 30 }}
          />
          <Text style={{ marginTop: 10 }}>MASS SCHEDULE</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.box}>
        <TouchableOpacity
          onPress={() => navigation.navigate("Events")}
          style={styles.inner}
        >
          <Image
            source={require("../assets/event.png")}
            style={{ width: 30, height: 30 }}
          />
          <Text style={{ marginTop: 10 }}>EVENTS</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.box}>
        <TouchableOpacity
          onPress={() => navigation.navigate("News")}
          style={styles.inner}
        >
          <Image
            source={require("../assets/news.png")}
            style={{ width: 30, height: 30 }}
          />
          <Text style={{ marginTop: 10 }}>PARISH NEWS AND ANNOUNCEMENTS</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.box}>
        <TouchableOpacity
          onPress={() => navigation.navigate("Ann")}
          style={styles.inner}
        >
          <Image
            source={require("../assets/contact.png")}
            style={{ width: 30, height: 30 }}
          />
          <Text style={{ marginTop: 10 }}>CONTACT DETAILS</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.box}>
        <TouchableOpacity
          onPress={() => navigation.navigate("Readings")}
          style={styles.inner}
        >
          <Image
            source={require("../assets/readings.png")}
            style={{ width: 30, height: 30 }}
          />
          <Text style={{ marginTop: 10 }}>SUNDAY READINGS</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.box}>
        <TouchableOpacity
          onPress={() => navigation.navigate("History")}
          style={styles.inner}
        >
          <Image
            source={require("../assets/history.png")}
            style={{ width: 30, height: 30 }}
          />
          <Text style={{ marginTop: 10 }}>HISTORY</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.box}>
        <TouchableOpacity
          onPress={() => navigation.navigate("Security")}
          style={styles.inner}
        >
          <Image
            source={require("../assets/secure.png")}
            style={{ width: 30, height: 30 }}
          />
          <Text style={{ marginTop: 10 }}>SECURITY</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.box}>
        <TouchableOpacity
          onPress={() => navigation.navigate("Parishioners")}
          style={styles.inner}
        >
          <Image
            source={require("../assets/group.png")}
            style={{ width: 30, height: 30 }}
          />
          <Text style={{ marginTop: 10,textAlign:'center'}}>PARISHIONER REGISTRATION</Text>
        </TouchableOpacity>
      </View>
      <View
        style={{ width: "100%", height: "100%", backgroundColor: "#fff" }}
      ></View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    height: "47%",
    flexDirection: "row",
    flexWrap: "wrap",
    backgroundColor: "#fff",
  },
  box: {
    width: "50%",
    height: "50%",
    padding: 0.5,
    backgroundColor: "#fff",
  },
  inner: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    elevation: 5,
    margin: "5%",
    borderRadius: 10,
    justifyContent: "center",
  },
});

export default Menu;
