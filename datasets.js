// Pakistan GIS Library: the data.
// To add a dataset, copy one { ... } block, paste it above the last ], and change the details.
// grade: A import into ArcGIS, B preview only or paid, C from papers, reports and images, D by request, E not accessible
// contributors: names only, no registration numbers.
// gradeBy: "student" if the student graded it, "suggested" if we did.
window.CATEGORIES=[{"id": "base", "name": "Boundaries and base maps", "color": "#3b5b92"}, {"id": "terrain", "name": "Terrain and satellite imagery", "color": "#8a5a2b"}, {"id": "landuse", "name": "Land use and planning", "color": "#b8860b"}, {"id": "facilities", "name": "Buildings and public facilities", "color": "#b0413e"}, {"id": "transport", "name": "Transport, energy and infrastructure", "color": "#4a4a55"}, {"id": "people", "name": "Population and society", "color": "#7a3e8e"}, {"id": "environment", "name": "Environment, climate and hazards", "color": "#2e7d5b"}, {"id": "heritage", "name": "Heritage, culture and tourism", "color": "#c2571a"}];
window.PLACES={
  "Islamabad":{"lat":33.6938,"lng":73.0652,"parent":"Pakistan"},
  "I-10 and I-11":{"lat":33.648,"lng":73.03,"parent":"Islamabad"},
  "I-9":{"lat":33.659,"lng":73.056,"parent":"Islamabad"},
  "I-12":{"lat":33.633,"lng":72.99,"parent":"Islamabad"},
  "B-17":{"lat":33.687,"lng":72.826,"parent":"Islamabad"},
  "Bari Imam":{"lat":33.7447,"lng":73.113,"parent":"Islamabad"},
  "D-12":{"lat":33.7,"lng":72.948,"parent":"Islamabad"},
  "G-6":{"lat":33.713,"lng":73.088,"parent":"Islamabad"},
  "F-9 Park":{"lat":33.7017,"lng":73.0228,"parent":"Islamabad"},
  "Rawal Lake":{"lat":33.702,"lng":73.127,"parent":"Islamabad"},
  "Saidpur":{"lat":33.743,"lng":73.069,"parent":"Islamabad"},
  "Chak Shahzad":{"lat":33.666,"lng":73.145,"parent":"Islamabad"},
  "Bahria Enclave":{"lat":33.69,"lng":73.22,"parent":"Islamabad"},
  "Kahuta Industrial Triangle":{"lat":33.5463,"lng":73.159,"parent":"Islamabad"},
  "Rawat":{"lat":33.495,"lng":73.196,"parent":"Rawalpindi"},
  "Rawalpindi":{"lat":33.59,"lng":73.048,"parent":"Pakistan"},
  "Liaquat Bagh":{"lat":33.6062,"lng":73.0638,"parent":"Rawalpindi"},
  "Taxila":{"lat":33.746,"lng":72.82,"parent":"Pakistan"},
  "Murree":{"lat":33.907,"lng":73.3943,"parent":"Pakistan"},
  "Muzaffarabad":{"lat":34.37,"lng":73.4711,"parent":"Pakistan"},
  "Skardu":{"lat":35.2971,"lng":75.6333,"parent":"Pakistan"},
  "Islamkot, Tharparkar":{"lat":24.701,"lng":70.178,"parent":"Pakistan"},
  "Karachi":{"lat":24.8607,"lng":67.0011,"parent":"Pakistan"},
  "Punjab":{"lat":30.9,"lng":72.3,"parent":"Pakistan"}
};
window.PROJECTS={
 "Abeer Ahmad Shinwari": "Literary Community Center, Islamabad",
 "Ahmed Ali Ahtisham": "Endangered species and wildlife trade",
 "Amna Amjid": "Site analysis and mythical evolution, Islamabad",
 "Anushay Hassan Jahangiri": "Site selection around Bahria Enclave",
 "Areeba Zahid": "Loadshedding in Karachi",
 "Aroush Javed": "Low-income housing, comparing three sites",
 "Bushra Khurshid": "Artisans and site selection in Muzaffarabad",
 "Fatima Atif": "Memories of Murree",
 "Hadia Sarfraz": "Women's skills and fashion-learning spaces, Saidpur",
 "Khawaja Muhammad Ali": "Red Fort, Muzaffarabad",
 "M. Abdullah Baig": "Theme park in F-9 without harming its ecology",
 "M. Muzzammill Ullah Durrani": "Leftover flour mill in I-9",
 "Maha Waqas": "Bunyaad: a centre for daily-wage labour, Chak Shahzad",
 "Maham Amjad": "Taxila and its heritage",
 "Mahin Azam": "Hazards and resilient communication",
 "Maryam Fatima": "Change and memory in Rawalpindi",
 "Nida Fatima": "Honeybees and beekeeping, Murree",
 "Nouman Nawaz": "A circus train on Pakistan Railways",
 "Rabia Tahir": "Education for vulnerable communities, Rawalpindi",
 "Samar Sajjad": "Bari Imam shrine, Noorpur Shahan",
 "Syeda Haleema Rehan": "Flooding and runoff in D-12",
 "Syeda Soha Sohail": "Traditional games centre at Liaquat Bagh",
 "Varisha Asif": "Rang-e-Safir: a truck art adda, Rawalpindi",
 "Widad Naseem": "Coal mining around Islamkot, Tharparkar",
 "Zahra Ahmed": "Memory as a Spatial Force, Islamabad",
 "Zahrah Umair": "Rawal Lake",
 "Zaina Waseem": "Spaces of Expression: music and dance in Rawalpindi",
 "Zainab Amjad": "Circular Construction Innovation Hub, Kahuta Triangle",
 "Zainab Naveed": "Skardu"
};
window.DATASETS=[
{
 "id": "openstreetmap-extract-for-pakistan-geofabrik",
 "title": "OpenStreetMap extract for Pakistan (Geofabrik)",
 "category": "base",
 "places": [
  "Pakistan"
 ],
 "grade": "A",
 "gradeBy": "student",
 "type": "GIS layer",
 "format": "Shapefile, PBF",
 "year": "Updated daily",
 "access": "Free (ODbL, credit OpenStreetMap)",
 "creator": "OpenStreetMap contributors, Geofabrik",
 "link": "https://download.geofabrik.de/asia/pakistan.html",
 "download": "https://download.geofabrik.de/asia/pakistan-latest-free.shp.zip",
 "contributors": [
  "Abeer Ahmad Shinwari",
  "Maryam Fatima",
  "Amna Amjid",
  "Zainab Amjad",
  "Zaina Waseem",
  "Anushay Hassan Jahangiri",
  "M. Muzzammill Ullah Durrani"
 ],
 "use": "Roads, buildings, land use, places and water for the whole country. Clip it to your site."
},
{
 "id": "hot-export-tool-custom-openstreetmap-extract",
 "title": "HOT Export Tool: custom OpenStreetMap extract",
 "category": "base",
 "places": [
  "Pakistan",
  "Islamkot, Tharparkar",
  "Liaquat Bagh"
 ],
 "grade": "A",
 "gradeBy": "student",
 "type": "GIS layer",
 "format": "Shapefile, GeoPackage, GeoJSON",
 "year": "Exported Oct to Nov 2026",
 "access": "Free, needs an OpenStreetMap login",
 "creator": "OpenStreetMap contributors, Humanitarian OpenStreetMap Team",
 "link": "https://export.hotosm.org/",
 "download": "",
 "contributors": [
  "Widad Naseem",
  "Syeda Soha Sohail",
  "Anushay Hassan Jahangiri"
 ],
 "use": "Draw a box around your own site and download only the layers you need."
},
{
 "id": "openstreetmap-direct-export",
 "title": "OpenStreetMap direct export",
 "category": "base",
 "places": [
  "Pakistan"
 ],
 "grade": "A",
 "gradeBy": "suggested",
 "type": "GIS layer",
 "format": "Listed as shapefile",
 "year": "Live",
 "access": "Free",
 "creator": "OpenStreetMap contributors",
 "link": "https://www.openstreetmap.org/export",
 "download": "",
 "contributors": [
  "Anushay Hassan Jahangiri"
 ],
 "use": "Comparing sectors by parks, hospitals and other amenities before choosing a site."
},
{
 "id": "bbbike-extract-around-liaquat-bagh",
 "title": "BBBike extract around Liaquat Bagh",
 "category": "base",
 "places": [
  "Liaquat Bagh"
 ],
 "grade": "A",
 "gradeBy": "suggested",
 "type": "GIS layer",
 "format": "Shapefile",
 "year": "Oct 2026",
 "access": "Free",
 "creator": "OpenStreetMap contributors, BBBike",
 "link": "https://extract.bbbike.org/",
 "download": "",
 "contributors": [
  "Syeda Soha Sohail"
 ],
 "use": "Streets, building footprints and land use around the park."
},
{
 "id": "openstreetmap-basemap-package-for-islamabad-nextgis",
 "title": "OpenStreetMap basemap package for Islamabad (NextGIS)",
 "category": "base",
 "places": [
  "Islamabad"
 ],
 "grade": "B",
 "gradeBy": "suggested",
 "type": "GIS layer",
 "format": "GeoPackage, Shapefile, Geodatabase, GeoJSON",
 "year": "Updated daily",
 "access": "Preview is free, download is paid",
 "creator": "OpenStreetMap contributors, NextGIS",
 "link": "https://data.nextgis.com/en/region/PK-IS/base/",
 "download": "",
 "contributors": [
  "Abeer Ahmad Shinwari",
  "Anushay Hassan Jahangiri",
  "M. Muzzammill Ullah Durrani"
 ],
 "use": "About 30 ready-made layers for Islamabad, including boundaries, roads and buildings."
},
{
 "id": "openstreetmap-vector-tiles-for-islamabad-maptiler",
 "title": "OpenStreetMap vector tiles for Islamabad (MapTiler)",
 "category": "base",
 "places": [
  "Islamabad",
  "Saidpur"
 ],
 "grade": "A",
 "gradeBy": "suggested",
 "type": "GIS layer",
 "format": "MBTiles",
 "year": "2020",
 "access": "Free, up to 2 datasets",
 "creator": "OpenStreetMap contributors, MapTiler",
 "link": "https://www.maptiler.com/on-prem-datasets/dataset/osm/asia/pakistan/islamabad/",
 "download": "",
 "contributors": [
  "Hadia Sarfraz"
 ],
 "use": "Roads, settlement patterns, markets and schools around Saidpur."
},
{
 "id": "taxila-openstreetmap-data-osm2cdr",
 "title": "Taxila OpenStreetMap data (OSM2CDR)",
 "category": "base",
 "places": [
  "Taxila"
 ],
 "grade": "A",
 "gradeBy": "suggested",
 "type": "GIS layer",
 "format": "Shapefile",
 "year": "Aug 2026",
 "access": "ODbL, credit OpenStreetMap",
 "creator": "OpenStreetMap contributors, OSM2CDR",
 "link": "https://osm2cdr.ru/map/pakistan/punjab/taxila/",
 "download": "",
 "contributors": [
  "Maham Amjad"
 ],
 "use": "Present-day buildings, roads and water courses in Taxila."
},
{
 "id": "pakistan-subnational-administrative-boundaries-cod-ab",
 "title": "Pakistan subnational administrative boundaries (COD-AB)",
 "category": "base",
 "places": [
  "Pakistan"
 ],
 "grade": "A",
 "gradeBy": "student",
 "type": "GIS layer",
 "format": "Shapefile, Geodatabase",
 "year": "2022 to 2024",
 "access": "Free (CC BY-IGO)",
 "creator": "UN OCHA, published on HDX",
 "link": "https://data.humdata.org/dataset/cod-ab-pak",
 "download": "",
 "contributors": [
  "Nouman Nawaz",
  "Bushra Khurshid"
 ],
 "use": "Country, province, district and tehsil boundaries from one official set."
},
{
 "id": "azad-kashmir-boundary",
 "title": "Azad Kashmir boundary",
 "category": "base",
 "places": [
  "Muzaffarabad"
 ],
 "grade": "A",
 "gradeBy": "suggested",
 "type": "GIS layer",
 "format": "Shapefile, GeoJSON, KML, DXF",
 "year": "Oct 2026",
 "access": "Free, public domain",
 "creator": "Natural Earth, prepared by GISGP",
 "link": "https://gisgp.com/boundaries/pakistan/azad-kashmir",
 "download": "https://gisgp-files.s3.eu-west-1.amazonaws.com/downloads/regions/pakistan/azad-kashmir/azad-kashmir-boundary-shapefile.zip",
 "contributors": [
  "Khawaja Muhammad Ali",
  "Bushra Khurshid"
 ],
 "use": "Regional outline for locating Muzaffarabad and clipping other layers. Not for site-level work."
},
{
 "id": "islamabad-capital-territory-boundary-gisgp",
 "title": "Islamabad Capital Territory boundary (GISGP)",
 "category": "base",
 "places": [
  "Islamabad"
 ],
 "grade": "A",
 "gradeBy": "suggested",
 "type": "GIS layer",
 "format": "Shapefile",
 "year": "Oct 2026",
 "access": "Free",
 "creator": "Natural Earth, prepared by GISGP",
 "link": "https://gisgp.com/boundaries/pakistan/islamabad-capital-territory",
 "download": "",
 "contributors": [
  "Maha Waqas"
 ],
 "use": "Base boundary layer for overlaying other findings."
},
{
 "id": "islamabad-capital-territory-boundary-and-census-fields-pakge",
 "title": "Islamabad Capital Territory boundary and census fields (PakGeoJSON)",
 "category": "base",
 "places": [
  "Islamabad"
 ],
 "grade": "A",
 "gradeBy": "suggested",
 "type": "GIS layer",
 "format": "GeoJSON",
 "year": "May 2026",
 "access": "Free",
 "creator": "PakGeoJSON",
 "link": "https://www.pakgeojson.online/provinces/islamabad-capital-territory",
 "download": "",
 "contributors": [
  "Abeer Ahmad Shinwari"
 ],
 "use": "Boundary with literacy and other census figures attached. Cross-check before using it for measurements."
},
{
 "id": "islamabad-shapefiles-pakistan-gis",
 "title": "Islamabad shapefiles (Pakistan GIS)",
 "category": "base",
 "places": [
  "Islamabad"
 ],
 "grade": "A",
 "gradeBy": "suggested",
 "type": "GIS layer",
 "format": "Shapefile",
 "year": "2009",
 "access": "Free",
 "creator": "PK Maps and Kifayat Hussain",
 "link": "https://pakistangis.org/tag/islamabad-map-shapefiles/",
 "download": "",
 "contributors": [
  "Zahrah Umair"
 ],
 "use": "General Islamabad layers."
},
{
 "id": "division-province-and-zilla-boundaries-arcgis-living-atlas",
 "title": "Division, province and zilla boundaries (ArcGIS Living Atlas)",
 "category": "base",
 "places": [
  "Pakistan"
 ],
 "grade": "A",
 "gradeBy": "suggested",
 "type": "GIS layer",
 "format": "Shapefile, opened inside ArcGIS Pro",
 "year": "",
 "access": "Needs an ArcGIS licence",
 "creator": "ArcGIS Living Atlas",
 "link": "",
 "download": "",
 "contributors": [
  "Maryam Fatima"
 ],
 "use": "Three separate boundary layers. Search for them inside ArcGIS Pro."
},
{
 "id": "pakistan-boundary-igis-nust",
 "title": "Pakistan boundary (IGIS, NUST)",
 "category": "base",
 "places": [
  "Pakistan"
 ],
 "grade": "A",
 "gradeBy": "suggested",
 "type": "GIS layer",
 "format": "Shapefile, opened inside ArcGIS Pro",
 "year": "",
 "access": "Needs the NUST ArcGIS organisation",
 "creator": "IGIS NUST",
 "link": "",
 "download": "",
 "contributors": [
  "Maryam Fatima"
 ],
 "use": "Country outline. Look under My Organisation in ArcGIS Pro."
},
{
 "id": "national-and-provincial-administrative-boundaries-igismap",
 "title": "National and provincial administrative boundaries (IGISMap)",
 "category": "base",
 "places": [
  "Pakistan"
 ],
 "grade": "B",
 "gradeBy": "suggested",
 "type": "GIS layer",
 "format": "Shapefile, KML, GeoJSON, CSV",
 "year": "",
 "access": "Paid",
 "creator": "IGISMap",
 "link": "https://www.igismap.com/download-pakistan-administrative-boundary-gis-data-for-national-province-districts-and-more/",
 "download": "",
 "contributors": [
  "Maryam Fatima"
 ],
 "use": "Boundaries at several administrative levels."
},
{
 "id": "district-and-union-council-boundaries-mapog",
 "title": "District and union council boundaries (MapOG)",
 "category": "base",
 "places": [
  "Pakistan",
  "Muzaffarabad"
 ],
 "grade": "B",
 "gradeBy": "suggested",
 "type": "GIS layer",
 "format": "Shapefile",
 "year": "Current",
 "access": "Paid, listed at $58 a month",
 "creator": "MapOG",
 "link": "https://story.mapog.com/app/gisdata/pakistan/districts%20level%2002",
 "download": "",
 "contributors": [
  "Bushra Khurshid"
 ],
 "use": "Administrative zones and postal codes for Muzaffarabad."
},
{
 "id": "union-council-boundaries-of-rawalpindi",
 "title": "Union council boundaries of Rawalpindi",
 "category": "base",
 "places": [
  "Rawalpindi"
 ],
 "grade": "D",
 "gradeBy": "suggested",
 "type": "GIS layer",
 "format": "",
 "year": "2012",
 "access": "On request",
 "creator": "Pakistan GIS",
 "link": "https://pakistangis.org/union-council-boundaries-of-rawalpindi-city-and-district/",
 "download": "",
 "contributors": [
  "Maryam Fatima"
 ],
 "use": "Local administrative units for the city and district."
},
{
 "id": "rawalpindi-and-islamabad-vector-city-plan",
 "title": "Rawalpindi and Islamabad vector city plan",
 "category": "base",
 "places": [
  "Rawalpindi",
  "Islamabad"
 ],
 "grade": "B",
 "gradeBy": "suggested",
 "type": "CAD",
 "format": "AI, DWG, DXF, PDF",
 "year": "2021",
 "access": "Paid",
 "creator": "VectorMap.net",
 "link": "https://vectormap.net/product/islamabad-rawalpindi-pakistan-vector-map-en-detailed-city-plan-editable-pdf-dwg-dxf-adobe-illustrator-street-map-in-layers/",
 "download": "",
 "contributors": [
  "Maryam Fatima"
 ],
 "use": "Built and unbuilt areas, streets and hydrology in one editable drawing."
},
{
 "id": "rawalpindi-site-plan-and-figure-ground-cad-atlas",
 "title": "Rawalpindi site plan and figure ground (Cad Atlas)",
 "category": "base",
 "places": [
  "Rawalpindi"
 ],
 "grade": "B",
 "gradeBy": "suggested",
 "type": "CAD",
 "format": "DWG, DXF, SKP, 3DM, OBJ",
 "year": "",
 "access": "Paid",
 "creator": "OpenStreetMap contributors, Cad Atlas",
 "link": "https://cad-atlas.com/city/rawalpindi/",
 "download": "",
 "contributors": [
  "Maryam Fatima"
 ],
 "use": "Buildings, trees, water and roads, ready for Rhino or SketchUp."
},
{
 "id": "copernicus-dem-30-m-opentopography",
 "title": "Copernicus DEM, 30 m (OpenTopography)",
 "category": "terrain",
 "places": [
  "Pakistan",
  "Kahuta Industrial Triangle",
  "Rawalpindi"
 ],
 "grade": "A",
 "gradeBy": "student",
 "type": "Raster",
 "format": "GeoTIFF",
 "year": "Surveyed 2011 to 2015",
 "access": "Free",
 "creator": "European Space Agency, distributed by OpenTopography",
 "link": "https://portal.opentopography.org/datasets",
 "download": "",
 "contributors": [
  "Amna Amjid",
  "Zainab Amjad",
  "Zaina Waseem",
  "Nida Fatima",
  "Anushay Hassan Jahangiri"
 ],
 "use": "Elevation, slope and contours for any site. Draw a box and download."
},
{
 "id": "copernicus-dem-90-m-islamkot",
 "title": "Copernicus DEM, 90 m (Islamkot)",
 "category": "terrain",
 "places": [
  "Islamkot, Tharparkar"
 ],
 "grade": "A",
 "gradeBy": "student",
 "type": "Raster",
 "format": "GeoTIFF",
 "year": "Surveyed 2011 to 2015",
 "access": "Free, needs an OpenTopography account",
 "creator": "European Space Agency, distributed by OpenTopography",
 "link": "https://doi.org/10.5069/G9028PQB",
 "download": "",
 "contributors": [
  "Widad Naseem"
 ],
 "use": "Dune ridges and hollows. Captured before the mining, so the pits are missing."
},
{
 "id": "copernicus-browser-dem-search-rawalpindi",
 "title": "Copernicus Browser DEM search (Rawalpindi)",
 "category": "terrain",
 "places": [
  "Rawalpindi"
 ],
 "grade": "E",
 "gradeBy": "suggested",
 "type": "Raster",
 "format": "Not obtained",
 "year": "",
 "access": "Download was blocked by an account message",
 "creator": "European Space Agency",
 "link": "https://browser.dataspace.copernicus.eu/",
 "download": "",
 "contributors": [
  "Syeda Soha Sohail"
 ],
 "use": "Listed so others know what happened. OpenTopography has the same elevation data."
},
{
 "id": "contours-of-sector-d-12",
 "title": "Contours of sector D-12",
 "category": "terrain",
 "places": [
  "D-12"
 ],
 "grade": "A",
 "gradeBy": "suggested",
 "type": "GIS layer",
 "format": "Vector lines",
 "year": "Oct 2026",
 "access": "Free",
 "creator": "Syeda Haleema Rehan, from OpenTopography data",
 "link": "https://opentopography.org/",
 "download": "",
 "contributors": [
  "Syeda Haleema Rehan"
 ],
 "use": "Shows the natural flow of water across the sector."
},
{
 "id": "contour-lines-islamabad-maptiler",
 "title": "Contour lines, Islamabad (MapTiler)",
 "category": "terrain",
 "places": [
  "Islamabad",
  "Saidpur"
 ],
 "grade": "B",
 "gradeBy": "suggested",
 "type": "GIS layer",
 "format": "MBTiles",
 "year": "2019",
 "access": "Paid, $2,500 a year",
 "creator": "MapTiler",
 "link": "https://www.maptiler.com/on-prem-datasets/dataset/contours/asia/pakistan/islamabad/",
 "download": "",
 "contributors": [
  "Hadia Sarfraz"
 ],
 "use": "Slopes and ridgelines around Saidpur."
},
{
 "id": "hillshade-islamabad-maptiler",
 "title": "Hillshade, Islamabad (MapTiler)",
 "category": "terrain",
 "places": [
  "Islamabad",
  "Saidpur"
 ],
 "grade": "B",
 "gradeBy": "suggested",
 "type": "Raster",
 "format": "MBTiles",
 "year": "2016",
 "access": "Paid, $2,500 a year",
 "creator": "MapTiler",
 "link": "https://www.maptiler.com/on-prem-datasets/dataset/hillshade/asia/pakistan/islamabad/",
 "download": "",
 "contributors": [
  "Hadia Sarfraz"
 ],
 "use": "Reading the ridgelines and valleys around the site."
},
{
 "id": "terrain-and-land-cover-for-rawalpindi-nextgis",
 "title": "Terrain and land cover for Rawalpindi (NextGIS)",
 "category": "terrain",
 "places": [
  "Rawalpindi"
 ],
 "grade": "B",
 "gradeBy": "suggested",
 "type": "Raster",
 "format": "GeoTIFF",
 "year": "Dec 2023",
 "access": "Paid",
 "creator": "Copernicus DEM, packaged by NextGIS",
 "link": "https://data.nextgis.com/en/region/PK-CITY-004/dem/",
 "download": "",
 "contributors": [
  "Maryam Fatima"
 ],
 "use": "Elevation, land cover and built boundaries."
},
{
 "id": "topographic-map-of-skardu",
 "title": "Topographic map of Skardu",
 "category": "terrain",
 "places": [
  "Skardu"
 ],
 "grade": "B",
 "gradeBy": "suggested",
 "type": "Web map",
 "format": "Web map",
 "year": "",
 "access": "Free to view",
 "creator": "topographic-map.com",
 "link": "https://en-gb.topographic-map.com/map-59ndn/Skardu/",
 "download": "",
 "contributors": [
  "Zainab Naveed"
 ],
 "use": "Topography and contours for choosing land."
},
{
 "id": "topographic-map-of-taxila",
 "title": "Topographic map of Taxila",
 "category": "terrain",
 "places": [
  "Taxila"
 ],
 "grade": "B",
 "gradeBy": "suggested",
 "type": "Web map",
 "format": "Web map",
 "year": "",
 "access": "Free to view, data requests are paid",
 "creator": "topographic-map.com",
 "link": "https://en-gb.topographic-map.com/map-vbnx51/Taxila/",
 "download": "",
 "contributors": [
  "Maham Amjad"
 ],
 "use": "Terrain and elevation of the Taxila area."
},
{
 "id": "topographic-map-of-muzaffarabad",
 "title": "Topographic map of Muzaffarabad",
 "category": "terrain",
 "places": [
  "Muzaffarabad"
 ],
 "grade": "B",
 "gradeBy": "suggested",
 "type": "Web map",
 "format": "Web map",
 "year": "",
 "access": "Free to view, data is paid",
 "creator": "topographic-map.com",
 "link": "https://en-gb.topographic-map.com/map-6gqktf/Muzaffarabad-District/",
 "download": "",
 "contributors": [
  "Bushra Khurshid"
 ],
 "use": "Heights across the district."
},
{
 "id": "topographic-map-of-f-9-park",
 "title": "Topographic map of F-9 Park",
 "category": "terrain",
 "places": [
  "F-9 Park"
 ],
 "grade": "B",
 "gradeBy": "suggested",
 "type": "Web map",
 "format": "Web map",
 "year": "",
 "access": "Free to view",
 "creator": "topographic-map.com",
 "link": "https://en-gb.topographic-map.com/map-mv4vz4/F9-Park",
 "download": "",
 "contributors": [
  "M. Abdullah Baig"
 ],
 "use": "How high the park sits within the city grid."
},
{
 "id": "contours-and-satellite-view-earth-map-online",
 "title": "Contours and satellite view (Earth Map Online)",
 "category": "terrain",
 "places": [
  "Pakistan",
  "Rawal Lake"
 ],
 "grade": "B",
 "gradeBy": "suggested",
 "type": "Web map",
 "format": "PNG",
 "year": "",
 "access": "Free",
 "creator": "Yandex, Earth Map Online",
 "link": "https://www.realmapa.com/world-satellitemap.html",
 "download": "",
 "contributors": [
  "Zahrah Umair"
 ],
 "use": "Contours and terrain near the site."
},
{
 "id": "sentinel-2-satellite-images-28-oct-2026",
 "title": "Sentinel-2 satellite images, 28 Oct 2026",
 "category": "terrain",
 "places": [
  "Islamkot, Tharparkar"
 ],
 "grade": "A",
 "gradeBy": "student",
 "type": "Raster",
 "format": "GeoTIFF",
 "year": "Oct 2026",
 "access": "Free, needs a Copernicus account",
 "creator": "European Space Agency",
 "link": "https://browser.dataspace.copernicus.eu/",
 "download": "",
 "contributors": [
  "Widad Naseem"
 ],
 "use": "Tracing the current mine pits and dumps. 10 m pixels, so buildings are not readable."
},
{
 "id": "esri-world-imagery-and-wayback",
 "title": "Esri World Imagery and Wayback",
 "category": "terrain",
 "places": [
  "Pakistan",
  "Islamkot, Tharparkar"
 ],
 "grade": "B",
 "gradeBy": "student",
 "type": "Web map",
 "format": "Map tiles, view only",
 "year": "2013 to 2023",
 "access": "Free to view and trace, scenes are sold",
 "creator": "Esri, imagery by Vantor",
 "link": "https://livingatlas.arcgis.com/wayback/",
 "download": "",
 "contributors": [
  "Widad Naseem"
 ],
 "use": "Old satellite photos side by side, good for showing how a place has grown."
},
{
 "id": "modis-land-surface-data-usgs-earthexplorer",
 "title": "MODIS land-surface data (USGS EarthExplorer)",
 "category": "terrain",
 "places": [
  "Rawalpindi"
 ],
 "grade": "E",
 "gradeBy": "suggested",
 "type": "Raster",
 "format": "Not obtained",
 "year": "Searched July 2022",
 "access": "Account needed",
 "creator": "NASA, USGS",
 "link": "https://earthexplorer.usgs.gov/",
 "download": "",
 "contributors": [
  "Syeda Soha Sohail"
 ],
 "use": "Explored but no usable file was found."
},
{
 "id": "muzaffarabad-master-plan",
 "title": "Muzaffarabad master plan",
 "category": "landuse",
 "places": [
  "Muzaffarabad"
 ],
 "grade": "D",
 "gradeBy": "suggested",
 "type": "CAD",
 "format": "DWG, 46 MB",
 "year": "2006, modified 2024",
 "access": "Obtained in person from the authority",
 "creator": "Development Authority Muzaffarabad, Planning Wing",
 "link": "",
 "download": "",
 "contributors": [
  "Khawaja Muhammad Ali"
 ],
 "use": "Land use, access points and rivers around the Red Fort, on 212 layers."
},
{
 "id": "land-use-map-of-muzaffarabad-city",
 "title": "Land use map of Muzaffarabad city",
 "category": "landuse",
 "places": [
  "Muzaffarabad"
 ],
 "grade": "D",
 "gradeBy": "suggested",
 "type": "CAD",
 "format": "CAD file",
 "year": "",
 "access": "Asked for personally",
 "creator": "Local government, Muzaffarabad",
 "link": "",
 "download": "",
 "contributors": [
  "Bushra Khurshid"
 ],
 "use": "Identifying land use across the city."
},
{
 "id": "islamabad-master-plan-zones",
 "title": "Islamabad master plan zones",
 "category": "landuse",
 "places": [
  "Islamabad"
 ],
 "grade": "C",
 "gradeBy": "suggested",
 "type": "Map image",
 "format": "Web article with zone map",
 "year": "2026",
 "access": "Free",
 "creator": "Milkiyat.com",
 "link": "https://milkiyat.com/articles/islamabad-master-plan-explained-zones-amendments-investor-guide",
 "download": "",
 "contributors": [
  "Maha Waqas",
  "Aroush Javed"
 ],
 "use": "Which kinds of building are allowed in each zone."
},
{
 "id": "zameen-plot-finder",
 "title": "Zameen plot finder",
 "category": "landuse",
 "places": [
  "Islamabad",
  "I-9",
  "Chak Shahzad"
 ],
 "grade": "B",
 "gradeBy": "student",
 "type": "Web map",
 "format": "Web map",
 "year": "Updated regularly",
 "access": "Free to view, no download",
 "creator": "Zameen.com",
 "link": "https://www.zameen.com/plotfinder/Islamabad-29/",
 "download": "",
 "contributors": [
  "Maha Waqas",
  "M. Muzzammill Ullah Durrani"
 ],
 "use": "Plot outlines, plot numbers and zoning. Not survey-accurate."
},
{
 "id": "kahuta-industrial-triangle-layout-plan",
 "title": "Kahuta Industrial Triangle layout plan",
 "category": "landuse",
 "places": [
  "Kahuta Industrial Triangle"
 ],
 "grade": "D",
 "gradeBy": "suggested",
 "type": "Map image",
 "format": "Photo of a printed plan",
 "year": "2022",
 "access": "Obtained in person from CDA",
 "creator": "Capital Development Authority",
 "link": "https://www.cda.gov.pk/public/",
 "download": "",
 "contributors": [
  "Zainab Amjad"
 ],
 "use": "Plot sizes, industrial zoning and roads."
},
{
 "id": "rawalpindi-master-plan-and-land-use-maps",
 "title": "Rawalpindi master plan and land-use maps",
 "category": "landuse",
 "places": [
  "Rawalpindi"
 ],
 "grade": "D",
 "gradeBy": "student",
 "type": "Map image",
 "format": "",
 "year": "",
 "access": "By request to the authority",
 "creator": "Rawalpindi Development Authority",
 "link": "",
 "download": "",
 "contributors": [
  "Zaina Waseem"
 ],
 "use": "Comparing planned open space with what is on the ground."
},
{
 "id": "peri-urban-structure-plan-of-tehsil-taxila",
 "title": "Peri-urban structure plan of Tehsil Taxila",
 "category": "landuse",
 "places": [
  "Taxila"
 ],
 "grade": "B",
 "gradeBy": "suggested",
 "type": "Map image",
 "format": "PDF, A0",
 "year": "2023, plan covers 2022 to 2045",
 "access": "Preview is free, download is paid",
 "creator": "MMPakistan and City Pulse",
 "link": "https://www.scribd.com/document/924571872/PeriUrban-Structure-Plan-Taxila-010823",
 "download": "",
 "contributors": [
  "Maham Amjad"
 ],
 "use": "Land-use zones, roads, railways and settlement growth."
},
{
 "id": "bahria-enclave-plan",
 "title": "Bahria Enclave plan",
 "category": "landuse",
 "places": [
  "Bahria Enclave"
 ],
 "grade": "C",
 "gradeBy": "suggested",
 "type": "Map image",
 "format": "PDF",
 "year": "2022",
 "access": "Free",
 "creator": "Bahria Town Planning and Design Office, via Manahil Estate",
 "link": "https://manahilestate.com/map/bahria-enclave-islamabad/",
 "download": "",
 "contributors": [
  "Anushay Hassan Jahangiri"
 ],
 "use": "Zoning, plot sizes, amenities and roads."
},
{
 "id": "housing-society-maps-of-rawalpindi",
 "title": "Housing society maps of Rawalpindi",
 "category": "landuse",
 "places": [
  "Rawalpindi"
 ],
 "grade": "C",
 "gradeBy": "suggested",
 "type": "Map image",
 "format": "JPG",
 "year": "",
 "access": "Free to view",
 "creator": "Manahil Estate",
 "link": "https://manahilestate.com/society-maps/",
 "download": "",
 "contributors": [
  "Maryam Fatima"
 ],
 "use": "Plot boundaries inside housing societies."
},
{
 "id": "cadastral-map-of-i-10-mapog",
 "title": "Cadastral map of I-10 (MapOG)",
 "category": "landuse",
 "places": [
  "I-10 and I-11"
 ],
 "grade": "B",
 "gradeBy": "suggested",
 "type": "Web map",
 "format": "Screenshot",
 "year": "",
 "access": "Free to view",
 "creator": "MapOG",
 "link": "https://story.mapog.com/",
 "download": "",
 "contributors": [
  "Aroush Javed"
 ],
 "use": "Plots, blocks, streets and building outlines."
},
{
 "id": "cadastral-map-of-g-6-mapog",
 "title": "Cadastral map of G-6 (MapOG)",
 "category": "landuse",
 "places": [
  "G-6"
 ],
 "grade": "B",
 "gradeBy": "suggested",
 "type": "Web map",
 "format": "Screenshot",
 "year": "",
 "access": "Free to view",
 "creator": "MapOG",
 "link": "https://story.mapog.com/",
 "download": "",
 "contributors": [
  "Aroush Javed"
 ],
 "use": "Plots, blocks, streets and building outlines."
},
{
 "id": "land-use-map-of-i-12",
 "title": "Land use map of I-12",
 "category": "landuse",
 "places": [
  "I-12"
 ],
 "grade": "C",
 "gradeBy": "suggested",
 "type": "Map image",
 "format": "Image",
 "year": "",
 "access": "",
 "creator": "Listed as \"emap\"",
 "link": "",
 "download": "",
 "contributors": [
  "Aroush Javed"
 ],
 "use": "Plots, schools, markaz and apartment areas in the sector."
},
{
 "id": "b-17-multi-gardens-block-map",
 "title": "B-17 Multi Gardens block map",
 "category": "landuse",
 "places": [
  "B-17"
 ],
 "grade": "C",
 "gradeBy": "suggested",
 "type": "Map image",
 "format": "Image",
 "year": "",
 "access": "",
 "creator": "Listed as \"emap\"",
 "link": "",
 "download": "",
 "contributors": [
  "Aroush Javed"
 ],
 "use": "Blocks and housing schemes in B-17."
},
{
 "id": "site-comparison-i-10-i-11-b-17-and-rawat",
 "title": "Site comparison: I-10/I-11, B-17 and Rawat",
 "category": "landuse",
 "places": [
  "I-10 and I-11",
  "B-17",
  "Rawat"
 ],
 "grade": "C",
 "gradeBy": "suggested",
 "type": "Table",
 "format": "Excel table with 16 sources",
 "year": "Oct 2026",
 "access": "Compiled by the student",
 "creator": "Aroush Javed",
 "link": "",
 "download": "",
 "contributors": [
  "Aroush Javed"
 ],
 "use": "Land use, housing, jobs and risks in three areas, compared for a low-income housing project."
},
{
 "id": "pakistan-land-use-atlas",
 "title": "Pakistan land use atlas",
 "category": "landuse",
 "places": [
  "Pakistan"
 ],
 "grade": "C",
 "gradeBy": "suggested",
 "type": "Report",
 "format": "PDF",
 "year": "2009",
 "access": "Free",
 "creator": "UN Environment Programme",
 "link": "https://wedocs.unep.org/bitstreams/4f8ffd1e-c4dd-41d3-9673-777284baaf6c/download",
 "download": "",
 "contributors": [
  "Nida Fatima"
 ],
 "use": "General and agricultural land use maps. Used to find areas suitable for beekeeping."
},
{
 "id": "industrial-land-use-mapog",
 "title": "Industrial land use (MapOG)",
 "category": "landuse",
 "places": [
  "Rawalpindi"
 ],
 "grade": "B",
 "gradeBy": "suggested",
 "type": "GIS layer",
 "format": "Web map, GIS file on payment",
 "year": "",
 "access": "Preview is free, download is paid",
 "creator": "MapOG",
 "link": "https://app.mapog.com/",
 "download": "",
 "contributors": [
  "Varisha Asif"
 ],
 "use": "Locating supply hubs near Wahdat Colony."
},
{
 "id": "geodata-rawalpindi-mapog",
 "title": "GeoData Rawalpindi (MapOG)",
 "category": "landuse",
 "places": [
  "Rawalpindi"
 ],
 "grade": "B",
 "gradeBy": "suggested",
 "type": "GIS layer",
 "format": "Shapefile",
 "year": "2023",
 "access": "Paid",
 "creator": "MapOG, from OpenStreetMap",
 "link": "https://story.mapog.com/app/gisdata/pakistan/All%20Land%20Use/Punjab",
 "download": "",
 "contributors": [
  "Maryam Fatima"
 ],
 "use": "Land use, transport and boundaries."
},
{
 "id": "skardu-land-use-map",
 "title": "Skardu land use map",
 "category": "landuse",
 "places": [
  "Skardu"
 ],
 "grade": "C",
 "gradeBy": "suggested",
 "type": "Map image",
 "format": "Image",
 "year": "",
 "access": "Free",
 "creator": "John Callanan",
 "link": "https://www.johnthemap.co.uk/pages/kkh/skardu.html",
 "download": "",
 "contributors": [
  "Zainab Naveed"
 ],
 "use": "Landmarks and land use in the town."
},
{
 "id": "skardu-land-use-and-land-cover",
 "title": "Skardu land use and land cover",
 "category": "landuse",
 "places": [
  "Skardu"
 ],
 "grade": "C",
 "gradeBy": "suggested",
 "type": "Map image",
 "format": "Image",
 "year": "2021",
 "access": "Free to view",
 "creator": "Qaiser Baltistani",
 "link": "https://www.behance.net/gallery/172269101/Skardu-LULC-Map",
 "download": "",
 "contributors": [
  "Zainab Naveed"
 ],
 "use": "Macro mapping of Skardu."
},
{
 "id": "skardu-admin-and-infrastructure-map",
 "title": "Skardu admin and infrastructure map",
 "category": "landuse",
 "places": [
  "Skardu"
 ],
 "grade": "C",
 "gradeBy": "suggested",
 "type": "Map image",
 "format": "Image",
 "year": "",
 "access": "Free to view",
 "creator": "M. Yaqoob",
 "link": "https://www.linkedin.com/posts/m-yaqoob-a0a438a4_professional-detailed-best-for-showing-activity-7490951104935927809-6EYL",
 "download": "",
 "contributors": [
  "Zainab Naveed"
 ],
 "use": "Macro mapping of roads and administration."
},
{
 "id": "land-use-and-land-cover-of-murree-2001-to-2021",
 "title": "Land use and land cover of Murree, 2001 to 2021",
 "category": "landuse",
 "places": [
  "Murree"
 ],
 "grade": "C",
 "gradeBy": "student",
 "type": "Map image",
 "format": "Images in a paper",
 "year": "2001, 2011, 2021",
 "access": "Free to view",
 "creator": "Lubna Ansari and Waqar Ahmed",
 "link": "https://www.researchgate.net/figure/LULC-map-of-Murree-showing-five-land-use-land-cover-LULC-classes-2001-2011-and-2021_fig4_363895500",
 "download": "",
 "contributors": [
  "Fatima Atif"
 ],
 "use": "How far the town has spread in twenty years. Needs georeferencing."
},
{
 "id": "land-use-change-in-murree-bhurban-and-patriata-1998-to-2010",
 "title": "Land use change in Murree, Bhurban and Patriata, 1998 to 2010",
 "category": "landuse",
 "places": [
  "Murree"
 ],
 "grade": "C",
 "gradeBy": "student",
 "type": "Table",
 "format": "Tables in a paper",
 "year": "1998 to 2010",
 "access": "Free to view",
 "creator": "Rukhsana Kausar, Siddique Baig and Iqra Riaz",
 "link": "https://www.researchgate.net/publication/321675531_Spatio-temporal_land_useland_cover_analysis_of_Murree_using_remote_sensing_and_GIS",
 "download": "",
 "contributors": [
  "Fatima Atif"
 ],
 "use": "Built-up growth against forest, in hectares."
},
{
 "id": "land-cover-and-population-growth-in-islamabad-and-rawalpindi",
 "title": "Land cover and population growth in Islamabad and Rawalpindi",
 "category": "landuse",
 "places": [
  "Islamabad",
  "Rawalpindi",
  "Bari Imam"
 ],
 "grade": "C",
 "gradeBy": "suggested",
 "type": "Report",
 "format": "Research paper",
 "year": "1990 to 2021",
 "access": "Open access (CC BY-NC-ND)",
 "creator": "Kamran, Khokhar, Waheed, Khan and Khayyam",
 "link": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9905946/",
 "download": "",
 "contributors": [
  "Samar Sajjad"
 ],
 "use": "City-wide built-up, vegetation and water areas over thirty years."
},
{
 "id": "urbanisation-and-land-cover-of-islamabad-2018-to-2022",
 "title": "Urbanisation and land cover of Islamabad, 2018 to 2022",
 "category": "landuse",
 "places": [
  "Islamabad"
 ],
 "grade": "C",
 "gradeBy": "suggested",
 "type": "Report",
 "format": "Research paper with maps",
 "year": "2018 to 2022",
 "access": "Open access",
 "creator": "Sajawal, Ahmad, Gohar, Umrani, Hussain and Umbreen",
 "link": "https://www.ijsar.in/Admin/pdf/evolving-the-capital-of-pakistan-islamabad-a-comprehensive-analysis-of-urbanization-trends-and-land-use-land-cover-changes-2018-2022-through-gis.pdf",
 "download": "",
 "contributors": [
  "Zahra Ahmed"
 ],
 "use": "Loss of vegetation and crop land around the site."
},
{
 "id": "education-facilities-of-pakistan-hotosm",
 "title": "Education facilities of Pakistan (HOTOSM)",
 "category": "facilities",
 "places": [
  "Pakistan",
  "Rawalpindi"
 ],
 "grade": "A",
 "gradeBy": "suggested",
 "type": "GIS layer",
 "format": "Shapefile, KML",
 "year": "Oct 2026",
 "access": "Free (ODbL)",
 "creator": "OpenStreetMap contributors, on HDX",
 "link": "https://data.humdata.org/dataset/hotosm_pak_education_facilities",
 "download": "https://production-raw-data-api.s3.amazonaws.com/ISO3/PAK/education_facilities/hotosm_pak_education_facilities_osm_shp.zip",
 "contributors": [
  "Abeer Ahmad Shinwari",
  "Rabia Tahir"
 ],
 "use": "Schools, colleges and universities as points and polygons."
},
{
 "id": "points-of-interest-in-pakistan-hotosm",
 "title": "Points of interest in Pakistan (HOTOSM)",
 "category": "facilities",
 "places": [
  "Pakistan",
  "Islamabad"
 ],
 "grade": "A",
 "gradeBy": "suggested",
 "type": "GIS layer",
 "format": "KML, Shapefile",
 "year": "",
 "access": "Free",
 "creator": "OpenStreetMap contributors, on HDX",
 "link": "https://data.humdata.org/dataset/hotosm_pak_points_of_interest",
 "download": "https://production-raw-data-api.s3.amazonaws.com/ISO3/PAK/points_of_interest/hotosm_pak_points_of_interest_osm_kml.zip",
 "contributors": [
  "Abeer Ahmad Shinwari"
 ],
 "use": "Urban amenities and social spaces."
},
{
 "id": "schools-parks-and-bus-stops-near-liaquat-bagh",
 "title": "Schools, parks and bus stops near Liaquat Bagh",
 "category": "facilities",
 "places": [
  "Liaquat Bagh"
 ],
 "grade": "A",
 "gradeBy": "suggested",
 "type": "GIS layer",
 "format": "GeoJSON",
 "year": "Oct 2026",
 "access": "Free",
 "creator": "OpenStreetMap contributors, queried on Overpass Turbo",
 "link": "https://overpass-turbo.eu/",
 "download": "",
 "contributors": [
  "Syeda Soha Sohail"
 ],
 "use": "Facilities within about 1.5 km of the park."
},
{
 "id": "colleges-pakgeojson",
 "title": "Colleges (PakGeoJSON)",
 "category": "facilities",
 "places": [
  "Pakistan",
  "Rawalpindi"
 ],
 "grade": "B",
 "gradeBy": "suggested",
 "type": "Web map",
 "format": "Web map, points",
 "year": "May 2026",
 "access": "Free to view (CC BY 4.0)",
 "creator": "PakGeoJSON",
 "link": "https://www.pakgeojson.online/tehsils",
 "download": "",
 "contributors": [
  "Rabia Tahir"
 ],
 "use": "How close colleges are to vulnerable communities."
},
{
 "id": "schools-in-punjab",
 "title": "Schools in Punjab",
 "category": "facilities",
 "places": [
  "Punjab"
 ],
 "grade": "C",
 "gradeBy": "suggested",
 "type": "Map image",
 "format": "Image",
 "year": "2014",
 "access": "Free to view",
 "creator": "Pakistan GIS",
 "link": "https://pakistangis.org/category/gis-maps/",
 "download": "",
 "contributors": [
  "Rabia Tahir"
 ],
 "use": "Number of schools in each district."
},
{
 "id": "facilities-around-kahuta-industrial-triangle-google-earth",
 "title": "Facilities around Kahuta Industrial Triangle (Google Earth)",
 "category": "facilities",
 "places": [
  "Kahuta Industrial Triangle"
 ],
 "grade": "B",
 "gradeBy": "suggested",
 "type": "Web map",
 "format": "Satellite view with labels",
 "year": "",
 "access": "Free to view",
 "creator": "Google",
 "link": "https://earth.google.com/web/",
 "download": "",
 "contributors": [
  "Zainab Amjad"
 ],
 "use": "Factories, schools and housing around the industrial area."
},
{
 "id": "gates-of-fatima-jinnah-f-9-park",
 "title": "Gates of Fatima Jinnah (F-9) Park",
 "category": "facilities",
 "places": [
  "F-9 Park"
 ],
 "grade": "C",
 "gradeBy": "suggested",
 "type": "Table",
 "format": "Web page",
 "year": "",
 "access": "Free",
 "creator": "Wikipedia",
 "link": "https://en.wikipedia.org/wiki/Fatima_Jinnah_Park",
 "download": "",
 "contributors": [
  "M. Abdullah Baig"
 ],
 "use": "Names and positions of the park gates."
},
{
 "id": "f-9-park-compared-with-other-islamabad-parks",
 "title": "F-9 Park compared with other Islamabad parks",
 "category": "facilities",
 "places": [
  "F-9 Park"
 ],
 "grade": "C",
 "gradeBy": "suggested",
 "type": "Table",
 "format": "Web page",
 "year": "",
 "access": "Free",
 "creator": "islamabad.org.pk",
 "link": "https://islamabad.org.pk/f-9-park-islamabad-complete-visitor-guide/",
 "download": "",
 "contributors": [
  "M. Abdullah Baig"
 ],
 "use": "Size, use and entry of the main parks."
},
{
 "id": "islamabad-transit-map",
 "title": "Islamabad transit map",
 "category": "transport",
 "places": [
  "Islamabad"
 ],
 "grade": "C",
 "gradeBy": "suggested",
 "type": "Map image",
 "format": "PDF",
 "year": "",
 "access": "Free",
 "creator": "SCEE NUST with CDA",
 "link": "https://www.cda.gov.pk/public/cdaTransitMap",
 "download": "https://www.cda.gov.pk/Assets/pdf/Transit-Map-Islamabad-V-07.pdf",
 "contributors": [
  "Maha Waqas",
  "Anushay Hassan Jahangiri"
 ],
 "use": "Metro, BRT and planned routes. Stop coordinates are not included."
},
{
 "id": "public-transport-route-map-of-rawalpindi",
 "title": "Public transport route map of Rawalpindi",
 "category": "transport",
 "places": [
  "Rawalpindi",
  "Liaquat Bagh"
 ],
 "grade": "C",
 "gradeBy": "suggested",
 "type": "Map image",
 "format": "PDF",
 "year": "",
 "access": "Free",
 "creator": "Punjab Masstransit Authority",
 "link": "https://pma.punjab.gov.pk/rawalpindi",
 "download": "",
 "contributors": [
  "Syeda Soha Sohail"
 ],
 "use": "Feeder routes across the city. Routes can be traced after georeferencing."
},
{
 "id": "road-network-of-islamabad-microsoft-roads",
 "title": "Road network of Islamabad (Microsoft roads)",
 "category": "transport",
 "places": [
  "Islamabad"
 ],
 "grade": "B",
 "gradeBy": "suggested",
 "type": "GIS layer",
 "format": "Vector",
 "year": "2025",
 "access": "Paid",
 "creator": "Microsoft, packaged by NextGIS",
 "link": "https://data.nextgis.com/en/region/PK-CITY-009/msrd/",
 "download": "",
 "contributors": [
  "Maha Waqas"
 ],
 "use": "How accessible a site is by road."
},
{
 "id": "highways-and-airports-rawalpindi-nextgis",
 "title": "Highways and airports, Rawalpindi (NextGIS)",
 "category": "transport",
 "places": [
  "Rawalpindi"
 ],
 "grade": "B",
 "gradeBy": "suggested",
 "type": "GIS layer",
 "format": "QGIS project",
 "year": "",
 "access": "Preview is free, download is paid",
 "creator": "NextGIS",
 "link": "https://data.nextgis.com/en/region/custom/base/",
 "download": "",
 "contributors": [
  "Varisha Asif"
 ],
 "use": "Access for local and international visitors."
},
{
 "id": "national-highways-interactive-map",
 "title": "National highways interactive map",
 "category": "transport",
 "places": [
  "Pakistan"
 ],
 "grade": "B",
 "gradeBy": "suggested",
 "type": "Web map",
 "format": "Web map",
 "year": "July 2025",
 "access": "Free to view",
 "creator": "National Highway Authority",
 "link": "https://nha.gov.pk/home",
 "download": "",
 "contributors": [
  "Varisha Asif"
 ],
 "use": "Separate maps for highways, motorways and CPEC routes."
},
{
 "id": "railway-lines-and-stations-2012",
 "title": "Railway lines and stations, 2012",
 "category": "transport",
 "places": [
  "Pakistan"
 ],
 "grade": "A",
 "gradeBy": "student",
 "type": "GIS layer",
 "format": "Shapefile",
 "year": "2012",
 "access": "Free for academic use",
 "creator": "Survey of Pakistan, Global Map",
 "link": "https://purl.stanford.edu/fc370km6691",
 "download": "",
 "contributors": [
  "Nouman Nawaz"
 ],
 "use": "1,051 track lines and 424 stations. Coarse, 1:1,000,000 scale."
},
{
 "id": "pakistan-railways-statistics",
 "title": "Pakistan Railways statistics",
 "category": "transport",
 "places": [
  "Pakistan"
 ],
 "grade": "C",
 "gradeBy": "student",
 "type": "Table",
 "format": "CSV, PDF, web tables",
 "year": "1950 to 2023",
 "access": "Free",
 "creator": "Pakistan Railways, Pakistan Bureau of Statistics, JICA",
 "link": "https://www.opendata.com.pk/dataset/route-and-track-kilometres-of-pakistan-railways-2010-2020",
 "download": "",
 "contributors": [
  "Nouman Nawaz"
 ],
 "use": "Track length, coaches, wagons, passengers and freight."
},
{
 "id": "settlements-and-road-network-of-pakistan",
 "title": "Settlements and road network of Pakistan",
 "category": "transport",
 "places": [
  "Pakistan"
 ],
 "grade": "C",
 "gradeBy": "suggested",
 "type": "Map image",
 "format": "Image",
 "year": "",
 "access": "Free to view",
 "creator": "Pakistan GIS",
 "link": "https://pakistangis.org/road-network-and-settlements-of-pakistan/",
 "download": "",
 "contributors": [
  "Rabia Tahir"
 ],
 "use": "Roads leading to the site and settlements around it."
},
{
 "id": "iesco-infrastructure-map-rawalpindi",
 "title": "IESCO infrastructure map, Rawalpindi",
 "category": "transport",
 "places": [
  "Rawalpindi"
 ],
 "grade": "C",
 "gradeBy": "suggested",
 "type": "Map image",
 "format": "PDF",
 "year": "Sep 2025",
 "access": "Free",
 "creator": "NESPAK for IESCO",
 "link": "https://www.iesco.com.pk/gis-maps",
 "download": "https://iesco.com.pk/storage/gis-maps/September2025/J50gXNdToyNAz32l6c9f.pdf",
 "contributors": [
  "Maryam Fatima"
 ],
 "use": "Electricity infrastructure and its locations."
},
{
 "id": "street-guide-to-i-10-and-i-11",
 "title": "Street guide to I-10 and I-11",
 "category": "transport",
 "places": [
  "I-10 and I-11"
 ],
 "grade": "B",
 "gradeBy": "suggested",
 "type": "Web map",
 "format": "Web map",
 "year": "",
 "access": "Free to view",
 "creator": "Openalfa, from OpenStreetMap",
 "link": "https://pakistan-streets.openalfa.com/i-10",
 "download": "",
 "contributors": [
  "Aroush Javed"
 ],
 "use": "Street names and nearby amenities."
},
{
 "id": "walking-trail-in-f-9-park",
 "title": "Walking trail in F-9 Park",
 "category": "transport",
 "places": [
  "F-9 Park"
 ],
 "grade": "B",
 "gradeBy": "suggested",
 "type": "Web map",
 "format": "Web map",
 "year": "",
 "access": "Free to view",
 "creator": "Wikiloc",
 "link": "https://www.wikiloc.com/walking-trails/fatima-jinnah-park-f-9-park-63210433",
 "download": "",
 "contributors": [
  "M. Abdullah Baig"
 ],
 "use": "The route people take through the park now."
},
{
 "id": "energy-infrastructure-map-of-pakistan-2020",
 "title": "Energy infrastructure map of Pakistan, 2020",
 "category": "transport",
 "places": [
  "Pakistan",
  "Karachi"
 ],
 "grade": "C",
 "gradeBy": "suggested",
 "type": "Map image",
 "format": "PDF",
 "year": "2020",
 "access": "Free",
 "creator": "Pakistan Petroleum Information Service",
 "link": "https://ppisonline.com/",
 "download": "https://www.pepl.com.pk/assets/images/downloads/Energy-MapA4-2020.pdf",
 "contributors": [
  "Areeba Zahid"
 ],
 "use": "Where energy sources are, with a Karachi inset."
},
{
 "id": "electricity-generation-live-electricity-maps",
 "title": "Electricity generation, live (Electricity Maps)",
 "category": "transport",
 "places": [
  "Pakistan"
 ],
 "grade": "B",
 "gradeBy": "suggested",
 "type": "Web map",
 "format": "Web map",
 "year": "Live",
 "access": "Free to view",
 "creator": "Electricity Maps",
 "link": "https://app.electricitymaps.com/map/zone/PK/hourly",
 "download": "",
 "contributors": [
  "Areeba Zahid"
 ],
 "use": "Comparing Pakistan with other countries. Limited data for Pakistan."
},
{
 "id": "power-plants-in-pakistan-open-infrastructure-map",
 "title": "Power plants in Pakistan (Open Infrastructure Map)",
 "category": "transport",
 "places": [
  "Pakistan",
  "Karachi"
 ],
 "grade": "B",
 "gradeBy": "suggested",
 "type": "Web map",
 "format": "Web map",
 "year": "Feb 2024",
 "access": "Free",
 "creator": "OpenStreetMap contributors",
 "link": "https://openinframap.org/stats/area/Pakistan/plants",
 "download": "",
 "contributors": [
  "Areeba Zahid"
 ],
 "use": "Sources of electricity and their output."
},
{
 "id": "electricity-losses-across-karachi",
 "title": "Electricity losses across Karachi",
 "category": "transport",
 "places": [
  "Karachi"
 ],
 "grade": "C",
 "gradeBy": "suggested",
 "type": "Report",
 "format": "Research paper",
 "year": "Sep 2021",
 "access": "Free to view",
 "creator": "Ijlal Naqvi, Ate Poorthuis and Anirudh Govind",
 "link": "https://www.sciencedirect.com/science/article/pii/S2214629621002590",
 "download": "",
 "contributors": [
  "Areeba Zahid"
 ],
 "use": "Consumption and losses by feeder, with Lyari as a case."
},
{
 "id": "household-electricity-data-pakgeojson",
 "title": "Household electricity data (PakGeoJSON)",
 "category": "transport",
 "places": [
  "Pakistan",
  "Karachi"
 ],
 "grade": "B",
 "gradeBy": "suggested",
 "type": "Web map",
 "format": "Web map",
 "year": "",
 "access": "Free (CC BY 4.0)",
 "creator": "PakGeoJSON, from Pakistan Bureau of Statistics",
 "link": "https://www.pakgeojson.online/tehsils",
 "download": "",
 "contributors": [
  "Areeba Zahid"
 ],
 "use": "Finding electricity-deprived areas in Karachi."
},
{
 "id": "population-by-age-and-sex-100-m-grid-worldpop",
 "title": "Population by age and sex, 100 m grid (WorldPop)",
 "category": "people",
 "places": [
  "Pakistan",
  "Saidpur",
  "Liaquat Bagh"
 ],
 "grade": "A",
 "gradeBy": "suggested",
 "type": "Raster",
 "format": "GeoTIFF",
 "year": "2023 and 2025",
 "access": "Free",
 "creator": "WorldPop, University of Southampton",
 "link": "https://hub.worldpop.org/",
 "download": "",
 "contributors": [
  "Hadia Sarfraz",
  "Syeda Soha Sohail"
 ],
 "use": "Counting young people or women within a walking distance of a site."
},
{
 "id": "population-count-2025-1-km-grid-worldpop",
 "title": "Population count 2025, 1 km grid (WorldPop)",
 "category": "people",
 "places": [
  "Pakistan"
 ],
 "grade": "A",
 "gradeBy": "student",
 "type": "Raster",
 "format": "GeoTIFF",
 "year": "2025",
 "access": "Free",
 "creator": "WorldPop, University of Southampton",
 "link": "https://data.worldpop.org/GIS/Population/Global_2015_2030/R2024B/2025/PAK/v1/",
 "download": "",
 "contributors": [
  "Nouman Nawaz"
 ],
 "use": "People living along the rail lines. A modelled estimate, not a census count."
},
{
 "id": "census-2023-dashboard",
 "title": "Census 2023 dashboard",
 "category": "people",
 "places": [
  "Pakistan"
 ],
 "grade": "C",
 "gradeBy": "suggested",
 "type": "Table",
 "format": "Web dashboard and tables",
 "year": "2023",
 "access": "Free",
 "creator": "Pakistan Bureau of Statistics",
 "link": "https://census23.pbos.gov.pk/",
 "download": "",
 "contributors": [
  "Samar Sajjad"
 ],
 "use": "Population, households and housing."
},
{
 "id": "census-2023-gis-data",
 "title": "Census 2023 GIS data",
 "category": "people",
 "places": [
  "Pakistan"
 ],
 "grade": "D",
 "gradeBy": "suggested",
 "type": "GIS layer",
 "format": "",
 "year": "2023",
 "access": "On request",
 "creator": "Pakistan Bureau of Statistics, GIS section",
 "link": "https://www.pbs.gov.pk/gis/",
 "download": "",
 "contributors": [
  "Maryam Fatima"
 ],
 "use": "Demographic research at small-area level."
},
{
 "id": "census-blocks-and-area-list-urban-and-rural",
 "title": "Census blocks and area list, urban and rural",
 "category": "people",
 "places": [
  "Pakistan",
  "Islamabad"
 ],
 "grade": "D",
 "gradeBy": "suggested",
 "type": "GIS layer",
 "format": "Vector polygons",
 "year": "2023",
 "access": "Map preview online, data on request",
 "creator": "Pakistan Bureau of Statistics, GIS section",
 "link": "https://www.pbs.gov.pk/gis/",
 "download": "",
 "contributors": [
  "Zahra Ahmed",
  "Maryam Fatima"
 ],
 "use": "Where Islamabad turns from urban to rural."
},
{
 "id": "migration-data-2021-arcgis-living-atlas",
 "title": "Migration data 2021 (ArcGIS Living Atlas)",
 "category": "people",
 "places": [
  "Pakistan"
 ],
 "grade": "A",
 "gradeBy": "suggested",
 "type": "GIS layer",
 "format": "Shapefile, opened inside ArcGIS Pro",
 "year": "2021",
 "access": "Needs an ArcGIS licence",
 "creator": "ArcGIS Living Atlas",
 "link": "",
 "download": "",
 "contributors": [
  "Maryam Fatima"
 ],
 "use": "Historic migration patterns."
},
{
 "id": "rawalpindi-district-population-1972-to-2023",
 "title": "Rawalpindi District population, 1972 to 2023",
 "category": "people",
 "places": [
  "Rawalpindi"
 ],
 "grade": "C",
 "gradeBy": "student",
 "type": "Table",
 "format": "Web table",
 "year": "1972 to 2023",
 "access": "Free to view",
 "creator": "Pakistan Bureau of Statistics, via City Population",
 "link": "https://www.citypopulation.de/en/pakistan/admin/punjab/728__rawalpindi/",
 "download": "",
 "contributors": [
  "Zaina Waseem"
 ],
 "use": "Population growth across the censuses."
},
{
 "id": "out-of-school-children-pakgeojson",
 "title": "Out-of-school children (PakGeoJSON)",
 "category": "people",
 "places": [
  "Pakistan",
  "Rawalpindi"
 ],
 "grade": "B",
 "gradeBy": "suggested",
 "type": "Web map",
 "format": "Web map, polygons",
 "year": "May 2026",
 "access": "Free to view (CC BY 4.0)",
 "creator": "PakGeoJSON",
 "link": "https://www.pakgeojson.online/tehsils/rawalpindi-tehsil",
 "download": "",
 "contributors": [
  "Rabia Tahir"
 ],
 "use": "Finding tehsils with the most children out of school."
},
{
 "id": "pacca-houses-pakgeojson",
 "title": "Pacca houses (PakGeoJSON)",
 "category": "people",
 "places": [
  "Pakistan"
 ],
 "grade": "A",
 "gradeBy": "student",
 "type": "Web map",
 "format": "Web map, polygons",
 "year": "",
 "access": "Free to view",
 "creator": "PakGeoJSON",
 "link": "https://www.pakgeojson.online/",
 "download": "",
 "contributors": [
  "M. Muzzammill Ullah Durrani"
 ],
 "use": "Share of permanent houses in each district."
},
{
 "id": "household-sizes-and-census-map-pakgeojson",
 "title": "Household sizes and census map (PakGeoJSON)",
 "category": "people",
 "places": [
  "Pakistan"
 ],
 "grade": "B",
 "gradeBy": "suggested",
 "type": "Web map",
 "format": "Web map",
 "year": "",
 "access": "Free",
 "creator": "PakGeoJSON",
 "link": "https://www.pakgeojson.online/divisions/lahore-division",
 "download": "",
 "contributors": [
  "Zahrah Umair"
 ],
 "use": "Sizes of households by area."
},
{
 "id": "pakistan-settlements-nga",
 "title": "Pakistan settlements (NGA)",
 "category": "people",
 "places": [
  "Pakistan"
 ],
 "grade": "E",
 "gradeBy": "suggested",
 "type": "Table",
 "format": "ZIP",
 "year": "2018",
 "access": "Free, but the file could not be read",
 "creator": "National Geospatial-Intelligence Agency, on HDX",
 "link": "https://data.humdata.org/dataset/pakistan-settlement",
 "download": "",
 "contributors": [
  "Rabia Tahir"
 ],
 "use": "Names of settlements. No coordinates were found in the file."
},
{
 "id": "coal-rush-village-survey-tables",
 "title": "Coal Rush: village survey tables",
 "category": "people",
 "places": [
  "Islamkot, Tharparkar"
 ],
 "grade": "C",
 "gradeBy": "student",
 "type": "Report",
 "format": "PDF tables",
 "year": "2021",
 "access": "Free",
 "creator": "Alliance for Climate Justice and Clean Energy",
 "link": "https://www.dawn.com/news/1646493",
 "download": "",
 "contributors": [
  "Widad Naseem"
 ],
 "use": "Survey of villages affected by the Thar coal mines. The link is to news coverage of the report."
},
{
 "id": "new-senhri-dars-resettlement-dawn",
 "title": "New Senhri Dars resettlement (Dawn)",
 "category": "people",
 "places": [
  "Islamkot, Tharparkar"
 ],
 "grade": "C",
 "gradeBy": "student",
 "type": "Report",
 "format": "News article",
 "year": "Dec 2018",
 "access": "Free",
 "creator": "Dawn",
 "link": "https://www.dawn.com/news/1453922",
 "download": "",
 "contributors": [
  "Widad Naseem"
 ],
 "use": "Details of the resettled village."
},
{
 "id": "islamkot-and-gorano-reference-points",
 "title": "Islamkot and Gorano reference points",
 "category": "people",
 "places": [
  "Islamkot, Tharparkar"
 ],
 "grade": "C",
 "gradeBy": "student",
 "type": "Table",
 "format": "Coordinates from a web page",
 "year": "2026",
 "access": "Free",
 "creator": "Wikipedia",
 "link": "https://en.wikipedia.org/wiki/Gorano",
 "download": "",
 "contributors": [
  "Widad Naseem"
 ],
 "use": "Approximate centre points of the town and village."
},
{
 "id": "protected-areas-of-pakistan",
 "title": "Protected areas of Pakistan",
 "category": "environment",
 "places": [
  "Pakistan"
 ],
 "grade": "A",
 "gradeBy": "suggested",
 "type": "GIS layer",
 "format": "Shapefile",
 "year": "Oct 2026",
 "access": "Free",
 "creator": "Protected Planet (WDPA)",
 "link": "https://www.protectedplanet.net/country/PAK",
 "download": "https://d1gam3xoknrgr2.cloudfront.net/current/WDPA_WDOECM_Oct2026_Public_PAK_shp.zip",
 "contributors": [
  "Nida Fatima"
 ],
 "use": "Protected land near a possible site."
},
{
 "id": "threatened-species-in-pakistan",
 "title": "Threatened species in Pakistan",
 "category": "environment",
 "places": [
  "Pakistan"
 ],
 "grade": "C",
 "gradeBy": "suggested",
 "type": "Table",
 "format": "CSV, PDF",
 "year": "",
 "access": "Free",
 "creator": "Species Radar",
 "link": "https://www.speciesradar.org/countries/PK",
 "download": "",
 "contributors": [
  "Ahmed Ali Ahtisham"
 ],
 "use": "Endangered species by group and by threat."
},
{
 "id": "wildlife-seizure-incidents",
 "title": "Wildlife seizure incidents",
 "category": "environment",
 "places": [
  "Pakistan",
  "Islamabad"
 ],
 "grade": "C",
 "gradeBy": "suggested",
 "type": "Table",
 "format": "CSV",
 "year": "2014 to 2025",
 "access": "Free",
 "creator": "Wildlife Trade Portal",
 "link": "https://wildlifetradeportal.org/incidents",
 "download": "",
 "contributors": [
  "Ahmed Ali Ahtisham"
 ],
 "use": "Pangolin seizures around Islamabad and Rawalpindi."
},
{
 "id": "tree-cover-and-tree-cover-loss",
 "title": "Tree cover and tree cover loss",
 "category": "environment",
 "places": [
  "Pakistan",
  "Islamabad"
 ],
 "grade": "B",
 "gradeBy": "suggested",
 "type": "Web map",
 "format": "Web map",
 "year": "2000 to 2025",
 "access": "",
 "creator": "Global Nature Watch",
 "link": "https://www.globalnaturewatch.org/dashboards/global/",
 "download": "",
 "contributors": [
  "Ahmed Ali Ahtisham"
 ],
 "use": "Forest cover, loss and biodiversity areas around the Margalla Hills."
},
{
 "id": "fire-alerts-in-pakistan",
 "title": "Fire alerts in Pakistan",
 "category": "environment",
 "places": [
  "Pakistan"
 ],
 "grade": "B",
 "gradeBy": "suggested",
 "type": "Web map",
 "format": "Web map and charts",
 "year": "2025 to 2026",
 "access": "",
 "creator": "Global Nature Watch",
 "link": "https://www.globalnaturewatch.org/dashboards/global/",
 "download": "",
 "contributors": [
  "Ahmed Ali Ahtisham"
 ],
 "use": "Weekly fire alerts and tree cover lost to fire."
},
{
 "id": "banyan-tree-records-gbif",
 "title": "Banyan tree records (GBIF)",
 "category": "environment",
 "places": [
  "Pakistan",
  "Islamabad"
 ],
 "grade": "A",
 "gradeBy": "suggested",
 "type": "GIS layer",
 "format": "Points",
 "year": "",
 "access": "Free, needs an account",
 "creator": "GBIF",
 "link": "https://www.gbif.org/",
 "download": "",
 "contributors": [
  "Zahra Ahmed"
 ],
 "use": "Finding historic banyan trees in Islamabad. The report also lists tree ages and protection status."
},
{
 "id": "honeybee-species-in-murree",
 "title": "Honeybee species in Murree",
 "category": "environment",
 "places": [
  "Murree"
 ],
 "grade": "C",
 "gradeBy": "suggested",
 "type": "Report",
 "format": "Research paper",
 "year": "2014",
 "access": "Free",
 "creator": "Research paper on ResearchGate",
 "link": "https://www.researchgate.net/publication/265612404_Biodiversity_and_relative_abundance_of_different_honeybee_species_Hymenoptera_Apidae_in_Murree-Punjab_Pakistan",
 "download": "",
 "contributors": [
  "Nida Fatima"
 ],
 "use": "How common each honeybee species is."
},
{
 "id": "elevation-vegetation-and-forest-maps-of-murree",
 "title": "Elevation, vegetation and forest maps of Murree",
 "category": "environment",
 "places": [
  "Murree"
 ],
 "grade": "C",
 "gradeBy": "student",
 "type": "Map image",
 "format": "Images in a paper",
 "year": "",
 "access": "Free to view",
 "creator": "Naveed Ahmad and others",
 "link": "https://journals.openedition.org/geomorphologie/14564",
 "download": "",
 "contributors": [
  "Fatima Atif"
 ],
 "use": "High snow areas and forest cover against urban growth."
},
{
 "id": "deforestation-hotspots-2016-to-2020-nfms",
 "title": "Deforestation hotspots, 2016 to 2020 (NFMS)",
 "category": "environment",
 "places": [
  "Pakistan",
  "Murree"
 ],
 "grade": "B",
 "gradeBy": "student",
 "type": "Web map",
 "format": "Web map",
 "year": "2016 to 2020",
 "access": "Free to view, download not confirmed",
 "creator": "National Forest Monitoring System",
 "link": "https://nfmspak.org/map",
 "download": "",
 "contributors": [
  "Fatima Atif"
 ],
 "use": "Overlaying forest loss with roads and settlements."
},
{
 "id": "rawal-lake-water-quality-report",
 "title": "Rawal Lake water quality report",
 "category": "environment",
 "places": [
  "Rawal Lake"
 ],
 "grade": "C",
 "gradeBy": "suggested",
 "type": "Report",
 "format": "PDF",
 "year": "2018",
 "access": "Free",
 "creator": "Pakistan Environmental Protection Agency",
 "link": "https://environment.gov.pk/PublicationDetail/NDUwOGJiODYtMzEwOS00YmU1LWI5ZmMtMjdhMzMzNDQ2NTZl",
 "download": "https://environment.gov.pk/SiteImage/Misc/files/publications/JOINTREPORT-RLAKE.pdf",
 "contributors": [
  "Zahrah Umair"
 ],
 "use": "Chemical composition of the lake water."
},
{
 "id": "water-quality-changes-in-drinking-water-lakes",
 "title": "Water quality changes in drinking water lakes",
 "category": "environment",
 "places": [
  "Rawal Lake"
 ],
 "grade": "C",
 "gradeBy": "suggested",
 "type": "Report",
 "format": "Research paper, images and tables",
 "year": "Oct 2025",
 "access": "",
 "creator": "Toqeer Ahmed and others, GeoHealth",
 "link": "https://agupubs.onlinelibrary.wiley.com/doi/10.1029/2025GH001595",
 "download": "",
 "contributors": [
  "Zahrah Umair"
 ],
 "use": "Compares Rawal, Simly and Khanpur lakes."
},
{
 "id": "monthly-runoff-at-f-9-park",
 "title": "Monthly runoff at F-9 Park",
 "category": "environment",
 "places": [
  "F-9 Park"
 ],
 "grade": "C",
 "gradeBy": "suggested",
 "type": "Table",
 "format": "Table in a paper",
 "year": "",
 "access": "Free to view",
 "creator": "Paper on ResearchGate, rainfall from the Met Department",
 "link": "",
 "download": "",
 "contributors": [
  "M. Abdullah Baig"
 ],
 "use": "How much rain the park holds and how much runs off."
},
{
 "id": "climate-records-of-muzaffarabad-1957-to-2022",
 "title": "Climate records of Muzaffarabad, 1957 to 2022",
 "category": "environment",
 "places": [
  "Muzaffarabad"
 ],
 "grade": "C",
 "gradeBy": "suggested",
 "type": "Table",
 "format": "CSV",
 "year": "1957 to 2022",
 "access": "Free",
 "creator": "Tayyar Hussain",
 "link": "https://opendata.com.pk/dataset/climate-records-of-muzaffarabad-1957-2022",
 "download": "https://www.kaggle.com/datasets/tayyarhussain/muzaffarabad-climate-temperature-and-rain-trends",
 "contributors": [
  "Bushra Khurshid"
 ],
 "use": "Rain and temperature behind flood and landslide risk."
},
{
 "id": "ndma-hazard-archive",
 "title": "NDMA hazard archive",
 "category": "environment",
 "places": [
  "Pakistan",
  "D-12"
 ],
 "grade": "D",
 "gradeBy": "suggested",
 "type": "GIS layer",
 "format": "Vector polygons",
 "year": "Apr 2026",
 "access": "Obtained through an organisation",
 "creator": "A. Fatima and Syeda Haleema Rehan",
 "link": "",
 "download": "",
 "contributors": [
  "Syeda Haleema Rehan"
 ],
 "use": "Areas vulnerable to flooding."
},
{
 "id": "waterways-of-islamabad-mapog",
 "title": "Waterways of Islamabad (MapOG)",
 "category": "environment",
 "places": [
  "Islamabad",
  "D-12"
 ],
 "grade": "B",
 "gradeBy": "suggested",
 "type": "Map image",
 "format": "Raster image",
 "year": "Apr 2026",
 "access": "Paid",
 "creator": "MapOG",
 "link": "https://story.mapog.com/",
 "download": "",
 "contributors": [
  "Syeda Haleema Rehan"
 ],
 "use": "Channels that runoff follows and sometimes spills from."
},
{
 "id": "flood-risk-and-cell-towers",
 "title": "Flood risk and cell towers",
 "category": "environment",
 "places": [
  "Pakistan"
 ],
 "grade": "B",
 "gradeBy": "suggested",
 "type": "Web map",
 "format": "Web dashboard",
 "year": "2023",
 "access": "Free to view, no download",
 "creator": "ArcGIS Online",
 "link": "https://www.arcgis.com/apps/dashboards/d1d6b2d95ac04fddb72b67ce30474bc7",
 "download": "",
 "contributors": [
  "Mahin Azam"
 ],
 "use": "Linking floods with damage to cell towers."
},
{
 "id": "earthquake-risk-areas",
 "title": "Earthquake risk areas",
 "category": "environment",
 "places": [
  "Pakistan"
 ],
 "grade": "B",
 "gradeBy": "suggested",
 "type": "Web map",
 "format": "Web map",
 "year": "",
 "access": "Free to view, no download",
 "creator": "ArcGIS Online",
 "link": "https://www.arcgis.com/apps/mapviewer/index.html?layers=9e2f2b544c954fda9cd13b7f3e6eebce",
 "download": "",
 "contributors": [
  "Mahin Azam"
 ],
 "use": "Recent earthquakes and their intensity."
},
{
 "id": "satellites-in-orbit",
 "title": "Satellites in orbit",
 "category": "environment",
 "places": [
  "Pakistan"
 ],
 "grade": "C",
 "gradeBy": "suggested",
 "type": "Table",
 "format": "Web page",
 "year": "2026",
 "access": "Free",
 "creator": "Orbital Radar",
 "link": "https://orbitalradar.com/how-many-satellites-in-orbit",
 "download": "",
 "contributors": [
  "Mahin Azam"
 ],
 "use": "Supports the case for radio over satellite. Global, not a map layer."
},
{
 "id": "risk-assessment-within-gilgit-baltistan",
 "title": "Risk assessment within Gilgit-Baltistan",
 "category": "environment",
 "places": [
  "Skardu"
 ],
 "grade": "C",
 "gradeBy": "suggested",
 "type": "Report",
 "format": "Research paper",
 "year": "2021",
 "access": "Free",
 "creator": "S. Baig, M. Rehman and N. Janjua",
 "link": "https://www.tandfonline.com/doi/epdf/10.1080/19475705.2021.1944331",
 "download": "",
 "contributors": [
  "Zainab Naveed"
 ],
 "use": "Regional risk. Not specific to Skardu."
},
{
 "id": "thar-power-stations-and-block-ii-mine-locations",
 "title": "Thar power stations and Block II mine locations",
 "category": "environment",
 "places": [
  "Islamkot, Tharparkar"
 ],
 "grade": "B",
 "gradeBy": "student",
 "type": "Table",
 "format": "Coordinates from a web page",
 "year": "2026",
 "access": "Free to view, full dataset by request form",
 "creator": "Global Energy Monitor",
 "link": "https://www.gem.wiki/Thar_SSRL_power_station",
 "download": "",
 "contributors": [
  "Widad Naseem"
 ],
 "use": "Exact positions of two power stations and a mine."
},
{
 "id": "the-cost-of-toxic-coal-mining-in-thar-dawn",
 "title": "The cost of toxic coal mining in Thar (Dawn)",
 "category": "environment",
 "places": [
  "Islamkot, Tharparkar"
 ],
 "grade": "C",
 "gradeBy": "student",
 "type": "Report",
 "format": "News article",
 "year": "Oct 2023",
 "access": "Free",
 "creator": "Nasir Jamal, Dawn",
 "link": "https://www.dawn.com/news/1778887",
 "download": "",
 "contributors": [
  "Widad Naseem"
 ],
 "use": "Effects of mining on nearby villages."
},
{
 "id": "wastewater-pipeline-and-dukar-cho-the-friday-times",
 "title": "Wastewater pipeline and Dukar Cho (The Friday Times)",
 "category": "environment",
 "places": [
  "Islamkot, Tharparkar"
 ],
 "grade": "C",
 "gradeBy": "student",
 "type": "Report",
 "format": "News article",
 "year": "Jan 2022",
 "access": "Free",
 "creator": "Hanif Samoon, The Friday Times",
 "link": "https://thefridaytimes.com/31-Jan-2022/like-a-suicide-bomb-thar-villagers-concerned-over-pipeline-carrying-wastewater-from-coal-mines",
 "download": "",
 "contributors": [
  "Widad Naseem"
 ],
 "use": "The disposal site and concerns of villagers."
},
{
 "id": "thar-coalfield-block-boundaries",
 "title": "Thar coalfield block boundaries",
 "category": "environment",
 "places": [
  "Islamkot, Tharparkar"
 ],
 "grade": "E",
 "gradeBy": "student",
 "type": "GIS layer",
 "format": "Not available",
 "year": "",
 "access": "Not public",
 "creator": "Sindh Coal Authority",
 "link": "https://sca.sindh.gov.pk/thar-coalfield-blocks",
 "download": "",
 "contributors": [
  "Widad Naseem"
 ],
 "use": "Would show where mining can still expand."
},
{
 "id": "groundwater-survey-points-tharparkar",
 "title": "Groundwater survey points, Tharparkar",
 "category": "environment",
 "places": [
  "Islamkot, Tharparkar"
 ],
 "grade": "E",
 "gradeBy": "student",
 "type": "GIS layer",
 "format": "Only as figures in a PDF",
 "year": "2017 to 2020",
 "access": "Not public",
 "creator": "Pakistan Council of Research in Water Resources",
 "link": "",
 "download": "",
 "contributors": [
  "Widad Naseem"
 ],
 "use": "168 dug wells and 576 probes. The readings are not released."
},
{
 "id": "mine-water-pipeline-and-gorano-reservoir-boundary",
 "title": "Mine-water pipeline and Gorano reservoir boundary",
 "category": "environment",
 "places": [
  "Islamkot, Tharparkar"
 ],
 "grade": "E",
 "gradeBy": "student",
 "type": "GIS layer",
 "format": "Not available",
 "year": "",
 "access": "Not public",
 "creator": "Sindh Engro Coal Mining Company",
 "link": "",
 "download": "",
 "contributors": [
  "Widad Naseem"
 ],
 "use": "Published figures disagree with each other."
},
{
 "id": "old-maps-online",
 "title": "Old Maps Online",
 "category": "heritage",
 "places": [
  "Pakistan",
  "Islamabad"
 ],
 "grade": "B",
 "gradeBy": "suggested",
 "type": "Raster",
 "format": "GeoTIFF, JPEG, WMTS",
 "year": "",
 "access": "Limited free viewing",
 "creator": "OldMapsOnline",
 "link": "https://www.oldmapsonline.org/en/Islamabad_Capital_Territory",
 "download": "",
 "contributors": [
  "Amna Amjid"
 ],
 "use": "Historical maps, including an 1870 map of Punjab."
},
{
 "id": "map-of-hazara-and-rawalpindi-districts-1886",
 "title": "Map of Hazara and Rawalpindi districts, 1886",
 "category": "heritage",
 "places": [
  "Rawalpindi"
 ],
 "grade": "A",
 "gradeBy": "student",
 "type": "Raster",
 "format": "GeoTIFF, scanned map",
 "year": "1886",
 "access": "Public access",
 "creator": "John Walker",
 "link": "https://geodiscovery.uwm.edu/catalog/sde-columbia-cul_scannedpublic_1886_hazararawalpindi",
 "download": "",
 "contributors": [
  "Zaina Waseem"
 ],
 "use": "How the old city and its open spaces have changed."
},
{
 "id": "rawalpindi-guide-map-1929",
 "title": "Rawalpindi guide map, 1929",
 "category": "heritage",
 "places": [
  "Rawalpindi"
 ],
 "grade": "C",
 "gradeBy": "suggested",
 "type": "Map image",
 "format": "JPG",
 "year": "1929",
 "access": "Free",
 "creator": "Survey of India, UC Berkeley Library",
 "link": "https://geodata.lib.berkeley.edu/catalog/p16022coll246:439",
 "download": "",
 "contributors": [
  "Maryam Fatima"
 ],
 "use": "Tracing change and memory in the city."
},
{
 "id": "taxila-world-heritage-property-map",
 "title": "Taxila World Heritage property map",
 "category": "heritage",
 "places": [
  "Taxila"
 ],
 "grade": "C",
 "gradeBy": "suggested",
 "type": "Map image",
 "format": "Listed as vector data",
 "year": "1979",
 "access": "UNESCO terms apply",
 "creator": "UNESCO World Heritage Centre",
 "link": "https://whc.unesco.org/en/list/139/maps/",
 "download": "",
 "contributors": [
  "Maham Amjad"
 ],
 "use": "The 18 listed heritage sites and where they are."
},
{
 "id": "taxila-in-focus-100-years-since-marshall",
 "title": "Taxila in Focus: 100 Years Since Marshall",
 "category": "heritage",
 "places": [
  "Taxila"
 ],
 "grade": "C",
 "gradeBy": "suggested",
 "type": "Web map",
 "format": "Web map, photos, drawings",
 "year": "1912 to 1933",
 "access": "Free to view",
 "creator": "Durham University Oriental Museum",
 "link": "https://stories.durham.ac.uk/TaxilaInFocus/",
 "download": "",
 "contributors": [
  "Maham Amjad"
 ],
 "use": "Excavation photos and plans of Bhir Mound, Sirkap and other sites."
},
{
 "id": "murree-brewery-heritage-record",
 "title": "Murree Brewery heritage record",
 "category": "heritage",
 "places": [
  "Murree"
 ],
 "grade": "C",
 "gradeBy": "student",
 "type": "Report",
 "format": "Web record and PDF",
 "year": "1857 to 1947",
 "access": "Free",
 "creator": "Department of Archaeology and Museums",
 "link": "https://urbanunit.gov.pk/Download/publications/Files/20/2024/Archaeology%20Sector%20Plan%20Rawalpindi.pdf",
 "download": "",
 "contributors": [
  "Fatima Atif"
 ],
 "use": "A heritage point with coordinates, plus conservation notes."
},
{
 "id": "heritage-and-tourist-sites-in-pakistan",
 "title": "Heritage and tourist sites in Pakistan",
 "category": "heritage",
 "places": [
  "Pakistan"
 ],
 "grade": "B",
 "gradeBy": "suggested",
 "type": "Web map",
 "format": "Maps",
 "year": "Jan 2025",
 "access": "Free to view",
 "creator": "Pakistan GIS",
 "link": "https://pakistangis.org/tag/tourist/",
 "download": "",
 "contributors": [
  "Varisha Asif"
 ],
 "use": "Locating existing heritage and cultural sites."
},
{
 "id": "tourism-and-accommodation-in-rawalpindi-mapog",
 "title": "Tourism and accommodation in Rawalpindi (MapOG)",
 "category": "heritage",
 "places": [
  "Rawalpindi"
 ],
 "grade": "B",
 "gradeBy": "suggested",
 "type": "GIS layer",
 "format": "Web map, GIS file on payment",
 "year": "",
 "access": "Preview is free, download is paid",
 "creator": "MapOG",
 "link": "https://app.mapog.com/",
 "download": "",
 "contributors": [
  "Varisha Asif"
 ],
 "use": "Hotels, showing where tourists come from and stay."
},
{
 "id": "skardu-tourist-guide-map",
 "title": "Skardu tourist guide map",
 "category": "heritage",
 "places": [
  "Skardu"
 ],
 "grade": "C",
 "gradeBy": "suggested",
 "type": "Map image",
 "format": "PDF",
 "year": "",
 "access": "Free",
 "creator": "Government of Gilgit-Baltistan",
 "link": "https://tourism.gov.pk/publications/DISTRICT%20SKARDU.pdf",
 "download": "",
 "contributors": [
  "Zainab Naveed"
 ],
 "use": "Landmarks and routes in the district."
},
{
 "id": "artisan-mapping-in-muzaffarabad",
 "title": "Artisan mapping in Muzaffarabad",
 "category": "heritage",
 "places": [
  "Muzaffarabad"
 ],
 "grade": "C",
 "gradeBy": "suggested",
 "type": "Map image",
 "format": "Hand-drawn",
 "year": "2026",
 "access": "Student fieldwork",
 "creator": "Bushra Khurshid",
 "link": "",
 "download": "",
 "contributors": [
  "Bushra Khurshid"
 ],
 "use": "Where artisans work, for choosing the site and programme."
},
{
 "id": "bari-imam-shrine-in-cultural-context",
 "title": "Bari Imam shrine in cultural context",
 "category": "heritage",
 "places": [
  "Bari Imam"
 ],
 "grade": "C",
 "gradeBy": "suggested",
 "type": "Report",
 "format": "Research paper",
 "year": "2014",
 "access": "Free",
 "creator": "Attiya Batool",
 "link": "https://euacademic.org/uploadarticle/1076.pdf",
 "download": "",
 "contributors": [
  "Samar Sajjad"
 ],
 "use": "Who visits the shrine and why."
},
{
 "id": "religious-tourism-and-the-local-economy-at-bari-imam",
 "title": "Religious tourism and the local economy at Bari Imam",
 "category": "heritage",
 "places": [
  "Bari Imam"
 ],
 "grade": "C",
 "gradeBy": "suggested",
 "type": "Report",
 "format": "Thesis",
 "year": "2020",
 "access": "Free",
 "creator": "Raja Nadeem, PIDE",
 "link": "https://thesis.pide.org.pk/thesis/page/68/",
 "download": "https://file.pide.org.pk/pdf/thesis/mphil-development-studies-2017-raja-nadeem--economic-impact-of-religious-tourism-on-local-community-case-study-of-noor-pur-shahan-bari-imam-isla.pdf",
 "contributors": [
  "Samar Sajjad"
 ],
 "use": "Vendors, services and livelihoods around the shrine."
},
{
 "id": "religious-commodification-at-bari-imam",
 "title": "Religious commodification at Bari Imam",
 "category": "heritage",
 "places": [
  "Bari Imam"
 ],
 "grade": "C",
 "gradeBy": "suggested",
 "type": "Report",
 "format": "Thesis",
 "year": "2018",
 "access": "Free",
 "creator": "Asif Javed, PIDE",
 "link": "https://thesis.pide.org.pk/thesis/religious-commodification-in-pakistan-a-case-study-of-bari-imam-islamabad",
 "download": "",
 "contributors": [
  "Samar Sajjad"
 ],
 "use": "The market around the shrine."
},
{
 "id": "government-role-at-the-bari-imam-shrine",
 "title": "Government role at the Bari Imam shrine",
 "category": "heritage",
 "places": [
  "Bari Imam"
 ],
 "grade": "C",
 "gradeBy": "suggested",
 "type": "Report",
 "format": "Research paper",
 "year": "2014",
 "access": "Free",
 "creator": "Attiya Batool and others",
 "link": "https://www.academia.edu/9741733/Governmental_Role_at_Shrine_of_Hazrat_Bari_Imam_r_a_to_Facilitate_Shrine_Practices",
 "download": "",
 "contributors": [
  "Samar Sajjad"
 ],
 "use": "Survey of 100 devotees on how the shrine is run."
},
{
 "id": "lucky-irani-circus-show-sites-2026",
 "title": "Lucky Irani Circus show sites, 2026",
 "category": "heritage",
 "places": [
  "Punjab"
 ],
 "grade": "C",
 "gradeBy": "student",
 "type": "GIS layer",
 "format": "Points placed by hand",
 "year": "2026",
 "access": "Compiled from public posts",
 "creator": "Nouman Nawaz, from Lucky Irani Circus",
 "link": "",
 "download": "",
 "contributors": [
  "Nouman Nawaz"
 ],
 "use": "33 sites with distance to the nearest rail line."
},
{
 "id": "pakistan-railways-hotosm",
 "title": "Pakistan railways (HOTOSM)",
 "category": "transport",
 "places": [
  "Pakistan"
 ],
 "grade": "A",
 "gradeBy": "suggested",
 "type": "GIS layer",
 "format": "Shapefile",
 "year": "",
 "access": "Free (ODbL)",
 "creator": "OpenStreetMap contributors, on HDX",
 "link": "https://data.humdata.org/dataset/hotosm_pak_railways",
 "download": "",
 "contributors": [
  "Nouman Nawaz"
 ],
 "use": "Track lines for the whole network. A second source to check the 2012 railway layer against."
},
{
 "id": "pakistan-population-statistics-cod-ps",
 "title": "Pakistan population statistics (COD-PS)",
 "category": "people",
 "places": [
  "Pakistan"
 ],
 "grade": "C",
 "gradeBy": "suggested",
 "type": "Table",
 "format": "Tables",
 "year": "",
 "access": "Free",
 "creator": "UN OCHA, published on HDX",
 "link": "https://data.humdata.org/dataset/cod-ps-pak",
 "download": "",
 "contributors": [
  "Nouman Nawaz"
 ],
 "use": "Population tables that can be joined to the administrative boundaries."
},
{
 "id": "pakistan-statistical-year-book-2020-railway-tables",
 "title": "Pakistan Statistical Year Book 2020: railway tables",
 "category": "transport",
 "places": [
  "Pakistan"
 ],
 "grade": "C",
 "gradeBy": "suggested",
 "type": "Table",
 "format": "PDF tables",
 "year": "2020",
 "access": "Free",
 "creator": "Pakistan Bureau of Statistics",
 "link": "https://www.pbs.gov.pk/publication/pakistan-statistical-year-book-2020",
 "download": "",
 "contributors": [
  "Nouman Nawaz"
 ],
 "use": "More reliable railway figures, but nothing that can be mapped directly."
},
{
 "id": "freight-wagons-of-pakistan-railways-2010-to-2020",
 "title": "Freight wagons of Pakistan Railways, 2010 to 2020",
 "category": "transport",
 "places": [
  "Pakistan"
 ],
 "grade": "C",
 "gradeBy": "suggested",
 "type": "Table",
 "format": "Table",
 "year": "2010 to 2020",
 "access": "Free",
 "creator": "Pakistan Railways, on Open Data Pakistan",
 "link": "https://opendata.com.pk/dataset/number-of-freight-wagons-owned-by-pakistan-railways-2010-2020",
 "download": "",
 "contributors": [
  "Nouman Nawaz"
 ],
 "use": "Number of wagons over ten years."
},
{
 "id": "pakistan-transport-plan-study-railway-annex-jica",
 "title": "Pakistan Transport Plan Study: railway annex (JICA)",
 "category": "transport",
 "places": [
  "Pakistan"
 ],
 "grade": "C",
 "gradeBy": "suggested",
 "type": "Report",
 "format": "PDF",
 "year": "",
 "access": "Free",
 "creator": "Japan International Cooperation Agency",
 "link": "https://openjicareport.jica.go.jp/pdf/11821907_06.pdf",
 "download": "",
 "contributors": [
  "Nouman Nawaz"
 ],
 "use": "Older tables on locomotives, coaches and wagons."
},
{
 "id": "named-passenger-trains-of-pakistan",
 "title": "Named passenger trains of Pakistan",
 "category": "transport",
 "places": [
  "Pakistan"
 ],
 "grade": "C",
 "gradeBy": "suggested",
 "type": "Table",
 "format": "Web table",
 "year": "",
 "access": "Free",
 "creator": "Wikipedia",
 "link": "https://en.wikipedia.org/wiki/List_of_named_passenger_trains_of_Pakistan",
 "download": "",
 "contributors": [
  "Nouman Nawaz"
 ],
 "use": "Trains, their routes and whether they still run."
},
{
 "id": "national-highway-routes-map-scribd",
 "title": "National highway routes map (Scribd)",
 "category": "transport",
 "places": [
  "Pakistan"
 ],
 "grade": "C",
 "gradeBy": "suggested",
 "type": "Map image",
 "format": "Image",
 "year": "",
 "access": "",
 "creator": "Found on Scribd, link not given",
 "link": "",
 "download": "",
 "contributors": [
  "Varisha Asif"
 ],
 "use": "Truck and trade routes across the country."
},
{
 "id": "guide-map-of-murree",
 "title": "Guide map of Murree",
 "category": "heritage",
 "places": [
  "Murree"
 ],
 "grade": "C",
 "gradeBy": "suggested",
 "type": "Map image",
 "format": "Image, not to scale",
 "year": "",
 "access": "",
 "creator": "Traffic police, Government of Punjab",
 "link": "",
 "download": "",
 "contributors": [
  "Fatima Atif"
 ],
 "use": "Main roads and landmarks. For reference only, since it has no scale."
},
{
 "id": "restoration-of-the-murree-gpo-building-and-mall-road",
 "title": "Restoration of the Murree GPO building and Mall Road",
 "category": "heritage",
 "places": [
  "Murree"
 ],
 "grade": "C",
 "gradeBy": "suggested",
 "type": "Report",
 "format": "Report text and photos",
 "year": "",
 "access": "",
 "creator": "Source not stated in the report",
 "link": "",
 "download": "",
 "contributors": [
  "Fatima Atif"
 ],
 "use": "Steps for conserving the GPO and the planned work on Mall Road."
},
{
 "id": "human-population-distribution-of-pakistan",
 "title": "Human population distribution of Pakistan",
 "category": "people",
 "places": [
  "Pakistan"
 ],
 "grade": "C",
 "gradeBy": "suggested",
 "type": "Map image",
 "format": "Image in slides",
 "year": "",
 "access": "",
 "creator": "Source not stated in the slides",
 "link": "",
 "download": "",
 "contributors": [
  "Zahrah Umair"
 ],
 "use": "Where people are concentrated across the country."
},
{
 "id": "rawal-lake-shapefile",
 "title": "Rawal Lake shapefile",
 "category": "environment",
 "places": [
  "Rawal Lake"
 ],
 "grade": "D",
 "gradeBy": "suggested",
 "type": "GIS layer",
 "format": "Shapefile",
 "year": "",
 "access": "Ask the student",
 "creator": "Source not stated in the slides",
 "link": "",
 "download": "",
 "contributors": [
  "Zahrah Umair"
 ],
 "use": "Outline of the lake."
},
{
 "id": "rawal-lake-water-area-1991-to-2020",
 "title": "Rawal Lake water area, 1991 to 2020",
 "category": "environment",
 "places": [
  "Rawal Lake"
 ],
 "grade": "C",
 "gradeBy": "suggested",
 "type": "Map image",
 "format": "Images in slides",
 "year": "1991 to 2020",
 "access": "",
 "creator": "Source not stated in the slides",
 "link": "",
 "download": "",
 "contributors": [
  "Zahrah Umair"
 ],
 "use": "How the water area has changed over thirty years."
},
{
 "id": "temperature-and-rainfall-near-rawal-lake",
 "title": "Temperature and rainfall near Rawal Lake",
 "category": "environment",
 "places": [
  "Rawal Lake"
 ],
 "grade": "C",
 "gradeBy": "suggested",
 "type": "Table",
 "format": "Table in slides",
 "year": "1991, 2000, 2010, 2020",
 "access": "",
 "creator": "Source not stated in the slides",
 "link": "",
 "download": "",
 "contributors": [
  "Zahrah Umair"
 ],
 "use": "Monthly and annual averages for four separate years."
},
{
 "id": "nurpur-shahan-location-record-mindat",
 "title": "Nurpur Shahan location record (Mindat)",
 "category": "base",
 "places": [
  "Bari Imam"
 ],
 "grade": "C",
 "gradeBy": "suggested",
 "type": "Table",
 "format": "Web page with coordinates",
 "year": "",
 "access": "Free",
 "creator": "Mindat.org",
 "link": "https://www.mindat.org/",
 "download": "",
 "contributors": [
  "Samar Sajjad"
 ],
 "use": "Coordinates and other spellings of the village name."
},
{
 "id": "growth-of-the-thar-mine-pits-2016-to-2026",
 "title": "Growth of the Thar mine pits, 2016 to 2026",
 "category": "environment",
 "places": [
  "Islamkot, Tharparkar"
 ],
 "grade": "D",
 "gradeBy": "suggested",
 "type": "GIS layer",
 "format": "Traced vector layers",
 "year": "2016 to 2026",
 "access": "Ask the student",
 "creator": "Widad Naseem, traced from Esri Wayback and Sentinel-2",
 "link": "",
 "download": "",
 "contributors": [
  "Widad Naseem"
 ],
 "use": "Pit outlines for Blocks I and II by year. Hand-traced, so treat them as an interpretation."
}
];
