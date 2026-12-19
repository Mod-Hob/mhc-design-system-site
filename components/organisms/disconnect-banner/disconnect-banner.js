import { LitElement, html } from "lit";
import "../../atoms/icon/icon.js";
import "../../atoms/button/button.js";
import { styleUrl } from "../../styles.js";

// Figma Organisms > Banners & Overlays > DisconnectBanner (4900:23689). The message goes in the default slot.
// Fires "retry".
export class PWDisconnectBanner extends LitElement {
    static properties = { retryLabel:{type:String,attribute:"retry-label"}, busy:{type:Boolean,reflect:true} };
    constructor(){ super(); this.retryLabel="Retry"; this.busy=false; }
    render(){ return html`<link rel="stylesheet" href=${styleUrl("organisms/disconnect-banner", new URL("./disconnect-banner.css", import.meta.url))}>
        <div class="bar" role="alert">
            <pw-icon name="status/Info.svg" color="var(--color-secondary)"></pw-icon>
            <p><slot></slot></p>
            <pw-button size="small" ?disabled=${this.busy} @click=${()=>this.dispatchEvent(new CustomEvent("retry",{bubbles:true,composed:true}))}>${this.retryLabel}</pw-button>
        </div>`; }
}
customElements.define("pw-disconnect-banner", PWDisconnectBanner);
