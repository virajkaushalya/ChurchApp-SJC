import * as SQLite from 'expo-sqlite';

const db = SQLite.openDatabase("church.db");

const update_database = () => {
    console.log("Init DB");

    return new Promise((resolve, reject) => {
        db.transaction(
            function (tx) {
                tx.executeSql("create table if not exists TbContent (Id integer primary key, CatId integer, Date1 integer, DescEn text, DescSi text, DescTa text);");
                tx.executeSql("create table if not exists TbSetting (Id integer primary key, Site text, Calender text, Facebook text, Youtube text, Instagram text);");
            },
            function (error) {
                console.log(error.message);
                reject(error.message);
            },
            function () {
                resolve(true);
                console.log('Created database OK');
            }
      );
    });
};

const get_version = () =>  {
    return new Promise((resolve, reject) => {
        db.transaction(
            (tx) => {
              tx.executeSql("select Id from TbContent order by Id desc limit 1", [],
              (tx, results) => {
                let row = results.rows.item(0);
                resolve(row.Id);
              },
              function (error) {
              });
            },
            function (error) {
            },
            function () {
                console.log('ok');
            }
          )
    });
};

const load_api = (version) => {
    console.log(version);
    const url = "https://stjosephnugegoda.com/AdminNew/getDataV1.php?ver=0";
    fetch(url)
        .then((res) => res.json())
        .then((resJson) => {
            update_data(resJson);
    });
}

const update_data = (resJson) => {
    const data = resJson[0];
    data.forEach(content => {
        db.transaction(
            tx => {
                tx.executeSql("select CatId from TbContent WHERE CatId = ?", [content['CatId']], (tx, results) => {
                    if(results.rows.length > 0){
                        let row = results.rows.item(0);
                        if(content['CatId'] == "6"){
                            tx.executeSql("insert into TbContent (Id, CatId, Date1, DescEn, DescSi, DescTa) values (?, ?, ?, ?, ?, ?)", [content['Id'],content['CatId'],content['Date1'],content['Desc'],content['DescSi'],content['DescTa']]);
                        }else{
                            tx.executeSql("update TbContent set Id = ?, CatId = ?, Date1 = ?, DescEn = ?, DescSi = ?, DescTa = ? WHERE CatId = ?", [content['Id'],content['CatId'],content['Date1'],content['Desc'],content['DescSi'],content['DescTa'],content['CatId']]);
                        }
                    }else{
                        tx.executeSql("insert into TbContent (Id, CatId, Date1, DescEn, DescSi, DescTa) values (?, ?, ?, ?, ?, ?)", [content['Id'],content['CatId'],content['Date1'],content['Desc'],content['DescSi'],content['DescTa']]);
                    }
                });  
            }
        );
    });

    const data_settings = resJson[1];
    data_settings.forEach(content => {
        db.transaction(
            tx => {
                tx.executeSql("select Id from TbSetting WHERE Id = 1", [], (tx, results) => {
                    if(results.rows.length > 0){
                        let row = results.rows.item(0);
                        tx.executeSql("update TbSetting set Site = ?, Calender = ?, Facebook = ?, Youtube = ?, Instagram = ? WHERE Id = 1", [content['Site'],content['Calender'],content['Facebook'],content['Youtube'],content['Instagram']]);
                    }else{
                        tx.executeSql("insert into TbSetting (Id, Site, Calender, Facebook, Youtube, Instagram) values (1, ?, ?, ?, ?, ?)", [content['Site'],content['Calender'],content['Facebook'],content['Youtube'],content['Instagram']]);
                    }
                });  
            },
            null,
            this.update
        );
    });
}

const get_data = (catId) => {
    let data = "";

    db.transaction(
        tx => {
            tx.executeSql("select DescEn from TbContent where CatId = ?", [catId], (tx, results)=> {
                if(results.rows.length > 0){
                    let row = results.rows.item(0);
                    data = row.DescEn
                }
            });
        }
    );
    return data;
};

export const database = {
    update_database,
    get_version,
    get_data,
    update_data,
    load_api
}