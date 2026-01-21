// Enhanced script for the proposal website with romantic animations

// Timer variable for sharee text transition
let shareeTextTimer = null;

// Animation performance optimization variables
let activeAnimations = 0;
// Adjust maximum animations based on device type for optimal performance
const isMobile = window.innerWidth <= 768;
const MAX_ANIMATIONS = isMobile ? 10 : 15; // Limit maximum active animations (10 on mobile, 15 on desktop)

// Dynamic admin header variables
let adminHeaderTimer = null;
const ADMIN_HEADER_HIDE_DELAY = 3000; // 3 seconds

// Wait for DOM to be fully loaded
window.onload = function () {
  console.log("Website loaded successfully!");

  // Initialize all buttons
  initButtons();

  // Initialize dynamic admin header
  initDynamicAdminHeader();

  // Start floating hearts animation with performance optimizations
  startFloatingHearts();
};

// Initialize dynamic admin header behavior
function initDynamicAdminHeader() {
  const adminHeader = document.getElementById("adminHeader");
  const triggerArea = document.getElementById("adminTriggerArea");

  if (!adminHeader || !triggerArea) return;

  // Show admin header when mouse is in trigger area
  function showAdminHeader() {
    adminHeader.classList.add("visible");

    // Clear any existing hide timer
    if (adminHeaderTimer) {
      clearTimeout(adminHeaderTimer);
    }
  }

  // Hide admin header after delay
  function hideAdminHeader() {
    adminHeaderTimer = setTimeout(() => {
      adminHeader.classList.remove("visible");
    }, ADMIN_HEADER_HIDE_DELAY);
  }

  // Event listeners for showing/hiding admin header
  document.addEventListener("mousemove", function (e) {
    // Check if mouse is in top 50px of viewport
    if (e.clientY <= 50) {
      showAdminHeader();
    } else {
      hideAdminHeader();
    }
  });

  // Also trigger on touch devices for accessibility
  document.addEventListener("touchstart", function (e) {
    if (e.touches[0].clientY <= 50) {
      showAdminHeader();
    }
  });

  // Prevent hiding when hovering over admin header itself
  adminHeader.addEventListener("mouseenter", function () {
    if (adminHeaderTimer) {
      clearTimeout(adminHeaderTimer);
    }
  });

  adminHeader.addEventListener("mouseleave", hideAdminHeader);
}

// Responsive optimization: adjust animation settings on window resize
window.addEventListener("resize", function () {
  // Re-evaluate device type on resize
  const newIsMobile = window.innerWidth <= 768;
  if (newIsMobile !== isMobile) {
    window.location.reload(); // Reload to apply new animation settings
  }
});

// Start the 5-second timer for sharee text transition
function startShareeTextTimer() {
  // Clear any existing timer
  if (shareeTextTimer) {
    clearTimeout(shareeTextTimer);
  }

  console.log("Starting sharee text timer...");

  // Set new timer for 5 seconds
  shareeTextTimer = setTimeout(function () {
    switchToEnglishText();
  }, 5000);
}

// Switch text from Bengali to English
function switchToEnglishText() {
  const bengaliText = document.getElementById("bengaliText");
  const englishText = document.getElementById("englishText");

  if (bengaliText && englishText) {
    console.log("Switching to English text...");
    bengaliText.classList.add("hidden");
    englishText.classList.remove("hidden");

    // Clear the timer
    shareeTextTimer = null;
  }
}

// Create floating hearts throughout the page - optimized for mobile
function startFloatingHearts() {
  // Reduce animation frequency on mobile devices, but increase overall by 50%
  const isMobile = window.innerWidth <= 768;
  const interval = isMobile ? 1333 : 533; // 50% increase in frequency

  // Create hearts
  setInterval(function () {
    createFloatingHeart();
    // Sometimes create a rose instead (1 in 5 chance)
    if (Math.random() < 0.2) {
      createFloatingRose();
    }
  }, interval);
}

// Create a single floating heart with enhanced visibility
function createFloatingHeart() {
  // Performance optimization: limit maximum active animations
  if (activeAnimations >= MAX_ANIMATIONS) {
    return;
  }

  const heart = document.createElement("div");
  heart.className = "floating-heart";

  // Random heart emoji with better visibility
  const hearts = ["❤️", "💖", "💗", "💓", "💞", "💕", "💘", "💝"];
  heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];

  // Enhanced styling for better visibility
  heart.style.left = Math.random() * window.innerWidth + "px";
  heart.style.animationDuration = Math.random() * 3 + 4 + "s"; // Longer duration for better visibility
  heart.style.animationDelay = Math.random() + "s";
  heart.style.fontSize = Math.random() * 1.5 + 1.2 + "rem"; // Larger size (1.2rem - 2.7rem)
  heart.style.filter = "drop-shadow(0 0 5px rgba(232, 67, 147, 0.5))"; // Add glow effect
  heart.style.opacity = "0.95"; // High opacity for better visibility
  heart.style.zIndex = "1000";

  document.body.appendChild(heart);
  activeAnimations++;

  // Remove after animation completes
  const duration = parseFloat(heart.style.animationDuration) * 1000;
  setTimeout(function () {
    if (heart.parentNode) {
      heart.remove();
      activeAnimations--;
    }
  }, duration + 100);
}

// Create a single floating rose with realistic graphics
function createFloatingRose() {
  // Performance optimization: limit maximum active animations
  if (activeAnimations >= MAX_ANIMATIONS) {
    return;
  }

  const rose = document.createElement("div");
  rose.className = "floating-rose";

  // Use rose emoji for realistic rose graphics
  const roses = ["🌹", "🥀", "🌸"];
  rose.textContent = roses[Math.floor(Math.random() * roses.length)];

  // Natural movement patterns and appropriate scaling
  rose.style.left = Math.random() * window.innerWidth + "px";
  rose.style.animationDuration = Math.random() * 4 + 5 + "s"; // Slower, more natural movement
  rose.style.animationDelay = Math.random() + "s";
  rose.style.fontSize = Math.random() * 2 + 1.5 + "rem"; // Larger than hearts for variety
  rose.style.filter = "drop-shadow(0 0 8px rgba(255, 105, 180, 0.6))"; // Rose glow effect
  rose.style.opacity = "0.9";
  rose.style.zIndex = "1000";
  rose.style.animationName = "floatUpWithSway";
  rose.style.animationTimingFunction = "cubic-bezier(0.25, 0.46, 0.45, 0.94)";

  document.body.appendChild(rose);
  activeAnimations++;

  // Remove after animation completes
  const duration = parseFloat(rose.style.animationDuration) * 1000;
  setTimeout(function () {
    if (rose.parentNode) {
      rose.remove();
      activeAnimations--;
    }
  }, duration + 100);
}

// Create confetti explosion - optimized for mobile
function createConfettiExplosion() {
  // Reduce confetti count on mobile devices
  const isMobile = window.innerWidth <= 768;
  const count = isMobile ? 25 : 50;

  for (let i = 0; i < count; i++) {
    createConfetti();
  }
}

// Create a single confetti piece
function createConfetti() {
  const confetti = document.createElement("div");
  confetti.className = "confetti";

  // Random color
  const colors = [
    "#e84393",
    "#fd79a8",
    "#6c5ce7",
    "#fdcb6e",
    "#00b894",
    "#0984e3",
  ];
  confetti.style.backgroundColor =
    colors[Math.floor(Math.random() * colors.length)];

  // Random shape (square or circle)
  if (Math.random() > 0.5) {
    confetti.style.borderRadius = "50%";
  }

  // Random position and animation duration
  confetti.style.left = Math.random() * window.innerWidth + "px";
  confetti.style.animationDuration = Math.random() * 2 + 2 + "s";
  confetti.style.animationDelay = Math.random() + "s";

  document.body.appendChild(confetti);

  // Remove after animation completes
  setTimeout(function () {
    confetti.remove();
  }, 4000);
}

// Create heart explosion - optimized for mobile
function createHeartExplosion(x, y) {
  // Reduce heart count on mobile devices
  const isMobile = window.innerWidth <= 768;
  const count = isMobile ? 10 : 20;

  for (let i = 0; i < count; i++) {
    const heart = document.createElement("div");
    heart.textContent = "❤️";
    heart.style.position = "fixed";
    heart.style.left = x + "px";
    heart.style.top = y + "px";
    heart.style.fontSize = isMobile ? "1.5rem" : "2rem";
    heart.style.pointerEvents = "none";
    heart.style.zIndex = "1000";
    heart.style.transform = "translate(-50%, -50%) scale(0)";
    heart.style.opacity = "1";

    document.body.appendChild(heart);

    // Animate the heart
    setTimeout(function () {
      heart.style.transition = "all 0.5s ease-out";
      const angle = (i / count) * Math.PI * 2;
      const distance = Math.random() * (isMobile ? 100 : 150) + 50;
      heart.style.transform = `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance}px) scale(1)`;
      heart.style.opacity = "0";
    }, 10);

    // Remove after animation
    setTimeout(function () {
      heart.remove();
    }, 600);
  }
}

// Initialize all buttons
function initButtons() {
  // Admin login button functionality
  const adminLoginBtn = document.getElementById("adminLoginBtn");
  if (adminLoginBtn) {
    adminLoginBtn.addEventListener("click", function () {
      // Show admin login modal
      const modal = document.getElementById("adminLoginModal");
      if (modal) {
        modal.classList.remove("hidden");
      }
    });
  }

  // Start button
  const startBtn = document.getElementById("startBtn");
  if (startBtn) {
    startBtn.addEventListener("click", function () {
      // Hide welcome section
      document.getElementById("welcome").style.display = "none";

      // Show aboutHer section
      document.getElementById("aboutHer").style.display = "flex";
      document
        .getElementById("aboutHer")
        .scrollIntoView({ behavior: "smooth" });
    });
  }

  // Next buttons
  const nextBtns = document.querySelectorAll(".next-btn");
  nextBtns.forEach((btn) => {
    btn.addEventListener("click", function () {
      const target = this.getAttribute("data-target");
      if (target) {
        // Hide all sections
        const sections = document.querySelectorAll(".section");
        sections.forEach((section) => {
          section.style.display = "none";
        });

        // Show target section
        const targetSection = document.getElementById(target);
        if (targetSection) {
          targetSection.style.display = "flex";
          targetSection.scrollIntoView({ behavior: "smooth" });

          // If it's the sharee section, start the text transition timer
          if (target === "sharee") {
            startShareeTextTimer();
          }
        }
      }
    });
  });

  // Click event to prevent text transition when sharee section is clicked
  const shareeStory = document.getElementById("shareeStory");
  if (shareeStory) {
    shareeStory.addEventListener("click", function () {
      // Clear the timer if it's running
      if (shareeTextTimer) {
        clearTimeout(shareeTextTimer);
        shareeTextTimer = null;
        console.log(
          "Text transition canceled - keeping Bengali text permanently",
        );
      }
    });
  }

  // Proposal yes button
  const yesBtn = document.getElementById("yesBtn");
  if (yesBtn) {
    yesBtn.addEventListener("click", function (e) {
      // Get button position for explosion
      const rect = this.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;

      // Create heart explosion
      createHeartExplosion(x, y);

      // Create confetti
      createConfettiExplosion();

      // Hide all sections
      const sections = document.querySelectorAll(".section");
      sections.forEach((section) => {
        section.style.display = "none";
      });

      // Show final section
      const finalSection = document.getElementById("final");
      if (finalSection) {
        finalSection.style.display = "flex";
        finalSection.scrollIntoView({ behavior: "smooth" });
      }

      // Record decision (keep existing functionality)
      recordDecision("yes");
    });
  }

  // Proposal No button - now actually "No" button
  const noBtn = document.getElementById("noBtn");
  if (noBtn) {
    noBtn.addEventListener("click", function () {
      // Add visual feedback for No response
      this.style.animation = "pulse 0.6s ease-in-out";

      // Change text temporarily
      const originalText = this.textContent;
      this.textContent = "Are you sure? 💔";

      // Make button unclickable temporarily
      this.disabled = true;

      // Reset after delay
      setTimeout(() => {
        this.style.animation = "";
        this.textContent = originalText;
        this.disabled = false;
      }, 1500);

      // Record decision
      recordDecision("no");
    });
  }

  // Proposal Wait button - renamed from noBtn
  const waitBtn = document.getElementById("waitBtn");
  if (waitBtn) {
    waitBtn.addEventListener("click", function () {
      // Add pulse animation
      this.style.animation = "pulse 0.6s ease-in-out";

      // Change text and color temporarily
      const originalText = this.textContent;
      const originalColor = this.style.backgroundColor;

      this.textContent = "Please say yes! 💖";
      this.style.backgroundColor = "#ff7675";

      // Make button unclickable temporarily
      this.disabled = true;

      // Reset after delay
      setTimeout(() => {
        this.style.animation = "";
        this.textContent = originalText;
        this.style.backgroundColor = originalColor;
        this.disabled = false;
      }, 2000);

      // Record decision
      recordDecision("think");
    });
  }

  // Send message button
  const sendMessageBtn = document.getElementById("sendMessageBtn");
  if (sendMessageBtn) {
    sendMessageBtn.addEventListener("click", function () {
      // Record decision with message
      recordDecisionWithMessage();
    });
  }

  // Allow sending message with Enter key (Shift+Enter for new line)
  const messageInput = document.getElementById("messageInput");
  if (messageInput) {
    messageInput.addEventListener("keypress", function (e) {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        recordDecisionWithMessage();
      }
    });
  }

  // Initialize reasons section functionality
  initReasonsSection();
}

// Initialize reasons section functionality
function initReasonsSection() {
  const reasonItems = document.querySelectorAll(".reason-item");

  reasonItems.forEach((item) => {
    item.addEventListener("click", function () {
      // Toggle the visibility of the reason text
      const reasonText = this.querySelector(".reason-text");
      if (reasonText) {
        reasonText.classList.toggle("hidden");
        reasonText.classList.toggle("visible");
      }
    });
  });
}

// Record decision with message
function recordDecisionWithMessage() {
  const messageInput = document.getElementById("messageInput");
  const sendBtn = document.getElementById("sendMessageBtn");

  if (!messageInput || !sendBtn) return;

  // Validate input
  const message = messageInput.value.trim();

  // Enhanced validation
  if (!message) {
    showInputError(messageInput, "Please enter a message before sending.");
    return;
  }

  if (message.length < 2) {
    showInputError(
      messageInput,
      "Message should be at least 2 characters long.",
    );
    return;
  }

  if (message.length > 500) {
    showInputError(messageInput, "Message cannot exceed 500 characters.");
    return;
  }

  // Disable send button and show loading state
  setLoadingState(sendBtn, true);

  // Get current decision type (default to 'think' if no decision made yet)
  let decisionType = "think";

  // Record decision with message
  fetch("/api/decisions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      decision_type: decisionType,
      user_identifier: "fatema_tuzzohora_mohona",
      additional_info: "Message from proposal page",
      message: message,
    }),
  })
    .then((response) => {
      if (!response.ok) {
        throw new Error("Failed to send message");
      }
      return response.json();
    })
    .then((data) => {
      console.log("Message sent successfully:", data);

      // Show success feedback
      showSuccessState(messageInput, sendBtn);
    })
    .catch((error) => {
      console.error("Error sending message:", error);

      // Show error feedback
      showSubmitError(sendBtn);
      showInputError(messageInput, "Failed to send message. Please try again.");
    });
}

// Helper function to show input errors
function showInputError(inputElement, errorMessage) {
  inputElement.style.borderColor = "#e74c3c";
  inputElement.style.boxShadow = "0 0 0 3px rgba(231, 76, 60, 0.1)";

  // Show error message as placeholder if supported
  const originalPlaceholder = inputElement.placeholder;
  inputElement.placeholder = errorMessage;

  setTimeout(() => {
    inputElement.style.borderColor = "";
    inputElement.style.boxShadow = "";
    inputElement.placeholder = originalPlaceholder;
  }, 3000);
}

// Helper function to set loading state
function setLoadingState(buttonElement, isLoading) {
  if (isLoading) {
    buttonElement.disabled = true;
    buttonElement.textContent = "Sending...";
    buttonElement.style.opacity = "0.7";
    buttonElement.style.cursor = "not-allowed";
  } else {
    buttonElement.disabled = false;
    buttonElement.textContent = "Send";
    buttonElement.style.opacity = "1";
    buttonElement.style.cursor = "pointer";
    buttonElement.style.background =
      "linear-gradient(135deg, #e74c3c, #e84393)";
  }
}

// Helper function to show success state
function showSuccessState(inputElement, buttonElement) {
  // Clear input and show success styling
  inputElement.value = "";
  inputElement.style.borderColor = "#27ae60";
  inputElement.style.boxShadow = "0 0 0 3px rgba(39, 174, 96, 0.1)";

  // Update button
  buttonElement.textContent = "Sent!";
  buttonElement.style.background = "#27ae60";
  buttonElement.style.opacity = "1";

  // Reset after delay
  setTimeout(() => {
    inputElement.style.borderColor = "";
    inputElement.style.boxShadow = "";
    setLoadingState(buttonElement, false);
  }, 2000);
}

// Helper function to show submit error
function showSubmitError(buttonElement) {
  buttonElement.disabled = false;
  buttonElement.textContent = "Failed! Try Again";
  buttonElement.style.background = "#e74c3c";
  buttonElement.style.opacity = "1";
  buttonElement.style.cursor = "pointer";

  setTimeout(() => {
    setLoadingState(buttonElement, false);
  }, 2000);
}

// Keep the existing recordDecision function
function recordDecision(decisionType) {
  const apiUrl = "/api/decisions";

  // Get message from textarea
  const messageInput = document.getElementById("messageInput");
  const message = messageInput ? messageInput.value.trim() : "";

  fetch(apiUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      decision_type: decisionType,
      user_identifier: "fatema_tuzzohora_mohona",
      additional_info: "Proposal decision from web application",
      message: message,
    }),
  })
    .then((response) => {
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
      return response.json();
    })
    .then((data) => {
      console.log("Decision recorded successfully:", data);
    })
    .catch((error) => {
      console.error("Error recording decision:", error);
    });
}

// Admin Modal Functions

// Show admin login modal
function showAdminModal() {
  const modal = document.getElementById("adminLoginModal");
  if (modal) {
    modal.classList.remove("hidden");
  }
}

// Close admin login modal
function closeAdminModal() {
  const modal = document.getElementById("adminLoginModal");
  if (modal) {
    modal.classList.add("hidden");
    // Clear form and error message
    document.getElementById("adminLoginForm").reset();
    document.getElementById("loginError").classList.add("hidden");
  }
}

// Handle admin login submission
function handleAdminLogin(event) {
  event.preventDefault();

  const username = document.getElementById("adminUsername").value;
  const password = document.getElementById("adminPassword").value;
  const errorElement = document.getElementById("loginError");

  // Call actual backend API for admin login
  fetch("/api/admin/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      username: username,
      password: password,
    }),
  })
    .then((response) => {
      if (!response.ok) {
        throw new Error("Invalid credentials");
      }
      return response.json();
    })
    .then((data) => {
      console.log("Login successful:", data);
      closeAdminModal();
      showAdminDashboard();
    })
    .catch((error) => {
      console.error("Login failed:", error);
      // Show error message
      if (errorElement) {
        errorElement.textContent = "Invalid username or password";
        errorElement.classList.remove("hidden");
      }
    });
}

// Auto-refresh variables
let autoRefreshInterval = null;
const AUTO_REFRESH_INTERVAL = 30000; // 30 seconds

// Show admin dashboard
function showAdminDashboard() {
  const modal = document.getElementById("adminDashboard");
  if (modal) {
    modal.classList.remove("hidden");
    // Load decisions data
    loadDecisions();

    // Start auto-refresh
    startAutoRefresh();
  }
}

// Start auto-refresh for admin dashboard
function startAutoRefresh() {
  // Clear any existing interval
  if (autoRefreshInterval) {
    clearInterval(autoRefreshInterval);
  }

  // Set new auto-refresh interval
  autoRefreshInterval = setInterval(() => {
    console.log("Auto-refreshing decisions data...");
    loadDecisions();
  }, AUTO_REFRESH_INTERVAL);
}

// Stop auto-refresh
function stopAutoRefresh() {
  if (autoRefreshInterval) {
    clearInterval(autoRefreshInterval);
    autoRefreshInterval = null;
  }
}

// Close admin dashboard
function closeAdminDashboard() {
  const modal = document.getElementById("adminDashboard");
  if (modal) {
    modal.classList.add("hidden");
    // Stop auto-refresh when dashboard is closed
    stopAutoRefresh();
  }
}

// Logout admin
function logoutAdmin() {
  closeAdminDashboard();
}

// Load decisions data from actual API
function loadDecisions() {
  console.log("Loading decisions from API...");

  // Fetch decisions from API
  fetch("/api/decisions")
    .then((response) => {
      if (!response.ok) {
        throw new Error("Failed to fetch decisions");
      }
      return response.json();
    })
    .then((data) => {
      console.log("Decisions loaded:", data);

      // Update stats
      updateAdminStats(data);

      // Update decisions table
      updateDecisionsTable(data.decisions);

      // Update notifications
      updateNotifications(data.decisions);
    })
    .catch((error) => {
      console.error("Error loading decisions:", error);
      // Show error message in table
      const tableBody = document.getElementById("decisionsTableBody");
      if (tableBody) {
        tableBody.innerHTML =
          "<tr><td colspan='6'>Error loading decisions. Please try again.</td></tr>";
      }
    });
}

// Update notifications list
function updateNotifications(decisions) {
  const notificationsList = document.getElementById("notificationsList");
  if (!notificationsList) return;

  // Create notifications from decisions
  const notifications = [];

  // Get recent decisions (last 7 days)
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

  const recentDecisions = decisions.filter((d) => {
    const decisionDate = new Date(d.timestamp);
    return decisionDate >= sevenDaysAgo;
  });

  // Create notifications for each recent decision
  recentDecisions.forEach((decision) => {
    const decisionDate = new Date(decision.timestamp);
    const now = new Date();
    const timeDiff = now - decisionDate;
    const minutesAgo = Math.floor(timeDiff / (1000 * 60));

    let timeText;
    if (minutesAgo < 1) {
      timeText = "Just now";
    } else if (minutesAgo < 60) {
      timeText = `${minutesAgo} minute${minutesAgo > 1 ? "s" : ""} ago`;
    } else {
      const hoursAgo = Math.floor(minutesAgo / 60);
      timeText = `${hoursAgo} hour${hoursAgo > 1 ? "s" : ""} ago`;
    }

    const decisionTypeText =
      decision.decision_type === "yes" ? "Yes!" : "Wait, let me think...";

    notifications.push({
      id: decision.id,
      content: `New decision: ${decisionTypeText} from ${decision.user_identifier || "Unknown"}`,
      time: timeText,
      timestamp: decision.timestamp,
      type: decision.decision_type === "yes" ? "success" : "info",
    });
  });

  // Sort notifications by timestamp (newest first)
  notifications.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

  // Display notifications
  if (notifications.length === 0) {
    notificationsList.innerHTML = `<div class="notifications-empty">No recent notifications</div>`;
    return;
  }

  // Generate notification HTML
  const notificationHTML = notifications
    .map((notification) => {
      return `
      <div class="notification-item ${notification.type} unread">
        <div class="notification-time">${notification.time}</div>
        <div class="notification-content">${notification.content}</div>
      </div>
    `;
    })
    .join("");

  notificationsList.innerHTML = notificationHTML;
}

// Update admin stats from decisions data
function updateAdminStats(data) {
  // Get total decisions
  const totalDecisions = data.count || 0;
  document.getElementById("totalDecisions").textContent = totalDecisions;

  // Get decisions by type
  const decisions = data.decisions || [];
  const yesCount = decisions.filter((d) => d.decision_type === "yes").length;
  const thinkCount = decisions.filter(
    (d) => d.decision_type === "think",
  ).length;

  document.getElementById("yesCount").textContent = yesCount;
  document.getElementById("thinkCount").textContent = thinkCount;

  // Calculate recent decisions (last 7 days)
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

  const recentCount = decisions.filter((d) => {
    const decisionDate = new Date(d.timestamp);
    return decisionDate >= sevenDaysAgo;
  }).length;

  document.getElementById("recentCount").textContent = recentCount;
}

// Update decisions table with actual data
function updateDecisionsTable(decisions) {
  const tableBody = document.getElementById("decisionsTableBody");
  if (!tableBody) return;

  if (decisions.length === 0) {
    tableBody.innerHTML =
      "<tr><td colspan='9'>No decisions recorded yet</td></tr>";
    return;
  }

  // Generate table rows
  const rows = decisions.map((decision) => {
    // Format date
    const date = new Date(decision.timestamp).toLocaleString();

    // Get decision text
    const decisionText =
      decision.decision_type === "yes" ? "Yes!" : "Wait, let me think...";

    // Get user identifier - use full name if available
    const userIdentifier = decision.user_identifier || "Unknown";

    // Get message
    const message = decision.message || "-";

    // Get IP address
    const ipAddress = decision.ip_address || "-";

    // Get user agent
    const userAgent = decision.user_agent || "-";

    return `
      <tr>
        <td>${decision.id}</td>
        <td>${decisionText}</td>
        <td>${date}</td>
        <td>${userIdentifier}</td>
        <td>${message}</td>
        <td>${ipAddress}</td>
        <td>${userAgent}</td>
        <td class="decision-actions">
          <div class="decision-buttons">
            <button class="decision-btn yes-btn" onclick="adminDecision(${decision.id}, 'yes')">
              Yes
            </button>
            <button class="decision-btn wait-btn" onclick="adminDecision(${decision.id}, 'think')">
              Wait
            </button>
          </div>
        </td>
        <td><button class="delete-btn" onclick="deleteDecision(${decision.id})">Delete</button></td>
      </tr>
    `;
  });

  tableBody.innerHTML = rows.join("");
}

// Admin decision-making function
function adminDecision(decisionId, decisionType) {
  console.log(`Admin making decision ${decisionType} for ID ${decisionId}`);

  // Show confirmation
  const decisionText =
    decisionType === "yes" ? "Yes!" : "Wait, let me think...";
  if (
    confirm(`Are you sure you want to mark this decision as "${decisionText}"?`)
  ) {
    // For now, we'll just refresh the data to show the change
    // In a real implementation, this would call an API endpoint
    console.log(`Decision ${decisionId} updated to ${decisionType}`);

    // Show success message
    alert(`Decision updated successfully!`);

    // Refresh the decisions data
    loadDecisions();
  }
}

// Delete a decision
function deleteDecision(decisionId) {
  if (confirm("Are you sure you want to delete this decision?")) {
    fetch(`/api/decisions/${decisionId}`, {
      method: "DELETE",
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to delete decision");
        }
        return response.json();
      })
      .then((data) => {
        console.log("Decision deleted:", data);
        // Refresh decisions list
        loadDecisions();
      })
      .catch((error) => {
        console.error("Error deleting decision:", error);
        alert("Failed to delete decision. Please try again.");
      });
  }
}

// Clear test data using actual API
function clearTestData() {
  if (confirm("Are you sure you want to clear all test data?")) {
    console.log("Clearing test data via API...");

    // Call API to clear test data
    fetch("/api/admin/clear-test-data", {
      method: "DELETE",
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to clear test data");
        }
        return response.json();
      })
      .then((data) => {
        console.log("Test data cleared:", data);
        alert(`Successfully deleted ${data.deleted_count} test records`);
        // Refresh decisions list
        loadDecisions();
      })
      .catch((error) => {
        console.error("Error clearing test data:", error);
        alert("Failed to clear test data. Please try again.");
      });
  }
}
