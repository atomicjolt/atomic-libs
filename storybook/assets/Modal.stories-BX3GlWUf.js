import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{kt as t,lt as n}from"./iframe-sb4HCJml.js";import{n as r,t as i}from"./MaterialIcon.component-M40G0TRr.js";import{n as a,t as o}from"./IconButton.component-DE8mXPEY.js";import{n as s,t as c}from"./Flex.component-DTw3F0Bx.js";import{n as l,t as u}from"./Button.component-DxEnXpVZ.js";import{n as d,t as f}from"./Modal.component-Z2TS27gg.js";import{n as p,t as m}from"./OverlayTrigger.component-BCRYjGsY.js";import{n as h,t as g}from"./Heading.component-bi9oszfa.js";import{n as _,t as v}from"./View.component-CEdZsjlI.js";import{n as y,t as b}from"./Text.component-D29pektz.js";import{n as x,t as S}from"./TextInput.component-BHuemFAn.js";import{n as C,t as w}from"./TextAreaInput.component-CDCogEvv.js";import{_ as T,h as E,i as D,m as O,w as k,x as A,y as j}from"./helpers-BGzvtJ43.js";var M,N,P,F,I,L,R,z,B,V,H,U;function W(){return(W=e((()=>{M=t(),d(),a(),l(),r(),p(),y(),x(),C(),h(),s(),_(),k(),N=n(),P={title:`Overlays/Modals/Modal`,component:f,parameters:{layout:`centered`,docs:{story:{inline:!1,height:`400px`}}},argTypes:{...j,...A,...D,...T,...O,...E,$width:{...D.$width,table:{...D.$width.table,defaultValue:{summary:`"100%"`}}},$maxWidth:{...D.$maxWidth,table:{...D.$maxWidth.table,defaultValue:{summary:`"800px"`}}},$p:{...A.$p,table:{...A.$p.table,defaultValue:{summary:`"5"`}}}}},F={args:{isOpen:!0,children:[(0,N.jsxs)(f.Header,{children:[(0,N.jsx)(f.Title,{children:`Title`}),(0,N.jsx)(o,{icon:`close`,variant:`ghost`})]},`header`),(0,N.jsx)(f.Body,{children:(0,N.jsx)(b,{$size:`3`,children:`This is the content of the modal`})},`body`),(0,N.jsxs)(f.Footer,{children:[(0,N.jsx)(u,{variant:`secondary`,children:`Cancel`}),(0,N.jsx)(u,{variant:`primary`,children:`Save`})]},`footer`)]}},I={render:e=>(0,N.jsxs)(m,{children:[(0,N.jsx)(u,{children:`Open Modal`}),(0,N.jsx)(f,{...e,children:e=>(0,N.jsxs)(N.Fragment,{children:[(0,N.jsxs)(f.Header,{children:[(0,N.jsx)(f.Title,{children:`Modal Title`}),(0,N.jsx)(o,{icon:`close`,variant:`ghost`,onPress:e})]}),(0,N.jsx)(f.Body,{children:(0,N.jsx)(b,{$size:`3`,children:`Modal Body`})}),(0,N.jsxs)(f.Footer,{children:[(0,N.jsx)(u,{variant:`secondary`,onPress:e,children:`Cancel`}),(0,N.jsx)(u,{variant:`primary`,onPress:e,children:`Save`})]})]})})]}),parameters:{docs:{source:{language:`jsx`,code:`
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
        `}}}},L={render:function(e){let[t,n]=(0,M.useState)(!1);return(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(u,{onPress:()=>n(!0),children:`Open Modal`}),(0,N.jsxs)(f,{...e,isOpen:t,onOpenChange:n,children:[(0,N.jsxs)(f.Header,{children:[(0,N.jsx)(f.Title,{children:`Discard changes?`}),(0,N.jsx)(o,{icon:`close`,variant:`ghost`,"aria-label":`Close`,onPress:()=>n(!1)})]}),(0,N.jsx)(f.Body,{children:(0,N.jsx)(b,{$size:`3`,children:`You have unsaved changes. If you leave now, they will be lost.`})}),(0,N.jsxs)(f.Footer,{children:[(0,N.jsx)(u,{variant:`secondary`,onPress:()=>n(!1),children:`Keep editing`}),(0,N.jsx)(u,{variant:`error`,onPress:()=>n(!1),children:`Discard`})]})]})]})},parameters:{docs:{source:{language:`jsx`,code:`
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
        `}}}},R={render:e=>(0,N.jsxs)(m,{children:[(0,N.jsx)(u,{children:`Edit profile`}),(0,N.jsx)(f,{$width:`480px`,...e,children:e=>(0,N.jsxs)(N.Fragment,{children:[(0,N.jsxs)(f.Header,{children:[(0,N.jsx)(f.Title,{children:`Edit profile`}),(0,N.jsx)(o,{icon:`close`,variant:`ghost`,"aria-label":`Close`,onPress:e})]}),(0,N.jsx)(f.Body,{children:(0,N.jsxs)(c,{$direction:`column`,$gap:`3`,children:[(0,N.jsx)(S,{label:`Name`,defaultValue:`Ada Lovelace`,autoFocus:!0}),(0,N.jsx)(S,{label:`Email`,type:`email`,defaultValue:`ada@example.com`}),(0,N.jsx)(w,{label:`Bio`})]})}),(0,N.jsxs)(f.Footer,{children:[(0,N.jsx)(u,{variant:`secondary`,onPress:e,children:`Cancel`}),(0,N.jsx)(u,{variant:`primary`,onPress:e,children:`Save`})]})]})})]}),parameters:{docs:{story:{height:`520px`},source:{language:`jsx`,code:`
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
        `}}}},z={args:{isOpen:!0,$maxHeight:`80vh`,style:{display:`flex`,flexDirection:`column`},children:[(0,N.jsx)(f.Header,{children:(0,N.jsx)(f.Title,{children:`Terms of service`})},`header`),(0,N.jsx)(f.Body,{style:{overflowY:`auto`},children:(0,N.jsx)(c,{$direction:`column`,$gap:`3`,children:Array.from({length:12},(e,t)=>(0,N.jsxs)(b,{$size:`3`,children:[t+1,`. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.`]},t))})},`body`),(0,N.jsxs)(f.Footer,{children:[(0,N.jsx)(u,{variant:`secondary`,children:`Decline`}),(0,N.jsx)(u,{variant:`primary`,children:`Accept`})]},`footer`)]},parameters:{docs:{story:{height:`500px`},source:{language:`jsx`,code:`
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
        `}}}},B={args:{...F.args,$width:`400px`,children:(0,N.jsxs)(N.Fragment,{children:[(0,N.jsxs)(f.Header,{children:[(0,N.jsx)(i,{icon:`check`}),(0,N.jsx)(f.Title,{children:`Your Download is Ready!`})]}),(0,N.jsx)(f.Body,{children:(0,N.jsx)(b,{$size:`3`,children:`Your download is ready! Click the button below to download your file.`})}),(0,N.jsx)(f.Footer,{children:(0,N.jsxs)(u,{variant:`success`,children:[(0,N.jsx)(i,{icon:`download`}),`Download`]})})]})},parameters:{docs:{source:{language:`jsx`,code:`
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
        `}}}},V={args:{...F.args,$width:`420px`,children:(0,N.jsxs)(c,{$direction:`column`,$align:`center`,$gap:`3`,children:[(0,N.jsx)(v,{$bg:`accent-clr-subtle`,style:{color:`var(--accent-clr)`,borderRadius:`50%`,width:`64px`,height:`64px`,display:`grid`,placeItems:`center`},children:(0,N.jsx)(i,{icon:`rocket_launch`,size:`large`})}),(0,N.jsx)(g,{$size:`5`,$align:`center`,children:`Welcome to your new workspace`}),(0,N.jsx)(b,{$size:`3`,$align:`center`,$color:`text-clr-secondary`,children:`Everything is set up. Take a quick tour to see where things are, or jump straight in.`}),(0,N.jsxs)(c,{$gap:`2`,$mt:`2`,children:[(0,N.jsx)(u,{variant:`secondary`,children:`Maybe later`}),(0,N.jsx)(u,{variant:`primary`,children:`Take the tour`})]})]})}},H={args:{...F.args,isCentered:!0},parameters:{docs:{source:{language:`jsx`,code:`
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
        `}}}},U=[`Primary`,`WithOverlayTrigger`,`Controlled`,`WithForm`,`LongContent`,`PopupModal`,`WithCustomContent`,`Centered`],F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  args: {
    isOpen: true,
    children: [<Modal.Header key="header">
        <Modal.Title>Title</Modal.Title>
        <IconButton icon="close" variant="ghost" />
      </Modal.Header>, <Modal.Body key="body">
        <Text $size="3">This is the content of the modal</Text>
      </Modal.Body>, <Modal.Footer key="footer">
        <Button variant="secondary">Cancel</Button>
        <Button variant="primary">Save</Button>
      </Modal.Footer>]
  }
}`,...F.parameters?.docs?.source},description:{story:"A modal built from its parts: `Modal.Header` (a row; `Modal.Title` grows\nto push the close button to the end), `Modal.Body` (adds space above and\nbelow) and `Modal.Footer` (right-aligns its buttons). Each part is\noptional. `isOpen` keeps this one open.",...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  render: args => {
    return <OverlayTrigger>
        <Button>Open Modal</Button>
        <Modal {...args}>
          {close => <>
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
            </>}
        </Modal>
      </OverlayTrigger>;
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
        \`
      }
    }
  }
}`,...I.parameters?.docs?.source},description:{story:"[`OverlayTrigger`](?path=/docs/elements-overlays-overlaytrigger--overview)\nmanages the open state: its first child (here a `Button`) opens the modal.\nPass the modal's children as a function to get a `close` function, and call\nit from the modal's buttons. Without a trigger, control the modal with\n`isOpen` and `onOpenChange`.",...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  render: function ControlledModal(args) {
    const [isOpen, setIsOpen] = useState(false);
    return <>
        <Button onPress={() => setIsOpen(true)}>Open Modal</Button>
        <Modal {...args} isOpen={isOpen} onOpenChange={setIsOpen}>
          <Modal.Header>
            <Modal.Title>Discard changes?</Modal.Title>
            <IconButton icon="close" variant="ghost" aria-label="Close" onPress={() => setIsOpen(false)} />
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
      </>;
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
        \`
      }
    }
  }
}`,...L.parameters?.docs?.source},description:{story:"Without `OverlayTrigger`, keep the open state yourself: pass it as\n`isOpen`, and update it from `onOpenChange` (called when the user presses\nEscape) and from your own buttons.",...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  render: args => <OverlayTrigger>
      <Button>Edit profile</Button>
      <Modal $width="480px" {...args}>
        {close => <>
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
              <Button variant="secondary" onPress={close}>
                Cancel
              </Button>
              <Button variant="primary" onPress={close}>
                Save
              </Button>
            </Modal.Footer>
          </>}
      </Modal>
    </OverlayTrigger>,
  parameters: {
    docs: {
      story: {
        height: "520px"
      },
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
        \`
      }
    }
  }
}`,...R.parameters?.docs?.source},description:{story:`A form in a modal. When it opens, focus moves into the modal (here, to the
first field), and stays inside it until the modal closes. Then it returns to
the button that opened it.`,...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  args: {
    isOpen: true,
    $maxHeight: "80vh",
    style: {
      display: "flex",
      flexDirection: "column"
    },
    children: [<Modal.Header key="header">
        <Modal.Title>Terms of service</Modal.Title>
      </Modal.Header>, <Modal.Body key="body" style={{
      overflowY: "auto"
    }}>
        <Flex $direction="column" $gap="3">
          {Array.from({
          length: 12
        }, (_, i) => <Text key={i} $size="3">
              {i + 1}. Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Sed do eiusmod tempor incididunt ut labore et dolore magna
              aliqua. Ut enim ad minim veniam, quis nostrud exercitation
              ullamco laboris nisi ut aliquip ex ea commodo consequat.
            </Text>)}
        </Flex>
      </Modal.Body>, <Modal.Footer key="footer">
        <Button variant="secondary">Decline</Button>
        <Button variant="primary">Accept</Button>
      </Modal.Footer>]
  },
  parameters: {
    docs: {
      story: {
        height: "500px"
      },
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
        \`
      }
    }
  }
}`,...z.parameters?.docs?.source},description:{story:`A modal grows with its content. When it's taller than the window, the
whole modal scrolls, header and footer included. To keep them in view, cap
the modal's height and let only \`Modal.Body\` scroll, as here.`,...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    $width: "400px",
    children: <>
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
        \`
      }
    }
  }
}`,...B.parameters?.docs?.source},description:{story:"The same parts work for small, single-purpose modals. Size the modal with\nstyle props, here `$width`.",...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    $width: "420px",
    children: <Flex $direction="column" $align="center" $gap="3">
        <View $bg="accent-clr-subtle" style={{
        color: "var(--accent-clr)",
        borderRadius: "50%",
        width: "64px",
        height: "64px",
        display: "grid",
        placeItems: "center"
      }}>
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
  }
}`,...V.parameters?.docs?.source},description:{story:"The parts are optional: a modal can hold any content. This one lays out\nits own content with `Flex`, and sets `$width` to keep it compact.",...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    isCentered: true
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
        \`
      }
    }
  }
}`,...H.parameters?.docs?.source},description:{story:"A modal sits near the top of the viewport by default. `isCentered` centers\nit vertically.",...H.parameters?.docs?.description}}}})))()}W();export{H as Centered,L as Controlled,z as LongContent,B as PopupModal,F as Primary,V as WithCustomContent,R as WithForm,I as WithOverlayTrigger,U as __namedExportsOrder,P as default};