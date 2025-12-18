// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyAQZ14qvqPHrIcjvICljz9p0tdeVqqlZog",
  authDomain: "app-store-c9ef0.firebaseapp.com",
  databaseURL: "https://app-store-c9ef0-default-rtdb.firebaseio.com",
  projectId: "app-store-c9ef0",
  storageBucket: "app-store-c9ef0.firebasestorage.app",
  messagingSenderId: "578307988034",
  appId: "1:578307988034:web:60d374a64a7aeec239abdb"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };