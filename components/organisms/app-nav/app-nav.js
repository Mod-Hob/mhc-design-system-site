import {LitElement,html,nothing} from "lit";
import "../../atoms/icon/icon.js";
import { styleUrl } from "../../styles.js";

// Organism: the frame of a signed-in app: a bar across the top, and the main places people go. It follows Material
// Design 3 window sizes:
//   under 600px     a bar of three to five places along the bottom
//   600 to 1199px   a narrow rail down the side
//   1200px and up   a wide rail that also shows the pages inside each place; the Menu button makes it narrow
// Below 1200px the Menu button opens the full menu over the page. The bar and the rail are the same list, so there is
// never more than one on screen.
// items: [{label, href, icon, iconCurrent?, current?, count?, countLabel?, external?, menuOnly?, children?: [{label, href, current?, external?}]}]
// menuOnly: not in the bottom bar on phones, which has room for five; the full menu there still has it.
// extra: [{label, href, external?}] less-used links, at the end of the full menu and the wide rail.
// over: for a page that needs the whole window, such as an editor. No rail; the Menu button opens the full menu at any size.
// grouped: the internal tools' look: the place you're in is a dark pill, with its pages beside a thin line under its icon.
//   There a place with pages is a heading: its whole row opens or closes it and goes nowhere, so list the place's own page
//   among its children. In the bottom bar and the narrow rail, which can't show the pages, a place still goes to its page, or,
//   if that page is in another tool (external), opens the full menu at that place.
// ends-at: a selector for a footer that runs under the menu, full width. The side menu then stops above it, so nothing at its foot is
//   covered at the end of a page. How far is --app-rail-lift on <html>, for anything else the page pins there.
// Slots: logo, title, actions, and foot: a setting kept at the bottom of the menu, such as the colour choice. The narrow rail
//   has no room for it, so it shows a button there instead (foot-label, foot-icon) that opens the full menu at the setting.
//   Phones have it in the full menu. Wrap the page in pw-app-template, which leaves room for the bars.
export class PWAppNav extends LitElement {
    static properties={items:{type:Array},extra:{type:Array},home:{type:String},label:{type:String},menuLabel:{type:String,attribute:"menu-label"},closeLabel:{type:String,attribute:"close-label"},insideLabel:{type:String,attribute:"inside-label"},newTab:{type:String,attribute:"new-tab-label"},endsAt:{type:String,attribute:"ends-at"},footLabel:{type:String,attribute:"foot-label"},footIcon:{type:String,attribute:"foot-icon"},narrow:{type:Boolean,reflect:true},over:{type:Boolean,reflect:true},grouped:{type:Boolean,reflect:true},opened:{state:true},wide:{state:true}};
    constructor(){super();this.items=[];this.extra=[];this.home="/";this.label="Main";this.menuLabel="Menu";this.closeLabel="Close menu";this.insideLabel="Pages in {name}";this.newTab="opens in a new tab";this.footLabel="";this.footIcon="actions/Palette.svg";
        this.opened={};this.media=window.matchMedia("(min-width:75rem)");this.wide=this.media.matches;
        this.resized=()=>{this.wide=this.media.matches;if(this.wide)this.dialog?.close();};
        this.lift=()=>{const end=this.endsAt&&document.querySelector(this.endsAt);if(end)document.documentElement.style.setProperty("--app-rail-lift",Math.max(0,Math.round(innerHeight-end.getBoundingClientRect().top))+"px");};
        try{this.narrow=localStorage.getItem("pw-app-nav")==="narrow";}catch{this.narrow=false;}}
    connectedCallback(){super.connectedCallback();this.media.addEventListener("change",this.resized);
        if(this.endsAt){addEventListener("scroll",this.lift,{passive:true});this.sizes=new ResizeObserver(this.lift);this.sizes.observe(document.body);this.sizes.observe(document.documentElement);}}
    disconnectedCallback(){this.media.removeEventListener("change",this.resized);removeEventListener("scroll",this.lift);this.sizes?.disconnect();super.disconnectedCallback();}
    get dialog(){return this.renderRoot?.querySelector("dialog");}
    menu(){
        if(this.over||!this.wide){this.dialog.showModal();return;}
        this.narrow=!this.narrow;
        try{localStorage.setItem("pw-app-nav",this.narrow?"narrow":"wide");}catch{/* storage is off: the choice lasts for this page */}
    }
    toFoot(){this.dialog.showModal();const foot=this.querySelector('[slot="foot"]');(foot.querySelector("select,button,input,a")||foot).focus();}
    here(item){return Boolean(item.current||item.children?.some(c=>c.current));}
    isOpen(item){return this.opened[item.href]??this.here(item);}
    keys(e){ // Up and Down also move between links, as well as Tab
        if(!["ArrowDown","ArrowUp"].includes(e.key))return;
        const stops=[...e.currentTarget.querySelectorAll("a,button")].filter(x=>x.offsetParent),at=stops.indexOf(e.target.closest("a,button"));
        if(at<0)return;
        e.preventDefault();stops[(at+(e.key==="ArrowDown"?1:-1)+stops.length)%stops.length].focus();
    }
    out(i){return i.external?html`<span class="sr"> (${this.newTab})</span>`:nothing;}  // no arrow (internal tools' design); screen readers still hear it opens a new tab
    link(i,content,current){return html`<a href=${i.href} aria-current=${current||nothing} target=${i.external?"_blank":nothing} rel=${i.external?"noopener":nothing}>${content}</a>`;}
    places(where){return html`<ul class="places">${this.items.map((item,n)=>{
        const here=this.here(item),open=this.isOpen(item),id=where+"-"+n;
        const current=item.current&&!item.children?.some(c=>c.current)?"page":here?"true":"";
        const heading=this.grouped&&item.children?.length,listed=where==="full"||this.wide&&!this.narrow,toggle=()=>this.opened={...this.opened,[item.href]:!open};
        const face=html`<span class="pill"><pw-icon .name=${here&&item.iconCurrent||item.icon} color="currentColor"></pw-icon>${item.count?html`<span class="count" aria-hidden="true">${item.count}</span>`:nothing}</span><span class="name">${item.label}${heading?nothing:this.out(item)}</span>${item.count?html`<span class="sr">, ${item.countLabel||item.count}</span>`:nothing}`;
        return html`<li class="place" ?data-here=${here} ?data-menu-only=${item.menuOnly}>
            ${heading&&listed?html`<button class="row" type="button" aria-expanded=${String(open)} aria-controls=${id} aria-current=${here?"true":nothing} @click=${toggle}>${face}</button><span class="more" ?data-open=${open}><pw-icon name="navigation/ChevronDown.svg" size="small" color="currentColor"></pw-icon></span>`
            :heading&&item.external?html`<button class="row" type="button" aria-haspopup="dialog" aria-controls="full" aria-current=${here?"true":nothing} @click=${()=>{this.opened={...this.opened,[item.href]:true};this.dialog.showModal();}}>${face}</button>`
            :this.link(item,face,current)}
            ${item.children?.length?html`${heading?nothing:html`<button class="more" type="button" aria-expanded=${String(open)} aria-controls=${id} aria-label=${this.insideLabel.replace("{name}",item.label)} @click=${toggle}><pw-icon name="navigation/ChevronDown.svg" size="small" color="currentColor"></pw-icon></button>`}
            <ul class="inside" id=${id} ?hidden=${!open}>${item.children.map(c=>html`<li>${this.link(c,html`${c.label}${this.out(c)}`,c.current?"page":"")}</li>`)}</ul>`:nothing}</li>`;})}</ul>
        ${this.extra.length?html`<ul class="extra">${this.extra.map(i=>html`<li>${this.link(i,html`${i.label}${this.out(i)}`,i.current?"page":"")}</li>`)}</ul>`:nothing}`;}
    // The setting itself is on the page once, so it sits in whichever menu is showing it.
    foot(where){
        if(!this.querySelector(':scope > [slot="foot"]'))return nothing;
        const inRail=this.wide&&!this.narrow&&!this.over;
        if(inRail===(where==="rail"))return html`<div class="foot"><slot name="foot"></slot></div>`;
        return where==="rail"?html`<div class="foot foot-short"><button type="button" aria-haspopup="dialog" aria-controls="full" @click=${this.toFoot}><span class="pill"><pw-icon .name=${this.footIcon} color="currentColor"></pw-icon></span><span>${this.footLabel}</span></button></div>`:nothing;}
    render(){const wide=this.wide&&!this.over;return html`<link rel="stylesheet" href=${styleUrl("organisms/app-nav", new URL("./app-nav.css", import.meta.url))}>
        <div class="top">
            <button class="menu" type="button" aria-label=${this.menuLabel} aria-expanded=${wide?String(!this.narrow):nothing} aria-haspopup=${wide?nothing:"dialog"} aria-controls=${wide?"rail":"full"} @click=${this.menu}>
                <pw-icon name=${wide&&!this.narrow?"navigation/MenuOpen.svg":"navigation/Menu.svg"} color="currentColor"></pw-icon><span class="menu-word" aria-hidden="true">${this.menuLabel}</span></button>
            <a class="brand" href=${this.home}><slot name="logo"></slot></a>
            <div class="title"><slot name="title"></slot></div>
            <div class="actions"><slot name="actions"></slot></div>
        </div>
        <nav class="rail" id="rail" aria-label=${this.label} @keydown=${this.keys}>${this.places("rail")}${this.foot("rail")}</nav>
        <dialog id="full" aria-label=${this.menuLabel} @click=${e=>{if(e.target===e.currentTarget||e.target.closest("a"))this.dialog.close();}}>
            <div class="sheet"><button class="close" type="button" autofocus @click=${()=>this.dialog.close()}><pw-icon name="navigation/Close.svg" color="currentColor"></pw-icon><span>${this.closeLabel}</span></button>
            <nav aria-label=${this.menuLabel} @keydown=${this.keys}>${this.places("full")}</nav>${this.foot("full")}</div></dialog>`;}
}
customElements.define("pw-app-nav",PWAppNav);
