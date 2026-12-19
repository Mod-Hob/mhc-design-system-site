import { PWChoice } from "../choice/choice.js";
import { styleUrl } from "../../styles.js";

export class PWRadio extends PWChoice {
    static inputType = "radio";
    static stylesheet = styleUrl("atoms/radio", new URL("./radio.css", import.meta.url));
}
customElements.define("pw-radio", PWRadio);
