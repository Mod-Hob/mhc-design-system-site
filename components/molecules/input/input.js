import { PWTextField } from "../../atoms/text-field/text-field.js";
// Same form-associated control; the molecule exposes the labelled-field API without duplicating it.
export class PWInput extends PWTextField { static formAssociated=true; }
customElements.define("pw-input",PWInput);
