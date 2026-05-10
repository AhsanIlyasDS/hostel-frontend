importScripts("https://www.gstatic.com/firebasejs/9.22.2/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/9.22.2/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyDk-hvIb1xZ76y9wLRwSwNuraF-Pz2HuM0",
  authDomain: "hostel-water-reminder.firebaseapp.com",
  projectId: "hostel-water-reminder",
  storageBucket: "hostel-water-reminder.appspot.com",
  messagingSenderId: "93964091095",
  appId: "1:93964091095:web:367fe3790dcff00a323a92"
});

const messaging = firebase.messaging();


// 🚨 IMPORTANT: BACKGROUND MESSAGE HANDLER
messaging.onBackgroundMessage((payload) => {

  console.log("📩 Background Message Received:", payload);

  const title = payload.notification.title;
  const options = {
    body: payload.notification.body,
    icon: "/icon.png"
  };

  self.registration.showNotification(title, options);
});