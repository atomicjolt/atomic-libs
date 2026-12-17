import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{$ as t,St as n,at as r,it as i,ot as a}from"./iframe-DXHPnTil.js";function o(e){let n={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...a(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(t,{title:`Guides/Accessibility`}),`
`,(0,c.jsx)(n.h1,{id:`accessibility`,children:`Accessibility`}),`
`,(0,c.jsxs)(n.p,{children:[`Atomic Elements components are built on `,(0,c.jsx)(n.a,{href:`https://react-spectrum.adobe.com/react-aria/`,rel:`nofollow`,children:`React Aria`}),`,
which handles the parts of accessibility that are easy to get wrong: ARIA roles and states,
keyboard interaction, focus management, and linking labels, descriptions and errors to their
inputs. This page covers what the library does for you, what it needs from you, and how to make
screen reader announcements.`]}),`
`,(0,c.jsx)(n.h2,{id:`what-the-components-handle`,children:`What the components handle`}),`
`,(0,c.jsxs)(n.ul,{children:[`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:`Labelling.`}),` A field's `,(0,c.jsx)(n.code,{children:`label`}),` (or `,(0,c.jsx)(n.code,{children:`<Label>`}),`) is linked to its input. `,(0,c.jsx)(n.code,{children:`message`}),` and `,(0,c.jsx)(n.code,{children:`error`}),`
are linked with `,(0,c.jsx)(n.code,{children:`aria-describedby`}),`, and `,(0,c.jsx)(n.code,{children:`isInvalid`}),` sets `,(0,c.jsx)(n.code,{children:`aria-invalid`}),`. `,(0,c.jsx)(n.code,{children:`CheckBox`}),` and `,(0,c.jsx)(n.code,{children:`Radio`}),`
render their text in a real `,(0,c.jsx)(n.code,{children:`<label>`}),`, with `,(0,c.jsx)(n.code,{children:`message`}),` and `,(0,c.jsx)(n.code,{children:`error`}),` outside it as the description.`]}),`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:`Keyboard interaction.`}),` Selects, menus, list boxes, tabs, tables, date fields and calendars
follow the `,(0,c.jsx)(n.a,{href:`https://www.w3.org/WAI/ARIA/apg/`,rel:`nofollow`,children:`ARIA Authoring Practices`}),` keyboard patterns:
arrow keys, Home/End, type-ahead, Escape to close.`]}),`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:`Focus.`}),` `,(0,c.jsx)(n.code,{children:`Modal`}),` keeps focus inside it while open, and overlays (modals, popovers, menus)
return focus to the element that opened them when they close. Focus rings show for keyboard focus, not mouse clicks.`]}),`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:`Grouping.`}),` `,(0,c.jsx)(n.code,{children:`DatePicker`}),` exposes its segments and calendar button as a labelled `,(0,c.jsx)(n.code,{children:`group`}),`, and
its calendar popup as a labelled `,(0,c.jsx)(n.code,{children:`dialog`}),`. `,(0,c.jsx)(n.code,{children:`RadioGroup`}),` renders a `,(0,c.jsx)(n.code,{children:`<fieldset>`}),` with its label as
the `,(0,c.jsx)(n.code,{children:`<legend>`}),`.`]}),`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:`Loading states.`}),` Components with `,(0,c.jsx)(n.code,{children:`isLoading`}),` announce `,(0,c.jsx)(n.code,{children:`loadingLabel`}),` (default "Loading")
instead of their content, and `,(0,c.jsx)(n.code,{children:`Table.Body`}),` marks itself busy while loading.`]}),`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:`Press events.`}),` `,(0,c.jsx)(n.code,{children:`onPress`}),` works consistently for mouse, touch, keyboard and screen readers,
which `,(0,c.jsx)(n.code,{children:`onClick`}),` alone does not.`]}),`
`]}),`
`,(0,c.jsx)(n.h2,{id:`what-you-need-to-provide`,children:`What you need to provide`}),`
`,(0,c.jsxs)(n.table,{children:[(0,c.jsx)(n.thead,{children:(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.th,{children:`Situation`}),(0,c.jsx)(n.th,{children:`What to do`})]})}),(0,c.jsxs)(n.tbody,{children:[(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.td,{children:`A field with no visible label`}),(0,c.jsxs)(n.td,{children:[`Pass `,(0,c.jsx)(n.code,{children:`aria-label`}),` (or `,(0,c.jsx)(n.code,{children:`aria-labelledby`}),` pointing at visible text).`]})]}),(0,c.jsxs)(n.tr,{children:[(0,c.jsxs)(n.td,{children:[(0,c.jsx)(n.code,{children:`IconButton`}),`, or any button with only an icon`]}),(0,c.jsxs)(n.td,{children:[`Pass `,(0,c.jsx)(n.code,{children:`aria-label`}),`: `,(0,c.jsx)(n.code,{children:`<IconButton icon="delete" aria-label="Delete assignment" />`}),`.`]})]}),(0,c.jsxs)(n.tr,{children:[(0,c.jsxs)(n.td,{children:[`A collection `,(0,c.jsx)(n.code,{children:`Item`}),` with icons or other markup`]}),(0,c.jsxs)(n.td,{children:[`Pass `,(0,c.jsx)(n.code,{children:`textValue`}),` with a plain-text version. See `,(0,c.jsx)(n.a,{href:`?path=/docs/elements-guides-collections--overview#accessibility`,children:`Collections`}),`.`]})]}),(0,c.jsxs)(n.tr,{children:[(0,c.jsxs)(n.td,{children:[(0,c.jsx)(n.code,{children:`ProgressCircle`}),`, standalone loaders`]}),(0,c.jsxs)(n.td,{children:[`Pass `,(0,c.jsx)(n.code,{children:`aria-label`}),`, or `,(0,c.jsx)(n.code,{children:`aria-labelledby`}),` pointing at visible text.`]})]}),(0,c.jsxs)(n.tr,{children:[(0,c.jsxs)(n.td,{children:[`A `,(0,c.jsx)(n.code,{children:`Modal`})]}),(0,c.jsxs)(n.td,{children:[(0,c.jsx)(n.code,{children:`Modal`}),` doesn't add a dialog role or name itself. Pass `,(0,c.jsx)(n.code,{children:`role="dialog"`}),` (or `,(0,c.jsx)(n.code,{children:`"alertdialog"`}),`) and `,(0,c.jsx)(n.code,{children:`aria-labelledby`}),` pointing at the `,(0,c.jsx)(n.code,{children:`id`}),` of its `,(0,c.jsx)(n.code,{children:`Modal.Title`}),`.`]})]}),(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.td,{children:`Headings`}),(0,c.jsxs)(n.td,{children:[`Use `,(0,c.jsx)(n.code,{children:`Heading as="h2"`}),` etc. to match the page outline; size it with `,(0,c.jsx)(n.code,{children:`$size`}),`, not by picking a different level.`]})]}),(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.td,{children:`Navigation vs. actions`}),(0,c.jsxs)(n.td,{children:[`Use `,(0,c.jsx)(n.code,{children:`href`}),` for navigation and `,(0,c.jsx)(n.code,{children:`onPress`}),` for actions. See `,(0,c.jsx)(n.a,{href:`?path=/docs/elements-guides-links-and-routing--overview`,children:`Links and routing`}),`.`]})]}),(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.td,{children:`Errors`}),(0,c.jsxs)(n.td,{children:[`Put the reason in `,(0,c.jsx)(n.code,{children:`error`}),` and set `,(0,c.jsx)(n.code,{children:`isInvalid`}),`; color alone isn't enough.`]})]})]})]}),`
`,(0,c.jsx)(n.p,{children:`Each component's Storybook page notes any props it needs for accessibility.`}),`
`,(0,c.jsx)(n.h2,{id:`focus-styles`,children:`Focus styles`}),`
`,(0,c.jsxs)(n.p,{children:[`Components draw keyboard focus rings with the `,(0,c.jsx)(n.code,{children:`outline`}),` token (built from `,(0,c.jsx)(n.code,{children:`outline-width`}),`,
`,(0,c.jsx)(n.code,{children:`outline-style`}),` and `,(0,c.jsx)(n.code,{children:`outline-clr`}),`); inputs use `,(0,c.jsx)(n.code,{children:`border-clr-focus`}),` for their focused border. If you use
`,(0,c.jsx)(n.code,{children:`applyDefaultStyles`}),`, the provider also hides the browser's default outline for mouse focus
(`,(0,c.jsx)(n.code,{children:`:focus:not(:focus-visible)`}),`) while keeping it for keyboard focus. If you restyle components, keep
a visible focus indicator.`]}),`
`,(0,c.jsx)(n.h2,{id:`color-contrast`,children:`Color contrast`}),`
`,(0,c.jsxs)(n.p,{children:[`Every text and background pair the components use in the default theme's `,(0,c.jsx)(n.code,{children:`light`}),` and `,(0,c.jsx)(n.code,{children:`dark`}),` color
schemes meets WCAG AA. If you change palette or semantic tokens in your theme, check the contrast
of your new values.`]}),`
`,(0,c.jsx)(n.h2,{id:`screen-reader-announcements`,children:`Screen reader announcements`}),`
`,(0,c.jsxs)(n.p,{children:[`Use announcements to tell screen reader users about changes that don't move focus: "Saved",
"3 results", "Upload failed". The API is compatible with
`,(0,c.jsx)(n.a,{href:`https://github.com/AlmeroSteyn/react-aria-live`,rel:`nofollow`,children:`react-aria-live`}),`, which Atomic Jolt apps used
before.`]}),`
`,(0,c.jsx)(n.h3,{id:`useannouncer`,children:(0,c.jsx)(n.code,{children:`useAnnouncer`})}),`
`,(0,c.jsx)(n.pre,{children:(0,c.jsx)(n.code,{className:`language-tsx`,children:`import { Button, useAnnouncer } from "@atomicjolt/atomic-elements";

function SaveButton({ onSave }: { onSave: () => Promise<void> }) {
  const { announcePolite, announceAssertive } = useAnnouncer();

  const save = async () => {
    try {
      await onSave();
      announcePolite("Changes saved");
    } catch {
      announceAssertive("Saving failed. Try again.");
    }
  };

  return <Button onPress={save}>Save</Button>;
}
`})}),`
`,(0,c.jsxs)(n.table,{children:[(0,c.jsx)(n.thead,{children:(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.th,{children:`Function`}),(0,c.jsx)(n.th,{children:`Description`})]})}),(0,c.jsxs)(n.tbody,{children:[(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.td,{children:(0,c.jsx)(n.code,{children:`announcePolite(message, timeout?)`})}),(0,c.jsx)(n.td,{children:`Announced when the screen reader is idle. Use for most updates.`})]}),(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.td,{children:(0,c.jsx)(n.code,{children:`announceAssertive(message, timeout?)`})}),(0,c.jsx)(n.td,{children:`Interrupts the screen reader. Use only for urgent messages such as errors.`})]}),(0,c.jsxs)(n.tr,{children:[(0,c.jsxs)(n.td,{children:[(0,c.jsx)(n.code,{children:`clearPoliteAnnouncements()`}),` / `,(0,c.jsx)(n.code,{children:`clearAssertiveAnnouncements()`})]}),(0,c.jsx)(n.td,{children:`Clear pending announcements.`})]})]})]}),`
`,(0,c.jsxs)(n.p,{children:[(0,c.jsx)(n.code,{children:`timeout`}),` is how long, in milliseconds, the message stays in the live region.`]}),`
`,(0,c.jsxs)(n.p,{children:[(0,c.jsx)(n.code,{children:`useAnnouncer`}),` works without a provider. `,(0,c.jsx)(n.code,{children:`LiveAnnouncer`}),` is still exported, so code written for
react-aria-live that wraps the app in `,(0,c.jsx)(n.code,{children:`<LiveAnnouncer>`}),` keeps working:`]}),`
`,(0,c.jsx)(n.pre,{children:(0,c.jsx)(n.code,{className:`language-tsx`,children:`import { LiveAnnouncer } from "@atomicjolt/atomic-elements";

<LiveAnnouncer>
  <App />
</LiveAnnouncer>
`})}),`
`,(0,c.jsx)(n.h3,{id:`withannouncer`,children:(0,c.jsx)(n.code,{children:`withAnnouncer`})}),`
`,(0,c.jsxs)(n.p,{children:[(0,c.jsx)(n.code,{children:`withAnnouncer`}),` passes the same functions as props, for class components:`]}),`
`,(0,c.jsx)(n.pre,{children:(0,c.jsx)(n.code,{className:`language-tsx`,children:`import { withAnnouncer } from "@atomicjolt/atomic-elements";

class Example extends React.Component<{ announcePolite: (message: string) => void }> {
  render() {
    const { announcePolite } = this.props;

    return (
      <button onClick={() => announcePolite("Hello World")}>
        Announce Hello World
      </button>
    );
  }
}

export default withAnnouncer(Example);
`})}),`
`,(0,c.jsx)(n.h3,{id:`livemessage`,children:(0,c.jsx)(n.code,{children:`LiveMessage`})}),`
`,(0,c.jsxs)(n.p,{children:[(0,c.jsx)(n.code,{children:`LiveMessage`}),` announces its `,(0,c.jsx)(n.code,{children:`message`}),` prop when it renders and whenever `,(0,c.jsx)(n.code,{children:`message`}),` changes. It
renders nothing visible.`]}),`
`,(0,c.jsx)(n.pre,{children:(0,c.jsx)(n.code,{className:`language-tsx`,children:`import { LiveMessage } from "@atomicjolt/atomic-elements";

<LiveMessage message={\`\${results.length} results\`} />
<LiveMessage message={error} assertive />
`})}),`
`,(0,c.jsxs)(n.table,{children:[(0,c.jsx)(n.thead,{children:(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.th,{children:`Prop`}),(0,c.jsx)(n.th,{children:`Default`}),(0,c.jsx)(n.th,{children:`Description`})]})}),(0,c.jsxs)(n.tbody,{children:[(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.td,{children:(0,c.jsx)(n.code,{children:`message`})}),(0,c.jsx)(n.td,{}),(0,c.jsx)(n.td,{children:`The text to announce.`})]}),(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.td,{children:(0,c.jsx)(n.code,{children:`polite`})}),(0,c.jsx)(n.td,{children:(0,c.jsx)(n.code,{children:`true`})}),(0,c.jsx)(n.td,{children:`Announce politely.`})]}),(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.td,{children:(0,c.jsx)(n.code,{children:`assertive`})}),(0,c.jsx)(n.td,{children:(0,c.jsx)(n.code,{children:`false`})}),(0,c.jsxs)(n.td,{children:[`Announce assertively. Takes precedence over `,(0,c.jsx)(n.code,{children:`polite`}),`.`]})]}),(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.td,{children:(0,c.jsx)(n.code,{children:`timeout`})}),(0,c.jsx)(n.td,{}),(0,c.jsx)(n.td,{children:`Milliseconds the message stays in the live region.`})]})]})]}),`
`,(0,c.jsxs)(n.p,{children:[(0,c.jsx)(n.code,{children:`LiveMessage`}),` exists mainly for compatibility with react-aria-live. In new code, call
`,(0,c.jsx)(n.code,{children:`useAnnouncer`}),` from the event handler that causes the change.`]})]})}function s(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=n(),r(),i()})))()}l();export{s as default};