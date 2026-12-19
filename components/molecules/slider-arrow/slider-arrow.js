import {LitElement,html,nothing} from "lit";
import "../../atoms/icon/icon.js";
import { styleUrl } from "../../styles.js";
export class PWSliderArrow extends LitElement {
    static properties={theme:{type:String,reflect:true},direction:{type:String,reflect:true},size:{type:String,reflect:true},disabled:{type:Boolean,reflect:true}};
    constructor(){super();this.theme="light";this.direction="next";this.size="large";this.disabled=false;}
    emit(action,detail={}){this.dispatchEvent(new CustomEvent("pw-action",{detail:{action,...detail},bubbles:true,composed:true}));}
    render(){return html`<link rel="stylesheet" href=${styleUrl("molecules/slider-arrow", new URL("./slider-arrow.css", import.meta.url))}><button type="button" aria-label=${this.direction==="previous"?"Previous slide":"Next slide"} ?disabled=${this.disabled} @click=${()=>this.emit(this.direction)}><pw-icon name=${this.direction==="previous"?"navigation/ArrowBack.svg":"navigation/ArrowForward.svg"} color="currentColor"></pw-icon></button>`;}
}
customElements.define("pw-slider-arrow",PWSliderArrow);
