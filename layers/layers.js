var wms_layers = [];


        var lyr_googlesatellitehybrid_0 = new ol.layer.Tile({
            'title': 'google satellite hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_Haciendas_18501900_1 = new ol.format.GeoJSON();
var features_Haciendas_18501900_1 = format_Haciendas_18501900_1.readFeatures(json_Haciendas_18501900_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Haciendas_18501900_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Haciendas_18501900_1.addFeatures(features_Haciendas_18501900_1);
var lyr_Haciendas_18501900_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Haciendas_18501900_1, 
                style: style_Haciendas_18501900_1,
                popuplayertitle: 'Haciendas_1850-1900',
                interactive: true,
    title: 'Haciendas_1850-1900<br />\
    <img src="styles/legend/Haciendas_18501900_1_0.png" /> Abangares<br />\
    <img src="styles/legend/Haciendas_18501900_1_1.png" /> Animas<br />\
    <img src="styles/legend/Haciendas_18501900_1_2.png" /> Bagaces<br />\
    <img src="styles/legend/Haciendas_18501900_1_3.png" /> Cacao (Pelon)<br />\
    <img src="styles/legend/Haciendas_18501900_1_4.png" /> Chocolata<br />\
    <img src="styles/legend/Haciendas_18501900_1_5.png" /> Ciruelas<br />\
    <img src="styles/legend/Haciendas_18501900_1_6.png" /> Cofradia El Rosario<br />\
    <img src="styles/legend/Haciendas_18501900_1_7.png" /> Cofradia El Viejo<br />\
    <img src="styles/legend/Haciendas_18501900_1_8.png" /> Cuipilapa<br />\
    <img src="styles/legend/Haciendas_18501900_1_9.png" /> Culeba<br />\
    <img src="styles/legend/Haciendas_18501900_1_10.png" /> El Amo<br />\
    <img src="styles/legend/Haciendas_18501900_1_11.png" /> El Jobo<br />\
    <img src="styles/legend/Haciendas_18501900_1_12.png" /> El Pelon<br />\
    <img src="styles/legend/Haciendas_18501900_1_13.png" /> El Real<br />\
    <img src="styles/legend/Haciendas_18501900_1_14.png" /> Guapote<br />\
    <img src="styles/legend/Haciendas_18501900_1_15.png" /> Hedionda<br />\
    <img src="styles/legend/Haciendas_18501900_1_16.png" /> Higueron<br />\
    <img src="styles/legend/Haciendas_18501900_1_17.png" /> Jeronimo<br />\
    <img src="styles/legend/Haciendas_18501900_1_18.png" /> La Catalina<br />\
    <img src="styles/legend/Haciendas_18501900_1_19.png" /> La Cueva<br />\
    <img src="styles/legend/Haciendas_18501900_1_20.png" /> La Palma<br />\
    <img src="styles/legend/Haciendas_18501900_1_21.png" /> Las Trancas<br />\
    <img src="styles/legend/Haciendas_18501900_1_22.png" /> Llano Grande<br />\
    <img src="styles/legend/Haciendas_18501900_1_23.png" /> Miravalles<br />\
    <img src="styles/legend/Haciendas_18501900_1_24.png" /> Mogote<br />\
    <img src="styles/legend/Haciendas_18501900_1_25.png" /> Monteverde<br />\
    <img src="styles/legend/Haciendas_18501900_1_26.png" /> Municipalidad<br />\
    <img src="styles/legend/Haciendas_18501900_1_27.png" /> Murcielago<br />\
    <img src="styles/legend/Haciendas_18501900_1_28.png" /> Naranjo<br />\
    <img src="styles/legend/Haciendas_18501900_1_29.png" /> Orosi<br />\
    <img src="styles/legend/Haciendas_18501900_1_30.png" /> Palo Verde<br />\
    <img src="styles/legend/Haciendas_18501900_1_31.png" /> Paso Hondo<br />\
    <img src="styles/legend/Haciendas_18501900_1_32.png" /> San Jeronimo<br />\
    <img src="styles/legend/Haciendas_18501900_1_33.png" /> San Mateo<br />\
    <img src="styles/legend/Haciendas_18501900_1_34.png" /> San Rafael<br />\
    <img src="styles/legend/Haciendas_18501900_1_35.png" /> San Roque<br />\
    <img src="styles/legend/Haciendas_18501900_1_36.png" /> Santa Maria<br />\
    <img src="styles/legend/Haciendas_18501900_1_37.png" /> Santa Rosa<br />\
    <img src="styles/legend/Haciendas_18501900_1_38.png" /> Santo Tomas<br />\
    <img src="styles/legend/Haciendas_18501900_1_39.png" /> Sapoa<br />\
    <img src="styles/legend/Haciendas_18501900_1_40.png" /> Sitio Boquerones<br />\
    <img src="styles/legend/Haciendas_18501900_1_41.png" /> Sitio Las Cañas<br />\
    <img src="styles/legend/Haciendas_18501900_1_42.png" /> Sitio Potrero<br />\
    <img src="styles/legend/Haciendas_18501900_1_43.png" /> Tempisque<br />\
    <img src="styles/legend/Haciendas_18501900_1_44.png" /> Tenorio<br />\
    <img src="styles/legend/Haciendas_18501900_1_45.png" /> Tierra Blanca<br />\
    <img src="styles/legend/Haciendas_18501900_1_46.png" /> Ujarras<br />\
    <img src="styles/legend/Haciendas_18501900_1_47.png" /> Ventanas<br />\
    <img src="styles/legend/Haciendas_18501900_1_48.png" /> Zapotal<br />' });
var group_MapaCatastral = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Mapa Catastral'});
var group_Cartografia5k = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Cartografia 5k'});
var group_Cartografia25k = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Cartografia 25k'});
var group_Mosaicosdehojas = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Mosaicos de hojas'});
var group_Ortofotos = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Ortofotos'});

lyr_googlesatellitehybrid_0.setVisible(true);lyr_Haciendas_18501900_1.setVisible(true);
var layersList = [lyr_googlesatellitehybrid_0,lyr_Haciendas_18501900_1];
lyr_Haciendas_18501900_1.set('fieldAliases', {'id': 'id', 'Nombre': 'Nombre', 'Año': 'Año', 'AreaHa': 'AreaHa', });
lyr_Haciendas_18501900_1.set('fieldImages', {'id': 'TextEdit', 'Nombre': 'TextEdit', 'Año': 'TextEdit', 'AreaHa': '', });
lyr_Haciendas_18501900_1.set('fieldLabels', {'id': 'header label - visible with data', 'Nombre': 'header label - visible with data', 'Año': 'header label - visible with data', 'AreaHa': 'header label - visible with data', });
lyr_Haciendas_18501900_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});