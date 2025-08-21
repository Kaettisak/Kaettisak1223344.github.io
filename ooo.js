// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getDatabase, ref, onValue } from "firebase/database";
import { getAnalytics } from "firebase/analytics";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAxGAVsKRJyWxdEVquXzdvSYBVoH04-7Bg",
  authDomain: "iot32-6a0fb.firebaseapp.com",
  databaseURL: "https://iot32-6a0fb-default-rtdb.asia-southeast1.firebasedatabase.app", // ✅ เพิ่มตรงนี้
  projectId: "iot32-6a0fb",
  storageBucket: "iot32-6a0fb.appspot.com",
  messagingSenderId: "816631734381",
  appId: "1:816631734381:web:3e1b53d88204101be99f64",
  measurementId: "G-9WYW64YQNB"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// ตัวอย่างอ่านค่า Realtime Database
const sensorRef = ref(db, "/iot/sensors");
onValue(sensorRef, (snapshot) => {
  const data = snapshot.val();
  console.log("Sensors:", data);
  // ตัวอย่างเอาไปแสดงในหน้าเว็บ
  document.getElementById("temp").textContent = data?.temp + " °C";
  document.getElementById("hum").textContent = data?.hum + " %";
});
