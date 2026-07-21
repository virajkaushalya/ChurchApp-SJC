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
  Switch,
  Platform,
  Alert,
  ScrollView,
  KeyboardAvoidingView,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import DateTimePicker from "@react-native-community/datetimepicker";
import { format } from "date-fns";

// Extracted API URL for easier maintenance
const API_URL = "http://stjosephnugegoda.com/AdminNew/ava.php";

export default function Parishioners({ navigation }) {
  // --- STATE VARIABLES ---
  const [firstName, setFirstName] = useState("");
  const [bookno, setBookNo] = useState("");
  const [familyName, setFamilyName] = useState("");
  const [nic, setNic] = useState("");
  const [selectGender, setSelectGender] = useState("");
  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [selectedDateText, setSelectedDateText] = useState("");

  // ⭐ NEW STATE for "No Marriage Date" option
  const [isMarriageDateNone, setIsMarriageDateNone] = useState(false);

  // Modals for bookno submission/viewing
  const [modalVisible, setModalVisible] = useState(false);
  const [modalVisible2, setModalVisible2] = useState(false);
  const [nicNumber, setNicNumber] = useState(""); // NIC state for Modals

  // V/X Switches for NIC input
  const [isEnabledV, setIsEnabledV] = useState(false);
  const [isEnabledX, setIsEnabledX] = useState(false);
  // V/X Switches for Modal inputs
  const [isEnabledVNumber, setIsEnabledVNumber] = useState(false);
  const [isEnabledXNumber, setIsEnabledXNumber] = useState(false);

  // --- HANDLERS ---
  const handleToggleSwitchV = () => {
    // Toggle V, ensure X is off
    setIsEnabledV((prev) => !prev);
    setIsEnabledX(false);
  };
  const handleToggleSwitchX = () => {
    // Toggle X, ensure V is off
    setIsEnabledX((prev) => !prev);
    setIsEnabledV(false);
  };

  const handleToggleSwitchVNumber = () => {
    setIsEnabledVNumber((prev) => !prev);
    setIsEnabledXNumber(false);
  };
  const handleToggleSwitchXNumber = () => {
    setIsEnabledXNumber((prev) => !prev);
    setIsEnabledVNumber(false);
  };

  // ⭐ NEW HANDLER: Toggle for Marriage Date None
  const handleToggleMarriageDateNone = () => {
    // If the user toggles "None", we hide the date picker and reset the date state.
    setIsMarriageDateNone((prev) => !prev);
    if (!isMarriageDateNone) {
        setShowDatePicker(false);
        // Optional: Reset date to current date when toggling to 'None'
        setDate(new Date()); 
        setSelectedDateText(format(new Date(), "yyyy-MM-dd"));
    }
  };

  useEffect(() => {
    // Set the initial date format display
    if (selectedDateText === "") {
      setSelectedDateText(format(date, "yyyy-MM-dd"));
    }
    // Clean up all switch states on component load/focus
    clearSwitches();
  }, []);

  const clearSwitches = () => {
    setIsEnabledV(false);
    setIsEnabledX(false);
    setIsEnabledVNumber(false);
    setIsEnabledXNumber(false);
  };

  // Function to manually dismiss the date picker (used primarily on iOS)
  const hideDatePicker = () => {
    setShowDatePicker(false);
  };

  // UPDATED: Date change handler
  const onChangeDate = (event, selectedDate) => {
    const currentDate = selectedDate || date;

    // 1. Update the date state
    setDate(currentDate);
    setSelectedDateText(format(currentDate, "yyyy-MM-dd"));

    // 2. Platform-specific visibility logic
    if (Platform.OS === "android") {
      // Android: Picker is a modal pop-up, hide it on 'set' or 'dismiss'
      setShowDatePicker(false);
    }
    // iOS: The picker remains visible until the user presses the new "Confirm Date" button (see render section).
  };

  // --- REUSABLE NIC SUBMISSION LOGIC (Cleaned up and simplified) ---
  const handleNicSubmission = async (
    nicValue,
    bookNumber,
    vEnabled,
    xEnabled,
    targetScreen,
    modalToClose
  ) => {
    if (!nicValue) return Alert.alert("Error", "Please Enter NIC Number.");

    if (nicValue.length !== 9 && nicValue.length !== 12) {
      setNicNumber("");
      return Alert.alert(
        "Error",
        "Invalid NIC length. Must be 9 or 12 digits."
      );
    }

    let fullNic = nicValue;

    // Logic for Old NIC (9 digits)
    if (nicValue.length === 9) {
      if (!vEnabled && !xEnabled) {
        return Alert.alert(
          "Error",
          "For 9-digit NIC, please select V or X."
        );
      } else if (vEnabled && xEnabled) {
        return Alert.alert(
          "Error",
          "Choose only one of the letters V and X."
        );
      }
      fullNic = nicValue + (vEnabled ? "V" : "X");
    }

    try {
      const formData = new FormData();
      formData.append("numberfamily", bookNumber);
      formData.append("nic", fullNic);

      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "multipart/form-data",
        },
        body: formData,
      });

      const data = await response.json();

      if (data && data.available !== undefined) {
        if (data.available) {
          if (modalToClose) modalToClose(false);
          navigation.navigate(
            targetScreen,
            targetScreen === "ViewMemDetail"
              ? { bookNumber: bookNumber }
              : undefined
          );
          clear();
        } else {
          Alert.alert(
            "Error",
            "Family book number is not available or NIC is incorrect."
          );
          setNicNumber("");
        }
      } else {
        Alert.alert("Error", "Invalid response from server.");
        setNicNumber("");
      }
    } catch (error) {
      console.error("Submission Error:", error);
      Alert.alert("Error", "An error occurred while processing your request.");
      setNicNumber("");
    }
  };

  // --- HANDLERS FOR BUTTON PRESSES ---
  const handleViewDetails = () => {
    if (!bookno) {
      Alert.alert("Error", "Please Enter Book No to view details.");
      return;
    }
    setNicNumber(""); // Clear modal NIC input on open
    clearSwitches(); // Clear modal switches on open
    setModalVisible2(true);
  };

  const handleEnterPress = () => {
    handleNicSubmission(
      nicNumber,
      bookno,
      isEnabledVNumber,
      isEnabledXNumber,
      "Parishioners2",
      setModalVisible
    );
  };

  const handleViewD = () => {
    handleNicSubmission(
      nicNumber,
      bookno,
      isEnabledVNumber,
      isEnabledXNumber,
      "ViewMemDetail",
      setModalVisible2
    );
  };

  const next = async () => {
    // 1. Validation checks
    if (!firstName) return Alert.alert("Error", "Please Enter Firstname");
    if (!familyName) return Alert.alert("Error", "Please Enter Family Name");

    if (!nic) return Alert.alert("Error", "Please Enter NIC");
    if (nic.length !== 9 && nic.length !== 12)
      return Alert.alert("Error", "Invalid NIC length");

    if (!selectGender) return Alert.alert("Error", "Please Select Gender");

    let finalNic = nic;

    // Logic for Old NIC (9 digits)
    if (nic.length === 9) {
      if (!isEnabledV && !isEnabledX)
        return Alert.alert(
          "Error",
          "For 9-digit NIC, please select V or X."
        );
      if (isEnabledV && isEnabledX)
        return Alert.alert(
          "Error",
          "Choose only one of the letters V and X."
        );
      finalNic = nic + (isEnabledV ? "V" : "X");
    }

    // ⭐ NEW LOGIC: Determine DOM value
    const finalDom = isMarriageDateNone ? "" : selectedDateText;

    // 2. Data Preparation and Storage
    let user_details = {
      firstName: firstName,
      familyName: familyName,
      nic: finalNic,
      DOM: finalDom, // Date of Marriage - uses blank string if 'None' is selected
      selectGender: selectGender,
      enterbookno: bookno,
    };
    await AsyncStorage.setItem("details", JSON.stringify(user_details));

    const fbookno = JSON.parse(
      (await AsyncStorage.getItem("familybookno")) || "null"
    );
    const status = JSON.parse(
      (await AsyncStorage.getItem("updatestatus")) || "null"
    );

    // 3. Navigation Logic
    if (bookno) {
      setNicNumber(""); // Clear modal NIC input on open
      clearSwitches(); // Clear modal switches on open
      setModalVisible(true);
    } else if (status === "1" && fbookno) {
      // Registered before and have book number saved, go to Parishioners2 (Add Member)
      navigation.navigate("Parishioners2");
      clear();
    } else {
      // First time registration, go to Parishioners3 (Registration Details)
      navigation.navigate("Parishioners3");
      clear();
    }
  };

  const clear = () => {
    setFirstName("");
    setFamilyName("");
    setNic("");
    setSelectedDateText(format(new Date(), "yyyy-MM-dd"));
    setDate(new Date());
    setSelectGender(""); // Reset gender
    setBookNo("");
    setNicNumber("");
    setIsMarriageDateNone(false); // Reset new state
    clearSwitches();
  };

  // --- RENDER FUNCTION ---
  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: "#f9f9f9" }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          <View style={styles.formContainer}>
            {/* Book No and View Details Section */}
            <TextInput
              style={styles.input}
              value={bookno}
              placeholder="Enter Family Book No (Optional)"
              maxLength={7}
              placeholderTextColor={"#888"}
              onChangeText={setBookNo}
              keyboardType="numeric"
            />
            <TouchableOpacity
              onPress={handleViewDetails}
              style={styles.viewDetailsButton}
            >
              <Text style={styles.viewDetailsText}>View Member Details</Text>
            </TouchableOpacity>

            <View style={styles.divider} />

            <Text style={styles.sectionHeader}>Registration Details</Text>

            {/* First Name */}
            <TextInput
              style={styles.input}
              value={firstName}
              placeholder="Enter First Name"
              placeholderTextColor={"#888"}
              onChangeText={setFirstName}
            />

            {/* Family Name */}
            <TextInput
              style={styles.input}
              value={familyName}
              placeholder="Enter Family Name"
              placeholderTextColor={"#888"}
              onChangeText={setFamilyName}
            />

            {/* NIC Input */}
            <TextInput
              value={nic}
              style={styles.input}
              keyboardType="numeric"
              maxLength={12}
              placeholder="Enter Your NIC Number (9 or 12 digits)"
              placeholderTextColor={"#888"}
              onChangeText={setNic}
            />

            {/* V/X Switches for NIC (Only visible if NIC is 9 digits) */}
            {nic.length === 9 && (
              <View style={styles.nicSwitchContainer}>
                <Text style={styles.switchLabel}>NIC Suffix:</Text>
                <View style={styles.switchGroup}>
                  <Switch
                    trackColor={{ false: "#ccc", true: "#f7ba1e" }}
                    thumbColor={isEnabledV ? "#f7ba1e" : "#f4f3f4"}
                    onValueChange={handleToggleSwitchV}
                    value={isEnabledV}
                  />
                  <Text style={styles.switchText}>V</Text>
                </View>
                <View style={styles.switchGroup}>
                  <Switch
                    trackColor={{ false: "#ccc", true: "#f7ba1e" }}
                    thumbColor={isEnabledX ? "#f7ba1e" : "#f4f3f4"}
                    onValueChange={handleToggleSwitchX}
                    value={isEnabledX}
                  />
                  <Text style={styles.switchText}>X</Text>
                </View>
              </View>
            )}

            {/* Date of Marriage Header and "None" Switch */}
            <View style={styles.marriageDateHeaderContainer}>
              <Text style={styles.dateLabel}>Date of Marriage (Optional)</Text>
              <View style={styles.switchGroup}>
                <Switch
                  trackColor={{ false: "#ccc", true: "#f7ba1e" }}
                  thumbColor={isMarriageDateNone ? "#f7ba1e" : "#f4f3f4"}
                  onValueChange={handleToggleMarriageDateNone}
                  value={isMarriageDateNone}
                />
                <Text style={styles.switchText}>None</Text>
              </View>
            </View>
            
            {/* Date Picker Button (Only visible if 'None' is NOT selected) */}
            {!isMarriageDateNone && (
              <TouchableOpacity
                style={styles.dateButton}
                onPress={() => setShowDatePicker(true)}
              >
                <Text style={styles.dateText}>
                  {selectedDateText || format(new Date(), "yyyy-MM-dd")}
                </Text>
                <Image
                  source={{
                    uri: "https://cdn-icons-png.flaticon.com/128/3176/3176395.png",
                  }}
                  style={styles.calendarIcon}
                />
              </TouchableOpacity>
            )}

            {/* Date Picker (with iOS fix) */}
            {showDatePicker && !isMarriageDateNone && (
              <View
                style={
                  Platform.OS === "ios" ? styles.iOSDatePickerContainer : null
                }
              >
                <DateTimePicker
                  testID="dateTimePicker"
                  value={date}
                  mode="date"
                  is24Hour={true}
                  display={Platform.OS === "ios" ? "spinner" : "default"}
                  onChange={onChangeDate}
                />

                {/* iOS Confirmation Button: This is the fix for spinner view not disappearing */}
                {Platform.OS === "ios" && (
                  <Pressable style={styles.iosDoneButton} onPress={hideDatePicker}>
                    <Text style={styles.iosDoneButtonText}>Confirm Date</Text>
                  </Pressable>
                )}
              </View>
            )}

            {/* Gender Selection (Simple Button Group) */}
            <Text style={styles.genderLabel}>Select Gender *</Text>
            <View style={styles.genderContainer}>
              <TouchableOpacity
                style={[
                  styles.genderOption,
                  selectGender === "male" && styles.genderSelected,
                ]}
                onPress={() => setSelectGender("male")}
              >
                <Text
                  style={[
                    styles.genderText,
                    selectGender === "male" && styles.genderTextSelected,
                  ]}
                >
                  Male
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.genderOption,
                  selectGender === "female" && styles.genderSelected,
                ]}
                onPress={() => setSelectGender("female")}
              >
                <Text
                  style={[
                    styles.genderText,
                    selectGender === "female" && styles.genderTextSelected,
                  ]}
                >
                  Female
                </Text>
              </TouchableOpacity>
            </View>

            {/* Next Button */}
            <Pressable style={styles.nextButton} onPress={next}>
              <Text style={styles.nextButtonText}>Next</Text>
            </Pressable>

            {/* Modals are kept functionally the same */}

            {/* Modal 1 (Save/Enter) */}
            <Modal
              animationType="slide"
              transparent={true}
              visible={modalVisible}
              onRequestClose={() => setModalVisible(false)}
            >
              <View style={styles.centeredView}>
                <View style={styles.modalView}>
                  <Text style={styles.modalTitle}>Enter NIC to Continue</Text>
                  <TextInput
                    value={nicNumber}
                    style={styles.modalInput}
                    keyboardType="numeric"
                    maxLength={12}
                    placeholder="Enter Your NIC Number"
                    placeholderTextColor={"#888"}
                    onChangeText={setNicNumber}
                  />
                  {nicNumber.length === 9 && (
                    <View style={styles.nicSwitchContainer}>
                      <Text style={styles.switchLabel}>NIC Suffix:</Text>
                      <View style={styles.switchGroup}>
                        <Switch
                          trackColor={{ false: "#ccc", true: "#f7ba1e" }}
                          thumbColor={
                            isEnabledVNumber ? "#f7ba1e" : "#f4f3f4"
                          }
                          onValueChange={handleToggleSwitchVNumber}
                          value={isEnabledVNumber}
                        />
                        <Text style={styles.switchText}>V</Text>
                      </View>
                      <View style={styles.switchGroup}>
                        <Switch
                          trackColor={{ false: "#ccc", true: "#f7ba1e" }}
                          thumbColor={
                            isEnabledXNumber ? "#f7ba1e" : "#f4f3f4"
                          }
                          onValueChange={handleToggleSwitchXNumber}
                          value={isEnabledXNumber}
                        />
                        <Text style={styles.switchText}>X</Text>
                      </View>
                    </View>
                  )}
                  <TouchableOpacity
                    style={styles.modalActionButton}
                    onPress={handleEnterPress}
                  >
                    <Text style={styles.modalActionText}>Enter</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => setModalVisible(false)}
                    style={{ marginTop: 10 }}
                  >
                    <Text style={{ color: "#965A37" }}>Cancel</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </Modal>

            {/* Modal 2 (View Details) */}
            <Modal
              animationType="slide"
              transparent={true}
              visible={modalVisible2}
              onRequestClose={() => setModalVisible2(false)}
            >
              <View style={styles.centeredView}>
                <View style={styles.modalView}>
                  <Text style={styles.modalTitle}>
                    Enter NIC to View Details
                  </Text>
                  <TextInput
                    value={nicNumber}
                    style={styles.modalInput}
                    keyboardType="numeric"
                    maxLength={12}
                    placeholder="Enter Your NIC Number"
                    placeholderTextColor={"#888"}
                    onChangeText={setNicNumber}
                  />
                  {nicNumber.length === 9 && (
                    <View style={styles.nicSwitchContainer}>
                      <Text style={styles.switchLabel}>NIC Suffix:</Text>
                      <View style={styles.switchGroup}>
                        <Switch
                          trackColor={{ false: "#ccc", true: "#f7ba1e" }}
                          thumbColor={
                            isEnabledVNumber ? "#f7ba1e" : "#f4f3f4"
                          }
                          onValueChange={handleToggleSwitchVNumber}
                          value={isEnabledVNumber}
                        />
                        <Text style={styles.switchText}>V</Text>
                      </View>
                      <View style={styles.switchGroup}>
                        <Switch
                          trackColor={{ false: "#ccc", true: "#f7ba1e" }}
                          thumbColor={
                            isEnabledXNumber ? "#f7ba1e" : "#f4f3f4"
                          }
                          onValueChange={handleToggleSwitchXNumber}
                          value={isEnabledXNumber}
                        />
                        <Text style={styles.switchText}>X</Text>
                      </View>
                    </View>
                  )}
                  <TouchableOpacity
                    style={styles.modalActionButton}
                    onPress={handleViewD}
                  >
                    <Text style={styles.modalActionText}>View Details</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => setModalVisible2(false)}
                    style={{ marginTop: 10 }}
                  >
                    <Text style={{ color: "#965A37" }}>Cancel</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </Modal>
          </View>
        </ScrollView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}

// --- STYLESHEET (Refactored for clarity and consistency) ---
const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
    backgroundColor: "#f9f9f9", // Light background for modern feel
    paddingVertical: 20,
  },
  formContainer: {
    width: "100%",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  sectionHeader: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#192126",
    alignSelf: "flex-start",
    marginBottom: 10,
    marginTop: 15,
  },
  input: {
    width: "100%",
    height: 50,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingHorizontal: 15,
    marginVertical: 8,
    fontSize: 16,
    backgroundColor: "#fff",
    color: "#192126",
  },
  divider: {
    height: 1,
    width: "100%",
    backgroundColor: "#eee",
    marginVertical: 15,
  },

  // View Details Button
  viewDetailsButton: {
    backgroundColor: "#965A37",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginTop: 5,
    width: "100%",
    alignItems: "center",
  },
  viewDetailsText: {
    color: "#FFFFFF",
    fontWeight: "600",
    fontSize: 16,
  },

  // NIC Switches Styling
  nicSwitchContainer: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-start",
    paddingHorizontal: 5,
    marginVertical: 5,
  },
  switchLabel: {
    fontSize: 16,
    color: "#444",
    marginRight: 15,
    fontWeight: "600",
  },
  switchGroup: {
    flexDirection: "row",
    alignItems: "center",
    marginRight: 20,
  },
  switchText: {
    fontSize: 16,
    color: "#192126",
    fontWeight: "bold",
    marginLeft: 5,
  },

  // Date Picker Styling
  // ⭐ NEW STYLE: Container to hold label and 'None' switch
  marriageDateHeaderContainer: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 10,
    marginBottom: 5,
  },
  dateLabel: {
    fontSize: 16,
    color: "#444",
  },
  dateButton: {
    width: "100%",
    height: 50,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 15,
    backgroundColor: "#fff",
    marginVertical: 8,
  },
  dateText: { fontSize: 16, color: "#192126" },
  calendarIcon: { width: 24, height: 24 },

  // NEW STYLES for iOS Fix
  iOSDatePickerContainer: {
    backgroundColor: "#f9f9f9",
    width: "100%",
    paddingVertical: 10,
    borderRadius: 10,
    marginBottom: 10,
    overflow: "hidden",
  },
  iosDoneButton: {
    backgroundColor: "#f7ba1e",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    alignSelf: "center",
    marginTop: 15,
    marginBottom: 5,
    width: "80%",
    alignItems: "center",
  },
  iosDoneButtonText: {
    color: "#192126",
    fontWeight: "bold",
    fontSize: 16,
  },
  // End NEW STYLES

  // Gender Selection Styling
  genderLabel: {
    alignSelf: "flex-start",
    fontSize: 16,
    color: "#444",
    marginTop: 10,
    marginBottom: 5,
  },
  genderContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    marginVertical: 8,
    height: 50,
    borderRadius: 8,
    overflow: "hidden", // Ensures buttons respect container border
    borderWidth: 1,
    borderColor: "#ccc",
  },
  genderOption: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },
  genderSelected: {
    backgroundColor: "#f7ba1e",
  },
  genderText: {
    fontSize: 16,
    color: "#192126",
    fontWeight: "500",
  },
  genderTextSelected: {
    color: "#192126",
    fontWeight: "700",
  },

  // Next Button Styling
  nextButton: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 14,
    borderRadius: 30,
    width: "90%",
    marginTop: 30,
    elevation: 3,
    backgroundColor: "#f7ba1e",
    marginBottom: 40, // Add space at the bottom for scrolling
  },
  nextButtonText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#192126",
  },

  // Modal Styling
  centeredView: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.6)",
  },
  modalView: {
    backgroundColor: "white",
    borderRadius: 15,
    padding: 25,
    alignItems: "center",
    elevation: 10,
    width: "85%",
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 15,
    color: "#192126",
  },
  modalInput: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    width: "100%",
    paddingHorizontal: 15,
    height: 45,
    marginTop: 5,
    marginBottom: 15,
    color: "#192126",
    fontSize: 16,
  },
  modalActionButton: {
    backgroundColor: "#f7ba1e",
    paddingVertical: 10,
    paddingHorizontal: 30,
    borderRadius: 20,
    marginTop: 15,
  },
  modalActionText: {
    fontWeight: "bold",
    fontSize: 16,
    color: "#192126",
  },
});

