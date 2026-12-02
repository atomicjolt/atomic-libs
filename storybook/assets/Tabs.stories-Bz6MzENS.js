import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{M as n,N as r,f as i,kt as a,lt as o,w as s}from"./iframe-sb4HCJml.js";import{c,i as l,l as u,n as d,r as f,t as p}from"./useObjectRef-CPg0FDX0.js";import{i as m,n as ee}from"./useFocusable-DA_BfGf2.js";import{i as h,n as g,r as _,t as v}from"./utils-BtBvqRAq.js";import{n as te,t as ne}from"./filterDOMProps-PICRmxyX.js";import{_ as re,f as ie}from"./usePress-C0AibxAY.js";import{n as y,t as b}from"./useLabels-QVHpUAte.js";import{i as ae,n as oe,r as se,t as ce}from"./useSelectableItem-DJKNZmqn.js";import{n as le,r as ue}from"./useRenderProps-Bf7eB0ye.js";import{n as x,t as de}from"./mixins-BtuNUNEi.js";import{n as S}from"./displayName-0Awchjqj.js";import{n as fe,t as pe}from"./context-vBXUBJlq.js";import{n as me,t as he}from"./useHasTabbableChild-iw9rRVdk.js";import{a as ge,d as _e,l as ve,n as ye,o as be,p as xe,s as Se,u as Ce}from"./Collection-BiN1zyMF.js";import{n as we,t as Te}from"./useCollectionRenderer-Cv5hnRnp.js";import{n as Ee,t as De}from"./useSingleSelectListState-DdOYYOrQ.js";import{n as Oe,t as C}from"./Provider-CeIxmZCE.js";import{n as ke,t as w}from"./Text.component-D29pektz.js";import{w as Ae,y as je}from"./helpers-BGzvtJ43.js";function Me(e){let t=De({...e,suppressTextValueWarning:!0,defaultSelectedKey:e.defaultSelectedKey??T(e.collection,e.disabledKeys?new Set(e.disabledKeys):new Set)??void 0}),{selectionManager:n,collection:r,selectedKey:i}=t,a=(0,E.useRef)(i);return(0,E.useEffect)(()=>{let o=i;e.selectedKey==null&&(n.isEmpty||o==null||!r.getItem(o))&&(o=T(r,t.disabledKeys),o!=null&&n.setSelectedKeys([o])),(o!=null&&n.focusedKey==null||!n.isFocused&&o!==a.current)&&n.setFocusedKey(o),a.current=o}),{...t,isDisabled:e.isDisabled||!1}}function T(e,t){let n=null;if(e){var r,i;for(n=e.getFirstKey();n!=null&&(t.has(n)||(r=e.getItem(n))!=null&&r.props?.isDisabled)&&n!==e.getLastKey();)n=e.getKeyAfter(n);n!=null&&(t.has(n)||(i=e.getItem(n))!=null&&i.props?.isDisabled)&&n===e.getLastKey()&&(n=e.getFirstKey())}return n}var E;function D(){return(D=e((()=>{Ee(),E=a()})))()}function O(e,t,n){return e?(typeof t==`string`&&(t=t.replace(/\s+/g,``)),`${k.get(e)}-${n}-${t}`):``}var k;function A(){return(A=e((()=>{k=new WeakMap})))()}function Ne(e,t,n){let{key:r,isDisabled:i,shouldSelectOnPressUp:a}=e,{selectionManager:o,selectedKey:s}=t,c=r===s,l=i||t.isDisabled||t.selectionManager.isDisabled(r),{itemProps:u,isPressed:d}=ce({selectionManager:o,key:r,ref:n,isDisabled:l,shouldSelectOnPressUp:a,linkBehavior:`selection`}),p=O(t,r,`tab`),m=O(t,r,`tabpanel`),{tabIndex:h}=u,g=t.collection.getItem(r),_=ne(g?.props,{labelable:!0});delete _.id;let v=ie(g?.props),{focusableProps:te}=ee({isDisabled:l},n);return{tabProps:f(_,te,v,u,{id:p,"aria-selected":c,"aria-disabled":l||void 0,"aria-controls":c?m:void 0,tabIndex:l?void 0:h,role:`tab`}),isSelected:c,isDisabled:l,isPressed:d}}function j(){return(j=e((()=>{A(),te(),re(),l(),m(),oe()})))()}function Pe(e,t,n){let r=he(n)?void 0:0,i=O(t,e.id??t?.selectedKey,`tabpanel`),a=b({...e,id:i,"aria-labelledby":O(t,t?.selectedKey,`tab`)});return{tabPanelProps:f(a,{tabIndex:r,role:`tabpanel`,"aria-describedby":e[`aria-describedby`],"aria-details":e[`aria-details`]})}}function M(){return(M=e((()=>{A(),y(),l(),me()})))()}var N;function P(){return(P=e((()=>{N=class{getKeyLeftOf(e){return this.flipDirection?this.getNextKey(e):this.getPreviousKey(e)}getKeyRightOf(e){return this.flipDirection?this.getPreviousKey(e):this.getNextKey(e)}isDisabled(e){var t;return this.disabledKeys.has(e)||!!((t=this.collection.getItem(e))!=null&&t.props?.isDisabled)}getFirstKey(){let e=this.collection.getFirstKey();return e!=null&&this.isDisabled(e)&&(e=this.getNextKey(e)),e}getLastKey(){let e=this.collection.getLastKey();return e!=null&&this.isDisabled(e)&&(e=this.getPreviousKey(e)),e}getKeyAbove(e){return this.tabDirection?null:this.getPreviousKey(e)}getKeyBelow(e){return this.tabDirection?null:this.getNextKey(e)}getNextKey(e){do e=this.collection.getKeyAfter(e),e??=this.collection.getFirstKey();while(this.isDisabled(e));return e}getPreviousKey(e){do e=this.collection.getKeyBefore(e),e??=this.collection.getLastKey();while(this.isDisabled(e));return e}constructor(e,t,n,r=new Set){this.collection=e,this.flipDirection=t===`rtl`&&n===`horizontal`,this.disabledKeys=r,this.tabDirection=n===`horizontal`}}})))()}function Fe(e,t,n){let{orientation:r=`horizontal`,keyboardActivation:i=`automatic`}=e,{collection:a,selectionManager:o,disabledKeys:s}=t,{direction:l}=pe(),u=(0,Ie.useMemo)(()=>new N(a,l,r,s),[a,s,r,l]),{collectionProps:d}=se({ref:n,selectionManager:o,keyboardDelegate:u,selectOnFocus:i===`automatic`,disallowEmptySelection:!0,scrollRef:n,linkBehavior:`selection`}),p=c();k.set(t,p);let m=b({...e,id:p});return{tabListProps:{...f(d,m),role:`tablist`,"aria-orientation":r,tabIndex:void 0}}}var Ie;function F(){return(F=e((()=>{A(),P(),u(),y(),l(),fe(),Ie=a(),ae()})))()}var Le,I,Re,L;function ze(){return(ze=e((()=>{Le=a(),g(),I=v(),Re=v(),L=(0,Le.createContext)(null)})))()}var Be,R,Ve,z,B,He;function Ue(){return(Ue=e((()=>{r(),de(),Be=n.div`
  margin-bottom: calc(var(--tab-border-width) * -1);
  display: flex;
  justify-content: space-between;
`,R=n.div`
  display: flex;
  align-items: center;
  gap: 2px;
`,n.div`
  display: flex;
  align-items: center;
  gap: 8px;
`,Ve=n.div`
  font-size: 1.4rem;
`,z=n.div`
  ${x.Regular}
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
`,B=n.div`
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
`,He=n.div`
  &.aje-tabs--default {
    ${z}[aria-selected="true"] {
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

  &.aje-tabs--card {
    --tab-radius: var(--card-radius);
    --tab-bg-clr: var(--card-bg-clr);
    --tab-padding-vert: var(--card-padding);
    --tab-padding-hori: var(--card-padding);
    --tab-radius: var(--card-radius);
    --tab-text-clr: var(--card-text-clr);

    ${B} {
      border-top: 0px solid transparent;
      padding: var(--tab-padding-vert) var(--tab-padding-hori);
      border-radius: 0 var(--tab-radius) var(--tab-radius) var(--tab-radius);
    }

    ${z} {
      ${x.Bold}
      border: none;
      font-size: 1.6rem;
      color: var(--tab-text-clr);
      background: none;
      min-height: 4rem;
      padding: 0.8rem 1.6rem;
      border-radius: var(--tab-radius) var(--tab-radius) 0 0;
      display: inline-flex;
      align-items: center;
      transition: background-color 100ms ease;

      &[aria-selected="true"] {
        background-color: var(--background-clr-subtle);
        color: $text;

        &:hover {
          background-color: var(--background-clr-subtle);
        }

        &::after {
          display: none;
        }
      }

      &:hover {
        background-color: var(--background-clr-hover);
        color: $text;
        cursor: pointer;
      }

      &[aria-disabled="true"] {
        color: var(--text-clr-disabled);
        cursor: not-allowed;

        &:hover {
          background-color: transparent;
        }
      }
    }
  }

  &.aje-tabs--toggle {
    ${R} {
      display: flex;
      align-items: center;
      border: 1px solid var(--tab-border-clr);
      background-color: var(--background-clr);
      border-radius: var(--tab-radius);
      padding: 0.4rem;
    }

    ${B} {
      border-top: 0px solid transparent;
      padding: 0px;
      border-radius: 0 var(--tab-radius) var(--tab-radius) var(--tab-radius);
    }

    ${z} {
      ${x.Bold}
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

    ${Ve} {
      padding: 0.6rem 1.6rem;
      border-radius: 0.5rem;
      background-color: var(--background-clr);
      min-height: 4rem;
      display: flex;
      align-items: center;
    }
  }
`})))()}function V(e){let{tabsRef:t,id:n}=e,r=Me({...e,children:void 0}),i=ue({componentClassName:`aje-tabs`,...e,variant:e.variant||`default`});return(0,U.jsx)(He,{...i,id:n,ref:t,children:(0,U.jsx)(C,{values:[[L.Provider,r],[ye.Provider,{render:Ke}]],children:e.children})})}function We(e){return(0,H.useContext)(L)?(0,U.jsx)(Ge,{...e}):(0,U.jsx)(ve,{...e})}function Ge(e){let t=(0,H.useContext)(L),n=(0,H.useRef)(null),{tabListProps:r}=Fe(e,t,n),{CollectionRenderer:i}=we();return(0,U.jsx)(Be,{...r,ref:n,children:(0,U.jsx)(R,{children:(0,U.jsx)(i,{collection:t.collection})})})}function Ke(e,t,n){[e,t]=h(Re,e,t);let r=(0,H.useContext)(L),{key:i}=n,{tabProps:a}=Ne({key:i},r,t),o=ue({componentClassName:`aje-tabs__tab`,...e,values:{isSelected:r.selectedKey===i,isFocused:!1,isFocusVisible:!1},selectors:{"data-selected":r.selectedKey===i}}),s=e.href?`a`:`div`;return(0,U.jsx)(z,{as:s,...a,...o,ref:t,children:o.children})}function qe(e,t){let n=(0,H.useContext)(L),r=p(t),{tabPanelProps:i}=Pe(e,n,r);return n?.selectedKey===e.id?(0,U.jsx)(B,{...i,ref:r,children:(0,U.jsx)(C,{values:[[I.Provider,{}],[L.Provider,null]],children:e.children})}):null}var H,U,W,G,K;function Je(){return(Je=e((()=>{H=t(a(),1),j(),F(),M(),D(),Ce(),xe(),d(),_(),le(),Te(),Oe(),ge(),ze(),Ue(),U=o(),W=(0,H.forwardRef)(function(e,t){return[e,t]=h(I,e,t),(0,U.jsx)(Se,{content:e.children,children:n=>(0,U.jsx)(V,{...e,collection:n,tabsRef:t})})}),S(W,`Tabs`),S(We,`Tabs.List`),W.List=We,G=be(`item`,Ke),S(G,`Tabs.Tab`),W.Tab=G,K=_e(qe),S(K,`Tabs.Panel`),W.Panel=K;try{V.displayName=`TabsInner`,V.__docgenInfo={description:``,displayName:`TabsInner`,filePath:`/home/runner/work/atomic-libs/atomic-libs/packages/atomic-elements/src/components/Content/Tabs/Tabs.component.tsx`,methods:[],props:{collection:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/components/Content/Tabs/Tabs.component.tsx`,name:`TabsInnerProps`}],description:``,name:`collection`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/components/Content/Tabs/Tabs.component.tsx`,name:`TabsInnerProps`},required:!0,tags:{},type:{name:`BaseCollection<T>`}},tabsRef:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/components/Content/Tabs/Tabs.component.tsx`,name:`TabsInnerProps`}],description:``,name:`tabsRef`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/components/Content/Tabs/Tabs.component.tsx`,name:`TabsInnerProps`},required:!0,tags:{},type:{name:`RefObject<HTMLDivElement | null>`}},children:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/components/Content/Tabs/Tabs.types.ts`,name:`TabsProps`}],description:"A `Tabs.List` followed by one `Tabs.Panel` per tab, matched by `id`.",name:`children`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/components/Content/Tabs/Tabs.types.ts`,name:`TabsProps`},required:!0,tags:{},type:{name:`ReactNode`}},disabledKeys:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/components/Content/Tabs/Tabs.types.ts`,name:`TabsProps`}],description:`Keys of the tabs that are disabled and can't be selected.`,name:`disabledKeys`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/components/Content/Tabs/Tabs.types.ts`,name:`TabsProps`},required:!1,tags:{},type:{name:`Iterable<Key>`}},className:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/render.ts`,name:`RenderStyleProps`}],description:``,name:`className`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/render.ts`,name:`RenderStyleProps`},required:!1,tags:{},type:{name:`RenderClassName<never>`}},style:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/render.ts`,name:`RenderStyleProps`}],description:``,name:`style`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/render.ts`,name:`RenderStyleProps`},required:!1,tags:{},type:{name:`RenderStyle<never>`}},id:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/common.ts`,name:`DomProps`}],description:`Unique id for the component`,name:`id`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/common.ts`,name:`DomProps`},required:!1,tags:{},type:{name:`string`}},variant:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/common.ts`,name:`HasVariant`}],description:`Visual style of the component.`,name:`variant`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/common.ts`,name:`HasVariant`},required:!1,tags:{},type:{name:`SuggestStrings<TabVariant>`}}},tags:{}}}catch{}try{W.displayName=`Tabs`,W.__docgenInfo={description:``,displayName:`Tabs`,filePath:`/home/runner/work/atomic-libs/atomic-libs/packages/atomic-elements/src/components/Content/Tabs/Tabs.component.tsx`,methods:[],props:{children:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/components/Content/Tabs/Tabs.types.ts`,name:`TabsProps`}],description:"A `Tabs.List` followed by one `Tabs.Panel` per tab, matched by `id`.",name:`children`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/components/Content/Tabs/Tabs.types.ts`,name:`TabsProps`},required:!0,tags:{},type:{name:`ReactNode`}},disabledKeys:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/components/Content/Tabs/Tabs.types.ts`,name:`TabsProps`}],description:`Keys of the tabs that are disabled and can't be selected.`,name:`disabledKeys`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/components/Content/Tabs/Tabs.types.ts`,name:`TabsProps`},required:!1,tags:{},type:{name:`Iterable<Key>`}},className:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/render.ts`,name:`RenderStyleProps`}],description:``,name:`className`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/render.ts`,name:`RenderStyleProps`},required:!1,tags:{},type:{name:`RenderClassName<never>`}},style:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/render.ts`,name:`RenderStyleProps`}],description:``,name:`style`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/render.ts`,name:`RenderStyleProps`},required:!1,tags:{},type:{name:`RenderStyle<never>`}},id:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/common.ts`,name:`DomProps`}],description:`Unique id for the component`,name:`id`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/common.ts`,name:`DomProps`},required:!1,tags:{},type:{name:`string`}},variant:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/common.ts`,name:`HasVariant`}],description:`Visual style of the component.`,name:`variant`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/common.ts`,name:`HasVariant`},required:!1,tags:{},type:{name:`SuggestStrings<TabVariant>`}}},tags:{}}}catch{}})))()}var q,Ye,J,Y,X,Z,Q,Xe;function $(){return($=e((()=>{i(),Ae(),ke(),Je(),q=o(),{fn:Ye}=__STORYBOOK_MODULE_TEST__,J={title:`Navigation/Tabs`,component:W,parameters:{cssprops:{tab:s}},argTypes:{...je,variant:{control:`select`,options:[`default`,`card`,`toggle`],table:{defaultValue:{summary:`"default"`}}},selectedKey:{control:`select`,options:[`tab1`,`tab2`,`tab3`],description:`The key of the selected tab in a controlled component.`},defaultSelectedKey:{control:`select`,options:[`tab1`,`tab2`,`tab3`],description:`The key of the selected tab in an uncontrolled component.`},children:{control:!1,description:"A `Tabs.List` followed by one `Tabs.Panel` per tab, matched by `id`."},disabledKeys:{control:`select`,options:[`None`,`Tab 1`,`Tab 2`,`All Tabs`],mapping:{None:[],"Tab 1":[`tab1`],"Tab 2":[`tab2`],"All Tabs":[`tab1`,`tab2`,`tab3`]}},onSelectionChange:{table:{category:`Events`}},tabsRef:{table:{disable:!0}},collection:{table:{disable:!0}}}},Y={args:{onSelectionChange:Ye(),children:[(0,q.jsxs)(W.List,{children:[(0,q.jsx)(W.Tab,{id:`tab1`,children:`Tab One`}),(0,q.jsx)(W.Tab,{id:`tab2`,children:`Tab Two`}),(0,q.jsx)(W.Tab,{id:`tab3`,children:`Tab Three`})]},`tab-list`),(0,q.jsx)(W.Panel,{id:`tab1`,children:(0,q.jsx)(w,{$size:`3`,children:`Tab One Content`})},`tab1`),(0,q.jsx)(W.Panel,{id:`tab2`,children:(0,q.jsx)(w,{$size:`3`,children:`Tab Two Content`})},`tab2`),(0,q.jsx)(W.Panel,{id:`tab3`,children:(0,q.jsx)(w,{$size:`3`,children:`Tab Three Content`})},`tab3`)]}},X={args:{...Y.args,variant:`card`}},Z={args:{...Y.args,variant:`toggle`}},Q={args:{...Y.args,disabledKeys:[`tab2`]}},Xe=[`Primary`,`Cards`,`Toggle`,`DisabledTab`],Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  args: {
    onSelectionChange: fn(),
    children: [<Tabs.List key="tab-list">
        <Tabs.Tab id="tab1">Tab One</Tabs.Tab>
        <Tabs.Tab id="tab2">Tab Two</Tabs.Tab>
        <Tabs.Tab id="tab3">Tab Three</Tabs.Tab>
      </Tabs.List>, <Tabs.Panel id="tab1" key="tab1">
        <Text $size="3">Tab One Content</Text>
      </Tabs.Panel>, <Tabs.Panel id="tab2" key="tab2">
        <Text $size="3">Tab Two Content</Text>
      </Tabs.Panel>, <Tabs.Panel id="tab3" key="tab3">
        <Text $size="3">Tab Three Content</Text>
      </Tabs.Panel>]
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    variant: "card"
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    variant: "toggle"
  }
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    disabledKeys: ["tab2"]
  }
}`,...Q.parameters?.docs?.source}}}})))()}$();export{X as Cards,Q as DisabledTab,Y as Primary,Z as Toggle,Xe as __namedExportsOrder,J as default};