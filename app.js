(() => {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const screens = [...document.querySelectorAll(".screen")];
  const PREVIEW_MODE = new URLSearchParams(location.search).get("preview") === "1" || location.pathname.endsWith("/preview.html");
  let countdownInterval = null;
  let teaserInterval = null;

  function showScreen(id) {
    screens.forEach((screen) => screen.classList.toggle("active", screen.id === id));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const teasers = [
    "مش كل الهدايا بتتلف في ورق... فيه هدايا بتتكتب من القلب ❤️",
    "فيه كلام كتير نفسي أقولهولك، بس مستني اللحظة المناسبة...",
    "السنة الجديدة دي مخبيالك فيها حاجة مختلفة خالص.",
    "فاضل شوية وتعرفي إيه اللي مستنيكي...",
    "متستعجليش، أحلى حاجة لسه جاية 😍"
  ];
  let teaserIndex = 0;
  function rotateTeaser() {
    const node = $("teaser");
    if (!node) return;
    node.style.opacity = "0";
    window.setTimeout(() => {
      teaserIndex = (teaserIndex + 1) % teasers.length;
      node.textContent = teasers[teaserIndex];
      node.style.opacity = "1";
    }, 420);
  }

  // 1 January 2027, 00:00 in Cairo (UTC+02:00 on this date).
  const targetTime = new Date("2027-01-01T00:00:00+02:00").getTime();
  const pad = (n, length = 2) => String(n).padStart(length, "0");
  function updateCountdown() {
    const remaining = targetTime - Date.now();
    if (remaining <= 0) {
      clearInterval(countdownInterval);
      clearInterval(teaserInterval);
      showScreen("welcome-screen");
      return;
    }
    const totalSeconds = Math.floor(remaining / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    $("days").textContent = String(days);
    $("hours").textContent = pad(hours);
    $("minutes").textContent = pad(minutes);
    $("seconds").textContent = pad(seconds);
  }
  function startCountdown() {
    showScreen("countdown-screen");
    updateCountdown();
    countdownInterval = window.setInterval(updateCountdown, 1000);
    teaserInterval = window.setInterval(rotateTeaser, 5000);
  }

  if (PREVIEW_MODE) {
    showScreen("welcome-screen");
  } else {
    showScreen("password-screen");
  }

  $("password-form").addEventListener("submit", (event) => {
    event.preventDefault();
    if ($("password-input").value === "572014") {
      $("password-error").textContent = "";
      startCountdown();
    } else {
      $("password-error").textContent = "الباسورد مش صحيح، جربي تاني ❤️";
      $("password-input").value = "";
      $("password-input").focus();
    }
  });

  $("open-gift-start").addEventListener("click", () => showScreen("envelope-screen"));

  let envelopeOpened = false;
  function openEnvelope() {
    if (envelopeOpened) return;
    envelopeOpened = true;
    $("envelope").classList.add("opening");
    window.setTimeout(() => showScreen("letter-screen"), 620);
  }
  $("envelope").addEventListener("click", openEnvelope);
  $("open-letter-button").addEventListener("click", openEnvelope);

  $("to-wishes").addEventListener("click", () => showScreen("wishes-screen"));
  document.querySelectorAll(".wish-card").forEach((card) => {
    card.addEventListener("click", () => {
      const opened = card.classList.toggle("open");
      card.setAttribute("aria-expanded", String(opened));
    });
  });
  $("to-question").addEventListener("click", () => showScreen("question-screen"));
  $("forever-button").addEventListener("click", () => showScreen("final-screen"));
  let jokeCount = 0;
  $("joke-button").addEventListener("click", () => {
    jokeCount += 1;
    $("joke-message").textContent = jokeCount % 2 === 1
      ? "الزرار ده مش شغال 😂"
      : "الزرار ده مش فاضي دلوقتي 😌";
  });
})();