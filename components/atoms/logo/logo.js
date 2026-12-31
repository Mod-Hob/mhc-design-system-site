import { LitElement, html } from "lit";
import { styleUrl } from "../../styles.js";

// The game's name comes from <html data-brand> (set from BRAND_NAME), so a rebrand needs no change here.
const brandName = () => document.documentElement.dataset.brand || "PlotWeaver";

// Dimensions are the intrinsic dimensions of the original SVG brand assets.
const assets = {
    "bug": {
        "small": {
            "light": [
                48,
                48
            ],
            "dark": [
                48,
                48
            ]
        },
        "large": {
            "light": [
                96,
                96
            ],
            "dark": [
                96,
                96
            ]
        }
    },
    "stacked": {
        "small": {
            "light": [
                277,
                123
            ],
            "dark": [
                278,
                126
            ]
        }
    },
    "wordmark": {
        "small": {
            "light": [
                250,
                43
            ],
            "dark": [
                250,
                43
            ]
        },
        "large": {
            "light": [
                555,
                94
            ],
            "dark": [
                555,
                94
            ]
        }
    }
};

// A brand's own logos. The page lists them, and any variant it doesn't list keeps the artwork above:
//   <script type="application/json" id="brand-logos">
//     {"wordmark-light": {"src": "/static/brand/logos/wordmark-light.svg", "width": 250, "height": 43}}
//   </script>
// "light" is the logo for light backgrounds. With only one of the two, both use it, so two brands never mix.
function ownLogo(variant, theme) {
    const list = document.getElementById("brand-logos");
    if (!list) return null;
    try {
        const all = JSON.parse(list.textContent) || {};
        const own = all[`${variant}-${theme}`] || all[`${variant}-${theme === "dark" ? "light" : "dark"}`];
        return own?.src ? { width: own.width, height: own.height, src: new URL(own.src, document.baseURI).href } : null;
    } catch (error) { console.warn("brand-logos is not valid JSON, so the logos stay as they are.", error); return null; }
}

// brand="modhob": the cooperative's own logo. The colour artwork is for light backgrounds, the white one for dark.
const modhob = { "horizontal": [371, 134], "semi-horizontal": [305, 133], "vertical": [164, 213] };

export class PWLogo extends LitElement {
    static properties = {
        brand: { type: String, reflect: true },
        variant: { type: String, reflect: true },
        size: { type: String, reflect: true },
        theme: { type: String, reflect: true },
        href: { type: String },
        alt: { type: String },
        width: { type: String }
    };
    constructor() {
        super();
        this.brand = "";
        this.variant = "wordmark";
        this.size = "small";
        this.theme = "light";
        this.href = "";
        this.width = "";
    }
    get brandName() { return this.brand === "modhob" ? "Mod Hob Cooperative" : brandName(); }
    // theme="auto": the artwork for the page's own background, which a visitor can change (themes/theme.js).
    get shade() { return this.theme !== "auto" ? this.theme : (document.documentElement.dataset.theme || "").startsWith("dark") ? "dark" : "light"; }
    connectedCallback() {
        super.connectedCallback();
        this.watch ||= new MutationObserver(() => { if (this.theme === "auto") this.requestUpdate(); });
        this.watch.observe(document.documentElement, { attributeFilter: ["data-theme"] });
    }
    disconnectedCallback() { super.disconnectedCallback(); this.watch?.disconnect(); }
    get asset() {
        if (this.brand === "modhob") {
            const variant = Object.hasOwn(modhob, this.variant) ? this.variant : "horizontal";
            const [width, height] = modhob[variant];
            return { width, height, src: new URL(`../../../images/logos/mhc-logo-${variant}${this.shade === "dark" ? "-white" : ""}.svg`, import.meta.url).href };
        }
        const variant = Object.hasOwn(assets, this.variant) ? this.variant : "wordmark";
        const requestedSize = this.size === "large" ? "large" : "small";
        const theme = this.shade === "dark" ? "dark" : "light";
        // Stacked has only small source artwork. Never request a nonexistent SVG.
        const size = Object.hasOwn(assets[variant], requestedSize) ? requestedSize : "small";
        const own = ownLogo(variant, theme);
        if (own) return own;
        const [width, height] = assets[variant][size][theme];
        return { variant, size, theme, width, height,
            src: new URL(`../../../images/logos/logo-${variant}-${theme}-${size}.svg`, import.meta.url).href };
    }
    updated() {
        const width = this.width?.trim() || (this.brand === "modhob" ? String(this.asset.width) : "");
        const cssWidth = width && /^\d+(?:\.\d+)?$/.test(width) ? width + "px" : width;
        if (cssWidth && CSS.supports("width", cssWidth)) {
            this.style.setProperty("--logo-custom-width", cssWidth);
        } else {
            this.style.removeProperty("--logo-custom-width");
        }
    }
    render() {
        const asset = this.asset;
        const image = html`<img class="logo__image" src=${asset.src}
            width=${asset.width} height=${asset.height}
            alt=${this.href && !this.alt ? this.brandName : this.alt ?? this.brandName}>`;
        return html`<link rel="stylesheet" href=${styleUrl("atoms/logo", new URL("./logo.css", import.meta.url))}>
            ${this.href ? html`<a class="logo__link" href=${this.href}>${image}</a>` : image}`;
    }
}
customElements.define("pw-logo", PWLogo);
