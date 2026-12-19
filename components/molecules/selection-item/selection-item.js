import {html,nothing} from "lit";
import {PWChoice} from "../../atoms/choice/choice.js";
import {installStylesheet} from "../../atoms/native-control/styles.js";
import "../../atoms/icon/icon.js";
import { styleUrl } from "../../styles.js";
// Molecule: PlayerSelectionItem (Figma Molecules page). A peach row with an icon, a label and a
// "Select" button look. A native radio does the work, so groups, forms and keyboards behave natively.
// The chosen row takes the gold "hover" fill and reads "Selected".
export class PWSelectionItem extends PWChoice {
    static inputType="radio";
    static properties={icon:{type:String},description:{type:String},actionLabel:{type:String,attribute:"action-label"},selectedLabel:{type:String,attribute:"selected-label"}};
    constructor(){super();this.icon="";this.description="";this.actionLabel="Select";this.selectedLabel="Selected";}
    connectedCallback(){super.connectedCallback();installStylesheet(this,styleUrl("molecules/selection-item", new URL("./selection-item.css", import.meta.url)));}
    render(){return html`<label class="pw-selection-item">
        <input class="pw-choice__input pw-selection-item__input" type="radio" name=${this.name||nothing} value=${this.value} form=${this.formId||nothing}
            ?checked=${this.defaultChecked} ?disabled=${this.disabled} ?required=${this.required} aria-label=${this.accessibleName||nothing}>
        ${this.icon?html`<pw-icon class="pw-selection-item__icon" name=${this.icon} size="medium" color="currentColor"></pw-icon>`:nothing}
        <span class="pw-selection-item__copy"><span class="pw-selection-item__label">${this.label}</span>${this.description?html`<span class="pw-selection-item__description">${this.description}</span>`:nothing}</span>
        <span class="pw-selection-item__action" aria-hidden="true"><span class="when-off">${this.actionLabel}</span><span class="when-on">${this.selectedLabel}</span></span>
    </label>`;}
}
customElements.define("pw-selection-item",PWSelectionItem);
