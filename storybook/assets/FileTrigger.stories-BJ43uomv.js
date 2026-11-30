import{j as t}from"./iframe-BmxXzLjA.js";import{D as P}from"./DropZone.component-BOcrZ1xs.js";import{F as O}from"./FileTrigger.component-Can03_E2.js";import{B as m}from"./Button.component-DqWvRjgw.js";import"./preload-helper-Dp1pzeXC.js";import"./useFocusable-Dk29lQ-w.js";import"./useObjectRef-CQGBXimw.js";import"./SSRProvider-C4EeiJzK.js";import"./useDescription-BJ1LTGd3.js";import"./useLocalizedStringFormatter-BVVXrs4I.js";import"./context-BYfezJFk.js";import"./useButton-B9gm0zNa.js";import"./filterDOMProps-CeZl_uWj.js";import"./usePress-C4OWLSpL.js";import"./useHover-CGcr3uBQ.js";import"./VisuallyHidden-D2XIvKrz.js";import"./useFocusWithin-RYnZiRt7.js";import"./useFocusRing-Dxz801rF.js";import"./useRenderProps-DfXVZoG_.js";import"./index-SUrrfnhQ.js";import"./useForwardedRef-OO917c1V.js";import"./PressResponder-B7w_jvDO.js";import"./index-DdSpldO2.js";import"./BaseButton-c5DGRfG4.js";import"./mixins-Barr6aQo.js";import"./useLink-hfX5F6AU.js";import"./Loading.context-XOQ_jTL5.js";import"./SpinnerLoader.component-C3q-Ypbk.js";import"./Loader.component-CCwa-TX9.js";import"./Flex.component-BNRMpBVI.js";import"./layout-Dd7m2B0D.js";import"./spacing-Bd-CIscW.js";import"./utils-DqmNl-Il.js";import"./Checkmark.component-BD7JNrhN.js";import"./Spinner.component-D91oQfaZ.js";import"./ProgressCircle.component-BkgeZs3a.js";import"./useLabel-BmyKd_4x.js";import"./useLabels-DHXi0b3v.js";import"./useNumberFormatter-C9pk7dwF.js";import"./NumberFormatter-DNR9MAW-.js";import"./colors-PU9nFmCW.js";const{fn:U}=__STORYBOOK_MODULE_TEST__,{action:b}=__STORYBOOK_MODULE_ACTIONS__,Te={title:"Buttons/FileTrigger",component:O,parameters:{layout:"centered"},argTypes:{children:{control:!1}}},e={args:{onSelect:U(),children:t.jsx(m,{children:"Upload File"})}},s={args:{...e.args,allowsMultiple:!0}},w=r=>({width:"200px",height:"200px",display:"flex",justifyContent:"center",alignItems:"center",border:r?"2px dashed black":"2px dashed transparent",backgroundColor:r?"rgba(0,0,0,0.1)":"transparent",padding:"1rem",borderRadius:"8px",textAlign:"center"}),Z=b("handleFiles"),a={render:r=>{const c=o=>Z(o);return t.jsx(P,{onDrop:async o=>{const n=o.items.filter(i=>i.kind==="file");c(await Promise.all(n.map(i=>i.getFile())))},children:({isDropTarget:o})=>t.jsx("div",{style:w(o),children:t.jsx(O,{...r,onSelect:n=>{var i;(i=r.onSelect)==null||i.call(r,n),c(Array.from(n))}})})})},args:{...e.args,children:t.jsx(m,{children:"Drop Files Here"})},parameters:{docs:{source:{code:`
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
