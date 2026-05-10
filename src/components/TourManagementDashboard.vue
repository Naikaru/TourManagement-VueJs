<script setup lang="ts">
import { onMounted, ref } from 'vue';
import TourManagementDashboardTable from './TourManagementDashboard/TourManagementDashboardTable.vue';
import TourManagementDashboardTitle from './TourManagementDashboard/TourManagementDashboardTitle.vue';
import { type RoundSummary } from '@/services/round-service';
import useRoundApi from '@/services/round-service/api';

const roundApi = useRoundApi();
const rounds = ref<RoundSummary[]>([]);
const loading = ref(true);

async function getData()
{
    // const { status, data} = await roundApi.roundGet();
    await roundApi.roundGet()
        .then((response) => {
            loading.value = false;
            rounds.value = response.data;
        })
        .catch(error => console.log(error))
}

onMounted(async () => {
    console.log("Tour Management Dashboard mounted!")
    getData();
})

</script>

<template>
    <TourManagementDashboardTitle />
    <TourManagementDashboardTable :rounds="rounds" :loading="loading"/>
</template>