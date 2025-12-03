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
  Pressable,
  Modal,
  Button,
  Switch,
} from "react-native";
import { Picker } from "@react-native-picker/picker";
import AsyncStorage from "@react-native-async-storage/async-storage";
import DateTimePicker from "@react-native-community/datetimepicker";
import { format } from "date-fns";

export default function Parishioners({ navigation }) {
  const [firstName, setFirstName] = useState("");
  const [bookno, setBookNo] = useState("");
  const [familyName, setFamilyName] = useState("");
  const [nic, setNic] = useState("");
  const [selectGender, setSelectGender] = useState("gen");
  const [selectGendertext, setSelectGendertext] = useState("Select Gender");
  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [selectedDateText, setSelectedDateText] = useState("");
  const [showInitialImage, setShowInitialImage] = useState(true);
  const [showAttachmentPopup, setShowAttachmentPopup] = useState(false);

  const [modalVisible, setModalVisible] = useState(false);
  const [modalVisible2, setModalVisible2] = useState(false);
  const [nicNumber, setNicNumber] = useState("");

  const [isEnabledV, setIsEnabledV] = useState(false);
  const [isEnabledX, setIsEnabledX] = useState(false);

  const toggleSwitchV = () => setIsEnabledV((previousState) => !previousState);
  const toggleSwitchX = () => setIsEnabledX((previousState) => !previousState);

  const [isEnabledVNumber, setIsEnabledVNumber] = useState(false);
  const [isEnabledXNumber, setIsEnabledXNumber] = useState(false);
  const toggleSwitchVNumber = () =>
    setIsEnabledVNumber((previousState) => !previousState);
  const toggleSwitchXNumber = () =>
    setIsEnabledXNumber((previousState) => !previousState);

  useEffect(() => {
    setIsEnabledV(false);
    setIsEnabledX(false);
    setIsEnabledVNumber(false);
    setIsEnabledXNumber(false);
    if (selectGender === "gen") {
      setSelectGendertext("Select Gender");
    } else {
      setSelectGendertext("Select Gender");
    }
  }, []);

  const handleBackgroundPress = () => {
    Keyboard.dismiss();
  };

  const showDatepicker = () => {
    setShowDatePicker(true);
    setShowInitialImage(false); // Hide the initial image when date picker is shown
  };

  const handleViewDetails = async () => {
    if (bookno === "") {
      alert("Please Enter Book No");
    } else {
      setModalVisible2(true);
    }
  };

  const handleAttachmentPress = () => {
    setShowAttachmentPopup(true);
  };

  const onChange = (event, selectedDate) => {
    const currentDate = selectedDate || date;
    setShowDatePicker(Platform.OS === "ios"); // Hide date picker on iOS
    setDate(currentDate);
    setSelectedDateText(format(currentDate, "yyyy-MM-dd")); // Format the date as per your requirements
    setShowDatePicker(false);
    setShowInitialImage(true);
  };

  const handleEnterPress = async () => {
    if (nicNumber === "") {
      alert("Please Enter NIC");
    } else if (nicNumber.length < 9) {
      alert("Invalid NIC");

      setNicNumber("");
    } else if (nicNumber.length > 9 && nicNumber.length < 12) {
      alert("Invalid NIC");

      setNicNumber("");
    } else {
      if (nicNumber.length == 9) {
        if (isEnabledVNumber == false && isEnabledXNumber == false) {
          alert("Please Select V or X");
        } else if (isEnabledVNumber == true && isEnabledXNumber == true) {
          alert("Choose one of the letters V and X");
        } else {
          if (isEnabledVNumber == true) {
            try {
              const formData = new FormData();
              formData.append("numberfamily", bookno);
              formData.append("nic", nicNumber + "V");

              const response = await fetch(
                "http://stjosephnugegoda.com/AdminNew/ava.php",
                {
                  method: "POST",
                  headers: {
                    Accept: "application/json",
                    "Content-Type": "multipart/form-data",
                  },
                  body: formData,
                }
              );

              const data = await response.json();

              if (data && data.available !== undefined) {
                if (data.available) {
                  navigation.navigate("Parishioners2");
                  clear();
                } else {
                  alert("Family book number is not available");
                  setNicNumber("");
                }
              } else {
                alert("Invalid response from server");
                setNicNumber("");
              }
            } catch (error) {
              console.error("Error:", error);
              alert("An error occurred while processing your request");
              setNicNumber("");
            }
          } else {
            try {
              const formData = new FormData();
              formData.append("numberfamily", bookno);
              formData.append("nic", nicNumber + "X");

              const response = await fetch(
                "http://stjosephnugegoda.com/AdminNew/ava.php",
                {
                  method: "POST",
                  headers: {
                    Accept: "application/json",
                    "Content-Type": "multipart/form-data",
                  },
                  body: formData,
                }
              );

              const data = await response.json();

              if (data && data.available !== undefined) {
                if (data.available) {
                  navigation.navigate("Parishioners2");
                  clear();
                } else {
                  alert("Family book number is not available");
                  setNicNumber("");
                }
              } else {
                alert("Invalid response from server");
                setNicNumber("");
              }
            } catch (error) {
              console.error("Error:", error);
              alert("An error occurred while processing your request");
              setNicNumber("");
            }
          }
        }
      } else {
        try {
          const formData = new FormData();
          formData.append("numberfamily", bookno);
          formData.append("nic", nicNumber);

          const response = await fetch(
            "http://stjosephnugegoda.com/AdminNew/ava.php",
            {
              method: "POST",
              headers: {
                Accept: "application/json",
                "Content-Type": "multipart/form-data",
              },
              body: formData,
            }
          );

          const data = await response.json();

          if (data && data.available !== undefined) {
            if (data.available) {
              navigation.navigate("Parishioners2");
              clear();
            } else {
              alert("Family book number is not available");
              setNicNumber("");
            }
          } else {
            alert("Invalid response from server");
            setNicNumber("");
          }
        } catch (error) {
          console.error("Error:", error);
          alert("An error occurred while processing your request");
          setNicNumber("");
        }
      }
    }
    setModalVisible(false);
  };

  const handleViewD = async () => {
    if (nicNumber === "") {
      alert("Please Enter NIC");
    } else if (nicNumber.length < 9) {
      alert("Invalid NIC");
      setNicNumber("");
    } else if (nicNumber.length > 9 && nicNumber.length < 12) {
      alert("Invalid NIC");
      setNicNumber("");
    } else {
      if (nicNumber.length == 9) {
        if (isEnabledVNumber == false && isEnabledXNumber == false) {
          alert("Please Select V or X");
        } else if (isEnabledVNumber == true && isEnabledXNumber == true) {
          alert("Choose one of the letters V and X");
        } else {
          if (isEnabledVNumber == true) {
            try {
              const formData = new FormData();
              formData.append("numberfamily", bookno);
              formData.append("nic", nicNumber + "V");

              const response = await fetch(
                "http://stjosephnugegoda.com/AdminNew/ava.php",
                {
                  method: "POST",
                  headers: {
                    Accept: "application/json",
                    "Content-Type": "multipart/form-data",
                  },
                  body: formData,
                }
              );

              const data = await response.json();

              if (data && data.available !== undefined) {
                if (data.available) {
                  navigation.navigate("ViewMemDetail", { bookNumber: bookno });
                  clear();
                } else {
                  alert("Family book number is not available");
                  setNicNumber("");
                }
              } else {
                alert("Invalid response from server");
                setNicNumber("");
              }
            } catch (error) {
              console.error("Error:", error);
              alert("An error occurred while processing your request");
              setNicNumber("");
            }
          } else {
            try {
              const formData = new FormData();
              formData.append("numberfamily", bookno);
              formData.append("nic", nicNumber + "X");

              const response = await fetch(
                "http://stjosephnugegoda.com/AdminNew/ava.php",
                {
                  method: "POST",
                  headers: {
                    Accept: "application/json",
                    "Content-Type": "multipart/form-data",
                  },
                  body: formData,
                }
              );

              const data = await response.json();

              if (data && data.available !== undefined) {
                if (data.available) {
                  navigation.navigate("ViewMemDetail", { bookNumber: bookno });
                  clear();
                } else {
                  alert("Family book number is not available");
                  setNicNumber("");
                }
              } else {
                alert("Invalid response from server");
                setNicNumber("");
              }
            } catch (error) {
              console.error("Error:", error);
              alert("An error occurred while processing your request");
              setNicNumber("");
            }
          }
        }
      } else {
        try {
          const formData = new FormData();
          formData.append("numberfamily", bookno);
          formData.append("nic", nicNumber);

          const response = await fetch(
            "http://stjosephnugegoda.com/AdminNew/ava.php",
            {
              method: "POST",
              headers: {
                Accept: "application/json",
                "Content-Type": "multipart/form-data",
              },
              body: formData,
            }
          );

          const data = await response.json();

          if (data && data.available !== undefined) {
            if (data.available) {
              navigation.navigate("ViewMemDetail", { bookNumber: bookno });
              clear();
            } else {
              alert("Family book number is not available");
              setNicNumber("");
            }
          } else {
            alert("Invalid response from server");
            setNicNumber("");
          }
        } catch (error) {
          console.error("Error:", error);
          alert("An error occurred while processing your request");
          setNicNumber("");
        }
      }
    }
    setModalVisible2(false);
  };

  const done = async () => {
    setShowAttachmentPopup(false);
    if (selectGender === "gen") {
      alert("Please Select Gender");
      setSelectGendertext("Select Gender");
    } else if (selectGender === "male") {
      setSelectGendertext("Male");
    } else {
      setSelectGendertext("Female");
    }
  };
  const next = async () => {
    if (firstName === "") {
      alert("Please Enter Firstname");
    } else if (familyName === "") {
      alert("Please Enter FamilyName");
    } else if (nic === "") {
      alert("Please Enter NIC");
    } else if (nic.length < 9) {
      alert("Invalid NIC");
    } else if (nic.length > 9 && nic.length < 12) {
      alert("Invalid NIC");
    } else if (selectGender === "gen") {
      alert("Please Select Gender");
    } else {
      const a = await AsyncStorage.getItem("familybookno");
      const fbookno = JSON.parse(a);

      if (nic.length == 9) {
        if (isEnabledV == false && isEnabledX == false) {
          alert("Please Select V or X");
        } else if (isEnabledV == true && isEnabledX == true) {
          alert("Choose one of the letters V and X");
        } else {
          if (isEnabledV == true) {
            let user_details = {
              firstName: firstName,
              familyName: familyName,
              nic: nic + "V",
              DOM: selectedDateText,
              selectGender: selectGender,
              enterbookno: bookno,
            };
            AsyncStorage.setItem("details", JSON.stringify(user_details));

            const savedUser = await AsyncStorage.getItem("updatestatus");
            const status = JSON.parse(savedUser);

            if (status === "1") {
              if (bookno === "") {
                if (fbookno === null || fbookno === "") {
                  navigation.navigate("Parishioners3");
                  clear();
                } else {
                  navigation.navigate("Parishioners2");
                  clear();
                }
              } else {
                if (bookno === "") {
                  if (fbookno === null || fbookno === "") {
                    navigation.navigate("Parishioners3");
                    clear();
                  } else {
                    navigation.navigate("Parishioners2");
                    clear();
                  }
                } else {
                  setModalVisible(true);
                }
              }
            } else {
              if (bookno === "") {
                navigation.navigate("Parishioners3");
                clear();
              } else {
                setModalVisible(true);
              }
            }
          } else {
            let user_details = {
              firstName: firstName,
              familyName: familyName,
              nic: nic + "X",
              DOM: selectedDateText,
              selectGender: selectGender,
              enterbookno: bookno,
            };
            AsyncStorage.setItem("details", JSON.stringify(user_details));

            const savedUser = await AsyncStorage.getItem("updatestatus");
            const status = JSON.parse(savedUser);

            if (status === "1") {
              if (bookno === "") {
                if (fbookno === null || fbookno === "") {
                  navigation.navigate("Parishioners3");
                  clear();
                } else {
                  navigation.navigate("Parishioners2");
                  clear();
                }
              } else {
                if (bookno === "") {
                  if (fbookno === null || fbookno === "") {
                    navigation.navigate("Parishioners3");
                    clear();
                  } else {
                    navigation.navigate("Parishioners2");
                    clear();
                  }
                } else {
                  setModalVisible(true);
                }
              }
            } else {
              if (bookno === "") {
                navigation.navigate("Parishioners3");
                clear();
              } else {
                setModalVisible(true);
              }
            }
          }
        }
      } else {
        let user_details = {
          firstName: firstName,
          familyName: familyName,
          nic: nic,
          DOM: selectedDateText,
          selectGender: selectGender,
          enterbookno: bookno,
        };
        AsyncStorage.setItem("details", JSON.stringify(user_details));

        const savedUser = await AsyncStorage.getItem("updatestatus");
        const status = JSON.parse(savedUser);

        if (status === "1") {
          if (bookno === "") {
            if (fbookno === null || fbookno === "") {
              navigation.navigate("Parishioners3");
              clear();
            } else {
              navigation.navigate("Parishioners2");
              clear();
            }
          } else {
            if (bookno === "") {
              if (fbookno === null || fbookno === "") {
                navigation.navigate("Parishioners3");
                clear();
              } else {
                navigation.navigate("Parishioners2");
                clear();
              }
            } else {
              setModalVisible(true);
            }
          }
        } else {
          if (bookno === "") {
            navigation.navigate("Parishioners3");
            clear();
          } else {
            setModalVisible(true);
          }
        }
      }
    }
  };

  const clear = async () => {
    setFirstName("");
    setFamilyName("");
    setNic("");
    setSelectedDateText("");
    setSelectGender("gen");
    setSelectGendertext("Select Gender");
    setSelectedDateText("");
    setIsEnabledV(false);
    setIsEnabledX(false);
    setIsEnabledVNumber(false);
    setIsEnabledXNumber(false);
    setBookNo("");
    setNicNumber("");
  };

  return (
    <TouchableWithoutFeedback onPress={handleBackgroundPress}>
      <View style={{ justifyContent: "center", alignItems: "center" }}>
        <TextInput
          style={styles.input}
          color="#192126"
          value={bookno}
          placeholder="Enter Book No"
          maxLength={7}
          placeholderTextColor={"#192126"}
          onChangeText={(bookno) => setBookNo(bookno)}
        />
        <TouchableOpacity onPress={handleViewDetails} style={styles.button}>
          <Text style={styles.buttonText}>View Member Details</Text>
        </TouchableOpacity>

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
        <View
          style={{
            marginTop: "2%",
            flexDirection: "row",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Switch
            trackColor={{ false: "#767577", true: "#81b0ff" }}
            thumbColor={isEnabledV ? "#f5dd4b" : "#f4f3f4"}
            ios_backgroundColor="#3e3e3e"
            onValueChange={toggleSwitchV}
            value={isEnabledV}
          />
          <Text
            style={{
              fontSize: 15,
              marginEnd: 10,
              color: "#000",
              fontWeight: "bold",
            }}
          >
            V
          </Text>
          <Switch
            trackColor={{ false: "#767577", true: "#81b0ff" }}
            thumbColor={isEnabledX ? "#f5dd4b" : "#f4f3f4"}
            ios_backgroundColor="#3e3e3e"
            onValueChange={toggleSwitchX}
            value={isEnabledX}
          />
          <Text
            style={{
              fontSize: 15,
              color: "#000",
              marginEnd: 10,
              fontWeight: "bold",
            }}
          >
            X
          </Text>
        </View>

        <Text
          style={{
            color: "#192126",
            marginTop: "2%",
            fontSize: 18,
          }}
        >
          Date of Marriage :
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
        
        
        
        <TouchableOpacity onPress={handleAttachmentPress} style={styles.input3}>
          <Text
            style={{
              justifyContent: "center",
              alignItems: "center",
              color: "#192126",
              fontSize: 18,
            }}
          >
            {selectGendertext}
          </Text>
        </TouchableOpacity>

        <View
          style={{
            alignItems: "center",
            justifyContent: "center",
            flexDirection: "column",
          }}
        >
          <View style={styles.fixToText}>
            <Pressable style={styles.buttonSkip} onPress={next}>
              <Text style={styles.text2}>Next</Text>
            </Pressable>
          </View>
        </View>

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
              selectedValue={selectGender}
              dropdownIconColor="#192126"
              onValueChange={(itemValue, itemIndex) => {
                setSelectGender(itemValue);
              }}
            >
              <Picker.Item label="Select Gender" value="gen" />
              <Picker.Item label="Male" value="male" />
              <Picker.Item label="Female" value="female" />
            </Picker>

            <View style={styles.fixToText}>
              <Pressable style={styles.buttonSkip} onPress={done}>
                <Text style={styles.text2}>Done</Text>
              </Pressable>
            </View>
          </View>
        </Modal>

        <View style={styles.container2}>
          <Modal
            animationType="slide"
            transparent={true}
            visible={modalVisible}
            onRequestClose={() => setModalVisible(false)}
          >
            <View style={styles.centeredView}>
              <View style={styles.modalView}>
                <Text>Please enter your NIC number:</Text>
                <TextInput
                  value={nicNumber}
                  style={styles.inputmodal}
                  color="#192126"
                  inputMode="numeric"
                  maxLength={12}
                  placeholder="Enter Your NIC Number"
                  placeholderTextColor={"#192126"}
                  onChangeText={(nicNumber) => setNicNumber(nicNumber)}
                />
                <View
                  style={{
                    marginTop: "2%",
                    flexDirection: "row",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <Switch
                    trackColor={{ false: "#767577", true: "#81b0ff" }}
                    thumbColor={isEnabledVNumber ? "#f5dd4b" : "#f4f3f4"}
                    ios_backgroundColor="#3e3e3e"
                    onValueChange={toggleSwitchVNumber}
                    value={isEnabledVNumber}
                  />
                  <Text
                    style={{
                      fontSize: 15,
                      marginEnd: 10,
                      color: "#000",
                      fontWeight: "bold",
                    }}
                  >
                    V
                  </Text>
                  <Switch
                    trackColor={{ false: "#767577", true: "#81b0ff" }}
                    thumbColor={isEnabledXNumber ? "#f5dd4b" : "#f4f3f4"}
                    ios_backgroundColor="#3e3e3e"
                    onValueChange={toggleSwitchXNumber}
                    value={isEnabledXNumber}
                  />
                  <Text
                    style={{
                      fontSize: 15,
                      color: "#000",
                      marginEnd: 10,
                      fontWeight: "bold",
                    }}
                  >
                    X
                  </Text>
                </View>
                <Button title="Enter" onPress={handleEnterPress} />
              </View>
            </View>
          </Modal>
        </View>
        <View style={styles.container2}>
          <Modal
            animationType="slide"
            transparent={true}
            visible={modalVisible2}
            onRequestClose={() => setModalVisible2(false)}
          >
            <View style={styles.centeredView}>
              <View style={styles.modalView}>
                <Text>Please enter your NIC number:</Text>
                <TextInput
                  value={nicNumber}
                  style={styles.inputmodal}
                  color="#192126"
                  inputMode="numeric"
                  maxLength={12}
                  placeholder="Enter Your NIC Number"
                  placeholderTextColor={"#192126"}
                  onChangeText={(nicNumber) => setNicNumber(nicNumber)}
                />
                <View
                  style={{
                    marginTop: "2%",
                    flexDirection: "row",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <Switch
                    trackColor={{ false: "#767577", true: "#81b0ff" }}
                    thumbColor={isEnabledVNumber ? "#f5dd4b" : "#f4f3f4"}
                    ios_backgroundColor="#3e3e3e"
                    onValueChange={toggleSwitchVNumber}
                    value={isEnabledVNumber}
                  />
                  <Text
                    style={{
                      fontSize: 15,
                      marginEnd: 10,
                      color: "#000",
                      fontWeight: "bold",
                    }}
                  >
                    V
                  </Text>
                  <Switch
                    trackColor={{ false: "#767577", true: "#81b0ff" }}
                    thumbColor={isEnabledXNumber ? "#f5dd4b" : "#f4f3f4"}
                    ios_backgroundColor="#3e3e3e"
                    onValueChange={toggleSwitchXNumber}
                    value={isEnabledXNumber}
                  />
                  <Text
                    style={{
                      fontSize: 15,
                      color: "#000",
                      marginEnd: 10,
                      fontWeight: "bold",
                    }}
                  >
                    X
                  </Text>
                </View>
                <Button title="Enter" onPress={handleViewD} />
              </View>
            </View>
          </Modal>
        </View>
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
    height: "8%",
    borderWidth: 0.5,
    paddingStart: 10,
    borderRadius: 10,
    borderColor: "#192126",
    width: "80%",
    color: "#192126",
    marginTop: "2%",
    fontSize: 18,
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
    height: "8%",
    borderWidth: 0.5,
    padding: 10,
    borderRadius: 10,
    borderColor: "#192126",
    width: "80%",
    marginTop: "2%",
    justifyContent: "center",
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

  container2: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  centeredView: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  modalView: {
    backgroundColor: "white",
    borderRadius: 10,
    padding: 20,
    alignItems: "center",
    elevation: 5,
  },
  inputmodal: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 5,
    width: "100%",
    paddingHorizontal: 5,
    marginTop: 10,
    marginBottom: 20,
  },

  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
  },

  button: {
    backgroundColor: "#965A37",
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 5,
    marginTop: "1%",
  },
  buttonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
});
