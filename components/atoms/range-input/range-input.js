import {html,nothing} from "lit";
import {PWNativeControl} from "../native-control/native-control.js";
import { styleUrl } from "../../styles.js";
export class PWRangeInput extends PWNativeControl {
    static stylesheet=styleUrl("atoms/range-input", new URL("./range-input.css", import.meta.url));
    static properties={min:{type:Number},max:{type:Number},step:{type:String}};
    constructor(){super();this.min=0;this.max=100;this.step="1";this.defaultValue="50";}
    sync(){const c=this.control;if(!c)return;const min=Number(c.min),max=Number(c.max),v=c.valueAsNumber;
        const percent=max>min?Math.min(100,Math.max(0,(v-min)/(max-min)*100)):0;
        c.style.setProperty("--range-fill",percent+"%");
    }
    render(){return html`<label class="pw-range-label">${this.label?html`<span>${this.label}</span>`:nothing}
        <input class="pw-native-control pw-range" type="range" name=${this.name||nothing} form=${this.formId||nothing}
            min=${this.min} max=${this.max} step=${this.step} value=${this.defaultValue} ?disabled=${this.disabled}
            aria-label=${this.accessibleName||(!this.label?"Value":nothing)} @input=${()=>this.sync()}>
    </label>`;}
}
customElements.define("pw-range-input",PWRangeInput);
