import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{Bt as n,Ct as r,P as i,S as a,Vt as o,X as s,Y as c,n as l,r as u,zt as d}from"./iframe-okUocIUP.js";import{c as ee,i as f,l as p,n as m,r as h,t as g}from"./useObjectRef-COp8M_T1.js";import{i as _,n as te,r as ne,t as re}from"./utils-BigGVMgi.js";import{n as ie,t as ae}from"./filterDOMProps-PICRmxyX.js";import{_ as oe,f as se}from"./usePress-c4-rNnL1.js";import{n as ce,t as le}from"./useLabels-KNo6auNI.js";import{f as ue,i as de,l as fe,n as pe,p as me,r as he,t as ge,u as _e}from"./useSelectableItem-CVzvSXwa.js";import{n as ve,r as v}from"./useRenderProps-0glOG9fM.js";import{n as y,t as ye}from"./mixins-BFRkMRSx.js";import{n as b}from"./displayName-0Awchjqj.js";import{n as be,t as xe}from"./context-CbEunKlA.js";import{i as Se,n as Ce}from"./useFocusable-BRwRnLVb.js";import{n as we,t as Te}from"./useHasTabbableChild-BUCUHMVK.js";import{a as Ee,n as De}from"./Collection-BKq7I9QH.js";import{n as Oe,t as ke}from"./useCollectionRenderer-iL0oOt_v.js";import{n as Ae,t as je}from"./useSingleSelectListState-Bdo1gjYO.js";import{i as Me,t as Ne}from"./Hidden-acqI715i.js";import{n as Pe,t as x}from"./Provider-Divd6Ebu.js";import{n as Fe,t as S}from"./Text.component-CXH5BUy1.js";import{C as Ie,v as Le}from"./helpers-BK-3Suyw.js";function Re(e){let t=je({...e,suppressTextValueWarning:!0,defaultSelectedKey:e.defaultSelectedKey??ze(e.collection,e.disabledKeys?new Set(e.disabledKeys):new Set)??void 0}),{selectionManager:n,collection:r,selectedKey:i}=t,a=(0,C.useRef)(i);return(0,C.useEffect)(()=>{let o=i;e.selectedKey==null&&(n.isEmpty||o==null||!r.getItem(o))&&(o=ze(r,t.disabledKeys),o!=null&&n.setSelectedKeys([o])),(o!=null&&n.focusedKey==null||!n.isFocused&&o!==a.current)&&n.setFocusedKey(o),a.current=o}),{...t,isDisabled:e.isDisabled||!1}}function ze(e,t){let n=null;if(e){var r,i;for(n=e.getFirstKey();n!=null&&(t.has(n)||(r=e.getItem(n))!=null&&r.props?.isDisabled)&&n!==e.getLastKey();)n=e.getKeyAfter(n);n!=null&&(t.has(n)||(i=e.getItem(n))!=null&&i.props?.isDisabled)&&n===e.getLastKey()&&(n=e.getFirstKey())}return n}var C;function w(){return(w=e((()=>{Ae(),C=d()})))()}function T(e,t,n){return e?(typeof t==`string`&&(t=t.replace(/\s+/g,``)),`${E.get(e)}-${n}-${t}`):``}var E;function D(){return(D=e((()=>{E=new WeakMap})))()}function Be(e,t,n){let{key:r,isDisabled:i,shouldSelectOnPressUp:a}=e,{selectionManager:o,selectedKey:s}=t,c=r===s,l=i||t.isDisabled||t.selectionManager.isDisabled(r),{itemProps:u,isPressed:d}=ge({selectionManager:o,key:r,ref:n,isDisabled:l,shouldSelectOnPressUp:a,linkBehavior:`selection`}),ee=T(t,r,`tab`),f=T(t,r,`tabpanel`),{tabIndex:p}=u,m=t.collection.getItem(r),g=ae(m?.props,{labelable:!0});delete g.id;let _=se(m?.props),{focusableProps:te}=Ce({isDisabled:l},n);return{tabProps:h(g,te,_,u,{id:ee,"aria-selected":c,"aria-disabled":l||void 0,"aria-controls":c?f:void 0,tabIndex:l?void 0:p,role:`tab`}),isSelected:c,isDisabled:l,isPressed:d}}function Ve(){return(Ve=e((()=>{D(),ie(),oe(),f(),Se(),pe()})))()}function He(e,t,n){let r=Te(n)?void 0:0,i=T(t,e.id??t?.selectedKey,`tabpanel`),a=le({...e,id:i,"aria-labelledby":T(t,t?.selectedKey,`tab`)});return{tabPanelProps:h(a,{tabIndex:r,role:`tabpanel`,"aria-describedby":e[`aria-describedby`],"aria-details":e[`aria-details`]})}}function O(){return(O=e((()=>{D(),ce(),f(),we()})))()}var k;function A(){return(A=e((()=>{k=class{getKeyLeftOf(e){return this.flipDirection?this.getNextKey(e):this.getPreviousKey(e)}getKeyRightOf(e){return this.flipDirection?this.getPreviousKey(e):this.getNextKey(e)}isDisabled(e){var t;return this.disabledKeys.has(e)||!!((t=this.collection.getItem(e))!=null&&t.props?.isDisabled)}getFirstKey(){let e=this.collection.getFirstKey();return e!=null&&this.isDisabled(e)&&(e=this.getNextKey(e)),e}getLastKey(){let e=this.collection.getLastKey();return e!=null&&this.isDisabled(e)&&(e=this.getPreviousKey(e)),e}getKeyAbove(e){return this.tabDirection?null:this.getPreviousKey(e)}getKeyBelow(e){return this.tabDirection?null:this.getNextKey(e)}getNextKey(e){do e=this.collection.getKeyAfter(e),e??=this.collection.getFirstKey();while(this.isDisabled(e));return e}getPreviousKey(e){do e=this.collection.getKeyBefore(e),e??=this.collection.getLastKey();while(this.isDisabled(e));return e}constructor(e,t,n,r=new Set){this.collection=e,this.flipDirection=t===`rtl`&&n===`horizontal`,this.disabledKeys=r,this.tabDirection=n===`horizontal`}}})))()}function Ue(e,t,n){let{orientation:r=`horizontal`,keyboardActivation:i=`automatic`}=e,{collection:a,selectionManager:o,disabledKeys:s}=t,{direction:c}=xe(),l=(0,j.useMemo)(()=>new k(a,c,r,s),[a,s,r,c]),{collectionProps:u}=he({ref:n,selectionManager:o,keyboardDelegate:l,selectOnFocus:i===`automatic`,disallowEmptySelection:!0,scrollRef:n,linkBehavior:`selection`}),d=ee();E.set(t,d);let f=le({...e,id:d});return{tabListProps:{...h(u,f),role:`tablist`,"aria-orientation":r,tabIndex:void 0}}}var j;function M(){return(M=e((()=>{D(),A(),p(),ce(),f(),be(),j=d(),de()})))()}var N,P,F,I;function L(){return(L=e((()=>{N=d(),te(),P=re(),F=re(),I=(0,N.createContext)(null)})))()}var R,z,We,B,V,Ge;function Ke(){return(Ke=e((()=>{s(),ye(),R=c.div`
  margin-bottom: calc(var(--tab-border-width) * -1);
  display: flex;
  justify-content: space-between;
`,z=c.div`
  display: flex;
  align-items: center;
  gap: 2px;
`,c.div`
  display: flex;
  align-items: center;
  gap: 8px;
`,We=c.div`
  font-size: 1.4rem;
`,B=c.div`
  ${y.Regular}
  --tab-bg-clr: var(--background-clr-subtle);

  display: inline-block;
  padding: var(--tab-padding-vert) var(--tab-padding-hori);
  background-color: var(--tab-bg-clr);
  border-radius: var(--tab-radius) var(--tab-radius) 0 0;
  border: 0 solid;
  border-color: var(--tab-border-clr);
  position: relative;
  font-size: 1.6rem;
  text-decoration: none;
  color: var(--tab-text-clr);

  &:hover {
    --tab-text-clr: var(--text-clr);
    --tab-border-clr: var(--border-clr);
    --tab-bg-clr: var(--background-clr-subtle-hover);
    cursor: pointer;
  }

  &:focus-visible {
    outline: var(--outline);
    outline-offset: -1px;
  }

  &[aria-disabled="true"] {
    --tab-bg-clr: var(--background-clr-disabled);
    --tab-border-clr: transparent;

    &:hover {
      cursor: not-allowed;
    }
  }
`,V=c.div`
  position: relative;
  z-index: 2;
  background-color: var(--tab-bg-clr);
  border-top: var(--border);
  min-height: 4px;

  &:focus {
    outline: none;
  }
  &:focus-visible {
    outline: var(--outline);
    outline-offset: -2px;
  }
`,Ge=c.div`
  &.aje-tabs--default {
    ${B}[aria-selected="true"] {
      --tab-bg-clr: var(--background-clr);
      --tab-text-clr: var(--text-clr);

      border: var(--border);

      &::after {
        content: "";
        position: absolute;
        height: calc(var(--tab-border-width) + 2px);
        bottom: -1px;
        left: 0;
        right: 0;
        background-color: var(--tab-bg-clr);
        z-index: 3;
      }
    }
  }

  /* The whole component is a Card surface, with the tabs across its top */
  &.aje-tabs--card {
    --tab-text-clr: var(--text-clr-secondary);

    background-color: var(--card-bg-clr);
    color: var(--card-text-clr);
    border: var(--card-border);
    border-radius: var(--card-radius);
    box-shadow: var(--card-shadow);

    ${R} {
      margin-bottom: 0;
      padding: 0 var(--card-padding);
      border-bottom: var(--card-border);
    }

    ${z} {
      gap: var(--space-1);
    }

    ${V} {
      background-color: transparent;
      border-top: none;
      padding: var(--card-padding);
      border-radius: 0 0 var(--card-radius) var(--card-radius);
    }

    ${B} {
      ${y.Bold}
      display: inline-flex;
      align-items: center;
      min-height: 4.4rem;
      padding: 0 var(--space-3);
      font-size: 1.6rem;
      color: var(--tab-text-clr);
      background: none;
      border: none;
      border-radius: 0;
      /* Underline, drawn inside so it sits on the divider below the tabs */
      box-shadow: inset 0 -2px 0 transparent;
      transition:
        color 100ms ease,
        box-shadow 100ms ease;

      &:hover {
        color: var(--text-clr);
        box-shadow: inset 0 -2px 0 var(--border-clr);
      }

      &[aria-selected="true"] {
        color: var(--text-clr);
        box-shadow: inset 0 -2px 0 var(--accent-clr);
      }

      &[aria-disabled="true"] {
        color: var(--text-clr-disabled);
        box-shadow: none;
        cursor: not-allowed;
      }
    }
  }

  &.aje-tabs--toggle {
    ${z} {
      display: flex;
      align-items: center;
      border: 1px solid var(--tab-border-clr);
      background-color: var(--background-clr);
      border-radius: var(--tab-radius);
      padding: 0.4rem;
    }

    ${V} {
      border-top: 0px solid transparent;
      padding: 0px;
      border-radius: 0 var(--tab-radius) var(--tab-radius) var(--tab-radius);
    }

    ${B} {
      ${y.Bold}
      background: none;
      border: none;
      font-size: 1.4rem;
      color: var(--tab-text-clr);
      background: none;
      min-height: 3.2rem;
      padding: 0.6rem 1.6rem;
      border-radius: 0.3rem;
      display: inline-flex;
      align-items: center;
      transition: background-color 100ms ease;

      &[aria-selected="true"] {
        background-color: var(--background-clr-subtle);
        color: var(--text-clr);

        &:hover {
          background-color: var(--background-clr-subtle);
        }
      }

      &:hover {
        background-color: var(--background-clr-hover);
        color: var(--text-clr);
        cursor: pointer;
      }
    }

    ${We} {
      padding: 0.6rem 1.6rem;
      border-radius: 0.5rem;
      background-color: var(--background-clr);
      min-height: 4rem;
      display: flex;
      align-items: center;
    }
  }
`})))()}function qe(e){let{tabsRef:t,id:n}=e,r=Re({...e,children:void 0}),i=v({componentClassName:`aje-tabs`,...e,variant:e.variant||`default`});return(0,U.jsx)(Ge,{...i,id:n,ref:t,children:(0,U.jsx)(x,{values:[[I.Provider,r],[De.Provider,{render:Xe}]],children:e.children})})}function Je(e){return(0,H.useContext)(I)?(0,U.jsx)(Ye,{...e}):(0,U.jsx)(ue,{...e})}function Ye(e){let t=(0,H.useContext)(I),n=(0,H.useRef)(null),{tabListProps:r}=Ue(e,t,n),{CollectionRenderer:i}=Oe();return(0,U.jsx)(R,{...r,ref:n,children:(0,U.jsx)(z,{children:(0,U.jsx)(i,{collection:t.collection})})})}function Xe(e,t,n){[e,t]=_(F,e,t);let r=(0,H.useContext)(I),{key:i}=n,{tabProps:a}=Be({key:i},r,t),o=v({componentClassName:`aje-tabs__tab`,...e,values:{isSelected:r.selectedKey===i,isFocused:!1,isFocusVisible:!1},selectors:{"data-selected":r.selectedKey===i}}),s=e.href?`a`:`div`;return(0,U.jsx)(B,{as:s,...a,...o,ref:t,children:o.children})}function Ze(e,t){let n=(0,H.useContext)(I),r=g(t),{tabPanelProps:i}=He(e,n,r);return n?.selectedKey===e.id?(0,U.jsx)(V,{...i,ref:r,children:(0,U.jsx)(x,{values:[[P.Provider,{}],[I.Provider,null]],children:e.children})}):null}var H,U,W,G,K;function Qe(){return(Qe=e((()=>{H=t(d(),1),Ve(),M(),O(),w(),me(),Me(),m(),ne(),ve(),ke(),Pe(),Ee(),L(),Ke(),U=r(),W=(0,H.forwardRef)(function(e,t){return[e,t]=_(P,e,t),(0,U.jsx)(_e,{content:e.children,children:n=>(0,U.jsx)(qe,{...e,collection:n,tabsRef:t})})}),b(W,`Tabs`),b(Je,`Tabs.List`),W.List=Je,G=fe(`item`,Xe),b(G,`Tabs.Tab`),W.Tab=G,K=Ne(Ze),b(K,`Tabs.Panel`),W.Panel=K})))()}var q,$e,J,Y,X,Z,Q,et;function $(){return($=e((()=>{n(),l(),a(),Ie(),Fe(),Qe(),q=r(),o(),{fn:$e}=__STORYBOOK_MODULE_TEST__,J=u.meta({title:`Navigation/Tabs`,component:W,subcomponents:{"Tabs.List":W.List,"Tabs.Tab":W.Tab,"Tabs.Panel":W.Panel},args:{children:void 0},parameters:{cssprops:{tab:i}},argTypes:{...Le,variant:{control:`select`,options:[`default`,`card`,`toggle`],table:{defaultValue:{summary:`"default"`}}},selectedKey:{control:`select`,options:[`tab1`,`tab2`,`tab3`],description:`The key of the selected tab in a controlled component.`},defaultSelectedKey:{control:`select`,options:[`tab1`,`tab2`,`tab3`],description:`The key of the selected tab in an uncontrolled component.`},children:{control:!1,description:"A `Tabs.List` followed by one `Tabs.Panel` per tab, matched by `id`."},disabledKeys:{control:`select`,options:[`None`,`Tab 1`,`Tab 2`,`All Tabs`],mapping:{None:[],"Tab 1":[`tab1`],"Tab 2":[`tab2`],"All Tabs":[`tab1`,`tab2`,`tab3`]}},onSelectionChange:{table:{category:`Events`}},tabsRef:{table:{disable:!0}},collection:{table:{disable:!0}}}}),Y=J.story({render:e=>(0,q.jsxs)(W,{...e,children:[(0,q.jsxs)(W.List,{children:[(0,q.jsx)(W.Tab,{id:`tab1`,children:`Tab One`}),(0,q.jsx)(W.Tab,{id:`tab2`,children:`Tab Two`}),(0,q.jsx)(W.Tab,{id:`tab3`,children:`Tab Three`})]}),(0,q.jsx)(W.Panel,{id:`tab1`,children:(0,q.jsx)(S,{$size:`3`,children:`Tab One Content`})}),(0,q.jsx)(W.Panel,{id:`tab2`,children:(0,q.jsx)(S,{$size:`3`,children:`Tab Two Content`})}),(0,q.jsx)(W.Panel,{id:`tab3`,children:(0,q.jsx)(S,{$size:`3`,children:`Tab Three Content`})})]}),args:{onSelectionChange:$e()}}),X=J.story({...Y.input,args:{...Y.input.args,variant:`card`}}),Z=J.story({...Y.input,args:{...Y.input.args,variant:`toggle`}}),Q=J.story({...Y.input,args:{...Y.input.args,disabledKeys:[`tab2`]}}),et=[`Primary`,`Cards`,`Toggle`,`DisabledTab`],Y.input.parameters={...Y.input.parameters,docs:{...Y.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => (
    <Tabs {...args}>
      <Tabs.List>
        <Tabs.Tab id="tab1">Tab One</Tabs.Tab>
        <Tabs.Tab id="tab2">Tab Two</Tabs.Tab>
        <Tabs.Tab id="tab3">Tab Three</Tabs.Tab>
      </Tabs.List>
      <Tabs.Panel id="tab1">
        <Text $size="3">Tab One Content</Text>
      </Tabs.Panel>
      <Tabs.Panel id="tab2">
        <Text $size="3">Tab Two Content</Text>
      </Tabs.Panel>
      <Tabs.Panel id="tab3">
        <Text $size="3">Tab Three Content</Text>
      </Tabs.Panel>
    </Tabs>
  ),
  args: {
    onSelectionChange: fn(),
  },
})`,...Y.input.parameters?.docs?.source}}},X.input.parameters={...X.input.parameters,docs:{...X.input.parameters?.docs,source:{originalSource:`meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    variant: "card",
  },
})`,...X.input.parameters?.docs?.source}}},Z.input.parameters={...Z.input.parameters,docs:{...Z.input.parameters?.docs,source:{originalSource:`meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    variant: "toggle",
  },
})`,...Z.input.parameters?.docs?.source}}},Q.input.parameters={...Q.input.parameters,docs:{...Q.input.parameters?.docs,source:{originalSource:`meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    disabledKeys: ["tab2"],
  },
})`,...Q.input.parameters?.docs?.source}}}})))()}$();export{X as Cards,Q as DisabledTab,Y as Primary,Z as Toggle,et as __namedExportsOrder};