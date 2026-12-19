import { LitElement, html } from "lit";
import "../../atoms/icon/icon.js";
import "../../atoms/button/button.js";
import { styleUrl } from "../../styles.js";

// Figma Organisms > Banners & Overlays > CookieConsentBanner (4900:23677). The message goes in the default slot.
// Fires "accept" (Accept All) and "manage" (Manage Preferences).
export class PWCookieBanner extends LitElement {
    static properties = { acceptLabel:{type:String,attribute:"accept-label"}, manageLabel:{type:String,attribute:"manage-label"},
        privacyLabel:{type:String,attribute:"privacy-label"}, privacyHref:{type:String,attribute:"privacy-href"},
        cookieLabel:{type:String,attribute:"cookie-label"}, cookieHref:{type:String,attribute:"cookie-href"}, label:{type:String} };
    constructor(){ super(); this.acceptLabel="Accept All"; this.manageLabel="Manage Preferences"; this.privacyLabel="Privacy Policy"; this.privacyHref="#";
        this.cookieLabel="Cookie Policy"; this.cookieHref="#"; this.label="Cookies"; }
    fire(name){ this.dispatchEvent(new CustomEvent(name,{bubbles:true,composed:true})); }
    render(){ return html`<link rel="stylesheet" href=${styleUrl("organisms/cookie-banner", new URL("./cookie-banner.css", import.meta.url))}>
        <section aria-label=${this.label}>
            <pw-icon name="story/PlayingCards.svg" size="large" color="var(--color-secondary)"></pw-icon>
            <div class="copy"><p><slot></slot></p>
                <p class="links"><a href=${this.privacyHref}>${this.privacyLabel}</a><span aria-hidden="true">•</span><a href=${this.cookieHref}>${this.cookieLabel}</a></p></div>
            <div class="actions">
                <pw-button variant="secondary" size="small" @click=${()=>this.fire("accept")}>${this.acceptLabel}</pw-button>
                <pw-button size="small" @click=${()=>this.fire("manage")}>${this.manageLabel}</pw-button>
            </div>
        </section>`; }
}
customElements.define("pw-cookie-banner", PWCookieBanner);
