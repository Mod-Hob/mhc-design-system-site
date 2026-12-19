import {LitElement,html,nothing} from "lit";
import "../../atoms/icon/icon.js";
import { styleUrl } from "../../styles.js";
export class PWTimezoneSelector extends LitElement {
    static properties={theme:{type:String,reflect:true},value:{type:String},date:{type:String},options:{type:Array},compact:{type:Boolean,reflect:true},disabled:{type:Boolean,reflect:true}};
    constructor(){super();this.theme="light";this.value="America/New_York";this.date="";this.options=["America/New_York","America/Toronto","America/Vancouver","Europe/London","UTC"];this.compact=false;this.disabled=false;}
    zoneLabel(zone){try{const date=this.date?new Date(this.date):new Date();const parts=new Intl.DateTimeFormat("en",{timeZone:zone,timeZoneName:"shortOffset"}).formatToParts(date);const offset=parts.find(p=>p.type==="timeZoneName")?.value||"UTC";return offset.replace("GMT","UTC")+" "+zone.split("/").at(-1).replaceAll("_"," ");}catch{return zone;}}
    choose(value){this.value=value;this.dispatchEvent(new CustomEvent("change",{detail:{value},bubbles:true,composed:true}));}
    render(){return html`<link rel="stylesheet" href=${styleUrl("molecules/timezone-selector", new URL("./timezone-selector.css", import.meta.url))}><label class="timezone"><pw-icon class="pin" name="setting/LocationOn.svg" size="small" color="var(--color-accent)"></pw-icon><select aria-label="Event timezone" ?disabled=${this.disabled} @change=${e=>this.choose(e.target.value)}>${this.options.map(z=>html`<option value=${z} .selected=${z===this.value}>${this.zoneLabel(z)}</option>`)}</select><pw-icon class="chevron" name="navigation/KeyboardArrowDown.svg" color="var(--color-accent)"></pw-icon></label>`;}
}
customElements.define("pw-timezone-selector",PWTimezoneSelector);
