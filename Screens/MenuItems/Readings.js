import React, { useState} from "react";
import { WebView } from "react-native-webview";
import {
  Image,
  Text,
  View,
  TouchableOpacity,
} from "react-native";

import * as SQLite from "expo-sqlite";

const Readings = ({ navigation }) => {
  const [htmlContent, setContent] = useState("");

  React.useEffect(() => {
    const focusHandler = navigation.addListener("focus", () => {
      new Promise((resolve, reject) => {
        const db = SQLite.openDatabase("church.db");
        db.transaction(
          function (tx) {
            tx.executeSql(
              "select DescEn from TbContent where CatId = 3;",
              [],
              function (tx, results) {
                let row = results.rows.item(0);
                if (row != null) {
                  setContent(row.DescEn);
                } else {
                  setContent("No Data Found");
                }
                resolve(true);
              },
              function (tx, error) {}
            );
          },
          function (error) {}
        );
      });
    });
    return focusHandler;
  }, [navigation]);
  return (
    <View style={{ backgroundColor: "#fff", width: "100%", height: "100%" }}>
      
      <WebView
        originWhitelist={["*"]}
        source={{ html: htmlContent }}
        style={{
          height: "100%",
          width: "100%",
          resizeMode: "cover",
          flex: 1
        }}
        injectedJavaScript={`const meta = document.createElement('meta'); meta.setAttribute('content', 'width=width, initial-scale=0.5, maximum-scale=0.5, user-scalable=2.0'); meta.setAttribute('name', 'viewport'); document.getElementsByTagName('head')[0].appendChild(meta);`}
        scalesPageToFit={false}
      />
    </View>
  );
};


export default Readings;
