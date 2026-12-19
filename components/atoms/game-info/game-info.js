import { LitElement, html, nothing } from "lit";
import "../icon/icon.js";
import { styleUrl } from "../../styles.js";
export class PWGameInfo extends LitElement {
    static properties = { icon:{type:String} };
    constructor() { super(); this.icon=""; }

    render() { return html`<link rel="stylesheet" href=${styleUrl("atoms/game-info", new URL("./game-info.css", import.meta.url))}><span class="game">${this.icon?html`<pw-icon name=${this.icon} color="var(--color-text-primary)"></pw-icon>`:nothing}<slot></slot></span>`; }
}
customElements.define("pw-game-info", PWGameInfo);
