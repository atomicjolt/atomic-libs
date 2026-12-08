import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{Bt as t,Ct as n,Vt as r,n as i,r as a}from"./iframe-ByPTNf3W.js";import{n as o,t as s}from"./Button.component-DINx5hOR.js";import{n as c,t as l}from"./FileTrigger.component-47Ia86RD.js";import{n as u,t as d}from"./DropZone.component-BEDmZYdv.js";var f,p,m,h,g,_,v,y,b;function x(){return(x=e((()=>{t(),i(),c(),o(),u(),f=n(),r(),{fn:p}=__STORYBOOK_MODULE_TEST__,m=a.meta({title:`Actions/FileTrigger`,component:l,parameters:{layout:`centered`},argTypes:{children:{control:!1}}}),h=m.story({args:{onSelect:p(),children:(0,f.jsx)(s,{children:`Upload File`})}}),g=m.story({args:{...h.input.args,allowsMultiple:!0}}),_=m.story({render:e=>(0,f.jsx)(d,{onDrop:async e=>{await Promise.all(e.items.flatMap(e=>e.kind===`file`?[e.getFile()]:[]))},children:({isDropTarget:t})=>(0,f.jsx)(`div`,{style:{padding:`var(--space-6)`,border:`2px dashed var(--border-clr-strong)`,borderRadius:`var(--radius)`,backgroundColor:t?`var(--background-clr-subtle)`:`transparent`},children:(0,f.jsx)(l,{...e,onSelect:t=>{e.onSelect?.(t),Array.from(t??[])}})})}),args:{...h.input.args,children:(0,f.jsx)(s,{children:`Choose or drop files`})}}),v=m.story({args:{...h.input.args,acceptedFileTypes:[`image/png`,`image/jpeg`],children:(0,f.jsx)(s,{children:`Upload Image`})}}),y=m.story({args:{...h.input.args,accept:`directories`,children:(0,f.jsx)(s,{children:`Upload Folder`})}}),b=[`Primary`,`AllowMultipleFiles`,`WithDragAndDrop`,`AcceptedFileTypes`,`Directories`],h.input.parameters={...h.input.parameters,docs:{...h.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    onSelect: fn(),
    children: <Button>Upload File</Button>,
  },
})`,...h.input.parameters?.docs?.source}}},g.input.parameters={...g.input.parameters,docs:{...g.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    allowsMultiple: true,
  },
})`,...g.input.parameters?.docs?.source}}},_.input.parameters={..._.input.parameters,docs:{..._.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => {
    // Dropped and selected files go through the same handler.
    const handleFiles = (files: File[]) => {
      // Upload or store the files
    };

    return (
      <DropZone
        onDrop={async (e) => {
          const files = await Promise.all(
            e.items.flatMap((item) =>
              item.kind === "file" ? [item.getFile()] : []
            )
          );
          handleFiles(files);
        }}
      >
        {({ isDropTarget }) => (
          <div
            style={{
              padding: "var(--space-6)",
              border: "2px dashed var(--border-clr-strong)",
              borderRadius: "var(--radius)",
              backgroundColor: isDropTarget
                ? "var(--background-clr-subtle)"
                : "transparent",
            }}
          >
            <FileTrigger
              {...args}
              onSelect={(files) => {
                args.onSelect?.(files);
                handleFiles(Array.from(files ?? []));
              }}
            />
          </div>
        )}
      </DropZone>
    );
  },
  args: {
    ...Primary.input.args,
    children: <Button>Choose or drop files</Button>,
  },
})`,..._.input.parameters?.docs?.source}}},v.input.parameters={...v.input.parameters,docs:{...v.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    acceptedFileTypes: ["image/png", "image/jpeg"],
    children: <Button>Upload Image</Button>,
  },
})`,...v.input.parameters?.docs?.source}}},y.input.parameters={...y.input.parameters,docs:{...y.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    accept: "directories",
    children: <Button>Upload Folder</Button>,
  },
})`,...y.input.parameters?.docs?.source}}}})))()}x();export{v as AcceptedFileTypes,g as AllowMultipleFiles,y as Directories,h as Primary,_ as WithDragAndDrop,b as __namedExportsOrder};