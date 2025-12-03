import React, { useState, useEffect } from "react";
import { StyleSheet, Text, View, ScrollView, Image, Modal, TouchableOpacity, Dimensions } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

const Events = () => {
  const [data, setData] = useState([]);
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const removeHtmlTags = (htmlString) => {
    if (!htmlString) return "";
    return htmlString.replace(/<[^>]*>?/gm, "").replace(/\s+/g, " ").trim();
  };

  const handleImageClick = (imagePath) => {
    setSelectedImage(imagePath);
  };

  const handleCloseModal = () => {
    setSelectedImage(null);
  };

  const fetchData = async () => {
    try {
      const response = await fetch(
        "https://stjosephnugegoda.com/AdminNew/getallevents.php"
      ); // Replace with your PHP API URL
      const jsonData = await response.json();
      setData(jsonData);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  return (
    <ScrollView style={styles.container}>
      {data.map((item, index) => (
        <View key={index} style={styles.item}>
          <Text style={{ color: "#fff", fontSize: 20, fontWeight: "bold" }}>
            Date: {item.Date1}
          </Text>
          {item.file_path && (
            <TouchableOpacity onPress={() => handleImageClick("https://stjosephnugegoda.com/AdminNew/" +item.file_path)}>
              <Image source={{ uri: "https://stjosephnugegoda.com/AdminNew/" + item.file_path }} style={styles.image} />
            </TouchableOpacity>
          )}
          <Text style={{ color: "#fff", fontSize: 17, fontWeight: "bold" }}>
            Event: {removeHtmlTags(item.Desc)}
          </Text>
        </View>
      ))}

      <Modal
        visible={selectedImage !== null}
        transparent={true}
        onRequestClose={handleCloseModal}
      >
        <View style={styles.modalContainer}>
          <TouchableOpacity
            style={styles.modalBackground}
            activeOpacity={1}
            onPress={handleCloseModal}
          >
            <Image
              source={{ uri: selectedImage }}
              style={styles.fullScreenImage}
            />
          </TouchableOpacity>
        </View>
      </Modal>
    </ScrollView>
  );
};

const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;

const styles = StyleSheet.create({
  container: {
    padding: 10,
  },
  item: {
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#000",
    borderRadius: 10,
    padding: 10,
    backgroundColor: "#965A37",
  },
  image: {
    width: "100%",
    height: 200,
    resizeMode: "cover",
    borderRadius: 10,
    marginBottom: 10,
  },
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  modalBackground: {
    backgroundColor: "rgba(0, 0, 0, 0.9)",
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  fullScreenImage: {
    width: windowWidth * 0.9,
    height: windowHeight * 0.9,
    resizeMode: "contain",
  },
});

export default Events;
