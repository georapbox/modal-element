[![npm version](https://img.shields.io/npm/v/@georapbox/modal-element.svg)](https://www.npmjs.com/package/@georapbox/modal-element)
[![npm license](https://img.shields.io/npm/l/@georapbox/modal-element.svg)](https://www.npmjs.com/package/@georapbox/modal-element)

[demo]: https://georapbox.github.io/modal-element/
[example-custom-styling]: https://georapbox.github.io/modal-element#example-custom-styling
[example-prevent-close]: https://georapbox.github.io/modal-element#example-prevent-close
[license]: ./LICENSE
[changelog]: ./CHANGELOG.md

# &lt;modal-element&gt;

A custom element to create a modal, using the native [&lt;dialog&gt;](https://developer.mozilla.org/docs/Web/HTML/Element/dialog) element under the hood.

[API documentation](#api) &bull; [Demo][demo]

## Installation

```sh
npm install @georapbox/modal-element
```

## Registration

The package exports the element class without registering it by default.

### Manual registration

```js
import { ModalElement } from '@georapbox/modal-element';

ModalElement.define();
```

The element is registered only if its tag name is not already defined in the specified registry.

#### Registration options

The static `define()` method accepts an optional configuration object:

| Option | Type | Default | Description |
| ------ | ---- | ------- | ----------- |
| `prefix` | string | `""` | Prefix to prepend to the default tag name. |
| `registry` | CustomElementRegistry | `globalThis.customElements` | The registry in which to define the element. |

Alternatively, to register the element with a custom tag name prefix:

```js
ModalElement.define({ prefix: 'my' });
// Registers <my-modal-element>
```

### Automatic registration

Import the `/define` entry point to automatically register the element with its default tag name.

```js
import '@georapbox/modal-element/define';
```

## Usage

Once registered, use the custom element in your HTML:

```html
<modal-element>
  <h1 slot="title">Modal Title</h1>
  <p>Modal content</p>
  <div slot="footer">Modal footer</div>
</modal-element>
```

## Styling

By default, the component comes with minimal styling to remain as less opinionated as possible. However, you can style the various elements of the component using the available [CSS parts](#css-parts) or by overriding the default [CSS custom properties](#css-custom-properties). A working example of styling the component can be found [here][example-custom-styling].

## API

### Properties and attributes

| Property / Attribute | Type | Default | Description |
| -------------------- | ---- | ------- | ----------- |
| `open` | `boolean` | `false` | Determines whether the modal is open or not.<br><br>**NOTE:** If you create a modal-element programmatically via `document.createElement('modal-element')`, you need to append it to the DOM before setting this property to `true`. Otherwise, you will get an error like this: `Uncaught DOMException: Failed to execute 'showModal' on 'HTMLDialogElement': The element is not in a Document.` This is because the native [`showModal`](https://developer.mozilla.org/docs/Web/API/HTMLDialogElement/showModal) method of the `HTMLDialogElement` requires the element to be in the DOM before it can be called. |
| `closedBy` / `closed-by` | `'any' \| 'closerequest' \| 'none'` | `'any'` | Controls which native user interactions can dismiss the modal. The value is forwarded to the native `<dialog>` element's closedby attribute. See [Native closing behavior](#native-closing-behavior) for details. |
| `noHeader` / `no-header` | `boolean` | `false` | Determines whether the modal should have a header or not. Note, that if the modal has no header, the default close button will not be visible as well, therefore you probably need to provide an accessible way for users to dismiss the modal. |
| `noAnimations` / `no-animations`<sup>1</sup> | `boolean` | `false` | Determines whether the modal's opening and closing animations are disabled. |
| `noCloseButton` / `no-close-button` | `boolean` | `false` | Determines whether the modal should have a default close button or not. If the modal has no close button, you probably need to provide an accessible way for users to dismiss the modal. |
| `fullscreen` | `boolean` | `false` | Determines whether the modal should be displayed in fullscreen or not. Note, the `--modal-width` and `--modal-height` CSS custom properties will be overridden if this property is set to `true`. Notice that the backdrop is not visible in fullscreen mode. If you still want a full-width modal with a backdrop, you can use `--modal-width: 100%;` and `--modal-height: 100%;` instead. |
| `noScrollContainment` / `no-scroll-containment` | `boolean` | `false` | Disables the modal's scroll containment behavior when set to `true`. See [Scroll containment](#scroll-containment) for details. |
| `placement` | `'top-start' \| 'top-center' \| 'top-end' \| 'center-start' \| 'center' \| 'center-end' \| 'bottom-start' \| 'bottom-center' \| 'bottom-end'` | `'center'` | Determines the placement of the modal. Placement respects the direction of the document, eg if the document is in RTL mode, the placement will be mirrored accordingly. Note, that the placement is not applied when the modal is in fullscreen mode and it might not be visible in some cases when the modal is too large for the viewport, eg in small viewports. |
| `closeLabel` / `close-label` | `string` | `'Close'` | The accessible label for the default close button, used as its `aria-label` attribute. When providing custom text content through the `close` slot, make sure `closeLabel` matches the visible text to ensure accessibility. |

<sup>1</sup> The modal's entry/exit animations are implemented using modern CSS features, including [`@starting-style`](https://developer.mozilla.org/docs/Web/CSS/Reference/At-rules/@starting-style) and [`transition-behavior: allow-discrete`](https://developer.mozilla.org/docs/Web/CSS/transition-behavior). Browser support for these features varies, so some animations may not work as expected in certain browsers. When animations are not supported, the modal remains fully functional. Additionally, animations are disabled when the user has [reduced motion](https://developer.mozilla.org/docs/Web/CSS/@media/prefers-reduced-motion) enabled in their operating system.

All properties are reflected through their corresponding HTML attributes. When only one name is listed, the property and attribute share the same name.

### Slots

| Name | Description |
| ---- | ----------- |
| (default) | The modal's main content. |
| `title` | The modal's title, used as its accessible name via `aria-labelledby`. Displayed in the header alongside the default close button. |
| `footer` | The modal's footer content. Usually used for buttons or other actions. |
| `close` | The content of the close button in the modal's header. When providing visible text, ensure the closeLabel property matches the text. |

> [!NOTE]
> Providing a `title` slot is recommended for accessibility, even when using `no-header`. The title remains available as the dialog's accessible name, despite the header being hidden.

### CSS parts

| Name | Description |
| ---- | ----------- |
| `base` | The component's base wrapper. In this case this is the native `<dialog>` element. |
| `panel` | The modal's panel element where all the content is rendered. |
| `header` | The modal's header element. It wraps the modal's title and close button. |
| `title` | The modal's title wrapper element. |
| `close` | The default close button rendered in the modal's header. |
| `close-icon` | The default close button's icon. |
| `body` | The modal's body element, where all main content is rendered. |
| `footer` | The modal's footer element. |

### CSS custom properties

| Name | Description | Default |
| ---- | ----------- | ------- |
| `--modal-width` | The preferred width of the modal. If this width is larger than the viewport, the modal's width will adjust to fit the viewport. | `32rem` |
| `--modal-height` | The preferred height of the modal. If this height is larger than the viewport, the modal's height will adjust to fit the viewport. | `fit-content` |
| `--modal-border-color` | The modal's border color. | `initial` |
| `--modal-border-style` | The modal's border style. | `solid` |
| `--modal-border-width` | The modal's border width. | `initial` |
| `--modal-border-radius` | The modal's border radius. | `0` |
| `--modal-box-shadow` | The modal's box shadow. | `none` |
| `--modal-background-color` | The modal's background color. | `canvas` |
| `--modal-color` | The modal's foreground color. | `canvastext` |
| `--modal-header-spacing` | The amount of spacing (padding) to use for the header element. | `1rem` |
| `--modal-header-background-color` | The header's background color. | `transparent` |
| `--modal-header-color` | The header's foreground color. | `initial` |
| `--modal-body-spacing` | The amount of spacing (padding) to use for the body element. | `1rem` |
| `--modal-body-background-color` | The body's background color. | `transparent` |
| `--modal-body-color` | The body's foreground color. | `initial` |
| `--modal-footer-spacing` | The amount of spacing (padding) to use for the footer element. | `1rem` |
| `--modal-footer-background-color` | The footer's background color. | `transparent` |
| `--modal-footer-color` | The footer's foreground color. | `initial` |
| `--modal-close-padding` | The padding of the default close button. | `0.4375rem` |
| `--modal-close-border` | The border shorthand property of the default close button. | `none` |
| `--modal-close-border-radius` | The border radius shorthand property of the default close button. | `0` |
| `--modal-close-background-color` | The background color of the default close button. | `transparent` |
| `--modal-close-color` | The foreground color of the default close button. | `inherit` |
| `--modal-close-font-size` | The font size of the default close button. | `1rem` |
| `--modal-backdrop-background` | The backdrop's background shorthand property. It can be used to set the backdrop's background color, gradient, or image. | `rgba(0, 0, 0, 0.5)` |
| `--modal-backdrop-filter` | The backdrop's filter property. It can be used to set the backdrop's filter effects like blur, brightness, contrast, etc. | `none` |

### Events

| Name | Type | Description | Event Detail |
| ---- | ---- | ----------- | ------------ |
| `modal-open` | Event | Dispatched when the modal opens. | - |
| `modal-close` | Event | Dispatched when the modal closes, regardless of the closing mechanism. | - |
| `modal-request-close` | CustomEvent | Dispatched when the modal is about to close through a user interaction or a call to `requestClose()`. This event is cancelable, allowing you to prevent the modal from closing by calling `event.preventDefault()`, subject to native browser behavior. The `event.detail` object contains the reason for the close request. This event is not dispatched when using `hide()` or setting `open` to `false`. | `{ reason: 'close-button' \| 'invoker' \| 'native' \| 'programmatic' }` |

> [!NOTE]
> When dismissing the modal using the `Esc` key, the browser may not always allow the close request to be canceled. In Chromium-based browsers, pressing `Esc` repeatedly without any intervening user activation may close the modal even if `event.preventDefault()` is called on `modal-request-close`.
>
> This is intentional native `<dialog>` behavior designed to prevent websites from trapping users inside dialogs. See the [HTML specification](https://html.spec.whatwg.org/multipage/interaction.html#close-watcher-infrastructure) for more details.

### Methods

| Name | Type | Description | Arguments |
| ---- | ---- | ----------- | --------- |
| `define` | Static | Registers the custom element in the specified registry, unless already defined. | `options?: { prefix?: string, registry?: CustomElementRegistry }` |
| `show` | Instance | Opens the modal. | - |
| `hide` | Instance | Closes the modal without dispatching `modal-request-close`. | - |
| `requestClose` | Instance | Requests to close the modal by dispatching a cancelable `modal-request-close` event with the reason set to `'programmatic'`. | - |

Instance methods are only available after the custom element has been defined. Use the registry's [`whenDefined()`](https://developer.mozilla.org/docs/Web/API/CustomElementRegistry/whenDefined) method to ensure the element is registered before calling these methods.

### Static properties

Below are static properties exposed on the `ModalElement` class for consumer reference.

| Name | Type | Description |
| ---- | ---- | ----------- |
| `CLOSE_REQUEST_REASONS` | Object | Static object of stable identifiers used in the `reason` property of the `modal-request-close` event's detail object. |

## Scroll containment

By default, the modal prevents scroll chaining to the underlying page by using the CSS `overscroll-behavior` property on the native dialog, its scrollable body, and its backdrop.

Unlike traditional scroll locking techniques, this approach does not modify the document's overflow or hide its scrollbars, avoiding potential layout shifts.

This behavior can be disabled using the `no-scroll-containment` attribute.

> [!NOTE]
> Scroll containment relies on browser support for `overscroll-behavior` on non-scrollable scroll containers. In browsers that do not support this behavior, the underlying page may still scroll while the modal is open. No JavaScript fallback is provided. The modal remains otherwise fully functional.
>
> For more information, see [Prevent page scroll under a modal dialog](https://developer.chrome.com/docs/modern-web-guidance/guides/ui-behaviors/prevent-page-scroll-under-modal-dialog).

## Closing mechanisms

The modal provides the following default ways for users to dismiss it:

- By clicking the default close button in the modal's header.
- By pressing the `Esc` key on desktop browsers or using the Back button or gesture on supported mobile devices, depending on the `closed-by` value.
- By clicking outside the modal, if backdrop dismissal is enabled.

Additional close controls can be implemented using the [Invoker Commands API](#invoker-commands), allowing the modal to be dismissed declaratively without adding event listeners.

### Native closing behavior

The `closed-by` attribute controls which user interactions can dismiss the modal. It reflects its value to the native `<dialog>` element's `closedby` attribute and defaults to `'any'`.

| Value | Backdrop click | Escape / mobile Back |
| ----- | -------------- | -------------------- |
| `'any'` (default) | Closes the modal | Closes the modal |
| `'closerequest'` | Ignored | Closes the modal |
| `'none'` | Ignored | Ignored |

These settings only affect native dismissal behavior. The default close button, Invoker Commands (`--modal-close`), and the `requestClose()` method can still close the modal regardless of the `closed-by` value. Their close requests can be prevented by listening to the `modal-request-close` event and calling `event.preventDefault()`.

When native dismissal is allowed, the `modal-request-close` event is dispatched with the reason set to `'native'`. When an interaction is disabled by `closed-by`, no close request event is dispatched.

For example:

```html
<modal-element closed-by="closerequest">
  <h2 slot="title">Modal Title</h2>
  <p>Clicking outside the modal will not close it, but pressing Escape will.</p>
</modal-element>
```

> [!NOTE]
> The native [closedby](https://developer.mozilla.org/docs/Web/API/HTMLDialogElement/closedBy) attribute is not supported in all browsers. In unsupported browsers, the modal retains the browser's default dismissal behavior, which generally allows Escape or mobile Back but not backdrop clicks. The default close button and programmatic closing methods remain functional.

### Programmatic closing

The modal provides two methods for closing it programmatically: `hide()` and `requestClose()`.

- `hide()` closes the modal directly without dispatching `modal-request-close`.
- `requestClose()` dispatches a cancelable `modal-request-close` event with the reason set to `'programmatic'`. If the event is canceled, the modal remains open.

For example:

```js
const modal = document.querySelector('modal-element');

modal.addEventListener('modal-request-close', event => {
  if (hasUnsavedChanges) {
    event.preventDefault();
  }
});

modal.requestClose(); // Can be prevented
modal.hide(); // Always closes
```

## Invoker commands

Invoker Commands are supported to provide a more declarative way to handle user interactions. The modal provides the following commands:

- `--modal-open` command to open the modal
- `--modal-close` command to close the modal

Here is an example, demonstrating how to use the API to open and close the modal.

```html
<button type="button" commandfor="my-modal" command="--modal-open">Open modal</button>

<modal-element id="my-modal">
  <h5 slot="title">Modal Title</h5>
  <p>Modal content</p>
  <button slot="footer" type="button" commandfor="my-modal" command="--modal-close">Close</button>
</modal-element>
```

Closing the modal using `--modal-close` dispatches a cancelable `modal-request-close` event with the reason set to `'invoker'`. The close request can be prevented by calling `event.preventDefault()`.

> [!NOTE]
> The Invoker Commands API is [Baseline Newly Available](https://developer.mozilla.org/docs/Web/API/Invoker_Commands_API) since December 2025 and is supported in the latest versions of all major browsers. Older browser versions may not support this feature. Check [browser compatibility](https://developer.mozilla.org/docs/Web/API/Invoker_Commands_API#browser_compatibility) for more details.

## Changelog

For API updates and breaking changes, check the [CHANGELOG][changelog].

## Development setup

### Prerequisites

The project requires `Node.js` and `npm` to be installed on your environment. Preferably, use [nvm](https://github.com/nvm-sh/nvm) Node Version Manager and use the version of Node.js specified in the `.nvmrc` file by running `nvm use`.

### Install dependencies

Install the project dependencies by running the following command.

```sh
npm install
```

### Build for development

Watch for changes and start a development server by running the following command.

```sh
npm start
```

### Linting

Lint the code by running the following command.

```sh
npm run lint
```

### Testing

The tests use Playwright to run in real browsers. Install the required browser binaries if they are not already installed:

```sh
npx playwright install
```

Run the tests using any of the following commands:

```sh
npm test
npm run test:watch # watch mode
```

### Build for production

Create a production build by running the following command.

```sh
npm run build
```

### Git hooks

This repository includes a pre-commit hook that runs linting and formatting checks before each commit.

To enable the hook, run the following command from the repository root:

```sh
git config --local core.hooksPath .githooks
```

This configuration only needs to be applied once per clone and does not affect other repositories.

To verify that the hook is enabled, run:

```sh
git config --local --get core.hooksPath
```

To disable the hook, run:

```sh
git config --local --unset core.hooksPath
```

## License

[The MIT License (MIT)][license]
