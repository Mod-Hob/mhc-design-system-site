import { LitElement, html, nothing } from "lit";
import "../icon/icon.js";
import { styleUrl } from "../../styles.js";
export class PWListItem extends LitElement {
    static properties = { icon:{type:String},theme:{type:String,reflect:true} };
    constructor() { super(); this.icon="status/Check.svg";this.theme="light"; }

    render() { return html`<link rel="stylesheet" href=${styleUrl("atoms/list-item", new URL("./list-item.css", import.meta.url))}><span class="item">${this.icon?html`<pw-icon name=${this.icon} color="var(--color-accent)"></pw-icon>`:nothing}<span><slot></slot></span></span>`; }
}
customElements.define("pw-list-item", PWListItem);
