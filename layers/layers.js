ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:2154").setExtent([602975.400000, 6894730.299999, 669269.900000, 7106928.799999]);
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
var format_transp_reseau_routiershp_1 = new ol.format.GeoJSON();
var features_transp_reseau_routiershp_1 = format_transp_reseau_routiershp_1.readFeatures(json_transp_reseau_routiershp_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:2154'});
var jsonSource_transp_reseau_routiershp_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_transp_reseau_routiershp_1.addFeatures(features_transp_reseau_routiershp_1);
var lyr_transp_reseau_routiershp_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_transp_reseau_routiershp_1, 
                style: style_transp_reseau_routiershp_1,
                popuplayertitle: 'transp_reseau_routier.shp',
                interactive: true,
                title: '<img src="styles/legend/transp_reseau_routiershp_1.png" /> transp_reseau_routier.shp'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_transp_reseau_routiershp_1.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_transp_reseau_routiershp_1];
lyr_transp_reseau_routiershp_1.set('fieldAliases', {'id': 'id', 'numero': 'numero', 'cl_admin': 'cl_admin', 'long_m': 'long_m', });
lyr_transp_reseau_routiershp_1.set('fieldImages', {'id': 'TextEdit', 'numero': 'TextEdit', 'cl_admin': 'TextEdit', 'long_m': 'TextEdit', });
lyr_transp_reseau_routiershp_1.set('fieldLabels', {'id': 'hidden field', 'numero': 'inline label - visible with data', 'cl_admin': 'hidden field', 'long_m': 'inline label - visible with data', });
lyr_transp_reseau_routiershp_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});