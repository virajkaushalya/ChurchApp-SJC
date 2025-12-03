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

export default function Parishioners3({ navigation }) {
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

  const [loading, setLoading] = useState(false);

  const showDatepicker = () => {
    setShowDatePicker(true);
    setShowInitialImage(false); 
  };

  const onChange = (event, selectedDate) => {
    const currentDate = selectedDate || date;
    setShowDatePicker(Platform.OS === "ios"); // Hide date picker on iOS
    setDate(currentDate);
    setSelectedDateText(format(currentDate, "yyyy-MM-dd")); // Format the date as per your requirements
    setShowDatePicker(false);
    setShowInitialImage(true);
  };

  const showDialog = () => {
    setDialogVisible(true);
  };

  const hideDialog = () => {
    setDialogVisible(false);
  };

  const [selectedValue, setSelectedValue] = useState("Family Status");

  const [religion, setReligion] = useState("Select your Practicing Religion");

  const none = async () => {
    if (selectedValue === "Family Status") {
      alert("Please Select Family Status");
    } else if (selectedDateText === "") {
      alert("Please Select Date of Birth");
    } else if (religion === "Select your Practicing Religion") {
      alert("Please select Practicing Religion");
    } else if (mobile === "") {
      alert("Please Enter Mobile No");
    } else if (mobile.length < 10) {
      alert("Invalid mobile No");
    } else if (email === "") {
      alert("Please Enter Email");
    } else {
      setLoading(true);
      const savedUser = await AsyncStorage.getItem("details");
      const data = JSON.parse(savedUser);
      const numberfamily = Math.floor(Date.now() / 1000);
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
        numberfamily: numberfamily
      };

      setDataList((prevDataList) => [...prevDataList, newData]);
      try {
        const d = JSON.parse(JSON.stringify([...dataList, newData]));
        const jsonData = {
          main: d,
        };

        const apiUrl = "https://stjosephnugegoda.com/AdminNew/parishioners.php";
        axios
          .post(apiUrl, jsonData)
          .then(async (response) => {
            setLoading(false);
            Alert.alert("Sucsess", "The data has been successfully saved.", [
              {
                text: "OK",
                onPress: async () => {
                  AsyncStorage.setItem(
                    "familybookno",
                    JSON.stringify(numberfamily)
                  );
                  AsyncStorage.setItem(
                    "updatestatus",
                    JSON.stringify("1")
                  );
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
    { label: "Chief Occupant", value: "Chief Occupant" },
  ];

  return (
    <TouchableWithoutFeedback onPress={handleBackgroundPress}>
      {loading ? (
        <LoadingAnimation />
      ) : (
        <View style={{ justifyContent: "center", alignItems: "center" }}>
          <View
            style={{
              borderColor: "#000",
              borderWidth: 0.5,
              width: "80%",
              height: "7%",
              borderRadius: 10,
              justifyContent: "center",
              marginTop: "10%",
            }}
          >
            <Picker
              style={{ color: "#000" }}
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
          </View>
          <View
            style={{
              borderColor: "#000",
              borderWidth: 0.5,
              width: "80%",
              height: "10%",
              borderRadius: 10,
              justifyContent: "center",
              marginTop: "10%",
            }}
          >
            <Picker
              style={{ color: "#000" }}
              selectedValue={religion}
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
          </View>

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
              <Pressable style={styles.buttonSkip} onPress={none}>
                <Text style={styles.text2}>Save</Text>
              </Pressable>
              {/* <Pressable style={styles.buttonSkip} onPress={stu}>
                <Text style={styles.text2}> Student </Text>
              </Pressable>
              <Pressable style={styles.buttonNone} onPress={none}>
                <Text style={styles.text2}>None</Text>
              </Pressable> */}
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
    fontSize: 12,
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
});
