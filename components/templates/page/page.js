import { TemplateElement } from "../template-element.js";
import { styleUrl } from "../../styles.js";

// A standard page: sections stacked in one centred column. width="narrow" is for forms and short notices,
// width="article" for long reading. For an article, put the <article> element inside.
// <pw-page-template width="narrow"><h1>Contact</h1>...</pw-page-template>
export class PWPageTemplate extends TemplateElement {
    static stylesheet = styleUrl("templates/page", new URL("./page.css", import.meta.url));
}
customElements.define("pw-page-template", PWPageTemplate);
