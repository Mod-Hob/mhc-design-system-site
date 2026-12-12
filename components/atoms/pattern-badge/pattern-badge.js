import { LitElement, html, nothing } from "lit";

export class PWPatternBadge extends LitElement {
    static properties = {  };
    constructor() { super();  }

    render() { return html`<link rel="stylesheet" href=${new URL("./pattern-badge.css", import.meta.url).href}><span class="badge"><slot></slot></span>`; }
}
customElements.define("pw-pattern-badge", PWPatternBadge);
