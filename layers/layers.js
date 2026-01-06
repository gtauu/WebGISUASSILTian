var wms_layers = [];


        var lyr_DarkMatter_0 = new ol.layer.Tile({
            'title': 'Dark Matter',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://cartodb.com/basemaps/">Map tiles by CartoDB, under CC BY 3.0. Data by OpenStreetMap, under ODbL.</a>',
                url: 'https://a.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png'
            })
        });
var format_Administrasi_Padang_1 = new ol.format.GeoJSON();
var features_Administrasi_Padang_1 = format_Administrasi_Padang_1.readFeatures(json_Administrasi_Padang_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Administrasi_Padang_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Administrasi_Padang_1.addFeatures(features_Administrasi_Padang_1);
var lyr_Administrasi_Padang_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Administrasi_Padang_1, 
                style: style_Administrasi_Padang_1,
                popuplayertitle: 'Administrasi_Padang',
                interactive: false,
                title: '<img src="styles/legend/Administrasi_Padang_1.png" /> Administrasi_Padang'
            });
var format_Permukiman_2 = new ol.format.GeoJSON();
var features_Permukiman_2 = format_Permukiman_2.readFeatures(json_Permukiman_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Permukiman_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Permukiman_2.addFeatures(features_Permukiman_2);
var lyr_Permukiman_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Permukiman_2, 
                style: style_Permukiman_2,
                popuplayertitle: 'Permukiman',
                interactive: false,
                title: '<img src="styles/legend/Permukiman_2.png" /> Permukiman'
            });
var format_Jalan_3 = new ol.format.GeoJSON();
var features_Jalan_3 = format_Jalan_3.readFeatures(json_Jalan_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Jalan_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Jalan_3.addFeatures(features_Jalan_3);
var lyr_Jalan_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Jalan_3, 
                style: style_Jalan_3,
                popuplayertitle: 'Jalan',
                interactive: false,
                title: '<img src="styles/legend/Jalan_3.png" /> Jalan'
            });
var format_Pendidikan_4 = new ol.format.GeoJSON();
var features_Pendidikan_4 = format_Pendidikan_4.readFeatures(json_Pendidikan_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Pendidikan_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Pendidikan_4.addFeatures(features_Pendidikan_4);
var lyr_Pendidikan_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Pendidikan_4, 
                style: style_Pendidikan_4,
                popuplayertitle: 'Pendidikan',
                interactive: true,
                title: '<img src="styles/legend/Pendidikan_4.png" /> Pendidikan'
            });
var format_Puskesmas_5 = new ol.format.GeoJSON();
var features_Puskesmas_5 = format_Puskesmas_5.readFeatures(json_Puskesmas_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Puskesmas_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Puskesmas_5.addFeatures(features_Puskesmas_5);
var lyr_Puskesmas_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Puskesmas_5, 
                style: style_Puskesmas_5,
                popuplayertitle: 'Puskesmas',
                interactive: true,
                title: '<img src="styles/legend/Puskesmas_5.png" /> Puskesmas'
            });
var format_RumahSakit_6 = new ol.format.GeoJSON();
var features_RumahSakit_6 = format_RumahSakit_6.readFeatures(json_RumahSakit_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RumahSakit_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RumahSakit_6.addFeatures(features_RumahSakit_6);
var lyr_RumahSakit_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RumahSakit_6, 
                style: style_RumahSakit_6,
                popuplayertitle: 'Rumah Sakit',
                interactive: true,
                title: '<img src="styles/legend/RumahSakit_6.png" /> Rumah Sakit'
            });

lyr_DarkMatter_0.setVisible(true);lyr_Administrasi_Padang_1.setVisible(true);lyr_Permukiman_2.setVisible(true);lyr_Jalan_3.setVisible(true);lyr_Pendidikan_4.setVisible(true);lyr_Puskesmas_5.setVisible(true);lyr_RumahSakit_6.setVisible(true);
var layersList = [lyr_DarkMatter_0,lyr_Administrasi_Padang_1,lyr_Permukiman_2,lyr_Jalan_3,lyr_Pendidikan_4,lyr_Puskesmas_5,lyr_RumahSakit_6];
lyr_Administrasi_Padang_1.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'KDPPUM': 'KDPPUM', 'NAMOBJ': 'NAMOBJ', 'REMARK': 'REMARK', 'KDPBPS': 'KDPBPS', 'FCODE': 'FCODE', 'LUASWH': 'LUASWH', 'UUPP': 'UUPP', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDBBPS': 'KDBBPS', 'KDBPUM': 'KDBPUM', 'WADMKD': 'WADMKD', 'WIADKD': 'WIADKD', 'WADMKC': 'WADMKC', 'WIADKC': 'WIADKC', 'WADMKK': 'WADMKK', 'WIADKK': 'WIADKK', 'WADMPR': 'WADMPR', 'WIADPR': 'WIADPR', 'TIPADM': 'TIPADM', 'SHAPE_Leng': 'SHAPE_Leng', 'Shape_Le_1': 'Shape_Le_1', 'Shape_Area': 'Shape_Area', });
lyr_Permukiman_2.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'SHAPE_Leng': 'SHAPE_Leng', 'Shape_Le_1': 'Shape_Le_1', 'Shape_Area': 'Shape_Area', 'Luas': 'Luas', 'Total_Est': 'Total_Est', });
lyr_Jalan_3.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMRJL': 'NAMRJL', 'KONRJL': 'KONRJL', 'MATRJL': 'MATRJL', 'FGSRJL': 'FGSRJL', 'UTKRJL': 'UTKRJL', 'TOLRJL': 'TOLRJL', 'WLYRJL': 'WLYRJL', 'AUTRJL': 'AUTRJL', 'KLSRJL': 'KLSRJL', 'SPCRJL': 'SPCRJL', 'JPARJL': 'JPARJL', 'ARHRJL': 'ARHRJL', 'STARJL': 'STARJL', 'KLLRJL': 'KLLRJL', 'MEDRJL': 'MEDRJL', 'LOCRJL': 'LOCRJL', 'JARRJL': 'JARRJL', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'SHAPE_Leng': 'SHAPE_Leng', 'Shape_Le_1': 'Shape_Le_1', 'Lenght': 'Lenght', });
lyr_Pendidikan_4.set('fieldAliases', {'NAMOBJ': 'Nama Sekolah', 'LUAS': 'LUAS', 'KATPDK': 'KATPDK', 'JLPDDK': 'JLPDDK', 'FGGPDK': 'FGGPDK', 'REMARK': 'Jenis Pendidikan', 'FCODE': 'FCODE', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'JJGPDF': 'JJGPDF', 'JNSPDL': 'JNSPDL', });
lyr_Puskesmas_5.set('fieldAliases', {'NAMOBJ': 'Nama Puskesmas', 'FCODE': 'FCODE', 'REMARK': 'Jenis Fasilitas', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'JPLPKM': 'JPLPKM', 'KMPPKM': 'KMPPKM', 'PKMKAT': 'PKMKAT', 'PKMKODE': 'PKMKODE', 'PKMLMT': 'PKMLMT', 'KWKPKM': 'KWKPKM', });
lyr_RumahSakit_6.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'Nama Rumah Sakit', 'FCODE': 'FCODE', 'REMARK': 'Jenis Fasilitas', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'JPLYRS': 'JPLYRS', 'RSALAMAT': 'RSALAMAT', 'TIPRST': 'TIPRST', });
lyr_Administrasi_Padang_1.set('fieldImages', {'OBJECTID': 'TextEdit', 'KDPPUM': 'TextEdit', 'NAMOBJ': 'TextEdit', 'REMARK': 'TextEdit', 'KDPBPS': 'TextEdit', 'FCODE': 'TextEdit', 'LUASWH': 'TextEdit', 'UUPP': 'TextEdit', 'SRS_ID': 'TextEdit', 'LCODE': 'TextEdit', 'METADATA': 'TextEdit', 'KDEBPS': 'TextEdit', 'KDEPUM': 'TextEdit', 'KDCBPS': 'TextEdit', 'KDCPUM': 'TextEdit', 'KDBBPS': 'TextEdit', 'KDBPUM': 'TextEdit', 'WADMKD': 'TextEdit', 'WIADKD': 'TextEdit', 'WADMKC': 'TextEdit', 'WIADKC': 'TextEdit', 'WADMKK': 'TextEdit', 'WIADKK': 'TextEdit', 'WADMPR': 'TextEdit', 'WIADPR': 'TextEdit', 'TIPADM': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'Shape_Le_1': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_Permukiman_2.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'SRS_ID': 'TextEdit', 'LCODE': 'TextEdit', 'METADATA': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'Shape_Le_1': 'TextEdit', 'Shape_Area': 'TextEdit', 'Luas': 'TextEdit', 'Total_Est': 'TextEdit', });
lyr_Jalan_3.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMRJL': 'TextEdit', 'KONRJL': 'TextEdit', 'MATRJL': 'TextEdit', 'FGSRJL': 'TextEdit', 'UTKRJL': 'TextEdit', 'TOLRJL': 'TextEdit', 'WLYRJL': 'TextEdit', 'AUTRJL': 'TextEdit', 'KLSRJL': 'TextEdit', 'SPCRJL': 'TextEdit', 'JPARJL': 'TextEdit', 'ARHRJL': 'TextEdit', 'STARJL': 'TextEdit', 'KLLRJL': 'TextEdit', 'MEDRJL': 'TextEdit', 'LOCRJL': 'TextEdit', 'JARRJL': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'SRS_ID': 'TextEdit', 'LCODE': 'TextEdit', 'METADATA': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'Shape_Le_1': 'TextEdit', 'Lenght': 'TextEdit', });
lyr_Pendidikan_4.set('fieldImages', {'NAMOBJ': 'TextEdit', 'LUAS': 'Hidden', 'KATPDK': 'Hidden', 'JLPDDK': 'Hidden', 'FGGPDK': 'Hidden', 'REMARK': 'TextEdit', 'FCODE': 'Hidden', 'SRS_ID': 'Hidden', 'LCODE': 'Hidden', 'METADATA': 'Hidden', 'JJGPDF': 'Hidden', 'JNSPDL': 'Hidden', });
lyr_Puskesmas_5.set('fieldImages', {'NAMOBJ': 'TextEdit', 'FCODE': 'Hidden', 'REMARK': 'TextEdit', 'METADATA': 'Hidden', 'SRS_ID': 'Hidden', 'JPLPKM': 'Hidden', 'KMPPKM': 'Hidden', 'PKMKAT': 'Hidden', 'PKMKODE': 'Hidden', 'PKMLMT': 'Hidden', 'KWKPKM': 'Hidden', });
lyr_RumahSakit_6.set('fieldImages', {'OBJECTID': 'Hidden', 'NAMOBJ': 'TextEdit', 'FCODE': 'Hidden', 'REMARK': 'TextEdit', 'METADATA': 'Hidden', 'SRS_ID': 'Hidden', 'JPLYRS': 'Hidden', 'RSALAMAT': 'Hidden', 'TIPRST': 'Hidden', });
lyr_Administrasi_Padang_1.set('fieldLabels', {'OBJECTID': 'no label', 'KDPPUM': 'no label', 'NAMOBJ': 'no label', 'REMARK': 'no label', 'KDPBPS': 'no label', 'FCODE': 'no label', 'LUASWH': 'no label', 'UUPP': 'no label', 'SRS_ID': 'no label', 'LCODE': 'no label', 'METADATA': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDBBPS': 'no label', 'KDBPUM': 'no label', 'WADMKD': 'no label', 'WIADKD': 'no label', 'WADMKC': 'no label', 'WIADKC': 'no label', 'WADMKK': 'no label', 'WIADKK': 'no label', 'WADMPR': 'no label', 'WIADPR': 'no label', 'TIPADM': 'no label', 'SHAPE_Leng': 'no label', 'Shape_Le_1': 'no label', 'Shape_Area': 'no label', });
lyr_Permukiman_2.set('fieldLabels', {'OBJECTID': 'no label', 'NAMOBJ': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'SRS_ID': 'no label', 'LCODE': 'no label', 'METADATA': 'no label', 'SHAPE_Leng': 'no label', 'Shape_Le_1': 'no label', 'Shape_Area': 'no label', 'Luas': 'no label', 'Total_Est': 'no label', });
lyr_Jalan_3.set('fieldLabels', {'OBJECTID': 'no label', 'NAMRJL': 'no label', 'KONRJL': 'no label', 'MATRJL': 'no label', 'FGSRJL': 'no label', 'UTKRJL': 'no label', 'TOLRJL': 'no label', 'WLYRJL': 'no label', 'AUTRJL': 'no label', 'KLSRJL': 'no label', 'SPCRJL': 'no label', 'JPARJL': 'no label', 'ARHRJL': 'no label', 'STARJL': 'no label', 'KLLRJL': 'no label', 'MEDRJL': 'no label', 'LOCRJL': 'no label', 'JARRJL': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'SRS_ID': 'no label', 'LCODE': 'no label', 'METADATA': 'no label', 'SHAPE_Leng': 'no label', 'Shape_Le_1': 'no label', 'Lenght': 'no label', });
lyr_Pendidikan_4.set('fieldLabels', {'NAMOBJ': 'inline label - always visible', 'REMARK': 'inline label - always visible', });
lyr_Puskesmas_5.set('fieldLabels', {'NAMOBJ': 'inline label - always visible', 'REMARK': 'inline label - always visible', });
lyr_RumahSakit_6.set('fieldLabels', {'NAMOBJ': 'inline label - always visible', 'REMARK': 'inline label - always visible', });
lyr_RumahSakit_6.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});