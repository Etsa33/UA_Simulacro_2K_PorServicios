var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Parroquiaspevol_1 = new ol.format.GeoJSON();
var features_Parroquiaspevol_1 = format_Parroquiaspevol_1.readFeatures(json_Parroquiaspevol_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Parroquiaspevol_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Parroquiaspevol_1.addFeatures(features_Parroquiaspevol_1);
var lyr_Parroquiaspevol_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Parroquiaspevol_1, 
                style: style_Parroquiaspevol_1,
                popuplayertitle: 'Parroquias pe.vol',
                interactive: true,
    title: 'Parroquias pe.vol<br />\
    <img src="styles/legend/Parroquiaspevol_1_0.png" /> COTOPAXI<br />\
    <img src="styles/legend/Parroquiaspevol_1_1.png" /> NAPO<br />\
    <img src="styles/legend/Parroquiaspevol_1_2.png" /> PICHINCHA<br />\
    <img src="styles/legend/Parroquiaspevol_1_3.png" /> TUNGURAHUA<br />' });
var format_Peligroslahares_2 = new ol.format.GeoJSON();
var features_Peligroslahares_2 = format_Peligroslahares_2.readFeatures(json_Peligroslahares_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Peligroslahares_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Peligroslahares_2.addFeatures(features_Peligroslahares_2);
var lyr_Peligroslahares_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Peligroslahares_2, 
                style: style_Peligroslahares_2,
                popuplayertitle: 'Peligros lahares',
                interactive: true,
                title: '<img src="styles/legend/Peligroslahares_2.png" /> Peligros lahares'
            });
var format_Peligrosproximales_3 = new ol.format.GeoJSON();
var features_Peligrosproximales_3 = format_Peligrosproximales_3.readFeatures(json_Peligrosproximales_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Peligrosproximales_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Peligrosproximales_3.addFeatures(features_Peligrosproximales_3);
var lyr_Peligrosproximales_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Peligrosproximales_3, 
                style: style_Peligrosproximales_3,
                popuplayertitle: 'Peligros proximales',
                interactive: true,
                title: '<img src="styles/legend/Peligrosproximales_3.png" /> Peligros proximales'
            });
var format_ProteccinEspecial_4 = new ol.format.GeoJSON();
var features_ProteccinEspecial_4 = format_ProteccinEspecial_4.readFeatures(json_ProteccinEspecial_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ProteccinEspecial_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ProteccinEspecial_4.addFeatures(features_ProteccinEspecial_4);
var lyr_ProteccinEspecial_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ProteccinEspecial_4, 
                style: style_ProteccinEspecial_4,
                popuplayertitle: 'Protección Especial',
                interactive: true,
    title: 'Protección Especial<br />\
    <img src="styles/legend/ProteccinEspecial_4_0.png" /> EXTRAMURAL<br />\
    <img src="styles/legend/ProteccinEspecial_4_1.png" /> INTRAMURAL<br />' });
var format_PersonasconDiscapacidad_5 = new ol.format.GeoJSON();
var features_PersonasconDiscapacidad_5 = format_PersonasconDiscapacidad_5.readFeatures(json_PersonasconDiscapacidad_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PersonasconDiscapacidad_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PersonasconDiscapacidad_5.addFeatures(features_PersonasconDiscapacidad_5);
var lyr_PersonasconDiscapacidad_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PersonasconDiscapacidad_5, 
                style: style_PersonasconDiscapacidad_5,
                popuplayertitle: 'Personas con Discapacidad',
                interactive: true,
    title: 'Personas con Discapacidad<br />\
    <img src="styles/legend/PersonasconDiscapacidad_5_0.png" /> EXTRAMURAL<br />\
    <img src="styles/legend/PersonasconDiscapacidad_5_1.png" /> INTRAMURAL<br />' });
var format_PersonasAdultoMayores_6 = new ol.format.GeoJSON();
var features_PersonasAdultoMayores_6 = format_PersonasAdultoMayores_6.readFeatures(json_PersonasAdultoMayores_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PersonasAdultoMayores_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PersonasAdultoMayores_6.addFeatures(features_PersonasAdultoMayores_6);
var lyr_PersonasAdultoMayores_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PersonasAdultoMayores_6, 
                style: style_PersonasAdultoMayores_6,
                popuplayertitle: 'Personas Adulto Mayores',
                interactive: true,
    title: 'Personas Adulto Mayores<br />\
    <img src="styles/legend/PersonasAdultoMayores_6_0.png" /> EXTRAMURAL<br />\
    <img src="styles/legend/PersonasAdultoMayores_6_1.png" /> INTRAMURAL<br />' });
var format_DesarrolloInfantil_7 = new ol.format.GeoJSON();
var features_DesarrolloInfantil_7 = format_DesarrolloInfantil_7.readFeatures(json_DesarrolloInfantil_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DesarrolloInfantil_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DesarrolloInfantil_7.addFeatures(features_DesarrolloInfantil_7);
var lyr_DesarrolloInfantil_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DesarrolloInfantil_7, 
                style: style_DesarrolloInfantil_7,
                popuplayertitle: 'Desarrollo Infantil',
                interactive: true,
    title: 'Desarrollo Infantil<br />\
    <img src="styles/legend/DesarrolloInfantil_7_0.png" /> EXTRAMURAL<br />\
    <img src="styles/legend/DesarrolloInfantil_7_1.png" /> INTRAMURAL<br />' });
var format_Provincias_8 = new ol.format.GeoJSON();
var features_Provincias_8 = format_Provincias_8.readFeatures(json_Provincias_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Provincias_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Provincias_8.addFeatures(features_Provincias_8);
var lyr_Provincias_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Provincias_8, 
                style: style_Provincias_8,
                popuplayertitle: 'Provincias',
                interactive: true,
                title: '<img src="styles/legend/Provincias_8.png" /> Provincias'
            });
var group_UAporservicios = new ol.layer.Group({
                                layers: [lyr_ProteccinEspecial_4,lyr_PersonasconDiscapacidad_5,lyr_PersonasAdultoMayores_6,lyr_DesarrolloInfantil_7,],
                                fold: 'open',
                                title: 'UA por servicios'});
var group_Peligrovolcnico = new ol.layer.Group({
                                layers: [lyr_Peligroslahares_2,lyr_Peligrosproximales_3,],
                                fold: 'open',
                                title: 'Peligro volcánico'});

lyr_OpenStreetMap_0.setVisible(true);lyr_Parroquiaspevol_1.setVisible(true);lyr_Peligroslahares_2.setVisible(true);lyr_Peligrosproximales_3.setVisible(true);lyr_ProteccinEspecial_4.setVisible(true);lyr_PersonasconDiscapacidad_5.setVisible(true);lyr_PersonasAdultoMayores_6.setVisible(true);lyr_DesarrolloInfantil_7.setVisible(true);lyr_Provincias_8.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_Parroquiaspevol_1,group_Peligrovolcnico,group_UAporservicios,lyr_Provincias_8];
lyr_Parroquiaspevol_1.set('fieldAliases', {'DPA_PARROQ': 'DPA_PARROQ', 'DPA_DESPAR': 'DPA_DESPAR', 'DPA_CANTON': 'DPA_CANTON', 'DPA_DESCAN': 'DPA_DESCAN', 'DPA_PROVIN': 'DPA_PROVIN', 'DPA_DESPRO': 'DPA_DESPRO', 'pel_vol': 'pel_vol', });
lyr_Peligroslahares_2.set('fieldAliases', {'nombre': 'nombre', });
lyr_Peligrosproximales_3.set('fieldAliases', {'nombre': 'nombre', });
lyr_ProteccinEspecial_4.set('fieldAliases', {'zon_plan': 'zon_plan', 'dis_sen': 'dis_sen', 'uni_des': 'uni_des', 'dpa_despro': 'dpa_despro', 'dpa_prov': 'dpa_prov', 'dpa_descan': 'dpa_descan', 'dpa_can': 'dpa_can', 'dpa_despar': 'dpa_despar', 'dpa_par': 'dpa_par', 'nom_cc': 'nom_cc', 'cod_cc': 'cod_cc', 'region': 'region', 'co_siimdh': 'co_siimdh', 'nombre': 'nombre', 'servicio': 'servicio', 'mod': 'mod', 'mod_abv': 'mod_abv', 'dir': 'dir', 'ref': 'ref', 'tipo_admin': 'tipo_admin', 'cooperante': 'cooperante', 'tipo': 'tipo', 'hombre': 'hombre', 'mujer': 'mujer', 'total': 'total', 'area': 'area', 'asis_prom': 'asis_prom', 'asistencia': 'asistencia', 'x': 'x', 'y': 'y', 'long': 'long', 'lat': 'lat', 'link_maps': 'link_maps', 'pvol_inter': 'pvol_inter', 'pvol_b500m': 'pvol_b500m', 'pvol_b1km': 'pvol_b1km', 'pvol_2km': 'pvol_2km', 'parro_pvol': 'parro_pvol', });
lyr_PersonasconDiscapacidad_5.set('fieldAliases', {'zon_plan': 'zon_plan', 'dis_sen': 'dis_sen', 'uni_des': 'uni_des', 'dpa_despro': 'dpa_despro', 'dpa_prov': 'dpa_prov', 'dpa_descan': 'dpa_descan', 'dpa_can': 'dpa_can', 'dpa_despar': 'dpa_despar', 'dpa_par': 'dpa_par', 'nom_cc': 'nom_cc', 'cod_cc': 'cod_cc', 'region': 'region', 'co_siimdh': 'co_siimdh', 'nombre': 'nombre', 'servicio': 'servicio', 'mod': 'mod', 'mod_abv': 'mod_abv', 'dir': 'dir', 'ref': 'ref', 'tipo_admin': 'tipo_admin', 'cooperante': 'cooperante', 'tipo': 'tipo', 'hombre': 'hombre', 'mujer': 'mujer', 'total': 'total', 'area': 'area', 'asis_prom': 'asis_prom', 'asistencia': 'asistencia', 'x': 'x', 'y': 'y', 'long': 'long', 'lat': 'lat', 'link_maps': 'link_maps', 'pvol_inter': 'pvol_inter', 'pvol_b500m': 'pvol_b500m', 'pvol_b1km': 'pvol_b1km', 'pvol_2km': 'pvol_2km', 'parro_pvol': 'parro_pvol', });
lyr_PersonasAdultoMayores_6.set('fieldAliases', {'zon_plan': 'zon_plan', 'dis_sen': 'dis_sen', 'uni_des': 'uni_des', 'dpa_despro': 'dpa_despro', 'dpa_prov': 'dpa_prov', 'dpa_descan': 'dpa_descan', 'dpa_can': 'dpa_can', 'dpa_despar': 'dpa_despar', 'dpa_par': 'dpa_par', 'nom_cc': 'nom_cc', 'cod_cc': 'cod_cc', 'region': 'region', 'co_siimdh': 'co_siimdh', 'nombre': 'nombre', 'servicio': 'servicio', 'mod': 'mod', 'mod_abv': 'mod_abv', 'dir': 'dir', 'ref': 'ref', 'tipo_admin': 'tipo_admin', 'cooperante': 'cooperante', 'tipo': 'tipo', 'hombre': 'hombre', 'mujer': 'mujer', 'total': 'total', 'area': 'area', 'asis_prom': 'asis_prom', 'asistencia': 'asistencia', 'x': 'x', 'y': 'y', 'long': 'long', 'lat': 'lat', 'link_maps': 'link_maps', 'pvol_inter': 'pvol_inter', 'pvol_b500m': 'pvol_b500m', 'pvol_b1km': 'pvol_b1km', 'pvol_2km': 'pvol_2km', 'parro_pvol': 'parro_pvol', });
lyr_DesarrolloInfantil_7.set('fieldAliases', {'zon_plan': 'zon_plan', 'dis_sen': 'dis_sen', 'uni_des': 'uni_des', 'dpa_despro': 'dpa_despro', 'dpa_prov': 'dpa_prov', 'dpa_descan': 'dpa_descan', 'dpa_can': 'dpa_can', 'dpa_despar': 'dpa_despar', 'dpa_par': 'dpa_par', 'nom_cc': 'nom_cc', 'cod_cc': 'cod_cc', 'region': 'region', 'co_siimdh': 'co_siimdh', 'nombre': 'nombre', 'servicio': 'servicio', 'mod': 'mod', 'mod_abv': 'mod_abv', 'dir': 'dir', 'ref': 'ref', 'tipo_admin': 'tipo_admin', 'cooperante': 'cooperante', 'tipo': 'tipo', 'hombre': 'hombre', 'mujer': 'mujer', 'total': 'total', 'area': 'area', 'asis_prom': 'asis_prom', 'asistencia': 'asistencia', 'x': 'x', 'y': 'y', 'long': 'long', 'lat': 'lat', 'link_maps': 'link_maps', 'pvol_inter': 'pvol_inter', 'pvol_b500m': 'pvol_b500m', 'pvol_b1km': 'pvol_b1km', 'pvol_2km': 'pvol_2km', 'parro_pvol': 'parro_pvol', });
lyr_Provincias_8.set('fieldAliases', {'DPA_PROVIN': 'DPA_PROVIN', 'DPA_DESPRO': 'DPA_DESPRO', 'n': 'n', });
lyr_Parroquiaspevol_1.set('fieldImages', {'DPA_PARROQ': 'TextEdit', 'DPA_DESPAR': 'TextEdit', 'DPA_CANTON': 'TextEdit', 'DPA_DESCAN': 'TextEdit', 'DPA_PROVIN': 'TextEdit', 'DPA_DESPRO': 'TextEdit', 'pel_vol': 'TextEdit', });
lyr_Peligroslahares_2.set('fieldImages', {'nombre': 'TextEdit', });
lyr_Peligrosproximales_3.set('fieldImages', {'nombre': 'TextEdit', });
lyr_ProteccinEspecial_4.set('fieldImages', {'zon_plan': 'TextEdit', 'dis_sen': 'TextEdit', 'uni_des': 'TextEdit', 'dpa_despro': 'TextEdit', 'dpa_prov': 'TextEdit', 'dpa_descan': 'TextEdit', 'dpa_can': 'TextEdit', 'dpa_despar': 'TextEdit', 'dpa_par': 'TextEdit', 'nom_cc': 'TextEdit', 'cod_cc': 'TextEdit', 'region': 'TextEdit', 'co_siimdh': 'TextEdit', 'nombre': 'TextEdit', 'servicio': 'TextEdit', 'mod': 'TextEdit', 'mod_abv': 'TextEdit', 'dir': 'TextEdit', 'ref': 'TextEdit', 'tipo_admin': 'TextEdit', 'cooperante': 'TextEdit', 'tipo': 'TextEdit', 'hombre': 'TextEdit', 'mujer': 'TextEdit', 'total': 'TextEdit', 'area': 'TextEdit', 'asis_prom': 'TextEdit', 'asistencia': 'TextEdit', 'x': 'TextEdit', 'y': 'TextEdit', 'long': 'TextEdit', 'lat': 'TextEdit', 'link_maps': 'TextEdit', 'pvol_inter': 'TextEdit', 'pvol_b500m': 'TextEdit', 'pvol_b1km': 'TextEdit', 'pvol_2km': 'TextEdit', 'parro_pvol': 'TextEdit', });
lyr_PersonasconDiscapacidad_5.set('fieldImages', {'zon_plan': 'TextEdit', 'dis_sen': 'TextEdit', 'uni_des': 'TextEdit', 'dpa_despro': 'TextEdit', 'dpa_prov': 'TextEdit', 'dpa_descan': 'TextEdit', 'dpa_can': 'TextEdit', 'dpa_despar': 'TextEdit', 'dpa_par': 'TextEdit', 'nom_cc': 'TextEdit', 'cod_cc': 'TextEdit', 'region': 'TextEdit', 'co_siimdh': 'TextEdit', 'nombre': 'TextEdit', 'servicio': 'TextEdit', 'mod': 'TextEdit', 'mod_abv': 'TextEdit', 'dir': 'TextEdit', 'ref': 'TextEdit', 'tipo_admin': 'TextEdit', 'cooperante': 'TextEdit', 'tipo': 'TextEdit', 'hombre': 'TextEdit', 'mujer': 'TextEdit', 'total': 'TextEdit', 'area': 'TextEdit', 'asis_prom': 'TextEdit', 'asistencia': 'TextEdit', 'x': 'TextEdit', 'y': 'TextEdit', 'long': 'TextEdit', 'lat': 'TextEdit', 'link_maps': 'TextEdit', 'pvol_inter': 'TextEdit', 'pvol_b500m': 'TextEdit', 'pvol_b1km': 'TextEdit', 'pvol_2km': 'TextEdit', 'parro_pvol': 'TextEdit', });
lyr_PersonasAdultoMayores_6.set('fieldImages', {'zon_plan': 'TextEdit', 'dis_sen': 'TextEdit', 'uni_des': 'TextEdit', 'dpa_despro': 'TextEdit', 'dpa_prov': 'TextEdit', 'dpa_descan': 'TextEdit', 'dpa_can': 'TextEdit', 'dpa_despar': 'TextEdit', 'dpa_par': 'TextEdit', 'nom_cc': 'TextEdit', 'cod_cc': 'TextEdit', 'region': 'TextEdit', 'co_siimdh': 'TextEdit', 'nombre': 'TextEdit', 'servicio': 'TextEdit', 'mod': 'TextEdit', 'mod_abv': 'TextEdit', 'dir': 'TextEdit', 'ref': 'TextEdit', 'tipo_admin': 'TextEdit', 'cooperante': 'TextEdit', 'tipo': 'TextEdit', 'hombre': 'TextEdit', 'mujer': 'TextEdit', 'total': 'TextEdit', 'area': 'TextEdit', 'asis_prom': 'TextEdit', 'asistencia': 'TextEdit', 'x': 'TextEdit', 'y': 'TextEdit', 'long': 'TextEdit', 'lat': 'TextEdit', 'link_maps': 'TextEdit', 'pvol_inter': 'TextEdit', 'pvol_b500m': 'TextEdit', 'pvol_b1km': 'TextEdit', 'pvol_2km': 'TextEdit', 'parro_pvol': 'TextEdit', });
lyr_DesarrolloInfantil_7.set('fieldImages', {'zon_plan': 'TextEdit', 'dis_sen': 'TextEdit', 'uni_des': 'TextEdit', 'dpa_despro': 'TextEdit', 'dpa_prov': 'TextEdit', 'dpa_descan': 'TextEdit', 'dpa_can': 'TextEdit', 'dpa_despar': 'TextEdit', 'dpa_par': 'TextEdit', 'nom_cc': 'TextEdit', 'cod_cc': 'TextEdit', 'region': 'TextEdit', 'co_siimdh': 'TextEdit', 'nombre': 'TextEdit', 'servicio': 'TextEdit', 'mod': 'TextEdit', 'mod_abv': 'TextEdit', 'dir': 'TextEdit', 'ref': 'TextEdit', 'tipo_admin': 'TextEdit', 'cooperante': 'TextEdit', 'tipo': 'TextEdit', 'hombre': 'TextEdit', 'mujer': 'TextEdit', 'total': 'TextEdit', 'area': 'TextEdit', 'asis_prom': 'TextEdit', 'asistencia': 'TextEdit', 'x': 'TextEdit', 'y': 'TextEdit', 'long': 'TextEdit', 'lat': 'TextEdit', 'link_maps': 'TextEdit', 'pvol_inter': 'TextEdit', 'pvol_b500m': 'TextEdit', 'pvol_b1km': 'TextEdit', 'pvol_2km': 'TextEdit', 'parro_pvol': 'TextEdit', });
lyr_Provincias_8.set('fieldImages', {'DPA_PROVIN': 'TextEdit', 'DPA_DESPRO': 'TextEdit', 'n': 'TextEdit', });
lyr_Parroquiaspevol_1.set('fieldLabels', {'DPA_PARROQ': 'inline label - always visible', 'DPA_DESPAR': 'inline label - always visible', 'DPA_CANTON': 'inline label - always visible', 'DPA_DESCAN': 'inline label - always visible', 'DPA_PROVIN': 'inline label - always visible', 'DPA_DESPRO': 'inline label - always visible', 'pel_vol': 'inline label - always visible', });
lyr_Peligroslahares_2.set('fieldLabels', {'nombre': 'inline label - always visible', });
lyr_Peligrosproximales_3.set('fieldLabels', {'nombre': 'inline label - always visible', });
lyr_ProteccinEspecial_4.set('fieldLabels', {'zon_plan': 'inline label - always visible', 'dis_sen': 'inline label - always visible', 'uni_des': 'inline label - always visible', 'dpa_despro': 'inline label - always visible', 'dpa_prov': 'inline label - always visible', 'dpa_descan': 'inline label - always visible', 'dpa_can': 'inline label - always visible', 'dpa_despar': 'inline label - always visible', 'dpa_par': 'inline label - always visible', 'nom_cc': 'inline label - always visible', 'cod_cc': 'inline label - always visible', 'region': 'inline label - always visible', 'co_siimdh': 'inline label - always visible', 'nombre': 'inline label - always visible', 'servicio': 'inline label - always visible', 'mod': 'inline label - always visible', 'mod_abv': 'inline label - always visible', 'dir': 'inline label - always visible', 'ref': 'inline label - always visible', 'tipo_admin': 'inline label - always visible', 'cooperante': 'inline label - always visible', 'tipo': 'inline label - always visible', 'hombre': 'inline label - always visible', 'mujer': 'inline label - always visible', 'total': 'inline label - always visible', 'area': 'inline label - always visible', 'asis_prom': 'inline label - always visible', 'asistencia': 'inline label - always visible', 'x': 'inline label - always visible', 'y': 'inline label - always visible', 'long': 'inline label - always visible', 'lat': 'inline label - always visible', 'link_maps': 'inline label - always visible', 'pvol_inter': 'inline label - always visible', 'pvol_b500m': 'inline label - always visible', 'pvol_b1km': 'inline label - always visible', 'pvol_2km': 'inline label - always visible', 'parro_pvol': 'inline label - always visible', });
lyr_PersonasconDiscapacidad_5.set('fieldLabels', {'zon_plan': 'inline label - always visible', 'dis_sen': 'inline label - always visible', 'uni_des': 'inline label - always visible', 'dpa_despro': 'inline label - always visible', 'dpa_prov': 'inline label - always visible', 'dpa_descan': 'inline label - always visible', 'dpa_can': 'inline label - always visible', 'dpa_despar': 'inline label - always visible', 'dpa_par': 'inline label - always visible', 'nom_cc': 'inline label - always visible', 'cod_cc': 'inline label - always visible', 'region': 'inline label - always visible', 'co_siimdh': 'inline label - always visible', 'nombre': 'inline label - always visible', 'servicio': 'inline label - always visible', 'mod': 'inline label - always visible', 'mod_abv': 'inline label - always visible', 'dir': 'inline label - always visible', 'ref': 'inline label - always visible', 'tipo_admin': 'inline label - always visible', 'cooperante': 'inline label - always visible', 'tipo': 'inline label - always visible', 'hombre': 'inline label - always visible', 'mujer': 'inline label - always visible', 'total': 'inline label - always visible', 'area': 'inline label - always visible', 'asis_prom': 'inline label - always visible', 'asistencia': 'inline label - always visible', 'x': 'inline label - always visible', 'y': 'inline label - always visible', 'long': 'inline label - always visible', 'lat': 'inline label - always visible', 'link_maps': 'inline label - always visible', 'pvol_inter': 'inline label - always visible', 'pvol_b500m': 'inline label - always visible', 'pvol_b1km': 'inline label - always visible', 'pvol_2km': 'inline label - always visible', 'parro_pvol': 'inline label - always visible', });
lyr_PersonasAdultoMayores_6.set('fieldLabels', {'zon_plan': 'inline label - always visible', 'dis_sen': 'inline label - always visible', 'uni_des': 'inline label - always visible', 'dpa_despro': 'inline label - always visible', 'dpa_prov': 'inline label - always visible', 'dpa_descan': 'inline label - always visible', 'dpa_can': 'inline label - always visible', 'dpa_despar': 'inline label - always visible', 'dpa_par': 'inline label - always visible', 'nom_cc': 'inline label - always visible', 'cod_cc': 'inline label - always visible', 'region': 'inline label - always visible', 'co_siimdh': 'inline label - always visible', 'nombre': 'inline label - always visible', 'servicio': 'inline label - always visible', 'mod': 'inline label - always visible', 'mod_abv': 'inline label - always visible', 'dir': 'inline label - always visible', 'ref': 'inline label - always visible', 'tipo_admin': 'inline label - always visible', 'cooperante': 'inline label - always visible', 'tipo': 'inline label - always visible', 'hombre': 'inline label - always visible', 'mujer': 'inline label - always visible', 'total': 'inline label - always visible', 'area': 'inline label - always visible', 'asis_prom': 'inline label - always visible', 'asistencia': 'inline label - always visible', 'x': 'inline label - always visible', 'y': 'inline label - always visible', 'long': 'inline label - always visible', 'lat': 'inline label - always visible', 'link_maps': 'inline label - always visible', 'pvol_inter': 'inline label - always visible', 'pvol_b500m': 'inline label - always visible', 'pvol_b1km': 'inline label - always visible', 'pvol_2km': 'inline label - always visible', 'parro_pvol': 'inline label - always visible', });
lyr_DesarrolloInfantil_7.set('fieldLabels', {'zon_plan': 'inline label - always visible', 'dis_sen': 'inline label - always visible', 'uni_des': 'inline label - always visible', 'dpa_despro': 'inline label - always visible', 'dpa_prov': 'inline label - always visible', 'dpa_descan': 'inline label - always visible', 'dpa_can': 'inline label - always visible', 'dpa_despar': 'inline label - always visible', 'dpa_par': 'inline label - always visible', 'nom_cc': 'inline label - always visible', 'cod_cc': 'inline label - always visible', 'region': 'inline label - always visible', 'co_siimdh': 'inline label - always visible', 'nombre': 'inline label - always visible', 'servicio': 'inline label - always visible', 'mod': 'inline label - always visible', 'mod_abv': 'inline label - always visible', 'dir': 'inline label - always visible', 'ref': 'inline label - always visible', 'tipo_admin': 'inline label - always visible', 'cooperante': 'inline label - always visible', 'tipo': 'inline label - always visible', 'hombre': 'inline label - always visible', 'mujer': 'inline label - always visible', 'total': 'inline label - always visible', 'area': 'inline label - always visible', 'asis_prom': 'inline label - always visible', 'asistencia': 'inline label - always visible', 'x': 'inline label - always visible', 'y': 'inline label - always visible', 'long': 'inline label - always visible', 'lat': 'inline label - always visible', 'link_maps': 'inline label - always visible', 'pvol_inter': 'inline label - always visible', 'pvol_b500m': 'inline label - always visible', 'pvol_b1km': 'inline label - always visible', 'pvol_2km': 'inline label - always visible', 'parro_pvol': 'inline label - always visible', });
lyr_Provincias_8.set('fieldLabels', {'DPA_PROVIN': 'inline label - always visible', 'DPA_DESPRO': 'inline label - always visible', 'n': 'hidden field', });
lyr_Provincias_8.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});