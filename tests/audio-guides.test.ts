import { describe, expect, it } from "vitest";
import { createElement as h, Fragment } from "react";
import { AUDIO_GUIDES, guideForPath } from "@/lib/audio-guides";
import { spokenText } from "@/lib/spoken-text";

describe("guideForPath", () => {
  it("finds the guide for a section and its sub-pages", () => {
    expect(guideForPath("/booking")?.title).toBe("Booking");
    expect(guideForPath("/contacts/abc")?.title).toBe("Contacts");
  });
  it("uses the editor guide for a single automation but the list guide for /automations", () => {
    expect(guideForPath("/automations")?.title).toBe("Automations");
    expect(guideForPath("/automations/123")?.title).toBe("Automation editor");
  });
  it("does not match look-alike paths", () => {
    expect(guideForPath("/pagesx")).toBeUndefined();
    expect(guideForPath("/")).toBeUndefined();
  });
  it("covers every main section", () => {
    for (const p of ["/dashboard", "/tutorial", "/inbox", "/pipeline", "/chatbot", "/pages", "/broadcasts", "/email", "/templates", "/analytics", "/integrations", "/team", "/billing", "/settings"]) {
      expect(guideForPath(p), p).toBeDefined();
    }
    for (const g of AUDIO_GUIDES) expect(g.lines.length).toBeGreaterThan(0);
  });
});

describe("spokenText", () => {
  it("flattens JSX and words template variables for speech", () => {
    const node = h(Fragment, null, "Put ", h("code", null, "{{booking_link}}"), " in any ", h("strong", null, "message"), ".");
    expect(spokenText(node)).toBe("Put booking link, in double curly brackets, in any message.");
  });
});
