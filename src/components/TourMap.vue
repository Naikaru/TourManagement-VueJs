<script setup lang="ts">
import { onMounted, ref, type Ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';

import { Button } from 'primevue';

import TourMapComment from './TourMap/TourMapComment.vue';
import TourMapViewMap from './TourMap/TourMapViewMap.vue';

import { decode, type LatLngTuple } from "@googlemaps/polyline-codec";
import useRoundApi from '@/services/round-service/api';

const route = useRoute();
const router = useRouter();
const roundApi = useRoundApi();

const roundName = ref('Name Test');
const roundComment = ref('Lorem Ipsum Lorem Ipsum Lorem Ipsum Lorem Ipsum Lorem Ipsum Lorem Ipsum Lorem Ipsum Lorem Ipsum ');
const polylines: Ref<Array<LatLngTuple>> = ref([]);

onMounted(async() => {
    console.log(`Tour Map LMounted with id ${route.params.id}`);
    await roundApi.roundIdGet(`${route.params.id}`)
        .then((response) => {
            roundName.value = response.data.name;
            roundComment.value = response.data.comment; 
        })
        .catch(error => console.log(error));

    await roundApi.roundIdTrackGet(`${route.params.id}`)
        .then((response) => polylines.value = decode(response.data, 6))
        .catch(error => console.log(error));


});

const goBack = function() {
    window.history.length > 1 ? router.go(-1) : router.push('/');
}
</script>

<template>
    <div class="return-to-dashboard">
        <Button 
            label="Retour à la liste" 
            icon="pi pi-arrow-left" 
            variant="text"
            @click="goBack()" 
        />
    </div>
        
    <TourMapComment :name="roundName" :comment="roundComment"/>
    <TourMapViewMap :polylines="polylines"/>
</template>

<style lang="css" scoped>

.card {
    margin: 1rem 0;
    padding: 2rem;
    border: 1px solid #dddddd;
    border-radius: 8px;
    width: 100%;
    background-color: #fff;
}

</style>