import { LitElement, html, nothing } from "lit";
import "../../atoms/icon/icon.js";
import "../../atoms/button/button.js";
import { styleUrl } from "../../styles.js";

// Figma GameHistory State=Empty: gold icon plate, heading, a line of text (default slot), one action.
export class PWEmptyState extends LitElement {
    static properties = { icon:{type:String}, heading:{type:String}, actionLabel:{type:String,attribute:"action-label"}, actionHref:{type:String,attribute:"action-href"} };
    constructor(){ super(); this.icon="story/Book4.svg"; this.heading=""; this.actionLabel=""; this.actionHref=""; }
    render(){ return html`<link rel="stylesheet" href=${styleUrl("organisms/empty-state", new URL("./empty-state.css", import.meta.url))}>
        <section><span class="plate"><pw-icon .name=${this.icon} color="var(--color-standards-screen-black)"></pw-icon></span>
            <h3>${this.heading}</h3><p><slot></slot></p>
            ${this.actionLabel?html`<pw-button size="small" href=${this.actionHref||nothing} icon="navigation/ChevronLeft.svg">${this.actionLabel}</pw-button>`:nothing}</section>`; }
}
customElements.define("pw-empty-state", PWEmptyState);
