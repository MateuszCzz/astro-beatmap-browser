<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";
import { useAudio } from "../composables/useAudio";

const SHOW_AFTER = 400;

const { isOpen } = useAudio();
const visible = ref(false);

function update() {
    visible.value = window.scrollY > SHOW_AFTER;
}

function scrollToTop() {
    const reduce = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
    ).matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
}

onMounted(() => {
    window.addEventListener("scroll", update, { passive: true });
    update();
});
onBeforeUnmount(() => window.removeEventListener("scroll", update));
</script>

<template>
    <Transition name="to-top">
        <button
            v-if="visible"
            type="button"
            class="to-top icon-btn"
            :class="{ raised: isOpen }"
            aria-label="Back to top"
            @click="scrollToTop"
        >
            <svg class="icon" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6 15l6-6 6 6" />
            </svg>
        </button>
    </Transition>
</template>

<style scoped>
.to-top {
    --size: 3rem;
    --icon: 1.4rem;

    position: fixed;
    right: 1.5rem;
    bottom: 1.5rem;
    z-index: 9;
    box-shadow: 0 4px 14px color-mix(in srgb, black 25%, transparent);

    transition:
        opacity var(--duration-sheet) ease,
        transform var(--duration-sheet) ease,
        bottom var(--duration-sheet) ease-out,
        border-color var(--duration);
}

/* lift above audio player on narrow screens */
@media (max-width: 630px) {
    .to-top.raised {
        bottom: 4rem;
    }
}

.to-top-enter-from,
.to-top-leave-to {
    opacity: 0;
    transform: translateY(0.75rem);
}
</style>
