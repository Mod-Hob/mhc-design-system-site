import {html,nothing} from "lit";
import {PWChoice} from "../../atoms/choice/choice.js";
import {installStylesheet} from "../../atoms/native-control/styles.js";
import "../../atoms/icon/icon.js";
import { styleUrl } from "../../styles.js";
export class PWRadioCard extends PWChoice{
    static inputType="radio";
    static properties={description:{type:String},tone:{type:String,reflect:true},icon:{type:String}};
    constructor(){super();this.description="";this.tone="default";this.icon="status/Check.svg";}
    connectedCallback(){super.connectedCallback();installStylesheet(this,styleUrl("molecules/radio-card", new URL("./radio-card.css", import.meta.url)));}
    render(){return html`<label class="radio-card"><span class="radio-card__icon"><pw-icon name=${this.icon} color="var(--color-secondary)"></pw-icon></span><span class="radio-card__copy"><strong>${this.label}</strong><span>${this.description}</span></span><input class="pw-choice__input" type="radio" name=${this.name||nothing} value=${this.value} form=${this.formId||nothing} ?checked=${this.defaultChecked} ?disabled=${this.disabled} ?required=${this.required} aria-label=${this.accessibleName||this.label||"Option"}></label>`;}
}
customElements.define("pw-radio-card",PWRadioCard);
