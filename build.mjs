/**
 * Jade Courtyard v2.0.0 — DSH native adapter build.
 *
 * Zero dependencies. Reads the four animated SVGs vendored under
 * src/wallpapers/animated-svg, copies them into lib/assets with DSH's
 * content-revision file naming, and emits client.js with the stylesheet +
 * ctx.theme token layer. Set JG_SOURCE to a `deepseek-harness` export folder
 * to rebuild straight from the original 翠微游园 v2.0.0 package instead.
 *
 *   node build.mjs
 */
import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = dirname(fileURLToPath(import.meta.url))
const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'))
const SOURCE = process.env.JG_SOURCE ?? join(root, 'src')

// ---------------------------------------------------------------------------
// 1. Publish the four animated wallpapers with DSH's content revision.
//    Reference form follows @deepseek-ai/dsh-client-modules asset docs:
//    plugins/<package>/assets/<name>-<sha1-12>.<ext> (document-relative).
// ---------------------------------------------------------------------------
const WALLPAPERS = ['home-light', 'home-dark', 'chat-light', 'chat-dark']
const assetsDir = join(root, 'lib', 'assets')
rmSync(assetsDir, { recursive: true, force: true })
mkdirSync(assetsDir, { recursive: true })
const assetRef = {}
for (const name of WALLPAPERS) {
  const bytes = readFileSync(join(SOURCE, 'wallpapers', 'animated-svg', `${name}.svg`))
  const rev = createHash('sha1').update(bytes).digest('hex').slice(0, 12)
  const file = `${name}-${rev}.svg`
  writeFileSync(join(assetsDir, file), bytes)
  assetRef[name] = `plugins/${pkg.name}/assets/${file}`
}

// ---------------------------------------------------------------------------
// 2. Palette. Values come from the supplied dsh-theme-light.json /
//    dsh-theme-dark.json + dsh-theme-tokens.css; the extra supporting tones
//    are derived from the same 晴昼 / 月夜 palettes.
// ---------------------------------------------------------------------------
const L = {
  bg: '#F6F0E0', bgPreview: '#F1E9D5', bgSelection: 'rgba(37,107,88,0.26)',
  fg: '#202723', accent: '#256B58', accentFg: '#FAF7EE', accentHover: '#1E5A49',
  accentSoft: 'rgba(37,107,88,0.14)', accentSoftHi: 'rgba(37,107,88,0.22)', accentDim: '#A6C6B9',
  panel: 'rgba(234,224,202,0.86)', card: 'rgba(237,229,210,0.88)', cardHover: 'rgba(226,216,196,0.92)', layer2: 'rgba(243,236,220,0.96)',
  cardTile: 'rgba(255,250,236,0.55)', input: 'rgba(246,240,224,0.90)',
  border: 'rgba(74,55,40,0.16)', borderSoft: 'rgba(74,55,40,0.08)', borderMid: 'rgba(74,55,40,0.20)', borderStrong: 'rgba(74,55,40,0.28)',
  code: '#8A3726', link: '#1E6670', success: '#2C7343', warning: '#99520E', error: '#B23442',
  secondary: '#46564A', tertiary: '#5E6D60', caption: '#6E7A6F', dimmed: '#999A8B', idle: '#B9B29F',
  mask1: 'rgba(40,33,24,0.28)', mask2: 'rgba(40,33,24,0.14)', mask3: 'rgba(30,25,18,0.50)', maskDrop: 'rgba(246,240,224,0.78)',
  overlay: '#EFE7D3', modulePlatform: '#EFE7D5', multiSelect: '#EAE1CC', skeleton: 'rgba(32,39,35,0.065)',
  buttonContrast: '#202723', buttonElevated: '#FAF5E8', buttonFloating: '#F7F1E1', buttonFloatingHover: '#EFE7D4',
  ghostBorder: 'rgba(37,107,88,0.45)', buttonDim: '#A6C6B9',
  chartMessages: '#256B58', chartSystem: '#6E7A6F', chartTools: '#8A5218',
  hovercardBg: '#17302B', hovercardPrimary: '#FAF7EE', hovercardSecondary: '#C9D8CD', hovercardTertiary: '#9CB2A6',
  hovercardDone: '#B9A8F2', hovercardError: '#F59CA4',
  interactiveHover: 'rgba(56,80,65,0.06)', interactiveActive: 'rgba(37,107,88,0.14)', interactiveHoverSolid: '#EAE1CB',
  interactiveHoverAccent: 'rgba(37,107,88,0.20)', interactiveHoverDanger: 'rgba(178,52,66,0.08)',
  jsonHover: 'rgba(37,107,88,0.06)', jsonIcon: '#607064', jsonKeyword: '#9B3654', jsonNumber: '#99520E',
  jsonProperty: '#1E6670', jsonPunctuation: '#5E5448', jsonString: '#3B7034',
  labelPrimaryDimmed: '#334039', labelShimmer: 'rgba(32,39,35,0.30)', labelOnColor: '#FAF7EE', menuIcon: '#3D4D43',
  citation: '#E7DEC8', codeBanner: 'rgba(228,218,197,0.92)', codeBlock: 'rgba(244,238,224,0.86)',
  codeSegSel: '#FAF5E8', codeSegUnsel: '#EEE6D2', inlineCode: 'rgba(32,39,35,0.055)',
  mdPlaceholder: '#EFE8D6', mdTag: '#E8DFC9',
  scrollBg1: '#D8CDB4', scrollBg2: '#D1C5AC', scrollHover1: '#BFB298', scrollHover2: '#B8AB92',
  businessTertiary: '#DCEDE5', diffAdded: 'rgba(44,115,67,0.12)', diffDeleted: 'rgba(178,52,66,0.10)',
  diffAddBg: '#E3F0E1', diffAddGutter: '#D8EAD8', diffAddMarker: '#2C7343',
  diffDelBg: '#F4DDD7', diffDelGutter: '#F1D2CB', diffDelMarker: '#B23442',
  stateDone: '#6E5AA8', errorSecondary: '#D06270', successSecondary: '#4E9A62', successTertiary: '#DDEDDD',
  warnSecondary: '#C1812F', warnTertiary: '#F6E7CE', switchThumb: '#FAF7EE',
  toastAction: '#8FDCC4', toastBg: '#16322C', toastLabel: '#FAF7EE',
  tooltipBg: '#17302B', tooltipKeyBg: 'rgba(250,247,238,0.16)', tooltipLabel: '#FAF7EE',
  trajectoryAccent: '#256B58', bubble: 'rgba(37,107,88,0.11)', bubbleHi: 'rgba(37,107,88,0.22)',
  guideHero: '#E3D6BC', sidebarRightFlash: '#256B58', loginInput: '#F3ECD9',
  menuSurface: 'rgba(244,237,221,0.90)', menuHeader: 'rgba(239,231,212,0.95)', selector: '#E3D7BD',
  sidebarNav: 'rgba(37,107,88,0.14)', sidebarNavAccent: 'rgba(37,107,88,0.20)', tip: '#EEE5D0', focusRing: '#256B58',
  brandInvert: '#FAF7EE', labelPrimaryForeground: '#FAF7EE', labelPrimaryInverted: '#FAF7EE', labelPrimaryBluish: '#202723',
  // Shiki (from syntax in dsh-theme-light.json)
  synConstant: '#9C4D1A', synString: '#3B7034', synComment: '#666A5F', synKeyword: '#9B3654', synParameter: '#99520E',
  synFunction: '#215E85', synStringExpr: '#3B7034', synPunctuation: '#5E5448', synLink: '#1E6670',
  // Jade Courtyard glue
  jgSelection: 'rgba(37,107,88,0.22)', jgGlassStroke: 'rgba(74,55,40,0.18)',
  jgGlassShadow: '0 12px 34px rgba(74,55,40,0.12), inset 0 1px 0 rgba(255,252,243,0.65)',
  jgGlassBlur: '12px',
  jgHeroEdge: 'linear-gradient(180deg, rgba(246,240,224,0.62) 0%, rgba(246,240,224,0.22) 58px, rgba(246,240,224,0) 130px, rgba(246,240,224,0) 62%, rgba(246,240,224,0.22) 78%, rgba(246,240,224,0.68) 91%, rgba(246,240,224,0.98) 99%, #F6F0E0 100%)',
  jgHeroVeil: 'radial-gradient(ellipse 62% 46% at 50% 46%, rgba(251,247,235,0.56) 0%, rgba(251,247,235,0.32) 44%, rgba(251,247,235,0) 100%)',
  jgChatEdge: 'linear-gradient(180deg, rgba(246,240,224,0.82) 0%, rgba(246,240,224,0.34) 62px, rgba(246,240,224,0) 134px)',
  jgSeatVeil: 'linear-gradient(180deg, rgba(246,240,224,0) 0px, rgba(246,240,224,0.58) 36px, rgba(246,240,224,0.70) 100%)',
}

const D = {
  bg: '#121C1B', bgPreview: '#0E1817', bgSelection: 'rgba(79,184,152,0.30)',
  fg: '#EDE6D5', accent: '#4FB898', accentFg: '#0D1615', accentHover: '#70CCAF',
  accentSoft: 'rgba(79,184,152,0.16)', accentSoftHi: 'rgba(79,184,152,0.24)', accentDim: '#2A5148',
  panel: 'rgba(16,23,22,0.82)', card: 'rgba(26,37,35,0.86)', cardHover: 'rgba(33,48,45,0.92)', layer2: 'rgba(21,34,32,0.96)',
  cardTile: 'rgba(237,230,213,0.06)', input: 'rgba(18,28,27,0.88)',
  border: 'rgba(214,206,186,0.15)', borderSoft: 'rgba(214,206,186,0.07)', borderMid: 'rgba(214,206,186,0.19)', borderStrong: 'rgba(214,206,186,0.26)',
  code: '#ECC074', link: '#68C7D4', success: '#6CCB80', warning: '#F2B45A', error: '#F07C87',
  secondary: '#C7D2C5', tertiary: '#9EB0A5', caption: '#82968A', dimmed: '#5E7067', idle: '#5B6B64',
  mask1: 'rgba(2,8,7,0.52)', mask2: 'rgba(2,8,7,0.22)', mask3: 'rgba(2,8,7,0.56)', maskDrop: 'rgba(12,22,21,0.72)',
  overlay: '#1A2A27', modulePlatform: '#162522', multiSelect: '#1D2E2B', skeleton: 'rgba(237,230,213,0.08)',
  buttonContrast: '#EDE6D5', buttonElevated: '#22332F', buttonFloating: '#1C2C29', buttonFloatingHover: '#243835',
  ghostBorder: 'rgba(79,184,152,0.45)', buttonDim: '#2A5148',
  chartMessages: '#4FB898', chartSystem: '#9EB0A5', chartTools: '#ECC074',
  hovercardBg: '#17322E', hovercardPrimary: '#FAF7EE', hovercardSecondary: '#C9D8CD', hovercardTertiary: '#9CB2A6',
  hovercardDone: '#B9A8F2', hovercardError: '#F59CA4',
  interactiveHover: 'rgba(237,230,213,0.08)', interactiveActive: 'rgba(79,184,152,0.18)', interactiveHoverSolid: '#21332F',
  interactiveHoverAccent: 'rgba(79,184,152,0.24)', interactiveHoverDanger: 'rgba(240,124,135,0.14)',
  jsonHover: 'rgba(232,234,237,0.05)', jsonIcon: '#9FB2A6', jsonKeyword: '#EB8CB0', jsonNumber: '#EBD06C',
  jsonProperty: '#68C7D4', jsonPunctuation: '#B8B3A4', jsonString: '#9BD474',
  labelPrimaryDimmed: '#DCD5C4', labelShimmer: 'rgba(237,230,213,0.45)', labelOnColor: '#0D1615', menuIcon: '#D6D0BF',
  citation: '#1D2F2B', codeBanner: 'rgba(20,34,31,0.92)', codeBlock: 'rgba(9,17,16,0.74)',
  codeSegSel: '#20332F', codeSegUnsel: '#142421', inlineCode: 'rgba(237,230,213,0.085)',
  mdPlaceholder: '#172825', mdTag: '#1D2F2B',
  scrollBg1: '#2C3F3A', scrollBg2: '#30443F', scrollHover1: '#3A514B', scrollHover2: '#415953',
  businessTertiary: '#17342D', diffAdded: 'rgba(108,203,128,0.14)', diffDeleted: 'rgba(240,124,135,0.14)',
  diffAddBg: '#173326', diffAddGutter: '#122A20', diffAddMarker: '#6CCB80',
  diffDelBg: '#3A2422', diffDelGutter: '#2E1B19', diffDelMarker: '#F07C87',
  stateDone: '#B9A6F2', errorSecondary: '#F59CA4', successSecondary: '#8BD99A', successTertiary: '#183527',
  warnSecondary: '#F7C77D', warnTertiary: '#3A2C17', switchThumb: '#EDE6D5',
  toastAction: '#8FDCC4', toastBg: '#17332E', toastLabel: '#FAF7EE',
  tooltipBg: '#16312C', tooltipKeyBg: 'rgba(250,247,238,0.16)', tooltipLabel: '#FAF7EE',
  trajectoryAccent: '#4FB898', bubble: 'rgba(79,184,152,0.15)', bubbleHi: 'rgba(79,184,152,0.26)',
  guideHero: '#22352F', sidebarRightFlash: '#4FB898', loginInput: '#172725',
  menuSurface: 'rgba(20,34,31,0.90)', menuHeader: 'rgba(23,38,34,0.95)', selector: '#1F302D',
  sidebarNav: 'rgba(79,184,152,0.16)', sidebarNavAccent: 'rgba(79,184,152,0.24)', tip: '#1B2E2A', focusRing: '#4FB898',
  brandInvert: '#0D1615', labelPrimaryForeground: '#0D1615', labelPrimaryInverted: '#0D1615', labelPrimaryBluish: '#EDE6D5',
  // Shiki (from syntax in dsh-theme-dark.json)
  synConstant: '#F2B45A', synString: '#9BD474', synComment: '#87998E', synKeyword: '#EB8CB0', synParameter: '#EBD06C',
  synFunction: '#78BBE8', synStringExpr: '#9BD474', synPunctuation: '#B8B3A4', synLink: '#68C7D4',
  // Jade Courtyard glue
  jgSelection: 'rgba(79,184,152,0.28)', jgGlassStroke: 'rgba(214,206,186,0.16)',
  jgGlassShadow: '0 14px 38px rgba(2,8,7,0.46), inset 0 1px 0 rgba(237,230,213,0.08)',
  jgGlassBlur: '14px',
  jgHeroEdge: 'linear-gradient(180deg, rgba(18,28,27,0.52) 0%, rgba(18,28,27,0.14) 60px, rgba(18,28,27,0) 132px, rgba(18,28,27,0) 62%, rgba(18,28,27,0.24) 78%, rgba(18,28,27,0.66) 91%, rgba(18,28,27,0.98) 99%, #121C1B 100%)',
  jgHeroVeil: 'radial-gradient(ellipse 62% 46% at 50% 46%, rgba(8,17,16,0.62) 0%, rgba(8,17,16,0.34) 44%, rgba(8,17,16,0) 100%)',
  jgChatEdge: 'linear-gradient(180deg, rgba(18,28,27,0.78) 0%, rgba(18,28,27,0.28) 62px, rgba(18,28,27,0) 134px)',
  jgSeatVeil: 'linear-gradient(180deg, rgba(18,28,27,0) 0px, rgba(18,28,27,0.60) 36px, rgba(18,28,27,0.72) 100%)',
}

const tokens = {}
const t = (name, key) => {
  if (!(key in L) || !(key in D)) throw new Error(`unknown palette key ${key} for ${name}`)
  tokens[name] = { light: L[key], dark: D[key] }
}
const raw = (name, light, dark) => { tokens[name] = { light, dark } }

// --- DSH semantic alias tokens -------------------------------------------
t('--dsw-alias-bg-base', 'bg')
t('--dsw-alias-bg-document-preview', 'bgPreview')
t('--dsw-alias-bg-document-selection', 'bgSelection')
t('--dsw-alias-label-document-preview', 'secondary')
t('--dsw-alias-bg-layer-1', 'card')
t('--dsw-alias-bg-layer-2', 'layer2')
t('--dsw-alias-bg-layer-3', 'cardHover')
t('--dsw-alias-bg-overlay', 'overlay')
t('--dsw-alias-bg-module-platform', 'modulePlatform')
t('--dsw-alias-bg-multi-select', 'multiSelect')
t('--dsw-alias-bg-skeleton', 'skeleton')
t('--dsw-alias-bg-mask-1', 'mask1')
t('--dsw-alias-bg-mask-2', 'mask2')
t('--dsw-alias-bg-mask-3', 'mask3')
t('--dsw-alias-bg-mask-drop', 'maskDrop')
t('--dsw-alias-appearance-selected-fill', 'accentSoft')
t('--dsw-alias-appearance-selected-border', 'accent')
t('--dsw-alias-card-fill', 'card')
t('--dsw-alias-card-fill-hover', 'cardHover')
t('--dsw-alias-card-tile-fill', 'cardTile')
t('--dsw-alias-interactive-bg-hover', 'interactiveHover')
t('--dsw-alias-interactive-bg-active', 'interactiveActive')
t('--dsw-alias-interactive-bg-hover-solid', 'interactiveHoverSolid')
t('--dsw-alias-interactive-bg-hover-accent', 'interactiveHoverAccent')
t('--dsw-alias-interactive-bg-hover-danger', 'interactiveHoverDanger')
t('--dsw-alias-border-l1', 'borderSoft')
t('--dsw-alias-border-l2-darkmode-thin', 'borderSoft')
t('--dsw-alias-border-l2', 'border')
t('--dsw-alias-border-l3', 'borderMid')
t('--dsw-alias-border-l4', 'borderStrong')
t('--dsw-alias-border-selected', 'accent')
t('--dsw-alias-brand-primary', 'accent')
t('--dsw-alias-brand-primary-invert', 'brandInvert')
t('--dsw-alias-brand-primary-new-colorprimary-new-color', 'accent')
t('--dsw-alias-brand-text', 'accent')
t('--dsw-alias-button-contrast-fill', 'buttonContrast')
t('--dsw-alias-button-elevated-fill', 'buttonElevated')
t('--dsw-alias-button-floating-fill', 'buttonFloating')
t('--dsw-alias-button-floating-hover', 'buttonFloatingHover')
t('--dsw-alias-button-ghost-active-border', 'ghostBorder')
t('--dsw-alias-button-ghost-active-fill', 'accentSoft')
t('--dsw-alias-button-ghost-active-hover', 'accentSoftHi')
t('--dsw-alias-button-ghost-active-border', 'ghostBorder')
t('--dsw-alias-button-info-fill', 'accent')
t('--dsw-alias-button-info-hover', 'accentHover')
t('--dsw-alias-button-primary-dimmed', 'buttonDim')
t('--dsw-alias-button-primary-fill', 'accent')
t('--dsw-alias-button-primary-hover', 'accentHover')
t('--dsw-alias-label-primary', 'fg')
t('--dsw-alias-label-primary-dimmed', 'labelPrimaryDimmed')
t('--dsw-alias-label-primary-foreground', 'labelPrimaryForeground')
t('--dsw-alias-label-primary-inverted', 'labelPrimaryInverted')
t('--dsw-alias-label-primary-bluish', 'labelPrimaryBluish')
t('--dsw-alias-label-on-color', 'labelOnColor')
t('--dsw-alias-label-secondary', 'secondary')
t('--dsw-alias-label-tertiary', 'tertiary')
t('--dsw-alias-label-caption', 'caption')
t('--dsw-alias-label-dimmed', 'dimmed')
t('--dsw-alias-label-shimmer', 'labelShimmer')
t('--dsw-alias-menu-icon', 'menuIcon')
t('--dsw-alias-link', 'link')
t('--dsw-alias-markdown-citation', 'citation')
t('--dsw-alias-markdown-code-block-banner', 'codeBanner')
t('--dsw-alias-markdown-code-block', 'codeBlock')
t('--dsw-alias-markdown-code-segment-selected', 'codeSegSel')
t('--dsw-alias-markdown-code-segment-unselected', 'codeSegUnsel')
t('--dsw-alias-markdown-inline-code', 'inlineCode')
t('--dsw-alias-markdown-placeholder', 'mdPlaceholder')
t('--dsw-alias-markdown-tag', 'mdTag')
t('--dsw-alias-turn-trigger-bg', 'codeBlock')
t('--dsw-alias-turn-trigger-bg-hover', 'interactiveHover')
t('--dsw-alias-state-business-primary', 'accent')
t('--dsw-alias-state-business-tertiary', 'businessTertiary')
t('--dsw-alias-state-error-primary', 'error')
t('--dsw-alias-state-error-secondary', 'errorSecondary')
t('--dsw-alias-state-idle-primary', 'idle')
t('--dsw-alias-state-success-primary', 'success')
t('--dsw-alias-state-success-secondary', 'successSecondary')
t('--dsw-alias-state-success-tertiary', 'successTertiary')
t('--dsw-alias-state-warn-label', 'warning')
t('--dsw-alias-state-warn-primary', 'warning')
t('--dsw-alias-state-warn-secondary', 'warnSecondary')
t('--dsw-alias-state-warn-tertiary', 'warnTertiary')
t('--dsw-alias-state-done-primary', 'stateDone')
t('--dsw-alias-code-diff-added', 'diffAdded')
t('--dsw-alias-code-diff-deleted', 'diffDeleted')
t('--dsw-alias-file-diff-added-bg', 'diffAddBg')
t('--dsw-alias-file-diff-added-gutter', 'diffAddGutter')
t('--dsw-alias-file-diff-added-marker', 'diffAddMarker')
t('--dsw-alias-file-diff-deleted-bg', 'diffDelBg')
t('--dsw-alias-file-diff-deleted-gutter', 'diffDelGutter')
t('--dsw-alias-file-diff-deleted-marker', 'diffDelMarker')
t('--dsw-alias-scrollbar-bg-l1', 'scrollBg1')
t('--dsw-alias-scrollbar-bg-l2', 'scrollBg2')
t('--dsw-alias-scrollbar-hover-l1', 'scrollHover1')
t('--dsw-alias-scrollbar-hover-l2', 'scrollHover2')
t('--dsw-alias-chart-messages', 'chartMessages')
t('--dsw-alias-chart-system', 'chartSystem')
t('--dsw-alias-chart-tools', 'chartTools')
t('--dsw-alias-hovercard-bg', 'hovercardBg')
t('--dsw-alias-hovercard-label-primary', 'hovercardPrimary')
t('--dsw-alias-hovercard-label-secondary', 'hovercardSecondary')
t('--dsw-alias-hovercard-label-tertiary', 'hovercardTertiary')
t('--dsw-alias-hovercard-state-done', 'hovercardDone')
t('--dsw-alias-hovercard-state-error', 'hovercardError')
t('--dsw-alias-json-tree-hover', 'jsonHover')
t('--dsw-alias-json-tree-icon', 'jsonIcon')
t('--dsw-alias-json-tree-keyword', 'jsonKeyword')
t('--dsw-alias-json-tree-number', 'jsonNumber')
t('--dsw-alias-json-tree-property', 'jsonProperty')
t('--dsw-alias-json-tree-punctuation', 'jsonPunctuation')
t('--dsw-alias-json-tree-string', 'jsonString')
t('--dsw-alias-switch-thumb', 'switchThumb')
t('--dsw-alias-toast-action', 'toastAction')
t('--dsw-alias-toast-bg', 'toastBg')
t('--dsw-alias-toast-label', 'toastLabel')
t('--dsw-alias-tooltip-bg', 'tooltipBg')
t('--dsw-alias-tooltip-key-bg', 'tooltipKeyBg')
t('--dsw-alias-tooltip-label', 'tooltipLabel')
t('--dsw-alias-trajectory-accent', 'trajectoryAccent')

// --- DSH specific tokens ---------------------------------------------------
t('--dsw-specific-sidebar-fill', 'panel')
t('--dsw-specific-sidebar-nav-item-active', 'sidebarNav')
t('--dsw-specific-sidebar-nav-item-active-accent', 'sidebarNavAccent')
t('--dsw-specific-sidebar-right-flash', 'sidebarRightFlash')
t('--dsw-specific-input-major', 'input')
t('--dsw-specific-login-input', 'loginInput')
t('--dsw-specific-menu', 'menuSurface')
t('--dsw-alias-menu-group-header-fill', 'menuHeader')
t('--dsw-menu-surface-fill', 'menuSurface')
t('--dsw-specific-selector', 'selector')
t('--dsw-specific-tip', 'tip')
t('--dsw-specific-bubble', 'bubble')
t('--dsw-specific-bubble-highlight', 'bubbleHi')
t('--dsw-specific-guide-hero', 'guideHero')
t('--dsw-specific-sidebar-right-flash', 'sidebarRightFlash')

// --- Shiki css-variables theme --------------------------------------------
t('--shiki-foreground', 'fg')
t('--shiki-background', 'codeBlock')
t('--shiki-token-constant', 'synConstant')
t('--shiki-token-string', 'synString')
t('--shiki-token-comment', 'synComment')
t('--shiki-token-keyword', 'synKeyword')
t('--shiki-token-parameter', 'synParameter')
t('--shiki-token-function', 'synFunction')
t('--shiki-token-string-expression', 'synStringExpr')
t('--shiki-token-punctuation', 'synPunctuation')
t('--shiki-token-link', 'synLink')

// --- Focus ring & Jade Courtyard private tokens ----------------------------
t('--dsw-focus-ring-color', 'focusRing')
t('--jg-bg', 'bg')
t('--jg-fg', 'fg')
t('--jg-accent', 'accent')
t('--jg-accent-fg', 'accentFg')
t('--jg-code', 'code')
t('--jg-selection', 'jgSelection')
t('--jg-glass-stroke', 'jgGlassStroke')
t('--jg-glass-shadow', 'jgGlassShadow')
t('--jg-glass-blur', 'jgGlassBlur')
t('--jg-hero-edge', 'jgHeroEdge')
t('--jg-hero-veil', 'jgHeroVeil')
t('--jg-chat-edge', 'jgChatEdge')
t('--jg-seat-veil', 'jgSeatVeil')
raw('--jg-wallpaper-home', `url("${assetRef['home-light']}")`, `url("${assetRef['home-dark']}")`)
raw('--jg-wallpaper-chat', `url("${assetRef['chat-light']}")`, `url("${assetRef['chat-dark']}")`)

// ---------------------------------------------------------------------------
// 3. Optional sanity check: every --dsw-* override should be a token that the
//    shipped ui-theme token sheet actually defines (or a known custom hook).
//    When run outside the app, the check is skipped silently.
// ---------------------------------------------------------------------------
try {
  const designPlatform = [
    process.env.DSH_DESIGN_PLATFORM_FALLBACK,
    process.env.DSH_INSTALL_DIR && join(process.env.DSH_INSTALL_DIR, '..', 'dsh-client-ui-theme', 'src', 'styles', 'design-platform.css'),
    join(root, 'node_modules', '@deepseek-ai', 'dsh-client-ui-theme', 'src', 'styles', 'design-platform.css'),
  ].filter(Boolean).find(path => existsSync(path))
  if (designPlatform === undefined) throw new Error('ui-theme token sheet not found; skipping reference check')
  const cssTokens = readFileSync(designPlatform, 'utf8')
  const known = new Set([...cssTokens.matchAll(/(--dsw-[a-z0-9-]+)\s*:/g)].map(m => m[1]))
  known.add('--dsw-focus-ring-color')
  const unknown = Object.keys(tokens).filter(n => n.startsWith('--dsw-') && !known.has(n))
  if (unknown.length > 0) console.warn('[warn] overrides not defined by ui-theme:', unknown.join(', '))
  else console.log(`[ok] all ${Object.keys(tokens).filter(n => n.startsWith('--dsw-')).length} --dsw-* overrides exist in design-platform.css`)
} catch { /* not on the app host: skip the reference check */ }

// ---------------------------------------------------------------------------
// 4. Emit client.js
// ---------------------------------------------------------------------------
const css = readFileSync(join(root, 'src', 'theme.css'), 'utf8')
const client = `window.__ModuleLoader__.load({
  id: ${JSON.stringify(pkg.name)},
  factory() {
    'use strict';
    // Generated by build.mjs — edit src/theme.css or the palette there, then rebuild.
    const STYLESHEET = ${JSON.stringify(css)};
    const TOKENS = ${JSON.stringify(tokens, null, 2)};
    const LAYER = ${JSON.stringify(pkg.name)};
    return {
      inject: ['theme'],
      apply(ctx) {
        ctx.effect(() => {
          const style = document.createElement('style');
          style.dataset.dshJiangnanGardenTheme = '';
          style.textContent = STYLESHEET;
          document.head.appendChild(style);
          return () => { style.remove(); };
        }, 'jiangnan-garden-theme: stylesheet');
        ctx.effect(() => ctx.theme.overrideTokens(LAYER, TOKENS), 'jiangnan-garden-theme: token layer');
      },
    };
  },
});
`
writeFileSync(join(root, 'client.js'), client)
console.log(`[ok] client.js ${Buffer.byteLength(client)} bytes, ${Object.keys(tokens).length} tokens`)
console.log('[ok] assets', WALLPAPERS.map(n => `${n} -> ${assetRef[n]}`).join(' | '))
