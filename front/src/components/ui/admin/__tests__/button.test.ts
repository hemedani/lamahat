import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Button } from "../button";

describe("Button", () => {
  it("slots onto a single child link without throwing", () => {
    const html = renderToStaticMarkup(
      createElement(Button, { asChild: true, size: "sm" }, createElement("a", { href: "/admin" }, "Admin")),
    );
    expect(html).toContain('href="/admin"');
  });

  it("renders a spinner for a loading button", () => {
    const html = renderToStaticMarkup(createElement(Button, { loading: true }, "Save"));
    expect(html).toContain("animate-spin");
  });
});
