/* GeoStunting map add-ons: initial fit, focus-to-kelurahan, compass (mata angin), GPS tracking, resize */
(function(){
  function normNama(s){return (s||'').toString().toLowerCase().replace(/[^a-z]/g,'');}
  function ready(){ try{ return (typeof map!=='undefined' && map && map.getSize && map.getSize() && typeof jsonSource_KecamatanKiaracondong_2!=='undefined'); }catch(e){ return false; } }

  function kecExtent(){ try{ return jsonSource_KecamatanKiaracondong_2.getExtent(); }catch(e){ return null; } }
  function feats(){ try{ return (typeof features_KecamatanKiaracondong_2!=='undefined' && features_KecamatanKiaracondong_2) ? features_KecamatanKiaracondong_2 : jsonSource_KecamatanKiaracondong_2.getFeatures(); }catch(e){ return []; } }

  function fitKecamatan(animate){
    var ext = kecExtent(); if(!ext) return;
    try{ map.getView().fit(ext, {size: map.getSize(), padding:[22,22,22,22], maxZoom:16, duration: animate?600:0}); }catch(e){}
  }
  function findFeature(nama){
    var target = normNama(nama); var fs = feats();
    for(var i=0;i<fs.length;i++){ if(normNama(fs[i].get('NAMOBJ'))===target) return fs[i]; }
    for(var j=0;j<fs.length;j++){ var nm=normNama(fs[j].get('NAMOBJ')); if(nm && (nm.indexOf(target)>-1 || target.indexOf(nm)>-1)) return fs[j]; }
    return null;
  }
  function fitKelurahan(nama){
    if(!nama || nama==='all' || normNama(nama)==='' || normNama(nama)==='semuakelurahan'){ fitKecamatan(true); return; }
    var f = findFeature(nama);
    if(f && f.getGeometry()){
      try{ map.getView().fit(f.getGeometry().getExtent(), {size: map.getSize(), padding:[40,40,40,40], maxZoom:17, duration:650}); }catch(e){}
    } else { fitKecamatan(true); }
  }

  window.gsFitKelurahan = function(nama){ (function w(n){ if(ready()){ fitKelurahan(nama); } else if(n>0){ setTimeout(function(){ w(n-1); },150); } })(30); };
  window.gsFitKecamatan = function(){ (function w(n){ if(ready()){ fitKecamatan(true); } else if(n>0){ setTimeout(function(){ w(n-1); },150); } })(30); };
  window.gsMapResize = function(){ (function w(n){ if(ready()){ try{ map.updateSize(); }catch(e){} } else if(n>0){ setTimeout(function(){ w(n-1); },100); } })(25); };
  window.addEventListener('message', function(ev){
    var d = ev && ev.data; if(!d) return;
    if(d.type==='gsFocusKel'){ window.gsFitKelurahan(d.nama); }
    else if(d.type==='gsResize'){ window.gsMapResize(); }
  });

  /* ---------- Compass (mata angin) + GPS tracking ---------- */
  var COMPASS_SVG = '<svg class="gs-compass" viewBox="0 0 48 48" aria-hidden="true">'
    + '<circle cx="24" cy="24" r="22" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5"/>'
    + '<polygon points="24,9 30,26 24,22 18,26" fill="#dc2626"/>'
    + '<polygon points="24,39 18,22 24,26 30,22" fill="#475569"/>'
    + '<circle cx="24" cy="24" r="2" fill="#1e293b"/>'
    + '<text x="24" y="7.5" text-anchor="middle" font-size="8" font-weight="bold" fill="#dc2626" font-family="Arial,Helvetica,sans-serif">N</text>'
    + '</svg>';
  var GPS_SVG = '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">'
    + '<circle cx="12" cy="12" r="3.6"/><line x1="12" y1="1.6" x2="12" y2="5"/><line x1="12" y1="19" x2="12" y2="22.4"/><line x1="1.6" y1="12" x2="5" y2="12"/><line x1="19" y1="12" x2="22.4" y2="12"/>'
    + '</svg>';

  function injectCSS(){
    if(document.getElementById('gs-mapfx-css')) return;
    var css = document.createElement('style'); css.id='gs-mapfx-css';
    css.textContent = ''
      + '#top-left-container .ol-rotate,#top-left-container .gs-gps-control{position:relative;top:auto;left:auto;right:auto;bottom:auto;margin:0 0 6px 8px;background:transparent;padding:0;}'
      + '.ol-rotate.ol-hidden{display:block!important;opacity:1!important;visibility:visible!important;}'
      + '.ol-rotate-reset{width:1.9em;height:1.9em;padding:0;overflow:hidden;}'
      + '.gs-compass{display:block;width:22px;height:22px;margin:auto;}'
      + '.gs-gps-control button{width:1.9em;height:1.9em;display:flex;align-items:center;justify-content:center;color:#334155;cursor:pointer;}'
      + '.gs-gps-control.gs-active button{background:#1d4ed8!important;color:#ffffff!important;}'
      + '.gs-gps-control.gs-busy button svg{animation:gsspin 1s linear infinite;transform-origin:50% 50%;}'
      + '@keyframes gsspin{to{transform:rotate(360deg);}}';
    (document.head||document.documentElement).appendChild(css);
  }

  function addCompass(){
    var tl = document.getElementById('top-left-container');
    var label = document.createElement('span'); label.innerHTML = COMPASS_SVG;
    var opts = { autoHide:false, label:label, tipLabel:'Arahkan peta ke Utara (klik untuk reset)' };
    if(tl) opts.target = tl;
    var rotate = new ol.control.Rotate(opts);
    map.addControl(rotate);
  }

  function addGPS(){
    var tl = document.getElementById('top-left-container');
    var accFeature = new ol.Feature();
    var posFeature = new ol.Feature();
    posFeature.setStyle(new ol.style.Style({ image:new ol.style.Circle({ radius:7, fill:new ol.style.Fill({color:'#1d4ed8'}), stroke:new ol.style.Stroke({color:'#ffffff',width:2}) }) }));
    accFeature.setStyle(new ol.style.Style({ fill:new ol.style.Fill({color:'rgba(29,78,216,0.12)'}), stroke:new ol.style.Stroke({color:'rgba(29,78,216,0.55)',width:1}) }));
    var layer = new ol.layer.Vector({ source:new ol.source.Vector({ features:[accFeature, posFeature] }), zIndex:99999 });
    map.addLayer(layer);

    var geoloc = new ol.Geolocation({ trackingOptions:{ enableHighAccuracy:true }, projection: map.getView().getProjection() });
    var firstFix = true, active = false;
    geoloc.on('change:accuracyGeometry', function(){ accFeature.setGeometry(geoloc.getAccuracyGeometry()); });
    geoloc.on('change:position', function(){
      var c = geoloc.getPosition();
      posFeature.setGeometry(c ? new ol.geom.Point(c) : null);
      if(c && firstFix){ firstFix=false; setBusy(false); try{ map.getView().animate({ center:c, zoom:16, duration:700 }); }catch(e){} }
    });
    geoloc.on('error', function(err){ active=false; setBusy(false); render(); alert('Tidak dapat mengakses lokasi GPS.\n' + (err && err.message ? err.message+'\n' : '') + 'Pastikan halaman dibuka lewat HTTPS (atau localhost) dan izin lokasi diaktifkan pada browser.'); });

    var btn = document.createElement('button'); btn.type='button'; btn.title='Lacak Lokasi Saya (GPS)'; btn.innerHTML = GPS_SVG;
    var element = document.createElement('div'); element.className='ol-control gs-gps-control'; element.appendChild(btn);
    function render(){ element.classList.toggle('gs-active', active); }
    function setBusy(b){ element.classList.toggle('gs-busy', b); }
    btn.addEventListener('click', function(e){
      e.preventDefault();
      active = !active; render();
      if(active){ firstFix=true; setBusy(true); geoloc.setTracking(true); }
      else { setBusy(false); geoloc.setTracking(false); posFeature.setGeometry(null); accFeature.setGeometry(null); }
    });
    var opts = { element:element };
    if(tl) opts.target = tl;
    map.addControl(new ol.control.Control(opts));
  }

  (function init(n){
    if(ready()){
      fitKecamatan(false);
      injectCSS();
      try{ addCompass(); }catch(e){}
      try{ addGPS(); }catch(e){}
    } else if(n>0){ setTimeout(function(){ init(n-1); },150); }
  })(60);
  window.__gsFocusLoaded = true;
})();
