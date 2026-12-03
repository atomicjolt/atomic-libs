import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{Dt as t,dt as n,n as r,r as i}from"./iframe-C6lAKzM7.js";import{n as a,t as o}from"./Button.component-BGBG2Jmo.js";import{i as s,n as c}from"./DismissableBanner.component-BytOzw1-.js";import{n as l,t as u}from"./Text.component-BH66g-zf.js";var d,f;function p(){return(p=e((()=>{d=t(),f=class extends d.Component{constructor(e){super(e),this.reset=()=>{this.props.onReset?.(),this.setState({hasError:!1,error:null})},this.state={hasError:!1,error:null}}static getDerivedStateFromError(e){return{hasError:!0,error:e}}componentDidCatch(e,t){this.props.onError?.(e,t)}componentDidUpdate(e){let{resetKeys:t}=this.props,n=e.resetKeys;this.state.hasError&&n!==t&&(t&&n?t.some((e,t)=>n[t]!==e)&&this.reset():t!==n&&this.reset())}render(){if(this.state.hasError&&this.state.error){let{fallback:e}=this.props;return typeof e==`function`?e(this.state.error,this.reset):e}return this.props.children}}})))()}var m,h,g,_,v,y,b,x,S,C;function w(){return(w=e((()=>{r(),m=t(),p(),a(),s(),l(),h=n(),g=i.meta({title:`Feedback/ErrorBoundary`,component:f,parameters:{layout:`centered`},args:{children:void 0,fallback:void 0},argTypes:{children:{control:!1,description:"Content to render. If it throws while rendering, `fallback` is shown instead.",type:{name:`other`,value:`ReactNode`,required:!0},table:{type:{summary:`ReactNode`}}},fallback:{control:`text`,description:`The fallback UI to display when an error is caught. This can be a React node or a function that receives the error and a reset function as arguments.`},resetKeys:{control:!1,description:`An array of values that, when changed, will reset the error boundary's state.`},onError:{action:`error captured`,description:`Callback function that is called when an error is caught. It receives the error and additional info as arguments.`},onReset:{action:`reset triggered`,description:`Callback function that is called when the error boundary is reset.`}}}),_=({shouldThrow:e})=>{if(e)throw Error(`Something went wrong in the component!`);return(0,h.jsx)(u,{as:`div`,$size:`3`,$mt:`4`,children:`Everything is working fine!`})},v=()=>{let[e,t]=(0,m.useState)(0);if(e>3)throw Error(`Count cannot be greater than 3!`);return(0,h.jsxs)(`div`,{children:[(0,h.jsxs)(`p`,{children:[`Count: `,e]}),(0,h.jsx)(o,{onPress:()=>t(e+1),children:`Increment`})]})},y=g.story({render:function(e){let[t,n]=(0,m.useState)(!1);return(0,h.jsxs)(`div`,{children:[(0,h.jsx)(o,{onPress:()=>n(!t),variant:t?`success`:`error`,children:t?`Fix Component`:`Break Component`}),(0,h.jsx)(f,{resetKeys:[t],onError:e.onError,onReset:e.onReset,fallback:e.fallback??(0,h.jsx)(c,{children:`Oops! Something went wrong. Please try refreshing the page.`}),children:(0,h.jsx)(_,{shouldThrow:t})})]})},parameters:{docs:{source:{code:`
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
`}}}}),b=g.story({argTypes:{fallback:{control:!1}},render:function(e){let[t,n]=(0,m.useState)(!1);return(0,h.jsxs)(`div`,{children:[(0,h.jsx)(o,{onPress:()=>n(!t),variant:t?`success`:`error`,children:t?`Fix Component`:`Break Component`}),(0,h.jsx)(f,{fallback:(e,t)=>(0,h.jsxs)(c,{children:[(0,h.jsx)(`strong`,{children:`Error:`}),` `,e.message,(0,h.jsx)(`br`,{}),(0,h.jsx)(o,{onPress:()=>{n(!1),t()},variant:`inverted`,style:{marginTop:`8px`},children:`Try Again`})]}),resetKeys:[t],onError:e.onError,onReset:e.onReset,children:(0,h.jsx)(_,{shouldThrow:t})})]})},parameters:{docs:{source:{code:`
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
`}}}}),x=g.story({render:function(e){let[t,n]=(0,m.useState)(0),[r,i]=(0,m.useState)(`user1`);return(0,h.jsxs)(`div`,{children:[(0,h.jsxs)(`div`,{style:{marginBottom:`16px`},children:[(0,h.jsxs)(`p`,{children:[`Reset key: `,t,` | User ID: `,r]}),(0,h.jsxs)(`div`,{style:{display:`flex`,gap:`8px`},children:[(0,h.jsx)(o,{onPress:()=>n(t+1),children:`Change Reset Key`}),(0,h.jsx)(o,{onPress:()=>i(r===`user1`?`user2`:`user1`),children:`Change User ID`})]}),(0,h.jsx)(`p`,{style:{fontSize:`12px`,color:`#666`},children:`Changing either value will reset the error boundary`})]}),(0,h.jsx)(f,{fallback:e.fallback??(0,h.jsx)(c,{children:`Component crashed! Change the reset key or user ID above to recover.`}),resetKeys:[t,r],onError:e.onError,onReset:e.onReset,children:(0,h.jsx)(v,{})})]})},parameters:{docs:{source:{code:`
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
`}}}}),S=g.story({argTypes:{fallback:{control:!1}},render:function(e){let[t,n]=(0,m.useState)(!1),[r,i]=(0,m.useState)(!1);return(0,h.jsxs)(`div`,{children:[(0,h.jsxs)(`div`,{style:{display:`flex`,gap:`8px`,marginBottom:`16px`},children:[(0,h.jsxs)(o,{onPress:()=>n(!t),variant:t?`success`:`error`,children:[t?`Fix`:`Break`,` Outer Component`]}),(0,h.jsxs)(o,{onPress:()=>i(!r),variant:r?`success`:`error`,children:[r?`Fix`:`Break`,` Inner Component`]})]}),(0,h.jsx)(f,{resetKeys:[t],onError:e.onError,onReset:e.onReset,fallback:(0,h.jsx)(c,{children:`Outer error boundary caught an error!`}),children:(0,h.jsxs)(`div`,{style:{padding:`16px`,border:`2px solid blue`,margin:`8px`},children:[(0,h.jsx)(u,{as:`div`,$weight:`bold`,children:`Outer Component`}),(0,h.jsx)(_,{shouldThrow:t}),(0,h.jsx)(f,{fallback:(0,h.jsx)(c,{children:`Inner error boundary caught an error!`}),resetKeys:[r],children:(0,h.jsxs)(`div`,{style:{padding:`16px`,border:`2px solid green`,margin:`8px`},children:[(0,h.jsx)(u,{as:`div`,$weight:`bold`,children:`Inner Component`}),(0,h.jsx)(_,{shouldThrow:r})]})})]})})]})},parameters:{docs:{source:{code:`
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
`}}}}),C=[`WithStaticFallback`,`WithFunctionFallback`,`WithResetKeys`,`NestedErrorBoundaries`],y.input.parameters={...y.input.parameters,docs:{...y.input.parameters?.docs,source:{originalSource:`meta.story({
  render: function Render(args) {
    const [shouldThrow, setShouldThrow] = useState(false);

    return (
      <div>
        <Button
          onPress={() => setShouldThrow(!shouldThrow)}
          variant={shouldThrow ? "success" : "error"}
        >
          {shouldThrow ? "Fix Component" : "Break Component"}
        </Button>

        <ErrorBoundary
          resetKeys={[shouldThrow]}
          onError={args.onError}
          onReset={args.onReset}
          fallback={
            args.fallback ?? (
              <ErrorBanner>
                Oops! Something went wrong. Please try refreshing the page.
              </ErrorBanner>
            )
          }
        >
          <BuggyComponent shouldThrow={shouldThrow} />
        </ErrorBoundary>
      </div>
    );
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
\`,
      },
    },
  },
})`,...y.input.parameters?.docs?.source}}},b.input.parameters={...b.input.parameters,docs:{...b.input.parameters?.docs,source:{originalSource:`meta.story({
  argTypes: {
    fallback: { control: false },
  },
  render: function Render(args) {
    const [shouldThrow, setShouldThrow] = useState(false);

    return (
      <div>
        <Button
          onPress={() => setShouldThrow(!shouldThrow)}
          variant={shouldThrow ? "success" : "error"}
        >
          {shouldThrow ? "Fix Component" : "Break Component"}
        </Button>

        <ErrorBoundary
          fallback={(error, reset) => (
            <ErrorBanner>
              <strong>Error:</strong> {error.message}
              <br />
              <Button
                onPress={() => {
                  setShouldThrow(false);
                  reset();
                }}
                variant="inverted"
                style={{ marginTop: "8px" }}
              >
                Try Again
              </Button>
            </ErrorBanner>
          )}
          resetKeys={[shouldThrow]}
          onError={args.onError}
          onReset={args.onReset}
        >
          <BuggyComponent shouldThrow={shouldThrow} />
        </ErrorBoundary>
      </div>
    );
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
\`,
      },
    },
  },
})`,...b.input.parameters?.docs?.source}}},x.input.parameters={...x.input.parameters,docs:{...x.input.parameters?.docs,source:{originalSource:`meta.story({
  render: function Render(args) {
    const [resetKey, setResetKey] = useState(0);
    const [userId, setUserId] = useState("user1");

    return (
      <div>
        <div style={{ marginBottom: "16px" }}>
          <p>
            Reset key: {resetKey} | User ID: {userId}
          </p>
          <div style={{ display: "flex", gap: "8px" }}>
            <Button onPress={() => setResetKey(resetKey + 1)}>
              Change Reset Key
            </Button>
            <Button
              onPress={() => setUserId(userId === "user1" ? "user2" : "user1")}
            >
              Change User ID
            </Button>
          </div>
          <p style={{ fontSize: "12px", color: "#666" }}>
            Changing either value will reset the error boundary
          </p>
        </div>

        <ErrorBoundary
          fallback={
            args.fallback ?? (
              <ErrorBanner>
                Component crashed! Change the reset key or user ID above to
                recover.
              </ErrorBanner>
            )
          }
          resetKeys={[resetKey, userId]}
          onError={args.onError}
          onReset={args.onReset}
        >
          <BuggyCounter />
        </ErrorBoundary>
      </div>
    );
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
\`,
      },
    },
  },
})`,...x.input.parameters?.docs?.source}}},S.input.parameters={...S.input.parameters,docs:{...S.input.parameters?.docs,source:{originalSource:`meta.story({
  argTypes: {
    fallback: { control: false },
  },
  render: function Render(args) {
    const [outerError, setOuterError] = useState(false);
    const [innerError, setInnerError] = useState(false);

    return (
      <div>
        <div style={{ display: "flex", gap: "8px", marginBottom: "16px" }}>
          <Button
            onPress={() => setOuterError(!outerError)}
            variant={outerError ? "success" : "error"}
          >
            {outerError ? "Fix" : "Break"} Outer Component
          </Button>
          <Button
            onPress={() => setInnerError(!innerError)}
            variant={innerError ? "success" : "error"}
          >
            {innerError ? "Fix" : "Break"} Inner Component
          </Button>
        </div>

        <ErrorBoundary
          resetKeys={[outerError]}
          onError={args.onError}
          onReset={args.onReset}
          fallback={
            <ErrorBanner>Outer error boundary caught an error!</ErrorBanner>
          }
        >
          <div
            style={{ padding: "16px", border: "2px solid blue", margin: "8px" }}
          >
            <Text as="div" $weight="bold">
              Outer Component
            </Text>
            <BuggyComponent shouldThrow={outerError} />

            <ErrorBoundary
              fallback={
                <ErrorBanner>Inner error boundary caught an error!</ErrorBanner>
              }
              resetKeys={[innerError]}
            >
              <div
                style={{
                  padding: "16px",
                  border: "2px solid green",
                  margin: "8px",
                }}
              >
                <Text as="div" $weight="bold">
                  Inner Component
                </Text>
                <BuggyComponent shouldThrow={innerError} />
              </div>
            </ErrorBoundary>
          </div>
        </ErrorBoundary>
      </div>
    );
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
\`,
      },
    },
  },
})`,...S.input.parameters?.docs?.source}}}})))()}w();export{S as NestedErrorBoundaries,b as WithFunctionFallback,x as WithResetKeys,y as WithStaticFallback,C as __namedExportsOrder};