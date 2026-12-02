/* ------------------------------------------------------------------
   SETTINGS
   Paste your Google Apps Script web app URL between the quotes after you
   deploy google-sheet-script.gs (steps are in README.md). While it is empty,
   the sign-up form still works on screen but sends nothing anywhere.
------------------------------------------------------------------- */
var SHEET_ENDPOINT = "";

var stage = document.getElementById("stage");
var cover = document.getElementById("cover");
var taEl = document.getElementById("ta");
var enEl = document.getElementById("en");
var sayingEl = document.getElementById("saying");
var hint = document.getElementById("hint");
var actions = document.getElementById("actions");
var more = document.getElementById("more");
var prevBtn = document.getElementById("prev");
var nextBtn = document.getElementById("next");
var copyBtn = document.getElementById("copy");
var waLink = document.getElementById("wa");
var closeBtn = document.getElementById("close");
var joinBtn = document.getElementById("joinBtn");
var modal = document.getElementById("join");
var form = document.getElementById("joinForm");
var skipBtn = document.getElementById("skip");
var errEl = document.getElementById("joinErr");

/* Sayings come up in a random order. Every saying is shown once before any repeats. */
var order = [];
var pos = 0;
var isOpen = false;
var busy = false;
var lastFocus = null;

function shuffle(avoidFirst) {
  var a = SAYINGS.map(function (_, i) { return i; });
  for (var i = a.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var t = a[i]; a[i] = a[j]; a[j] = t;
  }
  if (avoidFirst !== undefined && a[0] === avoidFirst && a.length > 1) {
    var s = a[0]; a[0] = a[1]; a[1] = s;
  }
  return a;
}

function currentText() {
  var s = SAYINGS[order[pos]];
  return s[0] + "\n" + s[1] + "\n— முருகனே துணை";
}

function render() {
  var s = SAYINGS[order[pos]];
  taEl.textContent = s[0];
  enEl.textContent = s[1];
  prevBtn.disabled = pos <= 0;
  waLink.href = "https://wa.me/?text=" + encodeURIComponent(currentText());
}

function go(delta) {
  if (busy) return;
  if (delta > 0) {
    if (pos + 1 >= order.length) {
      order = shuffle(order[order.length - 1]);
      pos = -1;
    }
  } else if (pos <= 0) {
    return;
  }
  busy = true;
  sayingEl.classList.add("turning");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  setTimeout(function () {
    pos += delta;
    render();
    sayingEl.classList.remove("turning");
    busy = false;
  }, reduce ? 0 : 250);
  copyBtn.textContent = "Copy";
}

function openBook() {
  if (isOpen) return;
  isOpen = true;
  order = shuffle();
  pos = 0;
  render();
  stage.setAttribute("data-open", "true");
  cover.setAttribute("aria-expanded", "true");
  hint.hidden = true;
  actions.hidden = false;
  more.hidden = false;
  nextBtn.focus({ preventScroll: true });
}

function closeBook() {
  if (!isOpen) return;
  isOpen = false;
  stage.setAttribute("data-open", "false");
  cover.setAttribute("aria-expanded", "false");
  hint.hidden = false;
  actions.hidden = true;
  more.hidden = true;
  cover.focus({ preventScroll: true });
}

/* ---------- sign-up ---------- */
function getAnswer() { try { return localStorage.getItem("murugan_join"); } catch (e) { return null; } }
function setAnswer(v) { try { localStorage.setItem("murugan_join", v); } catch (e) {} }

function showModal() {
  lastFocus = document.activeElement;
  errEl.hidden = true;
  modal.hidden = false;
  document.getElementById("f-name").focus();
}
function hideModal() {
  modal.hidden = true;
  if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
}

function sendToSheet(payload) {
  if (!SHEET_ENDPOINT) return;
  try {
    fetch(SHEET_ENDPOINT, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload),
      keepalive: true
    }).catch(function () {});
  } catch (e) {}
}

function showError(msg) { errEl.textContent = msg; errEl.hidden = false; }

form.addEventListener("submit", function (e) {
  e.preventDefault();
  var name = document.getElementById("f-name").value.trim();
  var phone = document.getElementById("f-phone").value.trim();
  var place = document.getElementById("f-place").value.trim();
  var trap = document.getElementById("f-web").value;
  var consent = document.getElementById("f-consent").checked;
  var digits = phone.replace(/\D/g, "");
  if (!name) { showError("Please enter your name. / பெயரை உள்ளிடவும்."); return; }
  if (digits.length < 10 || digits.length > 13) { showError("Please enter a valid phone number. / சரியான தொலைபேசி எண்ணை உள்ளிடவும்."); return; }
  if (!consent) { showError("Please tick the box to agree, or choose Skip. / ஒப்புதல் பெட்டியைத் தேர்வு செய்யவும்."); return; }
  if (!trap) {
    sendToSheet({ name: name, phone: phone, place: place, consent: true, lang: navigator.language || "", sentAt: new Date().toISOString() });
  }
  setAnswer("joined");
  form.reset();
  hideModal();
  joinBtn.hidden = true;
  openBook();
});

skipBtn.addEventListener("click", function () {
  setAnswer("skipped");
  hideModal();
  openBook();
});

document.addEventListener("keydown", function (e) {
  if (!modal.hidden && e.key === "Escape") { skipBtn.click(); return; }
  if (!isOpen || !modal.hidden) return;
  if (e.key === "ArrowRight") go(1);
  if (e.key === "ArrowLeft") go(-1);
});

cover.addEventListener("click", function () {
  if (getAnswer()) openBook(); else showModal();
});
closeBtn.addEventListener("click", closeBook);
nextBtn.addEventListener("click", function () { go(1); });
prevBtn.addEventListener("click", function () { go(-1); });
joinBtn.addEventListener("click", showModal);
copyBtn.addEventListener("click", function () {
  try {
    navigator.clipboard.writeText(currentText()).then(function () {
      copyBtn.textContent = "Copied";
    }, function () {
      copyBtn.textContent = "Copy not allowed here";
    });
  } catch (e) {
    copyBtn.textContent = "Copy not allowed here";
  }
});

if (getAnswer() === "joined") joinBtn.hidden = true;
order = shuffle();
pos = 0;
render();
