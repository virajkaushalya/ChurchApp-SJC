import * as SQLite from 'expo-sqlite';

get_data = (catId) => {
    const db = SQLite.openDatabase("church.db");
    let data = "aaa";

    db.transaction(
        tx => {
            tx.executeSql("select DescEn from TbContent where CatId = ?", [catId], (tx, results)=> {
                if(results.rows.length > 0){
                    let row = results.rows.item(0);
                    data = row.DescEn
                    return data;
                }
            });
        },
        null,
        null
    );
    return data;
};

export default get_data;