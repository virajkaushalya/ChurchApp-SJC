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
  Platform,
  ScrollView,
  KeyboardAvoidingView,
  FlatList,
} from "react-native";
import axios from "axios";
import DateTimePicker from "@react-native-community/datetimepicker";
import { format } from "date-fns";
import AsyncStorage from "@react-native-async-storage/async-storage";

// Loading Animation
function LoadingAnimation() {
  return (
    <View style={styles.indicatorWrapper}>
      <ActivityIndicator size="large" color="#f7ba1e" />
      <Text style={{ marginTop: 10, color: "#192126", fontSize: 16 }}>
        Loading...
      </Text>
    </View>
  );
}

// Modern Dropdown Component (Better UX than old modal picker)
const ModernDropdown = ({ label, value, items, onSelect, placeholder }) => {
  const [modalVisible, setModalVisible] = useState(false);

  const selectedItem = items.find(item => item.value === value) || { label: placeholder };

  return (
    <View style={styles.dropdownContainer}>
      <Text style={styles.dropdownLabel}>{label}</Text>
      <TouchableOpacity
        style={styles.dropdownButton}
        onPress={() => setModalVisible(true)}
      >
        <Text style={[styles.dropdownText, value === placeholder && styles.placeholderText]}>
          {selectedItem.label}
        </Text>
        <Image
          source={{ uri: "https://cdn-icons-png.flaticon.com/128/2985/2985149.png" }}
          style={styles.dropdownArrow}
        />
      </TouchableOpacity>

      <Modal visible={modalVisible} transparent animationType="fade">
        <TouchableWithoutFeedback onPress={() => setModalVisible(false)}>
          <View style={styles.modalOverlay} />
        </TouchableWithoutFeedback>

        <View style={styles.modalContent}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Select {label}</Text>
            <Pressable onPress={() => setModalVisible(false)}>
              <Text style={styles.closeButton}>✕</Text>
            </Pressable>
          </View>

          <FlatList
            data={items}
            keyExtractor={(item) => item.value}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={[
                  styles.dropdownItem,
                  item.value === value && styles.selectedItem
                ]}
                onPress={() => {
                  onSelect(item.value);
                  setModalVisible(false);
                }}
              >
                <Text style={[
                  styles.dropdownItemText,
                  item.value === value && styles.selectedItemText
                ]}>
                  {item.label}
                </Text>
              </TouchableOpacity>
            )}
          />
        </View>
      </Modal>
    </View>
  );
};

export default function Parishioners2({ navigation }) {
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [selectedDateText, setSelectedDateText] = useState("Date of Birth");
  const [loading, setLoading] = useState(false);

  // Dropdown States
  const [familyStatus, setFamilyStatus] = useState("Family Status");
  const [religion, setReligion] = useState("Select your Practicing Religion");

  useEffect(() => {
    // Optional: Set default DOB if needed
  }, []);

  const onDateChange = (event, selectedDate) => {
    const currentDate = selectedDate || date;
    setDate(currentDate);

    if (Platform.OS === "android") {
      setShowDatePicker(false);
      if (event.type === "set") {
        setSelectedDateText(format(currentDate, "yyyy-MM-dd"));
      }
    } else {
      setSelectedDateText(format(currentDate, "yyyy-MM-dd"));
    }
  };

  const hideDatePicker = () => setShowDatePicker(false);

  const familyStatusItems = [
    { label: "Father", value: "Father" },
    { label: "Mother", value: "Mother" },
    { label: "Brother", value: "Brother" },
    { label: "Sister", value: "Sister" },
    { label: "Son", value: "Son" },
    { label: "Daughter", value: "Daughter" },
    { label: "Others", value: "Others" },
  ];

  const religionItems = [
    { label: "Roman Catholic", value: "Roman Catholic" },
    { label: "Christian (Non-Catholic)", value: "Christians" },
    { label: "Buddhism", value: "Buddhism" },
    { label: "Hinduism", value: "Hindu" },
    { label: "Islam", value: "Muslims" },
    { label: "Others", value: "Others" },
  ];

  const validateAndNavigate = async (nextScreen) => {
    if (familyStatus === "Family Status") return Alert.alert("Error", "Please select Family Status");
    if (religion === "Select your Practicing Religion") return Alert.alert("Error", "Please select Religion");
    if (!mobile) return Alert.alert("Error", "Please enter Mobile No");
    if (mobile.length !== 10) return Alert.alert("Error", "Mobile must be 10 digits");
    if (!email) return Alert.alert("Error", "Please enter Email");
    if (!email.includes("@") || !email.includes(".")) return Alert.alert("Error", "Please enter a valid Email");
    if (selectedDateText === "Date of Birth") return Alert.alert("Error", "Please select Date of Birth");

    try {
      const savedUser = await AsyncStorage.getItem("details");
      const data = savedUser ? JSON.parse(savedUser) : {};
      let numberfamily = data.enterbookno || (await AsyncStorage.getItem("familybookno"));
      if (numberfamily && typeof numberfamily === "string") numberfamily = JSON.parse(numberfamily);

      const all_user_detail = {
        firstname: data.firstName || "",
        familyname: data.familyName || "",
        nic: data.nic || "",
        gender: data.selectGender || "",
        DateofM: data.DOM || "",
        relationco: familyStatus,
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

      await AsyncStorage.setItem("allDetails", JSON.stringify(all_user_detail));
      navigation.navigate(nextScreen);
    } catch (error) {
      Alert.alert("Error", "Failed to save data");
    }
  };

  const none = async () => {
    if (familyStatus === "Family Status") return Alert.alert("Error", "Please select Family Status");
    if (religion === "Select your Practicing Religion") return Alert.alert("Error", "Please select Religion");
    if (!mobile || mobile.length !== 10) return Alert.alert("Error", "Valid Mobile No required");
    if (!email || !email.includes("@")) return Alert.alert("Error", "Valid Email required");
    if (selectedDateText === "Date of Birth") return Alert.alert("Error", "Please select Date of Birth");

    setLoading(true);
    try {
      const savedUser = await AsyncStorage.getItem("details");
      const data = savedUser ? JSON.parse(savedUser) : {};
      let numberfamily = data.enterbookno || (await AsyncStorage.getItem("familybookno"));
      if (numberfamily && typeof numberfamily === "string") numberfamily = JSON.parse(numberfamily);

      const newData = {
        firstname: data.firstName || "",
        familyname: data.familyName || "",
        nic: data.nic || "",
        gender: data.selectGender || "",
        DateofM: data.DOM || "",
        relationco: familyStatus,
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

      const existing = await AsyncStorage.getItem("dataList");
      const list = existing ? JSON.parse(existing) : [];
      const updatedList = [...list, newData];

      await AsyncStorage.setItem("dataList", JSON.stringify(updatedList));
      await axios.post("https://stjosephnugegoda.com/AdminNew/parishioners.php", {
        main: updatedList,
      });
      await AsyncStorage.setItem("updatestatus", "1");

      Alert.alert("Success", "Parishioner added successfully!", [
        { text: "OK", onPress: () => navigation.replace("MainScreen") },
      ]);
    } catch (error) {
      console.error(error);
      Alert.alert("Error", "Failed to save. Check internet connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : "height"}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        {loading ? (
          <LoadingAnimation />
        ) : (
          <ScrollView contentContainerStyle={styles.scrollContent}>
            <Text style={styles.headerText}>Personal Details</Text>

            {/* Family Status Dropdown */}
            <ModernDropdown
              label="Family Status"
              value={familyStatus}
              items={familyStatusItems}
              onSelect={setFamilyStatus}
              placeholder="Family Status"
            />

            {/* Religion Dropdown */}
            <ModernDropdown
              label="Practicing Religion"
              value={religion}
              items={religionItems}
              onSelect={setReligion}
              placeholder="Select your Practicing Religion"
            />

            {/* Mobile */}
            <TextInput
              style={styles.input}
              keyboardType="numeric"
              maxLength={10}
              value={mobile}
              placeholder="Mobile Number"
              placeholderTextColor="#777"
              onChangeText={setMobile}
            />

            {/* Email */}
            <TextInput
              style={styles.input}
              value={email}
              placeholder="Email Address"
              placeholderTextColor="#777"
              keyboardType="email-address"
              autoCapitalize="none"
              onChangeText={setEmail}
            />

            {/* Date of Birth */}
            <View style={styles.datePickerSection}>
              <Text style={styles.dateLabel}>Date of Birth</Text>
              <TouchableOpacity
                style={styles.dateInputContainer}
                onPress={() => setShowDatePicker(true)}
              >
                <Text style={[
                  styles.selectedDateText,
                  selectedDateText === "Date of Birth" && styles.placeholderText
                ]}>
                  {selectedDateText}
                </Text>
                <Image
                  source={{ uri: "https://cdn-icons-png.flaticon.com/128/3176/3176395.png" }}
                  style={styles.dateIcon}
                />
              </TouchableOpacity>
            </View>

            {showDatePicker && (
              <View>
                <DateTimePicker
                  value={date}
                  mode="date"
                  display={Platform.OS === "ios" ? "spinner" : "default"}
                  onChange={onDateChange}
                />
                {Platform.OS === "ios" && (
                  <Pressable style={styles.iosDoneButton} onPress={hideDatePicker}>
                    <Text style={styles.iosDoneButtonText}>Confirm</Text>
                  </Pressable>
                )}
              </View>
            )}

            {/* Action Buttons */}
            <View style={styles.actionButtonsContainer}>
              <Text style={styles.actionText}>Current Status</Text>
              <View style={styles.buttonRow}>
                <Pressable style={styles.actionBtn} onPress={() => validateAndNavigate("Occ")}>
                  <Text style={styles.actionBtnText}>Working</Text>
                </Pressable>
                <Pressable style={styles.actionBtn} onPress={() => validateAndNavigate("StudentPage")}>
                  <Text style={styles.actionBtnText}>Student</Text>
                </Pressable>
                <Pressable style={styles.actionBtn} onPress={none}>
                  <Text style={styles.actionBtnText}>None</Text>
                </Pressable>
              </View>
            </View>
          </ScrollView>
        )}
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  scrollContent: { padding: 20, alignItems: "center", paddingBottom: 50 },
  headerText: { fontSize: 26, fontWeight: "bold", color: "#192126", marginBottom: 20 },

  // Dropdown Styles
  dropdownContainer: { width: "85%", marginVertical: 12 },
  dropdownLabel: { fontSize: 16, color: "#192126", marginBottom: 6, fontWeight: "600" },
  dropdownButton: {
    height: 52,
    borderWidth: 1.5,
    borderColor: "#ccc",
    borderRadius: 12,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#fff",
  },
  dropdownText: { fontSize: 16, color: "#192126" },
  placeholderText: { color: "#999" },
  dropdownArrow: { width: 20, height: 20, tintColor: "#192126" },

  modalOverlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.5)" },
  modalContent: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    backgroundColor: "#fff",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: "70%",
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 18,
    borderBottomWidth: 1,
    borderColor: "#eee",
  },
  modalTitle: { fontSize: 18, fontWeight: "bold", color: "#192126" },
  closeButton: { fontSize: 24, color: "#999" },
  dropdownItem: {
    padding: 16,
    borderBottomWidth: 1,
    borderColor: "#f0f0f0",
  },
  selectedItem: { backgroundColor: "#f7ba1e20" },
  dropdownItemText: { fontSize: 16, color: "#192126" },
  selectedItemText: { color: "#f7ba1e", fontWeight: "bold" },

  input: {
    height: 52,
    borderWidth: 1.5,
    borderColor: "#ccc",
    borderRadius: 12,
    paddingHorizontal: 16,
    width: "85%",
    marginVertical: 10,
    backgroundColor: "#fff",
    fontSize: 16,
    color: "#192126",
  },

  datePickerSection: { width: "85%", marginVertical: 12 },
  dateLabel: { fontSize: 16, color: "#192126", marginBottom: 6, fontWeight: "600" },
  dateInputContainer: {
    height: 52,
    borderWidth: 1.5,
    borderColor: "#ccc",
    borderRadius: 12,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#fff",
  },
  selectedDateText: { fontSize: 16, color: "#192126" },
  dateIcon: { width: 24, height: 24, tintColor: "#192126" },

  iosDoneButton: {
    backgroundColor: "#f7ba1e",
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 10,
    alignSelf: "center",
    marginTop: 10,
  },
  iosDoneButtonText: { color: "#192126", fontWeight: "bold", fontSize: 16 },

  actionButtonsContainer: { width: "85%", marginTop: 30 },
  actionText: { fontSize: 18, fontWeight: "bold", color: "#192126", textAlign: "center", marginBottom: 15 },
  buttonRow: { flexDirection: "row", justifyContent: "space-between" },
  actionBtn: {
    backgroundColor: "#f7ba1e",
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 25,
    minWidth: 100,
    alignItems: "center",
  },
  actionBtnText: { color: "#192126", fontWeight: "bold", fontSize: 15 },

  indicatorWrapper: { flex: 1, justifyContent: "center", alignItems: "center" },
});