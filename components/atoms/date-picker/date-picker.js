import {html,nothing} from "lit";
import {PWNativeControl} from "../native-control/native-control.js";
import "../icon/icon.js";
import { styleUrl } from "../../styles.js";
export class PWDatePicker extends PWNativeControl {
    static stylesheet=styleUrl("atoms/date-picker", new URL("./date-picker.css", import.meta.url));
    static properties={min:{type:String},max:{type:String}};
    constructor(){super();this.min="";this.max="";}
    render(){return html`<label class="pw-date-picker">
        <pw-icon name="setting/CalendarToday.svg" size="small" color="var(--color-text-standards)"></pw-icon>
        <input class="pw-native-control" type="date" name=${this.name||nothing} form=${this.formId||nothing}
            value=${this.defaultValue} min=${this.min||nothing} max=${this.max||nothing} ?required=${this.required} ?disabled=${this.disabled}
            aria-label=${this.accessibleName||this.label||"Select date"}>
    </label>`;}
}
customElements.define("pw-date-picker",PWDatePicker);
