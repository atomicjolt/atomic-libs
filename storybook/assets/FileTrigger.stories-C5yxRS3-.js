import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{Ot as t,dt as n,kt as r,n as i,r as a}from"./iframe-Dr8HJHax.js";import{n as o,t as s}from"./Button.component-e_FcEBtC.js";import{n as c,t as l}from"./FileTrigger.component-CdF-tEYX.js";import{n as u,t as d}from"./DropZone.component-DFxpVHAy.js";var f,p,m,h,g,_,v,y,b,x,S,C;function w(){return(w=e((()=>{t(),i(),c(),o(),u(),f=n(),r(),{fn:p}=__STORYBOOK_MODULE_TEST__,{action:m}=__STORYBOOK_MODULE_ACTIONS__,h=a.meta({title:`Actions/FileTrigger`,component:l,parameters:{layout:`centered`},argTypes:{children:{control:!1}}}),g=h.story({args:{onSelect:p(),children:(0,f.jsx)(s,{children:`Upload File`})}}),_=h.story({args:{...g.input.args,allowsMultiple:!0}}),v=e=>({width:`200px`,height:`200px`,display:`flex`,justifyContent:`center`,alignItems:`center`,border:e?`2px dashed black`:`2px dashed transparent`,backgroundColor:e?`rgba(0,0,0,0.1)`:`transparent`,padding:`1rem`,borderRadius:`8px`,textAlign:`center`}),y=m(`handleFiles`),b=h.story({render:e=>{let t=e=>y(e);return(0,f.jsx)(d,{onDrop:async e=>{let n=e.items.filter(e=>e.kind===`file`);t(await Promise.all(n.map(e=>e.getFile())))},children:({isDropTarget:n})=>(0,f.jsx)(`div`,{style:v(n),children:(0,f.jsx)(l,{...e,onSelect:n=>{e.onSelect?.(n),t(Array.from(n))}})})})},args:{...g.input.args,children:(0,f.jsx)(s,{children:`Drop Files Here`})},parameters:{docs:{source:{code:`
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
`}}}}),x=h.story({args:{...g.input.args,acceptedFileTypes:[`image/png`,`image/jpeg`],children:(0,f.jsx)(s,{children:`Upload Image`})}}),S=h.story({args:{...g.input.args,accept:`directories`,children:(0,f.jsx)(s,{children:`Upload Folder`})}}),C=[`Primary`,`AllowMultipleFiles`,`WithDragAndDrop`,`AcceptedFileTypes`,`Directories`],g.input.parameters={...g.input.parameters,docs:{...g.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    onSelect: fn(),
    children: <Button>Upload File</Button>,
  },
})`,...g.input.parameters?.docs?.source}}},_.input.parameters={..._.input.parameters,docs:{..._.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    allowsMultiple: true,
  },
})`,..._.input.parameters?.docs?.source}}},b.input.parameters={...b.input.parameters,docs:{...b.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => {
    // Dropped and selected files go through the same handler.
    const handleFiles = (files: File[]) => logFiles(files);

    return (
      <DropZone
        onDrop={async (e) => {
          const items = e.items.filter(
            (item) => item.kind === "file"
          ) as FileDropItem[];
          handleFiles(await Promise.all(items.map((item) => item.getFile())));
        }}
      >
        {({ isDropTarget }) => (
          <div style={dropZoneStyle(isDropTarget)}>
            <FileTrigger
              {...args}
              onSelect={(files) => {
                args.onSelect?.(files);
                handleFiles(Array.from(files));
              }}
            />
          </div>
        )}
      </DropZone>
    );
  },
  args: {
    ...Primary.input.args,
    children: <Button>Drop Files Here</Button>,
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
\`,
      },
    },
  },
})`,...b.input.parameters?.docs?.source}}},x.input.parameters={...x.input.parameters,docs:{...x.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    acceptedFileTypes: ["image/png", "image/jpeg"],
    children: <Button>Upload Image</Button>,
  },
})`,...x.input.parameters?.docs?.source}}},S.input.parameters={...S.input.parameters,docs:{...S.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    accept: "directories",
    children: <Button>Upload Folder</Button>,
  },
})`,...S.input.parameters?.docs?.source}}}})))()}w();export{x as AcceptedFileTypes,_ as AllowMultipleFiles,S as Directories,g as Primary,b as WithDragAndDrop,C as __namedExportsOrder};