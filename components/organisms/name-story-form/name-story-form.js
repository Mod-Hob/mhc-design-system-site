import { LitElement, html, nothing } from "lit";
import "../../molecules/input/input.js";
import "../../atoms/button/button.js";
import { styleUrl } from "../../styles.js";

export class PWNameStoryForm extends LitElement {
    static properties={
        theme:{type:String,reflect:true},state:{type:String,reflect:true},message:{type:String},
        title:{type:String},heading:{type:String},description:{type:String},note:{type:String}
    };
    constructor(){
        super();this.theme="light";this.state="default";this.message="";this.title="";
        this.heading="Name Your Story";this.description="Give your creation a title to save it to dashboard and access it anytime.";this.note="";
    }
    get busy(){return this.state==="submitting";}
    get form(){return this.renderRoot.querySelector("form");}
    reset(){this.form?.reset();}
    onReset(event){const form=event.currentTarget;queueMicrotask(()=>{if(event.defaultPrevented)return;this.title=form.querySelector("pw-input").value;this.message="";});}
    submit(event){
        event.preventDefault();if(this.busy)return;
        const field=event.currentTarget.querySelector("pw-input");
        if(!field.value.trim()){field.setCustomValidity("Please enter a story title.");field.reportValidity();return;}
        if(!event.currentTarget.reportValidity())return;
        this.dispatchEvent(new CustomEvent("save-story",{detail:{title:field.value.trim()},bubbles:true,composed:true}));
    }
    render(){return html`<link rel="stylesheet" href=${styleUrl("organisms/name-story-form", new URL("./name-story-form.css", import.meta.url))}>
        <form @submit=${this.submit} @reset=${this.onReset} aria-busy=${String(this.busy)}>
            <div class="fields">
                <h2>${this.heading}</h2><p class="description">${this.description}</p>
                <pw-input name="title" label="Story Title" placeholder="Placeholder text" .theme=${this.theme} .value=${this.title}
                    required ?disabled=${this.busy} @input=${e=>{e.currentTarget.setCustomValidity("");this.title=e.currentTarget.value;}}></pw-input>
            </div>
            <div class="submit">
                <pw-button type="submit" ?disabled=${this.busy}>${this.busy?"Saving…":"Save Story & Proceed"}</pw-button>
                <p class="note"><slot name="note">${this.note}</slot></p>
                ${this.message?html`<p class="message" role="status">${this.message}</p>`:nothing}
            </div>
        </form>`;}
}
customElements.define("pw-name-story-form",PWNameStoryForm);
