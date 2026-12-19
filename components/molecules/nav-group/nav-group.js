import {LitElement,html,nothing} from "lit";
import "../../atoms/icon/icon.js";
import { styleUrl } from "../../styles.js";

export class PWNavGroup extends LitElement {
    static properties={theme:{type:String,reflect:true}};
    constructor(){super();this.theme="light";}
    emit(action,detail={}){this.dispatchEvent(new CustomEvent("pw-action",{detail:{action,...detail},bubbles:true,composed:true}));}
    render(){return html`<link rel="stylesheet" href=${styleUrl("molecules/nav-group", new URL("./nav-group.css", import.meta.url))}><div class="nav" role="group" aria-label="Calendar navigation"><button type="button" class="today" @click=${()=>this.emit("today")}>Today</button><div class="arrows"><button type="button" aria-label="Previous period" @click=${()=>this.emit("previous")}><pw-icon name="navigation/ArrowBack.svg" color="currentColor"></pw-icon></button><button type="button" aria-label="Next period" @click=${()=>this.emit("next")}><pw-icon name="navigation/ArrowForward.svg" color="currentColor"></pw-icon></button></div></div>`;}
}
customElements.define("pw-nav-group",PWNavGroup);
