import React, { useState, useEffect } from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";

const ViewMemDetail = ({ route }) => {
  const { bookNumber } = route.params;
  const [datalist, setData] = useState([]);

  useEffect(() => {
    loaddata();
  }, []);

  const loaddata = async () => {
    try {
      const formData = new FormData();
      formData.append("numberfamily", bookNumber);

      const response = await fetch(
        "http://stjosephnugegoda.com/AdminNew/getparishdetails.php",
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
      setData(data);
    } catch (error) {
      console.error("Error:", error);
      alert("An error occurred while processing your request");
    }
  };
  return (
    <View style={styles.container}>
      <FlatList
        data={datalist}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <CardView item={item} />}
      />
    </View>
  );
};

const CardView = ({ item }) => (
  <View style={styles.card}>
    <Text style={styles.textt}>First Name: {item.firstname}</Text>
    <Text style={styles.textt}>Family Name: {item.familyname}</Text>
    <Text style={styles.textt}>NIC No: {item.nic}</Text>
    <Text style={styles.textt}>Gender : {item.gender}</Text>
    <Text style={styles.textt}>Date of Marriage: {item.dom}</Text>
    <Text style={styles.textt}>Family Status : {item.relationco}</Text>
    <Text style={styles.textt}>Date of Birth: {item.dob}</Text>
    <Text style={styles.textt}>Practicing Religion: {item.religion}</Text>
    <Text style={styles.textt}>Mobile No: {item.mobileno}</Text>
    <Text style={styles.textt}>Email: {item.email}</Text>
    <Text style={styles.textt}>Occupation: {item.occupation}</Text>
    <Text style={styles.textt}>Company Name: {item.companyname}</Text>
    <Text style={styles.textt}>School Name: {item.schoolname}</Text>
    <Text style={styles.textt}>Grade: {item.grade}</Text>
    <Text style={styles.texttt}>Family Book No: {item.numberfamily}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 10,
  },
  card: {
    backgroundColor: "#965A37",
    borderRadius: 8,
    padding: 16,
    marginBottom: 10,
  },
  textt: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  texttt: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize:20
  },
});

export default ViewMemDetail;
