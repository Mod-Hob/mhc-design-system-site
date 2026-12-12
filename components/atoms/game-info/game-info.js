import { LitElement, html, nothing } from "lit";
import "../icon/icon.js";
export class PWGameInfo extends LitElement {
    static properties = { icon:{type:String} };
    constructor() { super(); this.icon=""; }

    render() { return html`<link rel="stylesheet" href=${new URL("./game-info.css", import.meta.url).href}><span class="game">${this.icon?html`<pw-icon name=${this.icon} color="var(--color-text-primary)"></pw-icon>`:nothing}<slot></slot></span>`; }
}
customElements.define("pw-game-info", PWGameInfo);
