import * as SQLite from 'expo-sqlite';

const db = SQLite.openDatabaseSync("church.db");


// ==========================
// ✅ INIT DATABASE
// ==========================
const update_database = () => {
    try {
        console.log("Init DB");

        db.execSync(`
            CREATE TABLE IF NOT EXISTS TbContent (
                Id INTEGER PRIMARY KEY,
                CatId INTEGER,
                Date1 INTEGER,
                DescEn TEXT,
                DescSi TEXT,
                DescTa TEXT
            );
        `);

        db.execSync(`
            CREATE TABLE IF NOT EXISTS TbSetting (
                Id INTEGER PRIMARY KEY,
                Site TEXT,
                Calender TEXT,
                Facebook TEXT,
                Youtube TEXT,
                Instagram TEXT
            );
        `);

        db.execSync(`CREATE INDEX IF NOT EXISTS idx_catid ON TbContent (CatId);`);

        console.log("Database initialized");
        return true;

    } catch (error) {
        console.log("DB INIT ERROR:", error);
        return false;
    }
};


// ==========================
// ✅ GET VERSION
// ==========================
const get_version = () => {
    try {
        const row = db.getFirstSync(
            "SELECT Id FROM TbContent ORDER BY Id DESC LIMIT 1"
        );

        return row?.Id ?? 0;

    } catch (error) {
        console.log("VERSION ERROR:", error);
        return 0;
    }
};


// ==========================
// ✅ LOAD API
// ==========================
const load_api = async (version) => {
    try {
        console.log("API Version:", version);

        const url = `https://stjosephnugegoda.com/AdminNew/getDataV1.php?ver=${version}`;

        const res = await fetch(url);
        const json = await res.json();

        if (!Array.isArray(json) || json.length < 2) {
            console.log("Invalid API response");
            return;
        }

        update_data(json);

    } catch (error) {
        console.log("API ERROR:", error);
    }
};


// ==========================
// ✅ UPDATE DATA (SAFE + FAST)
// ==========================
const update_data = (resJson) => {
    let stmtContent = null;
    let stmtSetting = null;

    try {
        const contentList = Array.isArray(resJson[0]) ? resJson[0] : [];
        const settingsList = Array.isArray(resJson[1]) ? resJson[1] : [];

        console.log("Updating DB...");

        db.execSync("BEGIN TRANSACTION;");

        // ===== TbContent =====
        if (contentList.length > 0) {
            stmtContent = db.prepareSync(`
                INSERT OR REPLACE INTO TbContent 
                (Id, CatId, Date1, DescEn, DescSi, DescTa)
                VALUES (?, ?, ?, ?, ?, ?)
            `);

            contentList.forEach(content => {
                stmtContent.executeSync([
                    content.Id ?? null,
                    content.CatId ?? null,
                    content.Date1 ?? null,
                    content.Desc ?? "",
                    content.DescSi ?? "",
                    content.DescTa ?? ""
                ]);
            });
        }

        // ===== TbSetting =====
        if (settingsList.length > 0) {
            stmtSetting = db.prepareSync(`
                INSERT OR REPLACE INTO TbSetting 
                (Id, Site, Calender, Facebook, Youtube, Instagram)
                VALUES (1, ?, ?, ?, ?, ?)
            `);

            settingsList.forEach(content => {
                stmtSetting.executeSync([
                    content.Site ?? "",
                    content.Calender ?? "",
                    content.Facebook ?? "",
                    content.Youtube ?? "",
                    content.Instagram ?? ""
                ]);
            });
        }

        db.execSync("COMMIT;");
        console.log("Data updated successfully");

    } catch (error) {
        try {
            db.execSync("ROLLBACK;");
        } catch (e) {}

        console.log("UPDATE ERROR:", error);

    } finally {
        // ✅ ALWAYS finalize (VERY IMPORTANT)
        try {
            stmtContent?.finalizeSync();
            stmtSetting?.finalizeSync();
        } catch (e) {}
    }
};


// ==========================
// ✅ GET DATA
// ==========================
const get_data = (catId) => {
    try {
        const row = db.getFirstSync(
            "SELECT DescEn FROM TbContent WHERE CatId = ?",
            [catId]
        );

        return row?.DescEn ?? null;

    } catch (error) {
        console.log("GET DATA ERROR:", error);
        return null;
    }
};


// ==========================
// ✅ EXPORT
// ==========================
export const database = {
    update_database,
    get_version,
    get_data,
    update_data,
    load_api
};