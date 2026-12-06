<script setup lang="ts">
defineProps<{
  videoId: string
  title: string
}>()
</script>

<template>
  <div>
  <div class="relative w-full overflow-hidden rounded-lg shadow-md" style="padding-top: 56.25%">
    <iframe
      :src="`https://player.vimeo.com/video/${videoId}?dnt=1`"
      :title="title"
      class="absolute inset-0 w-full h-full"
      frameborder="0"
      allow="fullscreen; picture-in-picture"
      allowfullscreen
      loading="lazy"
    />
  </div>
  <p class="text-sm text-slate-500 mt-2">
    Video not playing?
    <a :href="`https://vimeo.com/${videoId}`" target="_blank" rel="noopener noreferrer" class="text-amber-600 underline">Watch it on Vimeo</a>.
  </p>
  </div>
</template>
