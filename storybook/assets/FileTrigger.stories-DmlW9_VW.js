import{j as t}from"./iframe-Bo9xiwL-.js";import{D as P}from"./DropZone.component-BapeGJHQ.js";import{F as O}from"./FileTrigger.component-Dw_FNGoo.js";import{B as m}from"./Button.component-C7v56exC.js";import"./preload-helper-Dp1pzeXC.js";import"./useFocusable-DgXTnOD6.js";import"./useObjectRef-DiUC--kx.js";import"./SSRProvider-eu_FXDRm.js";import"./useDescription-F5Y6Znk6.js";import"./useLocalizedStringFormatter-BjNPL43o.js";import"./context-Bv5OJANc.js";import"./useButton-DXLq_q2O.js";import"./filterDOMProps-CeZl_uWj.js";import"./usePress-DRtqilon.js";import"./useHover-Fbg3b8CC.js";import"./VisuallyHidden-BPl4VZ5O.js";import"./useFocusWithin-CjccIMhh.js";import"./useFocusRing-aqU-DO8j.js";import"./useRenderProps-BnlTWYGw.js";import"./index-B_9Z6Wt9.js";import"./useForwardedRef-guisFsbe.js";import"./PressResponder-CnPginHh.js";import"./index-CqrU4GCL.js";import"./BaseButton-DMq3r57k.js";import"./mixins-CHsKzAQl.js";import"./useLink-B405196K.js";import"./Loading.context-9rk1PD52.js";import"./SpinnerLoader.component-DMevpmd9.js";import"./Spinner.component-Cz9Dkhn1.js";import"./ProgressCircle.component-iLrzvzYu.js";import"./useLabel-CFEzDy-f.js";import"./useLabels-UgNW6Qir.js";import"./useNumberFormatter-Bv5cI3Hx.js";import"./NumberFormatter-DNR9MAW-.js";import"./colors-PU9nFmCW.js";import"./Loader.component-CZAx7Zis.js";import"./Flex.component-B_mOAHkw.js";import"./layout-Dd7m2B0D.js";import"./spacing-Bd-CIscW.js";import"./utils-DqmNl-Il.js";import"./Checkmark.component-C4JLrpVy.js";const{fn:U}=__STORYBOOK_MODULE_TEST__,{action:b}=__STORYBOOK_MODULE_ACTIONS__,Te={title:"Buttons/FileTrigger",component:O,parameters:{layout:"centered"},argTypes:{children:{control:!1}}},e={args:{onSelect:U(),children:t.jsx(m,{children:"Upload File"})}},s={args:{...e.args,allowsMultiple:!0}},w=r=>({width:"200px",height:"200px",display:"flex",justifyContent:"center",alignItems:"center",border:r?"2px dashed black":"2px dashed transparent",backgroundColor:r?"rgba(0,0,0,0.1)":"transparent",padding:"1rem",borderRadius:"8px",textAlign:"center"}),Z=b("handleFiles"),a={render:r=>{const c=o=>Z(o);return t.jsx(P,{onDrop:async o=>{const n=o.items.filter(i=>i.kind==="file");c(await Promise.all(n.map(i=>i.getFile())))},children:({isDropTarget:o})=>t.jsx("div",{style:w(o),children:t.jsx(O,{...r,onSelect:n=>{var i;(i=r.onSelect)==null||i.call(r,n),c(Array.from(n))}})})})},args:{...e.args,children:t.jsx(m,{children:"Drop Files Here"})},parameters:{docs:{source:{code:`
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
`}}}},l={args:{...e.args,acceptedFileTypes:["image/png","image/jpeg"],children:t.jsx(m,{children:"Upload Image"})}},p={args:{...e.args,accept:"directories",children:t.jsx(m,{children:"Upload Folder"})}},xe=["Primary","AllowMultipleFiles","WithDragAndDrop","AcceptedFileTypes","Directories"];var d,g,u;e.parameters={...e.parameters,docs:{...(d=e.parameters)==null?void 0:d.docs,source:{originalSource:`{
  args: {
    onSelect: fn(),
    children: <Button>Upload File</Button>
  }
}`,...(u=(g=e.parameters)==null?void 0:g.docs)==null?void 0:u.source}}};var F,h,f;s.parameters={...s.parameters,docs:{...(F=s.parameters)==null?void 0:F.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    allowsMultiple: true
  }
}`,...(f=(h=s.parameters)==null?void 0:h.docs)==null?void 0:f.source}}};var D,y,T;a.parameters={...a.parameters,docs:{...(D=a.parameters)==null?void 0:D.docs,source:{originalSource:`{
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
}`,...(T=(y=a.parameters)==null?void 0:y.docs)==null?void 0:T.source}}};var x,S,B;l.parameters={...l.parameters,docs:{...(x=l.parameters)==null?void 0:x.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    acceptedFileTypes: ["image/png", "image/jpeg"],
    children: <Button>Upload Image</Button>
  }
}`,...(B=(S=l.parameters)==null?void 0:S.docs)==null?void 0:B.source}}};var _,j,A;p.parameters={...p.parameters,docs:{...(_=p.parameters)==null?void 0:_.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    accept: "directories",
    children: <Button>Upload Folder</Button>
  }
}`,...(A=(j=p.parameters)==null?void 0:j.docs)==null?void 0:A.source}}};export{l as AcceptedFileTypes,s as AllowMultipleFiles,p as Directories,e as Primary,a as WithDragAndDrop,xe as __namedExportsOrder,Te as default};
