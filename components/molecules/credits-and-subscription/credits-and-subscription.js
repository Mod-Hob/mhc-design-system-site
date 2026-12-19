import {LitElement,html,nothing} from "lit";
import "../../atoms/text-field/text-field.js";
import { styleUrl } from "../../styles.js";

export class PWCreditsAndSubscription extends LitElement {
    static properties={theme:{type:String,reflect:true},value:{type:String},options:{type:Array},label:{type:String},note:{type:String}};
    constructor(){super();this.theme="light";this.value="starter";this.options=[{"value":"starter","label":"Curious Starter"}];this.label="Your Tier unlocked:";this.note="For more Plot Patterns consider an upgrade";}
    choose(value){this.value=value;this.dispatchEvent(new CustomEvent("change",{detail:{value},bubbles:true,composed:true}));}
    render(){return html`<link rel="stylesheet" href=${styleUrl("molecules/credits-and-subscription", new URL("./credits-and-subscription.css", import.meta.url))}><section><div class="tier"><span>${this.label}</span><pw-text-field type="select" variant="subscription" aria-label=${this.label} .options=${this.options} .value=${this.value} @change=${e=>{e.stopPropagation();this.choose(e.currentTarget.value);}}></pw-text-field></div><p>${this.note}</p></section>`;}
}
customElements.define("pw-credits-and-subscription",PWCreditsAndSubscription);
