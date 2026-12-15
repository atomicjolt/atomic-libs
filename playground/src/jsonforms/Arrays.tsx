import React from "react";
import { Demo, DemoPage } from "../components/Demo";
import { Example, ExampleProps } from "./Example";

const control = (property: string, options?: object) => ({
  type: "Control",
  scope: `#/properties/${property}`,
  ...(options && { options }),
});

interface ArrayExample extends Omit<ExampleProps, "showState"> {
  title: string;
  description: React.ReactNode;
}

const examples: ArrayExample[] = [
  {
    title: "A list of values",
    description: (
      <>
        An array of strings: one input per item, with buttons to reorder and remove items and an{" "}
        <strong>Add</strong> button. Each input is named by the array's label and position.
      </>
    ),
    schema: {
      type: "object",
      properties: {
        redirectUris: {
          type: "array",
          title: "Redirect URLs",
          items: { type: "string", format: "uri" },
        },
      },
    },
    uischema: control("redirectUris"),
    data: { redirectUris: ["https://example.com/launch", "https://example.com/deep_link"] },
  },
  {
    title: "A list of objects",
    description: (
      <>
        Each item renders its fields. Without <code>options.detail</code>, that's a vertical layout
        of every property; required fields and validation work per item.
      </>
    ),
    schema: {
      type: "object",
      properties: {
        deployments: {
          type: "array",
          title: "Deployments",
          items: {
            type: "object",
            required: ["deploymentId"],
            properties: {
              deploymentId: { type: "string", title: "Deployment ID" },
              clientId: { type: "string", title: "Client ID" },
              active: { type: "boolean", title: "Active", default: true },
            },
          },
        },
      },
    },
    validationMode: "ValidateAndShow",
    uischema: control("deployments"),
    data: { deployments: [{ deploymentId: "1:abc", clientId: "10000000000001", active: true }] },
  },
  {
    title: "Laying out each item",
    description: (
      <>
        <code>options.detail</code> is the UI schema for each item, with scopes relative to the
        item. Here each contact is one row.
      </>
    ),
    schema: {
      type: "object",
      properties: {
        contacts: {
          type: "array",
          title: "Contacts",
          items: {
            type: "object",
            properties: {
              name: { type: "string", title: "Name" },
              email: { type: "string", title: "Email" },
              role: { type: "string", title: "Role", enum: ["Admin", "Instructor", "Support"] },
            },
          },
        },
      },
    },
    uischema: control("contacts", {
      detail: {
        type: "HorizontalLayout",
        elements: [
          { type: "Control", scope: "#/properties/name" },
          { type: "Control", scope: "#/properties/email" },
          { type: "Control", scope: "#/properties/role" },
        ],
      },
    }),
    data: { contacts: [{ name: "Ada Lovelace", email: "ada@example.com", role: "Admin" }] },
  },
  {
    title: "Choices: multi-select or list",
    description: (
      <>
        An array of choices is a multi-select by default. <code>options.format: "list"</code> makes
        it a list with one select per item, for when order matters or a value can repeat.
      </>
    ),
    schema: {
      type: "object",
      properties: {
        states: {
          type: "array",
          title: "States",
          items: { type: "string", enum: ["Idaho", "Nevada", "Utah", "Wyoming"] },
        },
        route: {
          type: "array",
          title: "Route (in order)",
          items: { type: "string", enum: ["Idaho", "Nevada", "Utah", "Wyoming"] },
        },
      },
    },
    uischema: {
      type: "VerticalLayout",
      elements: [control("states"), control("route", { format: "list" })],
    },
    data: { states: ["Utah"], route: ["Utah", "Idaho", "Utah"] },
  },
  {
    title: "Rules on the array's length",
    description: (
      <>
        Errors on the array itself, such as <code>minItems</code> and <code>maxItems</code>, show
        under the list.
      </>
    ),
    schema: {
      type: "object",
      properties: {
        tags: { type: "array", title: "Tags", minItems: 1, maxItems: 3, items: { type: "string" } },
      },
    },
    validationMode: "ValidateAndShow",
    uischema: control("tags"),
    data: { tags: [] },
  },
];

export function Arrays() {
  return (
    <DemoPage>
      {examples.map(({ title, description, ...example }) => (
        <Demo key={title} title={title} description={description}>
          <Example {...example} showSchema showState />
        </Demo>
      ))}
    </DemoPage>
  );
}
