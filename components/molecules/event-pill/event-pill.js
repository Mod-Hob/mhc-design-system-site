import {LitElement,html,nothing} from "lit";
import "../../atoms/avatar/avatar.js";
import { styleUrl } from "../../styles.js";
export class PWEventPill extends LitElement {
    static properties={theme:{type:String,reflect:true},hostName:{type:String,attribute:"host-name"},start:{type:String},end:{type:String},src:{type:String}};
    constructor(){super();this.theme="light";this.hostName="";this.start="";this.end="";this.src="";}

    render(){return html`<link rel="stylesheet" href=${styleUrl("molecules/event-pill", new URL("./event-pill.css", import.meta.url))}><div class="event"><pw-avatar size="small" .variant=${this.src?"photo":"placeholder"} .src=${this.src} .label=${this.hostName}></pw-avatar><p>Hosted By<br>${this.hostName}</p><p class="time">${this.start}${this.end?" – "+this.end:""}</p></div>`;}
}
customElements.define("pw-event-pill",PWEventPill);
