import { LitElement, html } from "lit";
import "../../atoms/logo/logo.js";
import "../../atoms/game-info/game-info.js";
import "../../molecules/tags/tags.js";
import { styleUrl } from "../../styles.js";

export class PWBrandHeroBlock extends LitElement {
    static properties={theme:{type:String,reflect:true},size:{type:String,reflect:true},items:{type:Array}};
    constructor(){super();this.theme="light";this.size="auto";this.items=[{icon:"user/Diversity3.svg",label:"1–4 Players or Teams"},{icon:"user/Person.svg",label:"14+"},{icon:"setting/Schedule.svg",label:"1–2 Hours"}];}
    render(){return html`<link rel="stylesheet" href=${styleUrl("organisms/brand-hero-block", new URL("./brand-hero-block.css", import.meta.url))}>
        <div class="hero">
            <div class="desktop"><pw-logo variant="bug" size="large" .theme=${this.theme} alt=""></pw-logo>
                <pw-logo variant="wordmark" size="large" width="100%" .theme=${this.theme}></pw-logo>
                <pw-tags .items=${this.items} .theme=${this.theme}></pw-tags>
            </div>
            <div class="mobile"><pw-logo variant="bug" size="large" width="64" .theme=${this.theme} alt=""></pw-logo>
                <pw-logo variant="stacked" size="small" width="100%" .theme=${this.theme}></pw-logo>
                <ul aria-label="Game information">${this.items.map(item=>html`<li><pw-game-info .icon=${item.icon||""}>${item.label}</pw-game-info></li>`)}</ul>
            </div>
        </div>`;}
}
customElements.define("pw-brand-hero-block",PWBrandHeroBlock);
