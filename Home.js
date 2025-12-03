import * as React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { MainScreen } from "./Screens/MainScreen";
import { Image, Text, Alert, TouchableOpacity, StatusBar } from "react-native";
import Mass from "./Screens/MenuItems/Mass";
import Events from "./Screens/MenuItems/Events";
import News from "./Screens/MenuItems/News";
import Ann from "./Screens/MenuItems/Ann";
import Readings from "./Screens/MenuItems/Readings";
import History from "./Screens/MenuItems/History";
import Security from "./Screens/MenuItems/Security";
import Parishioners from "./Screens/MenuItems/Parishioners";
import Parishioners2 from "./Screens/MenuItems/Parishioners2";
import Parishioners3 from "./Screens/MenuItems/Parishioners3";
import { database } from "./Services/database";
import * as SQLite from "expo-sqlite";

import Occ from "./Screens/SubScreens/Occ";
import StudentPage from "./Screens/SubScreens/StudentPage";
import ViewMemDetail from "./Screens/SubScreens/ViewMemDetail";

const Stack = createNativeStackNavigator();

const check_db = () => {
  let version = 0;
  console.log("check_db");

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

class Home extends React.Component {
  constructor() {
    super();
    this.handleForceupdateMethod = this.handleForceupdateMethod.bind(this);
  }

  handleForceupdateMethod() {
    check_db();
    Alert.alert("Alert", "New data has been updated successfully.", [
      {
        text: "OK",
      },
    ]);
  }
  render() {
    return (
      <NavigationContainer>
        <StatusBar barStyle="light-content" backgroundColor="#965A37" />
        <Stack.Navigator>
          <Stack.Screen
            name="MainScreen"
            component={MainScreen}
            options={{
              headerTitle: "St.Joseph's Church Nugegoda",
              headerTitleAlign: "center",
              headerTitleStyle: {
                fontSize: 14,
                fontWeight: "bold",
                color: "#fff",
              },
              headerLeft: () => (
                <Image
                  style={{ width: 45, height: 45 }}
                  source={require("./assets/image.png")}
                />
              ),
              headerRight: () => (
                <TouchableOpacity onPress={this.handleForceupdateMethod}>
                  <Image
                    style={{ width: 35, height: 35 }}
                    source={require("./assets/refresh.png")}
                  />
                </TouchableOpacity>
              ),
              headerStyle: {
                backgroundColor: "#965A37",
              },
            }}
          />

          <Stack.Screen
            name="Mass"
            component={Mass}
            options={{
              title: "",
              headerStyle: { backgroundColor: "#965A37" },
              headerTintColor: "#fff",
            }}
          />
          <Stack.Screen
            name="Events"
            component={Events}
            options={{
              title: "",
              headerStyle: { backgroundColor: "#965A37" },
              headerTintColor: "#fff",
              statusBarColor: "#965A37",
            }}
          />
          <Stack.Screen
            name="News"
            component={News}
            options={{
              title: "",
              headerStyle: { backgroundColor: "#965A37" },
              headerTintColor: "#fff",
              statusBarColor: "#965A37",
            }}
          />
          <Stack.Screen
            name="Ann"
            component={Ann}
            options={{
              title: "",
              headerStyle: { backgroundColor: "#965A37" },
              headerTintColor: "#fff",
              statusBarColor: "#965A37",
            }}
          />
          <Stack.Screen
            name="Readings"
            component={Readings}
            options={{
              title: "",
              headerStyle: { backgroundColor: "#965A37" },
              headerTintColor: "#fff",
              statusBarColor: "#965A37",
            }}
          />
          <Stack.Screen
            name="History"
            component={History}
            options={{
              title: "",
              headerStyle: { backgroundColor: "#965A37" },
              headerTintColor: "#fff",
              statusBarColor: "#965A37",
            }}
          />
          <Stack.Screen
            name="Security"
            component={Security}
            options={{
              title: "",
              headerStyle: { backgroundColor: "#965A37" },
              headerTintColor: "#fff",
              statusBarColor: "#965A37",
            }}
          />
          <Stack.Screen
            name="Parishioners"
            component={Parishioners}
            options={{
              title: "",
              headerStyle: { backgroundColor: "#965A37" },
              headerTintColor: "#fff",
              statusBarColor: "#965A37",
            }}
          />

          <Stack.Screen
            name="Parishioners2"
            component={Parishioners2}
            options={{
              title: "",
              headerStyle: { backgroundColor: "#965A37" },
              headerTintColor: "#fff",
              statusBarColor: "#965A37",
            }}
          />

          <Stack.Screen
            name="Parishioners3"
            component={Parishioners3}
            options={{
              title: "",
              headerStyle: { backgroundColor: "#965A37" },
              headerTintColor: "#fff",
              statusBarColor: "#965A37",
            }}
          />

          <Stack.Screen
            name="Occ"
            component={Occ}
            options={{
              title: "",
              headerStyle: { backgroundColor: "#965A37" },
              headerTintColor: "#fff",
              statusBarColor: "#965A37",
            }}
          />
          <Stack.Screen
            name="StudentPage"
            component={StudentPage}
            options={{
              title: "",
              headerStyle: { backgroundColor: "#965A37" },
              headerTintColor: "#fff",
              statusBarColor: "#965A37",
            }}
          />

          <Stack.Screen
            name="ViewMemDetail"
            component={ViewMemDetail}
            options={{
              title: "View Details",
              headerStyle: { backgroundColor: "#965A37" },
              headerTintColor: "#fff",
              statusBarColor: "#965A37",
            }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    );
  }
}

export default Home;
