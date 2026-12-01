import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{_ as t,f as n,kt as r,lt as i}from"./iframe-CBLuKBTp.js";import{n as a,t as o}from"./Flex.component-B_DaoE8L.js";import{n as s,t as c}from"./SpinnerLoader.component-CvJH6gK1.js";import{n as l,r as u}from"./Loading.context-DdlGR-1j.js";import{n as d,t as f}from"./useTranslations-CImQC5ej.js";import{n as p,t as m}from"./Loading.component-CVCn19J-.js";import{n as h,t as g}from"./Button.component-P_5TSFwZ.js";import{i as _,n as v}from"./DismissableBanner.component-PLXquVup.js";import{n as y,t as b}from"./Text.component-Bzx0UQnD.js";import{n as x,t as S}from"./ThreeDotLoader.component-BTUS-qiD.js";import{u as C,w}from"./helpers-BR_MiSuH.js";function T(e){let{renderLoading:t=S,loadingMessage:n=null,loadingPlacement:r=`center`,loadingOrientation:i,error:a=null,renderError:o=D,children:s=null,data:c,fallback:l}=e,{isLoading:f=!1,loadingLabel:p}=u(e),m=d();if(a)return typeof o==`function`?(0,E.jsx)(o,{error:a}):o;if(f)return typeof t==`function`?(0,E.jsx)(t,{isLoading:f,"aria-label":p??m(`loading`),message:n,placement:r,orientation:i}):t;if(c!==void 0){if(typeof s!=`function`)throw Error(`LoadingStatus was provided a data prop but children is not a function.`);return c===null?l:s(c)}if(typeof s==`function`)throw Error(`LoadingStatus was provided a children function but no data was present.`);return s}var E,D;function O(){return(O=e((()=>{r(),x(),_(),l(),f(),E=i(),D=e=>{let{error:t}=e;return(0,E.jsx)(v,{children:t})};try{T.displayName=`LoadingStatus`,T.__docgenInfo={description:"Renders the state of a loading resource, checked in this order:\n- When `error` is set, an error state (an `ErrorBanner` by default), even\n while loading.\n- When `isLoading` is true, a loading state (a `ThreeDotLoader` by\n default). Without `isLoading`, it follows the nearest `<Loading>`.\n- Otherwise, the `children`. With `data`, `children` is a function that\n receives it, and `fallback` renders while `data` is `null`.",displayName:`LoadingStatus`,filePath:`/home/runner/work/atomic-libs/atomic-libs/packages/atomic-elements/src/components/Feedback/LoadingStatus/LoadingStatus.component.tsx`,methods:[],props:{children:{defaultValue:{value:`null`},declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/components/Feedback/LoadingStatus/LoadingStatus.component.tsx`,name:`LoadingStatusProps`}],description:"Content rendered when not loading and there's no error.\nMust be a function `(data) => node` when `data` is provided.",name:`children`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/components/Feedback/LoadingStatus/LoadingStatus.component.tsx`,name:`LoadingStatusProps`},required:!1,tags:{default:`null`},type:{name:`ReactNode | ((data: T) => ReactNode)`}},data:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/components/Feedback/LoadingStatus/LoadingStatus.component.tsx`,name:`LoadingStatusProps`}],description:"The data to be rendered by the component. When provided and `isLoading` is false,\nthe component will render the `children`. If `data` is null, the `fallback` will\nbe rendered instead.",name:`data`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/components/Feedback/LoadingStatus/LoadingStatus.component.tsx`,name:`LoadingStatusProps`},required:!1,tags:{},type:{name:`T | null`}},fallback:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/components/Feedback/LoadingStatus/LoadingStatus.component.tsx`,name:`LoadingStatusProps`}],description:`Fallback if data is null`,name:`fallback`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/components/Feedback/LoadingStatus/LoadingStatus.component.tsx`,name:`LoadingStatusProps`},required:!1,tags:{},type:{name:`ReactNode`}},isLoading:{defaultValue:{value:"the ambient `Loading` state, or `false` if there is none"},declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/components/Feedback/LoadingStatus/LoadingStatus.component.tsx`,name:`LoadingStatusProps`}],description:"Loading status, when true, a loading state will be rendered.\nWhen omitted, falls back to the loading state of the nearest `<Loading>` ancestor.",name:`isLoading`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/components/Feedback/LoadingStatus/LoadingStatus.component.tsx`,name:`LoadingStatusProps`},required:!1,tags:{default:"the ambient `Loading` state, or `false` if there is none"},type:{name:`boolean`}},loadingLabel:{defaultValue:{value:'the ambient `Loading` label, or "Loading" (translated)'},declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/components/Feedback/LoadingStatus/LoadingStatus.component.tsx`,name:`LoadingStatusProps`}],description:"Label announced to screen readers while loading.\nOnly used when `renderLoading` is a component, not an element.",name:`loadingLabel`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/components/Feedback/LoadingStatus/LoadingStatus.component.tsx`,name:`LoadingStatusProps`},required:!1,tags:{default:'the ambient `Loading` label, or "Loading" (translated)'},type:{name:`string`}},loadingMessage:{defaultValue:{value:`null`},declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/components/Feedback/LoadingStatus/LoadingStatus.component.tsx`,name:`LoadingStatusProps`}],description:"Optional message to display beneath the loading animation.\nOnly used when `renderLoading` is a component, not an element.",name:`loadingMessage`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/components/Feedback/LoadingStatus/LoadingStatus.component.tsx`,name:`LoadingStatusProps`},required:!1,tags:{default:`null`},type:{name:`ReactNode`}},loadingPlacement:{defaultValue:{value:`"center"`},declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/components/Feedback/LoadingStatus/LoadingStatus.component.tsx`,name:`LoadingStatusProps`}],description:`Placement of the loader`,name:`loadingPlacement`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/components/Feedback/LoadingStatus/LoadingStatus.component.tsx`,name:`LoadingStatusProps`},required:!1,tags:{default:`"center"`},type:{name:`enum`,raw:`LoaderPlacement`,value:[{value:`"center"`},{value:`"block"`},{value:`"inline"`},{value:`"absolute center"`}]}},loadingOrientation:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/components/Feedback/LoadingStatus/LoadingStatus.component.tsx`,name:`LoadingStatusProps`}],description:`Direction of the loader and message placement`,name:`loadingOrientation`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/components/Feedback/LoadingStatus/LoadingStatus.component.tsx`,name:`LoadingStatusProps`},required:!1,tags:{},type:{name:`enum`,raw:`"horizontal" | "vertical"`,value:[{value:`"horizontal"`},{value:`"vertical"`}]}},renderLoading:{defaultValue:{value:`ThreeDotLoader`},declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/components/Feedback/LoadingStatus/LoadingStatus.component.tsx`,name:`LoadingStatusProps`}],description:`Customize what is rendered when in a loading state`,name:`renderLoading`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/components/Feedback/LoadingStatus/LoadingStatus.component.tsx`,name:`LoadingStatusProps`},required:!1,tags:{default:`ThreeDotLoader`},type:{name:`ReactNode | ComponentType<LoaderProps>`}},error:{defaultValue:{value:`null`},declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/components/Feedback/LoadingStatus/LoadingStatus.component.tsx`,name:`LoadingStatusProps`}],description:`An error. When present, an error state will be rendered`,name:`error`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/components/Feedback/LoadingStatus/LoadingStatus.component.tsx`,name:`LoadingStatusProps`},required:!1,tags:{default:`null`},type:{name:`ReactNode`}},renderError:{defaultValue:{value:"an `ErrorBanner` containing the `error`"},declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/components/Feedback/LoadingStatus/LoadingStatus.component.tsx`,name:`LoadingStatusProps`}],description:`Customize what is rendered when in an error state`,name:`renderError`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/components/Feedback/LoadingStatus/LoadingStatus.component.tsx`,name:`LoadingStatusProps`},required:!1,tags:{default:"an `ErrorBanner` containing the `error`"},type:{name:`ReactNode | ComponentType<ErrorStateProps>`}}},tags:{}}}catch{}})))()}var k,A,j,M,N,P,F,I,L,R,z,B,V;function H(){return(H=e((()=>{k=r(),n(),s(),O(),p(),h(),a(),y(),w(),A=i(),j={title:`Feedback/Loading/LoadingStatus`,component:T,parameters:{cssprops:{loader:t},layout:`centered`},argTypes:{...C,loadingMessage:{type:`string`},error:{type:`string`},children:{control:!1},renderLoading:{control:!1},renderError:{control:!1}}},M={args:{isLoading:!0,loadingMessage:`Loading...`,children:(0,A.jsx)(b,{$size:`4`,children:`This is the content`})}},N={args:{error:`An error occurred`,children:(0,A.jsx)(b,{$size:`4`,children:`This is the content`})}},P={args:{children:e=>(0,A.jsx)(b,{$size:`4`,children:e}),data:`This is the data!`},parameters:{docs:{source:{code:`
<LoadingStatus data="This is the data!">
  {(data) => <Text $size="4">{data}</Text>}
</LoadingStatus>
`}}}},F={args:{data:null,children:e=>(0,A.jsx)(b,{$size:`4`,children:e}),fallback:(0,A.jsx)(b,{$size:`4`,$color:`error-clr`,children:`No data available`})},parameters:{docs:{source:{code:`
<LoadingStatus
  data={null}
  fallback={
    <Text $size="4" $color="error-clr">
      No data available
    </Text>
  }
>
  {(data) => <Text $size="4">{data}</Text>}
</LoadingStatus>
`}}}},I={render:function(){let[e,t]=(0,k.useState)(!0);return(0,A.jsxs)(o,{$direction:`column`,$align:`center`,$gap:`4`,children:[(0,A.jsx)(g,{onPress:()=>t(!e),children:e?`Finish loading`:`Start loading`}),(0,A.jsx)(m,{isLoading:e,children:(0,A.jsxs)(o,{$gap:`6`,children:[(0,A.jsx)(T,{children:(0,A.jsx)(b,{$size:`4`,children:`Profile`})}),(0,A.jsx)(T,{children:(0,A.jsx)(b,{$size:`4`,children:`Settings`})})]})})]})},parameters:{docs:{source:{language:`jsx`,code:`
<Loading isLoading={isLoading}>
  <LoadingStatus>
    <Text $size="4">Profile</Text>
  </LoadingStatus>
  <LoadingStatus>
    <Text $size="4">Settings</Text>
  </LoadingStatus>
</Loading>
`}}}},L={args:{isLoading:!0,loadingPlacement:`inline`,loadingOrientation:`horizontal`,loadingMessage:`Saving...`,children:(0,A.jsx)(b,{$size:`4`,children:`Saved`})}},R={args:{isLoading:!0,children:(0,A.jsx)(b,{$size:`4`,children:`This is the content`}),renderLoading:(0,A.jsx)(c,{"aria-label":`Loading`})}},z={args:{isLoading:!0,loadingMessage:`Fetching results...`,renderLoading:c,children:(0,A.jsx)(b,{$size:`4`,children:`This is the content`})},parameters:{docs:{source:{language:`jsx`,code:`
<LoadingStatus isLoading renderLoading={SpinnerLoader} loadingMessage="Fetching results...">
  <Text $size="4">This is the content</Text>
</LoadingStatus>
`}}}},B={args:{error:`An error occurred`,children:(0,A.jsx)(b,{$size:`4`,children:`This is the content`}),renderError:(0,A.jsx)(b,{$size:`4`,$color:`error-clr`,$weight:`bold`,children:`Error!`})}},V=[`Primary`,`Error`,`WithData`,`NoDataFallback`,`InsideLoading`,`InlineLoading`,`CustomizeLoadingState`,`CustomLoaderComponent`,`CustomizeErrorState`],M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: {
    isLoading: true,
    loadingMessage: "Loading...",
    children: <Text $size="4">This is the content</Text>
  }
}`,...M.parameters?.docs?.source},description:{story:"While `isLoading` is true, a loader shows instead of the children, with\n`loadingMessage` beneath it. Turn off `isLoading` to see the children.",...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  args: {
    error: "An error occurred",
    children: <Text $size="4">This is the content</Text>
  }
}`,...N.parameters?.docs?.source},description:{story:"When `error` is set, an `ErrorBanner` containing it shows instead of the\nchildren. `error` is checked first, so it shows even while `isLoading`.",...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  args: {
    children: (data: any) => <Text $size="4">{data}</Text>,
    data: "This is the data!"
  },
  parameters: {
    docs: {
      source: {
        code: \`
<LoadingStatus data="This is the data!">
  {(data) => <Text $size="4">{data}</Text>}
</LoadingStatus>
\`
      }
    }
  }
}`,...P.parameters?.docs?.source},description:{story:"To render something that depends on loaded data, pass the data as `data`\nand `children` as a function. The function receives the data, and is only\ncalled once loading has finished, so it never sees missing data.",...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  args: {
    data: null,
    children: (data: any) => <Text $size="4">{data}</Text>,
    fallback: <Text $size="4" $color="error-clr">
        No data available
      </Text>
  },
  parameters: {
    docs: {
      source: {
        code: \`
<LoadingStatus
  data={null}
  fallback={
    <Text $size="4" $color="error-clr">
      No data available
    </Text>
  }
>
  {(data) => <Text $size="4">{data}</Text>}
</LoadingStatus>
\`
      }
    }
  }
}`,...F.parameters?.docs?.source},description:{story:"When `data` is `null`, `fallback` renders instead of the children, for\nexample when a request finished but found nothing.",...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  render: function InsideLoadingStory() {
    const [isLoading, setIsLoading] = useState(true);
    return <Flex $direction="column" $align="center" $gap="4">
        <Button onPress={() => setIsLoading(!isLoading)}>
          {isLoading ? "Finish loading" : "Start loading"}
        </Button>
        <Loading isLoading={isLoading}>
          <Flex $gap="6">
            <LoadingStatus>
              <Text $size="4">Profile</Text>
            </LoadingStatus>
            <LoadingStatus>
              <Text $size="4">Settings</Text>
            </LoadingStatus>
          </Flex>
        </Loading>
      </Flex>;
  },
  parameters: {
    docs: {
      source: {
        language: "jsx",
        code: \`
<Loading isLoading={isLoading}>
  <LoadingStatus>
    <Text $size="4">Profile</Text>
  </LoadingStatus>
  <LoadingStatus>
    <Text $size="4">Settings</Text>
  </LoadingStatus>
</Loading>
\`
      }
    }
  }
}`,...I.parameters?.docs?.source},description:{story:"Without `isLoading`, a `LoadingStatus` follows the nearest `<Loading>`, so\none provider can drive several sections. A `LoadingStatus` with its own\n`isLoading` ignores the provider.",...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  args: {
    isLoading: true,
    loadingPlacement: "inline",
    loadingOrientation: "horizontal",
    loadingMessage: "Saving...",
    children: <Text $size="4">Saved</Text>
  }
}`,...L.parameters?.docs?.source},description:{story:'`loadingPlacement="inline"` keeps the loader in the flow of the content,\nand `loadingOrientation="horizontal"` puts the message beside it: for a\nsmall status next to other content rather than a centered block.',...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  args: {
    isLoading: true,
    children: <Text $size="4">This is the content</Text>,
    renderLoading: <SpinnerLoader aria-label="Loading" />
  }
}`,...R.parameters?.docs?.source},description:{story:"`renderLoading` replaces the loader. An element, like this one, renders as\nis. A component receives the loading props (`aria-label`, `message`,\n`placement`, `orientation`), so `loadingMessage` and `loadingLabel` only\napply to a component.",...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  args: {
    isLoading: true,
    loadingMessage: "Fetching results...",
    renderLoading: SpinnerLoader,
    children: <Text $size="4">This is the content</Text>
  },
  parameters: {
    docs: {
      source: {
        language: "jsx",
        code: \`
<LoadingStatus isLoading renderLoading={SpinnerLoader} loadingMessage="Fetching results...">
  <Text $size="4">This is the content</Text>
</LoadingStatus>
\`
      }
    }
  }
}`,...z.parameters?.docs?.source},description:{story:"Pass a component to `renderLoading`, like `SpinnerLoader` here, and it\nreceives the loading props, so `loadingMessage` and the placement props\nstill apply.",...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  args: {
    error: "An error occurred",
    children: <Text $size="4">This is the content</Text>,
    renderError: <Text $size="4" $color="error-clr" $weight="bold">
        Error!
      </Text>
  }
}`,...B.parameters?.docs?.source},description:{story:"`renderError` replaces the error banner. An element, like this one, renders\nas is. A component receives `{ error }`.",...B.parameters?.docs?.description}}}})))()}H();export{z as CustomLoaderComponent,B as CustomizeErrorState,R as CustomizeLoadingState,N as Error,L as InlineLoading,I as InsideLoading,F as NoDataFallback,M as Primary,P as WithData,V as __namedExportsOrder,j as default};