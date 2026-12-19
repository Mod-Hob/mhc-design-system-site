import {html,nothing} from "lit";
import {PWNativeControl} from "../native-control/native-control.js";
import { styleUrl } from "../../styles.js";
export class PWColorPicker extends PWNativeControl {
    static stylesheet=styleUrl("atoms/color-picker", new URL("./color-picker.css", import.meta.url));
    constructor(){super();this.defaultValue="#993854";}
    sync(){const c=this.control;if(!c)return;const swatch=this.querySelector(".pw-color-swatch"),text=this.querySelector(".pw-color-value");if(swatch)swatch.style.backgroundColor=c.value;if(text)text.textContent=c.value.toUpperCase();}
    render(){return html`<label class="pw-color-picker">
        <span class="pw-color-swatch" aria-hidden="true"></span><span class="pw-color-value" aria-hidden="true"></span>
        <input class="pw-native-control" type="color" name=${this.name||nothing} form=${this.formId||nothing} value=${this.defaultValue}
            ?disabled=${this.disabled} aria-label=${this.accessibleName||this.label||"Choose colour"} @input=${()=>this.sync()} @change=${()=>this.sync()}>
    </label>`;}
}
customElements.define("pw-color-picker",PWColorPicker);
