import { TemplateElement } from "../template-element.js";
import { styleUrl } from "../../styles.js";

// A signed-in app: the frame first, then the page. Leaves room for the bars and keeps whatever has the keyboard focus
// out from under them.
// <pw-app-template><header><pw-app-nav>…</pw-app-nav></header><main>…</main><footer>…</footer></pw-app-template>
export class PWAppTemplate extends TemplateElement {
    static stylesheet = styleUrl("templates/app", new URL("./app.css", import.meta.url));
}
customElements.define("pw-app-template", PWAppTemplate);
