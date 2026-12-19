import {LitElement,html,nothing} from "lit";
import "../../atoms/image-thumbnail/image-thumbnail.js";
import { styleUrl } from "../../styles.js";

export class PWBadgeCard extends LitElement {
    static properties={theme:{type:String,reflect:true},caption:{type:String},src:{type:String},alt:{type:String}};
    constructor(){super();this.theme="light";this.caption="Badge Name";this.src="";this.alt="";}

    render(){return html`<link rel="stylesheet" href=${styleUrl("molecules/badge-card", new URL("./badge-card.css", import.meta.url))}><figure><pw-image-thumbnail .src=${this.src} .alt=${this.alt}></pw-image-thumbnail><figcaption>${this.caption}</figcaption></figure>`;}
}
customElements.define("pw-badge-card",PWBadgeCard);
