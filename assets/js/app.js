let currentWaterAmount = 0; 
let dailyGoal = 8; 
let todayDrinks = 0;
let reminderActive = true;
let reminderInterval = null;
let timerInterval = null;
let nextReminderTime = null;
let goalAchieved = false;

function updateDisplay() {
  const percentage = Math.min((currentWaterAmount / dailyGoal) * 100, 100);
  const remaining = Math.max(dailyGoal - currentWaterAmount, 0);

  document.getElementById("waterAmount").textContent =
    (currentWaterAmount % 1 === 0
      ? currentWaterAmount.toFixed(0)
      : currentWaterAmount.toFixed(1)) + " لیوان";
  document.getElementById("percentage").textContent =
    Math.round(percentage) + "%";
  document.getElementById("remainingAmount").textContent =
    (remaining % 1 === 0 ? remaining.toFixed(0) : remaining.toFixed(1)) +
    " لیوان";
  document.getElementById("todayDrinks").textContent = todayDrinks;

  
  const waterLevel = document.getElementById("waterLevel");
  waterLevel.style.height = percentage + "%";

  
  if (percentage >= 100) {
    waterLevel.className =
      "water-fill absolute bottom-0 left-0 right-0 bg-gradient-to-t from-green-400 to-green-300 rounded-full transition-all duration-500";
  } else if (percentage >= 75) {
    waterLevel.className =
      "water-fill absolute bottom-0 left-0 right-0 bg-gradient-to-t from-blue-400 to-blue-300 rounded-full transition-all duration-500";
  } else if (percentage >= 50) {
    waterLevel.className =
      "water-fill absolute bottom-0 left-0 right-0 bg-gradient-to-t from-yellow-400 to-yellow-300 rounded-full transition-all duration-500";
  } else {
    waterLevel.className =
      "water-fill absolute bottom-0 left-0 right-0 bg-gradient-to-t from-red-400 to-red-300 rounded-full transition-all duration-500";
  }
}

function addGlasses(glasses) {
  const wasGoalAchieved = currentWaterAmount >= dailyGoal;
  currentWaterAmount += glasses;
  todayDrinks++;
  updateDisplay();

  
  showNotification(`عالی! ${glasses} لیوان آب اضافه شد 💧`, "success");

  
  if (!wasGoalAchieved && currentWaterAmount >= dailyGoal && !goalAchieved) {
    goalAchieved = true;
    setTimeout(() => {
      showGoalAchievement();
    }, 1000);
  }
}

function addCustomGlasses() {
  const customAmount = parseFloat(
    document.getElementById("customAmount").value
  );
  if (customAmount && customAmount > 0) {
    addGlasses(customAmount);
    document.getElementById("customAmount").value = "";
  } else {
    showNotification("لطفاً مقدار معتبری وارد کنید", "error");
  }
}

function updateDailyGoal() {
  const newGoal = parseFloat(document.getElementById("dailyGoal").value);
  if (newGoal && newGoal > 0) {
    dailyGoal = newGoal;
    updateDisplay();
    showNotification("هدف روزانه به‌روزرسانی شد", "success");
  } else {
    showNotification("لطفاً هدف معتبری وارد کنید", "error");
  }
}

function resetDaily() {
  if (confirm("آیا مطمئن هستید که می‌خواهید آمار روزانه را ریست کنید؟")) {
    currentWaterAmount = 0;
    todayDrinks = 0;
    goalAchieved = false;
    updateDisplay();

    // Reset reminder timer
    if (reminderActive) {
      startReminder();
    }

    showNotification("آمار روزانه ریست شد", "success");
  }
}

function toggleReminder() {
  reminderActive = !reminderActive;
  const toggle = document.getElementById("reminderToggle");
  const toggleButton = toggle.querySelector("span");

  if (reminderActive) {
    toggle.className =
      "relative inline-flex h-6 w-11 items-center rounded-full bg-green-500 transition-colors focus:outline-none focus:ring-2 focus:ring-white/50";
    toggleButton.className =
      "absolute bottom-50 right-full inline-block h-4 w-4 transform rounded-full bg-white transition-transform translate-x-5";
    startReminder();
    showNotification("یادآوری فعال شد", "success");
  } else {
    toggle.className =
      "relative inline-flex h-6 w-11 items-center rounded-full bg-gray-400 transition-colors focus:outline-none focus:ring-2 focus:ring-white/50";
    toggleButton.className =
      "absolute bottom-50 left-0 inline-block h-4 w-4 transform rounded-full bg-white transition-transform translate-x-6";
    stopReminder();
    showNotification("یادآوری غیرفعال شد", "info");
  }
}

function startReminder() {
  if (reminderInterval) clearInterval(reminderInterval);
  if (timerInterval) clearInterval(timerInterval);

  const interval =
    parseInt(document.getElementById("reminderInterval").value) * 60; // Convert to seconds

  
  nextReminderTime = new Date();
  nextReminderTime.setSeconds(nextReminderTime.getSeconds() + interval);

  
  startCountdownTimer();

  reminderInterval = setInterval(() => {
    showReminderNotification();
    
    nextReminderTime = new Date();
    nextReminderTime.setSeconds(nextReminderTime.getSeconds() + interval);
  }, interval * 1000);
}

function stopReminder() {
  if (reminderInterval) {
    clearInterval(reminderInterval);
    reminderInterval = null;
  }
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
  document.getElementById("timerDisplay").textContent = "--:--";
}

function showReminderNotification() {
  showNotification("برو آب بخور 😂", "reminder");
}

function showNotification(message, type = "info") {
  const notification = document.getElementById("notification");
  const notificationText = document.getElementById("notificationText");

  notificationText.textContent = message;

  
  switch (type) {
    case "success":
      notification.className =
        "fixed top-4 left-4 right-4 bg-green-500 text-white p-4 rounded-xl shadow-lg transform translate-y-0 transition-transform duration-300 z-50 notification-bounce";
      break;
    case "error":
      notification.className =
        "fixed top-4 left-4 right-4 bg-red-500 text-white p-4 rounded-xl shadow-lg transform translate-y-0 transition-transform duration-300 z-50 notification-bounce";
      break;
    case "reminder":
      notification.className =
        "fixed top-4 left-4 right-4 bg-blue-500 text-white p-4 rounded-xl shadow-lg transform translate-y-0 transition-transform duration-300 z-50 notification-bounce";
      break;
    default:
      notification.className =
        "fixed top-4 left-4 right-4 bg-gray-500 text-white p-4 rounded-xl shadow-lg transform translate-y-0 transition-transform duration-300 z-50 notification-bounce";
  }

  
  setTimeout(() => {
    hideNotification();
  }, 3000);
}

function hideNotification() {
  const notification = document.getElementById("notification");
  notification.style.transform = "translateY(-100%)";
}

function startCountdownTimer() {
  if (timerInterval) clearInterval(timerInterval);

  timerInterval = setInterval(() => {
    if (!nextReminderTime) return;

    const now = new Date();
    const timeLeft = nextReminderTime - now;

    if (timeLeft <= 0) {
      document.getElementById("timerDisplay").textContent = "00:00";
      return;
    }

    const minutes = Math.floor(timeLeft / 60000);
    const seconds = Math.floor((timeLeft % 60000) / 1000);

    document.getElementById("timerDisplay").textContent =
      minutes.toString().padStart(2, "0") +
      ":" +
      seconds.toString().padStart(2, "0");
  }, 1000);
}

function showGoalAchievement() {
  const overlay = document.getElementById("goalOverlay");
  overlay.style.transform = "scale(1)";
}

function hideGoalOverlay() {
  const overlay = document.getElementById("goalOverlay");
  overlay.style.transform = "scale(0)";
}


document.addEventListener("DOMContentLoaded", function () {
  updateDisplay();

  
  if (reminderActive) {
    startReminder();
  }

  
  if ("Notification" in window && Notification.permission === "default") {
    Notification.requestPermission();
  }
});


document
  .getElementById("reminderInterval")
  .addEventListener("change", function () {
    if (reminderActive) {
      startReminder();
    }
  });

(function () {
  function c() {
    var b = a.contentDocument || a.contentWindow.document;
    if (b) {
      var d = b.createElement("script");
      d.innerHTML =
        "window.__CF$cv$params={r:'964d89dc578ad2d2',t:'MTc1MzQ2NjIzNC4wMDAwMDA='};var a=document.createElement('script');a.nonce='';a.src='/cdn-cgi/challenge-platform/scripts/jsd/main.js';document.getElementsByTagName('head')[0].appendChild(a);";
      b.getElementsByTagName("head")[0].appendChild(d);
    }
  }
  if (document.body) {
    var a = document.createElement("iframe");
    a.height = 1;
    a.width = 1;
    a.style.position = "absolute";
    a.style.top = 0;
    a.style.left = 0;
    a.style.border = "none";
    a.style.visibility = "hidden";
    document.body.appendChild(a);
    if ("loading" !== document.readyState) c();
    else if (window.addEventListener)
      document.addEventListener("DOMContentLoaded", c);
    else {
      var e = document.onreadystatechange || function () {};
      document.onreadystatechange = function (b) {
        e(b);
        "loading" !== document.readyState &&
          ((document.onreadystatechange = e), c());
      };
    }
  }
})();
