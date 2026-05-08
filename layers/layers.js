var wms_layers = [];

var format_Primaryparkingarea_0 = new ol.format.GeoJSON();
var features_Primaryparkingarea_0 = format_Primaryparkingarea_0.readFeatures(json_Primaryparkingarea_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Primaryparkingarea_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Primaryparkingarea_0.addFeatures(features_Primaryparkingarea_0);
var lyr_Primaryparkingarea_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Primaryparkingarea_0, 
                style: style_Primaryparkingarea_0,
                popuplayertitle: 'Primary parking area',
                interactive: true,
                title: '<img src="styles/legend/Primaryparkingarea_0.png" /> Primary parking area'
            });
var format_cugrounds_1 = new ol.format.GeoJSON();
var features_cugrounds_1 = format_cugrounds_1.readFeatures(json_cugrounds_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_cugrounds_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_cugrounds_1.addFeatures(features_cugrounds_1);
var lyr_cugrounds_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_cugrounds_1, 
                style: style_cugrounds_1,
                popuplayertitle: 'cu grounds',
                interactive: true,
                title: '<img src="styles/legend/cugrounds_1.png" /> cu grounds'
            });
var format_reservedparkingarea_2 = new ol.format.GeoJSON();
var features_reservedparkingarea_2 = format_reservedparkingarea_2.readFeatures(json_reservedparkingarea_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_reservedparkingarea_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_reservedparkingarea_2.addFeatures(features_reservedparkingarea_2);
var lyr_reservedparkingarea_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_reservedparkingarea_2, 
                style: style_reservedparkingarea_2,
                popuplayertitle: 'reserved parking area',
                interactive: true,
                title: '<img src="styles/legend/reservedparkingarea_2.png" /> reserved parking area'
            });
var format_building_3 = new ol.format.GeoJSON();
var features_building_3 = format_building_3.readFeatures(json_building_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_building_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_building_3.addFeatures(features_building_3);
var lyr_building_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_building_3, 
                style: style_building_3,
                popuplayertitle: 'building',
                interactive: true,
                title: '<img src="styles/legend/building_3.png" /> building'
            });
var format_mainroads_4 = new ol.format.GeoJSON();
var features_mainroads_4 = format_mainroads_4.readFeatures(json_mainroads_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_mainroads_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_mainroads_4.addFeatures(features_mainroads_4);
var lyr_mainroads_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_mainroads_4, 
                style: style_mainroads_4,
                popuplayertitle: 'main roads ',
                interactive: true,
                title: '<img src="styles/legend/mainroads_4.png" /> main roads '
            });
var format_Minorroads_5 = new ol.format.GeoJSON();
var features_Minorroads_5 = format_Minorroads_5.readFeatures(json_Minorroads_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Minorroads_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Minorroads_5.addFeatures(features_Minorroads_5);
var lyr_Minorroads_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Minorroads_5, 
                style: style_Minorroads_5,
                popuplayertitle: 'Minor roads',
                interactive: true,
                title: '<img src="styles/legend/Minorroads_5.png" /> Minor roads'
            });
var format_Mainparkingarea_6 = new ol.format.GeoJSON();
var features_Mainparkingarea_6 = format_Mainparkingarea_6.readFeatures(json_Mainparkingarea_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Mainparkingarea_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Mainparkingarea_6.addFeatures(features_Mainparkingarea_6);
var lyr_Mainparkingarea_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Mainparkingarea_6, 
                style: style_Mainparkingarea_6,
                popuplayertitle: 'Main parking area',
                interactive: true,
                title: '<img src="styles/legend/Mainparkingarea_6.png" /> Main parking area'
            });
var format_GraduationVenue_7 = new ol.format.GeoJSON();
var features_GraduationVenue_7 = format_GraduationVenue_7.readFeatures(json_GraduationVenue_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_GraduationVenue_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_GraduationVenue_7.addFeatures(features_GraduationVenue_7);
var lyr_GraduationVenue_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_GraduationVenue_7, 
                style: style_GraduationVenue_7,
                popuplayertitle: 'Graduation Venue',
                interactive: true,
                title: '<img src="styles/legend/GraduationVenue_7.png" /> Graduation Venue'
            });
var format_points_8 = new ol.format.GeoJSON();
var features_points_8 = format_points_8.readFeatures(json_points_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_points_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_points_8.addFeatures(features_points_8);
var lyr_points_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_points_8, 
                style: style_points_8,
                popuplayertitle: 'points',
                interactive: true,
                title: '<img src="styles/legend/points_8.png" /> points'
            });
var format_parkingpoints_9 = new ol.format.GeoJSON();
var features_parkingpoints_9 = format_parkingpoints_9.readFeatures(json_parkingpoints_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_parkingpoints_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_parkingpoints_9.addFeatures(features_parkingpoints_9);
var lyr_parkingpoints_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_parkingpoints_9, 
                style: style_parkingpoints_9,
                popuplayertitle: 'parking points',
                interactive: true,
                title: '<img src="styles/legend/parkingpoints_9.png" /> parking points'
            });

lyr_Primaryparkingarea_0.setVisible(true);lyr_cugrounds_1.setVisible(true);lyr_reservedparkingarea_2.setVisible(true);lyr_building_3.setVisible(true);lyr_mainroads_4.setVisible(true);lyr_Minorroads_5.setVisible(true);lyr_Mainparkingarea_6.setVisible(true);lyr_GraduationVenue_7.setVisible(true);lyr_points_8.setVisible(true);lyr_parkingpoints_9.setVisible(true);
var layersList = [lyr_Primaryparkingarea_0,lyr_cugrounds_1,lyr_reservedparkingarea_2,lyr_building_3,lyr_mainroads_4,lyr_Minorroads_5,lyr_Mainparkingarea_6,lyr_GraduationVenue_7,lyr_points_8,lyr_parkingpoints_9];
lyr_Primaryparkingarea_0.set('fieldAliases', {'id': 'id', });
lyr_cugrounds_1.set('fieldAliases', {'id': 'id', });
lyr_reservedparkingarea_2.set('fieldAliases', {'id': 'id', });
lyr_building_3.set('fieldAliases', {'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'building': 'building', 'tower_type': 'tower_type', 'man_made': 'man_made', 'amenity': 'amenity', 'tourism': 'tourism', });
lyr_mainroads_4.set('fieldAliases', {'id': 'id', });
lyr_Minorroads_5.set('fieldAliases', {'id': 'id', });
lyr_Mainparkingarea_6.set('fieldAliases', {'fid': 'fid', 'id': 'id', });
lyr_GraduationVenue_7.set('fieldAliases', {'id': 'id', 'ddd': 'ddd', });
lyr_points_8.set('fieldAliases', {'id': 'id', });
lyr_parkingpoints_9.set('fieldAliases', {'id': 'id', });
lyr_Primaryparkingarea_0.set('fieldImages', {'id': 'TextEdit', });
lyr_cugrounds_1.set('fieldImages', {'id': 'TextEdit', });
lyr_reservedparkingarea_2.set('fieldImages', {'id': 'TextEdit', });
lyr_building_3.set('fieldImages', {'full_id': 'TextEdit', 'osm_id': 'TextEdit', 'osm_type': 'TextEdit', 'building': 'TextEdit', 'tower_type': 'TextEdit', 'man_made': 'TextEdit', 'amenity': 'TextEdit', 'tourism': 'TextEdit', });
lyr_mainroads_4.set('fieldImages', {'id': 'TextEdit', });
lyr_Minorroads_5.set('fieldImages', {'id': 'TextEdit', });
lyr_Mainparkingarea_6.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', });
lyr_GraduationVenue_7.set('fieldImages', {'id': '', 'ddd': '', });
lyr_points_8.set('fieldImages', {'id': 'TextEdit', });
lyr_parkingpoints_9.set('fieldImages', {'id': 'TextEdit', });
lyr_Primaryparkingarea_0.set('fieldLabels', {'id': 'no label', });
lyr_cugrounds_1.set('fieldLabels', {'id': 'no label', });
lyr_reservedparkingarea_2.set('fieldLabels', {'id': 'no label', });
lyr_building_3.set('fieldLabels', {'full_id': 'header label - visible with data', 'osm_id': 'no label', 'osm_type': 'no label', 'building': 'no label', 'tower_type': 'no label', 'man_made': 'no label', 'amenity': 'no label', 'tourism': 'no label', });
lyr_mainroads_4.set('fieldLabels', {'id': 'no label', });
lyr_Minorroads_5.set('fieldLabels', {'id': 'no label', });
lyr_Mainparkingarea_6.set('fieldLabels', {'fid': 'no label', 'id': 'no label', });
lyr_GraduationVenue_7.set('fieldLabels', {'id': 'no label', 'ddd': 'no label', });
lyr_points_8.set('fieldLabels', {'id': 'no label', });
lyr_parkingpoints_9.set('fieldLabels', {'id': 'no label', });
lyr_parkingpoints_9.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});