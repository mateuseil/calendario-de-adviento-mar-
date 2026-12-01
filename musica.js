(()=>{
const music=document.getElementById('backgroundMusic'), button=document.getElementById('musicToggle'), volume=document.getElementById('musicVolume');
let wanted=true, busy=false;
try{const saved=localStorage.getItem('re_music_volume'); if(saved!==null)volume.value=String(Math.max(0,Math.min(100,Number(saved)||0))); wanted=localStorage.getItem('re_music_enabled')!=='0';}catch{}
music.volume=Number(volume.value)/100;
function sync(){const active=!music.paused;button.textContent=active?'Ⅱ MÚSICA':'▶ MÚSICA';button.setAttribute('aria-pressed',String(active));button.title=active?'Pausar Go Tell Aunt Rhody':'Reproducir Go Tell Aunt Rhody';}
function persist(){try{localStorage.setItem('re_music_enabled',wanted?'1':'0');localStorage.setItem('re_music_volume',volume.value)}catch{}}
async function start(){if(!wanted||busy||!music.paused)return;busy=true;try{await music.play();if(!wanted)music.pause()}catch{}finally{busy=false;sync()}}
button.addEventListener('click',()=>{if(!music.paused||busy){wanted=false;music.pause()}else{wanted=true;start()}persist();sync()});
volume.addEventListener('input',()=>{music.volume=Number(volume.value)/100;persist()});
for(const event of ['play','pause','ended','error'])music.addEventListener(event,sync);
function unlock(e){if(e.target.closest?.('#musicToggle'))return;if(wanted&&music.paused)start()}
document.addEventListener('click',unlock);document.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' ')unlock(e)});
sync();if(wanted)start();
})();