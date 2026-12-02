<script setup>

import { ref } from 'vue';
import { DialogBox } from '@cnamts/synapse'
const open = ref(true);
</script>

<template>
  <div>
    <v-btn @click="open = !open">Open Dialog</v-btn>
    <DialogBox v-model="open">
      lorm-ipsum
    </DialogBox>
  </div>
</template>
