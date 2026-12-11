"use strict";

(() => {
  // Self-declaration for an institutional site, not a proof of age.
  const key = "coopbeer.ageDeclaration.v1";
  const gate = document.getElementById("age-gate");
  const content = document.getElementById("site-content");
  const title = document.getElementById("age-title");
  const question = document.getElementById("age-question");
  const denied = document.getElementById("age-denied");
  const yes = document.getElementById("age-yes");
  const no = document.getElementById("age-no");

  function remember(choice) {
    try {
      sessionStorage.setItem(key, choice);
    } catch {
      // The selection still works for this page when storage is unavailable.
    }
  }

  function allow(interactive = false) {
    gate.hidden = true;
    content.hidden = false;
    content.removeAttribute("inert");
    if (location.hash) {
      let target;
      try {
        target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
      } catch {
        // Malformed URL fragments must not prevent access.
      }
      if (target) {
        if (interactive) {
          target.setAttribute("tabindex", "-1");
          target.focus({ preventScroll: true });
        }
        target.scrollIntoView();
        return;
      }
    }
    if (interactive) {
      document.getElementById("titulo").focus({ preventScroll: true });
      window.scrollTo(0, 0);
    }
  }

  function refuse(interactive = false) {
    title.textContent = "Acesso restrito";
    question.hidden = true;
    denied.hidden = false;
    if (interactive) title.focus();
  }

  yes.addEventListener("click", () => {
    remember("adult");
    allow(true);
  });
  no.addEventListener("click", () => {
    remember("minor");
    refuse(true);
  });
  yes.disabled = false;
  no.disabled = false;

  let choice;
  try {
    choice = sessionStorage.getItem(key);
  } catch {
    // Show the question by default.
  }

  if (choice === "adult") allow();
  else if (choice === "minor") refuse();
})();
