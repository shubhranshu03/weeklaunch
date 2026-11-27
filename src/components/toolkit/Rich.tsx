import Link from "next/link";

const pattern = /\[([^\]]+)\]\(([^)\s]+)\)/g;

// Text with [words](/path) links turned into real links: internal pages use
// Next's Link (good for crawling and fast navigation)
export function Rich({ text }: { text: string }) {
  const out: React.ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(pattern)) {
    const at = m.index ?? 0;
    if (at > last) out.push(text.slice(last, at));
    const [, words, href] = m;
    out.push(
      href.startsWith("/") ? (
        <Link
          key={at}
          href={href}
          className="font-medium text-brand-700 underline decoration-brand-300 underline-offset-2 hover:decoration-brand-600"
        >
          {words}
        </Link>
      ) : (
        <a
          key={at}
          href={href}
          target="_blank"
          rel="noopener"
          className="font-medium text-brand-700 underline"
        >
          {words}
        </a>
      ),
    );
    last = at + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}

// The same text without link markup, for structured data and meta tags
export const plain = (text: string) => text.replace(pattern, "$1");
