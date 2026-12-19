import { PWChoice } from "../choice/choice.js";
import { styleUrl } from "../../styles.js";

export class PWCheckbox extends PWChoice {
    static inputType = "checkbox";
    static stylesheet = styleUrl("atoms/checkbox", new URL("./checkbox.css", import.meta.url));
}
customElements.define("pw-checkbox", PWCheckbox);
