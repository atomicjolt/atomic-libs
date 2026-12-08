import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{Ct as t,at as n,et as r,ot as i,st as a}from"./iframe-ByPTNf3W.js";function o(e){let t={a:`a`,blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...a(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(r,{title:`Guides/Localization`}),`
`,(0,c.jsx)(t.h1,{id:`localization`,children:`Localization`}),`
`,(0,c.jsxs)(t.p,{children:[`Atomic Elements formats dates, times and numbers for the user's locale, and lays out some
components right-to-left for RTL languages. The locale comes from the browser by default, and you
can set it with `,(0,c.jsx)(t.code,{children:`LocaleProvider`}),`.`]}),`
`,(0,c.jsxs)(t.blockquote,{children:[`
`,(0,c.jsx)(t.p,{children:(0,c.jsx)(t.strong,{children:`Note`})}),`
`,(0,c.jsxs)(t.p,{children:[`Localization support is still in progress. The library's own built-in strings are English only for
now (see `,(0,c.jsx)(t.a,{href:`#built-in-strings`,children:`Built-in strings`}),`). If a component needs better localization support,
please `,(0,c.jsx)(t.a,{href:`https://github.com/atomicjolt/atomic-libs/issues/new`,rel:`nofollow`,children:`open an issue`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`setting-the-locale`,children:`Setting the locale`}),`
`,(0,c.jsxs)(t.p,{children:[`By default the locale is the browser's language (`,(0,c.jsx)(t.code,{children:`navigator.language`}),`), and it updates if that
changes. To set it yourself, for example from the LMS launch, wrap your app in `,(0,c.jsx)(t.code,{children:`LocaleProvider`}),`
with a `,(0,c.jsx)(t.a,{href:`https://www.ietf.org/rfc/bcp/bcp47.txt`,rel:`nofollow`,children:`BCP 47`}),` language tag:`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-tsx`,children:`import { ElementsProvider, LocaleProvider } from "@atomicjolt/atomic-elements";

function Root({ locale }: { locale: string }) {
  return (
    <ElementsProvider applyDefaultStyles>
      <LocaleProvider locale={locale}>
        <App />
      </LocaleProvider>
    </ElementsProvider>
  );
}

// e.g. <Root locale="es-MX" />
`})}),`
`,(0,c.jsxs)(t.p,{children:[`In an LTI launch, the user's locale is usually in the launch's
`,(0,c.jsx)(t.code,{children:`https://purl.imsglobal.org/spec/lti/claim/launch_presentation`}),` claim (`,(0,c.jsx)(t.code,{children:`locale`}),`).`]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`LocaleProvider`}),` is React Aria's `,(0,c.jsx)(t.a,{href:`https://react-spectrum.adobe.com/react-aria/I18nProvider.html`,rel:`nofollow`,children:(0,c.jsx)(t.code,{children:`I18nProvider`})}),`
under another name, so React Aria hooks in your own code see the same locale.`]}),`
`,(0,c.jsx)(t.h2,{id:`what-the-locale-affects`,children:`What the locale affects`}),`
`,(0,c.jsxs)(t.table,{children:[(0,c.jsx)(t.thead,{children:(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.th,{children:`Area`}),(0,c.jsx)(t.th,{children:`Components`}),(0,c.jsx)(t.th,{children:`Behavior`})]})}),(0,c.jsxs)(t.tbody,{children:[(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`Dates and times`}),(0,c.jsxs)(t.td,{children:[(0,c.jsx)(t.code,{children:`DateInput`}),`, `,(0,c.jsx)(t.code,{children:`DatePicker`}),`, `,(0,c.jsx)(t.code,{children:`DateField`}),`, `,(0,c.jsx)(t.code,{children:`TimeInput`}),`, `,(0,c.jsx)(t.code,{children:`Calendar`})]}),(0,c.jsxs)(t.td,{children:[`Segment order and separators (`,(0,c.jsx)(t.code,{children:`MM/DD/YYYY`}),` vs `,(0,c.jsx)(t.code,{children:`DD.MM.YYYY`}),`), 12/24-hour time, month and weekday names, first day of the week`]})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`Numbers`}),(0,c.jsxs)(t.td,{children:[(0,c.jsx)(t.code,{children:`NumberInput`}),`, `,(0,c.jsx)(t.code,{children:`NumberField`})]}),(0,c.jsxs)(t.td,{children:[`Decimal and group separators when displaying and parsing input, plus currency, percent and unit formats from `,(0,c.jsx)(t.code,{children:`formatOptions`})]})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`Formatting`}),(0,c.jsxs)(t.td,{children:[(0,c.jsx)(t.code,{children:`FormatDate`}),`, `,(0,c.jsx)(t.code,{children:`FormatNumber`})]}),(0,c.jsxs)(t.td,{children:[`Output follows `,(0,c.jsx)(t.code,{children:`Intl.DateTimeFormat`}),` / `,(0,c.jsx)(t.code,{children:`Intl.NumberFormat`}),` for the locale`]})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`Direction`}),(0,c.jsxs)(t.td,{children:[(0,c.jsx)(t.code,{children:`CheckBox`}),`, `,(0,c.jsx)(t.code,{children:`Radio`})]}),(0,c.jsx)(t.td,{children:`Box and label positions flip in RTL locales`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`Accessibility strings`}),(0,c.jsx)(t.td,{children:`Many`}),(0,c.jsx)(t.td,{children:`Labels React Aria provides, such as a date segment's name or "Clear search", are translated`})]})]})]}),`
`,(0,c.jsxs)(t.p,{children:[`The provider doesn't set `,(0,c.jsx)(t.code,{children:`dir`}),` on your page. For RTL languages, set `,(0,c.jsx)(t.code,{children:`<html dir="rtl">`}),` yourself.`]}),`
`,(0,c.jsx)(t.h2,{id:`formatting-values`,children:`Formatting values`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`FormatDate`}),` and `,(0,c.jsx)(t.code,{children:`FormatNumber`}),` take a `,(0,c.jsx)(t.code,{children:`value`}),` and any
`,(0,c.jsx)(t.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat/DateTimeFormat#options`,rel:`nofollow`,children:(0,c.jsx)(t.code,{children:`Intl.DateTimeFormat`})}),`
or `,(0,c.jsx)(t.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat/NumberFormat#options`,rel:`nofollow`,children:(0,c.jsx)(t.code,{children:`Intl.NumberFormat`})}),`
option as props:`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-tsx`,children:`import { FormatDate, FormatNumber } from "@atomicjolt/atomic-elements";

<FormatDate value={assignment.dueAt} dateStyle="medium" timeStyle="short" />
// en-US: "Mar 4, 2026, 11:59 PM"   de-DE: "04.03.2026, 23:59"

<FormatNumber value={0.875} style="percent" />
// en-US: "88%"   fr-FR: "88 %"

<FormatNumber value={score} fallback="Not graded" />
`})}),`
`,(0,c.jsxs)(t.p,{children:[`They render `,(0,c.jsx)(t.code,{children:`fallback`}),` when `,(0,c.jsx)(t.code,{children:`value`}),` is `,(0,c.jsx)(t.code,{children:`null`}),` or `,(0,c.jsx)(t.code,{children:`undefined`}),`. Pass a function as `,(0,c.jsx)(t.code,{children:`children`}),` to
use the formatted string in your own markup:`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-tsx`,children:`<FormatDate value={submittedAt} dateStyle="long">
  {(formatted) => <Text $color="text-clr-secondary">Submitted {formatted}</Text>}
</FormatDate>
`})}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`FormatDuration`}),` formats a number of seconds as a duration. It does not use the locale.`]}),`
`,(0,c.jsxs)(t.p,{children:[`To format values in your own code, use the hooks the library re-exports from React Aria:
`,(0,c.jsx)(t.code,{children:`useDateFormatter`}),`, `,(0,c.jsx)(t.code,{children:`useNumberFormatter`}),` and `,(0,c.jsx)(t.code,{children:`useListFormatter`}),`. They return `,(0,c.jsx)(t.code,{children:`Intl`}),` formatters
for the current locale, cached between renders:`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-tsx`,children:`import { useNumberFormatter } from "@atomicjolt/atomic-elements";

function Points({ value }: { value: number }) {
  const formatter = useNumberFormatter({ maximumFractionDigits: 1 });
  return <>{formatter.format(value)} pts</>;
}
`})}),`
`,(0,c.jsx)(t.h2,{id:`date-values`,children:`Date values`}),`
`,(0,c.jsxs)(t.p,{children:[`Date and time components use `,(0,c.jsx)(t.a,{href:`https://react-spectrum.adobe.com/internationalized/date/`,rel:`nofollow`,children:(0,c.jsx)(t.code,{children:`@internationalized/date`})}),`
values (`,(0,c.jsx)(t.code,{children:`CalendarDate`}),`, `,(0,c.jsx)(t.code,{children:`CalendarDateTime`}),`, `,(0,c.jsx)(t.code,{children:`ZonedDateTime`}),`, `,(0,c.jsx)(t.code,{children:`Time`}),`) rather than JavaScript
`,(0,c.jsx)(t.code,{children:`Date`}),`s. They avoid time zone bugs and support non-Gregorian calendars. Add the package to your
app to create and convert them:`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-bash`,children:`npm install @internationalized/date
`})}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-tsx`,children:`import {
  CalendarDate,
  getLocalTimeZone,
  parseDate,
  today,
} from "@internationalized/date";
import { DatePicker } from "@atomicjolt/atomic-elements";

const [dueDate, setDueDate] = useState<CalendarDate | null>(
  parseDate("2026-03-04")
);

<DatePicker
  label="Due date"
  value={dueDate}
  onChange={setDueDate}
  minValue={today(getLocalTimeZone())}
/>

// To send to your API:
dueDate?.toString(); // "2026-03-04"
`})}),`
`,(0,c.jsx)(t.h2,{id:`built-in-strings`,children:`Built-in strings`}),`
`,(0,c.jsxs)(t.p,{children:[`A few components contain their own text: the "Loading" label, the "Select an option" placeholder,
and the accessible labels on table expand/collapse, banner dismiss, `,(0,c.jsx)(t.code,{children:`SearchInput`}),`'s submit
button and `,(0,c.jsx)(t.code,{children:`Navbar.BackButton`}),`. These are English only, unlike the labels React Aria provides
(such as "Clear search"), which are translated. Most of them can be replaced with a prop, so pass translated text from your app's
i18n library where it matters:`]}),`
`,(0,c.jsxs)(t.table,{children:[(0,c.jsx)(t.thead,{children:(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.th,{children:`Text`}),(0,c.jsx)(t.th,{children:`Prop`})]})}),(0,c.jsxs)(t.tbody,{children:[(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`"Loading"`}),(0,c.jsxs)(t.td,{children:[(0,c.jsx)(t.code,{children:`loadingLabel`}),` on the component that is loading`]})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`"Select an option"`}),(0,c.jsxs)(t.td,{children:[(0,c.jsx)(t.code,{children:`placeholder`}),` on `,(0,c.jsx)(t.code,{children:`CustomSelect`}),` / `,(0,c.jsx)(t.code,{children:`SelectField.Value`})]})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`"Items selected"`}),(0,c.jsxs)(t.td,{children:[(0,c.jsx)(t.code,{children:`selectionPlaceholder`}),` on `,(0,c.jsx)(t.code,{children:`MultiSelect`})]})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`"Back"`}),(0,c.jsxs)(t.td,{children:[(0,c.jsx)(t.code,{children:`aria-label`}),` on `,(0,c.jsx)(t.code,{children:`Navbar.BackButton`})]})]})]})]})]})}function s(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),i(),n()})))()}l();export{s as default};