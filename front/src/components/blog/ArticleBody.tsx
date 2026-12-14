import type { ReactNode } from "react";
import {
  parseArticle,
  type BlockNode,
  type InlineNode,
} from "@/lib/markdown";

function renderInline(nodes: InlineNode[], keyPrefix: string): ReactNode[] {
  return nodes.map((node, index) => {
    const key = `${keyPrefix}-${index}`;
    switch (node.type) {
      case "text":
        return <span key={key}>{node.value}</span>;
      case "strong":
        return <strong key={key}>{renderInline(node.children, key)}</strong>;
      case "em":
        return <em key={key}>{renderInline(node.children, key)}</em>;
      case "code":
        return <code key={key}>{node.value}</code>;
      case "link":
        return (
          <a key={key} href={node.href} target="_blank" rel="noopener noreferrer">
            {renderInline(node.children, key)}
          </a>
        );
    }
  });
}

function renderBlock(block: BlockNode, index: number): ReactNode {
  const key = `block-${index}`;
  switch (block.type) {
    case "heading": {
      const Tag = block.level === 2 ? "h2" : "h3";
      return (
        <Tag key={key} id={block.id}>
          {renderInline(block.inlines, key)}
        </Tag>
      );
    }
    case "paragraph":
      return <p key={key}>{renderInline(block.inlines, key)}</p>;
    case "quote":
      return (
        <blockquote key={key}>
          {block.paragraphs.map((paragraph, pIndex) => (
            <p key={`${key}-p-${pIndex}`}>{renderInline(paragraph, `${key}-p-${pIndex}`)}</p>
          ))}
          {block.cite ? <cite>{block.cite}</cite> : null}
        </blockquote>
      );
    case "verse":
      return (
        <div key={key} className="article-verse">
          {block.title ? <div className="article-verse-title">{block.title}</div> : null}
          <div className="article-verse-lines" dir="auto">
            {block.lines.map((line, lIndex) => (
              <div key={`${key}-l-${lIndex}`} className="article-verse-line">
                {line}
              </div>
            ))}
          </div>
        </div>
      );
    case "insight":
      return (
        <aside key={key} className="article-insight">
          {block.title ? <div className="article-insight-title">{block.title}</div> : null}
          {block.paragraphs.map((paragraph, pIndex) => (
            <p key={`${key}-p-${pIndex}`}>{renderInline(paragraph, `${key}-p-${pIndex}`)}</p>
          ))}
        </aside>
      );
    case "equation":
      return (
        <div key={key} className="article-equation" dir="ltr">
          {block.lines.map((line, lIndex) => (
            <div key={`${key}-l-${lIndex}`}>{line}</div>
          ))}
        </div>
      );
    case "code":
      return (
        <div key={key} className="article-code">
          <div className="article-code-head">
            <span className="article-code-dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
            <span>{block.lang ?? "code"}</span>
          </div>
          <pre>
            <code>{block.code}</code>
          </pre>
        </div>
      );
    case "list": {
      const ListTag = block.ordered ? "ol" : "ul";
      return (
        <ListTag key={key}>
          {block.items.map((item, itemIndex) => (
            <li key={`${key}-i-${itemIndex}`}>
              {renderInline(item, `${key}-i-${itemIndex}`)}
            </li>
          ))}
        </ListTag>
      );
    }
    case "divider":
      return <hr key={key} />;
  }
}

/** Renders a parsed article body as semantic React elements — never raw HTML. */
export function ArticleBody({ body }: { body: string }) {
  const blocks = parseArticle(body);
  return <div className="prose-lamahat">{blocks.map(renderBlock)}</div>;
}
