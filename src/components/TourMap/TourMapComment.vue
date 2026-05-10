<script setup lang="ts">

const props = defineProps({
    name: {
        type: String,
        required: true
    },
    comment: {
        type: String,
        required: true
    }
});

</script>

<template>
    <div class="card">
        <div class="card-title">{{ props.name }}</div>
        <div class="card-comment">{{ props.comment }}</div>
    </div>
</template>

<style lang="css" scoped>
.card-title {
    font-size: x-large;
    font-weight: bold;
}

.card-comment {
    font-size: 1rem;
    font-weight: 400;
}
</style>