/**
 * A small, dependency-free article parser for Lamahat bodies.
 *
 * The stored `body` is line-oriented markdown-like text. It is parsed into a
 * typed AST and rendered as React elements — never injected as raw HTML.
 */

export type InlineNode =
  | { type: "text"; value: string }
  | { type: "strong"; children: InlineNode[] }
  | { type: "em"; children: InlineNode[] }
  | { type: "code"; value: string }
  | { type: "link"; href: string; children: InlineNode[] };

export type BlockNode =
  | { type: "heading"; level: 2 | 3; id: string; inlines: InlineNode[] }
  | { type: "paragraph"; inlines: InlineNode[] }
  | { type: "quote"; paragraphs: InlineNode[][]; cite?: string }
  | { type: "verse"; title?: string; lines: string[] }
  | { type: "insight"; title?: string; paragraphs: InlineNode[][] }
  | { type: "equation"; lines: string[] }
  | { type: "code"; lang?: string; code: string }
  | { type: "list"; ordered: boolean; items: InlineNode[][] }
  | { type: "divider" };

export interface Heading {
  id: string;
  level: 2 | 3;
  text: string;
}

function isSafeHref(href: string): boolean {
  const trimmed = href.trim();
  return /^https?:\/\//i.test(trimmed) || /^mailto:/i.test(trimmed);
}

/** Parse inline emphasis, code spans, and links. */
export function parseInline(input: string): InlineNode[] {
  const nodes: InlineNode[] = [];
  let buffer = "";
  let i = 0;

  const flush = () => {
    if (buffer.length > 0) {
      nodes.push({ type: "text", value: buffer });
      buffer = "";
    }
  };

  while (i < input.length) {
    const char = input[i];

    // Code span: `code`
    if (char === "`") {
      const end = input.indexOf("`", i + 1);
      if (end > i + 1) {
        flush();
        nodes.push({ type: "code", value: input.slice(i + 1, end) });
        i = end + 1;
        continue;
      }
    }

    // Link: [label](https://…)
    if (char === "[") {
      const closeLabel = input.indexOf("]", i + 1);
      if (closeLabel > i && input[closeLabel + 1] === "(") {
        const closeHref = input.indexOf(")", closeLabel + 2);
        if (closeHref > closeLabel + 2) {
          const label = input.slice(i + 1, closeLabel);
          const href = input.slice(closeLabel + 2, closeHref).trim();
          if (isSafeHref(href)) {
            flush();
            nodes.push({
              type: "link",
              href,
              children: parseInline(label),
            });
            i = closeHref + 1;
            continue;
          }
        }
      }
    }

    // Strong: **text**
    if (char === "*" && input[i + 1] === "*") {
      const end = input.indexOf("**", i + 2);
      if (end > i + 2) {
        flush();
        nodes.push({ type: "strong", children: parseInline(input.slice(i + 2, end)) });
        i = end + 2;
        continue;
      }
    }

    // Emphasis: *text*
    if (char === "*") {
      const end = input.indexOf("*", i + 1);
      if (end > i + 1) {
        flush();
        nodes.push({ type: "em", children: parseInline(input.slice(i + 1, end)) });
        i = end + 1;
        continue;
      }
    }

    buffer += char;
    i += 1;
  }

  flush();
  return nodes;
}

/** Plain-text rendering of inline nodes — used for heading IDs and TOC. */
export function inlineToText(nodes: InlineNode[]): string {
  return nodes
    .map((node) => {
      switch (node.type) {
        case "text":
        case "code":
          return node.value;
        case "strong":
        case "em":
        case "link":
          return inlineToText(node.children);
      }
    })
    .join("");
}

/** Make a stable, Unicode-aware heading id. */
export function slugifyHeading(text: string): string {
  const base = text
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\p{M}\s-]/gu, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
  return base.length > 0 ? base : "section";
}

const CONTAINER_START = /^:::(verse|insight|equation)(?:\s+(.*))?$/;
const FENCE_START = /^```([\w-]*)\s*$/;
const HEADING = /^(#{2,3})\s+(.+?)\s*#*\s*$/;
const UNORDERED = /^\s*[-*]\s+(.*)$/;
const ORDERED = /^\s*\d+[.)]\s+(.*)$/;
const DIVIDER = /^\s*(---|\*\*\*|___)\s*$/;

function isBlockStart(line: string): boolean {
  return (
    FENCE_START.test(line) ||
    CONTAINER_START.test(line) ||
    HEADING.test(line) ||
    /^\s*>\s?/.test(line) ||
    UNORDERED.test(line) ||
    ORDERED.test(line) ||
    DIVIDER.test(line)
  );
}

function splitParagraphs(lines: string[]): InlineNode[][] {
  const paragraphs: InlineNode[][] = [];
  let current: string[] = [];
  for (const line of lines) {
    if (line.trim().length === 0) {
      if (current.length > 0) {
        paragraphs.push(parseInline(current.join(" ")));
        current = [];
      }
    } else {
      current.push(line.trim());
    }
  }
  if (current.length > 0) paragraphs.push(parseInline(current.join(" ")));
  return paragraphs;
}

/** Parse a complete article body into blocks. */
export function parseArticle(body: string): BlockNode[] {
  const lines = body.replace(/\r\n?/g, "\n").split("\n");
  const blocks: BlockNode[] = [];
  const seenIds = new Map<string, number>();
  let i = 0;

  const uniqueHeadingId = (text: string): string => {
    const base = slugifyHeading(text);
    const count = seenIds.get(base) ?? 0;
    seenIds.set(base, count + 1);
    return count === 0 ? base : `${base}-${count + 1}`;
  };

  while (i < lines.length) {
    const line = lines[i];

    if (line.trim().length === 0) {
      i += 1;
      continue;
    }

    // Fenced code
    const fence = FENCE_START.exec(line.trim());
    if (fence) {
      const lang = fence[1] || undefined;
      const codeLines: string[] = [];
      i += 1;
      while (i < lines.length && !/^```\s*$/.test(lines[i].trim())) {
        codeLines.push(lines[i]);
        i += 1;
      }
      i += 1; // skip closing fence (or run off the end safely)
      blocks.push({ type: "code", lang, code: codeLines.join("\n") });
      continue;
    }

    // Directives: :::verse, :::insight, :::equation
    const container = CONTAINER_START.exec(line.trim());
    if (container) {
      const kind = container[1] as "verse" | "insight" | "equation";
      const title = container[2]?.trim() || undefined;
      const inner: string[] = [];
      i += 1;
      while (i < lines.length && lines[i].trim() !== ":::") {
        inner.push(lines[i]);
        i += 1;
      }
      i += 1;

      if (kind === "verse") {
        blocks.push({
          type: "verse",
          title,
          lines: inner.map((l) => l.trim()).filter((l) => l.length > 0),
        });
      } else if (kind === "equation") {
        blocks.push({
          type: "equation",
          lines: inner.map((l) => l.trim()).filter((l) => l.length > 0),
        });
      } else {
        blocks.push({
          type: "insight",
          title,
          paragraphs: splitParagraphs(inner),
        });
      }
      continue;
    }

    // Heading
    const heading = HEADING.exec(line.trim());
    if (heading) {
      const inlines = parseInline(heading[2]);
      const text = inlineToText(inlines);
      blocks.push({
        type: "heading",
        level: heading[1].length === 2 ? 2 : 3,
        id: uniqueHeadingId(text),
        inlines,
      });
      i += 1;
      continue;
    }

    // Blockquote
    if (/^\s*>\s?/.test(line)) {
      const quoteLines: string[] = [];
      while (i < lines.length && /^\s*>\s?/.test(lines[i])) {
        quoteLines.push(lines[i].replace(/^\s*>\s?/, ""));
        i += 1;
      }
      let cite: string | undefined;
      const lastNonEmpty = [...quoteLines].reverse().find((l) => l.trim().length > 0);
      if (lastNonEmpty && /^[—–]\s*/.test(lastNonEmpty.trim())) {
        cite = lastNonEmpty.trim().replace(/^[—–]\s*/, "");
        const idx = quoteLines.lastIndexOf(lastNonEmpty);
        quoteLines.splice(idx, 1);
      }
      blocks.push({ type: "quote", paragraphs: splitParagraphs(quoteLines), cite });
      continue;
    }

    // Divider
    if (DIVIDER.test(line)) {
      blocks.push({ type: "divider" });
      i += 1;
      continue;
    }

    // Unordered list
    if (UNORDERED.test(line)) {
      const items: InlineNode[][] = [];
      while (i < lines.length) {
        const match = UNORDERED.exec(lines[i]);
        if (match) {
          items.push(parseInline(match[1].trim()));
          i += 1;
        } else if (
          lines[i].trim().length > 0 &&
          !isBlockStart(lines[i]) &&
          items.length > 0
        ) {
          // continuation line of the previous item
          const prev = items[items.length - 1];
          const prevText = inlineToText(prev);
          items[items.length - 1] = parseInline(`${prevText} ${lines[i].trim()}`);
          i += 1;
        } else {
          break;
        }
      }
      blocks.push({ type: "list", ordered: false, items });
      continue;
    }

    // Ordered list
    if (ORDERED.test(line)) {
      const items: InlineNode[][] = [];
      while (i < lines.length) {
        const match = ORDERED.exec(lines[i]);
        if (match) {
          items.push(parseInline(match[1].trim()));
          i += 1;
        } else if (
          lines[i].trim().length > 0 &&
          !isBlockStart(lines[i]) &&
          items.length > 0
        ) {
          const prev = items[items.length - 1];
          const prevText = inlineToText(prev);
          items[items.length - 1] = parseInline(`${prevText} ${lines[i].trim()}`);
          i += 1;
        } else {
          break;
        }
      }
      blocks.push({ type: "list", ordered: true, items });
      continue;
    }

    // Paragraph
    const paragraphLines: string[] = [line.trim()];
    i += 1;
    while (i < lines.length && lines[i].trim().length > 0 && !isBlockStart(lines[i])) {
      paragraphLines.push(lines[i].trim());
      i += 1;
    }
    blocks.push({ type: "paragraph", inlines: parseInline(paragraphLines.join(" ")) });
  }

  return blocks;
}

/** Extract h2/h3 headings for the reading rail (ids match `parseArticle`). */
export function extractHeadings(body: string): Heading[] {
  const blocks = parseArticle(body);
  const headings: Heading[] = [];
  for (const block of blocks) {
    if (block.type === "heading") {
      headings.push({
        id: block.id,
        level: block.level,
        text: inlineToText(block.inlines),
      });
    }
  }
  return headings;
}

/** Estimate reading time in minutes from mixed-script text. */
export function readingTime(body: string): number {
  const plain = body
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/:::[a-z]+[^\n]*\n?/g, " ")
    .replace(/:::/g, " ")
    .replace(/[#>*_`~\-[\]()]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  const words = plain.length === 0 ? 0 : plain.split(" ").length;
  return Math.max(1, Math.round(words / 190));
}
