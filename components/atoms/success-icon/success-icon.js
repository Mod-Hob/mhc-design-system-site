import { LitElement, html, nothing } from "lit";
import "../icon/icon.js";
export class PWSuccessIcon extends LitElement {
    static properties = { label:{type:String} };
    constructor() { super(); this.label=""; }

    render() { return html`<link rel="stylesheet" href=${new URL("./success-icon.css", import.meta.url).href}><pw-icon name="navigation/SuccessIcon.svg" mode="original" size="xlarge" label=${this.label}></pw-icon>`; }
}
customElements.define("pw-success-icon", PWSuccessIcon);
