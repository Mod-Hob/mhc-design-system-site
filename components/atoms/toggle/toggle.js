import {html,nothing} from "lit";
import {PWChoice} from "../choice/choice.js";
import {installStylesheet} from "../native-control/styles.js";
export class PWToggle extends PWChoice {
    static inputType="checkbox";
    connectedCallback(){
        super.connectedCallback();installStylesheet(this,new URL("./toggle.css",import.meta.url).href);
    }
    render(){return html`<label class="pw-toggle">
        <input class="pw-choice__input pw-toggle__input" type="checkbox" role="switch" name=${this.name||nothing}
            value=${this.value} form=${this.formId||nothing} ?checked=${this.defaultChecked} ?disabled=${this.disabled} ?required=${this.required}
            aria-label=${this.accessibleName||(!this.label?"Toggle":nothing)}>
        <span class="pw-toggle__track" aria-hidden="true"></span>
        ${this.label?html`<span>${this.label}</span>`:nothing}
    </label>`;}
}
customElements.define("pw-toggle",PWToggle);
