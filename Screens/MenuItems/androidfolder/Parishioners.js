import React, { useState, useEffect } from "react";
import {
  View,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Text,
  TouchableWithoutFeedback,
  Keyboard,
  Image,
} from "react-native";
import { Picker } from "@react-native-picker/picker";
import AsyncStorage from "@react-native-async-storage/async-storage";
import DateTimePicker from "@react-native-community/datetimepicker";
import { format } from "date-fns";

export default function Parishioners({ navigation }) {
  const [firstName, setFirstName] = useState("");
  const [familyName, setFamilyName] = useState("");
  const [nic, setNic] = useState("");
  const [selectGender, setSelectGender] = useState("gen");
  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [selectedDateText, setSelectedDateText] = useState("");
  const [showInitialImage, setShowInitialImage] = useState(true);

  useEffect(() => {
  }, []);
  const handleBackgroundPress = () => {
    Keyboard.dismiss();
  };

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

  const next = async () => {
    if (firstName === "") {
      // await AsyncStorage.clear();
      alert("Please Enter Firstname");
    } else if (familyName === "") {
      alert("Please Enter FamilyName");
    } else if (nic === "") {
      alert("Please Enter NIC");
    } else if (selectGender === "gen") {
      alert("Please Select Gender");
    } else {
      let user_details = {
        firstName: firstName,
        familyName: familyName,
        nic: nic,
        DOM:selectedDateText,
        selectGender: selectGender,
      };
      AsyncStorage.setItem("details", JSON.stringify(user_details));

      const savedUser = await AsyncStorage.getItem("updatestatus");
      const status = JSON.parse(savedUser);

      if (status === "1") {
        navigation.navigate("Parishioners2");
      } else {
        navigation.navigate("Parishioners3");
      }

      setFirstName("");
      setFamilyName("");
      setNic("");
      setSelectedDateText("");
      setSelectGender("gen");
    }
  };

  return (
    <TouchableWithoutFeedback onPress={handleBackgroundPress}>
      <View style={{ flex: 1, backgroundColor: "#fff" }}>
        <TextInput
          style={styles.input}
          color="#192126"
          value={firstName}
          placeholder="Enter your Firstname"
          placeholderTextColor={"#192126"}
          onChangeText={(firstName) => setFirstName(firstName)}
        />
        <TextInput
          style={styles.input}
          color="#192126"
          value={familyName}
          placeholder="Enter your Family Name"
          placeholderTextColor={"#192126"}
          onChangeText={(familyName) => setFamilyName(familyName)}
        />
        <TextInput
          value={nic}
          style={styles.input}
          color="#192126"
          inputMode="numeric"
          maxLength={12}
          placeholder="Enter Your NIC Number"
          placeholderTextColor={"#192126"}
          onChangeText={(nic) => setNic(nic)}
        />

        <Text
          style={{
            color: "#192126",
            marginTop: "2%",
            marginEnd:'10%',
            fontSize: 18,
            textAlign: "center",
          }}
        >Date of Marriage 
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

        <View style={styles.input3}>
          <Picker
            selectedValue={selectGender}
            style={{ color: "#192126" }}
            dropdownIconColor="#192126"
            onValueChange={(itemValue, itemIndex) => {
              setSelectGender(itemValue);
            }}
          >
            <Picker.Item label="Select Gender" value="gen" />
            <Picker.Item label="Male" value="male" />
            <Picker.Item label="Female" value="female" />
          </Picker>
        </View>

        <TouchableOpacity
          style={{ alignItems: "center", marginTop: "10%" }}
          onPress={next}
        >
          <View style={styles.loginBtn}>
            <Text style={{ fontSize: 18, fontWeight: "bold", color: "#000" }}>
              NEXT
            </Text>
          </View>
        </TouchableOpacity>
      </View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  input: {
    height: "10%",
    borderWidth: 0.5,
    marginStart: "10%",
    paddingStart: 10,
    borderRadius: 10,
    borderColor: "#192126",
    width: "80%",
    color: "#192126",
    marginTop: "5%",
    fontSize: 18,
  },
  loginBtn: {
    width: "50%",
    height: "25%",
    marginEnd: "3%",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f7ba1e",
    borderRadius: 10,
  },
  input3: {
    height: "10%",
    borderWidth: 0.5,
    padding: 10,
    marginStart: "10%",
    borderRadius: 10,
    borderColor: "#192126",
    width: "80%",
    marginTop: "5%",
    justifyContent: "center",
  }
});
