var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });

        var lyr_googleearth_1 = new ol.layer.Tile({
            'title': 'google earth',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'http://www.google.cn/maps/vt?lyrs=s@189 &gl=cn&x={x}&y={y}&z={z}'
            })
        });
var format_KecamatanKiaracondong_2 = new ol.format.GeoJSON();
var features_KecamatanKiaracondong_2 = format_KecamatanKiaracondong_2.readFeatures(json_KecamatanKiaracondong_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_KecamatanKiaracondong_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KecamatanKiaracondong_2.addFeatures(features_KecamatanKiaracondong_2);
var lyr_KecamatanKiaracondong_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KecamatanKiaracondong_2, 
                style: style_KecamatanKiaracondong_2,
                popuplayertitle: 'Kecamatan Kiaracondong',
                interactive: true,
    title: 'Kecamatan Kiaracondong<br />\
    <img src="styles/legend/KecamatanKiaracondong_2_0.png" /> Babakansari<br />\
    <img src="styles/legend/KecamatanKiaracondong_2_1.png" /> Babakansurabaya<br />\
    <img src="styles/legend/KecamatanKiaracondong_2_2.png" /> Cicaheum<br />\
    <img src="styles/legend/KecamatanKiaracondong_2_3.png" /> Kebon Kangkung<br />\
    <img src="styles/legend/KecamatanKiaracondong_2_4.png" /> Kebonjayanti<br />\
    <img src="styles/legend/KecamatanKiaracondong_2_5.png" /> Sukapura<br />' });
var format_Prevalansi_3 = new ol.format.GeoJSON();
var features_Prevalansi_3 = format_Prevalansi_3.readFeatures(json_Prevalansi_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Prevalansi_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Prevalansi_3.addFeatures(features_Prevalansi_3);
var lyr_Prevalansi_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Prevalansi_3, 
                style: style_Prevalansi_3,
                popuplayertitle: 'Prevalansi',
                interactive: true,
    title: 'Prevalansi<br />\
    <img src="styles/legend/Prevalansi_3_0.png" /> 14,90%<br />\
    <img src="styles/legend/Prevalansi_3_1.png" /> 13,90%<br />\
    <img src="styles/legend/Prevalansi_3_2.png" /> 10,25%<br />\
    <img src="styles/legend/Prevalansi_3_3.png" /> 9,19%<br />\
    <img src="styles/legend/Prevalansi_3_4.png" /> 7,97%<br />\
    <img src="styles/legend/Prevalansi_3_5.png" /> 7,40%<br />' });
var format_AKSESAIRMINUM_4 = new ol.format.GeoJSON();
var features_AKSESAIRMINUM_4 = format_AKSESAIRMINUM_4.readFeatures(json_AKSESAIRMINUM_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_AKSESAIRMINUM_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AKSESAIRMINUM_4.addFeatures(features_AKSESAIRMINUM_4);
var lyr_AKSESAIRMINUM_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AKSESAIRMINUM_4, 
                style: style_AKSESAIRMINUM_4,
                popuplayertitle: 'AKSES AIR MINUM',
                interactive: true,
    title: 'AKSES AIR MINUM<br />\
    <img src="styles/legend/AKSESAIRMINUM_4_0.png" /> 74,79%<br />\
    <img src="styles/legend/AKSESAIRMINUM_4_1.png" /> 75,52%<br />\
    <img src="styles/legend/AKSESAIRMINUM_4_2.png" /> 75,76%<br />\
    <img src="styles/legend/AKSESAIRMINUM_4_3.png" /> 75,89%<br />\
    <img src="styles/legend/AKSESAIRMINUM_4_4.png" /> 77,05%<br />\
    <img src="styles/legend/AKSESAIRMINUM_4_5.png" /> 77,16%<br />' });
var format_KEPADATANPENDUDUK_5 = new ol.format.GeoJSON();
var features_KEPADATANPENDUDUK_5 = format_KEPADATANPENDUDUK_5.readFeatures(json_KEPADATANPENDUDUK_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_KEPADATANPENDUDUK_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KEPADATANPENDUDUK_5.addFeatures(features_KEPADATANPENDUDUK_5);
var lyr_KEPADATANPENDUDUK_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KEPADATANPENDUDUK_5, 
                style: style_KEPADATANPENDUDUK_5,
                popuplayertitle: 'KEPADATAN PENDUDUK',
                interactive: true,
    title: 'KEPADATAN PENDUDUK<br />\
    <img src="styles/legend/KEPADATANPENDUDUK_5_0.png" /> Sangat Padat<br />\
    <img src="styles/legend/KEPADATANPENDUDUK_5_1.png" /> Tinggi<br />\
    <img src="styles/legend/KEPADATANPENDUDUK_5_2.png" /> Sedang<br />\
    <img src="styles/legend/KEPADATANPENDUDUK_5_3.png" /> Rendah<br />' });
var format_PERSENTASEKESEJAHTERA_6 = new ol.format.GeoJSON();
var features_PERSENTASEKESEJAHTERA_6 = format_PERSENTASEKESEJAHTERA_6.readFeatures(json_PERSENTASEKESEJAHTERA_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PERSENTASEKESEJAHTERA_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PERSENTASEKESEJAHTERA_6.addFeatures(features_PERSENTASEKESEJAHTERA_6);
var lyr_PERSENTASEKESEJAHTERA_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PERSENTASEKESEJAHTERA_6, 
                style: style_PERSENTASEKESEJAHTERA_6,
                popuplayertitle: 'PERSENTASE KESEJAHTERA',
                interactive: true,
    title: 'PERSENTASE KESEJAHTERA<br />\
    <img src="styles/legend/PERSENTASEKESEJAHTERA_6_0.png" /> 9%<br />\
    <img src="styles/legend/PERSENTASEKESEJAHTERA_6_1.png" /> 10%<br />\
    <img src="styles/legend/PERSENTASEKESEJAHTERA_6_2.png" /> 13%<br />\
    <img src="styles/legend/PERSENTASEKESEJAHTERA_6_3.png" /> 16%<br />\
    <img src="styles/legend/PERSENTASEKESEJAHTERA_6_4.png" /> 22%<br />\
    <img src="styles/legend/PERSENTASEKESEJAHTERA_6_5.png" /> 30%<br />' });
var format_JangkauanPosyandu_7 = new ol.format.GeoJSON();
var features_JangkauanPosyandu_7 = format_JangkauanPosyandu_7.readFeatures(json_JangkauanPosyandu_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JangkauanPosyandu_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JangkauanPosyandu_7.addFeatures(features_JangkauanPosyandu_7);
var lyr_JangkauanPosyandu_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JangkauanPosyandu_7, 
                style: style_JangkauanPosyandu_7,
                popuplayertitle: 'Jangkauan Posyandu',
                interactive: true,
    title: 'Jangkauan Posyandu<br />\
    <img src="styles/legend/JangkauanPosyandu_7_0.png" /> 100 Meter<br />\
    <img src="styles/legend/JangkauanPosyandu_7_1.png" /> 250 Meter<br />\
    <img src="styles/legend/JangkauanPosyandu_7_2.png" /> 500 Meter<br />\
    <img src="styles/legend/JangkauanPosyandu_7_3.png" /> 1000 Meter<br />' });
var format_POSYANDU_8 = new ol.format.GeoJSON();
var features_POSYANDU_8 = format_POSYANDU_8.readFeatures(json_POSYANDU_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_POSYANDU_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_POSYANDU_8.addFeatures(features_POSYANDU_8);
var lyr_POSYANDU_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_POSYANDU_8, 
                style: style_POSYANDU_8,
                popuplayertitle: 'POSYANDU',
                interactive: true,
                title: '<img src="styles/legend/POSYANDU_8.png" /> POSYANDU'
            });
var format_JangkauanPuskesmas_9 = new ol.format.GeoJSON();
var features_JangkauanPuskesmas_9 = format_JangkauanPuskesmas_9.readFeatures(json_JangkauanPuskesmas_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JangkauanPuskesmas_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JangkauanPuskesmas_9.addFeatures(features_JangkauanPuskesmas_9);
var lyr_JangkauanPuskesmas_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JangkauanPuskesmas_9, 
                style: style_JangkauanPuskesmas_9,
                popuplayertitle: 'Jangkauan Puskesmas',
                interactive: true,
    title: 'Jangkauan Puskesmas<br />\
    <img src="styles/legend/JangkauanPuskesmas_9_0.png" /> 1000 Meter<br />\
    <img src="styles/legend/JangkauanPuskesmas_9_1.png" /> 3000 Meter<br />\
    <img src="styles/legend/JangkauanPuskesmas_9_2.png" /> 5000 Meter<br />' });
var format_PUSKESMAS_10 = new ol.format.GeoJSON();
var features_PUSKESMAS_10 = format_PUSKESMAS_10.readFeatures(json_PUSKESMAS_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PUSKESMAS_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PUSKESMAS_10.addFeatures(features_PUSKESMAS_10);
var lyr_PUSKESMAS_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PUSKESMAS_10, 
                style: style_PUSKESMAS_10,
                popuplayertitle: 'PUSKESMAS',
                interactive: true,
                title: '<img src="styles/legend/PUSKESMAS_10.png" /> PUSKESMAS'
            });
var format_titik_stunting_11 = new ol.format.GeoJSON();
var features_titik_stunting_11 = format_titik_stunting_11.readFeatures(json_titik_stunting_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_titik_stunting_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_titik_stunting_11.addFeatures(features_titik_stunting_11);
var lyr_titik_stunting_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_titik_stunting_11, 
                style: style_titik_stunting_11,
                popuplayertitle: 'titik_stunting',
                interactive: true,
                title: '<img src="styles/legend/titik_stunting_11.png" /> titik_stunting'
            });
var group_AKSESPUSKESMAS = new ol.layer.Group({
                                layers: [lyr_JangkauanPuskesmas_9,lyr_PUSKESMAS_10,],
                                fold: 'open',
                                title: 'AKSES PUSKESMAS'});
var group_AKSESPOSYANDU = new ol.layer.Group({
                                layers: [lyr_JangkauanPosyandu_7,lyr_POSYANDU_8,],
                                fold: 'open',
                                title: 'AKSES POSYANDU'});
var group_SOSIALEKONOMI = new ol.layer.Group({
                                layers: [lyr_KEPADATANPENDUDUK_5,lyr_PERSENTASEKESEJAHTERA_6,],
                                fold: 'close',
                                title: 'SOSIAL EKONOMI'});

lyr_OpenStreetMap_0.setVisible(false);lyr_googleearth_1.setVisible(true);lyr_KecamatanKiaracondong_2.setVisible(true);lyr_Prevalansi_3.setVisible(true);lyr_AKSESAIRMINUM_4.setVisible(false);lyr_KEPADATANPENDUDUK_5.setVisible(false);lyr_PERSENTASEKESEJAHTERA_6.setVisible(false);lyr_JangkauanPosyandu_7.setVisible(false);lyr_POSYANDU_8.setVisible(false);lyr_JangkauanPuskesmas_9.setVisible(false);lyr_PUSKESMAS_10.setVisible(false);lyr_titik_stunting_11.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_googleearth_1,lyr_KecamatanKiaracondong_2,lyr_Prevalansi_3,lyr_AKSESAIRMINUM_4,group_SOSIALEKONOMI,group_AKSESPOSYANDU,group_AKSESPUSKESMAS,lyr_titik_stunting_11];
lyr_KecamatanKiaracondong_2.set('fieldAliases', {'NAMOBJ': 'NAMOBJ', });
lyr_Prevalansi_3.set('fieldAliases', {'NAMOBJ': 'NAMOBJ', 'JB_2022': 'JB_2022', 'JK_2022': 'JK_2022', 'P_2022': 'P_2022', 'JB_2023': 'JB_2023', 'JK_2023': 'JK_2023', 'P_2023': 'P_2023', 'JB_2024': 'JB_2024', 'JK_2024': 'JK_2024', 'P_2024': 'P_2024', 'JB_2025': 'JB_2025', 'JK_2025': 'JK_2025', 'P_2025': 'P_2025', });
lyr_AKSESAIRMINUM_4.set('fieldAliases', {'NAMOBJ': 'NAMOBJ', 'JUM_KK': 'JUM_KK', 'JUM_KK_MS': 'JUM_KK_MS', 'KK_MS__': 'KK_MS__', });
lyr_KEPADATANPENDUDUK_5.set('fieldAliases', {'NAMOBJ': 'NAMOBJ', 'J_Penduduk': 'J_Penduduk', 'Luas': 'Luas', 'K_Penduduk': 'K_Penduduk', 'K_Kelas': 'K_Kelas', });
lyr_PERSENTASEKESEJAHTERA_6.set('fieldAliases', {'NAMOBJ': 'NAMOBJ', 'PERSENTASE': 'PERSENTASE', 'MISKIN': 'MISKIN', 'CUKUP': 'CUKUP', 'SEJAHTERA': 'SEJAHTERA', });
lyr_JangkauanPosyandu_7.set('fieldAliases', {'Nama Jalan': 'Nama Jalan', 'Kelurahan': 'Kelurahan', 'Jangkauan': 'Jangkauan', });
lyr_POSYANDU_8.set('fieldAliases', {'Kelurahan': 'Kelurahan', 'Lintang': 'Lintang', 'Bujur': 'Bujur', 'X': 'X', 'Y': 'Y', 'Posyandu': 'Posyandu', 'Strata': 'Strata', 'Alamat': 'Alamat', });
lyr_JangkauanPuskesmas_9.set('fieldAliases', {'NAMOBJ': 'NAMOBJ', 'name': 'name', 'jarak': 'jarak', });
lyr_PUSKESMAS_10.set('fieldAliases', {'OID_': 'OID_', 'Name': 'Name', });
lyr_titik_stunting_11.set('fieldAliases', {'KELURAHAN': 'KELURAHAN', 'RW': 'RW', 'KASUS_RW': 'KASUS_RW', 'Alamat': 'Alamat', 'BALITA': 'BALITA', });
lyr_KecamatanKiaracondong_2.set('fieldImages', {'NAMOBJ': 'TextEdit', });
lyr_Prevalansi_3.set('fieldImages', {'NAMOBJ': 'TextEdit', 'JB_2022': 'TextEdit', 'JK_2022': 'TextEdit', 'P_2022': 'TextEdit', 'JB_2023': 'TextEdit', 'JK_2023': 'TextEdit', 'P_2023': 'TextEdit', 'JB_2024': 'TextEdit', 'JK_2024': 'TextEdit', 'P_2024': 'TextEdit', 'JB_2025': 'TextEdit', 'JK_2025': 'TextEdit', 'P_2025': 'TextEdit', });
lyr_AKSESAIRMINUM_4.set('fieldImages', {'NAMOBJ': 'TextEdit', 'JUM_KK': 'Range', 'JUM_KK_MS': 'Range', 'KK_MS__': 'TextEdit', });
lyr_KEPADATANPENDUDUK_5.set('fieldImages', {'NAMOBJ': 'TextEdit', 'J_Penduduk': 'TextEdit', 'Luas': 'TextEdit', 'K_Penduduk': 'TextEdit', 'K_Kelas': 'TextEdit', });
lyr_PERSENTASEKESEJAHTERA_6.set('fieldImages', {'NAMOBJ': 'TextEdit', 'PERSENTASE': 'TextEdit', 'MISKIN': 'TextEdit', 'CUKUP': 'TextEdit', 'SEJAHTERA': 'TextEdit', });
lyr_JangkauanPosyandu_7.set('fieldImages', {'Nama Jalan': 'TextEdit', 'Kelurahan': 'TextEdit', 'Jangkauan': 'Range', });
lyr_POSYANDU_8.set('fieldImages', {'Kelurahan': 'TextEdit', 'Lintang': 'TextEdit', 'Bujur': 'TextEdit', 'X': 'TextEdit', 'Y': 'TextEdit', 'Posyandu': '', 'Strata': '', 'Alamat': '', });
lyr_JangkauanPuskesmas_9.set('fieldImages', {'NAMOBJ': 'TextEdit', 'name': 'TextEdit', 'jarak': 'Range', });
lyr_PUSKESMAS_10.set('fieldImages', {'OID_': 'TextEdit', 'Name': 'TextEdit', });
lyr_titik_stunting_11.set('fieldImages', {'KELURAHAN': 'TextEdit', 'RW': 'TextEdit', 'KASUS_RW': 'Range', 'Alamat': 'TextEdit', 'BALITA': 'TextEdit', });
lyr_KecamatanKiaracondong_2.set('fieldLabels', {'NAMOBJ': 'header label - visible with data', });
lyr_Prevalansi_3.set('fieldLabels', {'NAMOBJ': 'hidden field', 'JB_2022': 'hidden field', 'JK_2022': 'hidden field', 'P_2022': 'hidden field', 'JB_2023': 'hidden field', 'JK_2023': 'hidden field', 'P_2023': 'hidden field', 'JB_2024': 'hidden field', 'JK_2024': 'hidden field', 'P_2024': 'hidden field', 'JB_2025': 'inline label - always visible', 'JK_2025': 'inline label - always visible', 'P_2025': 'inline label - always visible', });
lyr_AKSESAIRMINUM_4.set('fieldLabels', {'NAMOBJ': 'inline label - always visible', 'JUM_KK': 'inline label - always visible', 'JUM_KK_MS': 'inline label - always visible', 'KK_MS__': 'inline label - always visible', });
lyr_KEPADATANPENDUDUK_5.set('fieldLabels', {'NAMOBJ': 'inline label - visible with data', 'J_Penduduk': 'hidden field', 'Luas': 'hidden field', 'K_Penduduk': 'inline label - visible with data', 'K_Kelas': 'inline label - visible with data', });
lyr_PERSENTASEKESEJAHTERA_6.set('fieldLabels', {'NAMOBJ': 'inline label - always visible', 'PERSENTASE': 'inline label - always visible', 'MISKIN': 'inline label - always visible', 'CUKUP': 'inline label - always visible', 'SEJAHTERA': 'no label', });
lyr_JangkauanPosyandu_7.set('fieldLabels', {'Nama Jalan': 'hidden field', 'Kelurahan': 'inline label - always visible', 'Jangkauan': 'inline label - always visible', });
lyr_POSYANDU_8.set('fieldLabels', {'Kelurahan': 'inline label - always visible', 'Lintang': 'hidden field', 'Bujur': 'hidden field', 'X': 'hidden field', 'Y': 'hidden field', 'Posyandu': 'inline label - always visible', 'Strata': 'inline label - always visible', 'Alamat': 'header label - always visible', });
lyr_JangkauanPuskesmas_9.set('fieldLabels', {'NAMOBJ': 'hidden field', 'name': 'inline label - always visible', 'jarak': 'inline label - always visible', });
lyr_PUSKESMAS_10.set('fieldLabels', {'OID_': 'hidden field', 'Name': 'inline label - always visible', });
lyr_titik_stunting_11.set('fieldLabels', {'KELURAHAN': 'inline label - always visible', 'RW': 'hidden field', 'KASUS_RW': 'hidden field', 'Alamat': 'hidden field', 'BALITA': 'inline label - always visible', });
lyr_titik_stunting_11.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});