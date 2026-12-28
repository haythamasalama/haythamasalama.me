<script setup lang="ts">
  const route = useRoute();

  const { data: article } = await useAsyncData(`article:${route.path}`, () =>
    queryCollection('articles').path(route.path).first()
  );

  if (!article.value) {
    throw createError({ statusCode: 404, statusMessage: 'Article not found', fatal: true });
  }

  const { data: more } = await useAsyncData(`article-more:${route.path}`, () =>
    queryCollection('articles')
      .where('path', '<>', route.path)
      .select('path', 'title', 'date', 'icon')
      .order('date', 'DESC')
      .limit(3)
      .all()
  );

  const { site } = useAppConfig();

  usePageSeo({
    title: article.value.title,
    description: article.value.description,
    type: 'article',
    eyebrow: `Article · ${article.value.category}`,
    entity: {
      '@type': 'BlogPosting',
      'headline': article.value.title,
      'description': article.value.description,
      'datePublished': article.value.date,
      'articleSection': article.value.category,
      'url': `${site.url}${route.path}`,
      'image': `${site.url}${article.value.cover?.src ?? '/og.png'}`,
      'author': { '@id': useSchemaIds().person }
    }
  });

  useSeoMeta({
    articlePublishedTime: article.value.date,
    articleAuthor: [site.name],
    articleSection: article.value.category
  });
</script>

<template>
  <article v-if="article" :class="!article.cover && 'max-w-[720px]'">
    <!-- With a cover, the title sits in the empty corner of the picture; on phones it stays above it. -->
    <header v-if="article.cover" class="pt-10 md:pt-12">
      <NuxtLink to="/articles" class="go link-muted -ml-0.5 inline-flex min-h-11 items-center text-sm">
        <span class="mr-1.5" aria-hidden="true">←</span> Blog
      </NuxtLink>
      <div class="relative mt-3 flex flex-col gap-7 md:mt-4 md:block">
        <div class="md:absolute md:top-10 md:left-10 md:w-[47%]">
          <h1 class="text-[32px] leading-[1.12] font-semibold tracking-[-0.025em] text-balance md:text-[38px] md:text-white">
            {{ article.title }}
          </h1>
          <p v-if="article.subtitle" class="mt-4 font-serif text-[21px] leading-[1.3] text-soft italic md:max-w-[340px] md:text-[22px] md:text-white/85">
            {{ article.subtitle }}
          </p>
        </div>
        <img
          :src="article.cover.src"
          :alt="article.cover.alt"
          :width="article.cover.width"
          :height="article.cover.height"
          fetchpriority="high"
          class="block h-auto w-full rounded-2xl"
        >
      </div>
      <p class="mt-5 flex flex-wrap gap-x-3.5 gap-y-1 font-mono text-xs text-faint">
        <span>{{ site.name }}</span>
        <time :datetime="article.date">{{ formatDate(article.date) }}</time>
        <span>{{ article.category }}</span>
        <span>{{ article.readingTime }}</span>
      </p>
    </header>

    <header v-else class="pt-16 md:pt-[72px]">
      <NuxtLink to="/articles" class="go link-muted -ml-0.5 inline-flex min-h-11 items-center text-sm">
        <span class="mr-1.5" aria-hidden="true">←</span> Blog
      </NuxtLink>
      <h1 class="mt-4 text-[28px] leading-tight font-semibold tracking-[-0.02em] text-balance md:text-[32px]">
        {{ article.title }}
      </h1>
      <p class="mt-4 flex flex-wrap gap-x-3.5 gap-y-1 font-mono text-xs text-faint">
        <time :datetime="article.date">{{ formatDate(article.date) }}</time>
        <span>{{ article.category }}</span>
        <span>{{ article.readingTime }}</span>
      </p>
    </header>

    <ProseBody :value="article" :class="article.cover ? 'mt-12 text-[17px]!' : 'mt-10'" />

    <footer v-if="more?.length" class="mt-16 max-w-[720px] border-t border-line pt-8">
      <SectionTitle class="mb-3">
        More writing
      </SectionTitle>
      <div class="flex flex-col">
        <NuxtLink
          v-for="item in more"
          :key="item.path"
          :to="item.path"
          class="-mx-3 flex items-center gap-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-surface"
        >
          <Icon :name="item.icon" class="size-4 shrink-0 text-mark" />
          <span class="flex min-w-0 flex-auto flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
            <span class="text-[15px]">{{ item.title }}</span>
            <time :datetime="item.date" class="font-mono text-xs text-faint">{{ formatMonth(item.date) }}</time>
          </span>
        </NuxtLink>
      </div>
      <GoLink to="/snippets" class="mt-1">
        Code snippets
      </GoLink>
    </footer>
  </article>
</template>
