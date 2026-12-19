import { LitElement, html, nothing } from "lit";
import { styleUrl } from "../../styles.js";

export class PWPatternBadge extends LitElement {
    static properties = {  };
    constructor() { super();  }

    render() { return html`<link rel="stylesheet" href=${styleUrl("atoms/pattern-badge", new URL("./pattern-badge.css", import.meta.url))}><span class="badge"><slot></slot></span>`; }
}
customElements.define("pw-pattern-badge", PWPatternBadge);
