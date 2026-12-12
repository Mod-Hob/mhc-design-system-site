import {LitElement,html,nothing} from "lit";
import "../../atoms/list-item/list-item.js";

export class PWFeatureBenefitList extends LitElement {
    static properties={theme:{type:String,reflect:true},items:{type:Array}};
    constructor(){super();this.theme="light";this.items=[];}

    render(){return html`<link rel="stylesheet" href=${new URL("./feature-benefit-list.css", import.meta.url).href}><ul>${this.items.map(item=>html`<li><pw-list-item .theme=${this.theme} icon="status/Check.svg">${item}</pw-list-item></li>`)}</ul>`;}
}
customElements.define("pw-feature-benefit-list",PWFeatureBenefitList);
