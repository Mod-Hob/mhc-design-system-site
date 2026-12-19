import {LitElement,html,nothing} from "lit";
import "../../atoms/game-info/game-info.js";
import { styleUrl } from "../../styles.js";
export class PWTags extends LitElement {
    static properties={theme:{type:String,reflect:true},items:{type:Array}};
    constructor(){super();this.theme="light";this.items=[{"icon":"user/Diversity3.svg","label":"1–4 Players or Teams"},{"icon":"user/Person.svg","label":"14+"},{"icon":"setting/Schedule.svg","label":"1–2 Hours"}];}

    render(){return html`<link rel="stylesheet" href=${styleUrl("molecules/tags", new URL("./tags.css", import.meta.url))}><ul aria-label="Game information">${this.items.map(item=>html`<li><pw-game-info .icon=${item.icon||""}>${item.label}</pw-game-info></li>`)}</ul>`;}
}
customElements.define("pw-tags",PWTags);
