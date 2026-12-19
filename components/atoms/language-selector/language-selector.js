import {html,nothing} from "lit";
import {PWNativeControl} from "../native-control/native-control.js";
import "../icon/icon.js";
import { styleUrl } from "../../styles.js";
export class PWLanguageSelector extends PWNativeControl {
    static stylesheet=styleUrl("atoms/language-selector", new URL("./language-selector.css", import.meta.url));
    static properties={options:{type:Array}};
    constructor(){super();this.defaultValue="en";this.options=[{value:"en",label:"EN"},{value:"fr",label:"FR"},{value:"de",label:"DE"}];}
    updated(changed){
        if(changed.has("options")&&!changed.has("defaultValue")&&this.control&&!this.control.value)this.control.value=this.defaultValue;
        super.updated(changed);
    }
    render(){return html`<label class="pw-language-selector">
        <pw-icon name="setting/Language.svg" size="medium" color="currentColor"></pw-icon>
        <select class="pw-native-control" name=${this.name||nothing} form=${this.formId||nothing}
            ?disabled=${this.disabled} ?required=${this.required} aria-label=${this.accessibleName||this.label||"Language"}>
            ${(Array.isArray(this.options)?this.options:[]).map(o=>html`<option value=${o.value} ?selected=${String(o.value)===this.defaultValue}>${o.label}</option>`)}
        </select>
        <pw-icon class="pw-language-chevron" name="navigation/KeyboardArrowDown.svg" size="small" color="currentColor"></pw-icon>
    </label>`;}
}
customElements.define("pw-language-selector",PWLanguageSelector);
