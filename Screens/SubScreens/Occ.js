import React, { useState, useEffect } from "react";
import {
  View,
  TextInput,
  StyleSheet,
  Text,
  Image,
  Pressable,
  TouchableWithoutFeedback,
  TouchableOpacity,
  Modal,
  Keyboard,
  Alert,
  ActivityIndicator,
  Platform
} from "react-native";
import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Picker } from "@react-native-picker/picker";

function LoadingAnimation() {
  return (
    <View style={styles.indicatorWrapper}>
      <ActivityIndicator size="large" style={styles.indicator} />
    </View>
  );
}

export default function Occ({ navigation }) {
  const [dataList, setDataList] = useState([]);
  const [isDialogVisible, setDialogVisible] = useState(false);
  const [occupations, setOccupations] = useState([]);

  const [loading, setLoading] = useState(false);
  const [selectedOccupation, setSelectedOccupation] =
    useState("Select Occupation");

  const [company, setCompay] = useState("");
  useEffect(() => {
    const fetchData = async () => {
      try {
        const savedDataList = await AsyncStorage.getItem("dataList");
        if (savedDataList) {
          setDataList(JSON.parse(savedDataList));
        }
      } catch (error) {
        console.error("Error loading data:", error);
      }
    };

    fetchData();
    dataget();
  }, []);

  const showDialog = () => {
    setDialogVisible(true);
  };

  const hideDialog = () => {
    setDialogVisible(false);
  };

  const handleBackgroundPress = () => {
    Keyboard.dismiss();
  };

  const submit = async () => {
    if (selectedOccupation === "Select Occupation") {
      alert("Please Select Occupation");
    } else {
      showDialog();
    }
  };

  const yes = async () => {
    setLoading(true);
    const savedUser = await AsyncStorage.getItem("allDetails");
    const data = JSON.parse(savedUser);

    const newData = {
      firstname: data.firstname,
      familyname: data.familyname,
      nic: data.nic,
      gender: data.gender,
      DateofM: data.DateofM,
      relationco: data.relationco,
      dob: data.dob,
      religion: data.religion,
      mobile: data.mobile,
      email: data.email,
      occupation: selectedOccupation,
      companyname: company,
      schoolname: "",
      grade: "",
      numberfamily: data.numberfamily,
    };

    setDataList((prevDataList) => [...prevDataList, newData]);
    try {
      await AsyncStorage.setItem(
        "dataList",
        JSON.stringify([...dataList, newData])
      );
      const savedUser = await AsyncStorage.getItem("dataList");
      const d = JSON.parse(savedUser);
      const jsonData = {
        main: d,
      };

      const apiUrl = "https://stjosephnugegoda.com/AdminNew/parishioners.php";
      axios
        .post(apiUrl, jsonData)
        .then(async (response) => {
          await AsyncStorage.setItem("dataList", JSON.stringify(""));
          setLoading(false);
          setDialogVisible(false);
          Alert.alert("Success", "The data has been successfully saved.", [
            {
              text: "OK",
              onPress: async () => {
                setDialogVisible(false);
                AsyncStorage.setItem("updatestatus", JSON.stringify("1"));
                navigation.replace("MainScreen");
              },
            },
          ]);
        })
        .catch((error) => {
          console.error("Error sending POST request:", error);
        });
    } catch (error) {
      console.error("Error saving data:", error);
    }
  };

  const no = async () => {
    const savedUser = await AsyncStorage.getItem("allDetails");
    const data = JSON.parse(savedUser);

    const newData = {
      firstname: data.firstname,
      familyname: data.familyname,
      nic: data.nic,
      gender: data.gender,
      DateofM: data.DateofM,
      relationco: data.relationco,
      dob: data.dob,
      religion: data.religion,
      mobile: data.mobile,
      email: data.email,
      occupation: selectedOccupation,
      companyname: company,
      schoolname: "",
      grade: "",
      numberfamily: data.numberfamily,
    };
    setDataList((prevDataList) => [...prevDataList, newData]);
    try {
      await AsyncStorage.setItem(
        "dataList",
        JSON.stringify([...dataList, newData])
      );
      setDialogVisible(false);
      AsyncStorage.setItem("updatestatus", JSON.stringify("1"));
      navigation.replace("Parishioners");
    } catch (error) {
      console.error("Error saving data:", error);
    }
  };

  const dataget = async () => {
    try {
      const response = await axios.get(
        "https://stjosephnugegoda.com/AdminNew/getOccData.php"
      );
      const data = response.data;
      setOccupations(data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };
  return (
    <TouchableWithoutFeedback onPress={handleBackgroundPress}>
      {loading ? (
        <LoadingAnimation />
      ) : (
        <View style={styles.container}>
          <View style={{ justifyContent: "center", alignItems: "center" }}>
            <Image
              source={{
                uri: "https://img.freepik.com/free-vector/business-team-discussing-ideas-startup_74855-4380.jpg?size=626&ext=jpg&ga=GA1.2.1795544262.1693939513&semt=sph",
              }}
              style={{
                width: "95%",
                height: "30%",
                justifyContent: "center",
                alignItems: "center",
              }}
            />
            <Text
              style={{
                textAlign: "center",
                fontSize: 30,
                fontWeight: "bold",
              }}
            >
              If you are employed
            </Text>

            <View
              style={{
                borderColor: "#000",
                borderWidth: 0.5,
                width: "80%",
                height: "6.5%",
                borderRadius: 10,
                justifyContent: "center",
                marginTop: "10%",
              }}
            >
              <Picker
                style={{ color: "#000" }}
                selectedValue={selectedOccupation}
                onValueChange={(itemValue) => setSelectedOccupation(itemValue)}
                mode={Platform.OS === "ios" ? "modal" : "dropdown"}
              >
                {occupations.map((item, index) => (
                  <Picker.Item
                    label={item.name}
                    value={item.name}
                    key={index}
                  />
                ))}
              </Picker>
            </View>
            <TextInput
              style={styles.input4}
              color="#192126"
              placeholder="Enter your Company Name"
              placeholderTextColor={"#192126"}
              onChangeText={(company) => setCompay(company)}
            />
            <View style={styles.fixToText}>
              <Pressable style={styles.buttonSkip2} onPress={submit}>
                <Text style={styles.text3}>Submit</Text>
              </Pressable>
            </View>
          </View>

          <Modal visible={isDialogVisible} animationType="slide" transparent>
            <View
              style={{
                justifyContent: "center",
                alignItems: "center",
                flex: 1,
              }}
            >
              <View
                style={{
                  backgroundColor: "#fff",
                  borderRadius: 35,
                  height: "40%",
                  width: "85%",
                  borderColor: "#000",
                  borderWidth: 1,
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <Text style={{ fontSize: 20, textAlign: "center" }}>
                  Have you Entered All your family Members
                </Text>
                <View style={styles.fixToText}>
                  <Pressable style={styles.buttonSubmit} onPress={no}>
                    <Text style={styles.text}>No</Text>
                  </Pressable>
                  <Pressable style={styles.buttonSkip} onPress={yes}>
                    <Text style={styles.text2}>Yes</Text>
                  </Pressable>
                </View>
                <TouchableOpacity
                  onPress={hideDialog}
                  style={{ marginTop: "10%" }}
                >
                  <Text>Close</Text>
                </TouchableOpacity>
              </View>
            </View>
          </Modal>
        </View>
      )}
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  indicatorWrapper: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  indicator: {
    // your indicator styles here
  },
  input4: {
    height: "7%",
    borderWidth: 0.5,
    paddingStart: 10,
    borderRadius: 10,
    borderColor: "#192126",
    width: "80%",
    color: "#192126",
    marginTop: "18%",
    fontSize: 18,
  },
  fixToText: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginEnd: "32%",
    marginStart: "32%",
    marginTop: "7%",
  },
  buttonSubmit: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 20,
    elevation: 2,
    margin: "4%",
    borderColor: "#fff",
    borderWidth: 0.5,
    backgroundColor: "#d61c32",
  },
  buttonSkip: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 20,
    margin: "4%",
    elevation: 2,
    borderColor: "#fff",
    borderWidth: 0.5,
    backgroundColor: "#296ad9",
  },
  buttonSkip2: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 20,
    margin: "4%",
    elevation: 2,
    borderColor: "#fff",
    borderWidth: 0.5,
    backgroundColor: "#f7ba1e",
  },
  buttonNone: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 20,
    margin: "4%",
    elevation: 2,
    borderColor: "#fff",
    borderWidth: 0.5,
    backgroundColor: "#f7ba1e",
  },
  text: {
    fontSize: 12,
    lineHeight: 21,
    fontWeight: "bold",
    letterSpacing: 0.25,
    color: "white",
  },
  text2: {
    fontSize: 12,
    lineHeight: 21,
    fontWeight: "bold",
    letterSpacing: 0.25,
    color: "white",
  },
  text3: {
    fontSize: 12,
    lineHeight: 21,
    fontWeight: "bold",
    letterSpacing: 0.25,
    color: "black",
  },
});
