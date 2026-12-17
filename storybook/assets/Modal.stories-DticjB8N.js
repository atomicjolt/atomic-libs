import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{Bt as t,Rt as n,St as r,n as i,r as a,zt as o}from"./iframe-DXHPnTil.js";import{n as s,t as c}from"./MaterialIcon.component-B2n-4qQ7.js";import{n as l,t as u}from"./IconButton.component-BKE3W_tE.js";import{n as d,t as f}from"./Flex.component-BMiGK84B.js";import{n as p,t as m}from"./Button.component-DewGRuew.js";import{n as h,t as g}from"./Modal.component-DbBBfwo-.js";import{c as _,f as v,l as y,r as b,u as x}from"./helpers-CEMSm09r.js";import{n as S,t as C}from"./Text.component-BECh2W-2.js";import{n as w,t as T}from"./View.component-O2VxOgjQ.js";import{n as E,t as D}from"./OverlayTrigger.component-Cauns-PD.js";import{n as O,t as k}from"./Heading.component-CSYUFAKQ.js";import{n as A,t as j}from"./TextInput.component-BKxS0yT8.js";import{n as M,t as N}from"./TextAreaInput.component-Ibm1-4FA.js";var P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y;function X(){return(X=e((()=>{o(),i(),P=n(),h(),l(),p(),s(),E(),S(),A(),M(),O(),d(),w(),v(),F=r(),t(),{expect:I,screen:L,waitFor:R,fn:z}=__STORYBOOK_MODULE_TEST__,B=a.meta({title:`Overlays/Modals/Modal`,component:g,args:{onOpenChange:z()},parameters:{layout:`centered`,docs:{story:{inline:!1,height:`400px`}}},argTypes:{...x,...b,...y,..._,$width:{...b.$width,table:{...b.$width.table,defaultValue:{summary:`"100%"`}}},$maxWidth:{...b.$maxWidth,table:{...b.$maxWidth.table,defaultValue:{summary:`"800px"`}}},$p:{...x.$p,table:{...x.$p.table,defaultValue:{summary:`"5"`}}}}}),V=B.story({render:e=>(0,F.jsxs)(g,{...e,children:[(0,F.jsxs)(g.Header,{children:[(0,F.jsx)(g.Title,{children:`Title`}),(0,F.jsx)(u,{icon:`close`,variant:`ghost`})]}),(0,F.jsx)(g.Body,{children:(0,F.jsx)(C,{$size:`3`,children:`This is the content of the modal`})}),(0,F.jsxs)(g.Footer,{children:[(0,F.jsx)(m,{variant:`secondary`,children:`Cancel`}),(0,F.jsx)(m,{variant:`primary`,children:`Save`})]})]}),args:{isOpen:!0}}),H=B.story({render:e=>(0,F.jsxs)(D,{children:[(0,F.jsx)(m,{children:`Open Modal`}),(0,F.jsx)(g,{...e,children:e=>(0,F.jsxs)(F.Fragment,{children:[(0,F.jsxs)(g.Header,{children:[(0,F.jsx)(g.Title,{children:`Modal Title`}),(0,F.jsx)(u,{icon:`close`,variant:`ghost`,"aria-label":`Close`,onPress:e})]}),(0,F.jsx)(g.Body,{children:(0,F.jsx)(C,{$size:`3`,children:`Modal Body`})}),(0,F.jsxs)(g.Footer,{children:[(0,F.jsx)(m,{variant:`secondary`,onPress:e,children:`Cancel`}),(0,F.jsx)(m,{variant:`primary`,onPress:e,children:`Save`})]})]})})]}),parameters:{docs:{source:{language:`jsx`,code:`
<OverlayTrigger>
  <Button>Open Modal</Button>
  <Modal>
    {(close) => (
      <>
        <Modal.Header>
          <Modal.Title>Modal Title</Modal.Title>
          <IconButton icon="close" variant="ghost" aria-label="Close" onPress={close} />
        </Modal.Header>
        <Modal.Body>
          <Text $size="3">Modal Body</Text>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onPress={close}>Cancel</Button>
          <Button variant="primary" onPress={close}>Save</Button>
        </Modal.Footer>
      </>
    )}
  </Modal>
</OverlayTrigger>
        `}}}}),U=B.story({render:function(e){let[t,n]=(0,P.useState)(!1);return(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(m,{onPress:()=>n(!0),children:`Open Modal`}),(0,F.jsxs)(g,{...e,isOpen:t,onOpenChange:n,children:[(0,F.jsxs)(g.Header,{children:[(0,F.jsx)(g.Title,{children:`Discard changes?`}),(0,F.jsx)(u,{icon:`close`,variant:`ghost`,"aria-label":`Close`,onPress:()=>n(!1)})]}),(0,F.jsx)(g.Body,{children:(0,F.jsx)(C,{$size:`3`,children:`You have unsaved changes. If you leave now, they will be lost.`})}),(0,F.jsxs)(g.Footer,{children:[(0,F.jsx)(m,{variant:`secondary`,onPress:()=>n(!1),children:`Keep editing`}),(0,F.jsx)(m,{variant:`error`,onPress:()=>n(!1),children:`Discard`})]})]})]})},parameters:{docs:{source:{language:`jsx`,code:`
const [isOpen, setIsOpen] = useState(false);

<Button onPress={() => setIsOpen(true)}>Open Modal</Button>
<Modal isOpen={isOpen} onOpenChange={setIsOpen}>
  <Modal.Header>
    <Modal.Title>Discard changes?</Modal.Title>
    <IconButton icon="close" variant="ghost" aria-label="Close" onPress={() => setIsOpen(false)} />
  </Modal.Header>
  <Modal.Body>
    <Text $size="3">You have unsaved changes. If you leave now, they will be lost.</Text>
  </Modal.Body>
  <Modal.Footer>
    <Button variant="secondary" onPress={() => setIsOpen(false)}>Keep editing</Button>
    <Button variant="error" onPress={() => setIsOpen(false)}>Discard</Button>
  </Modal.Footer>
</Modal>
        `}}}}),W=B.story({render:e=>(0,F.jsxs)(D,{children:[(0,F.jsx)(m,{children:`Edit profile`}),(0,F.jsx)(g,{$width:`480px`,...e,children:e=>(0,F.jsxs)(F.Fragment,{children:[(0,F.jsxs)(g.Header,{children:[(0,F.jsx)(g.Title,{children:`Edit profile`}),(0,F.jsx)(u,{icon:`close`,variant:`ghost`,"aria-label":`Close`,onPress:e})]}),(0,F.jsxs)(`form`,{onSubmit:t=>{t.preventDefault(),e()},children:[(0,F.jsx)(g.Body,{children:(0,F.jsxs)(f,{$direction:`column`,$gap:`3`,children:[(0,F.jsx)(j,{label:`Name`,defaultValue:`Ada Lovelace`,autoFocus:!0}),(0,F.jsx)(j,{label:`Email`,type:`email`,defaultValue:`ada@example.com`}),(0,F.jsx)(N,{label:`Bio`})]})}),(0,F.jsxs)(g.Footer,{children:[(0,F.jsx)(m,{variant:`secondary`,onPress:e,children:`Cancel`}),(0,F.jsx)(m,{variant:`primary`,type:`submit`,children:`Save`})]})]})]})})]}),play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`Edit profile`}));let n=await L.findByRole(`textbox`,{name:`Name`});await t.type(n,`{Enter}`),await R(()=>I(L.queryByRole(`dialog`)).not.toBeInTheDocument())},parameters:{docs:{story:{height:`520px`},source:{language:`jsx`,code:`
<OverlayTrigger>
  <Button>Edit profile</Button>
  <Modal $width="480px">
    {(close) => (
      <>
        <Modal.Header>
          <Modal.Title>Edit profile</Modal.Title>
          <IconButton icon="close" variant="ghost" aria-label="Close" onPress={close} />
        </Modal.Header>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            // Save the form's values, then close
            close();
          }}
        >
          <Modal.Body>
            <Flex $direction="column" $gap="3">
              <TextInput label="Name" defaultValue="Ada Lovelace" autoFocus />
              <TextInput label="Email" type="email" defaultValue="ada@example.com" />
              <TextAreaInput label="Bio" />
            </Flex>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onPress={close}>Cancel</Button>
            <Button variant="primary" type="submit">Save</Button>
          </Modal.Footer>
        </form>
      </>
    )}
  </Modal>
</OverlayTrigger>
        `}}}}),G=B.story({render:e=>(0,F.jsxs)(g,{...e,children:[(0,F.jsx)(g.Header,{children:(0,F.jsx)(g.Title,{children:`Terms of service`})}),(0,F.jsx)(g.Body,{style:{overflowY:`auto`},children:(0,F.jsx)(f,{$direction:`column`,$gap:`3`,children:Array.from({length:12},(e,t)=>(0,F.jsxs)(C,{$size:`3`,children:[t+1,`. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.`]},t))})}),(0,F.jsxs)(g.Footer,{children:[(0,F.jsx)(m,{variant:`secondary`,children:`Decline`}),(0,F.jsx)(m,{variant:`primary`,children:`Accept`})]})]}),args:{isOpen:!0,$maxHeight:`80vh`,style:{display:`flex`,flexDirection:`column`}},parameters:{docs:{story:{height:`500px`},source:{language:`jsx`,code:`
<Modal isOpen $maxHeight="80vh" style={{ display: "flex", flexDirection: "column" }}>
  <Modal.Header>
    <Modal.Title>Terms of service</Modal.Title>
  </Modal.Header>
  <Modal.Body style={{ overflowY: "auto" }}>
    {/* long content */}
  </Modal.Body>
  <Modal.Footer>
    <Button variant="secondary">Decline</Button>
    <Button variant="primary">Accept</Button>
  </Modal.Footer>
</Modal>
        `}}}}),K=B.story({args:{...V.input.args,$width:`400px`,children:(0,F.jsxs)(F.Fragment,{children:[(0,F.jsxs)(g.Header,{children:[(0,F.jsx)(c,{icon:`check`}),(0,F.jsx)(g.Title,{children:`Your Download is Ready!`})]}),(0,F.jsx)(g.Body,{children:(0,F.jsx)(C,{$size:`3`,children:`Your download is ready! Click the button below to download your file.`})}),(0,F.jsx)(g.Footer,{children:(0,F.jsxs)(m,{variant:`success`,children:[(0,F.jsx)(c,{icon:`download`}),`Download`]})})]})},parameters:{docs:{source:{language:`jsx`,code:`
<Modal isOpen $width="400px">
  <Modal.Header>
    <MaterialIcon icon="check" />
    <Modal.Title>Your Download is Ready!</Modal.Title>
  </Modal.Header>
  <Modal.Body>
    <Text $size="3">
      Your download is ready! Click the button below to download your file.
    </Text>
  </Modal.Body>
  <Modal.Footer>
    <Button variant="success">
      <MaterialIcon icon="download" />
      Download
    </Button>
  </Modal.Footer>
</Modal>
        `}}}}),q=B.story({args:{...V.input.args,$width:`420px`,children:(0,F.jsxs)(f,{$direction:`column`,$align:`center`,$gap:`3`,children:[(0,F.jsx)(T,{$bg:`accent-clr-subtle`,style:{color:`var(--accent-clr)`,borderRadius:`50%`,width:`64px`,height:`64px`,display:`grid`,placeItems:`center`},children:(0,F.jsx)(c,{icon:`rocket_launch`,size:`large`})}),(0,F.jsx)(k,{$size:`5`,$align:`center`,children:`Welcome to your new workspace`}),(0,F.jsx)(C,{$size:`3`,$align:`center`,$color:`text-clr-secondary`,children:`Everything is set up. Take a quick tour to see where things are, or jump straight in.`}),(0,F.jsxs)(f,{$gap:`2`,$mt:`2`,children:[(0,F.jsx)(m,{variant:`secondary`,children:`Maybe later`}),(0,F.jsx)(m,{variant:`primary`,children:`Take the tour`})]})]})}}),J=B.story({...V.input,args:{...V.input.args,isCentered:!0},parameters:{docs:{source:{language:`jsx`,code:`
<Modal isOpen isCentered>
  <Modal.Header>
    <Modal.Title>Title</Modal.Title>
    <IconButton icon="close" variant="ghost" />
  </Modal.Header>
  <Modal.Body>
    <Text $size="3">This is the content of the modal</Text>
  </Modal.Body>
  <Modal.Footer>
    <Button variant="secondary">Cancel</Button>
    <Button variant="primary">Save</Button>
  </Modal.Footer>
</Modal>
        `}}}}),Y=[`Primary`,`WithOverlayTrigger`,`Controlled`,`WithForm`,`LongContent`,`PopupModal`,`WithCustomContent`,`Centered`],V.input.parameters={...V.input.parameters,docs:{...V.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => (
    <Modal {...args}>
      <Modal.Header>
        <Modal.Title>Title</Modal.Title>
        <IconButton icon="close" variant="ghost" />
      </Modal.Header>
      <Modal.Body>
        <Text $size="3">This is the content of the modal</Text>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary">Cancel</Button>
        <Button variant="primary">Save</Button>
      </Modal.Footer>
    </Modal>
  ),
  args: {
    isOpen: true,
  },
})`,...V.input.parameters?.docs?.source},description:{story:"A modal built from its parts: `Modal.Header` (a row; `Modal.Title` grows\nto push the close button to the end), `Modal.Body` (adds space above and\nbelow) and `Modal.Footer` (right-aligns its buttons). Each part is\noptional. `isOpen` keeps this one open.",...V.input.parameters?.docs?.description}}},H.input.parameters={...H.input.parameters,docs:{...H.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => {
    return (
      <OverlayTrigger>
        <Button>Open Modal</Button>
        <Modal {...args}>
          {(close) => (
            <>
              <Modal.Header>
                <Modal.Title>Modal Title</Modal.Title>
                <IconButton
                  icon="close"
                  variant="ghost"
                  aria-label="Close"
                  onPress={close}
                />
              </Modal.Header>
              <Modal.Body>
                <Text $size="3">Modal Body</Text>
              </Modal.Body>
              <Modal.Footer>
                <Button variant="secondary" onPress={close}>
                  Cancel
                </Button>
                <Button variant="primary" onPress={close}>
                  Save
                </Button>
              </Modal.Footer>
            </>
          )}
        </Modal>
      </OverlayTrigger>
    );
  },
  parameters: {
    docs: {
      source: {
        language: "jsx",
        code: \`
<OverlayTrigger>
  <Button>Open Modal</Button>
  <Modal>
    {(close) => (
      <>
        <Modal.Header>
          <Modal.Title>Modal Title</Modal.Title>
          <IconButton icon="close" variant="ghost" aria-label="Close" onPress={close} />
        </Modal.Header>
        <Modal.Body>
          <Text $size="3">Modal Body</Text>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onPress={close}>Cancel</Button>
          <Button variant="primary" onPress={close}>Save</Button>
        </Modal.Footer>
      </>
    )}
  </Modal>
</OverlayTrigger>
        \`,
      },
    },
  },
})`,...H.input.parameters?.docs?.source},description:{story:"[`OverlayTrigger`](?path=/docs/elements-overlays-overlaytrigger--overview)\nmanages the open state: its first child (here a `Button`) opens the modal.\nPass the modal's children as a function to get a `close` function, and call\nit from the modal's buttons. Without a trigger, control the modal with\n`isOpen` and `onOpenChange`.",...H.input.parameters?.docs?.description}}},U.input.parameters={...U.input.parameters,docs:{...U.input.parameters?.docs,source:{originalSource:`meta.story({
  render: function ControlledModal(args) {
    const [isOpen, setIsOpen] = useState(false);
    return (
      <>
        <Button onPress={() => setIsOpen(true)}>Open Modal</Button>
        <Modal {...args} isOpen={isOpen} onOpenChange={setIsOpen}>
          <Modal.Header>
            <Modal.Title>Discard changes?</Modal.Title>
            <IconButton
              icon="close"
              variant="ghost"
              aria-label="Close"
              onPress={() => setIsOpen(false)}
            />
          </Modal.Header>
          <Modal.Body>
            <Text $size="3">
              You have unsaved changes. If you leave now, they will be lost.
            </Text>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onPress={() => setIsOpen(false)}>
              Keep editing
            </Button>
            <Button variant="error" onPress={() => setIsOpen(false)}>
              Discard
            </Button>
          </Modal.Footer>
        </Modal>
      </>
    );
  },
  parameters: {
    docs: {
      source: {
        language: "jsx",
        code: \`
const [isOpen, setIsOpen] = useState(false);

<Button onPress={() => setIsOpen(true)}>Open Modal</Button>
<Modal isOpen={isOpen} onOpenChange={setIsOpen}>
  <Modal.Header>
    <Modal.Title>Discard changes?</Modal.Title>
    <IconButton icon="close" variant="ghost" aria-label="Close" onPress={() => setIsOpen(false)} />
  </Modal.Header>
  <Modal.Body>
    <Text $size="3">You have unsaved changes. If you leave now, they will be lost.</Text>
  </Modal.Body>
  <Modal.Footer>
    <Button variant="secondary" onPress={() => setIsOpen(false)}>Keep editing</Button>
    <Button variant="error" onPress={() => setIsOpen(false)}>Discard</Button>
  </Modal.Footer>
</Modal>
        \`,
      },
    },
  },
})`,...U.input.parameters?.docs?.source},description:{story:"Without `OverlayTrigger`, keep the open state yourself: pass it as\n`isOpen`, and update it from `onOpenChange` (called when the user presses\nEscape) and from your own buttons.",...U.input.parameters?.docs?.description}}},W.input.parameters={...W.input.parameters,docs:{...W.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => (
    <OverlayTrigger>
      <Button>Edit profile</Button>
      <Modal $width="480px" {...args}>
        {(close) => (
          <>
            <Modal.Header>
              <Modal.Title>Edit profile</Modal.Title>
              <IconButton
                icon="close"
                variant="ghost"
                aria-label="Close"
                onPress={close}
              />
            </Modal.Header>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                // Save the form's values, then close
                close();
              }}
            >
              <Modal.Body>
                <Flex $direction="column" $gap="3">
                  <TextInput
                    label="Name"
                    defaultValue="Ada Lovelace"
                    autoFocus
                  />
                  <TextInput
                    label="Email"
                    type="email"
                    defaultValue="ada@example.com"
                  />
                  <TextAreaInput label="Bio" />
                </Flex>
              </Modal.Body>
              <Modal.Footer>
                <Button variant="secondary" onPress={close}>
                  Cancel
                </Button>
                <Button variant="primary" type="submit">
                  Save
                </Button>
              </Modal.Footer>
            </form>
          </>
        )}
      </Modal>
    </OverlayTrigger>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Edit profile" }));
    // The modal renders in a portal, outside the story's canvas.
    const name = await screen.findByRole("textbox", { name: "Name" });
    // Enter in a field submits the form, which closes the modal.
    await userEvent.type(name, "{Enter}");
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    );
  },
  parameters: {
    docs: {
      story: { height: "520px" },
      source: {
        language: "jsx",
        code: \`
<OverlayTrigger>
  <Button>Edit profile</Button>
  <Modal $width="480px">
    {(close) => (
      <>
        <Modal.Header>
          <Modal.Title>Edit profile</Modal.Title>
          <IconButton icon="close" variant="ghost" aria-label="Close" onPress={close} />
        </Modal.Header>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            // Save the form's values, then close
            close();
          }}
        >
          <Modal.Body>
            <Flex $direction="column" $gap="3">
              <TextInput label="Name" defaultValue="Ada Lovelace" autoFocus />
              <TextInput label="Email" type="email" defaultValue="ada@example.com" />
              <TextAreaInput label="Bio" />
            </Flex>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onPress={close}>Cancel</Button>
            <Button variant="primary" type="submit">Save</Button>
          </Modal.Footer>
        </form>
      </>
    )}
  </Modal>
</OverlayTrigger>
        \`,
      },
    },
  },
})`,...W.input.parameters?.docs?.source},description:{story:'A form in a modal. Wrap `Modal.Body` and `Modal.Footer` in a `<form>` and\ngive the main button `type="submit"`, so pressing Enter in a field submits\nit. For validation across fields, use\n[`@atomicjolt/forms`](?path=/docs/forms-introduction--overview).\n\nWhen the modal opens, focus moves into it (here, to the first field), and\nstays inside it until the modal closes. Then it returns to the button that\nopened it.',...W.input.parameters?.docs?.description}}},G.input.parameters={...G.input.parameters,docs:{...G.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => (
    <Modal {...args}>
      <Modal.Header>
        <Modal.Title>Terms of service</Modal.Title>
      </Modal.Header>
      <Modal.Body style={{ overflowY: "auto" }}>
        <Flex $direction="column" $gap="3">
          {Array.from({ length: 12 }, (_, i) => (
            <Text key={i} $size="3">
              {i + 1}. Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
              Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat.
            </Text>
          ))}
        </Flex>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary">Decline</Button>
        <Button variant="primary">Accept</Button>
      </Modal.Footer>
    </Modal>
  ),
  args: {
    isOpen: true,
    $maxHeight: "80vh",
    style: { display: "flex", flexDirection: "column" },
  },
  parameters: {
    docs: {
      story: { height: "500px" },
      source: {
        language: "jsx",
        code: \`
<Modal isOpen $maxHeight="80vh" style={{ display: "flex", flexDirection: "column" }}>
  <Modal.Header>
    <Modal.Title>Terms of service</Modal.Title>
  </Modal.Header>
  <Modal.Body style={{ overflowY: "auto" }}>
    {/* long content */}
  </Modal.Body>
  <Modal.Footer>
    <Button variant="secondary">Decline</Button>
    <Button variant="primary">Accept</Button>
  </Modal.Footer>
</Modal>
        \`,
      },
    },
  },
})`,...G.input.parameters?.docs?.source},description:{story:`A modal grows with its content. When it's taller than the window, the
whole modal scrolls, header and footer included. To keep them in view, cap
the modal's height and let only \`Modal.Body\` scroll, as here.`,...G.input.parameters?.docs?.description}}},K.input.parameters={...K.input.parameters,docs:{...K.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    $width: "400px",
    children: (
      <>
        <Modal.Header>
          <MaterialIcon icon="check" />
          <Modal.Title>Your Download is Ready!</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Text $size="3">
            Your download is ready! Click the button below to download your
            file.
          </Text>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="success">
            <MaterialIcon icon="download" />
            Download
          </Button>
        </Modal.Footer>
      </>
    ),
  },
  parameters: {
    docs: {
      source: {
        language: "jsx",
        code: \`
<Modal isOpen $width="400px">
  <Modal.Header>
    <MaterialIcon icon="check" />
    <Modal.Title>Your Download is Ready!</Modal.Title>
  </Modal.Header>
  <Modal.Body>
    <Text $size="3">
      Your download is ready! Click the button below to download your file.
    </Text>
  </Modal.Body>
  <Modal.Footer>
    <Button variant="success">
      <MaterialIcon icon="download" />
      Download
    </Button>
  </Modal.Footer>
</Modal>
        \`,
      },
    },
  },
})`,...K.input.parameters?.docs?.source},description:{story:"The same parts work for small, single-purpose modals. Size the modal with\nstyle props, here `$width`.",...K.input.parameters?.docs?.description}}},q.input.parameters={...q.input.parameters,docs:{...q.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    $width: "420px",
    children: (
      <Flex $direction="column" $align="center" $gap="3">
        <View
          $bg="accent-clr-subtle"
          style={{
            color: "var(--accent-clr)",
            borderRadius: "50%",
            width: "64px",
            height: "64px",
            display: "grid",
            placeItems: "center",
          }}
        >
          <MaterialIcon icon="rocket_launch" size="large" />
        </View>
        <Heading $size="5" $align="center">
          Welcome to your new workspace
        </Heading>
        <Text $size="3" $align="center" $color="text-clr-secondary">
          Everything is set up. Take a quick tour to see where things are, or
          jump straight in.
        </Text>
        <Flex $gap="2" $mt="2">
          <Button variant="secondary">Maybe later</Button>
          <Button variant="primary">Take the tour</Button>
        </Flex>
      </Flex>
    ),
  },
})`,...q.input.parameters?.docs?.source},description:{story:"The parts are optional: a modal can hold any content. This one lays out\nits own content with `Flex`, and sets `$width` to keep it compact.",...q.input.parameters?.docs?.description}}},J.input.parameters={...J.input.parameters,docs:{...J.input.parameters?.docs,source:{originalSource:`meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    isCentered: true,
  },
  parameters: {
    docs: {
      source: {
        language: "jsx",
        code: \`
<Modal isOpen isCentered>
  <Modal.Header>
    <Modal.Title>Title</Modal.Title>
    <IconButton icon="close" variant="ghost" />
  </Modal.Header>
  <Modal.Body>
    <Text $size="3">This is the content of the modal</Text>
  </Modal.Body>
  <Modal.Footer>
    <Button variant="secondary">Cancel</Button>
    <Button variant="primary">Save</Button>
  </Modal.Footer>
</Modal>
        \`,
      },
    },
  },
})`,...J.input.parameters?.docs?.source},description:{story:"A modal sits near the top of the viewport by default. `isCentered` centers\nit vertically.",...J.input.parameters?.docs?.description}}}})))()}X();export{J as Centered,U as Controlled,G as LongContent,K as PopupModal,V as Primary,q as WithCustomContent,W as WithForm,H as WithOverlayTrigger,Y as __namedExportsOrder};