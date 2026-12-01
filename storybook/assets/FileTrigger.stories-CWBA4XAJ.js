import{j as t}from"./iframe-H3WVD6uk.js";import{D as P}from"./DropZone.component-ojrmZZS0.js";import{F as O}from"./FileTrigger.component-cMK4JJXh.js";import{B as m}from"./Button.component-BjqYmABa.js";import"./preload-helper-Dp1pzeXC.js";import"./useFocusable-vH-qHYxm.js";import"./useObjectRef-C_VEXxQR.js";import"./SSRProvider-DZakr_Zq.js";import"./useDescription-azygO1fL.js";import"./useLocalizedStringFormatter-B0UkXcY0.js";import"./context-BymdHnw9.js";import"./useButton-BpPo_shQ.js";import"./filterDOMProps-CeZl_uWj.js";import"./usePress-Gn_2lxD0.js";import"./useHover-BCVBEKgD.js";import"./VisuallyHidden-DYze_nox.js";import"./useFocusWithin-Cvc683vt.js";import"./useFocusRing-BgNVHkNx.js";import"./useRenderProps-J9pgnvEn.js";import"./index-DrtVBOQt.js";import"./useForwardedRef-UcVcjXeL.js";import"./PressResponder-BcMJkbMc.js";import"./index-Dap4XM0T.js";import"./BaseButton-EUXC5BjT.js";import"./mixins-RfobH_1r.js";import"./useLink-BV-bbI6Z.js";import"./Loading.context-DKyRGiaj.js";import"./SpinnerLoader.component-BbmRvW88.js";import"./Spinner.component-CJMb-skB.js";import"./ProgressCircle.component-C9P0AMBa.js";import"./useLabel-B6TEX3Sp.js";import"./useLabels-B68y2Hj4.js";import"./useNumberFormatter-XNnQxqDM.js";import"./NumberFormatter-DNR9MAW-.js";import"./colors-PU9nFmCW.js";import"./Loader.component-BWDQYNrM.js";import"./Flex.component-DlCLhnK-.js";import"./layout-Dd7m2B0D.js";import"./spacing-Bd-CIscW.js";import"./utils-DqmNl-Il.js";import"./Checkmark.component-BNmLSqDt.js";const{fn:U}=__STORYBOOK_MODULE_TEST__,{action:b}=__STORYBOOK_MODULE_ACTIONS__,Te={title:"Buttons/FileTrigger",component:O,parameters:{layout:"centered"},argTypes:{children:{control:!1}}},e={args:{onSelect:U(),children:t.jsx(m,{children:"Upload File"})}},s={args:{...e.args,allowsMultiple:!0}},w=r=>({width:"200px",height:"200px",display:"flex",justifyContent:"center",alignItems:"center",border:r?"2px dashed black":"2px dashed transparent",backgroundColor:r?"rgba(0,0,0,0.1)":"transparent",padding:"1rem",borderRadius:"8px",textAlign:"center"}),Z=b("handleFiles"),a={render:r=>{const c=o=>Z(o);return t.jsx(P,{onDrop:async o=>{const n=o.items.filter(i=>i.kind==="file");c(await Promise.all(n.map(i=>i.getFile())))},children:({isDropTarget:o})=>t.jsx("div",{style:w(o),children:t.jsx(O,{...r,onSelect:n=>{var i;(i=r.onSelect)==null||i.call(r,n),c(Array.from(n))}})})})},args:{...e.args,children:t.jsx(m,{children:"Drop Files Here"})},parameters:{docs:{source:{code:`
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
