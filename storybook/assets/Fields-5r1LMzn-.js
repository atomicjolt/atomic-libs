import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{$ as t,St as n,at as r,it as i,ot as a}from"./iframe-DXHPnTil.js";import{n as o,t as s}from"./IconButton.component-BKE3W_tE.js";import{n as c,t as l}from"./Button.component-DewGRuew.js";import{n as u,t as d}from"./Group.component-CVtgFlny.js";import{n as f,t as p}from"./Label.component-gWDy5FoX.js";import{n as m,t as h}from"./Message.component-CR-KQ3zK.js";import{n as g,t as _}from"./ErrorMessage.component-DCcW-3Vl.js";import{n as v,t as y}from"./Input.component-CUzIANPn.js";import{n as b,t as x}from"./ComboInput.component-Bb9rogIB.js";import{n as S,t as C}from"./TextField.component-gcwAdp7X.js";import{n as w,t as T}from"./CheckBox.component-D7E6LwIF.js";import{n as E,t as D}from"./TextInput.component-BKxS0yT8.js";import{n as O,t as k}from"./Example-oSjbZiDN.js";function A(e){let n={a:`a`,blockquote:`blockquote`,code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...a(),...e.components};return k||M(`Example`,!1),k.Code||M(`Example.Code`,!0),k.Rendered||M(`Example.Rendered`,!0),(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(t,{title:`Guides/Fields`}),`
`,(0,N.jsx)(n.h1,{id:`fields`,children:`Fields`}),`
`,(0,N.jsx)(n.p,{children:`Atomic Elements gives you two ways to build a form input. Both handle labelling, help text, error
messages and their ARIA wiring for you.`}),`
`,(0,N.jsxs)(n.ul,{children:[`
`,(0,N.jsxs)(n.li,{children:[(0,N.jsx)(n.strong,{children:`Input components`}),` (`,(0,N.jsx)(n.code,{children:`TextInput`}),`, `,(0,N.jsx)(n.code,{children:`CustomSelect`}),`, `,(0,N.jsx)(n.code,{children:`DatePicker`}),`, ...) take `,(0,N.jsx)(n.code,{children:`label`}),`, `,(0,N.jsx)(n.code,{children:`message`}),` and
`,(0,N.jsx)(n.code,{children:`error`}),` as props and render a fixed layout. Reach for these first.`]}),`
`,(0,N.jsxs)(n.li,{children:[(0,N.jsx)(n.strong,{children:`Field components`}),` (`,(0,N.jsx)(n.code,{children:`TextField`}),`, `,(0,N.jsx)(n.code,{children:`SelectField`}),`, ...) are composed from parts you place
yourself: `,(0,N.jsx)(n.code,{children:`<Label>`}),`, `,(0,N.jsx)(n.code,{children:`<Input>`}),`, `,(0,N.jsx)(n.code,{children:`<Message>`}),`, `,(0,N.jsx)(n.code,{children:`<ErrorMessage>`}),`. Use them when you need a layout
the input components don't offer.`]}),`
`]}),`
`,(0,N.jsxs)(k,{children:[(0,N.jsx)(k.Rendered,{children:(0,N.jsx)(D,{label:`Course name`,message:`Shown to students`,size:`full`})}),(0,N.jsx)(k.Code,{children:(0,N.jsx)(n.pre,{children:(0,N.jsx)(n.code,{className:`language-tsx`,children:`<TextInput label="Course name" message="Shown to students" />
`})})})]}),`
`,(0,N.jsx)(n.h2,{id:`props-or-composition`,children:`Props or composition`}),`
`,(0,N.jsxs)(n.p,{children:[(0,N.jsx)(n.code,{children:`TextInput`}),` is built on `,(0,N.jsx)(n.code,{children:`TextField`}),`, and the two have the same accessibility behavior. The
difference is how much of the markup you control. With the composition API, `,(0,N.jsx)(n.code,{children:`TextField`}),` manages
the value and the ARIA wiring between the parts, and you place them. For example, put the message
below the input instead of above it:`]}),`
`,(0,N.jsxs)(k,{children:[(0,N.jsx)(k.Rendered,{children:(0,N.jsxs)(C,{size:`full`,children:[(0,N.jsx)(p,{children:`Label`}),(0,N.jsx)(y,{}),(0,N.jsx)(h,{children:`Message`})]})}),(0,N.jsx)(k.Code,{children:(0,N.jsx)(n.pre,{children:(0,N.jsx)(n.code,{className:`language-tsx`,children:`<TextField>
  <Label>Label</Label>
  <Input />
  <Message>Message</Message>
</TextField>
`})})})]}),`
`,(0,N.jsxs)(n.table,{children:[(0,N.jsx)(n.thead,{children:(0,N.jsxs)(n.tr,{children:[(0,N.jsx)(n.th,{}),(0,N.jsx)(n.th,{children:`Props API`}),(0,N.jsx)(n.th,{children:`Composition API`})]})}),(0,N.jsxs)(n.tbody,{children:[(0,N.jsxs)(n.tr,{children:[(0,N.jsx)(n.td,{children:`Examples`}),(0,N.jsxs)(n.td,{children:[(0,N.jsx)(n.code,{children:`TextInput`}),`, `,(0,N.jsx)(n.code,{children:`NumberInput`}),`, `,(0,N.jsx)(n.code,{children:`CustomSelect`}),`, `,(0,N.jsx)(n.code,{children:`DatePicker`})]}),(0,N.jsxs)(n.td,{children:[(0,N.jsx)(n.code,{children:`TextField`}),`, `,(0,N.jsx)(n.code,{children:`NumberField`}),`, `,(0,N.jsx)(n.code,{children:`SelectField`}),`, `,(0,N.jsx)(n.code,{children:`DateField`})]})]}),(0,N.jsxs)(n.tr,{children:[(0,N.jsx)(n.td,{children:`Markup and layout`}),(0,N.jsx)(n.td,{children:`Fixed`}),(0,N.jsx)(n.td,{children:`Yours`})]}),(0,N.jsxs)(n.tr,{children:[(0,N.jsx)(n.td,{children:`Label, help text, error`}),(0,N.jsxs)(n.td,{children:[(0,N.jsx)(n.code,{children:`label`}),`, `,(0,N.jsx)(n.code,{children:`message`}),`, `,(0,N.jsx)(n.code,{children:`error`}),` props`]}),(0,N.jsxs)(n.td,{children:[(0,N.jsx)(n.code,{children:`<Label>`}),`, `,(0,N.jsx)(n.code,{children:`<Message>`}),`, `,(0,N.jsx)(n.code,{children:`<ErrorMessage>`}),` children`]})]}),(0,N.jsxs)(n.tr,{children:[(0,N.jsx)(n.td,{children:`Extra elements (buttons, icons) inside the field`}),(0,N.jsx)(n.td,{children:`Not supported`}),(0,N.jsxs)(n.td,{children:[`Any, with `,(0,N.jsx)(n.code,{children:`Group`}),` or `,(0,N.jsx)(n.code,{children:`ComboInput`}),` (see `,(0,N.jsx)(n.a,{href:`#composing-a-field`,children:`Composing a field`}),`)`]})]}),(0,N.jsxs)(n.tr,{children:[(0,N.jsx)(n.td,{children:`Floating label variant`}),(0,N.jsx)(n.td,{children:(0,N.jsx)(n.code,{children:`variant="floating"`})}),(0,N.jsx)(n.td,{children:`Build it yourself`})]}),(0,N.jsxs)(n.tr,{children:[(0,N.jsxs)(n.td,{children:[`Used by `,(0,N.jsx)(n.code,{children:`@atomicjolt/forms`})]}),(0,N.jsxs)(n.td,{children:[(0,N.jsx)(n.code,{children:`Form.TextInput`}),`, `,(0,N.jsx)(n.code,{children:`Form.NumberInput`}),`, ...`]}),(0,N.jsxs)(n.td,{children:[`Composed fields with `,(0,N.jsx)(n.code,{children:`Form.ErrorMessage`})]})]})]})]}),`
`,(0,N.jsxs)(n.blockquote,{children:[`
`,(0,N.jsx)(n.p,{children:(0,N.jsx)(n.strong,{children:`Tip`})}),`
`,(0,N.jsx)(n.p,{children:`Start with the props API. It covers most forms and keeps them consistent. Switch to the
composition API for a field that needs a layout the props API doesn't offer.`}),`
`]}),`
`,(0,N.jsx)(n.h2,{id:`which-component-to-use`,children:`Which component to use`}),`
`,(0,N.jsxs)(n.table,{children:[(0,N.jsx)(n.thead,{children:(0,N.jsxs)(n.tr,{children:[(0,N.jsx)(n.th,{children:`Input type`}),(0,N.jsx)(n.th,{children:`Input component (props)`}),(0,N.jsx)(n.th,{children:`Field component (composition)`})]})}),(0,N.jsxs)(n.tbody,{children:[(0,N.jsxs)(n.tr,{children:[(0,N.jsx)(n.td,{children:`Single-line text`}),(0,N.jsx)(n.td,{children:(0,N.jsx)(n.code,{children:`TextInput`})}),(0,N.jsx)(n.td,{children:(0,N.jsx)(n.code,{children:`TextField`})})]}),(0,N.jsxs)(n.tr,{children:[(0,N.jsx)(n.td,{children:`Multi-line text`}),(0,N.jsx)(n.td,{children:(0,N.jsx)(n.code,{children:`TextAreaInput`})}),(0,N.jsxs)(n.td,{children:[(0,N.jsx)(n.code,{children:`TextField`}),` with `,(0,N.jsx)(n.code,{children:`<TextArea>`})]})]}),(0,N.jsxs)(n.tr,{children:[(0,N.jsx)(n.td,{children:`Number`}),(0,N.jsx)(n.td,{children:(0,N.jsx)(n.code,{children:`NumberInput`})}),(0,N.jsx)(n.td,{children:(0,N.jsx)(n.code,{children:`NumberField`})})]}),(0,N.jsxs)(n.tr,{children:[(0,N.jsx)(n.td,{children:`Search`}),(0,N.jsx)(n.td,{children:(0,N.jsx)(n.code,{children:`SearchInput`})}),(0,N.jsx)(n.td,{children:(0,N.jsx)(n.code,{children:`SearchField`})})]}),(0,N.jsxs)(n.tr,{children:[(0,N.jsx)(n.td,{children:`Select one`}),(0,N.jsxs)(n.td,{children:[(0,N.jsx)(n.code,{children:`CustomSelect`}),` (styled), `,(0,N.jsx)(n.code,{children:`Select`}),` (native `,(0,N.jsx)(n.code,{children:`<select>`}),`)`]}),(0,N.jsx)(n.td,{children:(0,N.jsx)(n.code,{children:`SelectField`})})]}),(0,N.jsxs)(n.tr,{children:[(0,N.jsx)(n.td,{children:`Select many`}),(0,N.jsx)(n.td,{children:(0,N.jsx)(n.code,{children:`MultiSelect`})}),(0,N.jsx)(n.td,{children:(0,N.jsx)(n.code,{children:`MultiSelectField`})})]}),(0,N.jsxs)(n.tr,{children:[(0,N.jsx)(n.td,{children:`Autocomplete`}),(0,N.jsx)(n.td,{children:(0,N.jsx)(n.code,{children:`ComboBox`})}),(0,N.jsx)(n.td,{children:(0,N.jsx)(n.code,{children:`ComboBoxField`})})]}),(0,N.jsxs)(n.tr,{children:[(0,N.jsx)(n.td,{children:`Date`}),(0,N.jsxs)(n.td,{children:[(0,N.jsx)(n.code,{children:`DateInput`}),`, `,(0,N.jsx)(n.code,{children:`DatePicker`}),` (with calendar popup)`]}),(0,N.jsx)(n.td,{children:(0,N.jsx)(n.code,{children:`DateField`})})]}),(0,N.jsxs)(n.tr,{children:[(0,N.jsx)(n.td,{children:`Time`}),(0,N.jsx)(n.td,{children:(0,N.jsx)(n.code,{children:`TimeInput`})}),(0,N.jsx)(n.td,{})]}),(0,N.jsxs)(n.tr,{children:[(0,N.jsx)(n.td,{children:`Checkbox / switch`}),(0,N.jsxs)(n.td,{children:[(0,N.jsx)(n.code,{children:`CheckBox`}),`, `,(0,N.jsx)(n.code,{children:`ToggleSwitch`})]}),(0,N.jsx)(n.td,{})]}),(0,N.jsxs)(n.tr,{children:[(0,N.jsx)(n.td,{children:`Radio buttons`}),(0,N.jsxs)(n.td,{children:[(0,N.jsx)(n.code,{children:`RadioGroup`}),` with `,(0,N.jsx)(n.code,{children:`Radio`})]}),(0,N.jsx)(n.td,{})]}),(0,N.jsxs)(n.tr,{children:[(0,N.jsx)(n.td,{children:`File`}),(0,N.jsx)(n.td,{children:(0,N.jsx)(n.code,{children:`FileInput`})}),(0,N.jsx)(n.td,{})]}),(0,N.jsxs)(n.tr,{children:[(0,N.jsx)(n.td,{children:`Chips`}),(0,N.jsx)(n.td,{}),(0,N.jsx)(n.td,{children:(0,N.jsx)(n.code,{children:`ChipGroupField`})})]}),(0,N.jsxs)(n.tr,{children:[(0,N.jsx)(n.td,{children:`Anything else`}),(0,N.jsx)(n.td,{}),(0,N.jsxs)(n.td,{children:[(0,N.jsx)(n.code,{children:`Field`}),` (you manage the input's state)`]})]})]})]}),`
`,(0,N.jsxs)(n.p,{children:[`Each component's props are listed on its page, for example
`,(0,N.jsx)(n.a,{href:`?path=/docs/elements-inputs-text-textinput--overview`,children:`TextInput`}),`.`]}),`
`,(0,N.jsx)(n.h2,{id:`shared-props`,children:`Shared props`}),`
`,(0,N.jsx)(n.p,{children:`Input and field components share these props:`}),`
`,(0,N.jsxs)(n.table,{children:[(0,N.jsx)(n.thead,{children:(0,N.jsxs)(n.tr,{children:[(0,N.jsx)(n.th,{children:`Prop`}),(0,N.jsx)(n.th,{children:`Description`})]})}),(0,N.jsxs)(n.tbody,{children:[(0,N.jsxs)(n.tr,{children:[(0,N.jsx)(n.td,{children:(0,N.jsx)(n.code,{children:`label`})}),(0,N.jsxs)(n.td,{children:[`Visible label. Input components only; field components use a `,(0,N.jsx)(n.code,{children:`<Label>`}),` child. If there's no visible label, pass `,(0,N.jsx)(n.code,{children:`aria-label`}),`.`]})]}),(0,N.jsxs)(n.tr,{children:[(0,N.jsx)(n.td,{children:(0,N.jsx)(n.code,{children:`message`})}),(0,N.jsx)(n.td,{children:`Help text shown with the input and announced as its description.`})]}),(0,N.jsxs)(n.tr,{children:[(0,N.jsx)(n.td,{children:(0,N.jsx)(n.code,{children:`error`})}),(0,N.jsxs)(n.td,{children:[`Error text. `,(0,N.jsxs)(n.strong,{children:[`Shown only when `,(0,N.jsx)(n.code,{children:`isInvalid`}),` is true.`]})]})]}),(0,N.jsxs)(n.tr,{children:[(0,N.jsx)(n.td,{children:(0,N.jsx)(n.code,{children:`isInvalid`})}),(0,N.jsxs)(n.td,{children:[`Marks the field invalid: shows `,(0,N.jsx)(n.code,{children:`error`}),` and sets `,(0,N.jsx)(n.code,{children:`aria-invalid`}),`.`]})]}),(0,N.jsxs)(n.tr,{children:[(0,N.jsxs)(n.td,{children:[(0,N.jsx)(n.code,{children:`isRequired`}),`, `,(0,N.jsx)(n.code,{children:`isDisabled`}),`, `,(0,N.jsx)(n.code,{children:`isReadOnly`})]}),(0,N.jsxs)(n.td,{children:[`Field states. Each also adds a `,(0,N.jsx)(n.code,{children:`data-required`}),`, `,(0,N.jsx)(n.code,{children:`data-disabled`}),` or `,(0,N.jsx)(n.code,{children:`data-readonly`}),` attribute you can style.`]})]}),(0,N.jsxs)(n.tr,{children:[(0,N.jsxs)(n.td,{children:[(0,N.jsx)(n.code,{children:`value`}),` / `,(0,N.jsx)(n.code,{children:`defaultValue`}),` / `,(0,N.jsx)(n.code,{children:`onChange`})]}),(0,N.jsxs)(n.td,{children:[`Controlled or uncontrolled value. `,(0,N.jsx)(n.code,{children:`onChange`}),` receives the `,(0,N.jsx)(n.strong,{children:`value`}),`, not a DOM event.`]})]}),(0,N.jsxs)(n.tr,{children:[(0,N.jsx)(n.td,{children:(0,N.jsx)(n.code,{children:`name`})}),(0,N.jsxs)(n.td,{children:[`Name submitted with a native `,(0,N.jsx)(n.code,{children:`<form>`}),`.`]})]}),(0,N.jsxs)(n.tr,{children:[(0,N.jsx)(n.td,{children:(0,N.jsx)(n.code,{children:`size`})}),(0,N.jsxs)(n.td,{children:[`Width: `,(0,N.jsx)(n.code,{children:`"small"`}),`, `,(0,N.jsx)(n.code,{children:`"medium"`}),`, `,(0,N.jsx)(n.code,{children:`"large"`}),`, `,(0,N.jsx)(n.code,{children:`"auto"`}),` or `,(0,N.jsx)(n.code,{children:`"full"`}),`. Defaults to `,(0,N.jsx)(n.code,{children:`"medium"`}),`; see `,(0,N.jsx)(n.a,{href:`#sizing`,children:`Sizing`}),`.`]})]}),(0,N.jsxs)(n.tr,{children:[(0,N.jsxs)(n.td,{children:[(0,N.jsx)(n.code,{children:`isLoading`}),` / `,(0,N.jsx)(n.code,{children:`loadingLabel`})]}),(0,N.jsxs)(n.td,{children:[`Shows a loading state. A `,(0,N.jsx)(n.code,{children:`<Loading>`}),` provider sets this for everything inside it.`]})]})]})]}),`
`,(0,N.jsx)(n.pre,{children:(0,N.jsx)(n.code,{className:`language-tsx`,children:`const [email, setEmail] = useState("");
const isInvalid = email !== "" && !email.includes("@");

<TextInput
  label="Email"
  type="email"
  value={email}
  onChange={setEmail}
  isRequired
  isInvalid={isInvalid}
  error="Enter a valid email address"
/>
`})}),`
`,(0,N.jsx)(n.h2,{id:`sizing`,children:`Sizing`}),`
`,(0,N.jsxs)(n.p,{children:[`Every input and field component defaults to `,(0,N.jsx)(n.code,{children:`size="medium"`}),`, a fixed width (200px with the
default theme). That includes the field components: a `,(0,N.jsx)(n.code,{children:`TextField`}),` without a `,(0,N.jsx)(n.code,{children:`size`}),` is as wide
as a `,(0,N.jsx)(n.code,{children:`TextInput`}),` without one.`]}),`
`,(0,N.jsxs)(n.p,{children:[`To make an input or field fill its container, pass `,(0,N.jsx)(n.code,{children:`size="full"`}),`:`]}),`
`,(0,N.jsx)(n.pre,{children:(0,N.jsx)(n.code,{className:`language-tsx`,children:`<TextInput label="Course name" size="full" />

<TextField size="full">
  <Label>Course name</Label>
  <Input />
</TextField>
`})}),`
`,(0,N.jsxs)(n.p,{children:[(0,N.jsx)(n.code,{children:`"small"`}),` and `,(0,N.jsx)(n.code,{children:`"large"`}),` are fixed widths too, and `,(0,N.jsx)(n.code,{children:`"auto"`}),` lets the content decide. The widths
come from the `,(0,N.jsx)(n.code,{children:`--size-{sm,md,lg,full}-x`}),` theme variables (see `,(0,N.jsx)(n.a,{href:`?path=/docs/elements-theming-introduction--overview`,children:`Theme`}),`).
`,(0,N.jsx)(n.code,{children:`ChipGroupField`}),` (and `,(0,N.jsx)(n.code,{children:`ChipGroup`}),`) use wider steps, so a medium chip group is 30rem.`]}),`
`,(0,N.jsx)(n.h2,{id:`composing-a-field`,children:`Composing a field`}),`
`,(0,N.jsx)(n.p,{children:`A field component manages the input's state and accessibility, and passes the right props to each
part through context. You decide which parts to render and in what order.`}),`
`,(0,N.jsxs)(k,{children:[(0,N.jsx)(k.Rendered,{children:(0,N.jsxs)(C,{size:`large`,isInvalid:!0,children:[(0,N.jsx)(p,{children:`Name`}),(0,N.jsx)(h,{children:`Enter your name`}),(0,N.jsx)(y,{}),(0,N.jsx)(_,{children:`Name is required`})]})}),(0,N.jsx)(k.Code,{children:(0,N.jsx)(n.pre,{children:(0,N.jsx)(n.code,{className:`language-tsx`,children:`import { useState } from "react";
import {
  TextField,
  Label,
  Message,
  ErrorMessage,
  Input,
} from "@atomicjolt/atomic-elements";

function NameField() {
  const [name, setName] = useState("");

  return (
    <TextField value={name} onChange={setName} isInvalid={name === ""}>
      <Label>Name</Label>
      <Message>Enter your name</Message>
      <Input />
      <ErrorMessage>Name is required</ErrorMessage>
    </TextField>
  );
}
`})})})]}),`
`,(0,N.jsx)(n.p,{children:`The parts are:`}),`
`,(0,N.jsxs)(n.table,{children:[(0,N.jsx)(n.thead,{children:(0,N.jsxs)(n.tr,{children:[(0,N.jsx)(n.th,{children:`Part`}),(0,N.jsx)(n.th,{children:`Alias`}),(0,N.jsx)(n.th,{children:`Renders`})]})}),(0,N.jsxs)(n.tbody,{children:[(0,N.jsxs)(n.tr,{children:[(0,N.jsx)(n.td,{children:(0,N.jsx)(n.code,{children:`Label`})}),(0,N.jsx)(n.td,{children:(0,N.jsx)(n.code,{children:`FieldLabel`})}),(0,N.jsxs)(n.td,{children:[`The `,(0,N.jsx)(n.code,{children:`<label>`}),`, linked to the input`]})]}),(0,N.jsxs)(n.tr,{children:[(0,N.jsx)(n.td,{children:(0,N.jsx)(n.code,{children:`Input`})}),(0,N.jsx)(n.td,{children:(0,N.jsx)(n.code,{children:`FieldInput`})}),(0,N.jsxs)(n.td,{children:[`The `,(0,N.jsx)(n.code,{children:`<input>`})]})]}),(0,N.jsxs)(n.tr,{children:[(0,N.jsx)(n.td,{children:(0,N.jsx)(n.code,{children:`TextArea`})}),(0,N.jsx)(n.td,{children:(0,N.jsx)(n.code,{children:`FieldTextArea`})}),(0,N.jsxs)(n.td,{children:[`A `,(0,N.jsx)(n.code,{children:`<textarea>`}),`, in place of `,(0,N.jsx)(n.code,{children:`Input`})]})]}),(0,N.jsxs)(n.tr,{children:[(0,N.jsx)(n.td,{children:(0,N.jsx)(n.code,{children:`Message`})}),(0,N.jsx)(n.td,{children:(0,N.jsx)(n.code,{children:`FieldMessage`})}),(0,N.jsxs)(n.td,{children:[`Help text, linked with `,(0,N.jsx)(n.code,{children:`aria-describedby`})]})]}),(0,N.jsxs)(n.tr,{children:[(0,N.jsx)(n.td,{children:(0,N.jsx)(n.code,{children:`ErrorMessage`})}),(0,N.jsx)(n.td,{children:(0,N.jsx)(n.code,{children:`FieldErrorMessage`})}),(0,N.jsx)(n.td,{children:`Error text, rendered only when the field is invalid`})]}),(0,N.jsxs)(n.tr,{children:[(0,N.jsx)(n.td,{children:(0,N.jsx)(n.code,{children:`ComboInput`})}),(0,N.jsx)(n.td,{}),(0,N.jsx)(n.td,{children:`A wrapper that draws several elements as one input box`})]})]})]}),`
`,(0,N.jsxs)(n.p,{children:[`The `,(0,N.jsx)(n.code,{children:`Field*`}),` names are aliases for the same components. Use whichever reads better in your code.`]}),`
`,(0,N.jsxs)(n.blockquote,{children:[`
`,(0,N.jsx)(n.p,{children:(0,N.jsx)(n.strong,{children:`Note`})}),`
`,(0,N.jsxs)(n.p,{children:[(0,N.jsx)(n.code,{children:`ErrorMessage`}),` renders nothing unless the field's `,(0,N.jsx)(n.code,{children:`isInvalid`}),` is true, so you can leave it in the
tree permanently.`]}),`
`]}),`
`,(0,N.jsx)(n.h3,{id:`inputs-with-buttons`,children:`Inputs with buttons`}),`
`,(0,N.jsxs)(n.p,{children:[`Because you write the markup, you can put other elements next to the input. Wrap them in a
`,(0,N.jsx)(n.a,{href:`?path=/docs/elements-layout-group--overview`,children:(0,N.jsx)(n.code,{children:`Group`})}),` with `,(0,N.jsx)(n.code,{children:`isMerged`}),` to join them visually:`]}),`
`,(0,N.jsxs)(k,{children:[(0,N.jsx)(k.Rendered,{children:(0,N.jsxs)(C,{size:`large`,children:[(0,N.jsx)(p,{children:`Invite by email`}),(0,N.jsxs)(d,{isMerged:!0,children:[(0,N.jsx)(y,{}),(0,N.jsx)(l,{variant:`border`,children:`Send`})]})]})}),(0,N.jsx)(k.Code,{children:(0,N.jsx)(n.pre,{children:(0,N.jsx)(n.code,{className:`language-tsx`,children:`<TextField>
  <Label>Invite by email</Label>
  <Group isMerged>
    <Input />
    <Button variant="border">Send</Button>
  </Group>
</TextField>
`})})})]}),`
`,(0,N.jsx)(n.h3,{id:`comboinput`,children:`ComboInput`}),`
`,(0,N.jsxs)(n.p,{children:[(0,N.jsx)(n.code,{children:`ComboInput`}),` draws an input and other elements (usually icon buttons) inside a single input border.
`,(0,N.jsx)(n.code,{children:`padding`}),` adds inner padding on the `,(0,N.jsx)(n.code,{children:`"left"`}),`, `,(0,N.jsx)(n.code,{children:`"right"`}),` or `,(0,N.jsx)(n.code,{children:`"both"`}),` sides, next to the text.`]}),`
`,(0,N.jsxs)(k,{children:[(0,N.jsx)(k.Rendered,{children:(0,N.jsx)(C,{size:`large`,"aria-label":`Search courses`,children:(0,N.jsxs)(x,{padding:`left`,children:[(0,N.jsx)(y,{placeholder:`Search courses`}),(0,N.jsx)(s,{icon:`search`,variant:`ghost`,"aria-label":`Search`})]})})}),(0,N.jsx)(k.Code,{children:(0,N.jsx)(n.pre,{children:(0,N.jsx)(n.code,{className:`language-tsx`,children:`<TextField aria-label="Search courses">
  <ComboInput padding="left">
    <Input placeholder="Search courses" />
    <IconButton icon="search" variant="ghost" aria-label="Search" />
  </ComboInput>
</TextField>
`})})})]}),`
`,(0,N.jsx)(n.h3,{id:`slots`,children:`Slots`}),`
`,(0,N.jsxs)(n.p,{children:[`Some field components give special behavior to buttons placed inside them, picked by the button's
`,(0,N.jsx)(n.code,{children:`slot`}),` prop:`]}),`
`,(0,N.jsxs)(n.table,{children:[(0,N.jsx)(n.thead,{children:(0,N.jsxs)(n.tr,{children:[(0,N.jsx)(n.th,{children:`Field`}),(0,N.jsx)(n.th,{children:`Slot`}),(0,N.jsx)(n.th,{children:`Behavior`})]})}),(0,N.jsxs)(n.tbody,{children:[(0,N.jsxs)(n.tr,{children:[(0,N.jsx)(n.td,{children:(0,N.jsx)(n.code,{children:`SearchField`})}),(0,N.jsx)(n.td,{children:(0,N.jsx)(n.code,{children:`slot="submit"`})}),(0,N.jsxs)(n.td,{children:[`Calls `,(0,N.jsx)(n.code,{children:`onSubmit`}),` with the current value, and gets a "search" label`]})]}),(0,N.jsxs)(n.tr,{children:[(0,N.jsx)(n.td,{children:(0,N.jsx)(n.code,{children:`SearchField`})}),(0,N.jsx)(n.td,{children:(0,N.jsx)(n.code,{children:`slot="clear"`})}),(0,N.jsxs)(n.td,{children:[`Clears the field, calls `,(0,N.jsx)(n.code,{children:`onClear`}),`, and gets a "Clear search" label`]})]})]})]}),`
`,(0,N.jsxs)(n.p,{children:[(0,N.jsx)(n.code,{children:`NumberField`}),` provides its own buttons instead, `,(0,N.jsx)(n.code,{children:`NumberField.IncrementButton`}),` and
`,(0,N.jsx)(n.code,{children:`NumberField.DecrementButton`}),`, and `,(0,N.jsx)(n.code,{children:`SelectField`}),` provides `,(0,N.jsx)(n.code,{children:`SelectField.Value`}),` to show the selected
item:`]}),`
`,(0,N.jsx)(n.pre,{children:(0,N.jsx)(n.code,{className:`language-tsx`,children:`<NumberField minValue={0} maxValue={10}>
  <Label>Attempts allowed</Label>
  <Group isMerged>
    <NumberField.DecrementButton icon="remove" />
    <Input />
    <NumberField.IncrementButton icon="add" />
  </Group>
</NumberField>

<SelectField>
  <Label>Grading scheme</Label>
  <Button variant="dropdown">
    <SelectField.Value placeholder="Choose a scheme" />
    <MaterialIcon icon="arrow_drop_down" />
  </Button>
  <Popover>
    <ListBox>
      <Item id="points">Points</Item>
      <Item id="percent">Percentage</Item>
      <Item id="letter">Letter grade</Item>
    </ListBox>
  </Popover>
</SelectField>
`})}),`
`,(0,N.jsxs)(n.p,{children:[`Storybook has a working example of each field component under `,(0,N.jsx)(n.strong,{children:`Fields`}),`.`]}),`
`,(0,N.jsx)(n.h2,{id:`checkboxes-and-radio-buttons`,children:`Checkboxes and radio buttons`}),`
`,(0,N.jsxs)(n.p,{children:[(0,N.jsx)(n.code,{children:`CheckBox`}),` and `,(0,N.jsx)(n.code,{children:`Radio`}),` take their label as `,(0,N.jsx)(n.code,{children:`children`}),`, and render it in a real `,(0,N.jsx)(n.code,{children:`<label>`}),` tied to
the input. `,(0,N.jsx)(n.code,{children:`message`}),` and `,(0,N.jsx)(n.code,{children:`error`}),` are rendered outside the label and linked to the input with
`,(0,N.jsx)(n.code,{children:`aria-describedby`}),`, so screen readers read the label as the name and the message as the
description.`]}),`
`,(0,N.jsxs)(k,{children:[(0,N.jsx)(k.Rendered,{children:(0,N.jsx)(T,{message:`Students can see grades as soon as they're entered`,children:(0,N.jsx)(n.p,{children:`Show grades to students`})})}),(0,N.jsx)(k.Code,{children:(0,N.jsx)(n.pre,{children:(0,N.jsx)(n.code,{className:`language-tsx`,children:`<CheckBox
  isSelected={showGrades}
  onChange={setShowGrades}
  message="Students can see grades as soon as they're entered"
>
  Show grades to students
</CheckBox>
`})})})]}),`
`,(0,N.jsxs)(n.p,{children:[(0,N.jsx)(n.code,{children:`RadioGroup`}),` takes a `,(0,N.jsx)(n.code,{children:`label`}),` prop, rendered as the group's `,(0,N.jsx)(n.code,{children:`<legend>`}),`:`]}),`
`,(0,N.jsx)(n.pre,{children:(0,N.jsx)(n.code,{className:`language-tsx`,children:`<RadioGroup label="Submission type" value={type} onChange={setType}>
  <Radio value="online">Online</Radio>
  <Radio value="paper">On paper</Radio>
</RadioGroup>
`})}),`
`,(0,N.jsx)(n.h2,{id:`building-forms`,children:`Building forms`}),`
`,(0,N.jsxs)(n.p,{children:[`Atomic Elements components are form `,(0,N.jsx)(n.em,{children:`controls`}),`: they don't track form state or run validation
rules across fields. For a simple form, put them in a native `,(0,N.jsx)(n.code,{children:`<form>`}),` and give the main button
`,(0,N.jsx)(n.code,{children:`type="submit"`}),`. Pressing Enter in a field then submits it, and each control's `,(0,N.jsx)(n.code,{children:`name`}),` is submitted
with its value:`]}),`
`,(0,N.jsx)(n.pre,{children:(0,N.jsx)(n.code,{className:`language-tsx`,children:`<form
  onSubmit={(e) => {
    e.preventDefault();
    save(new FormData(e.currentTarget));
  }}
>
  <TextInput name="title" label="Title" isRequired />
  <NumberInput name="points" label="Points" minValue={0} />
  <Button type="submit">Save</Button>
</form>
`})}),`
`,(0,N.jsxs)(n.p,{children:[`In a modal, wrap `,(0,N.jsx)(n.code,{children:`Modal.Body`}),` and `,(0,N.jsx)(n.code,{children:`Modal.Footer`}),` in the `,(0,N.jsx)(n.code,{children:`<form>`}),`; see
`,(0,N.jsx)(n.a,{href:`?path=/story/elements-overlays-modals-modal--with-form`,children:`Modal's With Form story`}),`.`]}),`
`,(0,N.jsxs)(n.p,{children:[`For more complex forms, with validation rules, errors across fields, or values that depend on each
other, use `,(0,N.jsx)(n.a,{href:`https://atomicjolt.github.io/atomic-libs/forms`,rel:`nofollow`,children:(0,N.jsx)(n.code,{children:`@atomicjolt/forms`})}),`, which connects these
components to `,(0,N.jsx)(n.a,{href:`https://react-hook-form.com/`,rel:`nofollow`,children:`react-hook-form`}),`:`]}),`
`,(0,N.jsx)(n.pre,{children:(0,N.jsx)(n.code,{className:`language-tsx`,children:`import { Form } from "@atomicjolt/forms";

<Form onSubmit={(data) => save(data)}>
  <Form.TextInput name="title" label="Title" isRequired="A title is required" />
  <Form.NumberInput name="points" label="Points" />
  <Form.SubmitButton>Save</Form.SubmitButton>
</Form>
`})}),`
`,(0,N.jsxs)(n.p,{children:[`Each `,(0,N.jsx)(n.code,{children:`Form.*`}),` input is the matching atomic-elements component, registered under its `,(0,N.jsx)(n.code,{children:`name`}),`, with
validation errors passed to its `,(0,N.jsx)(n.code,{children:`error`}),` prop for you. For forms generated from a JSON Schema, see
`,(0,N.jsx)(n.a,{href:`https://atomicjolt.github.io/atomic-libs/jsonforms`,rel:`nofollow`,children:(0,N.jsx)(n.code,{children:`@atomicjolt/jsonforms`})}),`.`]}),`
`,(0,N.jsxs)(n.p,{children:[`If you manage state yourself, the components work like any controlled React input: pass `,(0,N.jsx)(n.code,{children:`value`}),`
and `,(0,N.jsx)(n.code,{children:`onChange`}),`, compute `,(0,N.jsx)(n.code,{children:`isInvalid`}),`, and pass the message as `,(0,N.jsx)(n.code,{children:`error`}),`.`]})]})}function j(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,N.jsx)(t,{...e,children:(0,N.jsx)(A,{...e})}):A(e)}function M(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var N;function P(){return(P=e((()=>{N=n(),r(),i(),c(),u(),o(),E(),S(),f(),m(),v(),g(),b(),w(),O()})))()}P();export{j as default};