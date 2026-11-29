// Celebrate actual mastery thresholds without changing combat or reward rules.
const answer326=hmAnswer296;
hmAnswer296=function(i){const a=hmAdventureRun,k=a?.quiz296?.spell,owner=s;const before=HMMastery325.level(s.hmMastery325,k);answer326(i);if(owner!==s||!HMMastery325.keys.includes(k))return;const after=HMMastery325.level(s.hmMastery325,k);if(after<=before)return;const panel=app.querySelector('.quest286Controls')||app.querySelector('.hmPanel')||app;panel.insertAdjacentHTML('afterbegin',`<section class="level326" role="status"><span aria-hidden="true">✧</span><strong>${masteryNames325[k]}の 魔法が Lv${after} に なったよ！</strong><small>浄化力 +${after-1}　もっと 強く なったね！</small><button onclick="this.closest('.level326').remove()">つづける</button></section>`);};
// Art integration hook: preserve provisional SVG when approved image is absent.
const shadowFallback326=shadowArt323;
const HMShadowArt326=Object.freeze({});
shadowArt323=function(id){const src=HMShadowArt326[id];return src?`<img class="shadowArt326" src="${src}" alt="" onerror="this.replaceWith(document.createRange().createContextualFragment(shadowFallback326('${id}')))">`:shadowFallback326(id)};
