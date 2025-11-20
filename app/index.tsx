import * as SQLite from "expo-sqlite";
import { Text, View } from "react-native";

const db = SQLite.openDatabaseAsync("my.db");

db.then(async (db) => {
  if (typeof window !== "undefined") {
    (window as any).db = db;
  }

  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS docs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      bytes BLOB
    );
  `);

  const bytes = new Uint8Array([1, 1, 1, 1, 1, 1, 1, 1, 1, 1]);
  const checksum = bytes.reduce((acc, byte) => acc + byte, 0);

  await db.getAllAsync(`INSERT INTO docs (bytes) VALUES (?);`, [bytes]);

  let failed = 0;

  const docs = await db.getAllAsync(`SELECT * FROM docs`);
  for (const doc of docs) {
    const bytes = (doc as { bytes: Uint8Array }).bytes;
    const actualChecksum = bytes.reduce((acc, byte) => acc + byte, 0);
    if (actualChecksum !== checksum) {
      console.log(bytes);
      failed++;
    }
  }

  // This works fine:
  // for await (const doc of db.getEachAsync(`SELECT * FROM docs`)) {
  //   const bytes = doc.bytes;
  //   const actualChecksum = bytes.reduce((acc, byte) => acc + byte, 0);
  //   if (actualChecksum !== checksum) {
  //     failed++;
  //   }
  // }

  console.log(`Failed: ${failed}`);
});

export default function HomeScreen() {
  return (
    <View>
      <Text>See browser console</Text>
    </View>
  );
}
