import type { SitePlugin } from "@bagandev/types";
import { highlighterCss, highlighterCopy } from "./tags.js";
/**
 * Highlighter callback shape: raw code in, highlighted HTML out.
 *
 * `lang` is typed `any` on purpose so the visitor stays decoupled from
 * Shiki's own type definitions.
 */
export type HighlighterFunction = (code: string, lang: any) => string;

const mainWrapper = (html: string, lang: any): string => {
  return `<div class="bagan_code" data-bagan-highlighter>
   <div class="code_head">
     <span>${lang}</span>
     <button type="button" aria-label="highlight-${lang}" data-copy-btn></button>
   </div>
   ${html}
  </div>`;
};
/**
 * Code Block Wrapper
 *
 * @param html
 * @param lang
 * @param preClass
 * @returns
 */
function codeBlockWrapper(html: string, lang: any, preClass?: string): string {
  const classNames = preClass
    ? `language-${lang} ${preClass}`
    : `language-${lang}`;
  return `<pre class="${classNames}"><code>${html}</code></pre>`;
}

const syntaxHighlighter: SitePlugin = (
  func: HighlighterFunction,
  shiki = false,
  preClass?: string,
) => {
  return {
    type: "markdown",
    fn(site) {
      return {
        visitBlock(blocks) {
          for (const block of blocks) {
            if (block.type === "CodeBlock") {
              // Fences with no language tag highlight as plain text.
              const lang = block.lang ?? "text";
              const highlighted = func(block.code, lang);
              const htmlString = shiki
                ? mainWrapper(highlighted, lang)
                : mainWrapper(
                    codeBlockWrapper(highlighted, lang, preClass),
                    lang,
                  );
              // Replace the code block with the highlighted HTML fragment,
              // keeping the original source span.
              return {
                replaceWith: [
                  {
                    type: "HtmlBlock",
                    html: htmlString,
                    pos: block.pos,
                  },
                ],
              };
            }
          }
          return { recurse: true };
        },
      };
    },
  };
};

export { syntaxHighlighter, highlighterCopy, highlighterCss };
