import assert from "node:assert/strict";
import test from "node:test";
import { buildWhatsAppUrl, createWhatsAppMessage } from "../lib/whatsapp.ts";

test("normalises and encodes a WhatsApp URL", () => {
  const url = buildWhatsAppUrl({
    number: "+91 70268 11812",
    message: "NCERT Deck & demo",
  });
  assert.equal(url, "https://wa.me/917026811812?text=NCERT%20Deck%20%26%20demo");
});

test("creates a complete contextual message", () => {
  const message = createWhatsAppMessage({
    topic: "AI workflow agents",
    audience: "Software & Business",
    name: "Asha",
    organisation: "Northstar",
    requirement: "Connect approvals & hand-offs.",
    sourcePage: "Contact",
  });
  assert.match(message, /I am interested in: AI workflow agents/);
  assert.match(message, /Organisation type: Software & Business/);
  assert.match(message, /Name: Asha/);
  assert.match(message, /Organisation: Northstar/);
  assert.match(message, /Requirement: Connect approvals & hand-offs\./);
  assert.match(message, /Source page: Contact/);
});

test("omits blank optional fields", () => {
  const message = createWhatsAppMessage({
    topic: "School LMS or ERP",
    name: "  ",
    organisation: "",
    requirement: " ",
    sourcePage: "Schools & EdTech",
  });
  assert.doesNotMatch(message, /Name:/);
  assert.doesNotMatch(message, /Organisation:/);
  assert.doesNotMatch(message, /Requirement:/);
});

test("preserves Unicode input as message text", () => {
  const message = createWhatsAppMessage({
    topic: "Classroom content",
    name: "आर्या",
    requirement: "Classes 6-10 & revision",
    sourcePage: "Contact",
  });
  assert.match(message, /आर्या/);
  assert.match(message, /Classes 6-10 & revision/);
});

test("rejects an invalid WhatsApp number", () => {
  assert.throws(
    () => buildWhatsAppUrl({ number: "123", message: "Hello" }),
    /Invalid WhatsApp number/,
  );
});
