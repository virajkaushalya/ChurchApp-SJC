import React from 'react'
import Menu from './Menu';
import { View,StyleSheet } from 'react-native';
import { database } from "../Services/database";
import * as SQLite from 'expo-sqlite';

const check_db = () => {
  let version = 0;
  console.log("check_db");
  

  return new Promise((resolve, reject) => {
    database.update_database();
    const db = SQLite.openDatabase("church.db");
    db.transaction(
        function (tx) {
            tx.executeSql(
              'select Id from TbContent order by Id desc limit 1;',
                [],
                function (tx, results) {
                    let row = results.rows.item(0);
                    if(row != null){
                      version = row.Id;
                    }
                    database.load_api(version);
                    resolve(true);
                },
                function (tx, error) {
                    console.log(error.message);
                    reject(error.message);
                }
            );
        },
        function (error) {
            console.log(error.message);
            reject(error.message);
        }
    );
  });
}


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