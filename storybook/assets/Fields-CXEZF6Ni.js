import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{Ct as t,at as n,et as r,ot as i,st as a}from"./iframe-okUocIUP.js";import{n as o,t as s}from"./IconButton.component-BkEN-I6V.js";import{n as c,t as l}from"./Button.component-Bt-tkC4C.js";import{n as u,t as d}from"./Group.component-FvUtCqnc.js";import{n as f,t as p}from"./Label.component-o6HjDE1v.js";import{n as m,t as h}from"./Message.component-ByZr3GFB.js";import{n as g,t as _}from"./ErrorMessage.component-CMTPM-qL.js";import{n as v,t as y}from"./Input.component-D7rAP5Vy.js";import{n as b,t as x}from"./ComboInput.component-Dsz8L37t.js";import{n as S,t as C}from"./TextField.component-h7wJw5T-.js";import{n as w,t as T}from"./CheckBox.component-D2O5GL_6.js";import{n as E,t as D}from"./TextInput.component-DvijHtam.js";import{n as O,t as k}from"./Example-EcfdvcE-.js";function A(e){let t={a:`a`,blockquote:`blockquote`,code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...a(),...e.components};return k||M(`Example`,!1),k.Code||M(`Example.Code`,!0),k.Rendered||M(`Example.Rendered`,!0),(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(r,{title:`Guides/Fields`}),`
`,(0,N.jsx)(t.h1,{id:`fields`,children:`Fields`}),`
`,(0,N.jsx)(t.p,{children:`Atomic Elements gives you two ways to build a form input. Both handle labelling, help text, error
messages and their ARIA wiring for you.`}),`
`,(0,N.jsxs)(t.ul,{children:[`
`,(0,N.jsxs)(t.li,{children:[(0,N.jsx)(t.strong,{children:`Input components`}),` (`,(0,N.jsx)(t.code,{children:`TextInput`}),`, `,(0,N.jsx)(t.code,{children:`CustomSelect`}),`, `,(0,N.jsx)(t.code,{children:`DatePicker`}),`, ...) take `,(0,N.jsx)(t.code,{children:`label`}),`, `,(0,N.jsx)(t.code,{children:`message`}),` and
`,(0,N.jsx)(t.code,{children:`error`}),` as props and render a fixed layout. Reach for these first.`]}),`
`,(0,N.jsxs)(t.li,{children:[(0,N.jsx)(t.strong,{children:`Field components`}),` (`,(0,N.jsx)(t.code,{children:`TextField`}),`, `,(0,N.jsx)(t.code,{children:`SelectField`}),`, ...) are composed from parts you place
yourself: `,(0,N.jsx)(t.code,{children:`<Label>`}),`, `,(0,N.jsx)(t.code,{children:`<Input>`}),`, `,(0,N.jsx)(t.code,{children:`<Message>`}),`, `,(0,N.jsx)(t.code,{children:`<ErrorMessage>`}),`. Use them when you need a layout
the input components don't offer.`]}),`
`]}),`
`,(0,N.jsxs)(k,{children:[(0,N.jsx)(k.Rendered,{children:(0,N.jsx)(D,{label:`Course name`,message:`Shown to students`,size:`full`})}),(0,N.jsx)(k.Code,{children:(0,N.jsx)(t.pre,{children:(0,N.jsx)(t.code,{className:`language-tsx`,children:`<TextInput label="Course name" message="Shown to students" />
`})})})]}),`
`,(0,N.jsx)(t.h2,{id:`props-or-composition`,children:`Props or composition`}),`
`,(0,N.jsxs)(t.p,{children:[(0,N.jsx)(t.code,{children:`TextInput`}),` is built on `,(0,N.jsx)(t.code,{children:`TextField`}),`, and the two have the same accessibility behavior. The
difference is how much of the markup you control. With the composition API, `,(0,N.jsx)(t.code,{children:`TextField`}),` manages
the value and the ARIA wiring between the parts, and you place them. For example, put the message
below the input instead of above it:`]}),`
`,(0,N.jsxs)(k,{children:[(0,N.jsx)(k.Rendered,{children:(0,N.jsxs)(C,{size:`full`,children:[(0,N.jsx)(p,{children:`Label`}),(0,N.jsx)(y,{}),(0,N.jsx)(h,{children:`Message`})]})}),(0,N.jsx)(k.Code,{children:(0,N.jsx)(t.pre,{children:(0,N.jsx)(t.code,{className:`language-tsx`,children:`<TextField>
  <Label>Label</Label>
  <Input />
  <Message>Message</Message>
</TextField>
`})})})]}),`
`,(0,N.jsxs)(t.table,{children:[(0,N.jsx)(t.thead,{children:(0,N.jsxs)(t.tr,{children:[(0,N.jsx)(t.th,{}),(0,N.jsx)(t.th,{children:`Props API`}),(0,N.jsx)(t.th,{children:`Composition API`})]})}),(0,N.jsxs)(t.tbody,{children:[(0,N.jsxs)(t.tr,{children:[(0,N.jsx)(t.td,{children:`Examples`}),(0,N.jsxs)(t.td,{children:[(0,N.jsx)(t.code,{children:`TextInput`}),`, `,(0,N.jsx)(t.code,{children:`NumberInput`}),`, `,(0,N.jsx)(t.code,{children:`CustomSelect`}),`, `,(0,N.jsx)(t.code,{children:`DatePicker`})]}),(0,N.jsxs)(t.td,{children:[(0,N.jsx)(t.code,{children:`TextField`}),`, `,(0,N.jsx)(t.code,{children:`NumberField`}),`, `,(0,N.jsx)(t.code,{children:`SelectField`}),`, `,(0,N.jsx)(t.code,{children:`DateField`})]})]}),(0,N.jsxs)(t.tr,{children:[(0,N.jsx)(t.td,{children:`Markup and layout`}),(0,N.jsx)(t.td,{children:`Fixed`}),(0,N.jsx)(t.td,{children:`Yours`})]}),(0,N.jsxs)(t.tr,{children:[(0,N.jsx)(t.td,{children:`Label, help text, error`}),(0,N.jsxs)(t.td,{children:[(0,N.jsx)(t.code,{children:`label`}),`, `,(0,N.jsx)(t.code,{children:`message`}),`, `,(0,N.jsx)(t.code,{children:`error`}),` props`]}),(0,N.jsxs)(t.td,{children:[(0,N.jsx)(t.code,{children:`<Label>`}),`, `,(0,N.jsx)(t.code,{children:`<Message>`}),`, `,(0,N.jsx)(t.code,{children:`<ErrorMessage>`}),` children`]})]}),(0,N.jsxs)(t.tr,{children:[(0,N.jsx)(t.td,{children:`Extra elements (buttons, icons) inside the field`}),(0,N.jsx)(t.td,{children:`Not supported`}),(0,N.jsxs)(t.td,{children:[`Any, with `,(0,N.jsx)(t.code,{children:`Group`}),` or `,(0,N.jsx)(t.code,{children:`ComboInput`}),` (see `,(0,N.jsx)(t.a,{href:`#composing-a-field`,children:`Composing a field`}),`)`]})]}),(0,N.jsxs)(t.tr,{children:[(0,N.jsx)(t.td,{children:`Floating label variant`}),(0,N.jsx)(t.td,{children:(0,N.jsx)(t.code,{children:`variant="floating"`})}),(0,N.jsx)(t.td,{children:`Build it yourself`})]}),(0,N.jsxs)(t.tr,{children:[(0,N.jsxs)(t.td,{children:[`Used by `,(0,N.jsx)(t.code,{children:`@atomicjolt/forms`})]}),(0,N.jsxs)(t.td,{children:[(0,N.jsx)(t.code,{children:`Form.TextInput`}),`, `,(0,N.jsx)(t.code,{children:`Form.NumberInput`}),`, ...`]}),(0,N.jsxs)(t.td,{children:[`Composed fields with `,(0,N.jsx)(t.code,{children:`Form.ErrorMessage`})]})]})]})]}),`
`,(0,N.jsxs)(t.blockquote,{children:[`
`,(0,N.jsx)(t.p,{children:(0,N.jsx)(t.strong,{children:`Tip`})}),`
`,(0,N.jsx)(t.p,{children:`Start with the props API. It covers most forms and keeps them consistent. Switch to the
composition API for a field that needs a layout the props API doesn't offer.`}),`
`]}),`
`,(0,N.jsx)(t.h2,{id:`which-component-to-use`,children:`Which component to use`}),`
`,(0,N.jsxs)(t.table,{children:[(0,N.jsx)(t.thead,{children:(0,N.jsxs)(t.tr,{children:[(0,N.jsx)(t.th,{children:`Input type`}),(0,N.jsx)(t.th,{children:`Input component (props)`}),(0,N.jsx)(t.th,{children:`Field component (composition)`})]})}),(0,N.jsxs)(t.tbody,{children:[(0,N.jsxs)(t.tr,{children:[(0,N.jsx)(t.td,{children:`Single-line text`}),(0,N.jsx)(t.td,{children:(0,N.jsx)(t.code,{children:`TextInput`})}),(0,N.jsx)(t.td,{children:(0,N.jsx)(t.code,{children:`TextField`})})]}),(0,N.jsxs)(t.tr,{children:[(0,N.jsx)(t.td,{children:`Multi-line text`}),(0,N.jsx)(t.td,{children:(0,N.jsx)(t.code,{children:`TextAreaInput`})}),(0,N.jsxs)(t.td,{children:[(0,N.jsx)(t.code,{children:`TextField`}),` with `,(0,N.jsx)(t.code,{children:`<TextArea>`})]})]}),(0,N.jsxs)(t.tr,{children:[(0,N.jsx)(t.td,{children:`Number`}),(0,N.jsx)(t.td,{children:(0,N.jsx)(t.code,{children:`NumberInput`})}),(0,N.jsx)(t.td,{children:(0,N.jsx)(t.code,{children:`NumberField`})})]}),(0,N.jsxs)(t.tr,{children:[(0,N.jsx)(t.td,{children:`Search`}),(0,N.jsx)(t.td,{children:(0,N.jsx)(t.code,{children:`SearchInput`})}),(0,N.jsx)(t.td,{children:(0,N.jsx)(t.code,{children:`SearchField`})})]}),(0,N.jsxs)(t.tr,{children:[(0,N.jsx)(t.td,{children:`Select one`}),(0,N.jsxs)(t.td,{children:[(0,N.jsx)(t.code,{children:`CustomSelect`}),` (styled), `,(0,N.jsx)(t.code,{children:`Select`}),` (native `,(0,N.jsx)(t.code,{children:`<select>`}),`)`]}),(0,N.jsx)(t.td,{children:(0,N.jsx)(t.code,{children:`SelectField`})})]}),(0,N.jsxs)(t.tr,{children:[(0,N.jsx)(t.td,{children:`Select many`}),(0,N.jsx)(t.td,{children:(0,N.jsx)(t.code,{children:`MultiSelect`})}),(0,N.jsx)(t.td,{children:(0,N.jsx)(t.code,{children:`MultiSelectField`})})]}),(0,N.jsxs)(t.tr,{children:[(0,N.jsx)(t.td,{children:`Autocomplete`}),(0,N.jsx)(t.td,{children:(0,N.jsx)(t.code,{children:`ComboBox`})}),(0,N.jsx)(t.td,{children:(0,N.jsx)(t.code,{children:`ComboBoxField`})})]}),(0,N.jsxs)(t.tr,{children:[(0,N.jsx)(t.td,{children:`Date`}),(0,N.jsxs)(t.td,{children:[(0,N.jsx)(t.code,{children:`DateInput`}),`, `,(0,N.jsx)(t.code,{children:`DatePicker`}),` (with calendar popup)`]}),(0,N.jsx)(t.td,{children:(0,N.jsx)(t.code,{children:`DateField`})})]}),(0,N.jsxs)(t.tr,{children:[(0,N.jsx)(t.td,{children:`Time`}),(0,N.jsx)(t.td,{children:(0,N.jsx)(t.code,{children:`TimeInput`})}),(0,N.jsx)(t.td,{})]}),(0,N.jsxs)(t.tr,{children:[(0,N.jsx)(t.td,{children:`Checkbox / switch`}),(0,N.jsxs)(t.td,{children:[(0,N.jsx)(t.code,{children:`CheckBox`}),`, `,(0,N.jsx)(t.code,{children:`ToggleSwitch`})]}),(0,N.jsx)(t.td,{})]}),(0,N.jsxs)(t.tr,{children:[(0,N.jsx)(t.td,{children:`Radio buttons`}),(0,N.jsxs)(t.td,{children:[(0,N.jsx)(t.code,{children:`RadioGroup`}),` with `,(0,N.jsx)(t.code,{children:`Radio`})]}),(0,N.jsx)(t.td,{})]}),(0,N.jsxs)(t.tr,{children:[(0,N.jsx)(t.td,{children:`File`}),(0,N.jsx)(t.td,{children:(0,N.jsx)(t.code,{children:`FileInput`})}),(0,N.jsx)(t.td,{})]}),(0,N.jsxs)(t.tr,{children:[(0,N.jsx)(t.td,{children:`Chips`}),(0,N.jsx)(t.td,{}),(0,N.jsx)(t.td,{children:(0,N.jsx)(t.code,{children:`ChipGroupField`})})]}),(0,N.jsxs)(t.tr,{children:[(0,N.jsx)(t.td,{children:`Anything else`}),(0,N.jsx)(t.td,{}),(0,N.jsxs)(t.td,{children:[(0,N.jsx)(t.code,{children:`Field`}),` (you manage the input's state)`]})]})]})]}),`
`,(0,N.jsxs)(t.p,{children:[`Each component's props are listed on its page, for example
`,(0,N.jsx)(t.a,{href:`?path=/docs/elements-inputs-text-textinput--overview`,children:`TextInput`}),`.`]}),`
`,(0,N.jsx)(t.h2,{id:`shared-props`,children:`Shared props`}),`
`,(0,N.jsx)(t.p,{children:`Input and field components share these props:`}),`
`,(0,N.jsxs)(t.table,{children:[(0,N.jsx)(t.thead,{children:(0,N.jsxs)(t.tr,{children:[(0,N.jsx)(t.th,{children:`Prop`}),(0,N.jsx)(t.th,{children:`Description`})]})}),(0,N.jsxs)(t.tbody,{children:[(0,N.jsxs)(t.tr,{children:[(0,N.jsx)(t.td,{children:(0,N.jsx)(t.code,{children:`label`})}),(0,N.jsxs)(t.td,{children:[`Visible label. Input components only; field components use a `,(0,N.jsx)(t.code,{children:`<Label>`}),` child. If there's no visible label, pass `,(0,N.jsx)(t.code,{children:`aria-label`}),`.`]})]}),(0,N.jsxs)(t.tr,{children:[(0,N.jsx)(t.td,{children:(0,N.jsx)(t.code,{children:`message`})}),(0,N.jsx)(t.td,{children:`Help text shown with the input and announced as its description.`})]}),(0,N.jsxs)(t.tr,{children:[(0,N.jsx)(t.td,{children:(0,N.jsx)(t.code,{children:`error`})}),(0,N.jsxs)(t.td,{children:[`Error text. `,(0,N.jsxs)(t.strong,{children:[`Shown only when `,(0,N.jsx)(t.code,{children:`isInvalid`}),` is true.`]})]})]}),(0,N.jsxs)(t.tr,{children:[(0,N.jsx)(t.td,{children:(0,N.jsx)(t.code,{children:`isInvalid`})}),(0,N.jsxs)(t.td,{children:[`Marks the field invalid: shows `,(0,N.jsx)(t.code,{children:`error`}),` and sets `,(0,N.jsx)(t.code,{children:`aria-invalid`}),`.`]})]}),(0,N.jsxs)(t.tr,{children:[(0,N.jsxs)(t.td,{children:[(0,N.jsx)(t.code,{children:`isRequired`}),`, `,(0,N.jsx)(t.code,{children:`isDisabled`}),`, `,(0,N.jsx)(t.code,{children:`isReadOnly`})]}),(0,N.jsxs)(t.td,{children:[`Field states. Each also adds a `,(0,N.jsx)(t.code,{children:`data-required`}),`, `,(0,N.jsx)(t.code,{children:`data-disabled`}),` or `,(0,N.jsx)(t.code,{children:`data-readonly`}),` attribute you can style.`]})]}),(0,N.jsxs)(t.tr,{children:[(0,N.jsxs)(t.td,{children:[(0,N.jsx)(t.code,{children:`value`}),` / `,(0,N.jsx)(t.code,{children:`defaultValue`}),` / `,(0,N.jsx)(t.code,{children:`onChange`})]}),(0,N.jsxs)(t.td,{children:[`Controlled or uncontrolled value. `,(0,N.jsx)(t.code,{children:`onChange`}),` receives the `,(0,N.jsx)(t.strong,{children:`value`}),`, not a DOM event.`]})]}),(0,N.jsxs)(t.tr,{children:[(0,N.jsx)(t.td,{children:(0,N.jsx)(t.code,{children:`name`})}),(0,N.jsxs)(t.td,{children:[`Name submitted with a native `,(0,N.jsx)(t.code,{children:`<form>`}),`.`]})]}),(0,N.jsxs)(t.tr,{children:[(0,N.jsx)(t.td,{children:(0,N.jsx)(t.code,{children:`size`})}),(0,N.jsxs)(t.td,{children:[`Width: `,(0,N.jsx)(t.code,{children:`"small"`}),`, `,(0,N.jsx)(t.code,{children:`"medium"`}),`, `,(0,N.jsx)(t.code,{children:`"large"`}),`, `,(0,N.jsx)(t.code,{children:`"auto"`}),` or `,(0,N.jsx)(t.code,{children:`"full"`}),`. Defaults to `,(0,N.jsx)(t.code,{children:`"medium"`}),`; see `,(0,N.jsx)(t.a,{href:`#sizing`,children:`Sizing`}),`.`]})]}),(0,N.jsxs)(t.tr,{children:[(0,N.jsxs)(t.td,{children:[(0,N.jsx)(t.code,{children:`isLoading`}),` / `,(0,N.jsx)(t.code,{children:`loadingLabel`})]}),(0,N.jsxs)(t.td,{children:[`Shows a loading state. A `,(0,N.jsx)(t.code,{children:`<Loading>`}),` provider sets this for everything inside it.`]})]})]})]}),`
`,(0,N.jsx)(t.pre,{children:(0,N.jsx)(t.code,{className:`language-tsx`,children:`const [email, setEmail] = useState("");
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
`,(0,N.jsx)(t.h2,{id:`sizing`,children:`Sizing`}),`
`,(0,N.jsxs)(t.p,{children:[`Every input and field component defaults to `,(0,N.jsx)(t.code,{children:`size="medium"`}),`, a fixed width (200px with the
default theme). That includes the field components: a `,(0,N.jsx)(t.code,{children:`TextField`}),` without a `,(0,N.jsx)(t.code,{children:`size`}),` is as wide
as a `,(0,N.jsx)(t.code,{children:`TextInput`}),` without one.`]}),`
`,(0,N.jsxs)(t.p,{children:[`To make an input or field fill its container, pass `,(0,N.jsx)(t.code,{children:`size="full"`}),`:`]}),`
`,(0,N.jsx)(t.pre,{children:(0,N.jsx)(t.code,{className:`language-tsx`,children:`<TextInput label="Course name" size="full" />

<TextField size="full">
  <Label>Course name</Label>
  <Input />
</TextField>
`})}),`
`,(0,N.jsxs)(t.p,{children:[(0,N.jsx)(t.code,{children:`"small"`}),` and `,(0,N.jsx)(t.code,{children:`"large"`}),` are fixed widths too, and `,(0,N.jsx)(t.code,{children:`"auto"`}),` lets the content decide. The widths
come from the `,(0,N.jsx)(t.code,{children:`--size-{sm,md,lg,full}-x`}),` theme variables (see `,(0,N.jsx)(t.a,{href:`?path=/docs/elements-theming-introduction--overview`,children:`Theme`}),`).
`,(0,N.jsx)(t.code,{children:`ChipGroupField`}),` (and `,(0,N.jsx)(t.code,{children:`ChipGroup`}),`) use wider steps, so a medium chip group is 30rem.`]}),`
`,(0,N.jsx)(t.h2,{id:`composing-a-field`,children:`Composing a field`}),`
`,(0,N.jsx)(t.p,{children:`A field component manages the input's state and accessibility, and passes the right props to each
part through context. You decide which parts to render and in what order.`}),`
`,(0,N.jsxs)(k,{children:[(0,N.jsx)(k.Rendered,{children:(0,N.jsxs)(C,{size:`large`,isInvalid:!0,children:[(0,N.jsx)(p,{children:`Name`}),(0,N.jsx)(h,{children:`Enter your name`}),(0,N.jsx)(y,{}),(0,N.jsx)(_,{children:`Name is required`})]})}),(0,N.jsx)(k.Code,{children:(0,N.jsx)(t.pre,{children:(0,N.jsx)(t.code,{className:`language-tsx`,children:`import { useState } from "react";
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
`,(0,N.jsx)(t.p,{children:`The parts are:`}),`
`,(0,N.jsxs)(t.table,{children:[(0,N.jsx)(t.thead,{children:(0,N.jsxs)(t.tr,{children:[(0,N.jsx)(t.th,{children:`Part`}),(0,N.jsx)(t.th,{children:`Alias`}),(0,N.jsx)(t.th,{children:`Renders`})]})}),(0,N.jsxs)(t.tbody,{children:[(0,N.jsxs)(t.tr,{children:[(0,N.jsx)(t.td,{children:(0,N.jsx)(t.code,{children:`Label`})}),(0,N.jsx)(t.td,{children:(0,N.jsx)(t.code,{children:`FieldLabel`})}),(0,N.jsxs)(t.td,{children:[`The `,(0,N.jsx)(t.code,{children:`<label>`}),`, linked to the input`]})]}),(0,N.jsxs)(t.tr,{children:[(0,N.jsx)(t.td,{children:(0,N.jsx)(t.code,{children:`Input`})}),(0,N.jsx)(t.td,{children:(0,N.jsx)(t.code,{children:`FieldInput`})}),(0,N.jsxs)(t.td,{children:[`The `,(0,N.jsx)(t.code,{children:`<input>`})]})]}),(0,N.jsxs)(t.tr,{children:[(0,N.jsx)(t.td,{children:(0,N.jsx)(t.code,{children:`TextArea`})}),(0,N.jsx)(t.td,{children:(0,N.jsx)(t.code,{children:`FieldTextArea`})}),(0,N.jsxs)(t.td,{children:[`A `,(0,N.jsx)(t.code,{children:`<textarea>`}),`, in place of `,(0,N.jsx)(t.code,{children:`Input`})]})]}),(0,N.jsxs)(t.tr,{children:[(0,N.jsx)(t.td,{children:(0,N.jsx)(t.code,{children:`Message`})}),(0,N.jsx)(t.td,{children:(0,N.jsx)(t.code,{children:`FieldMessage`})}),(0,N.jsxs)(t.td,{children:[`Help text, linked with `,(0,N.jsx)(t.code,{children:`aria-describedby`})]})]}),(0,N.jsxs)(t.tr,{children:[(0,N.jsx)(t.td,{children:(0,N.jsx)(t.code,{children:`ErrorMessage`})}),(0,N.jsx)(t.td,{children:(0,N.jsx)(t.code,{children:`FieldErrorMessage`})}),(0,N.jsx)(t.td,{children:`Error text, rendered only when the field is invalid`})]}),(0,N.jsxs)(t.tr,{children:[(0,N.jsx)(t.td,{children:(0,N.jsx)(t.code,{children:`ComboInput`})}),(0,N.jsx)(t.td,{}),(0,N.jsx)(t.td,{children:`A wrapper that draws several elements as one input box`})]})]})]}),`
`,(0,N.jsxs)(t.p,{children:[`The `,(0,N.jsx)(t.code,{children:`Field*`}),` names are aliases for the same components. Use whichever reads better in your code.`]}),`
`,(0,N.jsxs)(t.blockquote,{children:[`
`,(0,N.jsx)(t.p,{children:(0,N.jsx)(t.strong,{children:`Note`})}),`
`,(0,N.jsxs)(t.p,{children:[(0,N.jsx)(t.code,{children:`ErrorMessage`}),` renders nothing unless the field's `,(0,N.jsx)(t.code,{children:`isInvalid`}),` is true, so you can leave it in the
tree permanently.`]}),`
`]}),`
`,(0,N.jsx)(t.h3,{id:`inputs-with-buttons`,children:`Inputs with buttons`}),`
`,(0,N.jsxs)(t.p,{children:[`Because you write the markup, you can put other elements next to the input. Wrap them in a
`,(0,N.jsx)(t.a,{href:`?path=/docs/elements-layout-group--overview`,children:(0,N.jsx)(t.code,{children:`Group`})}),` with `,(0,N.jsx)(t.code,{children:`isMerged`}),` to join them visually:`]}),`
`,(0,N.jsxs)(k,{children:[(0,N.jsx)(k.Rendered,{children:(0,N.jsxs)(C,{size:`large`,children:[(0,N.jsx)(p,{children:`Invite by email`}),(0,N.jsxs)(d,{isMerged:!0,children:[(0,N.jsx)(y,{}),(0,N.jsx)(l,{variant:`border`,children:`Send`})]})]})}),(0,N.jsx)(k.Code,{children:(0,N.jsx)(t.pre,{children:(0,N.jsx)(t.code,{className:`language-tsx`,children:`<TextField>
  <Label>Invite by email</Label>
  <Group isMerged>
    <Input />
    <Button variant="border">Send</Button>
  </Group>
</TextField>
`})})})]}),`
`,(0,N.jsx)(t.h3,{id:`comboinput`,children:`ComboInput`}),`
`,(0,N.jsxs)(t.p,{children:[(0,N.jsx)(t.code,{children:`ComboInput`}),` draws an input and other elements (usually icon buttons) inside a single input border.
`,(0,N.jsx)(t.code,{children:`padding`}),` adds inner padding on the `,(0,N.jsx)(t.code,{children:`"left"`}),`, `,(0,N.jsx)(t.code,{children:`"right"`}),` or `,(0,N.jsx)(t.code,{children:`"both"`}),` sides, next to the text.`]}),`
`,(0,N.jsxs)(k,{children:[(0,N.jsx)(k.Rendered,{children:(0,N.jsx)(C,{size:`large`,"aria-label":`Search courses`,children:(0,N.jsxs)(x,{padding:`left`,children:[(0,N.jsx)(y,{placeholder:`Search courses`}),(0,N.jsx)(s,{icon:`search`,variant:`ghost`,"aria-label":`Search`})]})})}),(0,N.jsx)(k.Code,{children:(0,N.jsx)(t.pre,{children:(0,N.jsx)(t.code,{className:`language-tsx`,children:`<TextField aria-label="Search courses">
  <ComboInput padding="left">
    <Input placeholder="Search courses" />
    <IconButton icon="search" variant="ghost" aria-label="Search" />
  </ComboInput>
</TextField>
`})})})]}),`
`,(0,N.jsx)(t.h3,{id:`slots`,children:`Slots`}),`
`,(0,N.jsxs)(t.p,{children:[`Some field components give special behavior to buttons placed inside them, picked by the button's
`,(0,N.jsx)(t.code,{children:`slot`}),` prop:`]}),`
`,(0,N.jsxs)(t.table,{children:[(0,N.jsx)(t.thead,{children:(0,N.jsxs)(t.tr,{children:[(0,N.jsx)(t.th,{children:`Field`}),(0,N.jsx)(t.th,{children:`Slot`}),(0,N.jsx)(t.th,{children:`Behavior`})]})}),(0,N.jsxs)(t.tbody,{children:[(0,N.jsxs)(t.tr,{children:[(0,N.jsx)(t.td,{children:(0,N.jsx)(t.code,{children:`SearchField`})}),(0,N.jsx)(t.td,{children:(0,N.jsx)(t.code,{children:`slot="submit"`})}),(0,N.jsxs)(t.td,{children:[`Calls `,(0,N.jsx)(t.code,{children:`onSubmit`}),` with the current value, and gets a "search" label`]})]}),(0,N.jsxs)(t.tr,{children:[(0,N.jsx)(t.td,{children:(0,N.jsx)(t.code,{children:`SearchField`})}),(0,N.jsx)(t.td,{children:(0,N.jsx)(t.code,{children:`slot="clear"`})}),(0,N.jsxs)(t.td,{children:[`Clears the field, calls `,(0,N.jsx)(t.code,{children:`onClear`}),`, and gets a "Clear search" label`]})]})]})]}),`
`,(0,N.jsxs)(t.p,{children:[(0,N.jsx)(t.code,{children:`NumberField`}),` provides its own buttons instead, `,(0,N.jsx)(t.code,{children:`NumberField.IncrementButton`}),` and
`,(0,N.jsx)(t.code,{children:`NumberField.DecrementButton`}),`, and `,(0,N.jsx)(t.code,{children:`SelectField`}),` provides `,(0,N.jsx)(t.code,{children:`SelectField.Value`}),` to show the selected
item:`]}),`
`,(0,N.jsx)(t.pre,{children:(0,N.jsx)(t.code,{className:`language-tsx`,children:`<NumberField minValue={0} maxValue={10}>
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
`,(0,N.jsxs)(t.p,{children:[`Storybook has a working example of each field component under `,(0,N.jsx)(t.strong,{children:`Fields`}),`.`]}),`
`,(0,N.jsx)(t.h2,{id:`checkboxes-and-radio-buttons`,children:`Checkboxes and radio buttons`}),`
`,(0,N.jsxs)(t.p,{children:[(0,N.jsx)(t.code,{children:`CheckBox`}),` and `,(0,N.jsx)(t.code,{children:`Radio`}),` take their label as `,(0,N.jsx)(t.code,{children:`children`}),`, and render it in a real `,(0,N.jsx)(t.code,{children:`<label>`}),` tied to
the input. `,(0,N.jsx)(t.code,{children:`message`}),` and `,(0,N.jsx)(t.code,{children:`error`}),` are rendered outside the label and linked to the input with
`,(0,N.jsx)(t.code,{children:`aria-describedby`}),`, so screen readers read the label as the name and the message as the
description.`]}),`
`,(0,N.jsxs)(k,{children:[(0,N.jsx)(k.Rendered,{children:(0,N.jsx)(T,{message:`Students can see grades as soon as they're entered`,children:(0,N.jsx)(t.p,{children:`Show grades to students`})})}),(0,N.jsx)(k.Code,{children:(0,N.jsx)(t.pre,{children:(0,N.jsx)(t.code,{className:`language-tsx`,children:`<CheckBox
  isSelected={showGrades}
  onChange={setShowGrades}
  message="Students can see grades as soon as they're entered"
>
  Show grades to students
</CheckBox>
`})})})]}),`
`,(0,N.jsxs)(t.p,{children:[(0,N.jsx)(t.code,{children:`RadioGroup`}),` takes a `,(0,N.jsx)(t.code,{children:`label`}),` prop, rendered as the group's `,(0,N.jsx)(t.code,{children:`<legend>`}),`:`]}),`
`,(0,N.jsx)(t.pre,{children:(0,N.jsx)(t.code,{className:`language-tsx`,children:`<RadioGroup label="Submission type" value={type} onChange={setType}>
  <Radio value="online">Online</Radio>
  <Radio value="paper">On paper</Radio>
</RadioGroup>
`})}),`
`,(0,N.jsx)(t.h2,{id:`building-forms`,children:`Building forms`}),`
`,(0,N.jsxs)(t.p,{children:[`Atomic Elements components are form `,(0,N.jsx)(t.em,{children:`controls`}),`: they don't track form state or run validation
rules across fields. For a simple form, put them in a native `,(0,N.jsx)(t.code,{children:`<form>`}),` and give the main button
`,(0,N.jsx)(t.code,{children:`type="submit"`}),`. Pressing Enter in a field then submits it, and each control's `,(0,N.jsx)(t.code,{children:`name`}),` is submitted
with its value:`]}),`
`,(0,N.jsx)(t.pre,{children:(0,N.jsx)(t.code,{className:`language-tsx`,children:`<form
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
`,(0,N.jsxs)(t.p,{children:[`In a modal, wrap `,(0,N.jsx)(t.code,{children:`Modal.Body`}),` and `,(0,N.jsx)(t.code,{children:`Modal.Footer`}),` in the `,(0,N.jsx)(t.code,{children:`<form>`}),`; see
`,(0,N.jsx)(t.a,{href:`?path=/story/elements-overlays-modals-modal--with-form`,children:`Modal's With Form story`}),`.`]}),`
`,(0,N.jsxs)(t.p,{children:[`For more complex forms, with validation rules, errors across fields, or values that depend on each
other, use `,(0,N.jsx)(t.a,{href:`https://atomicjolt.github.io/atomic-libs/forms`,rel:`nofollow`,children:(0,N.jsx)(t.code,{children:`@atomicjolt/forms`})}),`, which connects these
components to `,(0,N.jsx)(t.a,{href:`https://react-hook-form.com/`,rel:`nofollow`,children:`react-hook-form`}),`:`]}),`
`,(0,N.jsx)(t.pre,{children:(0,N.jsx)(t.code,{className:`language-tsx`,children:`import { Form } from "@atomicjolt/forms";

<Form onSubmit={(data) => save(data)}>
  <Form.TextInput name="title" label="Title" isRequired="A title is required" />
  <Form.NumberInput name="points" label="Points" />
  <Form.SubmitButton>Save</Form.SubmitButton>
</Form>
`})}),`
`,(0,N.jsxs)(t.p,{children:[`Each `,(0,N.jsx)(t.code,{children:`Form.*`}),` input is the matching atomic-elements component, registered under its `,(0,N.jsx)(t.code,{children:`name`}),`, with
validation errors passed to its `,(0,N.jsx)(t.code,{children:`error`}),` prop for you. For forms generated from a JSON Schema, see
`,(0,N.jsx)(t.a,{href:`https://atomicjolt.github.io/atomic-libs/jsonforms`,rel:`nofollow`,children:(0,N.jsx)(t.code,{children:`@atomicjolt/jsonforms`})}),`.`]}),`
`,(0,N.jsxs)(t.p,{children:[`If you manage state yourself, the components work like any controlled React input: pass `,(0,N.jsx)(t.code,{children:`value`}),`
and `,(0,N.jsx)(t.code,{children:`onChange`}),`, compute `,(0,N.jsx)(t.code,{children:`isInvalid`}),`, and pass the message as `,(0,N.jsx)(t.code,{children:`error`}),`.`]})]})}function j(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,N.jsx)(t,{...e,children:(0,N.jsx)(A,{...e})}):A(e)}function M(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var N;function P(){return(P=e((()=>{N=t(),i(),n(),c(),u(),o(),E(),S(),f(),m(),v(),g(),b(),w(),O()})))()}P();export{j as default};