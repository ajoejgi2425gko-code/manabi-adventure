/* dev823: accepted moon-dress worried reaction. Other costumes and modes unchanged. */
(()=>{
 const previous=learningPortrait292;
 learningPortrait292=function(outfit,mode){
  // dev828: costume-matched thinking and worried expressions.
  if(outfit===4&&mode==='ready')return 'assets/ribbon828-ball-think.webp';
  if(outfit===4&&mode==='retry')return 'assets/ribbon828-ball-worried.webp';
  // dev827: matched floral ball dress, joy only.
  if(outfit===4&&mode==='success')return 'assets/ribbon827-ball-joy.webp';
  if(outfit===3&&mode==='ready')return 'assets/ribbon833-moon-think.webp';
  if(outfit===3&&mode==='success')return 'assets/ribbon833-moon-joy.webp';
  if(outfit===3&&mode==='retry')return 'assets/ribbon823-moon-worried.webp';
  return previous.apply(this,arguments);
 };
})();
