
// =========================
// 👥 Hostel Members
// =========================
const members = [
  "Muhammad Ahsan",
  "Arif Mustafa",
  "Abdul Wahab"
];

// =========================
// 😂 Funny lines
// =========================
const funnyLines = [
  "Bahane mat banana 😆",
  "Bucket ready rakho 💧",
  "Late hua to group roast confirm 🤣",
  "Hostel ki izzat tumhare haath me hai 😤",
  "Hero bano ya meme 😏",
  "Aaj discipline test hai 😂"
];

// 🎯 Random line generator
function getRandomLine() {
  return funnyLines[Math.floor(Math.random() * funnyLines.length)];
}

// =========================
// 🧠 Duty Logic (simple demo)
// =========================
function getDutyPerson() {
  let hour = new Date().getHours();

  if (hour < 12) return "Muhammad Ahsan";
  if (hour < 18) return "Arif Mustafa";
  return "Abdul Wahab";
}

// =========================
// 🔔 Reminder Generator
// =========================
function generateReminder() {

  let now = new Date();

  let date = now.toLocaleDateString('en-GB');
  let day = now.toLocaleDateString('en-US', { weekday: 'long' });

  let hour = now.getHours();

  let period =
    hour < 12 ? "Morning 🌅" :
    hour < 18 ? "Afternoon 🌇" :
    "Night 🌙";

  let inputTime = document.getElementById("time").value || "N/A";

  let dutyPerson = getDutyPerson();

  let message =
`🚨 ROOM ALERT 🚨
📅 ${date} (${day})
⏰ ${inputTime} - ${period}

💧 Oye ${dutyPerson}! 😄
Aaj pani bharne ki tumhari bari hai 💪😂

👉 ${getRandomLine()}

📢 Others:
Aaj ${dutyPerson} duty par hai 💧`;

  document.getElementById("output").innerText = message;

  console.log("Duty:", dutyPerson);
  console.log("Message:", message);
}

// =========================
// 🔔 Enable Notifications (FIXED)
// =========================

function enableNotification() {

  Notification.requestPermission().then(permission => {

    if (permission !== "granted") {
      alert("Permission denied ❌");
      return;
    }

    const messaging = firebase.messaging();

    messaging.getToken({
      vapidKey: "BF_NlUj3Zjvn0kMzV1PF1AQl5a5TDgrYTBkKzunnSB2oQPlTdlVsJBnjB5XDXCVzOilrRMXfYK_d1OvNOFeBgeA"
    })
    .then(token => {
      console.log("🔥 DEVICE TOKEN:", token);
      alert("Notifications ON 🔔");
    })
    .catch(err => {
      console.log("Token Error:", err);
    });

  });
}