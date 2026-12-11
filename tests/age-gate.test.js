"use strict";

const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const script = fs.readFileSync(path.join(__dirname, "../assets/age-gate.js"), "utf8");
const key = "coopbeer.ageDeclaration.v1";

function setup({ stored, unavailable = false, hash = "" } = {}) {
  let choice = stored;
  const ids = ["age-gate", "site-content", "age-title", "age-question", "age-denied", "age-yes", "age-no", "titulo", "encontro"];
  const nodes = Object.fromEntries(ids.map(id => [id, {
    hidden: ["site-content", "age-denied"].includes(id),
    inert: id === "site-content",
    disabled: id === "age-yes" || id === "age-no",
    textContent: "",
    focused: false,
    scrolled: false,
    listeners: {},
    focus() { this.focused = true; },
    scrollIntoView() { this.scrolled = true; },
    removeAttribute(name) { if (name === "inert") this.inert = false; },
    setAttribute(name, value) { this[name] = value; },
    addEventListener(name, callback) { this.listeners[name] = callback; },
    click() { assert.equal(this.disabled, false); this.listeners.click(); }
  }]));
  const context = {
    document: { getElementById: id => nodes[id] || null },
    sessionStorage: {
      getItem(k) { assert.equal(k, key); if (unavailable) throw Error("disabled"); return choice; },
      setItem(k, value) { assert.equal(k, key); if (unavailable) throw Error("disabled"); choice = value; }
    },
    location: { hash },
    window: { scrollTo() {} }
  };
  vm.runInNewContext(script, context);
  return { nodes, getChoice: () => choice };
}

test("new visit asks for age and keeps content hidden and inert", () => {
  const { nodes } = setup();
  assert.equal(nodes["age-gate"].hidden, false);
  assert.equal(nodes["site-content"].hidden, true);
  assert.equal(nodes["site-content"].inert, true);
  assert.equal(nodes["age-yes"].disabled, false);
  assert.equal(nodes["age-no"].disabled, false);
});

test("adult choice opens the page and focuses its title", () => {
  const { nodes, getChoice } = setup();
  nodes["age-yes"].click();
  assert.equal(getChoice(), "adult");
  assert.equal(nodes["age-gate"].hidden, true);
  assert.equal(nodes["site-content"].hidden, false);
  assert.equal(nodes["site-content"].inert, false);
  assert.equal(nodes.titulo.focused, true);
});

test("negative choice keeps the site blocked and hides the buttons", () => {
  const { nodes, getChoice } = setup();
  nodes["age-no"].click();
  assert.equal(getChoice(), "minor");
  assert.equal(nodes["age-question"].hidden, true);
  assert.equal(nodes["age-denied"].hidden, false);
  assert.equal(nodes["site-content"].hidden, true);
  assert.equal(nodes["site-content"].inert, true);
  assert.equal(nodes["age-title"].focused, true);
});

test("same-session reload respects both answers", () => {
  assert.equal(setup({ stored: "adult" }).nodes["site-content"].hidden, false);
  const minor = setup({ stored: "minor" }).nodes;
  assert.equal(minor["site-content"].hidden, true);
  assert.equal(minor["age-denied"].hidden, false);
  assert.equal(setup({ stored: "unexpected" }).nodes["site-content"].hidden, true);
});

test("storage errors do not prevent either choice", () => {
  const adult = setup({ unavailable: true });
  adult.nodes["age-yes"].click();
  assert.equal(adult.nodes["site-content"].hidden, false);
  const minor = setup({ unavailable: true });
  minor.nodes["age-no"].click();
  assert.equal(minor.nodes["site-content"].hidden, true);
  assert.equal(minor.nodes["age-denied"].hidden, false);
});

test("deep links open only after confirmation and malformed fragments are harmless", () => {
  const { nodes } = setup({ hash: "#encontro" });
  assert.equal(nodes.encontro.scrolled, false);
  nodes["age-yes"].click();
  assert.equal(nodes.encontro.scrolled, true);
  assert.equal(nodes.encontro.focused, true);
  const malformed = setup({ hash: "#%invalid" });
  malformed.nodes["age-yes"].click();
  assert.equal(malformed.nodes["site-content"].hidden, false);
});
