import {html,nothing} from "lit";
import {PWChoice} from "../choice/choice.js";
export class PWToggle extends PWChoice {
    static inputType="checkbox";
    connectedCallback(){
        super.connectedCallback();const href=new URL("./toggle.css",import.meta.url).href;
        if(!Array.from(this.ownerDocument.querySelectorAll('link[rel="stylesheet"]')).some(l=>l.href===href)){
            const link=this.ownerDocument.createElement("link");link.rel="stylesheet";link.href=href;this.ownerDocument.head.append(link);
        }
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
