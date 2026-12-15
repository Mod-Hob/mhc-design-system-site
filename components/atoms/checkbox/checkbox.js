import { PWChoice } from "../choice/choice.js";

export class PWCheckbox extends PWChoice {
    static inputType = "checkbox";
    static stylesheet = new URL("./checkbox.css", import.meta.url).href;
}
customElements.define("pw-checkbox", PWCheckbox);
