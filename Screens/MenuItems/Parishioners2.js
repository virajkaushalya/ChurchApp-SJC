import React, { useState, useEffect } from "react";
import {
  View,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Text,
  Image,
  Pressable,
  TouchableWithoutFeedback,
  Keyboard,
  Alert,
  ActivityIndicator,
  Modal,
} from "react-native";
import axios from "axios";
import DateTimePicker from "@react-native-community/datetimepicker";
import { format } from "date-fns";
import { Picker } from "@react-native-picker/picker";
import AsyncStorage from "@react-native-async-storage/async-storage";

function LoadingAnimation() {
  return (
    <View style={styles.indicatorWrapper}>
      <ActivityIndicator size="large" style={styles.indicator} />
    </View>
  );
}

export default function Parishioners2({ navigation }) {
  const [dataList, setDataList] = useState([]);

  const handleBackgroundPress = () => {
    Keyboard.dismiss();
  };

  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [selectedDateText, setSelectedDateText] = useState("");
  const [showInitialImage, setShowInitialImage] = useState(true);
  const [isDialogVisible, setDialogVisible] = useState(false);

  const [showAttachmentPopup, setShowAttachmentPopup] = useState(false);
  const [showAttachmentPopup2, setShowAttachmentPopup2] = useState(false);

  const [loading, setLoading] = useState(false);

  const showDatepicker = () => {
    setShowDatePicker(true);
    setShowInitialImage(false); // Hide the initial image when date picker is shown
  };

  const onChange = (event, selectedDate) => {
    const currentDate = selectedDate || date;
    setShowDatePicker(Platform.OS === "ios"); // Hide date picker on iOS
    setDate(currentDate);
    setSelectedDateText(format(currentDate, "yyyy-MM-dd")); // Format the date as per your requirements
    setShowDatePicker(false);
    setShowInitialImage(true);
  };

  useEffect(() => {
    if (selectedValue === "Family Status") {
      setSelectedValue("Family Status");
    }

    if (religion === "Select your Practicing Religion") {
      setReligion("Select your Practicing Religion");
    }
  }, []);

  const showDialog = () => {
    setDialogVisible(true);
  };

  const hideDialog = () => {
    setDialogVisible(false);
  };

  const handleAttachmentPress = () => {
    setShowAttachmentPopup(true);
  };

  const handleAttachmentPress2 = () => {
    setShowAttachmentPopup2(true);
  };

  const done = async () => {
    setShowAttachmentPopup(false);
  };

  const done2 = async () => {
    setShowAttachmentPopup2(false);
  };

  const [selectedValue, setSelectedValue] = useState("Family Status");

  const [religion, setReligion] = useState("Select your Practicing Religion");

  const stu = async () => {
    if (selectedValue === "Family Status") {
      alert("Please Select Family Status");
    } else if (religion === "Select your Practicing Religion") {
      alert("Please Select Practicing Religion");
    } else if (mobile === "") {
      alert("Please Enter Mobile No");
    } else if (mobile.length < 10) {
      alert("Invalid mobile No");
    } else if (email === "") {
      alert("Please Enter Email");
    } else if (selectedDateText === "") {
      alert("Please Select Date of Birth");
    } else {
      const savedUser = await AsyncStorage.getItem("details");
      const data = JSON.parse(savedUser);

      const d = await AsyncStorage.getItem("familybookno");
      const numberfamily = JSON.parse(d);

      if (data.enterbookno === "") {
        const all_user_detail = {
          firstname: data.firstName,
          familyname: data.familyName,
          nic: data.nic,
          gender: data.selectGender,
          DateofM: data.DOM,
          relationco: selectedValue,
          dob: selectedDateText,
          religion: religion,
          mobile: mobile,
          email: email,
          occupation: "",
          companyname: "",
          schoolname: "",
          grade: "",
          numberfamily: numberfamily,
        };

        AsyncStorage.setItem("allDetails", JSON.stringify(all_user_detail));

        setMobile("");
        setEmail("");
        setSelectedValue("Family Status");
        setReligion("Select your Practicing Religion");
        setSelectedDateText("");
        setShowDatePicker(false);

        navigation.navigate("StudentPage");
      } else {
        const all_user_detail = {
          firstname: data.firstName,
          familyname: data.familyName,
          nic: data.nic,
          gender: data.selectGender,
          DateofM: data.DOM,
          relationco: selectedValue,
          dob: selectedDateText,
          religion: religion,
          mobile: mobile,
          email: email,
          occupation: "",
          companyname: "",
          schoolname: "",
          grade: "",
          numberfamily: data.enterbookno,
        };

        AsyncStorage.setItem("allDetails", JSON.stringify(all_user_detail));

        setMobile("");
        setEmail("");
        setSelectedValue("Family Status");
        setReligion("Select your Practicing Religion");
        setSelectedDateText("");
        setShowDatePicker(false);

        navigation.navigate("StudentPage");
      }
    }
  };

  const occ = async () => {
    if (selectedValue === "Family Status") {
      alert("Please Select Family Status");
    } else if (religion === "Select your Practicing Religion") {
      alert("Please select Practicing Religion");
    } else if (mobile === "") {
      alert("Please Enter Mobile No");
    } else if (mobile.length < 10) {
      alert("Invalid mobile No");
    } else if (email === "") {
      alert("Please Enter Email");
    } else if (selectedDateText === "") {
      alert("Please Select Date of Birth");
    } else {
      const savedUser = await AsyncStorage.getItem("details");
      const data = JSON.parse(savedUser);

      const d = await AsyncStorage.getItem("familybookno");
      const numberfamily = JSON.parse(d);

      if (data.enterbookno === "") {
        const all_user_detail = {
          firstname: data.firstName,
          familyname: data.familyName,
          nic: data.nic,
          gender: data.selectGender,
          DateofM: data.DOM,
          relationco: selectedValue,
          dob: selectedDateText,
          religion: religion,
          mobile: mobile,
          email: email,
          occupation: "",
          companyname: "",
          schoolname: "",
          grade: "",
          numberfamily: numberfamily,
        };

        AsyncStorage.setItem("allDetails", JSON.stringify(all_user_detail));

        setMobile("");
        setEmail("");
        setSelectedValue("Family Status");
        setReligion("Select your Practicing Religion");
        setSelectedDateText("");
        setShowDatePicker(false);

        navigation.navigate("Occ");
      } else {
        const all_user_detail = {
          firstname: data.firstName,
          familyname: data.familyName,
          nic: data.nic,
          gender: data.selectGender,
          DateofM: data.DOM,
          relationco: selectedValue,
          dob: selectedDateText,
          religion: religion,
          mobile: mobile,
          email: email,
          occupation: "",
          companyname: "",
          schoolname: "",
          grade: "",
          numberfamily: data.enterbookno,
        };

        AsyncStorage.setItem("allDetails", JSON.stringify(all_user_detail));

        setMobile("");
        setEmail("");
        setSelectedValue("Family Status");
        setReligion("Select your Practicing Religion");
        setSelectedDateText("");
        setShowDatePicker(false);

        navigation.navigate("Occ");
      }
    }
  };

  const none = async () => {
    if (selectedValue === "Family Status") {
      alert("Please Select Family Status");
    } else if (religion === "Select your Practicing Religion") {
      alert("Please select Practicing Religion");
    } else if (mobile === "") {
      alert("Please Enter Mobile No");
    } else if (mobile.length < 10) {
      alert("Invalid mobile No");
    } else if (email === "") {
      alert("Please Enter Email");
    } else if (selectedDateText === "") {
      alert("Please Select Date of Birth");
    } else {
      setLoading(true);
      const savedUser = await AsyncStorage.getItem("details");
      const data = JSON.parse(savedUser);

      const d = await AsyncStorage.getItem("familybookno");
      const numberfamily = JSON.parse(d);

      if (data.enterbookno === "") {
        const newData = {
          firstname: data.firstName,
          familyname: data.familyName,
          nic: data.nic,
          gender: data.selectGender,
          DateofM: data.DOM,
          relationco: selectedValue,
          dob: selectedDateText,
          religion: religion,
          mobile: mobile,
          email: email,
          occupation: "",
          companyname: "",
          schoolname: "",
          grade: "",
          numberfamily: numberfamily,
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

          const apiUrl =
            "https://stjosephnugegoda.com/AdminNew/parishioners.php";
          axios
            .post(apiUrl, jsonData)
            .then(async (response) => {
              setLoading(false);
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
      } else {
        const newData = {
          firstname: data.firstName,
          familyname: data.familyName,
          nic: data.nic,
          gender: data.selectGender,
          DateofM: data.DOM,
          relationco: selectedValue,
          dob: selectedDateText,
          religion: religion,
          mobile: mobile,
          email: email,
          occupation: "",
          companyname: "",
          schoolname: "",
          grade: "",
          numberfamily: data.enterbookno,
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

          const apiUrl =
            "https://stjosephnugegoda.com/AdminNew/parishioners.php";
          axios
            .post(apiUrl, jsonData)
            .then(async (response) => {
              setLoading(false);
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
      }
    }
  };

  const dataItem = [
    {
      label: "Select your Practicing Religion",
      value: "Select your Practicing Religion",
    },
    { label: "Roman Catholic", value: "Roman Catholic" },
    { label: "Christians", value: "Christians" },
    { label: "Buddhism", value: "Buddhism" },
    { label: "Hindu", value: "Hindu" },
    { label: "Muslims", value: "Muslims" },
    { label: "Others", value: "Others" },
  ];

  const items = [
    {
      label: "Family Status",
      value: "Family Status",
    },
    { label: "Father", value: "Father" },
    { label: "Mother", value: "Mother" },
    { label: "Brother", value: "Brother" },
    { label: "Sister", value: "Sister" },
    { label: "Others", value: "Others" },
  ];

  return (
    <TouchableWithoutFeedback onPress={handleBackgroundPress}>
      {loading ? (
        <LoadingAnimation />
      ) : (
        <View style={{ justifyContent: "center", alignItems: "center" }}>
          <TouchableOpacity
            onPress={handleAttachmentPress}
            style={styles.input3}
          >
            <Text
              style={{
                justifyContent: "center",
                alignItems: "center",
                color: "#192126",
                fontSize: 18,
              }}
            >
              {selectedValue}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={handleAttachmentPress2}
            style={styles.input3}
          >
            <Text
              style={{
                justifyContent: "center",
                alignItems: "center",
                color: "#192126",
                fontSize: 18,
              }}
            >
              {religion}
            </Text>
          </TouchableOpacity>
          <TextInput
            style={styles.input3}
            color="#192126"
            inputMode="numeric"
            maxLength={10}
            value={mobile}
            placeholder="Enter your Mobile No"
            placeholderTextColor={"#192126"}
            onChangeText={(mobile) => setMobile(mobile)}
          />

          <TextInput
            style={styles.input4}
            color="#192126"
            value={email}
            placeholder="Enter your Email"
            placeholderTextColor={"#192126"}
            onChangeText={(email) => setEmail(email)}
          />

          <Text
            style={{
              color: "#192126",
              marginTop: "2%",
              fontSize: 18,
            }}
          >
            Date of Birth :
          </Text>
          <View
            style={{
              flexDirection: "row",
              margin: "2%",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            {selectedDateText !== "" && (
              <Text
                style={{
                  justifyContent: "center",
                  alignItems: "center",
                  color: "#192126",
                  marginEnd: "2%",
                  marginTop: "0%",
                  fontSize: 18,
                  borderRadius: 10,
                  borderColor: "#192126",
                  borderWidth: 0.5,
                  padding: "3%",
                }}
              >
                {selectedDateText}
              </Text>
            )}
            {showInitialImage && (
              <TouchableOpacity
                style={{ alignItems: "center" }}
                onPress={showDatepicker}
              >
                <Image
                  source={{
                    uri: "https://cdn-icons-png.flaticon.com/128/3176/3176395.png",
                  }}
                  style={{ width: 32, height: 32 }}
                />
              </TouchableOpacity>
            )}
          </View>
          {showDatePicker && (
            <DateTimePicker
              testID="dateTimePicker"
              value={date}
              mode="date"
              is24Hour={true}
              display="default"
              onChange={onChange}
            />
          )}
          <View
            style={{
              alignItems: "center",
              justifyContent: "center",
              flexDirection: "column",
            }}
          >
            <View style={styles.fixToText}>
              <Pressable style={styles.buttonSkip} onPress={occ}>
                <Text style={styles.text2}>Occupation</Text>
              </Pressable>
              <Pressable style={styles.buttonSkip} onPress={stu}>
                <Text style={styles.text2}> Student </Text>
              </Pressable>
              <Pressable style={styles.buttonNone} onPress={none}>
                <Text style={styles.text2}>None</Text>
              </Pressable>
            </View>
          </View>

          <Modal visible={isDialogVisible} animationType="slide" transparent>
            <View
              style={{
                justifyContent: "center",
                alignItems: "center",
                flexDirection: "column",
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
                <View style={styles.fixToText}>
                  <Pressable style={styles.buttonSubmit}>
                    <Text style={styles.text}>No</Text>
                  </Pressable>
                  <Pressable style={styles.buttonSkip}>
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

          <Modal visible={showAttachmentPopup} animationType="slide">
            <View
              style={{
                justifyContent: "center",
                alignItems: "center",
                backgroundColor: "#fff",
                width: "100%",
                height: "100%",
              }}
            >
              <Picker
                style={styles.inputpic}
                selectedValue={selectedValue}
                onValueChange={(itemValue, itemIndex) =>
                  setSelectedValue(itemValue)
                }
                mode={Platform.OS === "ios" ? "modal" : "dropdown"} // Use 'modal' for iOS, 'dropdown' for Android
              >
                {items.map((item, index) => (
                  <Picker.Item
                    label={item.label}
                    value={item.value}
                    key={index}
                  />
                ))}
              </Picker>

              <View style={styles.fixToText}>
                <Pressable style={styles.buttonSkip} onPress={done}>
                  <Text style={styles.text2}>Done</Text>
                </Pressable>
              </View>
            </View>
          </Modal>

          <Modal visible={showAttachmentPopup2} animationType="slide">
            <View
              style={{
                justifyContent: "center",
                alignItems: "center",
                backgroundColor: "#fff",
                width: "100%",
                height: "100%",
              }}
            >
              <Picker
                selectedValue={religion}
                style={styles.inputpic}
                onValueChange={(itemValue, itemIndex) => setReligion(itemValue)}
                mode={Platform.OS === "ios" ? "modal" : "dropdown"} // Use 'modal' for iOS, 'dropdown' for Android
              >
                {dataItem.map((item, index) => (
                  <Picker.Item
                    label={item.label}
                    value={item.value}
                    key={index}
                  />
                ))}
              </Picker>

              <View style={styles.fixToText}>
                <Pressable style={styles.buttonSkip} onPress={done2}>
                  <Text style={styles.text2}>Done</Text>
                </Pressable>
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
  input3: {
    height: "10%",
    borderWidth: 0.5,
    padding: 10,
    borderRadius: 10,
    borderColor: "#192126",
    width: "80%",
    marginTop: "5%",
    justifyContent: "center",
    fontSize: 18,
  },
  fixToText: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginEnd: "32%",
    marginStart: "32%",
    marginTop: "2%",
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
    backgroundColor: "#965A37",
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
    fontSize: 7.5,
    lineHeight: 21,
    fontWeight: "bold",
    letterSpacing: 0.25,
    color: "black",
  },
  indicatorWrapper: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  indicator: {
    // your indicator styles here
  },
  inputpic: {
    borderWidth: 0.5,
    paddingStart: 10,
    borderRadius: 10,
    borderColor: "#192126",
    width: "80%",
    color: "#192126",
    fontSize: 18,
  },
});
