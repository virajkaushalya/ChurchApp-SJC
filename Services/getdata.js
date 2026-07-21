import * as SQLite from 'expo-sqlite';

class Database {
    constructor() {
        this.db = SQLite.openDatabaseSync("church.db");
    }

    // ==========================
    // ✅ EXECUTE (NON-SELECT)
    // ==========================
    execute(sql, params = []) {
        try {
            return this.db.execSync(sql, params);
        } catch (error) {
            console.log("EXEC ERROR:", error);
            return null;
        }
    }

    // ==========================
    // ✅ GET FIRST ROW
    // ==========================
    getFirst(sql, params = []) {
        try {
            const row = this.db.getFirstSync(sql, params);
            return row ?? null;
        } catch (error) {
            console.log("GET FIRST ERROR:", error);
            return null;
        }
    }

    // ==========================
    // ✅ GET ALL ROWS
    // ==========================
    getAll(sql, params = []) {
        try {
            const rows = this.db.getAllSync(sql, params);
            return rows ?? [];
        } catch (error) {
            console.log("GET ALL ERROR:", error);
            return [];
        }
    }
}

// ✅ Singleton
const db = new Database();
export default db;