import React, { useEffect } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
} from "react-native";
import { database } from "../Services/database";


// ==========================
// ✅ Reusable Menu Item
// ==========================
const MenuItem = ({ title, icon, onPress }) => (
  <TouchableOpacity style={styles.inner} onPress={onPress}>
    <Image source={icon} style={styles.icon} />
    <Text style={styles.title}>{title}</Text>
  </TouchableOpacity>
);


// ==========================
// ✅ Main Component
// ==========================
const Menu = ({ navigation }) => {

  useEffect(() => {
    initDB();
  }, []);

  const initDB = async () => {
    try {
      console.log("Init Menu DB");

      // ✅ Initialize DB
      database.update_database();

      // ✅ Get version safely
      const version = database.get_version();

      // ✅ Sync API
      await database.load_api(version);

    } catch (error) {
      console.log("Database check failed:", error);
    }
  };


  const menuData = [
    { title: "MASS SCHEDULE", icon: require("../assets/mass.png"), screen: "Mass" },
    { title: "EVENTS", icon: require("../assets/event.png"), screen: "Events" },
    {
      title: "PARISH NEWS AND ANNOUNCEMENTS",
      icon: require("../assets/news.png"),
      screen: "News",
    },
    { title: "CONTACT DETAILS", icon: require("../assets/contact.png"), screen: "Ann" },
    { title: "SUNDAY READINGS", icon: require("../assets/readings.png"), screen: "Readings" },
    { title: "HISTORY", icon: require("../assets/history.png"), screen: "History" },
    { title: "SECURITY", icon: require("../assets/secure.png"), screen: "Security" },
    {
      title: "PARISHIONER REGISTRATION",
      icon: require("../assets/group.png"),
      screen: "Parishioners",
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      {menuData.map((item, index) => (
        <View key={index} style={styles.box}>
          <MenuItem
            title={item.title}
            icon={item.icon}
            onPress={() => navigation.navigate(item.screen)}
          />
        </View>
      ))}
    </SafeAreaView>
  );
};


// ==========================
// ✅ Styles
// ==========================
const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "row",
    flexWrap: "wrap",
    backgroundColor: "#fff",
    padding: 8,
  },
  box: {
    width: "50%",
    height: "25%",
    padding: 6,
  },
  inner: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    elevation: 6,
    borderRadius: 12,
    padding: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  icon: {
    width: 24,
    height: 24,
    marginBottom: 12,
  },
  title: {
    fontSize: 13,
    fontWeight: "600",
    textAlign: "center",
    color: "#333",
    lineHeight: 18,
  },
});

export default Menu;