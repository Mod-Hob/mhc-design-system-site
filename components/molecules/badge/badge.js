import {LitElement,html,nothing} from "lit";
import "../../atoms/icon/icon.js";
import { styleUrl } from "../../styles.js";

export class PWBadge extends LitElement {
    static properties={theme:{type:String,reflect:true},caption:{type:String},src:{type:String},alt:{type:String},_failed:{state:true}};
    constructor(){super();this.theme="light";this.caption="Badge Name";this.src="";this.alt="";this._failed=false;}
    willUpdate(changed){if(changed.has("src"))this._failed=false;}
    render(){return html`<link rel="stylesheet" href=${styleUrl("molecules/badge", new URL("./badge.css", import.meta.url))}><figure><div class="art">${this.src&&!this._failed?html`<img src=${this.src} alt=${this.alt} @error=${()=>this._failed=true}>`:html`<pw-icon name="story/Star.svg" size="xlarge" color="var(--color-accent)" label="Placeholder badge"></pw-icon>`}</div><figcaption>${this.caption}</figcaption></figure>`;}
}
customElements.define("pw-badge",PWBadge);
