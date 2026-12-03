import Link from "next/link";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import Image from "next/image";
import { MDXRemote } from "next-mdx-remote/rsc";
import { highlight } from "sugar-high";
import React, { Children, isValidElement, type ReactNode } from "react";
import { getUniqueHeadingId } from "app/lib/slug";
import { MermaidDiagram } from "app/compendium/components/MermaidDiagram";

function Table({ data }) {
  let headers = data.headers.map((header, index) => (
    <th key={index}>{header}</th>
  ));
  let rows = data.rows.map((row, index) => (
    <tr key={index}>
      {row.map((cell, cellIndex) => (
        <td key={cellIndex}>{cell}</td>
      ))}
    </tr>
  ));

  return (
    <table>
      <thead>
        <tr>{headers}</tr>
      </thead>
      <tbody>{rows}</tbody>
    </table>
  );
}

function CustomLink(props) {
  let href = props.href;

  if (href.startsWith("/")) {
    return (
      <Link href={href} {...props}>
        {props.children}
      </Link>
    );
  }

  if (href.startsWith("#")) {
    return <a {...props} />;
  }

  return <a target="_blank" rel="noopener noreferrer" {...props} />;
}

function PostImage(props) {
  return <Image alt={props.alt} {...props} />;
}

function getTextContent(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") {
    return String(node);
  }

  if (Array.isArray(node)) {
    return node.map(getTextContent).join("");
  }

  if (isValidElement<{ children?: ReactNode }>(node)) {
    return getTextContent(node.props.children);
  }

  return "";
}

// sugar-high wraps every token, whitespace included, and repeats its colour inline.
// Classes carry the colour (global.css) and whitespace stays bare: a third of the markup.
export function highlightCode(code: string) {
  return highlight(code)
    .replace(/ style="[^"]*"/g, "")
    .replace(/<span class="sh__token--(?:space|break)">([^<]*)<\/span>/g, "$1");
}

function Code({ children, className, ...props }) {
  if (className?.includes("language-mermaid")) {
    return <code className={className}>{children}</code>;
  }

  let codeHTML = highlightCode(getTextContent(children));
  return (
    <code
      className={className}
      dangerouslySetInnerHTML={{ __html: codeHTML }}
      {...props}
    />
  );
}

function Pre({ children, ...props }: React.HTMLAttributes<HTMLPreElement>) {
  if (Children.count(children) !== 1) {
    return <pre {...props}>{children}</pre>;
  }

  const child = Children.only(children);

  if (
    isValidElement<{ className?: string; children?: ReactNode }>(child) &&
    child.props.className?.includes("language-mermaid")
  ) {
    return <MermaidDiagram code={getTextContent(child.props.children)} />;
  }

  return <pre {...props}>{children}</pre>;
}

function createHeading(level: number, counts: Map<string, number>) {
  const Heading = ({ children }: { children?: ReactNode }) => {
    const text = getTextContent(children);
    const slug = getUniqueHeadingId(text, counts);

    return React.createElement(
      `h${level}`,
      { id: slug },
      [
        React.createElement("a", {
          href: `#${slug}`,
          key: `link-${slug}`,
          className: "anchor",
          "aria-label": `Link to ${text}`,
        }),
      ],
      children
    );
  };

  Heading.displayName = `Heading${level}`;

  return Heading;
}

let components = {
  Image: PostImage,
  a: CustomLink,
  code: Code,
  pre: Pre,
  Table,
};

// Fresh counts per render so duplicate headings get stable -1, -2 suffixes.
function headings() {
  const counts = new Map<string, number>();
  return Object.fromEntries([1, 2, 3, 4, 5, 6].map((level) => [`h${level}`, createHeading(level, counts)]));
}

export function CustomMDX(props) {
  return (
    <MDXRemote
      {...props}
      options={{
        mdxOptions: {
          remarkPlugins: [remarkGfm, remarkMath],
          rehypePlugins: [rehypeKatex],
        },
      }}
      components={{ ...components, ...headings(), ...(props.components || {}) }}
    />
  );
}
