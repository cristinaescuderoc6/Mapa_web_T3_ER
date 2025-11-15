var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Provincia_1 = new ol.format.GeoJSON();
var features_Provincia_1 = format_Provincia_1.readFeatures(json_Provincia_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Provincia_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Provincia_1.addFeatures(features_Provincia_1);
var lyr_Provincia_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Provincia_1, 
                style: style_Provincia_1,
                popuplayertitle: 'Provincia',
                interactive: true,
                title: '<img src="styles/legend/Provincia_1.png" /> Provincia'
            });
var format_Departamentoo_2 = new ol.format.GeoJSON();
var features_Departamentoo_2 = format_Departamentoo_2.readFeatures(json_Departamentoo_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Departamentoo_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Departamentoo_2.addFeatures(features_Departamentoo_2);
var lyr_Departamentoo_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Departamentoo_2, 
                style: style_Departamentoo_2,
                popuplayertitle: 'Departamentoo',
                interactive: true,
                title: '<img src="styles/legend/Departamentoo_2.png" /> Departamentoo'
            });
var format_Rios_quebradas_3 = new ol.format.GeoJSON();
var features_Rios_quebradas_3 = format_Rios_quebradas_3.readFeatures(json_Rios_quebradas_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Rios_quebradas_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Rios_quebradas_3.addFeatures(features_Rios_quebradas_3);
var lyr_Rios_quebradas_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Rios_quebradas_3, 
                style: style_Rios_quebradas_3,
                popuplayertitle: 'Rios_quebradas',
                interactive: true,
                title: '<img src="styles/legend/Rios_quebradas_3.png" /> Rios_quebradas'
            });
var format_Vias_4 = new ol.format.GeoJSON();
var features_Vias_4 = format_Vias_4.readFeatures(json_Vias_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Vias_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Vias_4.addFeatures(features_Vias_4);
var lyr_Vias_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Vias_4, 
                style: style_Vias_4,
                popuplayertitle: 'Vias',
                interactive: true,
                title: '<img src="styles/legend/Vias_4.png" /> Vias'
            });
var format_iiee_5 = new ol.format.GeoJSON();
var features_iiee_5 = format_iiee_5.readFeatures(json_iiee_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_iiee_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_iiee_5.addFeatures(features_iiee_5);
var lyr_iiee_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_iiee_5, 
                style: style_iiee_5,
                popuplayertitle: 'iiee',
                interactive: true,
                title: '<img src="styles/legend/iiee_5.png" /> iiee'
            });

lyr_OSMStandard_0.setVisible(true);lyr_Provincia_1.setVisible(true);lyr_Departamentoo_2.setVisible(true);lyr_Rios_quebradas_3.setVisible(true);lyr_Vias_4.setVisible(true);lyr_iiee_5.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_Provincia_1,lyr_Departamentoo_2,lyr_Rios_quebradas_3,lyr_Vias_4,lyr_iiee_5];
lyr_Provincia_1.set('fieldAliases', {'fid': 'fid', 'COUNT': 'COUNT', 'FIRST_IDPR': 'FIRST_IDPR', 'NOMBPROV': 'Nombre de la provincia', 'FIRST_NOMB': 'FIRST_NOMB', 'LAST_DCTO': 'LAST_DCTO', 'LAST_LEY': 'LAST_LEY', 'FIRST_FECH': 'FIRST_FECH', 'LAST_FECHA': 'LAST_FECHA', 'MIN_SHAPE_': 'MIN_SHAPE_', 'ha': 'ha', 'video': 'Video informativo', 'wikipedia': 'Informacion de la provincia', 'imagen web': 'Localizacion de la provincia', 'imagen': 'Ubicacion del departamento ', });
lyr_Departamentoo_2.set('fieldAliases', {'fid': 'fid', 'NOMBDEP': 'NOMBDEP', 'COUNT': 'COUNT', 'FIRST_IDDP': 'FIRST_IDDP', 'HECTARES': 'HECTARES', 'video': 'video', 'wiki': 'wiki', 'imagen': 'imagen', });
lyr_Rios_quebradas_3.set('fieldAliases', {'fid': 'fid', 'Rasgo_Prin': 'Rasgo_Prin', 'Rasgo_Secu': 'Rasgo_Secu', 'Nombre': 'Nombre', 'Longitud': 'Longitud', });
lyr_Vias_4.set('fieldAliases', {'fid': 'fid', 'RODADURA': 'RODADURA', 'COD_DS11': 'COD_DS11', 'COD_DS12': 'COD_DS12', 'TRAY_DS12': 'TRAY_DS12', 'TRAY_DS11': 'TRAY_DS11', 'UBIGEO': 'UBIGEO', 'DEP': 'DEP', 'PROV': 'PROV', 'COD_DEP': 'COD_DEP', 'COD_PROV': 'COD_PROV', 'LONG_KM': 'LONG_KM', 'OBS': 'OBS', 'SENTIDO': 'SENTIDO', 'BASE': 'BASE', 'DATA': 'DATA', 'FECHA_ACTU': 'FECHA_ACTU', 'FUENTE': 'FUENTE', 'COD_RODADU': 'COD_RODADU', 'NOMBDIST': 'NOMBDIST', 'CAPITAL': 'CAPITAL', });
lyr_iiee_5.set('fieldAliases', {'Código Modular': 'Código Modular', 'Anexo': 'Anexo', 'Nombre de SS.EE.': 'Nombre de SS.EE.', 'Ubigeo': 'Ubigeo', 'Departamento': 'Departamento', 'Provincia': 'Provincia', 'Distrito': 'Distrito', 'Código DRE/UGEL': 'Código DRE/UGEL', 'DRE / UGEL': 'DRE / UGEL', 'Centro Poblado': 'Centro Poblado', 'Código Centro Poblado': 'Código Centro Poblado', 'Código Local': 'Código Local', 'Dirección': 'Dirección', 'Nivel / Modalidad': 'Nivel / Modalidad', 'Gestion / Dependencia': 'Gestion / Dependencia', 'Latitud': 'Latitud', 'Longitud': 'Longitud', 'Altitud': 'Altitud', 'Fuente de coordenadas': 'Fuente de coordenadas', });
lyr_Provincia_1.set('fieldImages', {'fid': 'Hidden', 'COUNT': 'Hidden', 'FIRST_IDPR': 'Hidden', 'NOMBPROV': 'TextEdit', 'FIRST_NOMB': 'Hidden', 'LAST_DCTO': 'Hidden', 'LAST_LEY': 'Hidden', 'FIRST_FECH': 'Hidden', 'LAST_FECHA': 'Hidden', 'MIN_SHAPE_': 'Hidden', 'ha': 'TextEdit', 'video': 'TextEdit', 'wikipedia': 'TextEdit', 'imagen web': 'TextEdit', 'imagen': 'ExternalResource', });
lyr_Departamentoo_2.set('fieldImages', {'fid': 'TextEdit', 'NOMBDEP': 'TextEdit', 'COUNT': 'TextEdit', 'FIRST_IDDP': 'TextEdit', 'HECTARES': 'TextEdit', 'video': 'TextEdit', 'wiki': 'TextEdit', 'imagen': 'TextEdit', });
lyr_Rios_quebradas_3.set('fieldImages', {'fid': 'TextEdit', 'Rasgo_Prin': 'TextEdit', 'Rasgo_Secu': 'TextEdit', 'Nombre': 'TextEdit', 'Longitud': 'TextEdit', });
lyr_Vias_4.set('fieldImages', {'fid': 'TextEdit', 'RODADURA': 'TextEdit', 'COD_DS11': 'TextEdit', 'COD_DS12': 'TextEdit', 'TRAY_DS12': 'TextEdit', 'TRAY_DS11': 'TextEdit', 'UBIGEO': 'TextEdit', 'DEP': 'TextEdit', 'PROV': 'TextEdit', 'COD_DEP': 'TextEdit', 'COD_PROV': 'TextEdit', 'LONG_KM': 'TextEdit', 'OBS': 'TextEdit', 'SENTIDO': 'TextEdit', 'BASE': 'TextEdit', 'DATA': 'TextEdit', 'FECHA_ACTU': 'TextEdit', 'FUENTE': 'TextEdit', 'COD_RODADU': 'TextEdit', 'NOMBDIST': 'TextEdit', 'CAPITAL': 'TextEdit', });
lyr_iiee_5.set('fieldImages', {'Código Modular': 'TextEdit', 'Anexo': 'TextEdit', 'Nombre de SS.EE.': 'TextEdit', 'Ubigeo': 'TextEdit', 'Departamento': 'TextEdit', 'Provincia': 'TextEdit', 'Distrito': 'TextEdit', 'Código DRE/UGEL': 'TextEdit', 'DRE / UGEL': 'TextEdit', 'Centro Poblado': 'TextEdit', 'Código Centro Poblado': 'TextEdit', 'Código Local': 'TextEdit', 'Dirección': 'TextEdit', 'Nivel / Modalidad': 'TextEdit', 'Gestion / Dependencia': 'TextEdit', 'Latitud': 'TextEdit', 'Longitud': 'TextEdit', 'Altitud': 'TextEdit', 'Fuente de coordenadas': 'TextEdit', });
lyr_Provincia_1.set('fieldLabels', {'NOMBPROV': 'inline label - always visible', 'ha': 'inline label - always visible', 'video': 'inline label - always visible', 'wikipedia': 'inline label - always visible', 'imagen web': 'inline label - always visible', 'imagen': 'inline label - always visible', });
lyr_Departamentoo_2.set('fieldLabels', {'fid': 'no label', 'NOMBDEP': 'no label', 'COUNT': 'no label', 'FIRST_IDDP': 'no label', 'HECTARES': 'no label', 'video': 'no label', 'wiki': 'no label', 'imagen': 'no label', });
lyr_Rios_quebradas_3.set('fieldLabels', {'fid': 'no label', 'Rasgo_Prin': 'no label', 'Rasgo_Secu': 'no label', 'Nombre': 'no label', 'Longitud': 'no label', });
lyr_Vias_4.set('fieldLabels', {'fid': 'no label', 'RODADURA': 'no label', 'COD_DS11': 'no label', 'COD_DS12': 'no label', 'TRAY_DS12': 'no label', 'TRAY_DS11': 'no label', 'UBIGEO': 'no label', 'DEP': 'no label', 'PROV': 'no label', 'COD_DEP': 'no label', 'COD_PROV': 'no label', 'LONG_KM': 'no label', 'OBS': 'no label', 'SENTIDO': 'no label', 'BASE': 'no label', 'DATA': 'no label', 'FECHA_ACTU': 'no label', 'FUENTE': 'no label', 'COD_RODADU': 'no label', 'NOMBDIST': 'no label', 'CAPITAL': 'no label', });
lyr_iiee_5.set('fieldLabels', {'Código Modular': 'no label', 'Anexo': 'no label', 'Nombre de SS.EE.': 'no label', 'Ubigeo': 'no label', 'Departamento': 'no label', 'Provincia': 'no label', 'Distrito': 'no label', 'Código DRE/UGEL': 'no label', 'DRE / UGEL': 'no label', 'Centro Poblado': 'no label', 'Código Centro Poblado': 'no label', 'Código Local': 'no label', 'Dirección': 'no label', 'Nivel / Modalidad': 'no label', 'Gestion / Dependencia': 'no label', 'Latitud': 'no label', 'Longitud': 'no label', 'Altitud': 'no label', 'Fuente de coordenadas': 'no label', });
lyr_iiee_5.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});