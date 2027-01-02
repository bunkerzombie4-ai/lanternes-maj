// Tuto navigateur sur console : son, manette, plein écran. Chaque étape se coche quand elle est faite.
(()=>{
// la Xbox ne se présente pas toujours comme telle : on le montre aussi sur tout écran non tactile (« Passer » sur ordinateur)
/* iPhone : le même message que Bunker Zombie (Safari ne laisse pas un jeu passer seul en plein écran) */
const IPHONE=/iPhone|iPod/.test(navigator.userAgent);
const APPLI_TIERCE=/Snapchat|Instagram|FBAN|FBAV|GSA\/|TikTok|musical_ly|BytedanceWebview|CriOS|FxiOS|EdgiOS/.test(navigator.userAgent);
function tutoIphone(){
  if(document.getElementById('tutoip'))return;
  const d=document.createElement('div'); d.id='tutoip';
  const partage='<svg width="17" height="20" viewBox="0 0 17 20" style="vertical-align:-4px" fill="none" stroke="#7fd0ff" stroke-width="2"><path d="M5 7H2v12h13V7h-3M8.5 13V2M4.5 5.5l4-4 4 4"/></svg>';
  const etape=(n,t)=>'<li><b>'+n+'</b><span>'+t+'</span></li>';
  const corps=navigator.standalone
    ?'<h2>Tu es déjà en plein écran</h2><p>Tourne ton téléphone pour voir le jeu en grand.</p>'
    :APPLI_TIERCE
    ?'<h2>Ouvre d’abord le jeu dans Safari</h2><p>Ici tu es dans une autre application (Snapchat, Google…) : le plein écran y est impossible.</p>'
      +'<ol>'+etape(1,'Ouvre <em>Safari</em> (la boussole bleue)')+etape(2,'Tape l’adresse :<br><em class="url">bunkzom.itch.io/lanterne</em>')+'</ol>'
      +'<a class="safari" href="x-safari-https://bunkzom.itch.io/lanterne" target="_top">🧭 OUVRIR DANS SAFARI</a><p>Rien ne se passe ? Suis les 2 étapes ci-dessus.</p>'
    :'<h2>Le vrai plein écran : une icône du jeu (à faire une seule fois)</h2><ol>'
      +etape(1,'En bas de Safari, touche <em>•••</em> puis <em>Partager</em> (ou directement '+partage+')')
      +etape(2,'Fais défiler et touche <em>Sur l’écran d’accueil</em><small>Absent ? « En voir plus » ou « Modifier les actions »</small>')
      +etape(3,'Laisse <em>Ouvrir comme app web</em> activé, puis <em>Ajouter</em>')
      +etape(4,'Lance la <em>nouvelle icône</em>, touche <em>Run game</em> et tourne le téléphone')+'</ol>'
      +'<p class="alt">Sans icône : le bouton à gauche de l’adresse (ou •••) puis « Masquer la barre d’outils ». Il reste une petite barre.</p>'
      +'<p>Ces boutons sont ceux de Safari, tout en bas : pas ceux dessinés ici.</p>';
  d.innerHTML='<style>#tutoip{position:fixed;inset:0;z-index:100001;background:radial-gradient(circle at 50% 20%,#243a6a,#070b18 75%);color:#fff;font:bold 14px "Trebuchet MS",sans-serif;display:flex;overflow:auto;text-align:center;touch-action:pan-y}'
   +'#tutoip .c{margin:auto;padding:8px 12px;max-width:760px;box-sizing:border-box;width:100%}'
   +'#tutoip h1{margin:0;font-size:min(9vw,9vh,40px);line-height:1.1;color:#ffd98a;text-shadow:0 3px 0 #000,0 0 18px rgba(255,190,80,.7)}'
   +'#tutoip h2{margin:4px 0 8px;font-size:min(4.6vw,5.6vh,19px);color:#ffd23c}'
   +'#tutoip ol{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:6px}'
   +'#tutoip li{display:flex;gap:8px;align-items:center;text-align:left;background:rgba(18,29,51,.95);border:2px solid #ffd23c;border-radius:12px;padding:7px 9px}'
   +'#tutoip li b{flex:none;width:24px;height:24px;line-height:24px;text-align:center;border-radius:12px;background:#8a5a16}'
   +'#tutoip em{font-style:normal;color:#7fd0ff}#tutoip em.url{user-select:text;-webkit-user-select:text;font-size:15px}'
   +'#tutoip small{display:block;font-size:11px;color:#cfc6d6;font-weight:normal}'
   +'#tutoip p{margin:6px 0;font:12px sans-serif;color:#cfc6d6}#tutoip p.alt{color:#fff}'
   +'#tutoip a.safari{display:inline-block;margin:10px 0 0;padding:12px 26px;border-radius:12px;background:#1d6fe0;border:3px solid #7fd0ff;color:#fff;font-size:19px;text-decoration:none}'
   +'#tutoip button{margin-top:4px;font:bold 18px "Trebuchet MS",sans-serif;color:#fff;background:#8a5a16;border:3px solid #ffd23c;border-radius:12px;padding:8px 34px}</style>'
   +'<div class="c"><h1>🏮 iPhone</h1>'+corps+'<button>'+(navigator.standalone?'OK':'JOUER ▶')+'</button></div>';
  document.body.appendChild(d);
  for(const ev of ['pointerdown','pointerup','touchstart','touchend','click'])d.addEventListener(ev,e=>e.stopPropagation(),{passive:true});
  const ouvert=performance.now();
  d.querySelector('button').addEventListener('click',()=>{ if(performance.now()-ouvert<400)return; d.remove(); });
}
window.tutoIphone=tutoIphone;
if(IPHONE&&!window.APK&&!navigator.standalone&&!/[?&](test|moitie=)/.test(location.search)&&(APPLI_TIERCE||/Safari\//.test(navigator.userAgent)))tutoIphone();
if(/Android|iPhone|iPad/i.test(navigator.userAgent))return;
window.__console=true;
if(/[?&]moitie=/.test(location.search))return;
let box=null,fait,sel,padAt,curAt,raf,prev=[],ouvertA,msg;
const plein=()=>!!(document.fullscreenElement||document.webkitFullscreenElement);
const css=`#tuto{position:fixed;inset:0;z-index:60;background:#0b1430ee;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1.6vh;padding:1vh 1vw;font-family:Trebuchet MS,sans-serif;color:#fff3da;text-align:center}
#tuto h2{font:bold 3.4vmin Georgia,serif;color:#ffd98a;margin:0;font-size:4.6vmin}
#tuto .cols{display:flex;gap:1.4vw;width:100%;justify-content:center}
#tuto .et{width:31%;max-width:44vmin;background:#121d33;border:.45vmin solid #4a628a;border-radius:1.6vmin;padding:1.4vmin;display:flex;flex-direction:column;align-items:center;gap:1vmin;opacity:.55}
#tuto .et.on{border-color:#ffd23c;opacity:1;animation:tu 1s infinite alternate}@keyframes tu{to{box-shadow:0 0 3vmin #ffd23c}}
#tuto .et.ok{border-color:#5be36a;opacity:1}
#tuto b{font-size:3.2vmin;color:#ffd98a}#tuto .ok b{color:#8f8}
#tuto p{margin:0;font-size:2.5vmin;line-height:1.35;min-height:10.2vmin}
#tuto .im{position:relative;width:100%;aspect-ratio:16/10;border-radius:1vmin;overflow:hidden;background:#000 url(img/tuto.jpg) center/cover}
#tuto .fl{position:absolute;left:54%;top:46%;width:5vmin;animation:fl .7s infinite alternate}@keyframes fl{to{transform:translate(1vmin,1vmin)}}
#tuto .rond{position:absolute;width:6.4vmin;height:6.4vmin;border-radius:50%;display:grid;place-items:center;font-weight:bold;font-size:3.6vmin;color:#fff}
#tuto .menu{position:absolute;right:4%;bottom:6%;width:74%;background:#2a2634;border:1px solid #888;border-radius:1vmin;padding:.7vmin;font-size:2.1vmin;text-align:center}
#tuto .menu span{display:block;background:#4a4658;border:.3vmin solid #ffd23c;border-radius:.6vmin;padding:.5vmin}#tuto .menu i{display:block;color:#aaa;font-style:normal;padding:.3vmin}
#tuto .tour{animation:tour 1.4s infinite}@keyframes tour{0%{box-shadow:0 0 0 0 #ffd23c}100%{box-shadow:0 0 0 2.4vmin #ffd23c00}}
#tuto .coche{font-size:5vmin;color:#5be36a;min-height:6vmin;line-height:6vmin}
#tuto .btns{display:flex;gap:2vw;min-height:7vmin}
#tuto button{font:bold 3vmin Trebuchet MS,sans-serif;background:#26395a;color:#fff;border:.45vmin solid #4a628a;border-radius:1.2vmin;padding:1.2vmin 3vmin;cursor:pointer}
#tuto button.sel{background:#8a5a20;border-color:#ffd23c;box-shadow:0 0 2vmin #ffb030}
#tuto .avis{font-size:2.4vmin;color:#ffd86a;min-height:3vmin}
#tuto .passer{position:absolute;right:2vw;bottom:2vh;font-size:2.4vmin;padding:.8vmin 2vmin}`;
const fleche='<svg class="fl" viewBox="-2 -2 26 36"><path d="M0 0V26L7 20L12 31L17 29L12 18H21Z" fill="#fff" stroke="#111" stroke-width="2"/></svg>';
const T=[['1 · LE SON','Mets le curseur sur le jeu<br>et appuie sur <b>A</b>',fleche+'<div class="rond" style="right:5%;bottom:7%;background:#2fa33a">A</div>'],
  ['2 · LA MANETTE','Curseur sur le jeu, maintiens <b>☰</b>,<br>choisis « Contrôles de jeu »<br>et valide avec <b>A</b>.<br>Puis appuie encore sur <b>A</b>','<div class="menu"><span>Utiliser les contrôles de jeu</span><i>Actualiser</i></div><div class="rond tour" style="left:4%;bottom:8%;background:#222">☰</div>'],
  ['3 · PLEIN ÉCRAN','Avec la manette, choisis<br>le bouton en bas<br>et appuie sur <b>A</b>','<div class="rond" style="left:50%;top:50%;width:70%;height:24%;transform:translate(-50%,-50%);border-radius:1vmin;background:#8a5a20;border:.4vmin solid #ffd23c;font-size:2.8vmin">⛶ Plein écran</div>']];
const etape=()=>!fait[0]?0:!fait[1]?1:!fait[2]?2:3;
// les boutons sont toujours là : si une étape n'est pas détectée, on n'est jamais bloqué
const actions=()=>etape()===3?[['fin','CONTINUER ▶']]:[['fs','⛶ PLEIN ÉCRAN'],['fin','JOUER ▶']];
let vu='';
function dessine(){
  if(!box)return;const e=etape(),a=actions();sel=Math.min(sel,Math.max(0,a.length-1));
  const k=fait.join()+sel+msg;if(k===vu)return;vu=k;
  box.querySelectorAll('.et').forEach((d,i)=>{d.className='et'+(fait[i]?' ok':i===e?' on':'');d.querySelector('.coche').textContent=fait[i]?'✔':'';});
  box.querySelector('h2').textContent=e===3?'C’est prêt, bonne aventure !':'DEPUIS UN NAVIGATEUR SUR CONSOLE : 3 ÉTAPES';
  box.querySelector('.btns').innerHTML=a.map((x,i)=>'<button data-a="'+x[0]+'"'+(i===sel?' class="sel"':'')+'>'+x[1]+'</button>').join('');
  box.querySelector('.avis').textContent=msg;
}
function faire(a){
  if(a==='fin'){fermer();return;}
  const el=document.documentElement,go=el.requestFullscreen||el.webkitRequestFullscreen;
  const non=()=>{msg='Refusé avec la manette : reprends le curseur (maintiens ☰) et clique sur le bouton.';dessine();};
  if(!go){non();return;}try{go.call(el)?.catch(non);}catch{non();}
}
function boucle(){
  if(!box)return;raf=requestAnimationFrame(boucle);
  let l=[];try{l=[...(navigator.getGamepads?.()||[])].filter(Boolean);}catch{}
  const b=[],gp=l[0];if(gp){gp.buttons.forEach((x,i)=>b[i]=x.pressed);if(gp.axes[0]<-.6)b[14]=true;if(gp.axes[0]>.6)b[15]=true;if(Math.abs(gp.axes[1])>.6)b[12]=true;}
  const neuf=i=>b[i]&&!prev[i];
  if(performance.now()-ouvertA>600){
    if(b.some((v,i)=>v&&i!==9))padAt=performance.now();
    const pret=fait[1]; // le premier appui sert à reconnaître la manette, il ne valide rien
    if(padAt>0&&padAt>curAt+400)fait[0]=fait[1]=true; // le curseur ne bouge plus : on est en mode manette
    if(plein())fait[2]=true;
    const a=actions();
    if(pret){if(neuf(14))sel=0;if(neuf(15))sel=a.length-1;if(neuf(0)&&a[sel])faire(a[sel][0]);}
  }
  prev=b;dessine();
}
function fermer(){cancelAnimationFrame(raf);box.remove();box=null;setTimeout(()=>window.__tuto=false,300);}
window.ouvrirTuto=()=>{
  if(box)return;fait=[false,false,false];sel=0;padAt=0;curAt=0;msg='';vu='';prev=[];ouvertA=performance.now();window.__tuto=true;
  box=document.createElement('div');box.id='tuto';
  box.innerHTML='<style>'+css+'</style><h2></h2><div class="cols">'+T.map(t=>'<div class="et"><b>'+t[0]+'</b><p>'+t[1]+'</p><div class="im">'+t[2]+'</div><div class="coche"></div></div>').join('')+'</div><div class="btns"></div><div class="avis"></div><button class="passer" data-a="fin">Passer ▶</button>';
  document.body.appendChild(box);
  box.addEventListener('click',e=>{e.stopPropagation();const x=e.target.closest('[data-a]');if(x)faire(x.dataset.a);});
  box.addEventListener('pointerdown',()=>{fait[0]=true;curAt=performance.now();});
  box.addEventListener('pointermove',()=>{curAt=performance.now();});
  dessine();raf=requestAnimationFrame(boucle);
};
addEventListener('keydown',e=>{if(box){e.preventDefault();e.stopImmediatePropagation();}},true);
// dès le démarrage (après le logo du studio), sans attendre le chargement du jeu
if(!/[?&]test/.test(location.search))setTimeout(()=>window.ouvrirTuto(),3800);
})();
