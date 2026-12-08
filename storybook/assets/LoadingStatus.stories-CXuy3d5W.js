import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{Ct as t,D as n,S as r,n as i,r as a,zt as o}from"./iframe-ByPTNf3W.js";import{n as s,t as c}from"./Flex.component-DUWR2RPs.js";import{n as l,t as u}from"./SpinnerLoader.component-BHpeQ4tW.js";import{n as d,r as f}from"./Loading.context-zYpUIEop.js";import{n as p,t as m}from"./useTranslations-W5vnti13.js";import{n as h,t as g}from"./Loading.component-DZsnprYV.js";import{n as _,t as v}from"./Button.component-DINx5hOR.js";import{i as y,n as b}from"./DismissableBanner.component-xUZi75Jk.js";import{n as x,t as S}from"./Text.component-MDkNVM3d.js";import{n as C,t as w}from"./ThreeDotLoader.component-BGMXZ56Q.js";import{C as T,u as E}from"./helpers-tmyCuEzF.js";function D(e){let{renderLoading:t=w,loadingMessage:n=null,loadingPlacement:r=`center`,loadingOrientation:i,error:a=null,renderError:o=k,children:s=null,data:c,fallback:l}=e,{isLoading:u=!1,loadingLabel:d}=f(e),m=p();if(a)return typeof o==`function`?(0,O.jsx)(o,{error:a}):o;if(u)return typeof t==`function`?(0,O.jsx)(t,{isLoading:u,"aria-label":d??m(`loading`),message:n,placement:r,orientation:i}):t;if(c!==void 0){if(typeof s!=`function`)throw Error(`LoadingStatus was provided a data prop but children is not a function.`);return c===null?l:s(c)}if(typeof s==`function`)throw Error(`LoadingStatus was provided a children function but no data was present.`);return s}var O,k;function A(){return(A=e((()=>{o(),C(),y(),d(),m(),O=t(),k=e=>{let{error:t}=e;return(0,O.jsx)(b,{children:t})}})))()}var j,M,N,P,F,I,L,R,z,B,V,H,U;function W(){return(W=e((()=>{i(),j=o(),r(),l(),A(),h(),_(),s(),x(),T(),M=t(),N=a.meta({title:`Feedback/Loading/LoadingStatus`,component:D,parameters:{cssprops:{loader:n},layout:`centered`},argTypes:{...E,loadingMessage:{type:`string`},error:{type:`string`},children:{control:!1},renderLoading:{control:!1},renderError:{control:!1}}}),P=N.story({args:{isLoading:!0,loadingMessage:`Loading...`,children:(0,M.jsx)(S,{$size:`4`,children:`This is the content`})}}),F=N.story({args:{error:`An error occurred`,children:(0,M.jsx)(S,{$size:`4`,children:`This is the content`})}}),I=N.story({args:{children:e=>(0,M.jsx)(S,{$size:`4`,children:e}),data:`This is the data!`},parameters:{docs:{source:{code:`
<LoadingStatus data="This is the data!">
  {(data) => <Text $size="4">{data}</Text>}
</LoadingStatus>
`}}}}),L=N.story({args:{data:null,children:e=>(0,M.jsx)(S,{$size:`4`,children:e}),fallback:(0,M.jsx)(S,{$size:`4`,$color:`error-clr`,children:`No data available`})},parameters:{docs:{source:{code:`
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
`}}}}),R=N.story({render:function(){let[e,t]=(0,j.useState)(!0);return(0,M.jsxs)(c,{$direction:`column`,$align:`center`,$gap:`4`,children:[(0,M.jsx)(v,{onPress:()=>t(!e),children:e?`Finish loading`:`Start loading`}),(0,M.jsx)(g,{isLoading:e,children:(0,M.jsxs)(c,{$gap:`6`,children:[(0,M.jsx)(D,{children:(0,M.jsx)(S,{$size:`4`,children:`Profile`})}),(0,M.jsx)(D,{children:(0,M.jsx)(S,{$size:`4`,children:`Settings`})})]})})]})},parameters:{docs:{source:{language:`jsx`,code:`
<Loading isLoading={isLoading}>
  <LoadingStatus>
    <Text $size="4">Profile</Text>
  </LoadingStatus>
  <LoadingStatus>
    <Text $size="4">Settings</Text>
  </LoadingStatus>
</Loading>
`}}}}),z=N.story({args:{isLoading:!0,loadingPlacement:`inline`,loadingOrientation:`horizontal`,loadingMessage:`Saving...`,children:(0,M.jsx)(S,{$size:`4`,children:`Saved`})}}),B=N.story({args:{isLoading:!0,children:(0,M.jsx)(S,{$size:`4`,children:`This is the content`}),renderLoading:(0,M.jsx)(u,{"aria-label":`Loading`})}}),V=N.story({args:{isLoading:!0,loadingMessage:`Fetching results...`,renderLoading:u,children:(0,M.jsx)(S,{$size:`4`,children:`This is the content`})},parameters:{docs:{source:{language:`jsx`,code:`
<LoadingStatus isLoading renderLoading={SpinnerLoader} loadingMessage="Fetching results...">
  <Text $size="4">This is the content</Text>
</LoadingStatus>
`}}}}),H=N.story({args:{error:`An error occurred`,children:(0,M.jsx)(S,{$size:`4`,children:`This is the content`}),renderError:(0,M.jsx)(S,{$size:`4`,$color:`error-clr`,$weight:`bold`,children:`Error!`})}}),U=[`Primary`,`Error`,`WithData`,`NoDataFallback`,`InsideLoading`,`InlineLoading`,`CustomizeLoadingState`,`CustomLoaderComponent`,`CustomizeErrorState`],P.input.parameters={...P.input.parameters,docs:{...P.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    isLoading: true,
    loadingMessage: "Loading...",
    children: <Text $size="4">This is the content</Text>,
  },
})`,...P.input.parameters?.docs?.source},description:{story:"While `isLoading` is true, a loader shows instead of the children, with\n`loadingMessage` beneath it. Turn off `isLoading` to see the children.",...P.input.parameters?.docs?.description}}},F.input.parameters={...F.input.parameters,docs:{...F.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    error: "An error occurred",
    children: <Text $size="4">This is the content</Text>,
  },
})`,...F.input.parameters?.docs?.source},description:{story:"When `error` is set, an `ErrorBanner` containing it shows instead of the\nchildren. `error` is checked first, so it shows even while `isLoading`.",...F.input.parameters?.docs?.description}}},I.input.parameters={...I.input.parameters,docs:{...I.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    children: (data: any) => <Text $size="4">{data}</Text>,
    data: "This is the data!",
  },
  parameters: {
    docs: {
      source: {
        code: \`
<LoadingStatus data="This is the data!">
  {(data) => <Text $size="4">{data}</Text>}
</LoadingStatus>
\`,
      },
    },
  },
})`,...I.input.parameters?.docs?.source},description:{story:"To render something that depends on loaded data, pass the data as `data`\nand `children` as a function. The function receives the data, and is only\ncalled once loading has finished, so it never sees missing data.",...I.input.parameters?.docs?.description}}},L.input.parameters={...L.input.parameters,docs:{...L.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    data: null,
    children: (data: any) => <Text $size="4">{data}</Text>,
    fallback: (
      <Text $size="4" $color="error-clr">
        No data available
      </Text>
    ),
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
\`,
      },
    },
  },
})`,...L.input.parameters?.docs?.source},description:{story:"When `data` is `null`, `fallback` renders instead of the children, for\nexample when a request finished but found nothing.",...L.input.parameters?.docs?.description}}},R.input.parameters={...R.input.parameters,docs:{...R.input.parameters?.docs,source:{originalSource:`meta.story({
  render: function InsideLoadingStory() {
    const [isLoading, setIsLoading] = useState(true);
    return (
      <Flex $direction="column" $align="center" $gap="4">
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
      </Flex>
    );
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
\`,
      },
    },
  },
})`,...R.input.parameters?.docs?.source},description:{story:"Without `isLoading`, a `LoadingStatus` follows the nearest `<Loading>`, so\none provider can drive several sections. A `LoadingStatus` with its own\n`isLoading` ignores the provider.",...R.input.parameters?.docs?.description}}},z.input.parameters={...z.input.parameters,docs:{...z.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    isLoading: true,
    loadingPlacement: "inline",
    loadingOrientation: "horizontal",
    loadingMessage: "Saving...",
    children: <Text $size="4">Saved</Text>,
  },
})`,...z.input.parameters?.docs?.source},description:{story:'`loadingPlacement="inline"` keeps the loader in the flow of the content,\nand `loadingOrientation="horizontal"` puts the message beside it: for a\nsmall status next to other content rather than a centered block.',...z.input.parameters?.docs?.description}}},B.input.parameters={...B.input.parameters,docs:{...B.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    isLoading: true,
    children: <Text $size="4">This is the content</Text>,
    renderLoading: <SpinnerLoader aria-label="Loading" />,
  },
})`,...B.input.parameters?.docs?.source},description:{story:"`renderLoading` replaces the loader. An element, like this one, renders as\nis. A component receives the loading props (`aria-label`, `message`,\n`placement`, `orientation`), so `loadingMessage` and `loadingLabel` only\napply to a component.",...B.input.parameters?.docs?.description}}},V.input.parameters={...V.input.parameters,docs:{...V.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    isLoading: true,
    loadingMessage: "Fetching results...",
    renderLoading: SpinnerLoader,
    children: <Text $size="4">This is the content</Text>,
  },
  parameters: {
    docs: {
      source: {
        language: "jsx",
        code: \`
<LoadingStatus isLoading renderLoading={SpinnerLoader} loadingMessage="Fetching results...">
  <Text $size="4">This is the content</Text>
</LoadingStatus>
\`,
      },
    },
  },
})`,...V.input.parameters?.docs?.source},description:{story:"Pass a component to `renderLoading`, like `SpinnerLoader` here, and it\nreceives the loading props, so `loadingMessage` and the placement props\nstill apply.",...V.input.parameters?.docs?.description}}},H.input.parameters={...H.input.parameters,docs:{...H.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    error: "An error occurred",
    children: <Text $size="4">This is the content</Text>,
    renderError: (
      <Text $size="4" $color="error-clr" $weight="bold">
        Error!
      </Text>
    ),
  },
})`,...H.input.parameters?.docs?.source},description:{story:"`renderError` replaces the error banner. An element, like this one, renders\nas is. A component receives `{ error }`.",...H.input.parameters?.docs?.description}}}})))()}W();export{V as CustomLoaderComponent,H as CustomizeErrorState,B as CustomizeLoadingState,F as Error,z as InlineLoading,R as InsideLoading,L as NoDataFallback,P as Primary,I as WithData,U as __namedExportsOrder};