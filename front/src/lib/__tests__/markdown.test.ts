import { describe, expect, it } from "vitest";
import {
  extractHeadings,
  inlineToText,
  parseArticle,
  parseInline,
  readingTime,
  slugifyHeading,
} from "../markdown";

const SAMPLE = `Intro paragraph with **bold** and *italic* and \`code\`.

## First Section

> A quoted line.
> — Notebook

:::verse Title — Poet
line one
line two
:::

:::insight A title
An insight paragraph.
:::

:::equation
a^2 + b^2 = c^2
:::

- one
- two

1. first
2. second

\`\`\`ts
const x = 1;
\`\`\`

---

### Sub Section

[Link](https://example.com) and [bad](javascript:alert(1)).`;

describe("parseInline", () => {
  it("parses emphasis, code and safe links", () => {
    const nodes = parseInline("a **b** *c* `d` [e](https://example.com)");
    expect(inlineToText(nodes)).toBe("a b c d e");
    expect(nodes.some((n) => n.type === "strong")).toBe(true);
    expect(nodes.some((n) => n.type === "em")).toBe(true);
    expect(nodes.some((n) => n.type === "code")).toBe(true);
    expect(nodes.some((n) => n.type === "link" && n.href === "https://example.com")).toBe(true);
  });

  it("rejects unsafe javascript links", () => {
    const nodes = parseInline("[x](javascript:alert(1))");
    expect(nodes.some((n) => n.type === "link")).toBe(false);
  });
});

describe("parseArticle", () => {
  it("parses every supported block", () => {
    const blocks = parseArticle(SAMPLE);
    const types = blocks.map((b) => b.type);
    expect(types).toContain("heading");
    expect(types).toContain("quote");
    expect(types).toContain("verse");
    expect(types).toContain("insight");
    expect(types).toContain("equation");
    expect(types).toContain("list");
    expect(types).toContain("code");
    expect(types).toContain("divider");

    const verse = blocks.find((b) => b.type === "verse");
    expect(verse && verse.type === "verse" ? verse.lines : []).toEqual(["line one", "line two"]);

    const quote = blocks.find((b) => b.type === "quote");
    expect(quote && quote.type === "quote" ? quote.cite : "").toBe("Notebook");

    const code = blocks.find((b) => b.type === "code");
    expect(code && code.type === "code" ? code.code : "").toBe("const x = 1;");
  });

  it("extracts unique heading ids", () => {
    const headings = extractHeadings(SAMPLE);
    expect(headings.map((h) => h.text)).toEqual(["First Section", "Sub Section"]);
    expect(headings[0].id).toBe("first-section");
    expect(headings[1].level).toBe(3);

    const dup = extractHeadings("## Same\n\n## Same\n");
    expect(dup.map((h) => h.id)).toEqual(["same", "same-2"]);
  });

  it("keeps Unicode letters in Persian/Arabic heading ids", () => {
    const id = slugifyHeading("نقشه، قلمرو نیست");
    expect(id).toBe("نقشه-قلمرو-نیست");
  });
});

describe("readingTime", () => {
  it("is at least one minute and grows with length", () => {
    expect(readingTime("")).toBe(1);
    const long = Array.from({ length: 400 }, () => "word").join(" ");
    expect(readingTime(long)).toBeGreaterThan(1);
  });
});
