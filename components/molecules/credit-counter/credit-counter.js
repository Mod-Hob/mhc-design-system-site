import {LitElement,html,nothing} from "lit";
import "../../atoms/icon/icon.js";
import { styleUrl } from "../../styles.js";

export class PWCreditCounter extends LitElement {
    static properties={theme:{type:String,reflect:true},state:{type:String,reflect:true},size:{type:String,reflect:true},value:{type:Number}};
    constructor(){super();this.theme="light";this.state="purchased";this.size="regular";this.value=0;}

    render(){return html`<link rel="stylesheet" href=${styleUrl("molecules/credit-counter", new URL("./credit-counter.css", import.meta.url))}><span class="counter">${this.state==="unlimited"?html`<pw-icon name="user/Unlimited.svg" color="currentColor" label="Unlimited" size="medium"></pw-icon>`:html`<span class="amount">${this.state==="empty"?0:this.value}</span>`}<small>${this.state==="unlimited"?"Credit":"Credits"}</small></span>`;}
}
customElements.define("pw-credit-counter",PWCreditCounter);
