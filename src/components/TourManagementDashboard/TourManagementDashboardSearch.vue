<script setup lang="ts">
import { InputText } from 'primevue';
import IconField from 'primevue/iconfield';
import InputIcon from 'primevue/inputicon';

const searchValue = defineModel<string>()

</script>

<template>
    <div class="search-bar">
        <IconField>
            <InputIcon class="pi pi-search" />
            <InputText v-model="searchValue" placeholder="Recherche de tournée, chauffeur, véhicule..." style="width: 100%;"/>
        </IconField>
    </div>
</template>

<style lang="css" scoped>
.search-bar
{
    padding: 1rem;
    border: 1px solid #cbd5e1;
    border-radius: 8px;
    background-color: #fff;
}
</style>