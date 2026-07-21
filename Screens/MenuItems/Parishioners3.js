import React, { useState, useEffect, useRef } from "react";
import {
  View,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Text,
  Image,
  TouchableWithoutFeedback,
  Keyboard,
  Alert,
  ActivityIndicator,
  Modal,
  Platform,
  ScrollView,
  FlatList,
} from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import { format } from "date-fns";
import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";

// --- API Endpoints ---
const API_URL = "https://stjosephnugegoda.com/AdminNew/parishioners3.php";
const OCCUPATION_API = "https://stjosephnugegoda.com/AdminNew/getOccData.php";

// --- Dropdown Component for better UI consistency ---
const Dropdown = ({ label, value, options, onSelect }) => {
  const [modalVisible, setModalVisible] = useState(false);

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={dropdownStyles.optionItem}
      onPress={() => {
        onSelect(item.value);
        setModalVisible(false);
      }}
    >
      <Text style={dropdownStyles.optionText}>{item.label}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={dropdownStyles.container}>
      <Text style={dropdownStyles.label}>{label}</Text>
      <TouchableOpacity
        style={dropdownStyles.button}
        onPress={() => setModalVisible(true)}
      >
        <Text style={dropdownStyles.text}>{value}</Text>
        {/* Simple Down Arrow Icon (You can replace this with an Image component if needed) */}
        <Text style={dropdownStyles.icon}>▼</Text>
      </TouchableOpacity>

      <Modal
        visible={modalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <TouchableOpacity
          style={dropdownStyles.modalOverlay}
          onPress={() => setModalVisible(false)} // Dismiss modal when tapping outside
        >
          <View style={dropdownStyles.modalContent}>
            <Text style={dropdownStyles.modalTitle}>Select {label}</Text>
            <FlatList
              data={options}
              keyExtractor={(item, index) => index.toString()}
              renderItem={renderItem}
              style={{ maxHeight: 300 }} // Limit height for long lists
            />
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

// --- Main Component ---
export default function Parishioners3({ navigation }) {
  // --- State Variables ---
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [familyStatus, setFamilyStatus] = useState("Chief Occupant");
  const [religion, setReligion] = useState("Roman Catholic");
  const [occupation, setOccupation] = useState("Select Occupation");
  const [occupations, setOccupations] = useState([]);

  // Date of Birth
  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [dobText, setDobText] = useState("");

  const [loading, setLoading] = useState(false);

  // --- Constants for Dropdown Data ---
  const familyStatusOptions = [
    { label: "Chief Occupant", value: "Chief Occupant" },
    { label: "Family Member", value: "Member" },
  ];

  const religionOptions = [
    { label: "Roman Catholic", value: "Roman Catholic" },
    { label: "Christian", value: "Christian" },
    { label: "Buddhism", value: "Buddhism" },
    { label: "Hindu", value: "Hindu" },
    { label: "Islam", value: "Islam" },
    { label: "Others", value: "Others" },
  ];

  // --- Effects ---
  useEffect(() => {
    fetchOccupations();
  }, []);

  // --- Handlers & API Calls ---
  const fetchOccupations = async () => {
    try {
      const res = await axios.get(OCCUPATION_API);
      // Map API response to the Dropdown format
      const mappedOccupations = (res.data || []).map(item => ({
        label: item.name,
        value: item.name,
      }));
      setOccupations([
        { label: "Select Occupation", value: "Select Occupation" },
        ...mappedOccupations,
      ]);
    } catch (err) {
      Alert.alert("Error", "Failed to load occupations data.");
    }
  };

  const onDateChange = (event, selectedDate) => {
    const currentDate = selectedDate || date;
    // Hide picker after selection on iOS/Android (Android hides automatically with 'default' mode)
    setShowDatePicker(Platform.OS === "ios" ? false : false); 
    setDate(currentDate);
    setDobText(format(currentDate, "yyyy-MM-dd"));
  };

  const validateAndSubmit = async () => {
    // 1. Validation
    if (familyStatus === "Family Status") return Alert.alert("Validation Error", "Please select Family Status.");
    if (religion === "Select your Practicing Religion") return Alert.alert("Validation Error", "Please select Religion.");
    
    if (!mobile || mobile.length !== 10 || !/^\d{10}$/.test(mobile)) {
        return Alert.alert("Validation Error", "Enter a valid 10-digit Mobile Number.");
    }
    
    // Simple email validation
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return Alert.alert("Validation Error", "Enter a valid Email Address.");
    }
    
    if (!dobText) return Alert.alert("Validation Error", "Please select Date of Birth.");
    if (occupation === "Select Occupation") return Alert.alert("Validation Error", "Please select Occupation.");

    setLoading(true);

    try {
      // 2. Load previous data
      const savedDetails = await AsyncStorage.getItem("details");
      const user = JSON.parse(savedDetails || "{}");
      
      const relationcoValue = familyStatus === "Chief Occupant" ? "Chief Occupant" : "Member";

      // 3. Construct Payload
      const payload = {
        main: [{
          firstname: user.firstName,
          familyname: user.familyName,
          nic: user.nic,
          gender: user.selectGender,
          DateofM: user.DOM,
          relationco: relationcoValue, // Use processed status
          dob: dobText,
          religion: religion,
          mobile: mobile,
          email: email,
          occupation: occupation,
          companyname: company,
          schoolname: "",
          grade: "",
        }]
      };

      // 4. API Call
      const response = await axios.post(API_URL, payload);

      // 5. Handle Response
      if (response.data?.newNumber) {
        await AsyncStorage.setItem("familybookno", JSON.stringify(response.data.newNumber));
        await AsyncStorage.setItem("updatestatus", JSON.stringify("1"));

        Alert.alert("Success 🎉", "Parishioner registered successfully!", [
          { text: "OK", onPress: () => navigation.replace("MainScreen") }
        ]);
      } else {
        Alert.alert("Registration Failed", "Registration failed. Please check your data and try again.");
      }
    } catch (error) {
      console.error("Submission Error:", error);
      Alert.alert("Error", "A network error occurred. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  // --- Render Loading State ---
  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#f7ba1e" />
        <Text style={styles.loadingText}>Saving your details...</Text>
      </View>
    );
  }

  // --- Render Main Form ---
  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.form}>
          <Text style={styles.headerText}>Personal & Contact Details</Text>
          
          <Dropdown
            label="Family Status"
            value={familyStatus}
            options={familyStatusOptions}
            onSelect={setFamilyStatus}
          />

          <Dropdown
            label="Practicing Religion"
            value={religion}
            options={religionOptions}
            onSelect={setReligion}
          />

          <TextInput
            style={styles.input}
            placeholder="Mobile Number (10 digits)"
            value={mobile}
            onChangeText={setMobile}
            keyboardType="numeric"
            maxLength={10}
            placeholderTextColor="#888"
          />

          <TextInput
            style={styles.input}
            placeholder="Email Address"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            placeholderTextColor="#888"
          />

          {/* Date of Birth Picker */}
          <View style={styles.dateContainer}>
            <Text style={styles.dateLabel}>Date of Birth</Text>
            <TouchableOpacity style={styles.dateButton} onPress={() => setShowDatePicker(true)}>
              <Text style={styles.dateText}>{dobText || "Select Date"}</Text>
              <Image
                source={{ uri: "https://cdn-icons-png.flaticon.com/128/3176/3176395.png" }}
                style={styles.calendarIcon}
              />
            </TouchableOpacity>
          </View>

          {showDatePicker && (
            <DateTimePicker
              value={date}
              mode="date"
              display={Platform.OS === "ios" ? "spinner" : "default"}
              onChange={onDateChange}
              maximumDate={new Date()} // Prevent selecting future dates
            />
          )}

          {/* Occupation Dropdown (using the new component) */}
          <Dropdown
            label="Occupation"
            value={occupation}
            options={occupations}
            onSelect={setOccupation}
          />
          
          <TextInput
            style={styles.input}
            placeholder="Company / Workplace (Optional)"
            value={company}
            onChangeText={setCompany}
            placeholderTextColor="#888"
          />

          {/* Submit Button */}
          <TouchableOpacity style={styles.submitButton} onPress={validateAndSubmit} disabled={loading}>
            <Text style={styles.submitText}>Submit & Complete Registration</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </TouchableWithoutFeedback>
  );
}

// --- Stylesheet for Main Component ---
const styles = StyleSheet.create({
  container: { flexGrow: 1, padding: 20, backgroundColor: "#f0f0f0" },
  headerText: { fontSize: 22, fontWeight: "bold", color: "#192126", marginBottom: 20, alignSelf: 'flex-start' },
  form: { width: "100%", alignItems: "center" },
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
  
  // Date Picker Styling
  dateContainer: { width: "100%", marginVertical: 8 },
  dateLabel: { fontSize: 16, color: "#444", marginBottom: 5 },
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
  },
  dateText: { fontSize: 16, color: "#192126" },
  calendarIcon: { width: 24, height: 24 },
  
  // Submit Button Styling
  submitButton: {
    backgroundColor: "#f7ba1e",
    padding: 16,
    borderRadius: 30,
    width: "90%",
    alignItems: "center",
    marginTop: 30,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  submitText: { fontSize: 18, fontWeight: "bold", color: "#192126" },
  
  // Loading State Styling
  loadingContainer: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#fff" },
  loadingText: { marginTop: 20, fontSize: 16, color: "#666" },
});

// --- Stylesheet for Dropdown Component ---
const dropdownStyles = StyleSheet.create({
  container: { width: "100%", marginVertical: 8 },
  label: { fontSize: 16, color: "#444", marginBottom: 5 },
  button: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    height: 50,
    width: "100%",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingHorizontal: 15,
    backgroundColor: "#fff",
  },
  text: { fontSize: 16, color: "#192126" },
  icon: { fontSize: 12, color: "#888" },
  
  // Modal Specific Styling
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    backgroundColor: "#fff",
    borderRadius: 10,
    width: "80%",
    maxHeight: "50%",
    padding: 10,
    elevation: 5,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
    textAlign: "center",
    paddingBottom: 5,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  optionItem: {
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  optionText: {
    fontSize: 16,
    color: "#192126",
  },
});