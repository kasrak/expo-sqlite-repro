import * as SQLite from "expo-sqlite";
import { Text, View } from "react-native";

(async function () {
  const db = await SQLite.openDatabaseAsync("my.db");
  db.execAsync(`
      CREATE VIRTUAL TABLE IF NOT EXISTS docs_fts USING fts5(
        id UNINDEXED,
        content,
        tokenize='unicode61'
    );
  `);
  console.log("Created virtual FTS5 table");
})();

export default function HomeScreen() {
  return (
    <View style={{ gap: 12, padding: 12 }}>
      <Text>See browser console</Text>
    </View>
  );
}
