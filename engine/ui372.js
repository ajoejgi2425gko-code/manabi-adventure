// Recover onboarding completion from actual saved ownership and display.
const introStep372=hmIntroStep302;
hmIntroStep302=function(){const n=hmState();if(s.hmIntro302!=='skip'&&s.hmIntro302!=='done'&&n.kingdom.owned.includes('lamp')&&n.home.display.includes('lamp')){s.hmIntro302='done';save()}return introStep372()};
