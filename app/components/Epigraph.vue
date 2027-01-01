<template>
    <figure class="epigraph">
        <blockquote class="epigraph-body">
            <slot />
        </blockquote>
        <figcaption v-if="author || date" class="epigraph-meta">
            <span v-if="author" class="epigraph-author">{{ author }}</span>
            <span v-if="author && date" class="epigraph-sep" aria-hidden="true">,</span>
            <span v-if="date">{{ date }}</span>
        </figcaption>
    </figure>
</template>

<script setup lang="ts">
interface Props {
    author?: string
    date?: string
}

withDefaults(defineProps<Props>(), {
    author: '',
    date: '',
})
</script>

<style scoped>
/* Пол-экрана, прижато вправо. Ширина считается от контейнера статьи,
   поэтому на мобильном «половина» превращается в узкую колонку — ниже
   sm гасим прижатие и даём полную ширину. */
.epigraph {
    margin: 2.5rem 0 2.5rem auto;
    width: 50%;
    max-width: 34rem;
    border: none;
    padding: 0;
    text-align: left;
}

.epigraph-body {
    /* Сбрасываем глобальный .prose blockquote (border-left, padding-left,
       курсив) — у эпиграфа своё оформление. */
    border: none;
    padding: 0;
    margin: 0;
    font-family: theme('fontFamily.display');
    font-size: 1.125rem;
    line-height: 1.55;
    font-style: normal;
    color: var(--text);
}

.epigraph-body :deep(p) {
    margin: 0;
}

.epigraph-body :deep(p + p) {
    margin-top: 0.6em;
}

/* Отбивка цитаты: тонкая линия сверху и снизу, без крупных кавычек —
   эпиграф читается как врезка, а не как реплика в тексте. */
.epigraph-body :deep(em) {
    font-style: italic;
}

.epigraph-meta {
    margin-top: 1rem;
    font-size: 0.875rem;
    color: var(--text-faint);
    line-height: 1.4;
}

.epigraph-author {
    color: var(--text-dim);
}

.epigraph-sep {
    margin-right: 0.25rem;
}

@media (max-width: 640px) {
    .epigraph {
        width: 100%;
        max-width: none;
        margin-left: 0;
        /* На мобильном врезка во всю ширину, но с отступом только слева —
           так она читается как эпиграф, а не как обычный абзац. */
        padding-left: 40px;
    }
}
</style>
