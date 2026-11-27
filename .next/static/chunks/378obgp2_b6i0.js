(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,75254,e=>{"use strict";var t=e.i(71645);let r=e=>{let t=e.replace(/^([A-Z])|[\s-_]+(\w)/g,(e,t,r)=>r?r.toUpperCase():t.toLowerCase());return t.charAt(0).toUpperCase()+t.slice(1)},n=(...e)=>e.filter((e,t,r)=>!!e&&""!==e.trim()&&r.indexOf(e)===t).join(" ").trim();var i={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};let o=(0,t.forwardRef)(({color:e="currentColor",size:r=24,strokeWidth:o=2,absoluteStrokeWidth:a,className:s="",children:l,iconNode:c,...d},p)=>(0,t.createElement)("svg",{ref:p,...i,width:r,height:r,stroke:e,strokeWidth:a?24*Number(o)/Number(r):o,className:n("lucide",s),...!l&&!(e=>{for(let t in e)if(t.startsWith("aria-")||"role"===t||"title"===t)return!0})(d)&&{"aria-hidden":"true"},...d},[...c.map(([e,r])=>(0,t.createElement)(e,r)),...Array.isArray(l)?l:[l]]));e.s(["f",0,(e,i)=>{let a=(0,t.forwardRef)(({className:a,...s},l)=>(0,t.createElement)(o,{ref:l,iconNode:i,className:n(`lucide-${r(e).replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`,`lucide-${e}`,a),...s}));return a.displayName=r(e),a}],75254)},22016,(e,t,r)=>{"use strict";e.i(47167),Object.defineProperty(r,"__esModule",{value:!0});var n={default:function(){return x},useLinkStatus:function(){return v}};for(var i in n)Object.defineProperty(r,i,{enumerable:!0,get:n[i]});let o=e.r(90809),a=e.r(43476),s=o._(e.r(71645)),l=e.r(95057),c=e.r(8372),d=e.r(18581),p=e.r(18967),f=e.r(5550),m=e.r(88540),u=e.r(91949),h=e.r(73668),g=e.r(9396);function x(t){var r;let n,i,o,[x,v]=(0,s.useOptimistic)(u.IDLE_LINK_STATUS),j=(0,s.useRef)(null),{href:b,as:w,children:k,prefetch:S=null,passHref:E,replace:N,shallow:C,scroll:T,onClick:z,onMouseEnter:I,onTouchStart:P,legacyBehavior:B=!1,onNavigate:A,transitionTypes:L,ref:D,unstable_dynamicOnHover:R,...O}=t;n=k,B&&("string"==typeof n||"number"==typeof n)&&(n=(0,a.jsx)("a",{children:n}));let U=s.default.useContext(c.AppRouterContext),M=!1!==S,_=!1===S?"none":!0===S?"full":"auto",W="none"!==_?"auto"===_?g.FetchStrategy.PPR:g.FetchStrategy.Full:g.FetchStrategy.PPR,$="string"==typeof(r=w||b)?r:(0,l.formatUrl)(r);if(B){if(n?.$$typeof===Symbol.for("react.lazy"))throw Error("`<Link legacyBehavior>` received a direct child that is either a Server Component, or JSX that was loaded with React.lazy(). This is not supported. Either remove legacyBehavior, or make the direct child a Client Component that renders the Link's `<a>` tag.");i=s.default.Children.only(n)}let F=B?i&&"object"==typeof i&&i.ref:D,H,V=s.default.useCallback(e=>(null!==U&&(j.current=(0,u.mountLinkInstance)(e,$,U,W,M,v,H)),()=>{j.current&&((0,u.unmountLinkForCurrentNavigation)(j.current),j.current=null),(0,u.unmountPrefetchableInstance)(e)}),[M,$,U,W,v,H]),q={ref:(0,d.useMergedRef)(V,F),onClick(t){B||"function"!=typeof z||z(t),B&&i.props&&"function"==typeof i.props.onClick&&i.props.onClick(t),!U||t.defaultPrevented||function(t,r,n,i,o,a,s,l="none"){if("u">typeof window){let c,{nodeName:d}=t.currentTarget;if("A"===d.toUpperCase()&&((c=t.currentTarget.getAttribute("target"))&&"_self"!==c||t.metaKey||t.ctrlKey||t.shiftKey||t.altKey||t.nativeEvent&&2===t.nativeEvent.which)||t.currentTarget.hasAttribute("download"))return;if(!(0,h.isLocalURL)(r)){i&&(t.preventDefault(),location.replace(r));return}if(t.preventDefault(),a){let e=!1;if(a({preventDefault:()=>{e=!0}}),e)return}let{navigate:p}=e.r(32916);p(r,i?"replace":"push",!1===o?m.ScrollBehavior.NoScroll:m.ScrollBehavior.Default,n.current,s,l)}}(t,$,j,N,T,A,L,_)},onMouseEnter(e){B||"function"!=typeof I||I(e),B&&i.props&&"function"==typeof i.props.onMouseEnter&&i.props.onMouseEnter(e),U&&M&&(0,u.onNavigationIntent)(e.currentTarget,!0===R)},onTouchStart:function(e){B||"function"!=typeof P||P(e),B&&i.props&&"function"==typeof i.props.onTouchStart&&i.props.onTouchStart(e),U&&M&&(0,u.onNavigationIntent)(e.currentTarget,!0===R)}};return(0,p.isAbsoluteUrl)($)?q.href=$:B&&!E&&("a"!==i.type||"href"in i.props)||(q.href=(0,f.addBasePath)($)),o=B?s.default.cloneElement(i,q):(0,a.jsx)("a",{...O,...q,children:n}),(0,a.jsx)(y.Provider,{value:x,children:o})}let y=(0,s.createContext)(u.IDLE_LINK_STATUS),v=()=>(0,s.useContext)(y);("function"==typeof r.default||"object"==typeof r.default&&null!==r.default)&&void 0===r.default.__esModule&&(Object.defineProperty(r.default,"__esModule",{value:!0}),Object.assign(r.default,r),t.exports=r.default)},18581,(e,t,r)=>{"use strict";Object.defineProperty(r,"__esModule",{value:!0}),Object.defineProperty(r,"useMergedRef",{enumerable:!0,get:function(){return i}});let n=e.r(71645);function i(e,t){let r=(0,n.useRef)(null),i=(0,n.useRef)(null);return(0,n.useCallback)(n=>{if(null===n){let e=r.current;e&&(r.current=null,e());let t=i.current;t&&(i.current=null,t())}else e&&(r.current=o(e,n)),t&&(i.current=o(t,n))},[e,t])}function o(e,t){if("function"!=typeof e)return e.current=t,()=>{e.current=null};{let r=e(t);return"function"==typeof r?r:()=>e(null)}}("function"==typeof r.default||"object"==typeof r.default&&null!==r.default)&&void 0===r.default.__esModule&&(Object.defineProperty(r.default,"__esModule",{value:!0}),Object.assign(r.default,r),t.exports=r.default)},95057,(e,t,r)=>{"use strict";e.i(47167),Object.defineProperty(r,"__esModule",{value:!0});var n={formatUrl:function(){return s},formatWithValidation:function(){return c},urlObjectKeys:function(){return l}};for(var i in n)Object.defineProperty(r,i,{enumerable:!0,get:n[i]});let o=e.r(90809)._(e.r(98183)),a=/https?|ftp|gopher|file/;function s(e){let{auth:t,hostname:r}=e,n=e.protocol||"",i=e.pathname||"",s=e.hash||"",l=e.query||"",c=!1;t=t?encodeURIComponent(t).replace(/%3A/i,":")+"@":"",e.host?c=t+e.host:r&&(c=t+(~r.indexOf(":")?`[${r}]`:r),e.port&&(c+=":"+e.port)),l&&"object"==typeof l&&(l=String(o.urlQueryToSearchParams(l)));let d=e.search||l&&`?${l}`||"";return n&&!n.endsWith(":")&&(n+=":"),e.slashes||(!n||a.test(n))&&!1!==c?(c="//"+(c||""),i&&"/"!==i[0]&&(i="/"+i)):c||(c=""),s&&"#"!==s[0]&&(s="#"+s),d&&"?"!==d[0]&&(d="?"+d),i=i.replace(/[?#]/g,encodeURIComponent),d=d.replace("#","%23"),`${n}${c}${i}${d}${s}`}let l=["auth","hash","host","hostname","href","path","pathname","port","protocol","query","search","slashes"];function c(e){return s(e)}},73668,(e,t,r)=>{"use strict";Object.defineProperty(r,"__esModule",{value:!0}),Object.defineProperty(r,"isLocalURL",{enumerable:!0,get:function(){return o}});let n=e.r(18967),i=e.r(52817);function o(e){if(!(0,n.isAbsoluteUrl)(e))return!0;try{let t=(0,n.getLocationOrigin)(),r=new URL(e,t);return r.origin===t&&(0,i.hasBasePath)(r.pathname)}catch(e){return!1}}},18967,(e,t,r)=>{"use strict";e.i(47167),Object.defineProperty(r,"__esModule",{value:!0});var n={DecodeError:function(){return x},MiddlewareNotFoundError:function(){return b},MissingStaticPage:function(){return j},NormalizeError:function(){return y},PageNotFoundError:function(){return v},SP:function(){return h},ST:function(){return g},WEB_VITALS:function(){return o},execOnce:function(){return a},getDisplayName:function(){return p},getLocationOrigin:function(){return c},getURL:function(){return d},isAbsoluteUrl:function(){return l},isResSent:function(){return f},loadGetInitialProps:function(){return u},normalizeRepeatedSlashes:function(){return m},stringifyError:function(){return w}};for(var i in n)Object.defineProperty(r,i,{enumerable:!0,get:n[i]});let o=["CLS","FCP","INP","LCP","TTFB"];function a(e){let t,r=!1;return(...n)=>(r||(r=!0,t=e(...n)),t)}let s=/^[a-zA-Z][a-zA-Z\d+\-.]*?:/,l=e=>{let t=e.charCodeAt(0);return!!(t>=65&&t<=90||t>=97&&t<=122)&&s.test(e)};function c(){let{protocol:e,hostname:t,port:r}=window.location;return`${e}//${t}${r?":"+r:""}`}function d(){let{href:e}=window.location,t=c();return e.substring(t.length)}function p(e){return"string"==typeof e?e:e.displayName||e.name||"Unknown"}function f(e){return e.finished||e.headersSent}function m(e){let t=e.split("?");return t[0].replace(/\\/g,"/").replace(/\/\/+/g,"/")+(t[1]?`?${t.slice(1).join("?")}`:"")}async function u(e,t){let r=t.res||t.ctx&&t.ctx.res;if(!e.getInitialProps)return t.ctx&&t.Component?{pageProps:await u(t.Component,t.ctx)}:{};let n=await e.getInitialProps(t);if(r&&f(r))return n;if(!n)throw Error(`"${p(e)}.getInitialProps()" should resolve to an object. But found "${n}" instead.`);return n}let h="u">typeof performance,g=h&&["mark","measure","getEntriesByName"].every(e=>"function"==typeof performance[e]);class x extends Error{}class y extends Error{}class v extends Error{constructor(e){super(),this.code="ENOENT",this.name="PageNotFoundError",this.message=`Cannot find module for page: ${e}`}}class j extends Error{constructor(e,t){super(),this.message=`Failed to load static file for page: ${e} ${t}`}}class b extends Error{constructor(){super(),this.code="ENOENT",this.message="Cannot find the middleware module"}}function w(e){return JSON.stringify({message:e.message,stack:e.stack})}},18566,(e,t,r)=>{t.exports=e.r(76562)},13642,e=>{"use strict";var t=e.i(43476),r=e.i(22016);e.s(["f",0,()=>(0,t.jsxs)("footer",{className:"footer-premium",style:{background:"#fff",padding:"80px 5% 40px",position:"relative",overflow:"hidden",color:"#141412",borderTop:"1px solid rgba(0,0,0,0.05)"},children:[(0,t.jsx)("div",{style:{position:"absolute",bottom:"-20px",right:"-20px",fontSize:"clamp(4rem, 15vw, 10rem)",fontWeight:900,opacity:.04,pointerEvents:"none",lineHeight:1,letterSpacing:"-0.05em",textTransform:"uppercase",whiteSpace:"nowrap",color:"#000"},children:"EVECTURE"}),(0,t.jsxs)("div",{className:"container",style:{position:"relative",zIndex:1},children:[(0,t.jsxs)("div",{style:{display:"grid",gridTemplateColumns:"1.5fr 1fr 1fr 1fr",gap:"4rem",marginBottom:"80px"},className:"footer-grid",children:[(0,t.jsxs)("div",{style:{maxWidth:"300px"},children:[(0,t.jsxs)(r.default,{href:"/",style:{fontSize:"1.5rem",fontWeight:900,fontFamily:"var(--font-serif)",letterSpacing:"-0.05em",display:"flex",alignItems:"center",gap:"0.5rem",textDecoration:"none",color:"#141412",marginBottom:"2rem"},children:[(0,t.jsx)("img",{src:"/favicon/apple-touch-icon.png",alt:"EVECTURE logo",style:{width:"32px",height:"32px",objectFit:"contain"}}),"EVECTURE"]}),(0,t.jsx)("p",{style:{fontSize:"0.9rem",lineHeight:1.6,opacity:.6,color:"#141412",marginBottom:"2rem"},children:"A boutique digital studio crafting legendary brand experiences and high-performance digital products for visionary companies."}),(0,t.jsxs)("div",{style:{display:"flex",gap:"1.5rem"},children:[(0,t.jsx)("a",{href:"https://www.instagram.com/evecture.studio/",className:"social-icon",children:(0,t.jsx)("svg",{width:"20",height:"20",fill:"currentColor",viewBox:"0 0 24 24",children:(0,t.jsx)("path",{d:"M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"})})}),(0,t.jsx)("a",{href:"https://www.linkedin.com/showcase/evecture-studio",className:"social-icon",children:(0,t.jsx)("svg",{width:"20",height:"20",fill:"currentColor",viewBox:"0 0 24 24",children:(0,t.jsx)("path",{d:"M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.761 0 5-2.239 5-5v-14c0-2.761-2.239-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"})})})]})]}),(0,t.jsxs)("div",{children:[(0,t.jsx)("h5",{className:"footer-title",children:"STUDIO"}),(0,t.jsxs)("ul",{className:"footer-links-list",children:[(0,t.jsx)("li",{children:(0,t.jsx)(r.default,{href:"/",children:"Home"})}),(0,t.jsx)("li",{children:(0,t.jsx)(r.default,{href:"/projects",children:"Showcase"})}),(0,t.jsx)("li",{children:(0,t.jsx)(r.default,{href:"/project-enquiry",children:"Process"})}),(0,t.jsx)("li",{children:(0,t.jsx)(r.default,{href:"/blog",children:"Insights"})}),(0,t.jsx)("li",{children:(0,t.jsx)(r.default,{href:"/faqs",children:"FAQs"})})]})]}),(0,t.jsxs)("div",{children:[(0,t.jsx)("h5",{className:"footer-title",children:"EXPERTISE"}),(0,t.jsxs)("ul",{className:"footer-links-list",children:[(0,t.jsx)("li",{children:(0,t.jsx)(r.default,{href:"/sectors/hospitality",children:"Hospitality"})}),(0,t.jsx)("li",{children:(0,t.jsx)(r.default,{href:"/sectors/e-commerce",children:"E-commerce"})}),(0,t.jsx)("li",{children:(0,t.jsx)(r.default,{href:"/sectors/education",children:"Education"})}),(0,t.jsx)("li",{children:(0,t.jsx)(r.default,{href:"/sectors/professional-services",children:"Business"})})]})]}),(0,t.jsxs)("div",{children:[(0,t.jsx)("h5",{className:"footer-title",children:"CONNECT"}),(0,t.jsxs)("ul",{className:"footer-links-list",children:[(0,t.jsx)("li",{style:{marginBottom:"1.5rem"},children:(0,t.jsx)("a",{href:"mailto:hello@evecture.studio",style:{textTransform:"none",letterSpacing:"0",fontSize:"1rem"},children:"hello@evecture.studio"})}),(0,t.jsx)("li",{style:{color:"rgba(0,0,0,0.4)",textTransform:"uppercase",fontSize:"0.75rem",letterSpacing:"0.1em",fontWeight:700,marginBottom:"0.5rem"},children:"Call Us"}),(0,t.jsx)("li",{children:(0,t.jsx)("a",{href:"tel:+91907090060",style:{textTransform:"none",letterSpacing:"0",display:"block",marginBottom:"0.4rem"},children:"+91-9070900680"})}),(0,t.jsx)("li",{children:(0,t.jsx)("a",{href:"tel:+919796800680",style:{textTransform:"none",letterSpacing:"0",display:"block"},children:"+91-9796800680"})})]})]})]}),(0,t.jsxs)("div",{style:{paddingTop:"40px",borderTop:"1px solid rgba(0,0,0,0.05)",display:"flex",justifyContent:"space-between",alignItems:"center",fontSize:"0.7rem",opacity:.4,letterSpacing:"0.05em"},className:"footer-bottom",children:[(0,t.jsx)("div",{children:"© 2026 EVECTURE STUDIO. FABRICATING LEGENDS."}),(0,t.jsxs)("div",{style:{display:"flex",gap:"2rem"},children:[(0,t.jsx)(r.default,{href:"/sitemap",style:{color:"inherit",textDecoration:"none"},children:"SITEMAP"}),(0,t.jsx)(r.default,{href:"/privacy",style:{color:"inherit",textDecoration:"none"},children:"PRIVACY POLICY"}),(0,t.jsx)(r.default,{href:"/terms",style:{color:"inherit",textDecoration:"none"},children:"TERMS OF SERVICE"})]})]})]}),(0,t.jsx)("style",{children:`
                .footer-title {
                    color: var(--accent);
                    font-size: 0.75rem;
                    font-weight: 800;
                    letter-spacing: 0.2em;
                    margin-bottom: 2rem;
                    text-transform: uppercase;
                }
                .footer-links-list {
                    list-style: none;
                    padding: 0;
                    margin: 0;
                }
                .footer-links-list li {
                    margin-bottom: 0.8rem;
                }
                .footer-links-list a {
                    color: #141412;
                    text-decoration: none;
                    font-size: 0.85rem;
                    font-weight: 600;
                    opacity: 0.5;
                    transition: all 0.3s ease;
                    display: inline-block;
                    text-transform: uppercase;
                    letter-spacing: 0.1em;
                }
                .footer-links-list a:hover {
                    opacity: 1;
                    color: var(--accent);
                    transform: translateX(5px);
                }
                .social-icon {
                    color: #141412;
                    opacity: 0.3;
                    transition: all 0.3s ease;
                }
                .social-icon:hover {
                    opacity: 1;
                    color: var(--accent);
                    transform: translateY(-3px);
                }
                @media (max-width: 900px) {
                    .footer-grid {
                        grid-template-columns: 1fr 1fr !important;
                        gap: 3rem !important;
                    }
                }
                @media (max-width: 600px) {
                    .footer-grid {
                        grid-template-columns: 1fr !important;
                    }
                    .footer-bottom {
                        flex-direction: column !important;
                        gap: 1rem !important;
                        text-align: center !important;
                    }
                }
            `})]})])},2971,e=>{"use strict";var t=e.i(43476),r=e.i(71645),n=e.i(46932),i=e.i(88653),o=e.i(22016),a=e.i(18566);e.s(["default",0,({variant:e="dark"})=>{let s,[l,c]=(0,r.useState)(!1),d=(0,a.usePathname)(),p=((e=30)=>{let[t,n]=(0,r.useState)(!1);return(0,r.useEffect)(()=>{let t=()=>{n(window.scrollY>e)};return window.addEventListener("scroll",t),()=>window.removeEventListener("scroll",t)},[e]),t})(30),{scrollToHash:f}=(s=window.location.hash,(0,r.useEffect)(()=>{s&&setTimeout(()=>{let e=s.replace("#",""),t=document.getElementById(e);t&&t.scrollIntoView({behavior:"smooth"})},100)},[s]),{scrollToHash:(e,t)=>{let r=t.replace("#",""),n=document.getElementById(r);return!!n&&(e.preventDefault(),n.scrollIntoView({behavior:"smooth"}),window.history.pushState(null,"",`/#${r}`),!0)}});return(0,r.useEffect)(()=>(l?document.body.style.overflow="hidden":document.body.style.overflow="auto",()=>{document.body.style.overflow="auto"}),[l]),(0,t.jsxs)(n.f.nav,{initial:{y:-100,opacity:0},animate:{y:0,opacity:1},transition:{duration:.8,ease:[.165,.84,.44,1]},style:{position:"fixed",top:0,left:0,width:"100%",zIndex:1001,transition:"all 0.5s cubic-bezier(0.165, 0.84, 0.44, 1)",backgroundColor:l?"transparent":p?"rgba(255, 255, 255, 0.95)":"transparent",backdropFilter:l?"none":p?"blur(10px)":"none",WebkitBackdropFilter:l?"none":p?"blur(10px)":"none",borderBottom:l?"none":p?"1px solid rgba(0, 0, 0, 0.05)":"none",paddingTop:p?"15px":"30px",paddingBottom:p?"15px":"30px",color:l?"#fff":p?"#141412":"light"===e?"#fff":"#141412",pointerEvents:"none"},children:[(0,t.jsxs)("div",{className:"container",style:{display:"flex",justifyContent:"space-between",alignItems:"center",position:"relative",pointerEvents:"auto"},children:[(0,t.jsxs)(o.default,{href:"/",onClick:e=>{"/"===d&&(e.preventDefault(),window.scrollTo({top:0,behavior:"smooth"}),c(!1))},className:"logo",style:{fontSize:"1.25rem",fontWeight:900,fontFamily:"var(--font-serif)",letterSpacing:"-0.05em",display:"flex",alignItems:"center",gap:"0.5rem",textDecoration:"none",color:"inherit",zIndex:1002},children:[(0,t.jsx)("img",{src:"/favicon/apple-touch-icon.png",alt:"EVECTURE logo",style:{width:"32px",height:"32px",objectFit:"contain"}}),"EVECTURE",(0,t.jsx)("span",{style:{fontWeight:300,opacity:.6},children:"STUDIO"})]}),(0,t.jsxs)("div",{style:{display:"flex",alignItems:"center",gap:"3rem"},children:[(0,t.jsxs)("div",{className:"desktop-nav",style:{display:"flex",alignItems:"center",gap:"3rem",opacity:+!l,pointerEvents:l?"none":"auto",transition:"opacity 0.3s"},children:[(0,t.jsx)("div",{style:{display:"flex",gap:"2.5rem"},children:[{name:"Services",href:"/services"},{name:"Industries",href:"/industries"},{name:"Showcase",href:"/projects"},{name:"Blog",href:"/blog"}].map(r=>(r.href.startsWith("/"),(0,t.jsxs)(o.default,{href:r.href,style:{fontSize:"0.75rem",fontWeight:700,textTransform:"uppercase",letterSpacing:"0.15em",position:"relative",padding:"0.5rem 0",textDecoration:"none",color:"inherit"},className:"nav-item",children:[r.name,(0,t.jsx)(n.f.div,{className:"nav-line",style:{position:"absolute",bottom:0,left:0,width:0,height:"1px",background:p?"var(--text-primary)":"light"===e?"#fff":"var(--text-primary)"}})]},r.name)))}),(0,t.jsx)(o.default,{href:"/contact",className:`btn ${p?"btn-dark":"light"===e?"btn-light":"btn-dark"}`,style:{textDecoration:"none"},children:"Let's Talk"})]}),(0,t.jsxs)("button",{className:"mobile-toggle",onClick:()=>c(!l),"aria-label":"Toggle Menu",style:{zIndex:1002,background:"none",border:"none",padding:"10px 0 10px 10px",cursor:"pointer",display:"flex",flexDirection:"column",justifyContent:"center",pointerEvents:"auto",color:l?"#fff":p?"#141412":"light"===e?"#fff":"#141412"},children:[(0,t.jsx)("div",{style:{width:"25px",height:"2px",background:"currentColor",marginBottom:"6px",transform:l?"rotate(45deg) translate(5px, 6px)":"none",transition:"0.3s"}}),(0,t.jsx)("div",{style:{width:"25px",height:"2px",background:"currentColor",marginBottom:"6px",opacity:+!l,transition:"0.3s"}}),(0,t.jsx)("div",{style:{width:"25px",height:"2px",background:"currentColor",transform:l?"rotate(-45deg) translate(5px, -6px)":"none",transition:"0.3s"}})]})]}),(0,t.jsx)(i.f,{children:l&&(0,t.jsx)(n.f.div,{initial:{y:"-100%"},animate:{y:0},exit:{y:"-100%",opacity:0},transition:{duration:.8,ease:[.165,.84,.44,1]},style:{position:"fixed",top:0,left:0,width:"100vw",height:"100vh",zIndex:1e3,overflowY:"auto",backgroundColor:"var(--accent)",pointerEvents:"auto"},children:(0,t.jsxs)("div",{className:"menu-overlay-container",style:{display:"flex",minHeight:"100%",width:"100%"},children:[(0,t.jsxs)("div",{className:"menu-pane-left",style:{width:"60%",display:"flex",flexDirection:"column",justifyContent:"center",padding:"120px 8%",color:"#fff"},children:[(0,t.jsxs)("div",{className:"menu-grid",style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"3rem"},children:[(0,t.jsx)("div",{style:{display:"flex",flexDirection:"column",gap:"1rem"},children:[{name:"Home",href:"/"},{name:"About",href:"/about"},{name:"Services",href:"/services"},{name:"Process",href:"/process"},{name:"Industries",href:"/industries"},{name:"Showcase",href:"/projects"},{name:"Blog",href:"/blog"}].map(e=>(0,t.jsx)(o.default,{href:e.href,onClick:()=>c(!1),className:"menu-link-main",style:{fontSize:"clamp(2.5rem, 5vw, 4rem)",fontWeight:800,textDecoration:"none",color:"#fff",lineHeight:1.1,letterSpacing:"-0.03em",fontFamily:"var(--font-serif)"},children:e.name},e.name))}),(0,t.jsx)("div",{style:{display:"flex",flexDirection:"column",gap:"1rem",paddingTop:"15px"},children:[{name:"Hospitality",href:"/sectors/hospitality"},{name:"E-commerce",href:"/sectors/e-commerce"},{name:"Education",href:"/sectors/education"},{name:"Professional Services",href:"/sectors/professional-services"},{name:"FAQs",href:"/faqs"},{name:"Privacy Policy",href:"/privacy"}].map(e=>(0,t.jsx)(o.default,{href:e.href,onClick:()=>c(!1),className:"menu-link-sub",style:{fontSize:"1.2rem",fontWeight:500,textDecoration:"none",color:"#fff",opacity:.9,letterSpacing:"0.02em"},children:e.name},e.name))})]}),(0,t.jsxs)("div",{style:{marginTop:"auto",paddingTop:"6rem",display:"flex",gap:"1.5rem",fontSize:"0.9rem",fontWeight:600},children:[(0,t.jsx)(o.default,{href:"https://www.linkedin.com/showcase/evecture-studio",style:{color:"#fff",textDecoration:"none"},children:"LinkedIn"}),(0,t.jsx)(o.default,{href:"https://www.instagram.com/evecture.studio/",style:{color:"#fff",textDecoration:"none"},children:"Instagram"})]})]}),(0,t.jsxs)("div",{className:"menu-pane-right",style:{width:"40%",backgroundColor:"#141412",display:"flex",flexDirection:"column",justifyContent:"center",padding:"120px 8%",color:"#fff"},children:[(0,t.jsx)("span",{style:{fontSize:"0.9rem",color:"rgba(255,255,255,0.7)",marginBottom:"1rem",fontWeight:600,letterSpacing:"0.05em"},children:"Got An Idea?"}),(0,t.jsxs)("h2",{style:{fontSize:"clamp(2.5rem, 4vw, 3.5rem)",color:"#fff",marginBottom:"2.5rem",lineHeight:1.1,textTransform:"none",letterSpacing:"-0.02em",fontWeight:800},children:["Let's craft ",(0,t.jsx)("br",{}),"brilliance together!"]}),(0,t.jsx)(o.default,{href:"/contact",onClick:()=>c(!1),className:"btn btn-light",style:{width:"fit-content"},children:"Get In Touch"}),(0,t.jsxs)("div",{style:{marginTop:"auto",paddingTop:"6rem",display:"flex",flexWrap:"wrap",gap:"1.5rem",color:"#fff",fontSize:"0.9rem",fontWeight:500,opacity:.9},children:[(0,t.jsx)("span",{children:"India"}),(0,t.jsx)("span",{children:"USA"}),(0,t.jsx)("span",{children:"UAE"}),(0,t.jsx)("span",{children:"Vietnam"})]})]})]})})})]}),(0,t.jsx)("style",{children:`
                @media (max-width: 1024px) {
                    .desktop-nav { display: none !important; }
                }
                .nav-item:hover .nav-line {
                    width: 100% !important;
                    transition: width 0.3s ease;
                }
                .menu-overlay-container {
                    flex-direction: row;
                }
                .menu-link-main {
                    transition: transform 0.3s ease, opacity 0.3s ease;
                }
                .menu-link-main:hover {
                    transform: translateX(10px);
                    opacity: 0.8;
                }
                .menu-link-sub {
                    transition: transform 0.3s ease, opacity 0.3s ease;
                }
                .menu-link-sub:hover {
                    transform: translateX(5px);
                    opacity: 1 !important;
                }
                @media (max-width: 900px) {
                    .menu-overlay-container {
                        flex-direction: column;
                    }
                    .menu-pane-left, .menu-pane-right {
                        width: 100% !important;
                        min-height: auto !important;
                    }
                    .menu-pane-left {
                        padding-top: 100px !important;
                        padding-bottom: 60px !important;
                        padding-left: 20px !important;
                        padding-right: 20px !important;
                    }
                    .menu-pane-right {
                        padding-top: 60px !important;
                        padding-bottom: 60px !important;
                        padding-left: 20px !important;
                        padding-right: 20px !important;
                    }
                    .menu-grid {
                        grid-template-columns: 1fr !important;
                        gap: 2.5rem !important;
                    }
                }
            `})]})}],2971)},67304,e=>{"use strict";var t=e.i(43476),r=e.i(46932),n=e.i(13642);e.s(["default",0,()=>(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)("section",{className:"section dark-section",style:{background:"#141412",color:"#fff",paddingLeft:"5%",paddingRight:"5%",borderTop:"1px solid rgba(255,255,255,0.1)"},children:[(0,t.jsx)("div",{className:"container",style:{textAlign:"center",padding:"100px 0"},children:(0,t.jsxs)(r.f.div,{initial:{opacity:0,scale:.95},whileInView:{opacity:1,scale:1},transition:{duration:.8},children:[(0,t.jsxs)("h2",{style:{fontSize:"clamp(2.2rem, 8vw, 4.5rem)",lineHeight:.9,marginBottom:"2.5rem",letterSpacing:"-0.02em"},children:["Let's build ",(0,t.jsx)("br",{})," something ",(0,t.jsx)("br",{})," ",(0,t.jsx)("span",{style:{color:"var(--accent)"},children:"Legendary."})]}),(0,t.jsx)("a",{href:"/contact",className:"btn cta-btn",style:{borderColor:"#fff",color:"#fff",padding:"1rem 3rem",textDecoration:"none",display:"inline-block"},children:"Start a Conversation"})]})}),(0,t.jsx)("style",{children:`
                    .cta-btn:hover {
                        background: #fff !important;
                        color: #141412 !important;
                    }
                `})]}),(0,t.jsx)(n.f,{})]})])},66547,e=>{"use strict";var t=e.i(43476),r=e.i(71645),n=e.i(18566),i=e.i(46932);let o=(0,e.i(75254).f)("arrow-up-right",[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]]),a=[{id:"01",title:"Hospitality",description:"Bespoke digital experiences for hotels, resorts, and premium restaurants.",image:"https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1740&auto=format&fit=crop",link:"/sectors/hospitality"},{id:"02",title:"Professional Services",description:"Building authority for law firms, consultancies, and financial institutions.",image:"https://images.unsplash.com/photo-1547321568-f2e8dbaa32d1?q=80&w=1734&auto=format&fit=crop",link:"/sectors/professional-services"},{id:"03",title:"Home Services",description:"High-converting websites for HVAC, plumbing, and specialty trades.",image:"https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=1738&auto=format&fit=crop",link:"/sectors/local-services"},{id:"04",title:"E-commerce",description:"User-friendly shopping flows that drive sales and brand growth.",image:"https://images.unsplash.com/photo-1586880244406-556ebe35f282?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",link:"/sectors/e-commerce"}];e.s(["default",0,()=>{let e=(0,n.useRouter)(),[s,l]=(0,r.useState)(0),[c,d]=(0,r.useState)(!1);return(0,r.useEffect)(()=>{let e=()=>d(window.innerWidth<=900);return e(),window.addEventListener("resize",e),()=>window.removeEventListener("resize",e)},[]),(0,t.jsxs)("section",{className:"section",style:{background:"#fff",borderTop:"1px solid rgba(0,0,0,0.05)"},children:[(0,t.jsxs)("div",{className:"container",children:[(0,t.jsxs)("div",{style:{marginBottom:"4rem",textAlign:"left"},children:[(0,t.jsx)("span",{style:{color:"var(--accent)",fontWeight:700,fontSize:"0.8rem",letterSpacing:"0.2rem",textTransform:"uppercase"},children:"03 / Industries"}),(0,t.jsx)("h2",{style:{fontSize:"clamp(1.8rem, 5vw, 2.8rem)",marginTop:"1rem",lineHeight:1.1},children:"Sectors We Serve"})]}),(0,t.jsx)("div",{className:"industries-accordion",children:a.map((r,n)=>{let a=s===n,d=c||a;return(0,t.jsxs)(i.f.div,{className:`accordion-item ${a?"active":""}`,onMouseEnter:()=>!c&&l(n),onClick:()=>e.push(r.link),initial:!1,animate:{flex:c?"none":a?3:1},transition:{duration:.6,ease:[.16,1,.3,1]},children:[(0,t.jsxs)("div",{className:"accordion-img-wrapper",style:{opacity:+!!d,transition:"opacity 0.6s ease"},children:[(0,t.jsx)("div",{className:"overlay"}),(0,t.jsx)("img",{src:r.image,alt:r.title,style:{width:"100%",height:"100%",objectFit:"cover"}})]}),(0,t.jsxs)("div",{className:"content-wrapper",children:[(0,t.jsxs)("div",{className:"header-row",children:[(0,t.jsx)("span",{className:"industry-id",style:{color:a?"#fff":"var(--accent)",opacity:a?1:.8},children:r.id}),(0,t.jsx)(i.f.div,{initial:!1,animate:{opacity:+!!a,scale:a?1:.8},transition:{duration:.3},style:{color:"#fff"},children:(0,t.jsx)(o,{size:20})})]}),(0,t.jsxs)("div",{className:"text-container",children:[(0,t.jsx)("div",{className:"vertical-title-wrapper",style:{opacity:+(!c&&!a),pointerEvents:c||a?"none":"auto"},children:(0,t.jsx)("h3",{className:"vertical-title",children:r.title})}),(0,t.jsxs)("div",{className:"expanded-content",style:{opacity:+!!d,transform:d?"translateY(0)":"translateY(20px)",transition:"opacity 0.5s ease 0.1s, transform 0.5s ease 0.1s",pointerEvents:d?"auto":"none"},children:[(0,t.jsx)("h3",{className:"horizontal-title",children:r.title}),(0,t.jsx)("p",{className:"industry-desc",children:r.description})]})]})]})]},n)})})]}),(0,t.jsx)("style",{children:`
                .industries-accordion {
                    display: flex;
                    height: 450px;
                    gap: 1px;
                    background: rgba(0,0,0,0.1);
                    border: 1px solid rgba(0,0,0,0.1);
                }
                
                .accordion-item {
                    position: relative;
                    background: #fff;
                    overflow: hidden;
                    cursor: pointer;
                    display: flex;
                    flex-direction: column;
                }

                .accordion-item:not(.active):hover {
                    background: #f9f9f9;
                }

                .accordion-img-wrapper {
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    z-index: 0;
                }

                .accordion-img-wrapper .overlay {
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background: rgba(0,0,0,0.4);
                    z-index: 1;
                }

                .content-wrapper {
                    position: relative;
                    z-index: 10;
                    padding: 2rem;
                    height: 100%;
                    display: flex;
                    flex-direction: column;
                    justify-content: space-between;
                }

                .header-row {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    width: 100%;
                }

                .industry-id {
                    font-size: 0.9rem;
                    font-weight: 600;
                    transition: color 0.3s ease, opacity 0.3s ease;
                }

                .text-container {
                    position: relative;
                    width: 100%;
                    min-height: 100px; /* consistent space */
                }

                .vertical-title-wrapper {
                     position: absolute;
                     bottom: 0;
                     left: 0;
                     width: 100%;
                     transform-origin: bottom left;
                     transition: opacity 0.3s ease;
                }

                .vertical-title {
                    font-size: 1.5rem;
                    font-weight: 600;
                    color: #141412;
                    writing-mode: vertical-lr;
                    transform: rotate(180deg);
                    white-space: nowrap;
                    margin: 0;
                }

                .expanded-content {
                    position: relative; /* Takes up flow */
                    display: flex;
                    flex-direction: column;
                    gap: 0.5rem;
                }

                .horizontal-title {
                    font-size: 1.75rem;
                    font-weight: 600;
                    color: #fff;
                    margin: 0;
                    line-height: 1.1;
                }

                .industry-desc {
                    font-size: 1rem;
                    color: rgba(255,255,255,0.9);
                    line-height: 1.6;
                    max-width: 400px;
                    margin: 0;
                }

                /* Mobile Layout */
                @media (max-width: 900px) {
                    .industries-accordion {
                        flex-direction: column;
                        height: auto;
                        gap: 3rem;
                        background: transparent;
                        border: none;
                    }
                    
                    .accordion-item {
                        height: auto !important;
                        border-radius: 0;
                        flex: none !important;
                        width: 100%;
                        background: transparent;
                        border-bottom: 1px solid rgba(0,0,0,0.1);
                        padding-bottom: 2rem;
                    }

                    .accordion-item:not(.active):hover {
                         background: transparent;
                    }
                    
                    /* Image Block */
                    .accordion-img-wrapper {
                        position: relative !important;
                        height: 250px !important;
                        margin-bottom: 1.5rem;
                        opacity: 1 !important;
                        border-radius: 4px;
                        overflow: hidden;
                    }
                    
                    .accordion-img-wrapper .overlay {
                        display: none;
                    }
                    
                    .content-wrapper {
                        padding: 0;
                        height: auto;
                        display: block;
                    }

                    .header-row { 
                        margin-bottom: 0.5rem !important;
                        justify-content: flex-start !important;
                    }

                    .industry-id {
                        color: var(--accent) !important;
                        opacity: 1 !important;
                        margin-bottom: 0.5rem;
                        display: block;
                    }

                    /* Disable positioning logic used for desktop animation */
                    .text-container { min-height: auto; }
                    .vertical-title-wrapper { display: none; }
                    
                    .expanded-content {
                        opacity: 1 !important;
                        transform: none !important;
                    }

                    .horizontal-title {
                        color: #141412 !important;
                        font-size: 1.75rem !important;
                        margin-bottom: 1rem !important;
                    }

                    .industry-desc {
                        color: var(--text-secondary) !important;
                        max-width: 100% !important;
                    }
                }
            `})]})}],66547)}]);