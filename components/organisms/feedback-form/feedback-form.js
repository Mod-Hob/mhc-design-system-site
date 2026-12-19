import { LitElement, html, nothing } from "lit";
import { installStylesheet } from "../../atoms/native-control/styles.js";
import "../../atoms/text-field/text-field.js";
import "../../atoms/checkbox/checkbox.js";
import "../../atoms/radio/radio.js";
import "../../atoms/button/button.js";
import { styleUrl } from "../../styles.js";

// Every word on the form. Pass `words` (an object, or JSON in the attribute) to change some or all of them,
// for example to use another language. Anything left out keeps its English default.
export const FEEDBACK_WORDS = {
    heading: "Report a problem or suggest a change",
    intro: "Share what happened in your own words. A steward reads every report before it becomes work.",
    requiredNote: "Fields marked * are required.",
    kindLegend: "Is it a problem or an idea?",
    title: "Short title",
    observation: "What are you seeing?",
    affected: "Who is affected?", affectedHint: "For example, a player or a member.",
    journey: "What were they trying to do?",
    desiredOutcome: "What would a better experience look like?",
    pod: "Which pod?", podUnsure: "Not sure yet",
    urgencyLegend: "Does it block work or play?", urgencyNo: "No / not sure", urgencyYes: "Yes, it's stopping me",
    urgencyHint: "If it's stopping you, a steward sees it first and can fit it into the current sprint.",
    moreDetails: "More details (optional)",
    proposedSolution: "How might we improve it?",
    evidence: "Link to a screenshot or recording",
    evidenceHint: "One https:// link per line, for example a shared screenshot or video.",
    contact: "You can contact me about this",
    contactHint: "If you tick this, the team sees your name and email with your report.",
    send: "Send to the team", sending: "Sending…", cancel: "Cancel",
    titleMissing: "Please add a short title.", observationMissing: "Please tell us what you're seeing.",
    checkForm: "Please check the fields marked below.",
};
const KINDS = [
    { value: "problem", label: "Something isn't working" },
    { value: "idea", label: "An idea or a change" },
];
const FIELDS = ["kind", "title", "observation", "affected", "journey", "desired_outcome", "pod", "urgency",
    "proposed_solution", "evidence"];
let count = 0;

// One feedback form for every Mod Hob app (PlotWeaver, the Platform, the tracker).
// Light DOM, like the choice atoms, so the native form posts by itself and a server page needs no script.
// - With `action`, it posts there (send `csrf` for Django). Field names: kind, title, observation, affected, journey,
//   desired_outcome, pod, urgency (standard | blocker), proposed_solution, evidence (one link per line),
//   can_contact (on), page.
// - Without `action`, it never posts: listen for `feedback-submit` (detail: the same fields, canContact, page).
// - `pods` ([{value, label}]) shows the pod question; leave it empty when the app decides the pod.
// - `show-contact` shows the "You can contact me" box (apps that aren't the tracker).
// - After a failed send, pass back `values` (the fields above) and `errors` ({field: message}) or `error`.
export class PWFeedbackForm extends LitElement {
    static properties = {
        action: { type: String }, csrf: { type: String }, page: { type: String },
        words: { type: Object }, kinds: { type: Array }, pods: { type: Array },
        showContact: { type: Boolean, attribute: "show-contact" }, showHeading: { type: Boolean, attribute: "show-heading" },
        values: { type: Object }, errors: { type: Object }, error: { type: String }, message: { type: String },
        cancelHref: { type: String, attribute: "cancel-href" },
        state: { type: String, reflect: true }, theme: { type: String, reflect: true },
    };
    constructor() {
        super();
        this.action = ""; this.csrf = ""; this.page = "";
        this.words = {}; this.kinds = KINDS; this.pods = [];
        this.showContact = false; this.showHeading = false;
        this.values = {}; this.errors = {}; this.error = ""; this.message = "";
        this.cancelHref = ""; this.state = "default"; this.theme = "light";
        this._id = `pw-feedback-${++count}`;
    }
    createRenderRoot() { return this; }
    connectedCallback() {
        super.connectedCallback();
        installStylesheet(this, styleUrl("organisms/feedback-form", new URL("./feedback-form.css", import.meta.url)));
    }
    get w() { return { ...FEEDBACK_WORDS, ...(this.words || {}) }; }
    get form() { return this.querySelector("form"); }
    get busy() { return this.state === "submitting"; }
    reset() { this.form?.reset(); this.values = {}; this.errors = {}; this.error = ""; this.state = "default"; }
    updated(changed) {
        if ((changed.has("error") || changed.has("errors")) && (this.error || Object.keys(this.errors || {}).length))
            this.querySelector(".pw-feedback__summary")?.focus();
    }
    async firstUpdated() {
        // Tie each hint to its choice so screen readers read it with the label.
        for (const [selector, hint] of [["pw-checkbox", "contact"], ['pw-radio[name="urgency"]', "urgency"]]) {
            for (const box of this.querySelectorAll(selector)) {
                await box.updateComplete;
                box.input?.setAttribute("aria-describedby", `${this._id}-${hint}-hint`);
            }
        }
    }
    collect(form) {
        const data = Object.fromEntries(FIELDS.map((name) => {
            const field = form.querySelector(`[name="${name}"]:is(pw-text-field, input:checked)`);
            return [name, (field?.value ?? "").trim()];
        }));
        data.canContact = Boolean(form.querySelector('input[name="can_contact"]')?.checked);
        data.page = this.page;
        return data;
    }
    submit(event) {
        const data = this.collect(event.currentTarget);
        const errors = {};
        if (!data.title) errors.title = this.w.titleMissing;
        if (!data.observation) errors.observation = this.w.observationMissing;
        if (this.busy || Object.keys(errors).length) {
            event.preventDefault();
            if (!this.busy) { this.values = data; this.errors = errors; this.error = this.w.checkForm; }
            return;
        }
        this.errors = {}; this.error = "";
        const goAhead = this.dispatchEvent(new CustomEvent("feedback-submit", { detail: data, bubbles: true, composed: true, cancelable: true }));
        if (!this.action || !goAhead) event.preventDefault();
        else this.state = "submitting";
    }
    field(name, label, { type = "text", required = false, max = 5000, hint = "" } = {}) {
        const error = this.errors?.[name] || "";
        return html`<pw-text-field type=${type} name=${name} label=${label} maxlength=${max} ?required=${required}
            helper=${hint || nothing} .value=${this.values?.[name] ?? ""} .theme=${this.theme}
            ?invalid=${Boolean(error)} error=${error || nothing}></pw-text-field>`;
    }
    render() {
        const w = this.w, v = this.values || {};
        const kind = v.kind || this.kinds[0]?.value, urgency = v.urgency || "standard";
        const errorList = Object.values(this.errors || {});
        return html`<section class="pw-feedback" aria-labelledby=${this.showHeading ? `${this._id}-title` : nothing}>
            ${this.showHeading ? html`<h2 id="${this._id}-title" class="pw-feedback__title">${w.heading}</h2>
                <p class="pw-feedback__intro">${w.intro}</p>` : nothing}
            ${this.message ? html`<p class="pw-feedback__done" role="status">${this.message}</p>` : nothing}
            <form method="post" action=${this.action || nothing} novalidate @submit=${this.submit} aria-busy=${String(this.busy)}>
                ${this.csrf ? html`<input type="hidden" name="csrfmiddlewaretoken" .value=${this.csrf}>` : nothing}
                <input type="hidden" name="page" .value=${this.page}>
                ${this.error || errorList.length ? html`<div class="pw-feedback__summary" role="alert" tabindex="-1">
                    <p>${this.error || w.checkForm}</p>${errorList.length ? html`<ul>${errorList.map((e) => html`<li>${e}</li>`)}</ul>` : nothing}</div>` : nothing}
                <p class="pw-feedback__note">${w.requiredNote}</p>
                <fieldset class="pw-feedback__choices">
                    <legend>${w.kindLegend}</legend>
                    ${this.kinds.map((k) => html`<pw-radio name="kind" value=${k.value} label=${k.label} .theme=${this.theme} ?checked=${k.value === kind}></pw-radio>`)}
                </fieldset>
                ${this.field("title", w.title, { required: true, max: 200 })}
                ${this.field("observation", w.observation, { type: "textarea", required: true })}
                ${this.field("affected", w.affected, { max: 300, hint: w.affectedHint })}
                ${this.field("journey", w.journey, { type: "textarea" })}
                ${this.field("desired_outcome", w.desiredOutcome, { type: "textarea" })}
                ${this.pods?.length ? html`<pw-text-field type="select" name="pod" label=${w.pod} placeholder=${w.podUnsure}
                    .options=${this.pods} .value=${v.pod ?? ""} .theme=${this.theme}></pw-text-field>` : nothing}
                <fieldset class="pw-feedback__choices">
                    <legend>${w.urgencyLegend}</legend>
                    <pw-radio name="urgency" value="standard" label=${w.urgencyNo} .theme=${this.theme} ?checked=${urgency !== "blocker"}></pw-radio>
                    <pw-radio name="urgency" value="blocker" label=${w.urgencyYes} .theme=${this.theme} ?checked=${urgency === "blocker"}></pw-radio>
                    <p id="${this._id}-urgency-hint" class="pw-feedback__help">${w.urgencyHint}</p>
                </fieldset>
                <details class="pw-feedback__more" ?open=${Boolean(v.proposed_solution || v.evidence || this.errors?.evidence)}>
                    <summary>${w.moreDetails}</summary>
                    <div class="pw-feedback__fields">
                        ${this.field("proposed_solution", w.proposedSolution, { type: "textarea" })}
                        ${this.field("evidence", w.evidence, { type: "textarea", max: 4000, hint: w.evidenceHint })}
                    </div>
                </details>
                ${this.showContact ? html`<div class="pw-feedback__contact">
                    <pw-checkbox name="can_contact" value="on" label=${w.contact} .theme=${this.theme} ?checked=${Boolean(v.canContact || v.can_contact)}></pw-checkbox>
                    <p id="${this._id}-contact-hint" class="pw-feedback__help">${w.contactHint}</p>
                </div>` : nothing}
                <div class="pw-feedback__actions">
                    <pw-button type="submit" ?disabled=${this.busy}>${this.busy ? w.sending : w.send}</pw-button>
                    ${this.cancelHref ? html`<a class="pw-feedback__cancel" href=${this.cancelHref}>${w.cancel}</a>` : nothing}
                </div>
            </form>
        </section>`;
    }
}
customElements.define("pw-feedback-form", PWFeedbackForm);
