<script setup lang="ts">
import { type RoundSummary } from '@/services/round-service';
import { computed, ref } from 'vue';
import TourManagementDashboardSearch from './TourManagementDashboardSearch.vue';

// Props
const props = defineProps({ 
    rounds: {
        type: Array<RoundSummary>,
        required: true
    },
    loading: {
        type: Boolean,
        required: true
    }
});

// Search Filters & Sorting
const searchValue = ref('');
const sortField = ref('');
const sortOrder = ref(0);

const tableFields = [
    {name: 'name', viewValue: 'Nom de la tournée'},
    {name: 'driver_name', viewValue: 'Chauffeur'},
    {name: 'vehicle_name', viewValue: 'Véhicule'},
    {name: 'duration_s', viewValue: 'Durée'},
    {name: 'distance_m', viewValue: 'Distance'},
]

const filteredRounds = computed(() => {
    let rounds: Array<RoundSummary> = props.rounds;

    // Search Filer
    if (searchValue.value !== '')
        rounds = filterRounds(rounds);

    // Sorting
    if (sortOrder.value !== 0)
        rounds = sortByColumn(rounds, sortField.value, sortOrder.value);

    return rounds;
});

// Helper functions
function filterRounds(rounds: Array<RoundSummary>): Array<RoundSummary> {
    return props.rounds.filter(round => 
        round.name.toLocaleLowerCase().includes(searchValue.value.toLowerCase()));
}

function sortByColumn(list: any[], column: string, order: number): any {
    return (list || []).slice().sort((a, b) => {
        if (a[column] > b[column])
            return (order === 1) ? 1 : -1;
        if (a[column] < b[column])
            return (order === -1) ? 1 : -1;
        return 0;
    });
}

function onFieldClick(field: string) {
    if (field !== sortField.value) {
        sortField.value = field;
        sortOrder.value = 0;    // Reset sort order
    }

    if (sortOrder.value === 0)
        sortOrder.value = 1   // Ascending
    else if (sortOrder.value === 1)
        sortOrder.value = -1; // Descending
    else {
        // Reset : No Sorting
        sortField.value = '';
        sortOrder.value = 0;  
    }
}

</script>

<template>
    <div class="search-filter">
        <TourManagementDashboardSearch v-model="searchValue" />
    </div>

    <table>
        <thead>

            <tr>
                <th v-for="field in tableFields" 
                    :key="field.name"
                    @click="onFieldClick(field.name)">
                    {{ field.viewValue }}
                    <i v-if="sortField == field.name" :class="sortOrder === 1 ? 'pi pi-arrow-down' : 'pi pi-arrow-up'"></i>
                </th>
            </tr>
        </thead>
        <tbody>
            <tr v-for="round in filteredRounds" :key="round.id">
                <!-- <td><a :href="`/round/${round.id}`">{{ round.name }}</a></td> -->
                <td><router-link :to="`/round/${round.id}`">{{ round.name }}</router-link></td>
                <td>{{ round.driver_name }}</td>
                <td>{{ round.vehicle_name }}</td>
                <td>{{ round.duration_s }}</td>
                <td>{{ round.distance_m }}</td>
            </tr>
        </tbody>
    </table>
    <!-- </div>
    <div class="table-loading" v-else-if="loading=true">
        <h1>Récupération des données...</h1>
    </div>
    <div class="table-empty" v-else>
        <h1>Aucune  n'a été récupérée</h1>
    </div> -->
</template>

<style lang="css" scoped>

table {
    margin: 2rem 0;
    border: 1px solid #dddddd;
    border-radius: 8px;
    border-collapse: collapse;
    width: 100%;
}

th {
   font-weight: bold;
   width: 20%;
}

th i {
    margin-left: .5rem;
}

th:hover {
    cursor: pointer;
}

td, th {
  border: 1px solid #dddddd;
  border-left: none;
  border-right: none;
  text-align: left;
  padding: 8px;
}

td {
    background-color: #fff;
}

</style>
