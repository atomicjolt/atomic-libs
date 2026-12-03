import React, { createContext, useContext, useState } from "react";
import type { Decorator } from "@storybook/react";
import {
  Description,
  Primary,
  Stories,
  Subtitle,
  Title,
} from "@storybook/addon-docs/blocks";

/** Base URL of the forms guides on the docs site. */
export const DOCS_URL = "https://atomicjolt.github.io/atomic-libs/forms";

/** Docs page for forms stories: the Elements-specific blocks don't apply. */
export function FormsDocsPage() {
  return (
    <>
      <Title />
      <Subtitle />
      <Description />
      <Primary />
      <Stories />
    </>
  );
}

const SubmitContext = createContext<(data: unknown) => void>(() => {});

/**
 * The submit handler for a story's form: shows the submitted values next to
 * it (see `withSubmittedValues`).
 */
export function useStorySubmit() {
  return useContext(SubmitContext);
}

/**
 * Shows a story's form next to the values it last submitted, and spaces its
 * fields. A decorator, so none of this appears in the story's code snippet.
 */
export const withSubmittedValues: Decorator = (Story) => {
  const [submitted, setSubmitted] = useState<unknown>();

  return (
    <SubmitContext.Provider value={setSubmitted}>
      <div
        className="forms-story"
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(0, 36rem) minmax(0, 1fr)",
          gap: "3.2rem",
          alignItems: "start",
        }}
      >
        <style>
          {`.forms-story form { display: flex; flex-direction: column; align-items: flex-start; gap: 1.6rem; }`}
        </style>
        <div>
          <Story />
        </div>
        <SubmittedValues value={submitted} />
      </div>
    </SubmitContext.Provider>
  );
};

function SubmittedValues({ value }: { value: unknown }) {
  return (
    <div>
      <strong style={{ fontSize: "1.4rem" }}>Submitted</strong>
      <pre
        style={{
          margin: "0.8rem 0 0",
          padding: "1.2rem",
          fontSize: "1.2rem",
          borderRadius: "6px",
          background: "var(--background-clr-subtle)",
          color: "var(--text-clr)",
          whiteSpace: "pre-wrap",
        }}
      >
        {value === undefined
          ? "Nothing yet. Submit the form."
          : JSON.stringify(toDisplay(value), null, 2)}
      </pre>
    </div>
  );
}

function toDisplay(value: unknown): unknown {
  if (value instanceof File) {
    return { name: value.name, size: value.size, type: value.type };
  }
  if (Array.isArray(value)) return value.map(toDisplay);
  if (value && typeof value === "object") {
    // @internationalized/date values (dates, times) print as ISO strings.
    if ("calendar" in value || "hour" in value) return String(value);
    return Object.fromEntries(
      Object.entries(value).map(([key, v]) => [key, toDisplay(v)])
    );
  }
  return value;
}

/** Story description helper. */
export const describe = (story: string) => ({ description: { story } });

/** Show this code as the story's snippet (for examples built on hooks). */
export const exampleSource = (code: string) => ({
  source: { code, language: "tsx" as const, type: "code" as const },
});
