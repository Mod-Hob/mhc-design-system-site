import {LitElement,html,nothing} from "lit";
import { styleUrl } from "../../styles.js";

export class PWViewOptions extends LitElement {
    static properties={theme:{type:String,reflect:true},value:{type:String},options:{type:Array},disabled:{type:Boolean,reflect:true}};
    constructor(){super();this.theme="light";this.value="cards";this.options=[{"value":"cards","label":"Cards"},{"value":"row","label":"Row"}];this.disabled=false;}
    choose(value){this.value=value;this.dispatchEvent(new CustomEvent("change",{detail:{value},bubbles:true,composed:true}));}
    render(){return html`<link rel="stylesheet" href=${styleUrl("molecules/view-options", new URL("./view-options.css", import.meta.url))}><div class="views" role="group" aria-label="View options">${this.options.map(o=>html`<label><input type="radio" name="view" value=${o.value} .checked=${this.value===o.value} ?disabled=${this.disabled||o.disabled} @change=${()=>this.choose(o.value)}><span>${o.label}</span></label>`)}</div>`;}
}
customElements.define("pw-view-options",PWViewOptions);
