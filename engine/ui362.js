const diary362=hmDiary;
hmDiary=function(){hmPage('おもいで アルバム',`<section class="journey330"><h3>リボンの たからものの ような おもいで</h3><div class="memory362"><button onclick="teaAlbum361()">☕ おちゃかい <small>${HMMemory361.read(s.hmTeaMemory361).length} まい</small></button><button onclick="hmDanceAlbum319()">👗 ダンス <small>${HMDanceMemory319.read(s.hmDanceMemory319).length} まい</small></button><button onclick="hmMityAlbum()">💗 ミティとの おもいで</button><button onclick="storyDiary362()">📖 ものがたり</button><button onclick="exploreAlbum248()">💎 たからもの</button></div><button class="secondary" onclick="hmRoomMenu301()">くらしへ もどる</button></section>`)};
function storyDiary362(){diary362();memoryBack362()}
function memoryBack362(){app.insertAdjacentHTML('beforeend','<button class="secondary" onclick="hmDiary()">おもいで アルバムへ</button>')}
const tea362=teaAlbum361;teaAlbum361=function(){tea362();memoryBack362()};
const dance362=hmDanceAlbum319;hmDanceAlbum319=function(){dance362();memoryBack362()};
const mity362=hmMityAlbum;hmMityAlbum=function(){mity362();memoryBack362()};
const treasure362=exploreAlbum248;exploreAlbum248=function(){treasure362();memoryBack362()};
