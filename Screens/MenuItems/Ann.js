import React, { useState, useEffect } from "react";
import { WebView } from "react-native-webview";
import { View } from "react-native";
import { database } from "../../Services/database";

const Ann = ({ navigation }) => {
  const [htmlContent, setContent] = useState("");

  useEffect(() => {
    const unsubscribe = navigation.addListener("focus", () => {
      loadData();
    });

    return unsubscribe;
  }, [navigation]);

  const loadData = () => {
    try {
      const data = database.get_data(8);

      if (data) {
        setContent(data);
      } else {
        setContent("<h3>No Data Found</h3>");
      }

    } catch (error) {
      console.log("LOAD DATA ERROR:", error);
      setContent("<h3>Error loading data</h3>");
    }
  };

  return (
    <View style={{ backgroundColor: "#fff", width: "100%", height: "100%" }}>
      <WebView
        originWhitelist={["*"]}
        source={{ html: htmlContent }}
        style={{
          flex: 1,
        }}
        injectedJavaScript={`
          const meta = document.createElement('meta'); 
          meta.setAttribute('content', 'width=device-width, initial-scale=0.5, maximum-scale=0.5, user-scalable=2.0'); 
          meta.setAttribute('name', 'viewport'); 
          document.getElementsByTagName('head')[0].appendChild(meta);
        `}
        scalesPageToFit={false}
      />
    </View>
  );
};

export default Ann;