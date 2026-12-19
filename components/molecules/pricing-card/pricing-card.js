import {LitElement,html,nothing} from "lit";
import "../../atoms/divider/divider.js";
import { styleUrl } from "../../styles.js";

export class PWPricingCard extends LitElement {
    static properties={theme:{type:String,reflect:true},tier:{type:String,reflect:true},title:{type:String},price:{type:String},period:{type:String},note:{type:String},features:{type:Array}};
    constructor(){super();this.theme="light";this.tier="free";this.title="";this.price="";this.period="";this.note="";this.features=[];}

    render(){return html`<link rel="stylesheet" href=${styleUrl("molecules/pricing-card", new URL("./pricing-card.css", import.meta.url))}><article><h2>${this.title}</h2><p class="price"><strong>${this.price}</strong><span>${this.period}</span></p>${this.note?html`<p>${this.note}</p>`:nothing}<pw-divider variant="secondary" size="small" decorative></pw-divider><ul>${this.features.map(f=>html`<li>${f}</li>`)}</ul></article>`;}
}
customElements.define("pw-pricing-card",PWPricingCard);
