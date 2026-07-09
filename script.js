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

// ===== Navigasi antar halaman =====
function nav(el){gotoPage(el.dataset.pg);return false;}
function gotoPage(pg){
  document.querySelectorAll('.gs-page').forEach(p=>p.classList.remove('active'));
  document.getElementById('page-'+pg).classList.add('active');
  document.querySelectorAll('.gs-menu a').forEach(a=>a.classList.toggle('active',a.dataset.pg===pg));
  document.getElementById('gsmenu').classList.remove('open');
  window.scrollTo(0,0);
}
computeYear(2025);fillFilter();renderAll();

// ===== Fullscreen map =====
function toggleFS(iframeId){
  const el = document.getElementById(iframeId);
  const btn = el.nextElementSibling;
  const req = el.requestFullscreen || el.webkitRequestFullscreen || el.mozRequestFullScreen || el.msRequestFullscreen;
  const isFs = document.fullscreenElement || document.webkitFullscreenElement;
  if(!isFs){
    if(req) req.call(el);
    btn.classList.add('is-fs');
    btn.querySelector('span').textContent='Keluar';
  } else {
    const ex = document.exitFullscreen || document.webkitExitFullscreen || document.mozCancelFullScreen || document.msExitFullscreen;
    if(ex) ex.call(document);
    btn.classList.remove('is-fs');
    btn.querySelector('span').textContent='Layar Penuh';
  }
}
document.addEventListener('fullscreenchange', function(){
  if(!document.fullscreenElement){
    document.querySelectorAll('.gs-fs-btn').forEach(btn=>{
      btn.classList.remove('is-fs');
      btn.querySelector('span').textContent='Layar Penuh';
    });
  }
});
