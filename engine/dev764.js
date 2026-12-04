/* Extend the existing landscape layout to seven further arithmetic activities. */
(()=>{
 const {layout,dialogue}=window.HMStudyLayout763;
 function apply(kind,selector){layout(kind,selector);const p=app.querySelector('.hands-'+kind+'763');if(!p)return;p.classList.add('hands764');for(const e of p.querySelectorAll('.handsActions763 > p:empty'))e.hidden=true;}
 const parade=paradeRender156;paradeRender156=function(...a){parade(...a);if(parade156.tasks?.[parade156.i])apply('parade','div[style*="justify-content"],div[style*="grid-template-columns"]')};
 const bus=busRender157;busRender157=function(...a){bus(...a);if(bus157.tasks?.[bus157.i])apply('bus','div[style*="background"]')};
 const place=placeRender158;placeRender158=function(...a){place(...a);if(place158.tasks?.[place158.i]!==undefined)apply('place','div.panel')};
 const exchange=exchangeRender164;exchangeRender164=function(...a){exchange(...a);if(exchange164.i<3)apply('exchange','div.panel,section.panel')};
 const ten=tenRender143;tenRender143=function(...a){ten(...a);if(ten143.tasks?.[ten143.i])apply('ten','.ten143,.tenBox144')};
 const scene=sceneRender147;sceneRender147=function(...a){scene(...a);if(scene147.tasks?.[scene147.i])apply('scene','.tenBox144')};
 const fruit=fruitRender153;fruitRender153=function(...a){fruit(...a);apply('fruit','div[style*="grid-template-columns"],.fruitGraph692')};
 // Use the same presentation adapter on story and replay surfaces; no mutation observer that rewrites text.
 const render=hmRender;hmRender=function(...a){render(...a);dialogue(app.querySelector('.story707 .hmDialog'))};
})();
