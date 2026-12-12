import { html } from "lit";
import { PWTextField } from "../../atoms/text-field/text-field.js";
// Same form-associated control; the molecule exposes the labelled-field API without duplicating it.
export class PWInput extends PWTextField { static formAssociated=true; render(){return html`<link rel="stylesheet" href=${new URL("./input.css",import.meta.url).href}>${super.render()}`;} }
customElements.define("pw-input",PWInput);
