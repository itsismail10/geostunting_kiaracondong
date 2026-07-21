// ===== Data stunting per kelurahan Kecamatan Kiaracondong 2022-2025 =====
// Sumber: Publikasi Data Stunting Tahun 2022-2025 (e-PPGBM, Dinas Kesehatan Kota Bandung)
const YEARS=[2025,2024,2023,2022];
const DATA={
  2022:[
    {nama:'Babakan Sari',kasus:89,prev:5.35,balita:1664},
    {nama:'Babakan Surabaya',kasus:31,prev:3.10,balita:1000},
    {nama:'Cicaheum',kasus:22,prev:2.90,balita:759},
    {nama:'Sukapura',kasus:45,prev:3.25,balita:1385},
    {nama:'Kebon Jayanti',kasus:14,prev:2.19,balita:639},
    {nama:'Kebon Kangkung',kasus:16,prev:2.67,balita:599}
  ],
  2023:[
    {nama:'Babakan Sari',kasus:143,prev:9.77,balita:1464},
    {nama:'Babakan Surabaya',kasus:48,prev:5.08,balita:945},
    {nama:'Cicaheum',kasus:31,prev:4.16,balita:745},
    {nama:'Sukapura',kasus:121,prev:10.63,balita:1138},
    {nama:'Kebon Jayanti',kasus:41,prev:7.50,balita:547},
    {nama:'Kebon Kangkung',kasus:48,prev:8.36,balita:574}
  ],
  2024:[
    {nama:'Babakan Sari',kasus:181,prev:13.06,balita:1386},
    {nama:'Babakan Surabaya',kasus:72,prev:8.90,balita:809},
    {nama:'Cicaheum',kasus:55,prev:8.20,balita:671},
    {nama:'Sukapura',kasus:143,prev:13.28,balita:1077},
    {nama:'Kebon Jayanti',kasus:93,prev:17.38,balita:535},
    {nama:'Kebon Kangkung',kasus:72,prev:14.12,balita:510}
  ],
  2025:[
    {nama:'Babakan Sari',kasus:142,prev:10.25,balita:1385},
    {nama:'Babakan Surabaya',kasus:63,prev:7.97,balita:790},
    {nama:'Cicaheum',kasus:47,prev:7.40,balita:635},
    {nama:'Sukapura',kasus:98,prev:9.19,balita:1066},
    {nama:'Kebon Jayanti',kasus:80,prev:14.90,balita:537},
    {nama:'Kebon Kangkung',kasus:67,prev:13.90,balita:482}
  ]
};
let curYear=2025, curFilter='all', KEL=[], sorted=[];
function computeYear(y){curYear=y;KEL=DATA[y].map(function(o){return Object.assign({},o);});sorted=KEL.slice().sort(function(a,b){return b.prev-a.prev;});sorted.forEach(function(k,i){k.rank=i+1;});}
function totals(y){var d=DATA[y],k=0,b=0;d.forEach(function(x){k+=x.kasus;b+=x.balita;});return{kasus:k,balita:b,prev:b?k/b*100:0};}
function fmt(p){return Number(p).toFixed(1).replace('.',',');}
function color(p){return p>=13?'#d73027':p>=10?'#f46d43':p>=8?'#fdae61':p>=5?'#fee08b':'#a6d96a';}
function pill(p){return p>=13?'<span class="gs-pill pill-high">Prioritas Tinggi</span>':p>=9?'<span class="gs-pill pill-mid">Sedang</span>':'<span class="gs-pill pill-low">Rendah</span>';}
function rankBadge(r){const c=r===1?'#d73027':r===2?'#f46d43':r===3?'#fdae61':'#94a3b8';return '<span class="gs-rank" style="background:'+c+'">'+r+'</span>';}
function setTxt(id,v){var el=document.getElementById(id);if(el)el.textContent=v;}

function renderKPI(){var t=totals(curYear);var hi=sorted.filter(function(k){return k.prev>=13;}).length;setTxt('kpiKasus',t.kasus);setTxt('kpiBalita',t.balita.toLocaleString('id-ID'));setTxt('kpiPrev',fmt(t.prev)+'%');setTxt('kpiKel','6');setTxt('kpiHigh',hi);setTxt('kpiYear','Data Tahun '+curYear);}

function renderPriority(){var el=document.getElementById('priorityTxt');if(!el)return;var t=sorted.slice(0,2);el.innerHTML='Berdasarkan prevalensi tertinggi tahun '+curYear+' dan pola sebaran yang mengelompok, intervensi gizi &amp; pemantauan sebaiknya diprioritaskan pada <b>'+t[0].nama+' ('+fmt(t[0].prev)+'%)</b> dan <b>'+t[1].nama+' ('+fmt(t[1].prev)+'%)</b> yang tergolong prioritas tinggi.';}

function renderMini(){let h='';var max=sorted[0]?sorted[0].prev:1;sorted.forEach(function(k){var w=(k.prev/max*100).toFixed(0);h+='<div class="gs-mbar"><span class="name">'+k.nama+'</span><div class="track"><div class="fill" style="width:'+w+'%;background:'+color(k.prev)+'"></div></div><span class="val">'+fmt(k.prev)+'%</span></div>';});var mb=document.getElementById('miniBars');if(mb)mb.innerHTML=h;}

function renderTable(filterNama){let h='';sorted.forEach(function(k){var dim=(filterNama&&filterNama!=='all'&&k.nama!==filterNama)?' style="opacity:.32"':'';h+='<tr'+dim+'><td><b>'+k.nama+'</b></td><td>'+k.balita.toLocaleString('id-ID')+'</td><td>'+k.kasus+'</td><td>'+pill(k.prev)+' '+fmt(k.prev)+'%</td><td>'+rankBadge(k.rank)+'</td></tr>';});var tb=document.getElementById('tblBody');if(tb)tb.innerHTML=h;var note=document.getElementById('tblNote');if(note){var t=totals(curYear);note.innerHTML='Data tahun <b>'+curYear+'</b>: <b>'+t.kasus+' kasus stunting</b> dari '+t.balita.toLocaleString('id-ID')+' balita (prevalensi '+fmt(t.prev)+'%). Tren total kasus 2022&rarr;2025: 217 &rarr; 432 &rarr; 616 &rarr; 497. Sumber: Publikasi Data Stunting Tahun 2022&ndash;2025 (e-PPGBM, Dinkes Kota Bandung).';}}

function fillFilter(){var s=document.getElementById('filterKel');if(!s)return;s.innerHTML='<option value="all">Semua Kelurahan</option>';DATA[2025].forEach(function(k){var o=document.createElement('option');o.value=k.nama;o.textContent=k.nama;s.appendChild(o);});}
function normNama(s){return (s||'').toString().toLowerCase().replace(/[^a-z]/g,'');}
function postFocus(nama){['mapDash','mapPeta'].forEach(function(id){var f=document.getElementById(id);if(f&&f.contentWindow){f.contentWindow.postMessage({type:'gsFocusKel',nama:nama},'*');}});}
function focusKelurahan(v){curFilter=v;renderTable(v);renderSearchResult(v);postFocus(v&&v!=='all'?v:'all');var sel=document.getElementById('filterKel');if(sel&&sel.value!==v)sel.value=v;}
function searchKelurahan(){var q=(document.getElementById('searchKel').value||'').trim();var box=document.getElementById('searchResult');if(!q){focusKelurahan('all');return;}var nq=normNama(q);var found=KEL.find(function(k){var n=normNama(k.nama);return n===nq||n.indexOf(nq)>-1||nq.indexOf(n)>-1;});if(found){focusKelurahan(found.nama);}else if(box){box.innerHTML='<div class="gs-noresult">Kelurahan "'+q+'" tidak ditemukan. Coba: Babakan Sari, Babakan Surabaya, Cicaheum, Kebon Kangkung, Kebon Jayanti, Sukapura.</div>';}}
function renderSearchResult(v){var box=document.getElementById('searchResult');if(!box)return;if(!v||v==='all'){box.innerHTML='';return;}var k=KEL.find(function(x){return x.nama===v;});if(!k){box.innerHTML='';return;}box.innerHTML='<div class="gs-sr-card"><div class="gs-sr-h">'+k.nama+' '+pill(k.prev)+' <span class="gs-sr-yr">'+curYear+'</span></div><div class="gs-sr-grid"><div><span>Prevalensi</span><b>'+fmt(k.prev)+'%</b></div><div><span>Kasus</span><b>'+k.kasus+'</b></div><div><span>Balita</span><b>'+k.balita.toLocaleString('id-ID')+'</b></div><div><span>Ranking</span><b>#'+k.rank+'</b></div></div></div>';}
function printMap(iframeId){var f=document.getElementById(iframeId);if(f&&f.contentWindow){try{f.contentWindow.focus();f.contentWindow.print();}catch(e){window.print();}}}

function changeYear(v){computeYear(parseInt(v,10));renderAll();}
function renderAll(){renderMini();renderTable(curFilter);renderKPI();renderPriority();renderSearchResult(curFilter&&curFilter!=='all'?curFilter:'all');}

function downloadCSV(){let c='Tahun,Kelurahan,Jumlah Balita,Kasus,Prevalensi (%),Ranking\n';YEARS.slice().sort().forEach(function(y){var d=DATA[y].slice().sort(function(a,b){return b.prev-a.prev;});d.forEach(function(k,i){c+=y+','+k.nama+','+k.balita+','+k.kasus+','+fmt(k.prev)+','+(i+1)+'\n';});});const b=new Blob([c],{type:'text/csv'});const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='data-stunting-kiaracondong-2022-2025.csv';a.click();}

// ===== Data kemiskinan & kesejahteraan keluarga (DTSEN Triwulan II Kemensos RI) =====
const POV=[
  {nama:'Babakan Sari',miskin:6686,cukup:3755,sejahtera:24370,belum:2469,total:37280},
  {nama:'Sukapura',miskin:5155,cukup:3260,sejahtera:18201,belum:1459,total:28075},
  {nama:'Babakan Surabaya',miskin:4226,cukup:2763,sejahtera:12387,belum:1340,total:20716},
  {nama:'Cicaheum',miskin:4395,cukup:1668,sejahtera:10229,belum:1227,total:17519},
  {nama:'Kebon Jayanti',miskin:3208,cukup:1376,sejahtera:7613,belum:773,total:12970},
  {nama:'Kebon Kangkung',miskin:3112,cukup:1145,sejahtera:7435,belum:902,total:12594}
];
function idn(n){return Number(n).toLocaleString('id-ID');}
function povPct(o,key){return o.total?(o[key]/o.total*100):0;}
function renderPov(){
  var s=POV.slice().sort(function(a,b){return povPct(b,'miskin')-povPct(a,'miskin');});
  var bars='';
  s.forEach(function(o){
    var m=povPct(o,'miskin'),c=povPct(o,'cukup'),sj=povPct(o,'sejahtera'),bl=povPct(o,'belum');
    bars+='<div class="gs-pov-row"><div class="gs-pov-name">'+o.nama+'<small>'+fmt(m)+'% miskin</small></div>'+
      '<div class="gs-pov-stack">'+
      '<div class="seg" style="width:'+m+'%;background:#d73027" title="Miskin: '+idn(o.miskin)+'"></div>'+
      '<div class="seg" style="width:'+c+'%;background:#f59e0b" title="Cukup: '+idn(o.cukup)+'"></div>'+
      '<div class="seg" style="width:'+sj+'%;background:#0d9488" title="Sejahtera: '+idn(o.sejahtera)+'"></div>'+
      '<div class="seg" style="width:'+bl+'%;background:#cbd5e1" title="Belum Pemeringkatan: '+idn(o.belum)+'"></div>'+
      '</div></div>';
  });
  var el=document.getElementById('povBars');if(el)el.innerHTML=bars;
  var rows='';
  s.forEach(function(o){rows+='<tr><td><b>'+o.nama+'</b></td><td>'+idn(o.miskin)+'</td><td>'+idn(o.cukup)+'</td><td>'+idn(o.sejahtera)+'</td><td>'+idn(o.belum)+'</td><td>'+idn(o.total)+'</td></tr>';});
  rows+='<tr class="gs-pov-total"><td><b>TOTAL</b></td><td><b>26.782</b></td><td><b>13.967</b></td><td><b>80.235</b></td><td><b>8.170</b></td><td><b>129.154</b></td></tr>';
  var tb=document.getElementById('povBody');if(tb)tb.innerHTML=rows;
}
function downloadPovCSV(){
  var c='Kelurahan,Miskin (Desil 1-4),Cukup (Desil 5),Sejahtera (Desil 6-10),Belum Pemeringkatan,Anggota Keluarga\n';
  POV.forEach(function(o){c+=o.nama+','+o.miskin+','+o.cukup+','+o.sejahtera+','+o.belum+','+o.total+'\n';});
  c+='TOTAL,26782,13967,80235,8170,129154\n';
  var b=new Blob([c],{type:'text/csv'});var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='data-kemiskinan-kiaracondong.csv';a.click();
}

// ===== Navigasi antar halaman =====
function nav(el){gotoPage(el.dataset.pg);return false;}
function gotoPage(pg){
  document.querySelectorAll('.gs-page').forEach(p=>p.classList.remove('active'));
  document.getElementById('page-'+pg).classList.add('active');
  document.querySelectorAll('.gs-menu a').forEach(a=>a.classList.toggle('active',a.dataset.pg===pg));
  document.getElementById('gsmenu').classList.remove('open');
  window.scrollTo(0,0);
  if(window.gsRevealScan)window.gsRevealScan(pg);
}
// ===== Data kepadatan penduduk per kelurahan =====
const DENS=[
  {nama:'Babakan Sari',luas:1.15,pctLuas:19.83,l:19382,p:19363,jml:38745,pctPend:29.12,kepadatan:33691,klas:'TINGGI'},
  {nama:'Sukapura',luas:2.01,pctLuas:34.65,l:14249,p:14115,jml:28364,pctPend:21.32,kepadatan:14111,klas:'RENDAH'},
  {nama:'Babakan Surabaya',luas:0.83,pctLuas:14.31,l:10718,p:10667,jml:21385,pctPend:16.07,kepadatan:25765,klas:'TINGGI'},
  {nama:'Cicaheum',luas:0.94,pctLuas:16.21,l:9032,p:8961,jml:17993,pctPend:13.52,kepadatan:19141,klas:'SEDANG'},
  {nama:'Kebon Jayanti',luas:0.29,pctLuas:5,l:6725,p:6690,jml:13415,pctPend:10.08,kepadatan:46259,klas:'SANGAT PADAT'},
  {nama:'Kebon Kangkung',luas:0.58,pctLuas:10,l:6544,p:6617,jml:13161,pctPend:9.89,kepadatan:22691,klas:'TINGGI'}
];
function fmt2(p){return Number(p).toFixed(2).replace('.',',');}
function klasColor(k){k=(k||'').toUpperCase();return k==='SANGAT PADAT'?'#b91c1c':k==='TINGGI'?'#ef4444':k==='SEDANG'?'#f59e0b':'#0d9488';}
function renderDens(){
  var s=DENS.slice().sort(function(a,b){return b.kepadatan-a.kepadatan;});
  var max=Math.max.apply(null,s.map(function(o){return o.kepadatan;}));
  var bars='';
  s.forEach(function(o){
    var w=max?(o.kepadatan/max*100):0;
    bars+='<div class="gs-dens-row"><div class="gs-dens-name">'+o.nama+'</div>'+
      '<div class="gs-dens-track"><div class="gs-dens-fill" style="width:'+w+'%;background:'+klasColor(o.klas)+'"></div></div>'+
      '<div class="gs-dens-val">'+idn(o.kepadatan)+'</div></div>';
  });
  var el=document.getElementById('densBars');if(el)el.innerHTML=bars;
  var rows='';
  s.forEach(function(o){rows+='<tr><td><b>'+o.nama+'</b></td><td>'+fmt2(o.luas)+'</td><td>'+fmt2(o.pctLuas)+'%</td><td>'+idn(o.l)+'</td><td>'+idn(o.p)+'</td><td>'+idn(o.jml)+'</td><td>'+fmt2(o.pctPend)+'%</td><td><b>'+idn(o.kepadatan)+'</b></td><td><span class="gs-dens-badge" style="background:'+klasColor(o.klas)+'">'+o.klas+'</span></td></tr>';});
  rows+='<tr class="gs-pov-total"><td><b>KIARACONDONG</b></td><td><b>5,80</b></td><td><b>100%</b></td><td><b>66.650</b></td><td><b>66.413</b></td><td><b>133.063</b></td><td><b>100%</b></td><td><b>22.942</b></td><td><b>&mdash;</b></td></tr>';
  var tb=document.getElementById('densBody');if(tb)tb.innerHTML=rows;
}
function downloadDensCSV(){
  var c='Kelurahan,Luas (km2),% Luas,Laki-laki,Perempuan,Jumlah,% Distribusi Penduduk,Kepadatan (jiwa per km2),Klasifikasi\n';
  DENS.forEach(function(o){c+=o.nama+','+o.luas+','+o.pctLuas+','+o.l+','+o.p+','+o.jml+','+o.pctPend+','+o.kepadatan+','+o.klas+'\n';});
  c+='KIARACONDONG,5.80,100,66650,66413,133063,100,22942,-\n';
  var b=new Blob([c],{type:'text/csv'});var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='kepadatan-penduduk-kiaracondong.csv';a.click();
}
// ===== Data akses sarana air minum (TW 2 Tahun 2026, Dinkes Kota Bandung) =====
const AIR=[
  {nama:'Babakan Sari',kk:6603,ada:6537,ikl:4911,kkms:5011,pct:75.89,prev:10.25},
  {nama:'Babakan Surabaya',kk:4667,ada:4620,ikl:3475,kkms:3601,pct:77.16,prev:7.97},
  {nama:'Cicaheum',kk:4351,ada:4307,ikl:3239,kkms:3286,pct:75.52,prev:7.40},
  {nama:'Kebon Kangkung',kk:2850,ada:2822,ikl:2125,kkms:2196,pct:77.05,prev:13.90},
  {nama:'Kebon Jayanti',kk:2237,ada:2215,ikl:1667,kkms:1673,pct:74.79,prev:14.90},
  {nama:'Sukapura',kk:6324,ada:6261,ikl:4706,kkms:4791,pct:75.76,prev:9.19}
];
function airColor(p){return p>=77?'#0d9488':p>=76?'#22a58b':p>=75?'#f59e0b':'#ef4444';}
function renderAir(){
  var s=AIR.slice().sort(function(a,b){return b.pct-a.pct;});
  var min=Math.min.apply(null,s.map(function(o){return o.pct;}));
  var max=Math.max.apply(null,s.map(function(o){return o.pct;}));
  var bars='';
  s.forEach(function(o){
    var w=45+((o.pct-min)/((max-min)||1))*55;
    bars+='<div class="gs-dens-row"><div class="gs-dens-name">'+o.nama+'</div>'+
      '<div class="gs-dens-track"><div class="gs-dens-fill" style="width:'+w.toFixed(0)+'%;background:'+airColor(o.pct)+'"></div></div>'+
      '<div class="gs-dens-val">'+fmt2(o.pct)+'%</div></div>';
  });
  var el=document.getElementById('airBars');if(el)el.innerHTML=bars;
  var rows='';
  var sp=AIR.slice().sort(function(a,b){return b.prev-a.prev;});
  sp.forEach(function(o){rows+='<tr><td><b>'+o.nama+'</b></td><td>'+idn(o.kk)+'</td><td>'+idn(o.ada)+'</td><td>'+idn(o.ikl)+'</td><td>'+idn(o.kkms)+'</td><td><b>'+fmt2(o.pct)+'%</b></td><td>'+fmt(o.prev)+'%</td></tr>';});
  rows+='<tr class="gs-pov-total"><td><b>KIARACONDONG</b></td><td><b>27.032</b></td><td><b>26.762</b></td><td><b>20.124</b></td><td><b>20.558</b></td><td><b>76,03%</b></td><td><b>10,2%</b></td></tr>';
  var tb=document.getElementById('airBody');if(tb)tb.innerHTML=rows;
}
function downloadAirCSV(){
  var c='Kelurahan,Jumlah KK,Sarana Air Minum Ada,Diawasi/IKL,KK Akses Sarana MS,% Akses Air Minum MS,Prevalensi Stunting (%)\n';
  AIR.forEach(function(o){c+=o.nama+','+o.kk+','+o.ada+','+o.ikl+','+o.kkms+','+o.pct+','+o.prev+'\n';});
  c+='KIARACONDONG,27032,26762,20124,20558,76.03,10.2\n';
  var b=new Blob([c],{type:'text/csv'});var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='akses-air-minum-kiaracondong-tw2-2026.csv';a.click();
}
computeYear(2025);fillFilter();renderAll();renderPov();renderDens();renderAir();

// ===== Fullscreen map (desktop: Fullscreen API; smartphone: fallback CSS) =====
function gsSetFsBtn(btn, on){
  if(!btn) return;
  btn.classList.toggle('is-fs', on);
  var sp = btn.querySelector('span'); if(sp) sp.textContent = on ? 'Keluar' : 'Layar Penuh';
}
function gsMapResize(iframe){
  try{ if(iframe && iframe.contentWindow) iframe.contentWindow.postMessage({type:'gsResize'}, '*'); }catch(e){}
}
function gsEnterPseudoFS(wrap, iframe, btn){
  wrap.classList.add('gs-pseudo-fs');
  document.body.classList.add('gs-fs-lock');
  gsSetFsBtn(btn, true);
  setTimeout(function(){ gsMapResize(iframe); }, 60);
  setTimeout(function(){ gsMapResize(iframe); }, 350);
}
function gsExitPseudoFS(wrap, iframe, btn){
  wrap.classList.remove('gs-pseudo-fs');
  document.body.classList.remove('gs-fs-lock');
  gsSetFsBtn(btn, false);
  setTimeout(function(){ gsMapResize(iframe); }, 60);
}
function toggleFS(iframeId){
  var el = document.getElementById(iframeId);
  var wrap = el.closest('.gs-map-wrap') || el.parentElement;
  var btn = el.nextElementSibling;
  var isPseudo = wrap.classList.contains('gs-pseudo-fs');
  if(isPseudo){ gsExitPseudoFS(wrap, el, btn); return; }
  var isNativeFs = document.fullscreenElement || document.webkitFullscreenElement;
  if(isNativeFs){
    var ex = document.exitFullscreen || document.webkitExitFullscreen || document.mozCancelFullScreen || document.msExitFullscreen;
    if(ex) ex.call(document);
    gsSetFsBtn(btn, false);
    setTimeout(function(){ gsMapResize(el); }, 60);
    return;
  }
  var canNative = !!(document.fullscreenEnabled || document.webkitFullscreenEnabled) && !!(wrap.requestFullscreen || wrap.webkitRequestFullscreen || wrap.msRequestFullscreen);
  if(canNative){
    var req = wrap.requestFullscreen || wrap.webkitRequestFullscreen || wrap.msRequestFullscreen;
    try{
      var r = req.call(wrap);
      gsSetFsBtn(btn, true);
      setTimeout(function(){ gsMapResize(el); }, 120);
      if(r && r.catch){ r.catch(function(){ gsEnterPseudoFS(wrap, el, btn); }); }
    }catch(e){ gsEnterPseudoFS(wrap, el, btn); }
  } else {
    gsEnterPseudoFS(wrap, el, btn);
  }
}
function gsResetAllFsBtns(){ document.querySelectorAll('.gs-fs-btn').forEach(function(btn){ gsSetFsBtn(btn, false); }); }
document.addEventListener('fullscreenchange', function(){ if(!document.fullscreenElement){ gsResetAllFsBtns(); } });
document.addEventListener('webkitfullscreenchange', function(){ if(!document.webkitFullscreenElement){ gsResetAllFsBtns(); } });
document.addEventListener('keydown', function(e){
  if(e.key==='Escape' || e.keyCode===27){
    var w = document.querySelector('.gs-map-wrap.gs-pseudo-fs');
    if(w){ gsExitPseudoFS(w, w.querySelector('iframe.gs-map'), w.querySelector('.gs-fs-btn')); }
  }
});


// ===== Edukasi: tutorial interaktif =====
var TUTORIAL=[
  {ic:'\uD83D\uDCCA',t:'Buka Menu Dashboard',d:'Mulai dari Dashboard untuk melihat ringkasan angka kunci: jumlah kasus stunting, jumlah balita, prevalensi (%), serta kelurahan prioritas.',pg:'dashboard',btn:'Buka Dashboard'},
  {ic:'\uD83D\uDD0E',t:'Cari & Filter Kelurahan',d:'Gunakan kolom pencarian atau filter kelurahan dan pilihan tahun (2022\u20132025) untuk melihat data spesifik per wilayah dan perubahannya antar tahun.',pg:'dashboard',btn:'Coba Filter'},
  {ic:'\uD83D\uDDFA\uFE0F',t:'Jelajahi Peta WebGIS',d:'Pada menu Peta Sebaran, aktifkan atau nonaktifkan layer seperti prevalensi stunting, jangkauan Posyandu, dan Puskesmas. Klik area untuk melihat detailnya.',pg:'peta',btn:'Buka Peta'},
  {ic:'\uD83D\uDCC8',t:'Analisis Data Pendukung',d:'Telusuri tabel Kemiskinan dan Kepadatan Penduduk di Dashboard untuk memahami faktor spasial yang berkaitan dengan risiko stunting.',pg:'dashboard',btn:'Lihat Analisis'},
  {ic:'\u2B07\uFE0F',t:'Unduh Data (CSV)',d:'Setiap tabel memiliki tombol \u201CUnduh Data (CSV)\u201D sehingga kamu dapat mengolah data lebih lanjut untuk laporan maupun penelitian.',pg:'dashboard',btn:'Ke Dashboard'}
];
var tutIdx=0;
function renderTut(){
  var el=document.getElementById('tutStage');if(!el)return;
  var n=TUTORIAL.length;if(tutIdx<0)tutIdx=0;if(tutIdx>n-1)tutIdx=n-1;
  var s=TUTORIAL[tutIdx];
  var dots='';for(var i=0;i<n;i++){dots+='<span class="gs-tut-dot'+(i===tutIdx?' on':'')+'" onclick="tutGo('+i+')"></span>';}
  el.innerHTML='<div class="gs-tut-body"><div class="gs-tut-ic">'+s.ic+'</div>'+
    '<div class="gs-tut-txt"><div class="gs-tut-step">Langkah '+(tutIdx+1)+' dari '+n+'</div>'+
    '<h3>'+s.t+'</h3><p>'+s.d+'</p>'+
    '<button class="gs-tut-open" onclick="gotoPage(\''+s.pg+'\')">'+s.btn+' &rarr;</button></div></div>'+
    '<div class="gs-tut-foot"><button class="gs-tut-nav" onclick="tutMove(-1)"'+(tutIdx===0?' disabled':'')+'>&larr; Sebelumnya</button>'+
    '<div class="gs-tut-dots">'+dots+'</div>'+
    '<button class="gs-tut-nav primary" onclick="tutMove(1)"'+(tutIdx===n-1?' disabled':'')+'>Berikutnya &rarr;</button></div>';
}
function tutMove(d){tutIdx+=d;renderTut();}
function tutGo(i){tutIdx=i;renderTut();}

// ===== Edukasi: kuis interaktif =====
var QUIZ=[
  {q:'Apa definisi stunting?',opts:['Berat badan berlebih pada balita','Gagal tumbuh akibat kekurangan gizi kronis','Penyakit menular akut','Alergi makanan pada anak'],a:1,e:'Stunting adalah kondisi gagal tumbuh (tinggi badan di bawah standar usia) akibat kekurangan gizi kronis, terutama pada 1.000 HPK.'},
  {q:'Kapan periode \u201C1.000 Hari Pertama Kehidupan\u201D berlangsung?',opts:['Sejak lahir hingga usia 3 tahun','Sejak kehamilan hingga usia 2 tahun','Usia 2 sampai 5 tahun','Satu tahun pertama setelah lahir'],a:1,e:'1.000 HPK dihitung sejak masa kehamilan (\u00B1270 hari) hingga anak berusia 2 tahun (730 hari).'},
  {q:'Manakah upaya pencegahan stunting yang tepat?',opts:['Memberi MPASI sejak bayi baru lahir','ASI eksklusif selama 6 bulan pertama','Menghindari imunisasi','Mengurangi kunjungan ke Posyandu'],a:1,e:'ASI eksklusif selama 6 bulan pertama merupakan salah satu kunci utama pencegahan stunting.'},
  {q:'Faktor spasial apa yang menonjol di wilayah padat seperti Kiaracondong?',opts:['Ketinggian wilayah','Kepadatan permukiman & sanitasi','Jarak ke pantai','Suhu udara'],a:1,e:'Di perkotaan padat, kepadatan permukiman, sanitasi, dan akses layanan kesehatan menjadi faktor spasial yang penting.'}
];
var quizIdx=0,quizScore=0,quizAns=false;
function renderQuiz(){
  var el=document.getElementById('quizStage');if(!el)return;
  if(quizIdx>=QUIZ.length){
    var pct=Math.round(quizScore/QUIZ.length*100);
    var msg=pct>=75?'Hebat! Pemahamanmu tentang stunting sangat baik.':pct>=50?'Bagus! Terus tingkatkan pemahamanmu.':'Ayo pelajari lagi materi edukasi di atas.';
    el.innerHTML='<div class="gs-quiz-done"><div class="gs-quiz-score">'+quizScore+'/'+QUIZ.length+'</div><p><b>'+msg+'</b></p><button class="gs-tut-nav primary" onclick="quizRestart()">Ulangi Kuis &#8635;</button></div>';
    return;
  }
  var qz=QUIZ[quizIdx];var opts='';
  qz.opts.forEach(function(o,i){opts+='<button class="gs-quiz-opt" data-i="'+i+'" onclick="quizPick('+i+')">'+o+'</button>';});
  el.innerHTML='<div class="gs-quiz-head"><span class="gs-quiz-num">Soal '+(quizIdx+1)+' dari '+QUIZ.length+'</span><span class="gs-quiz-sc">Skor: '+quizScore+'</span></div>'+
    '<h3 class="gs-quiz-q">'+qz.q+'</h3><div class="gs-quiz-opts">'+opts+'</div><div class="gs-quiz-fb" id="quizFb"></div>';
  quizAns=false;
}
function quizPick(i){
  if(quizAns)return;quizAns=true;
  var qz=QUIZ[quizIdx];
  var btns=document.querySelectorAll('#quizStage .gs-quiz-opt');
  btns.forEach(function(b){var bi=+b.dataset.i;b.disabled=true;if(bi===qz.a)b.classList.add('correct');else if(bi===i)b.classList.add('wrong');});
  if(i===qz.a)quizScore++;
  var fb=document.getElementById('quizFb');
  fb.innerHTML='<div class="gs-quiz-msg '+(i===qz.a?'ok':'no')+'">'+(i===qz.a?'&#10003; Benar! ':'&#10007; Kurang tepat. ')+qz.e+'</div>'+
    '<button class="gs-tut-nav primary" onclick="quizNext()">'+(quizIdx===QUIZ.length-1?'Lihat Hasil':'Soal Berikutnya')+' &rarr;</button>';
}
function quizNext(){quizIdx++;renderQuiz();}
function quizRestart(){quizIdx=0;quizScore=0;quizAns=false;renderQuiz();}

renderTut();renderQuiz();

// ===== Scroll reveal (muncul saat di-scroll, seperti portfolio) =====
(function(){
  if(!('IntersectionObserver' in window))return;
  var SEL='.gs-sec-title,.gs-sec-sub,.gs-eyebrow,.gs-about-card,.gs-panel,.gs-edu-card,.gs-feat,.gs-edu-feat,.gs-tl-item,.gs-src,.gs-step,.gs-kpi-grid,.gs-table-wrap,.gs-researcher,.gs-mini,.gs-priority,.gs-tut,.gs-quiz,.gs-timeline,.gs-map-wrap,.gs-pov,.gs-nna,.gs-dl,.gs-search,.gs-tool';
  var io=new IntersectionObserver(function(entries){
    entries.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});
  },{threshold:0.08,rootMargin:'0px 0px -6% 0px'});
  function tag(root){
    var nodes=(root||document).querySelectorAll(SEL);
    var m=new Map();
    nodes.forEach(function(n){
      if(n.closest('.gs-nav')||n.dataset.rev)return;
      n.dataset.rev='1';n.classList.add('reveal');
      var c=m.get(n.parentNode)||0;
      if(c>0)n.style.transitionDelay=Math.min(c*70,340)+'ms';
      m.set(n.parentNode,c+1);
      io.observe(n);
    });
  }
  window.gsRevealScan=function(pg){
    var p=pg?document.getElementById('page-'+pg):document;
    tag(p);
    requestAnimationFrame(function(){
      (p||document).querySelectorAll('.reveal:not(.in)').forEach(function(n){
        var r=n.getBoundingClientRect();
        if(r.width&&r.top<window.innerHeight*0.96&&r.bottom>0){n.classList.add('in');io.unobserve(n);}
      });
    });
  };
  tag(document);
  window.gsRevealScan();
})();
