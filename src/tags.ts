import type { SitePlugin } from "@bagandev/types";

const highlighterCss: SitePlugin = {
  type: "liquid",
  fn(site) {
    return (liquid) => {
      liquid.registerTag("highlighter_css", () => {
        return `<style>
        :root{
  --width-max: 1280px;
  --font-mono: "Geist Mono", "Consolas", "Monaco", monospace;
}
:root {
  --hr-bg: #ffffff;
  --hr-bg-2: #f3f3f3;
  --hr-lang: #1f1f1f;
  --hr-lang-muted: #616161;
  --hr-border: #e5e5e5;
  --hr-success: #18794e;
}
.dark,
*[data-theme=dark] {
  --hr-bg: #1e1e1e;
  --hr-bg-2: #252526;
  --hr-lang: #d4d4d4;
  --hr-lang-muted: #cccccc;
  --hr-border: #3c3c3c;
  --hr-success: #3dd68c;
}
div.bagan_code {
  position: relative;
  margin: auto;
  max-width: calc(var(--width-max) * 0.9);
  background-color: var(--hr-bg);
  overflow: hidden;
  transition: background-color 0.5s;
  margin-top: 7px;
  margin-bottom: 7px;
  border-radius: 8px;
  border: 1px solid var(--hr-border);
  box-shadow: 0 4px 14px color-mix(in srgb, var(--hr-border) 10%, transparent);
}
@media (max-width: 640px) {
  div.bagan_code {
    border-radius: 8px;
    margin: 16px 0;
  }
}
div.bagan_code > div.code_head {
  display: flex;
  flex-direction: row;
  padding: 0.42rem 1rem;
  align-items: center;
  justify-content: space-between;
  background-color: var(--hr-bg-2);
  border-bottom: 1px solid var(--hr-border);
}

div.bagan_code > div.code_head > span {
  font-size: 0.84rem;
  font-weight: 400;
  letter-spacing: 0.01em;
  -webkit-user-select: none;
  user-select: none;
  color: var(--hr-lang-muted);
  transition: color 0.4s, opacity 0.4s;
}

div.bagan_code > div.code_head > button {
  position: relative;
  border: none;
  border-radius: 4px;
  width: 20px;
  height: 20px;
  background-color: transparent;
  cursor: pointer;
  transition: border-color 0.25s, background-color 0.25s, opacity 0.25s;
}
div.bagan_code > div.code_head > button:hover {
  background-color: color-mix(in srgb, var(--hr-lang-muted) 10%, transparent);
}
div.bagan_code > div.code_head > button::before {
  content: "";
  position: absolute;
  inset: 0;
  background-color: var(--hr-lang);
  -webkit-mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' stroke='black' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' viewBox='0 0 24 24'%3E%3Crect width='8' height='4' x='8' y='2' rx='1' ry='1'/%3E%3Cpath d='M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2'/%3E%3C/svg%3E");
  mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' stroke='black' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' viewBox='0 0 24 24'%3E%3Crect width='8' height='4' x='8' y='2' rx='1' ry='1'/%3E%3Cpath d='M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2'/%3E%3C/svg%3E");
  -webkit-mask-position: 50%;
  mask-position: 50%;
  -webkit-mask-repeat: no-repeat;
  mask-repeat: no-repeat;
  -webkit-mask-size: 20px;
  mask-size: 20px;
  transition: background-color 0.25s;
}

div.bagan_code > div.code_head > button.copied::before,
div.bagan_code > div.code_head > button:hover.copied::before {
  background-color: var(--hr-success);
  -webkit-mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' stroke='black' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' viewBox='0 0 24 24'%3E%3Crect width='8' height='4' x='8' y='2' rx='1' ry='1'/%3E%3Cpath d='M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2'/%3E%3Cpath d='m9 14 2 2 4-4'/%3E%3C/svg%3E");
  mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' stroke='black' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' viewBox='0 0 24 24'%3E%3Crect width='8' height='4' x='8' y='2' rx='1' ry='1'/%3E%3Cpath d='M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2'/%3E%3Cpath d='m9 14 2 2 4-4'/%3E%3C/svg%3E");
  -webkit-mask-position: 50%;
  mask-position: 50%;
  -webkit-mask-repeat: no-repeat;
  mask-repeat: no-repeat;
  -webkit-mask-size: 20px;
  mask-size: 20px;
}

.dark .shiki,
.dark .shiki span,
*[data-theme=dark] .shiki,
*[data-theme=dark] .shiki span {
  color: var(--shiki-dark) !important;
  background-color: var(--shiki-dark-bg) !important;
  /* Optional, if you also want font styles */
  font-style: var(--shiki-dark-font-style) !important;
  font-weight: var(--shiki-dark-font-weight) !important;
  text-decoration: var(--shiki-dark-text-decoration) !important;
}

div.bagan_code > pre {
  position: relative;
  z-index: 1;
  margin: 0;
  padding: 12px 0;
  background: transparent;
  overflow-x: auto;
  scrollbar-gutter: stable;
  direction: ltr;
  text-align: left;
  white-space: pre;
  word-spacing: normal;
  word-break: normal;
  word-wrap: normal;
  -moz-tab-size: 4;
  -o-tab-size: 4;
  tab-size: 4;
  -webkit-hyphens: none;
  -moz-hyphens: none;
  -ms-hyphens: none;
  hyphens: none;
}

.bagan_code > pre > code {
  display: block;
  padding: 0 24px;
  width: fit-content;
  min-width: 100%;
  line-height: 1.65;
  font-size: 0.95rem;
  font-family: var(--font-mono);
  color: var(--hr-lang);
  transition: color 0.5s;
  direction: ltr;
  text-align: left;
  white-space: pre;
  word-spacing: normal;
  word-break: normal;
  word-wrap: normal;
  -moz-tab-size: 4;
  -o-tab-size: 4;
  tab-size: 4;
  -webkit-hyphens: none;
  -moz-hyphens: none;
  -ms-hyphens: none;
  hyphens: none;
}
</style>`;
      });
    };
  },
};

const highlighterCopy: SitePlugin = {
  type: "liquid",
  fn(site) {
    return (liquid) => {
      liquid.registerTag("highlighter_copy", () => {
        return `<script>
        function fallbackCopy(text) {
          const textarea = $.document.createElement("textarea");
          textarea.value = text;
          textarea.setAttribute("readonly", "");
          textarea.style.position = "fixed";
          textarea.style.opacity = "0";
          document.body.appendChild(textarea);
          textarea.select();

          let success = false;
          try {
            success = document.execCommand("copy");
          } catch (e) {
            success = false;
          }

          $.document.body.removeChild(textarea);
          return success;
        }
        async function copyText(text) {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            try {
              await navigator.clipboard.writeText(text);
              return true;
            } catch (e) {
              return fallbackCopy(text);
            }
          }
          return fallbackCopy(text);
        }
        async function codeBlockCopy() {
          const codeBlocks = document.querySelectorAll(
            "[data-bagan-highlighter]",
          );
          if (!codeBlocks.length) return;

          codeBlocks.forEach((block) => {
            const copyBtn = block.querySelector("[data-copy-btn]");
            const code = block.querySelector("pre code");
            if (!copyBtn || !code) return;

            copyBtn.addEventListener("click", async () => {
              const text = code.textContent;
              const success = await copyText(text);
              if (success) {
                copyBtn.classList.add("copied");

                setTimeout(() => {
                  copyBtn.classList.remove("copied");
                }, 1000);
              }
            });
          });
        }
        codeBlockCopy();
      </script>`;
      });
    };
  },
};

export { highlighterCss, highlighterCopy };
