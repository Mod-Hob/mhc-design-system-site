import { LitElement, html } from "lit";
import { styleUrl } from "../../styles.js";

// Original artwork identifiers and intrinsic SVG dimensions.
const characterSizes = {
    small: { light: [206, 145], dark: [206, 145] },
    large: { light: [304, 214], dark: [304, 214] }
};
const assets = {
    regular: { file: "pnp", label: "Play & Ponder", sizes: {
        large: { light: [408, 325], dark: [410, 325] }
    } },
    matt: { file: "pnp01", label: "Play & Ponder — Matt", sizes: characterSizes },
    maryam: { file: "pnp02", label: "Play & Ponder — Maryam", sizes: characterSizes },
    emily: { file: "pnp03", label: "Play & Ponder — Emily", sizes: characterSizes }
};
export class PWPnpLogo extends LitElement {
    static properties = {
        variant: { type: String, reflect: true },
        size: { type: String, reflect: true },
        theme: { type: String, reflect: true },
        href: { type: String },
        alt: { type: String },
        width: { type: String }
    };
    constructor() {
        super();
        this.variant = "regular";
        this.size = "large";
        this.theme = "light";
        this.href = "";
        this.alt = null;
        this.width = "";
    }
    // theme="auto": the artwork for the page's own background, which a visitor can change (themes/theme.js).
    get shade() { return this.theme !== "auto" ? this.theme : (document.documentElement.dataset.theme || "").startsWith("dark") ? "dark" : "light"; }
    connectedCallback() {
        super.connectedCallback();
        this.watch ||= new MutationObserver(() => { if (this.theme === "auto") this.requestUpdate(); });
        this.watch.observe(document.documentElement, { attributeFilter: ["data-theme"] });
    }
    disconnectedCallback() { super.disconnectedCallback(); this.watch?.disconnect(); }
    get asset() {
        const variant = Object.hasOwn(assets, this.variant) ? this.variant : "regular";
        const entry = assets[variant];
        const requestedSize = this.size === "small" ? "small" : "large";
        const size = Object.hasOwn(entry.sizes, requestedSize) ? requestedSize : "large";
        const theme = this.shade === "dark" ? "dark" : "light";
        const [width, height] = entry.sizes[size][theme];
        return {
            variant, size, theme, width, height, label: entry.label,
            src: new URL(`../../../images/logos/logo-${entry.file}-${theme}-${size}.svg`, import.meta.url).href
        };
    }
    updated() {
        const width = this.width?.trim();
        const cssWidth = width && /^\d+(?:\.\d+)?$/.test(width) ? width + "px" : width;
        if (cssWidth && CSS.supports("width", cssWidth)) {
            this.style.setProperty("--pnp-logo-custom-width", cssWidth);
        } else {
            this.style.removeProperty("--pnp-logo-custom-width");
        }
    }
    render() {
        const asset = this.asset;
        const alt = this.href && !this.alt ? asset.label : this.alt ?? asset.label;
        const image = html`<img class="logo__image" src=${asset.src}
            width=${asset.width} height=${asset.height} alt=${alt}>`;
        return html`<link rel="stylesheet" href=${styleUrl("atoms/pnp-logo", new URL("./pnp-logo.css", import.meta.url))}>
            ${this.href ? html`<a class="logo__link" href=${this.href}>${image}</a>` : image}`;
    }
}
customElements.define("pw-pnp-logo", PWPnpLogo);
