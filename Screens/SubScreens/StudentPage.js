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
} from "react-native";
import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";

function LoadingAnimation() {
  return (
    <View style={styles.indicatorWrapper}>
      <ActivityIndicator size="large" style={styles.indicator} />
    </View>
  );
}

export default function StudentPage({ navigation }) {
  const [dataList, setDataList] = useState([]);
  const [loading, setLoading] = useState(false);

  const [isDialogVisible, setDialogVisible] = useState(false);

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
  }, []);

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
      occupation: "",
      companyname: "",
      schoolname: school,
      grade: grade,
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

  const [grade, setGrade] = useState("");
  const [school, setSchool] = useState("");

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
    if (school === "") {
      alert("Please Enter School Name");
    } else if (grade === "") {
      alert("Please Enter Grade");
    } else {
      showDialog();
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
      occupation: "",
      companyname: "",
      schoolname: school,
      grade: grade,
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

  return (
    <TouchableWithoutFeedback onPress={handleBackgroundPress}>
      {loading ? (
        <LoadingAnimation />
      ) : (
        <View style={styles.container}>
          <View style={{ justifyContent: "center", alignItems: "center" }}>
            <Image
              source={{
                uri: "https://img.freepik.com/free-vector/focused-tiny-people-reading-books_74855-5836.jpg?w=740&t=st=1693939613~exp=1693940213~hmac=6fd8a52564b54fea69a0443f7565a5281767bb990f6912eae06f3518c5b36bf3",
              }}
              style={{
                width: "100%",
                height: "40%",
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
              If you are a Student
            </Text>
            <TextInput
              style={styles.input4}
              color="#192126"
              placeholder="Enter your School Name"
              placeholderTextColor={"#192126"}
              onChangeText={(school) => setSchool(school)}
            />
            <TextInput
              style={styles.input4}
              color="#192126"
              placeholder="Enter your Grade"
              inputMode="numeric"
              placeholderTextColor={"#192126"}
              onChangeText={(grade) => setGrade(grade)}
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
  indicator: {},
  input4: {
    height: "10%",
    borderWidth: 0.5,
    paddingStart: 10,
    borderRadius: 10,
    borderColor: "#192126",
    width: "80%",
    color: "#192126",
    marginTop: "5%",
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
