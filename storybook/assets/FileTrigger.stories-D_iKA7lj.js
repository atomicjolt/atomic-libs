import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{lt as t}from"./iframe-CiBAhhf8.js";import{n,t as r}from"./Button.component-CGXtizLT.js";import{n as i,t as a}from"./FileTrigger.component-CqQayiDq.js";import{n as o,t as s}from"./DropZone.component-BfYqenO6.js";var c,l,u,d,f,p,m,h,g,_,v,y;function b(){return(b=e((()=>{i(),n(),o(),c=t(),{fn:l}=__STORYBOOK_MODULE_TEST__,{action:u}=__STORYBOOK_MODULE_ACTIONS__,d={title:`Actions/FileTrigger`,component:a,parameters:{layout:`centered`},argTypes:{children:{control:!1}}},f={args:{onSelect:l(),children:(0,c.jsx)(r,{children:`Upload File`})}},p={args:{...f.args,allowsMultiple:!0}},m=e=>({width:`200px`,height:`200px`,display:`flex`,justifyContent:`center`,alignItems:`center`,border:e?`2px dashed black`:`2px dashed transparent`,backgroundColor:e?`rgba(0,0,0,0.1)`:`transparent`,padding:`1rem`,borderRadius:`8px`,textAlign:`center`}),h=u(`handleFiles`),g={render:e=>{let t=e=>h(e);return(0,c.jsx)(s,{onDrop:async e=>{let n=e.items.filter(e=>e.kind===`file`);t(await Promise.all(n.map(e=>e.getFile())))},children:({isDropTarget:n})=>(0,c.jsx)(`div`,{style:m(n),children:(0,c.jsx)(a,{...e,onSelect:n=>{e.onSelect?.(n),t(Array.from(n))}})})})},args:{...f.args,children:(0,c.jsx)(r,{children:`Drop Files Here`})},parameters:{docs:{source:{code:`
const handleFiles = (files: File[]) => {
  // Upload or store the files
};

<DropZone
  onDrop={async (e) => {
    const items = e.items.filter(
      (item) => item.kind === "file"
    ) as FileDropItem[];
    handleFiles(await Promise.all(items.map((item) => item.getFile())));
  }}
>
  {({ isDropTarget }) => (
    <div style={{ border: isDropTarget ? "2px dashed black" : "2px dashed transparent" }}>
      <FileTrigger onSelect={(files) => handleFiles(Array.from(files))}>
        <Button>Drop Files Here</Button>
      </FileTrigger>
    </div>
  )}
</DropZone>
`}}}},_={args:{...f.args,acceptedFileTypes:[`image/png`,`image/jpeg`],children:(0,c.jsx)(r,{children:`Upload Image`})}},v={args:{...f.args,accept:`directories`,children:(0,c.jsx)(r,{children:`Upload Folder`})}},y=[`Primary`,`AllowMultipleFiles`,`WithDragAndDrop`,`AcceptedFileTypes`,`Directories`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    onSelect: fn(),
    children: <Button>Upload File</Button>
  }
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    allowsMultiple: true
  }
}`,...p.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: args => {
    // Dropped and selected files go through the same handler.
    const handleFiles = (files: File[]) => logFiles(files);
    return <DropZone onDrop={async e => {
      const items = e.items.filter(item => item.kind === "file") as FileDropItem[];
      handleFiles(await Promise.all(items.map(item => item.getFile())));
    }}>
        {({
        isDropTarget
      }) => <div style={dropZoneStyle(isDropTarget)}>
            <FileTrigger {...args} onSelect={files => {
          args.onSelect?.(files);
          handleFiles(Array.from(files));
        }} />
          </div>}
      </DropZone>;
  },
  args: {
    ...Primary.args,
    children: <Button>Drop Files Here</Button>
  },
  parameters: {
    docs: {
      source: {
        code: \`
const handleFiles = (files: File[]) => {
  // Upload or store the files
};

<DropZone
  onDrop={async (e) => {
    const items = e.items.filter(
      (item) => item.kind === "file"
    ) as FileDropItem[];
    handleFiles(await Promise.all(items.map((item) => item.getFile())));
  }}
>
  {({ isDropTarget }) => (
    <div style={{ border: isDropTarget ? "2px dashed black" : "2px dashed transparent" }}>
      <FileTrigger onSelect={(files) => handleFiles(Array.from(files))}>
        <Button>Drop Files Here</Button>
      </FileTrigger>
    </div>
  )}
</DropZone>
\`
      }
    }
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    acceptedFileTypes: ["image/png", "image/jpeg"],
    children: <Button>Upload Image</Button>
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    accept: "directories",
    children: <Button>Upload Folder</Button>
  }
}`,...v.parameters?.docs?.source}}}})))()}b();export{_ as AcceptedFileTypes,p as AllowMultipleFiles,v as Directories,f as Primary,g as WithDragAndDrop,y as __namedExportsOrder,d as default};