import { LitElement, html, nothing } from "lit";
import "../icon/icon.js";
import { styleUrl } from "../../styles.js";
export class PWAboutCard extends LitElement {
    static properties = { src:{type:String},alt:{type:String},theme:{type:String,reflect:true},_failed:{state:true} };
    constructor() { super(); this.src="";this.alt="";this.theme="light";this._failed=false; }
    willUpdate(changed) { if(changed.has("src")) this._failed=false; }
    render() { return html`<link rel="stylesheet" href=${styleUrl("atoms/about-card", new URL("./about-card.css", import.meta.url))}><figure><div class="media">${this.src&&!this._failed?html`<img src=${this.src} alt=${this.alt||""} @error=${()=>{this._failed=true;}}>`:html`<pw-icon name="media/Image.svg" label=${this.alt||"No image"} size="large"></pw-icon>`}</div><figcaption><slot></slot></figcaption></figure>`; }
}
customElements.define("pw-about-card", PWAboutCard);
