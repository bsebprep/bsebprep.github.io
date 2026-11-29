/* Bseb Prep - tiny progressive-enhancement script. No dependencies. */
(function () {
  "use strict";

  /* ---------- Mobile navigation ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    var close = function () {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    };
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("open")) {
        close();
        toggle.focus();
      }
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") close();
    });
  }

  /* ---------- Sample question widget ---------- */
  var root = document.querySelector("[data-quiz]");
  var dataEl = document.getElementById("qz-data");
  if (!root || !dataEl) return;

  var questions;
  try { questions = JSON.parse(dataEl.textContent); } catch (err) { return; }
  if (!questions.length) return;

  var L = root.dataset;
  var tag = root.querySelector(".qz-tag");
  var count = root.querySelector(".qz-count");
  var qEl = root.querySelector(".qz-q");
  var opts = root.querySelector(".qz-opts");
  var fb = root.querySelector(".qz-fb");
  var next = root.querySelector(".qz-next");
  var body = root.querySelector(".qz-body");
  var result = root.querySelector(".qz-result");
  var scoreEl = root.querySelector(".score");
  var scoreText = root.querySelector(".score-text");
  var again = root.querySelector(".qz-again");
  var i = 0, score = 0, answered = false;
  var letters = ["A", "B", "C", "D"];

  function show() {
    var q = questions[i];
    answered = false;
    tag.textContent = q.tag;
    count.textContent = (i + 1) + " " + L.of + " " + questions.length;
    qEl.textContent = q.q;
    fb.textContent = "";
    next.hidden = true;
    opts.textContent = "";
    q.options.forEach(function (text, idx) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "qz-opt";
      var k = document.createElement("span");
      k.className = "k";
      k.textContent = letters[idx];
      var t = document.createElement("span");
      t.textContent = text;
      b.appendChild(k);
      b.appendChild(t);
      b.addEventListener("click", function () { pick(idx, b); });
      opts.appendChild(b);
    });
  }

  function pick(idx, btn) {
    if (answered) return;
    answered = true;
    var q = questions[i];
    var buttons = opts.querySelectorAll(".qz-opt");
    buttons.forEach(function (b) { b.disabled = true; });
    buttons[q.answer].classList.add("is-ok");
    var good = idx === q.answer;
    if (good) { score++; } else { btn.classList.add("is-bad"); }
    fb.textContent = "";
    var s = document.createElement("strong");
    s.className = good ? "ok" : "bad";
    s.textContent = (good ? L.correct : L.wrong) + " ";
    fb.appendChild(s);
    fb.appendChild(document.createTextNode(q.why));
    next.textContent = i === questions.length - 1 ? L.finish : L.next;
    next.hidden = false;
    next.focus();
  }

  next.addEventListener("click", function () {
    if (i < questions.length - 1) {
      i++;
      show();
    } else {
      body.hidden = true;
      result.hidden = false;
      scoreEl.textContent = score + " / " + questions.length;
      scoreText.textContent = L.scoreText;
    }
  });

  again.addEventListener("click", function () {
    i = 0; score = 0;
    result.hidden = true;
    body.hidden = false;
    show();
  });

  root.hidden = false;
  show();
})();
