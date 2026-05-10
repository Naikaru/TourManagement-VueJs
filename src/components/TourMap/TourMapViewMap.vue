<script setup lang="ts">

import "leaflet/dist/leaflet.css";
import L from 'leaflet';
import { onMounted, ref, type Ref, type PropType, watch } from "vue";
import type { LatLngTuple } from "@googlemaps/polyline-codec";

const map = ref();
const props = defineProps({
    polylines: {
        type: Array<LatLngTuple>,
        required: true
    }
})

onMounted(async() => {
    map.value = initMap();
    L.polyline(props.polylines).addTo(map.value);
});

function initMap() {
    const map = L.map('map').setView([48.862541, 2.336021], 13);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors'
    }).addTo(map);

    return map;
}

watch(
    () => props.polylines,
    (polylines) => {
        console.log("polylines[0]", polylines[0]);
        map.value.setView(polylines[0], 15);
        L.polyline(props.polylines).addTo(map.value);
    }
);


</script>

<template>
    <div class="card">
        <div id="map"></div>
    </div>
</template>

<style lang="css" scoped>
.card {
    flex-grow: 2;
}

#map { 
    height: 100%; 
}
</style>
