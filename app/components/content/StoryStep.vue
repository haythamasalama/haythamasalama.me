<script setup lang="ts">
  /**
   * One step of a story: a few paragraphs beside a tall clip or picture, with the
   * two sides swapped by `flip`. On phones the picture follows the text. With a
   * `poster`, `src` is a clip; without one, it is a picture.
   */
  const { src, poster, alt, caption, width, height, flip = false } = defineProps<{
    src: string;
    poster?: string;
    alt: string;
    caption: string;
    width: number;
    height: number;
    flip?: boolean;
  }>();
</script>

<template>
  <section class="my-20 grid items-center gap-9 md:my-28 md:grid-cols-[minmax(0,1fr)_minmax(0,420px)] md:gap-14" :class="flip && 'md:grid-cols-[minmax(0,420px)_minmax(0,1fr)]'">
    <div class="min-w-0 [&_h2]:mt-0 [&_h2]:mb-5 [&_h2]:text-2xl [&_h2]:leading-tight [&_h2]:text-balance md:[&_h2]:text-[28px]" :class="flip && 'md:order-2'">
      <slot />
    </div>
    <ProjectVideo
      v-if="poster"
      class="my-0!"
      :src="src"
      :poster="poster"
      :alt="alt"
      :width="width"
      :height="height"
    >
      {{ caption }}
    </ProjectVideo>
    <ProjectShot
      v-else
      class="my-0!"
      single
      :src="src"
      :alt="alt"
      :width="width"
      :height="height"
    >
      {{ caption }}
    </ProjectShot>
  </section>
</template>
