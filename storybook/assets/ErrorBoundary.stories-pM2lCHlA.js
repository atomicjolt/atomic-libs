import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{kt as t,lt as n}from"./iframe-CiBAhhf8.js";import{n as r,t as i}from"./Button.component-CGXtizLT.js";import{i as a,n as o}from"./DismissableBanner.component-BLWhOqFn.js";import{n as s,t as c}from"./Text.component-CFnBO0vo.js";var l,u;function d(){return(d=e((()=>{l=t(),u=class extends l.Component{constructor(e){super(e),this.reset=()=>{this.props.onReset?.(),this.setState({hasError:!1,error:null})},this.state={hasError:!1,error:null}}static getDerivedStateFromError(e){return{hasError:!0,error:e}}componentDidCatch(e,t){this.props.onError?.(e,t)}componentDidUpdate(e){let{resetKeys:t}=this.props,n=e.resetKeys;this.state.hasError&&n!==t&&(t&&n?t.some((e,t)=>n[t]!==e)&&this.reset():t!==n&&this.reset())}render(){if(this.state.hasError&&this.state.error){let{fallback:e}=this.props;return typeof e==`function`?e(this.state.error,this.reset):e}return this.props.children}};try{u.displayName=`ErrorBoundary`,u.__docgenInfo={description:"Catches errors thrown while rendering its children and shows a\n`fallback` instead. Changing a value in `resetKeys`, or calling the\n`reset` function passed to a function `fallback`, renders the children again.",displayName:`ErrorBoundary`,filePath:`/home/runner/work/atomic-libs/atomic-libs/packages/atomic-elements/src/components/Feedback/ErrorBoundary/ErrorBoundary.component.tsx`,methods:[],props:{children:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/components/Feedback/ErrorBoundary/ErrorBoundary.component.tsx`,name:`ErrorBoundaryProps`}],description:"Content to render. If it throws while rendering, `fallback` is shown instead.",name:`children`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/components/Feedback/ErrorBoundary/ErrorBoundary.component.tsx`,name:`ErrorBoundaryProps`},required:!0,tags:{},type:{name:`ReactNode`}},fallback:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/components/Feedback/ErrorBoundary/ErrorBoundary.component.tsx`,name:`ErrorBoundaryProps`}],description:`Fallback UI to display when an error is caught. Can be a ReactNode or a function that receives the error and a reset function.`,name:`fallback`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/components/Feedback/ErrorBoundary/ErrorBoundary.component.tsx`,name:`ErrorBoundaryProps`},required:!0,tags:{},type:{name:`ReactNode | ((error: Error, reset: () => void) => ReactNode)`}},onError:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/components/Feedback/ErrorBoundary/ErrorBoundary.component.tsx`,name:`ErrorBoundaryProps`}],description:`Callback invoked when an error is caught.`,name:`onError`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/components/Feedback/ErrorBoundary/ErrorBoundary.component.tsx`,name:`ErrorBoundaryProps`},required:!1,tags:{},type:{name:`((error: Error, errorInfo: ErrorInfo) => void)`}},onReset:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/components/Feedback/ErrorBoundary/ErrorBoundary.component.tsx`,name:`ErrorBoundaryProps`}],description:`Callback invoked when the error boundary is reset.`,name:`onReset`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/components/Feedback/ErrorBoundary/ErrorBoundary.component.tsx`,name:`ErrorBoundaryProps`},required:!1,tags:{},type:{name:`(() => void)`}},resetKeys:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/components/Feedback/ErrorBoundary/ErrorBoundary.component.tsx`,name:`ErrorBoundaryProps`}],description:`An array of values that, when changed, will reset the error boundary.`,name:`resetKeys`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/components/Feedback/ErrorBoundary/ErrorBoundary.component.tsx`,name:`ErrorBoundaryProps`},required:!1,tags:{},type:{name:`any[]`}}},tags:{}}}catch{}})))()}var f,p,m,h,g,_,v,y,b,x;function S(){return(S=e((()=>{f=t(),d(),r(),a(),s(),p=n(),m={title:`Feedback/ErrorBoundary`,component:u,parameters:{layout:`centered`},argTypes:{children:{control:!1,description:"Content to render. If it throws while rendering, `fallback` is shown instead.",type:{name:`other`,value:`ReactNode`,required:!0},table:{type:{summary:`ReactNode`}}},fallback:{control:`text`,description:`The fallback UI to display when an error is caught. This can be a React node or a function that receives the error and a reset function as arguments.`},resetKeys:{control:!1,description:`An array of values that, when changed, will reset the error boundary's state.`},onError:{action:`error captured`,description:`Callback function that is called when an error is caught. It receives the error and additional info as arguments.`},onReset:{action:`reset triggered`,description:`Callback function that is called when the error boundary is reset.`}}},h=({shouldThrow:e})=>{if(e)throw Error(`Something went wrong in the component!`);return(0,p.jsx)(c,{as:`div`,$size:`3`,$mt:`4`,children:`Everything is working fine!`})},g=()=>{let[e,t]=(0,f.useState)(0);if(e>3)throw Error(`Count cannot be greater than 3!`);return(0,p.jsxs)(`div`,{children:[(0,p.jsxs)(`p`,{children:[`Count: `,e]}),(0,p.jsx)(i,{onPress:()=>t(e+1),children:`Increment`})]})},_={render:function(e){let[t,n]=(0,f.useState)(!1);return(0,p.jsxs)(`div`,{children:[(0,p.jsx)(i,{onPress:()=>n(!t),variant:t?`success`:`error`,children:t?`Fix Component`:`Break Component`}),(0,p.jsx)(u,{resetKeys:[t],onError:e.onError,onReset:e.onReset,fallback:e.fallback??(0,p.jsx)(o,{children:`Oops! Something went wrong. Please try refreshing the page.`}),children:(0,p.jsx)(h,{shouldThrow:t})})]})},parameters:{docs:{source:{code:`
<ErrorBoundary
  resetKeys={[shouldThrow]}
  fallback={
    <ErrorBanner>
      Oops! Something went wrong. Please try refreshing the page.
    </ErrorBanner>
  }
>
  <BuggyComponent shouldThrow={shouldThrow} />
</ErrorBoundary>
`}}}},v={argTypes:{fallback:{control:!1}},render:function(e){let[t,n]=(0,f.useState)(!1);return(0,p.jsxs)(`div`,{children:[(0,p.jsx)(i,{onPress:()=>n(!t),variant:t?`success`:`error`,children:t?`Fix Component`:`Break Component`}),(0,p.jsx)(u,{fallback:(e,t)=>(0,p.jsxs)(o,{children:[(0,p.jsx)(`strong`,{children:`Error:`}),` `,e.message,(0,p.jsx)(`br`,{}),(0,p.jsx)(i,{onPress:()=>{n(!1),t()},variant:`inverted`,style:{marginTop:`8px`},children:`Try Again`})]}),resetKeys:[t],onError:e.onError,onReset:e.onReset,children:(0,p.jsx)(h,{shouldThrow:t})})]})},parameters:{docs:{source:{code:`
<ErrorBoundary
  resetKeys={[shouldThrow]}
  onError={(error, errorInfo) => logError(error, errorInfo)}
  fallback={(error, reset) => (
    <ErrorBanner>
      <strong>Error:</strong> {error.message}
      <Button
        variant="inverted"
        onPress={() => {
          setShouldThrow(false);
          reset();
        }}
      >
        Try Again
      </Button>
    </ErrorBanner>
  )}
>
  <BuggyComponent shouldThrow={shouldThrow} />
</ErrorBoundary>
`}}}},y={render:function(e){let[t,n]=(0,f.useState)(0),[r,a]=(0,f.useState)(`user1`);return(0,p.jsxs)(`div`,{children:[(0,p.jsxs)(`div`,{style:{marginBottom:`16px`},children:[(0,p.jsxs)(`p`,{children:[`Reset key: `,t,` | User ID: `,r]}),(0,p.jsxs)(`div`,{style:{display:`flex`,gap:`8px`},children:[(0,p.jsx)(i,{onPress:()=>n(t+1),children:`Change Reset Key`}),(0,p.jsx)(i,{onPress:()=>a(r===`user1`?`user2`:`user1`),children:`Change User ID`})]}),(0,p.jsx)(`p`,{style:{fontSize:`12px`,color:`#666`},children:`Changing either value will reset the error boundary`})]}),(0,p.jsx)(u,{fallback:e.fallback??(0,p.jsx)(o,{children:`Component crashed! Change the reset key or user ID above to recover.`}),resetKeys:[t,r],onError:e.onError,onReset:e.onReset,children:(0,p.jsx)(g,{})})]})},parameters:{docs:{source:{code:`
<ErrorBoundary
  resetKeys={[resetKey, userId]}
  fallback={
    <ErrorBanner>
      Component crashed! Change the reset key or user ID above to recover.
    </ErrorBanner>
  }
>
  <BuggyCounter />
</ErrorBoundary>
`}}}},b={argTypes:{fallback:{control:!1}},render:function(e){let[t,n]=(0,f.useState)(!1),[r,a]=(0,f.useState)(!1);return(0,p.jsxs)(`div`,{children:[(0,p.jsxs)(`div`,{style:{display:`flex`,gap:`8px`,marginBottom:`16px`},children:[(0,p.jsxs)(i,{onPress:()=>n(!t),variant:t?`success`:`error`,children:[t?`Fix`:`Break`,` Outer Component`]}),(0,p.jsxs)(i,{onPress:()=>a(!r),variant:r?`success`:`error`,children:[r?`Fix`:`Break`,` Inner Component`]})]}),(0,p.jsx)(u,{resetKeys:[t],onError:e.onError,onReset:e.onReset,fallback:(0,p.jsx)(o,{children:`Outer error boundary caught an error!`}),children:(0,p.jsxs)(`div`,{style:{padding:`16px`,border:`2px solid blue`,margin:`8px`},children:[(0,p.jsx)(c,{as:`div`,$weight:`bold`,children:`Outer Component`}),(0,p.jsx)(h,{shouldThrow:t}),(0,p.jsx)(u,{fallback:(0,p.jsx)(o,{children:`Inner error boundary caught an error!`}),resetKeys:[r],children:(0,p.jsxs)(`div`,{style:{padding:`16px`,border:`2px solid green`,margin:`8px`},children:[(0,p.jsx)(c,{as:`div`,$weight:`bold`,children:`Inner Component`}),(0,p.jsx)(h,{shouldThrow:r})]})})]})})]})},parameters:{docs:{source:{code:`
<ErrorBoundary
  resetKeys={[outerError]}
  fallback={<ErrorBanner>Outer error boundary caught an error!</ErrorBanner>}
>
  <BuggyComponent shouldThrow={outerError} />

  <ErrorBoundary
    resetKeys={[innerError]}
    fallback={<ErrorBanner>Inner error boundary caught an error!</ErrorBanner>}
  >
    <BuggyComponent shouldThrow={innerError} />
  </ErrorBoundary>
</ErrorBoundary>
`}}}},x=[`WithStaticFallback`,`WithFunctionFallback`,`WithResetKeys`,`NestedErrorBoundaries`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const [shouldThrow, setShouldThrow] = useState(false);
    return <div>
        <Button onPress={() => setShouldThrow(!shouldThrow)} variant={shouldThrow ? "success" : "error"}>
          {shouldThrow ? "Fix Component" : "Break Component"}
        </Button>

        <ErrorBoundary resetKeys={[shouldThrow]} onError={args.onError} onReset={args.onReset} fallback={args.fallback ?? <ErrorBanner>
                Oops! Something went wrong. Please try refreshing the page.
              </ErrorBanner>}>
          <BuggyComponent shouldThrow={shouldThrow} />
        </ErrorBoundary>
      </div>;
  },
  parameters: {
    docs: {
      source: {
        code: \`
<ErrorBoundary
  resetKeys={[shouldThrow]}
  fallback={
    <ErrorBanner>
      Oops! Something went wrong. Please try refreshing the page.
    </ErrorBanner>
  }
>
  <BuggyComponent shouldThrow={shouldThrow} />
</ErrorBoundary>
\`
      }
    }
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  argTypes: {
    fallback: {
      control: false
    }
  },
  render: function Render(args) {
    const [shouldThrow, setShouldThrow] = useState(false);
    return <div>
        <Button onPress={() => setShouldThrow(!shouldThrow)} variant={shouldThrow ? "success" : "error"}>
          {shouldThrow ? "Fix Component" : "Break Component"}
        </Button>

        <ErrorBoundary fallback={(error, reset) => <ErrorBanner>
              <strong>Error:</strong> {error.message}
              <br />
              <Button onPress={() => {
          setShouldThrow(false);
          reset();
        }} variant="inverted" style={{
          marginTop: "8px"
        }}>
                Try Again
              </Button>
            </ErrorBanner>} resetKeys={[shouldThrow]} onError={args.onError} onReset={args.onReset}>
          <BuggyComponent shouldThrow={shouldThrow} />
        </ErrorBoundary>
      </div>;
  },
  parameters: {
    docs: {
      source: {
        code: \`
<ErrorBoundary
  resetKeys={[shouldThrow]}
  onError={(error, errorInfo) => logError(error, errorInfo)}
  fallback={(error, reset) => (
    <ErrorBanner>
      <strong>Error:</strong> {error.message}
      <Button
        variant="inverted"
        onPress={() => {
          setShouldThrow(false);
          reset();
        }}
      >
        Try Again
      </Button>
    </ErrorBanner>
  )}
>
  <BuggyComponent shouldThrow={shouldThrow} />
</ErrorBoundary>
\`
      }
    }
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const [resetKey, setResetKey] = useState(0);
    const [userId, setUserId] = useState("user1");
    return <div>
        <div style={{
        marginBottom: "16px"
      }}>
          <p>
            Reset key: {resetKey} | User ID: {userId}
          </p>
          <div style={{
          display: "flex",
          gap: "8px"
        }}>
            <Button onPress={() => setResetKey(resetKey + 1)}>
              Change Reset Key
            </Button>
            <Button onPress={() => setUserId(userId === "user1" ? "user2" : "user1")}>
              Change User ID
            </Button>
          </div>
          <p style={{
          fontSize: "12px",
          color: "#666"
        }}>
            Changing either value will reset the error boundary
          </p>
        </div>

        <ErrorBoundary fallback={args.fallback ?? <ErrorBanner>
                Component crashed! Change the reset key or user ID above to
                recover.
              </ErrorBanner>} resetKeys={[resetKey, userId]} onError={args.onError} onReset={args.onReset}>
          <BuggyCounter />
        </ErrorBoundary>
      </div>;
  },
  parameters: {
    docs: {
      source: {
        code: \`
<ErrorBoundary
  resetKeys={[resetKey, userId]}
  fallback={
    <ErrorBanner>
      Component crashed! Change the reset key or user ID above to recover.
    </ErrorBanner>
  }
>
  <BuggyCounter />
</ErrorBoundary>
\`
      }
    }
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  argTypes: {
    fallback: {
      control: false
    }
  },
  render: function Render(args) {
    const [outerError, setOuterError] = useState(false);
    const [innerError, setInnerError] = useState(false);
    return <div>
        <div style={{
        display: "flex",
        gap: "8px",
        marginBottom: "16px"
      }}>
          <Button onPress={() => setOuterError(!outerError)} variant={outerError ? "success" : "error"}>
            {outerError ? "Fix" : "Break"} Outer Component
          </Button>
          <Button onPress={() => setInnerError(!innerError)} variant={innerError ? "success" : "error"}>
            {innerError ? "Fix" : "Break"} Inner Component
          </Button>
        </div>

        <ErrorBoundary resetKeys={[outerError]} onError={args.onError} onReset={args.onReset} fallback={<ErrorBanner>Outer error boundary caught an error!</ErrorBanner>}>
          <div style={{
          padding: "16px",
          border: "2px solid blue",
          margin: "8px"
        }}>
            <Text as="div" $weight="bold">
              Outer Component
            </Text>
            <BuggyComponent shouldThrow={outerError} />

            <ErrorBoundary fallback={<ErrorBanner>Inner error boundary caught an error!</ErrorBanner>} resetKeys={[innerError]}>
              <div style={{
              padding: "16px",
              border: "2px solid green",
              margin: "8px"
            }}>
                <Text as="div" $weight="bold">
                  Inner Component
                </Text>
                <BuggyComponent shouldThrow={innerError} />
              </div>
            </ErrorBoundary>
          </div>
        </ErrorBoundary>
      </div>;
  },
  parameters: {
    docs: {
      source: {
        code: \`
<ErrorBoundary
  resetKeys={[outerError]}
  fallback={<ErrorBanner>Outer error boundary caught an error!</ErrorBanner>}
>
  <BuggyComponent shouldThrow={outerError} />

  <ErrorBoundary
    resetKeys={[innerError]}
    fallback={<ErrorBanner>Inner error boundary caught an error!</ErrorBanner>}
  >
    <BuggyComponent shouldThrow={innerError} />
  </ErrorBoundary>
</ErrorBoundary>
\`
      }
    }
  }
}`,...b.parameters?.docs?.source}}}})))()}S();export{b as NestedErrorBoundaries,v as WithFunctionFallback,y as WithResetKeys,_ as WithStaticFallback,x as __namedExportsOrder,m as default};