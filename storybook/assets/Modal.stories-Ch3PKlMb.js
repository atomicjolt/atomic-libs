import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{Dt as t,dt as n,n as r,r as i}from"./iframe-CW8RFhQs.js";import{n as a,t as o}from"./MaterialIcon.component-D_9FkXgB.js";import{n as s,t as c}from"./IconButton.component-BO7YJGP7.js";import{n as l,t as u}from"./Flex.component-D_duEwag.js";import{n as d,t as f}from"./Button.component-DYcCpv2H.js";import{n as p,t as m}from"./Modal.component-CwEKWIht.js";import{n as h,t as g}from"./OverlayTrigger.component-BY6ZuAc4.js";import{n as _,t as v}from"./Heading.component-DNp1H8tI.js";import{n as y,t as b}from"./View.component-CBGsNBkR.js";import{n as x,t as S}from"./Text.component-CVlJRkSh.js";import{n as C,t as w}from"./TextInput.component-BAHm_aa1.js";import{n as T,t as E}from"./TextAreaInput.component-BQ11b6pn.js";import{C as D,b as O,g as k,i as A,m as j,p as M,v as N}from"./helpers-DST35PLU.js";var P,F,I,L,R,z,B,V,H,U,W,G;function K(){return(K=e((()=>{r(),P=t(),p(),s(),d(),a(),h(),x(),C(),T(),_(),l(),y(),D(),F=n(),I=i.meta({title:`Overlays/Modals/Modal`,component:m,parameters:{layout:`centered`,docs:{story:{inline:!1,height:`400px`}}},argTypes:{...N,...O,...A,...k,...M,...j,$width:{...A.$width,table:{...A.$width.table,defaultValue:{summary:`"100%"`}}},$maxWidth:{...A.$maxWidth,table:{...A.$maxWidth.table,defaultValue:{summary:`"800px"`}}},$p:{...O.$p,table:{...O.$p.table,defaultValue:{summary:`"5"`}}}}}),L=I.story({render:e=>(0,F.jsxs)(m,{...e,children:[(0,F.jsxs)(m.Header,{children:[(0,F.jsx)(m.Title,{children:`Title`}),(0,F.jsx)(c,{icon:`close`,variant:`ghost`})]}),(0,F.jsx)(m.Body,{children:(0,F.jsx)(S,{$size:`3`,children:`This is the content of the modal`})}),(0,F.jsxs)(m.Footer,{children:[(0,F.jsx)(f,{variant:`secondary`,children:`Cancel`}),(0,F.jsx)(f,{variant:`primary`,children:`Save`})]})]}),args:{isOpen:!0}}),R=I.story({render:e=>(0,F.jsxs)(g,{children:[(0,F.jsx)(f,{children:`Open Modal`}),(0,F.jsx)(m,{...e,children:e=>(0,F.jsxs)(F.Fragment,{children:[(0,F.jsxs)(m.Header,{children:[(0,F.jsx)(m.Title,{children:`Modal Title`}),(0,F.jsx)(c,{icon:`close`,variant:`ghost`,onPress:e})]}),(0,F.jsx)(m.Body,{children:(0,F.jsx)(S,{$size:`3`,children:`Modal Body`})}),(0,F.jsxs)(m.Footer,{children:[(0,F.jsx)(f,{variant:`secondary`,onPress:e,children:`Cancel`}),(0,F.jsx)(f,{variant:`primary`,onPress:e,children:`Save`})]})]})})]}),parameters:{docs:{source:{language:`jsx`,code:`
<OverlayTrigger>
  <Button>Open Modal</Button>
  <Modal>
    {(close) => (
      <>
        <Modal.Header>
          <Modal.Title>Modal Title</Modal.Title>
          <IconButton icon="close" variant="ghost" onPress={close} />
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
        `}}}}),z=I.story({render:function(e){let[t,n]=(0,P.useState)(!1);return(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(f,{onPress:()=>n(!0),children:`Open Modal`}),(0,F.jsxs)(m,{...e,isOpen:t,onOpenChange:n,children:[(0,F.jsxs)(m.Header,{children:[(0,F.jsx)(m.Title,{children:`Discard changes?`}),(0,F.jsx)(c,{icon:`close`,variant:`ghost`,"aria-label":`Close`,onPress:()=>n(!1)})]}),(0,F.jsx)(m.Body,{children:(0,F.jsx)(S,{$size:`3`,children:`You have unsaved changes. If you leave now, they will be lost.`})}),(0,F.jsxs)(m.Footer,{children:[(0,F.jsx)(f,{variant:`secondary`,onPress:()=>n(!1),children:`Keep editing`}),(0,F.jsx)(f,{variant:`error`,onPress:()=>n(!1),children:`Discard`})]})]})]})},parameters:{docs:{source:{language:`jsx`,code:`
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
        `}}}}),B=I.story({render:e=>(0,F.jsxs)(g,{children:[(0,F.jsx)(f,{children:`Edit profile`}),(0,F.jsx)(m,{$width:`480px`,...e,children:e=>(0,F.jsxs)(F.Fragment,{children:[(0,F.jsxs)(m.Header,{children:[(0,F.jsx)(m.Title,{children:`Edit profile`}),(0,F.jsx)(c,{icon:`close`,variant:`ghost`,"aria-label":`Close`,onPress:e})]}),(0,F.jsx)(m.Body,{children:(0,F.jsxs)(u,{$direction:`column`,$gap:`3`,children:[(0,F.jsx)(w,{label:`Name`,defaultValue:`Ada Lovelace`,autoFocus:!0}),(0,F.jsx)(w,{label:`Email`,type:`email`,defaultValue:`ada@example.com`}),(0,F.jsx)(E,{label:`Bio`})]})}),(0,F.jsxs)(m.Footer,{children:[(0,F.jsx)(f,{variant:`secondary`,onPress:e,children:`Cancel`}),(0,F.jsx)(f,{variant:`primary`,onPress:e,children:`Save`})]})]})})]}),parameters:{docs:{story:{height:`520px`},source:{language:`jsx`,code:`
<OverlayTrigger>
  <Button>Edit profile</Button>
  <Modal $width="480px">
    {(close) => (
      <>
        <Modal.Header>
          <Modal.Title>Edit profile</Modal.Title>
          <IconButton icon="close" variant="ghost" aria-label="Close" onPress={close} />
        </Modal.Header>
        <Modal.Body>
          <Flex $direction="column" $gap="3">
            <TextInput label="Name" defaultValue="Ada Lovelace" autoFocus />
            <TextInput label="Email" type="email" defaultValue="ada@example.com" />
            <TextAreaInput label="Bio" />
          </Flex>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onPress={close}>Cancel</Button>
          <Button variant="primary" onPress={close}>Save</Button>
        </Modal.Footer>
      </>
    )}
  </Modal>
</OverlayTrigger>
        `}}}}),V=I.story({render:e=>(0,F.jsxs)(m,{...e,children:[(0,F.jsx)(m.Header,{children:(0,F.jsx)(m.Title,{children:`Terms of service`})}),(0,F.jsx)(m.Body,{style:{overflowY:`auto`},children:(0,F.jsx)(u,{$direction:`column`,$gap:`3`,children:Array.from({length:12},(e,t)=>(0,F.jsxs)(S,{$size:`3`,children:[t+1,`. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.`]},t))})}),(0,F.jsxs)(m.Footer,{children:[(0,F.jsx)(f,{variant:`secondary`,children:`Decline`}),(0,F.jsx)(f,{variant:`primary`,children:`Accept`})]})]}),args:{isOpen:!0,$maxHeight:`80vh`,style:{display:`flex`,flexDirection:`column`}},parameters:{docs:{story:{height:`500px`},source:{language:`jsx`,code:`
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
        `}}}}),H=I.story({args:{...L.input.args,$width:`400px`,children:(0,F.jsxs)(F.Fragment,{children:[(0,F.jsxs)(m.Header,{children:[(0,F.jsx)(o,{icon:`check`}),(0,F.jsx)(m.Title,{children:`Your Download is Ready!`})]}),(0,F.jsx)(m.Body,{children:(0,F.jsx)(S,{$size:`3`,children:`Your download is ready! Click the button below to download your file.`})}),(0,F.jsx)(m.Footer,{children:(0,F.jsxs)(f,{variant:`success`,children:[(0,F.jsx)(o,{icon:`download`}),`Download`]})})]})},parameters:{docs:{source:{language:`jsx`,code:`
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
        `}}}}),U=I.story({args:{...L.input.args,$width:`420px`,children:(0,F.jsxs)(u,{$direction:`column`,$align:`center`,$gap:`3`,children:[(0,F.jsx)(b,{$bg:`accent-clr-subtle`,style:{color:`var(--accent-clr)`,borderRadius:`50%`,width:`64px`,height:`64px`,display:`grid`,placeItems:`center`},children:(0,F.jsx)(o,{icon:`rocket_launch`,size:`large`})}),(0,F.jsx)(v,{$size:`5`,$align:`center`,children:`Welcome to your new workspace`}),(0,F.jsx)(S,{$size:`3`,$align:`center`,$color:`text-clr-secondary`,children:`Everything is set up. Take a quick tour to see where things are, or jump straight in.`}),(0,F.jsxs)(u,{$gap:`2`,$mt:`2`,children:[(0,F.jsx)(f,{variant:`secondary`,children:`Maybe later`}),(0,F.jsx)(f,{variant:`primary`,children:`Take the tour`})]})]})}}),W=I.story({...L.input,args:{...L.input.args,isCentered:!0},parameters:{docs:{source:{language:`jsx`,code:`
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
        `}}}}),G=[`Primary`,`WithOverlayTrigger`,`Controlled`,`WithForm`,`LongContent`,`PopupModal`,`WithCustomContent`,`Centered`],L.input.parameters={...L.input.parameters,docs:{...L.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...L.input.parameters?.docs?.source},description:{story:"A modal built from its parts: `Modal.Header` (a row; `Modal.Title` grows\nto push the close button to the end), `Modal.Body` (adds space above and\nbelow) and `Modal.Footer` (right-aligns its buttons). Each part is\noptional. `isOpen` keeps this one open.",...L.input.parameters?.docs?.description}}},R.input.parameters={...R.input.parameters,docs:{...R.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => {
    return (
      <OverlayTrigger>
        <Button>Open Modal</Button>
        <Modal {...args}>
          {(close) => (
            <>
              <Modal.Header>
                <Modal.Title>Modal Title</Modal.Title>
                <IconButton icon="close" variant="ghost" onPress={close} />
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
          <IconButton icon="close" variant="ghost" onPress={close} />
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
})`,...R.input.parameters?.docs?.source},description:{story:"[`OverlayTrigger`](?path=/docs/elements-overlays-overlaytrigger--overview)\nmanages the open state: its first child (here a `Button`) opens the modal.\nPass the modal's children as a function to get a `close` function, and call\nit from the modal's buttons. Without a trigger, control the modal with\n`isOpen` and `onOpenChange`.",...R.input.parameters?.docs?.description}}},z.input.parameters={...z.input.parameters,docs:{...z.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...z.input.parameters?.docs?.source},description:{story:"Without `OverlayTrigger`, keep the open state yourself: pass it as\n`isOpen`, and update it from `onOpenChange` (called when the user presses\nEscape) and from your own buttons.",...z.input.parameters?.docs?.description}}},B.input.parameters={...B.input.parameters,docs:{...B.input.parameters?.docs,source:{originalSource:`meta.story({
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
            <Modal.Body>
              <Flex $direction="column" $gap="3">
                <TextInput label="Name" defaultValue="Ada Lovelace" autoFocus />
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
              <Button variant="primary" onPress={close}>
                Save
              </Button>
            </Modal.Footer>
          </>
        )}
      </Modal>
    </OverlayTrigger>
  ),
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
        <Modal.Body>
          <Flex $direction="column" $gap="3">
            <TextInput label="Name" defaultValue="Ada Lovelace" autoFocus />
            <TextInput label="Email" type="email" defaultValue="ada@example.com" />
            <TextAreaInput label="Bio" />
          </Flex>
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
})`,...B.input.parameters?.docs?.source},description:{story:`A form in a modal. When it opens, focus moves into the modal (here, to the
first field), and stays inside it until the modal closes. Then it returns to
the button that opened it.`,...B.input.parameters?.docs?.description}}},V.input.parameters={...V.input.parameters,docs:{...V.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...V.input.parameters?.docs?.source},description:{story:`A modal grows with its content. When it's taller than the window, the
whole modal scrolls, header and footer included. To keep them in view, cap
the modal's height and let only \`Modal.Body\` scroll, as here.`,...V.input.parameters?.docs?.description}}},H.input.parameters={...H.input.parameters,docs:{...H.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...H.input.parameters?.docs?.source},description:{story:"The same parts work for small, single-purpose modals. Size the modal with\nstyle props, here `$width`.",...H.input.parameters?.docs?.description}}},U.input.parameters={...U.input.parameters,docs:{...U.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...U.input.parameters?.docs?.source},description:{story:"The parts are optional: a modal can hold any content. This one lays out\nits own content with `Flex`, and sets `$width` to keep it compact.",...U.input.parameters?.docs?.description}}},W.input.parameters={...W.input.parameters,docs:{...W.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...W.input.parameters?.docs?.source},description:{story:"A modal sits near the top of the viewport by default. `isCentered` centers\nit vertically.",...W.input.parameters?.docs?.description}}}})))()}K();export{W as Centered,z as Controlled,V as LongContent,H as PopupModal,L as Primary,U as WithCustomContent,B as WithForm,R as WithOverlayTrigger,G as __namedExportsOrder};