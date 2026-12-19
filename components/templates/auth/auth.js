import { TemplateElement } from "../template-element.js";
import { styleUrl } from "../../styles.js";

// Sign in, sign up and password pages. Put one or two sections inside: an optional welcome, then the form.
// <pw-auth-template><section>Welcome</section><section>Form</section></pw-auth-template>
export class PWAuthTemplate extends TemplateElement {
    static stylesheet = styleUrl("templates/auth", new URL("./auth.css", import.meta.url));
}
customElements.define("pw-auth-template", PWAuthTemplate);
