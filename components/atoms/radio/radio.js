import { PWChoice } from "../choice/choice.js";

export class PWRadio extends PWChoice {
    static inputType = "radio";
    static stylesheet = new URL("./radio.css", import.meta.url).href;
}
customElements.define("pw-radio", PWRadio);
