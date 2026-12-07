<script setup lang="ts">
import { application } from '~/data/application'
</script>

<template>
  <p
    role="alert"
    class="mb-6 rounded-lg bg-red-700 text-white px-5 py-4 text-xl md:text-2xl font-bold text-center shadow-lg ring-4 ring-red-300"
  >
    ⚠ Objections must be raised by {{ application.objectionDeadline }}
  </p>
</template>
