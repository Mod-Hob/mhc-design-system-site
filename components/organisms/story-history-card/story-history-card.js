import { LitElement, html, nothing } from "lit";
import "../../atoms/word-pill/word-pill.js";
import "../../atoms/button/button.js";
import "../../atoms/icon/icon.js";
import { styleUrl } from "../../styles.js";

// Figma Organisms > Stories > GameHistory (4413:27684): one past session's story.
// layout="card" (default) or "row" (one line in a list). Badges: pattern and act time; draft shows "In progress".
export class PWStoryHistoryCard extends LitElement {
    static properties = { layout:{type:String,reflect:true}, heading:{type:String}, pattern:{type:String}, minutes:{type:String}, draft:{type:String},
        meta:{type:String}, excerpt:{type:String}, href:{type:String}, openLabel:{type:String,attribute:"open-label"},
        shareHref:{type:String,attribute:"share-href"}, shareLabel:{type:String,attribute:"share-label"} };
    constructor(){ super(); this.layout="card"; this.heading=""; this.pattern=""; this.minutes=""; this.draft=""; this.meta=""; this.excerpt="";
        this.href=""; this.openLabel="Open Story"; this.shareHref=""; this.shareLabel="Share"; }
    render(){ return html`<link rel="stylesheet" href=${styleUrl("organisms/story-history-card", new URL("./story-history-card.css", import.meta.url))}>
        <article>
            <h3>${this.heading}</h3>
            <p class="pills">${this.pattern?html`<pw-word-pill variant="character" size="small">${this.pattern}</pw-word-pill>`:nothing}${this.minutes?html`<pw-word-pill variant="character" size="small">${this.minutes}</pw-word-pill>`:nothing}${this.draft?html`<pw-word-pill variant="regular" size="small">${this.draft}</pw-word-pill>`:nothing}</p>
            <p class="meta">${this.meta}</p>
            <p class="excerpt">${this.excerpt}</p>
            <div class="actions">
                <pw-button size="small" variant="secondary" icon=${this.layout==="row"?nothing:"story/Book4.svg"} href=${this.href} aria-label=${`${this.openLabel}: ${this.heading}`}>${this.openLabel}</pw-button>
                ${this.shareHref?html`<a class="share" href=${this.shareHref} aria-label=${`${this.shareLabel}: ${this.heading}`}><pw-icon name="actions/Share.svg" color="var(--color-secondary)"></pw-icon></a>`:html`<span class="share-gap" aria-hidden="true"></span>`}
            </div>
        </article>`; }
}
customElements.define("pw-story-history-card", PWStoryHistoryCard);
