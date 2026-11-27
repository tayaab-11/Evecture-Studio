module.exports=[66526,a=>{"use strict";var b=a.i(87924),c=a.i(72131),d=a.i(50944),e=a.i(46271);let f=(0,a.i(70106).f)("arrow-up-right",[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]]),g=[{id:"01",title:"Hospitality",description:"Bespoke digital experiences for hotels, resorts, and premium restaurants.",image:"https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1740&auto=format&fit=crop",link:"/sectors/hospitality"},{id:"02",title:"Professional Services",description:"Building authority for law firms, consultancies, and financial institutions.",image:"https://images.unsplash.com/photo-1547321568-f2e8dbaa32d1?q=80&w=1734&auto=format&fit=crop",link:"/sectors/professional-services"},{id:"03",title:"Home Services",description:"High-converting websites for HVAC, plumbing, and specialty trades.",image:"https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=1738&auto=format&fit=crop",link:"/sectors/local-services"},{id:"04",title:"E-commerce",description:"User-friendly shopping flows that drive sales and brand growth.",image:"https://images.unsplash.com/photo-1586880244406-556ebe35f282?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",link:"/sectors/e-commerce"}];a.s(["default",0,()=>{let a=(0,d.useRouter)(),[h,i]=(0,c.useState)(0),[j,k]=(0,c.useState)(!1);return(0,c.useEffect)(()=>{let a=()=>k(window.innerWidth<=900);return a(),window.addEventListener("resize",a),()=>window.removeEventListener("resize",a)},[]),(0,b.jsxs)("section",{className:"section",style:{background:"#fff",borderTop:"1px solid rgba(0,0,0,0.05)"},children:[(0,b.jsxs)("div",{className:"container",children:[(0,b.jsxs)("div",{style:{marginBottom:"4rem",textAlign:"left"},children:[(0,b.jsx)("span",{style:{color:"var(--accent)",fontWeight:700,fontSize:"0.8rem",letterSpacing:"0.2rem",textTransform:"uppercase"},children:"03 / Industries"}),(0,b.jsx)("h2",{style:{fontSize:"clamp(1.8rem, 5vw, 2.8rem)",marginTop:"1rem",lineHeight:1.1},children:"Sectors We Serve"})]}),(0,b.jsx)("div",{className:"industries-accordion",children:g.map((c,d)=>{let g=h===d,k=j||g;return(0,b.jsxs)(e.f.div,{className:`accordion-item ${g?"active":""}`,onMouseEnter:()=>!j&&i(d),onClick:()=>a.push(c.link),initial:!1,animate:{flex:j?"none":g?3:1},transition:{duration:.6,ease:[.16,1,.3,1]},children:[(0,b.jsxs)("div",{className:"accordion-img-wrapper",style:{opacity:+!!k,transition:"opacity 0.6s ease"},children:[(0,b.jsx)("div",{className:"overlay"}),(0,b.jsx)("img",{src:c.image,alt:c.title,style:{width:"100%",height:"100%",objectFit:"cover"}})]}),(0,b.jsxs)("div",{className:"content-wrapper",children:[(0,b.jsxs)("div",{className:"header-row",children:[(0,b.jsx)("span",{className:"industry-id",style:{color:g?"#fff":"var(--accent)",opacity:g?1:.8},children:c.id}),(0,b.jsx)(e.f.div,{initial:!1,animate:{opacity:+!!g,scale:g?1:.8},transition:{duration:.3},style:{color:"#fff"},children:(0,b.jsx)(f,{size:20})})]}),(0,b.jsxs)("div",{className:"text-container",children:[(0,b.jsx)("div",{className:"vertical-title-wrapper",style:{opacity:+(!j&&!g),pointerEvents:j||g?"none":"auto"},children:(0,b.jsx)("h3",{className:"vertical-title",children:c.title})}),(0,b.jsxs)("div",{className:"expanded-content",style:{opacity:+!!k,transform:k?"translateY(0)":"translateY(20px)",transition:"opacity 0.5s ease 0.1s, transform 0.5s ease 0.1s",pointerEvents:k?"auto":"none"},children:[(0,b.jsx)("h3",{className:"horizontal-title",children:c.title}),(0,b.jsx)("p",{className:"industry-desc",children:c.description})]})]})]})]},d)})})]}),(0,b.jsx)("style",{children:`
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
            `})]})}],66526)}];

//# sourceMappingURL=src_components_sections_Industries_tsx_0-9tzyhfbl5kj._.js.map