<template>
  <div class='stars-container' role='img' :aria-label='`${filled} out of ${max} stars`'>
    <div v-for='i in max' :key='i' class='stars-container'>
      <i :class="i <= filled ? 'fas' : 'far'" class='fa-star c-yellowgreen' />
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{ filled: number; max: number }>()
</script>

<style>
.stars-container {
  display: inline;
}

.c-yellowgreen {
  color: yellowgreen
}
</style>
