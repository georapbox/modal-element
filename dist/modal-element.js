/*!
 * @georapbox/modal-element
 * A custom element to create a modal, using the native dialog element under the hood.
 *
 * @version 3.0.0
 * @homepage https://github.com/georapbox/modal-element#readme
 * @author George Raptis <georapbox@gmail.com>
 * @license MIT
 */
var s=["top-start","top-center","top-end","center-start","center","center-end","bottom-start","bottom-center","bottom-end"],d=`
  :host {
    --modal-width: 32rem;
    --modal-height: fit-content;
    --modal-border-color: initial;
    --modal-border-style: solid;
    --modal-border-width: initial;
    --modal-border-radius: 0;
    --modal-box-shadow: none;
    --modal-background-color: canvas;
    --modal-color: canvastext;

    --modal-header-spacing: 1rem;
    --modal-footer-spacing: 1rem;
    --modal-header-background-color: transparent;
    --modal-header-color: initial;

    --modal-body-spacing: 1rem;
    --modal-body-background-color: transparent;
    --modal-body-color: initial;
    --modal-footer-background-color: transparent;
    --modal-footer-color: initial;

    --modal-close-padding: 0.4375rem;
    --modal-close-border: none;
    --modal-close-border-radius: 0;
    --modal-close-background-color: transparent;
    --modal-close-color: inherit;
    --modal-close-font-size: 1rem;

    --modal-backdrop-background: rgba(0, 0, 0, 0.5);
    --modal-backdrop-filter: none;

    display: contents;
    box-sizing: border-box;
  }

  :host *,
  :host *:after,
  :host *:before {
    box-sizing: inherit;
  }

  :host([hidden]),
  [hidden] {
    display: none !important;
  }

  /* Dialog */
  .dialog {
    --dialog-placement-margin: calc((2em + 6px) / 2);

    width: var(--modal-width);
    height: var(--modal-height);
    padding: 0;
    border-color: var(--modal-border-color);
    border-style: var(--modal-border-style);
    border-width: var(--modal-border-width);
    border-radius: var(--modal-border-radius);
    box-shadow: var(--modal-box-shadow);
    background-color: var(--modal-background-color);
    color: var(--modal-color);
  }

  .dialog[open] {
    display: flex;
  }

  :host([fullscreen]) .dialog {
    max-width: 100%;
    max-height: 100%;
    width: 100%;
    height: 100%;
  }

  .dialog::backdrop {
    background: var(--modal-backdrop-background, rgba(0, 0, 0, 0.5));
    backdrop-filter: var(--modal-backdrop-filter, none);
    opacity: 0;
  }

  .dialog[open]::backdrop {
    opacity: 1;
  }

  /* Dialog placement */
  :host(:not([fullscreen])) .dialog {
    margin: auto;
  }

  :host(:not([fullscreen])[placement="top-start"]) .dialog {
    margin-block-start: var(--dialog-placement-margin);
    margin-inline-start: var(--dialog-placement-margin);
  }

  :host(:not([fullscreen])[placement="top-center"]) .dialog {
    margin-block-start: var(--dialog-placement-margin);
  }

  :host(:not([fullscreen])[placement="top-end"]) .dialog {
    margin-block-start: var(--dialog-placement-margin);
    margin-inline-end: var(--dialog-placement-margin);
  }

  :host(:not([fullscreen])[placement="center-start"]) .dialog {
    margin-inline-start: var(--dialog-placement-margin);
  }

  :host(:not([fullscreen])[placement="center"]) .dialog {
    margin: auto;
  }

  :host(:not([fullscreen])[placement="center-end"]) .dialog {
    margin-inline-end: var(--dialog-placement-margin);
  }

  :host(:not([fullscreen])[placement="bottom-start"]) .dialog {
    margin-block-end: var(--dialog-placement-margin);
    margin-inline-start: var(--dialog-placement-margin);
  }

  :host(:not([fullscreen])[placement="bottom-center"]) .dialog {
    margin-block-end: var(--dialog-placement-margin);
  }

  :host(:not([fullscreen])[placement="bottom-end"]) .dialog {
    margin-block-end: var(--dialog-placement-margin);
    margin-inline-end: var(--dialog-placement-margin);
  }

  /* Dialog animations */
  @media (prefers-reduced-motion: no-preference) {
    .dialog:not(.dialog--no-animations),
    .dialog:not(.dialog--no-animations)::backdrop {
      transition-duration: 0.3s;
      transition-behavior: allow-discrete;
    }

    .dialog:not(.dialog--no-animations) {
      transition-property: transform, opacity, display, overlay;
    }

    .dialog:not(.dialog--no-animations)::backdrop {
      transition-property: opacity, display, overlay;
    }

    /* 1. IS-OPEN STATE */
    .dialog[open]:not(.dialog--no-animations) {
      transform: scale(1);
      opacity: 1;
    }

    /* 2. EXIT STATE */
    .dialog:not(.dialog--no-animations) {
      transform: scale(0.95);
      opacity: 0;
    }

    /* 0. BEFORE-OPEN STATE */
    @starting-style {
      .dialog[open]:not(.dialog--no-animations) {
        transform: scale(0.95);
        opacity: 0;
      }

      .dialog[open]:not(.dialog--no-animations)::backdrop {
        opacity: 0;
      }
    }
  }

  /* Dialog panel, header, body, footer */
  .dialog__panel {
    display: flex;
    flex-direction: column;
    flex: 1 1 auto;
    width: 100%;
  }

  .dialog__header {
    display: flex;
    align-items: center;
    padding: var(--modal-header-spacing);
    column-gap: 0.5rem;
    background-color: var(--modal-header-background-color);
    color: var(--modal-header-color);
  }

  :host([no-close-button]) .dialog__header {
    column-gap: 0;
  }

  .dialog__title {
    display: block;
    flex: 1 1 auto;
    padding: 0;
    margin: 0;
  }

  .dialog__body {
    display: block;
    flex: 1 1 auto;
    padding: var(--modal-body-spacing);
    overflow: auto;
    background-color: var(--modal-body-background-color);
    color: var(--modal-body-color);
  }

  .dialog__footer {
    flex: 0 0 auto;
    text-align: end;
    padding: var(--modal-footer-spacing);
    background-color: var(--modal-footer-background-color);
    color: var(--modal-footer-color);
  }

  .dialog__close {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: var(--modal-close-padding);
    border: var(--modal-close-border);
    border-radius: var(--modal-close-border-radius);
    background-color: var(--modal-close-background-color);
    color: var(--modal-close-color);
    font-size: var(--modal-close-font-size);
  }

  .dialog__close:not(:disabled) {
    cursor: pointer;
  }

  .dialog__close:disabled {
    cursor: not-allowed;
  }

  /*
   * Dialog scroll containment
   * https://developer.chrome.com/docs/modern-web-guidance/guides/ui-behaviors/prevent-page-scroll-under-modal-dialog
   */
  :host(:not([no-scroll-containment])) .dialog,
  :host(:not([no-scroll-containment])) .dialog__body {
    overscroll-behavior: contain;
  }

  :host(:not([no-scroll-containment])) .dialog::backdrop {
    overflow: hidden;
    overscroll-behavior: contain;
  }
`,i=document.createElement("template");i.innerHTML=`
  <style>${d}</style>

  <dialog part="base" class="dialog" closedby="any" aria-labelledby="title">
    <div part="panel" class="dialog__panel">
      <header part="header" class="dialog__header">
        <slot name="title" part="title" class="dialog__title" id="title"></slot>

        <form method="dialog">
          <button type="submit" part="close" class="dialog__close" aria-label="Close">
            <slot name="close">
              <svg part="close-icon" xmlns="http://www.w3.org/2000/svg" width="1.125em" height="1.125em" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M2.146 2.854a.5.5 0 1 1 .708-.708L8 7.293l5.146-5.147a.5.5 0 0 1 .708.708L8.707 8l5.147 5.146a.5.5 0 0 1-.708.708L8 8.707l-5.146 5.147a.5.5 0 0 1-.708-.708L7.293 8 2.146 2.854Z"/>
              </svg>
            </slot>
          </button>
        </form>
      </header>

      <slot part="body" class="dialog__body"></slot>

      <footer part="footer" class="dialog__footer" hidden>
        <slot name="footer"></slot>
      </footer>
    </div>
  </dialog>
`;var l=class n extends HTMLElement{static CLOSE_REQUEST_REASONS={CLOSE_BUTTON:"close-button",INVOKER:"invoker",NATIVE:"native",PROGRAMMATIC:"programmatic"};#o=null;#n=null;#a=null;constructor(){super();let o=this.shadowRoot;o||(o=this.attachShadow({mode:"open"}),o.appendChild(i.content.cloneNode(!0))),this.#o=o.querySelector("dialog"),this.#n=o.querySelector('form[method="dialog"]'),this.#a=o.querySelector('slot[name="footer"]')}static get observedAttributes(){return["open","no-header","no-animations","no-close-button","close-label","closed-by"]}attributeChangedCallback(o,e,t){if(this.#o!==null){if(o==="open"&&e!==t&&(this.open?(this.#o.classList.toggle("dialog--no-animations",this.noAnimations),this.#o.showModal(),this.#t("modal-open")):this.#o.close()),o==="closed-by"&&e!==t&&this.#o.setAttribute("closedby",this.closedBy),o==="no-header"&&e!==t){let a=this.#o.querySelector(".dialog__header");a!==null&&(a.hidden=this.noHeader)}if(o==="no-animations"&&e!==t&&this.#o.classList.toggle("dialog--no-animations",this.noAnimations),o==="no-close-button"&&e!==t){let a=this.#o.querySelector(".dialog__close");a!==null&&(a.hidden=this.noCloseButton)}o==="close-label"&&e!==t&&this.#c()}}connectedCallback(){this.#e("open"),this.#e("closedBy"),this.#e("noHeader"),this.#e("noAnimations"),this.#e("noCloseButton"),this.#e("fullscreen"),this.#e("noScrollContainment"),this.#e("placement"),this.#e("closeLabel"),this.#o?.addEventListener("close",this.#l),this.#o?.addEventListener("cancel",this.#i),this.#n?.addEventListener("submit",this.#r),this.#a?.addEventListener("slotchange",this.#d),this.addEventListener("command",this.#s)}disconnectedCallback(){this.#o?.removeEventListener("close",this.#l),this.#o?.removeEventListener("cancel",this.#i),this.#n?.removeEventListener("submit",this.#r),this.#a?.removeEventListener("slotchange",this.#d),this.removeEventListener("command",this.#s)}get open(){return this.hasAttribute("open")}set open(o){this.toggleAttribute("open",!!o)}get closedBy(){let o=this.getAttribute("closed-by");return o==="any"||o==="closerequest"||o==="none"?o:"any"}set closedBy(o){o==null?this.removeAttribute("closed-by"):this.setAttribute("closed-by",o)}get noHeader(){return this.hasAttribute("no-header")}set noHeader(o){this.toggleAttribute("no-header",!!o)}get noAnimations(){return this.hasAttribute("no-animations")}set noAnimations(o){this.toggleAttribute("no-animations",!!o)}get noCloseButton(){return this.hasAttribute("no-close-button")}set noCloseButton(o){this.toggleAttribute("no-close-button",!!o)}get fullscreen(){return this.hasAttribute("fullscreen")}set fullscreen(o){this.toggleAttribute("fullscreen",!!o)}get noScrollContainment(){return this.hasAttribute("no-scroll-containment")}set noScrollContainment(o){this.toggleAttribute("no-scroll-containment",!!o)}get placement(){let o=this.getAttribute("placement");return s.find(e=>e===o)??"center"}set placement(o){this.setAttribute("placement",o!=null?o.toString():o)}get closeLabel(){return this.getAttribute("close-label")||"Close"}set closeLabel(o){this.setAttribute("close-label",o!=null?o.toString():o)}#c(){let o=this.#o?.querySelector(".dialog__close");o&&o.setAttribute("aria-label",this.closeLabel)}#l=()=>{!this.#o||this.#o.open||(this.open=!1,this.#t("modal-close"))};#i=o=>{this.#t("modal-request-close",{reason:n.CLOSE_REQUEST_REASONS.NATIVE},{cancelable:!0})||o.preventDefault()};#r=o=>{this.#t("modal-request-close",{reason:n.CLOSE_REQUEST_REASONS.CLOSE_BUTTON},{cancelable:!0})||o.preventDefault()};#s=o=>{let e=o;if(e.command==="--modal-open"){this.show();return}e.command==="--modal-close"&&this.open&&this.#t("modal-request-close",{reason:n.CLOSE_REQUEST_REASONS.INVOKER},{cancelable:!0})&&this.hide()};#d=()=>{let o=this.#o?.querySelector(".dialog__footer")||null;o&&(o.hidden=!this.#a?.assignedElements().length)};#t(o,e,{cancelable:t=!1}={}){let a={bubbles:!0,composed:!0,cancelable:t},r=e===void 0?new Event(o,a):new CustomEvent(o,{...a,detail:e});return this.dispatchEvent(r)}#e(o){let e=this;if(Object.hasOwn(e,o)){let t=e[o];delete e[o],e[o]=t}}show(){this.open||(this.open=!0)}hide(){this.open&&(this.open=!1)}requestClose(){!this.open||!this.#t("modal-request-close",{reason:n.CLOSE_REQUEST_REASONS.PROGRAMMATIC},{cancelable:!0})||this.hide()}static define(o={}){let{prefix:e="",registry:t=globalThis.customElements}=o;if(!t)return;let a=e?`${e}-modal-element`:"modal-element";t.get(a)||t.define(a,this)}};export{l as ModalElement};
//# sourceMappingURL=modal-element.js.map
