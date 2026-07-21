import React from 'react'
import Menu from './Menu';
import { View,StyleSheet } from 'react-native';
import { database } from "../Services/database";
import * as SQLite from 'expo-sqlite';

const check_db = async () => {
  try {
    console.log("check_db");

    // ✅ Initialize DB (create tables, index, etc.)
    database.update_database();

    // ✅ Get latest version safely
    const version = database.get_version();

    // ✅ Sync with API
    await database.load_api(version);

    return true;

  } catch (error) {
    console.log("DB CHECK ERROR:", error);
    return false;
  }
};


export const MainScreen = ({navigation}) => {

  React.useEffect(() => {
      const focusHandler = navigation.addListener('focus', () => {
        check_db();
      });
      return focusHandler;
  }, [navigation]);

  return (
    <View style={styles.container}>
      <Menu navigation={navigation} />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width:'100%',
    backgroundColor:"#FFF"
  }
})