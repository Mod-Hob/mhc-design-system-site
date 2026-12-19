import { TemplateElement } from "../template-element.js";
import { styleUrl } from "../../styles.js";

// A side menu or panel beside the main content: settings, dashboards, workspaces. Put exactly two things inside,
// the side first. width="wide" uses more of a large screen; side="large" gives the side panel more room.
// <pw-sidebar-template><nav aria-label="Settings">...</nav><div>...</div></pw-sidebar-template>
export class PWSidebarTemplate extends TemplateElement {
    static stylesheet = styleUrl("templates/sidebar", new URL("./sidebar.css", import.meta.url));
}
customElements.define("pw-sidebar-template", PWSidebarTemplate);
