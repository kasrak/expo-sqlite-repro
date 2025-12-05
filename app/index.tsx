import * as SQLite from "expo-sqlite";
import { useState } from "react";
import { Button, Text, View } from "react-native";

export default function HomeScreen() {
  const [db, setDb] = useState<SQLite.SQLiteDatabase | null>(null);

  const openDatabase = async () => {
    try {
      const db = await SQLite.openDatabaseAsync("my.db");
      setDb(db);
      console.log("Database opened");
    } catch (error) {
      console.error(error);
    }
  };

  const closeDatabase = async () => {
    if (db) {
      await db.closeAsync();
      setDb(null);
      console.log("Database closed");
    } else {
      console.log("No database to close");
    }
  };

  return (
    <View style={{ gap: 12, padding: 12 }}>
      <Text>Database: {db ? "Open" : "Closed"}</Text>
      <Button title="Open" onPress={openDatabase} />
      <Button title="Close" onPress={closeDatabase} />
    </View>
  );
}
