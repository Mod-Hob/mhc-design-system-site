import {LitElement,html,nothing} from "lit";
import "../../atoms/icon/icon.js";
import { styleUrl } from "../../styles.js";

export class PWWarningBanner extends LitElement {
    static properties={theme:{type:String,reflect:true},label:{type:String}};
    constructor(){super();this.theme="light";this.label="WARNING:";}

    render(){return html`<link rel="stylesheet" href=${styleUrl("molecules/warning-banner", new URL("./warning-banner.css", import.meta.url))}><aside aria-label="Warning"><pw-icon name="status/Info.svg" size="large" color="var(--color-secondary)"></pw-icon><p><strong>${this.label}</strong> <slot></slot></p></aside>`;}
}
customElements.define("pw-warning-banner",PWWarningBanner);
