# Changelog

## 2.0.1 — 2026-12-28

- Compatibility update for DeepSeek Harness **0.4.0-rc.1** (and the 0.4.x series); still supports 0.3.0-rc.4.
- `engines.dsh` widened from `^0.3.0-rc.4` to `^0.3.0-rc.4 || ^0.4.0-rc.1`.
- Re-checked against installed 0.4.0-rc.1 sources: `ctx.theme.overrideTokens()` and `ThemeDefinition` are unchanged; the 134 `--dsw-*` token names, 11 `--shiki-*` variables, `window.__ModuleLoader__.load` client format, package-asset route, and all `data-*` hooks used by `src/theme.css` still exist.
- `client.js` and the four wallpaper assets are unchanged in behaviour (160 token pairs, same content fingerprints); only the manifest/docs changed.

## 2.0.0 — 2026-12-21

First public release of the DeepSeek Harness native adapter for **翠微游园 · Jade Courtyard v2.0.0**.

- Dual-mode palette: 晴昼 (light) and 月夜 (dark), following DSH's Appearance preference.
- 160 theme token pairs: 134 `--dsw-*` semantic/component tokens, 11 `--shiki-*` syntax tokens, 15 private `--jg-*` helpers.
- Scene-aware animated wallpapers: home painting for the new-session hero, gongbi blank-leaving artwork for conversations, both in light and dark variants.
- Frosted-glass composer card and user message bubbles (12px light / 14px dark backdrop blur).
- Theme-aware inline code colour, code blocks, menus, tooltips, scrollbars, diffs and JSON tree colours.
- Zero runtime dependencies, zero network requests, reversible via the Plugins page toggle.
- Tested on DeepSeek Harness 0.3.0-rc.4 (Windows desktop, Chinese UI).
