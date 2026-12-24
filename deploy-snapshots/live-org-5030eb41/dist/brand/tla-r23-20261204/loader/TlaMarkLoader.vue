<template>
  <div
    v-if="visible"
    class="tla-mark-loader"
    :class="{
      'tla-mark-loader--overlay': overlay,
      'tla-mark-loader--reduced': reducedMotion,
      'tla-mark-loader--fading': fading,
      'tla-mark-loader--loop': mode === 'loop'
    }"
    :style="rootStyle"
    :role="decorative ? undefined : 'status'"
    :aria-live="decorative ? undefined : 'polite'"
    :aria-busy="decorative ? undefined : String(!!active && !fading)"
    :aria-label="decorative ? undefined : label"
    :aria-hidden="decorative ? 'true' : undefined"
  >
    <svg
      class="tla-mark-loader__svg"
      viewBox="0 0 1024 1024"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      aria-hidden="true"
      focusable="false"
      @animationend="onAnimationEnd"
    >
      <g
        id="mark"
        transform="translate(171.8377,28.1039) scale(0.89693431)"
      >
        <g class="tla-shelf">
          <path d="M 225.00 747.50 L 347.50 747.50 L 470.50 844.00 L 330.50 847.50 Z" fill="#1A5F5B"/>
        </g>
        <g class="tla-t">
          <path
            d="M 225.00 747.50 L 225.00 235.50 L 102.50 235.50 L 102.50 136.50 L 469.00 136.50 L 469.00 235.50 L 347.50 235.50 L 347.50 747.50 Z"
            fill="#CEF1F2"
            stroke="#CEF1F2"
            stroke-width="1"
            stroke-linejoin="miter"
            stroke-linecap="square"
            stroke-miterlimit="2.2"
          />
        </g>
        <g class="tla-a">
          <path
            d="M 470.50 334.50 L 605.00 334.50 L 656.00 942.50 L 533.00 942.50 L 525.50 844.00 L 470.50 844.00 Z"
            fill="#CEF1F2"
            stroke="#CEF1F2"
            stroke-width="1"
            stroke-linejoin="miter"
            stroke-linecap="square"
            stroke-miterlimit="2.2"
          />
        </g>
      </g>
    </svg>
    <span v-if="showLabel && !decorative" class="tla-mark-loader__label">{{ label }}</span>
    <span v-else-if="!decorative" class="tla-mark-loader__sr-only">{{ label }}</span>
  </div>
</template>

<script setup>
/**
 * The Landscape Archive — folded T–A loader (round 23, approved 4 December 2026).
 * Drop-in replacement for TlaLetterformLoader.vue. Do not keep both on the same overlay.
 *
 * Default mode is a centred, fixed, full-viewport overlay that plays the 2.2s build
 * once and fades out, so it never sits on top of a headline at 390px.
 * Use mode="loop" and overlay=false for an in-page spinner.
 */
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'

const props = defineProps({
  /** CSS size for the square mark. Overlay default stays modest on a 390px screen. */
  size: {
    type: String,
    default: '112px'
  },
  /** 'once' = intro (2.2s then fade). 'loop' = seamless loader cycle (2.6s). */
  mode: {
    type: String,
    default: 'once',
    validator: (value) => ['once', 'loop'].includes(value)
  },
  label: {
    type: String,
    default: 'Loading'
  },
  showLabel: {
    type: Boolean,
    default: false
  },
  /** Full-viewport centred overlay. Turn off for an inline mark. */
  overlay: {
    type: Boolean,
    default: true
  },
  background: {
    type: String,
    default: '#131313'
  },
  fadeMs: {
    type: Number,
    default: 400
  },
  /** Pause when false (e.g. parent already hidden). */
  active: {
    type: Boolean,
    default: true
  },
  decorative: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['done', 'faded'])

const reducedMotion = ref(false)
const fading = ref(false)
const visible = ref(true)
const ended = ref(false)

const rootStyle = computed(() => ({
  '--tla-mark-size': props.size,
  '--tla-mark-bg': props.background,
  '--tla-mark-fade': `${Math.max(0, Number(props.fadeMs) || 0)}ms`,
  '--tla-mark-once': '2.2s',
  '--tla-mark-loop': '2.6s'
}))

let media = null
let onMediaChange = null
let fadeTimer = 0

function startFade() {
  if (ended.value) return
  ended.value = true
  emit('done')
  fading.value = true
  clearTimeout(fadeTimer)
  fadeTimer = window.setTimeout(() => {
    visible.value = false
    emit('faded')
  }, Math.max(0, Number(props.fadeMs) || 0))
}

function onAnimationEnd(event) {
  // The shelf is the last part to finish. Ignore bubbling from earlier letters.
  const name = event?.animationName || ''
  if (name !== 'tla-shelf') return
  if (props.mode === 'once' && props.overlay && props.active && !reducedMotion.value) {
    startFade()
  }
}

onMounted(() => {
  if (typeof window !== 'undefined' && window.matchMedia) {
    media = window.matchMedia('(prefers-reduced-motion: reduce)')
    reducedMotion.value = media.matches
    onMediaChange = (event) => {
      reducedMotion.value = event.matches
      if (event.matches && props.mode === 'once' && props.overlay && props.active) {
        window.setTimeout(startFade, 600)
      }
    }
    media.addEventListener?.('change', onMediaChange)
    if (reducedMotion.value && props.mode === 'once' && props.overlay && props.active) {
      window.setTimeout(startFade, 600)
    }
  }
})

onBeforeUnmount(() => {
  clearTimeout(fadeTimer)
  if (media && onMediaChange) media.removeEventListener?.('change', onMediaChange)
})

watch(
  () => props.active,
  (active) => {
    if (!active && props.overlay) {
      startFade()
    }
  }
)
</script>

<style scoped>
.tla-mark-loader {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  line-height: 1;
  pointer-events: none;
  user-select: none;
  background: transparent;
}

.tla-mark-loader--overlay {
  position: fixed;
  inset: 0;
  z-index: 80;
  display: grid;
  place-items: center;
  background: var(--tla-mark-bg, #131313);
  opacity: 1;
  transition: opacity var(--tla-mark-fade, 400ms) ease;
}

.tla-mark-loader--overlay.tla-mark-loader--fading {
  opacity: 0;
}

.tla-mark-loader__svg {
  display: block;
  width: min(var(--tla-mark-size, 112px), 28vw, 40vh);
  height: auto;
  aspect-ratio: 1 / 1;
  overflow: visible;
}

.tla-shelf,
.tla-t,
.tla-a {
  transform-box: fill-box;
}

.tla-t {
  transform-origin: 50% 50%;
  animation: tla-t var(--tla-mark-once) cubic-bezier(0.22, 1, 0.36, 1) forwards;
}

.tla-a {
  transform-origin: 50% 100%;
  animation: tla-a var(--tla-mark-once) cubic-bezier(0.22, 1, 0.36, 1) forwards;
}

.tla-shelf {
  transform-origin: 50% 0%;
  animation: tla-shelf var(--tla-mark-once) cubic-bezier(0.22, 1, 0.36, 1) forwards;
}

.tla-mark-loader[data-mode='loop'] .tla-t,
.tla-mark-loader--loop .tla-t {
  animation: tla-t-loop var(--tla-mark-loop) cubic-bezier(0.22, 1, 0.36, 1) infinite;
}
.tla-mark-loader[data-mode='loop'] .tla-a,
.tla-mark-loader--loop .tla-a {
  animation: tla-a-loop var(--tla-mark-loop) cubic-bezier(0.22, 1, 0.36, 1) infinite;
}
.tla-mark-loader[data-mode='loop'] .tla-shelf,
.tla-mark-loader--loop .tla-shelf {
  animation: tla-shelf-loop var(--tla-mark-loop) cubic-bezier(0.22, 1, 0.36, 1) infinite;
}

@keyframes tla-t {
  0% { opacity: 0; transform: translateY(-4%); }
  29.55% { opacity: 1; transform: translateY(0); }
  100% { opacity: 1; transform: translateY(0); }
}
@keyframes tla-a {
  0%, 18.18% { opacity: 0; transform: translateY(8%); }
  52.27% { opacity: 1; transform: translateY(0); }
  100% { opacity: 1; transform: translateY(0); }
}
@keyframes tla-shelf {
  0%, 47.73% { opacity: 0; transform: scaleY(0); }
  81.82% { opacity: 1; transform: scaleY(1); }
  100% { opacity: 1; transform: scaleY(1); }
}
@keyframes tla-t-loop {
  0% { opacity: 0; transform: translateY(-4%); }
  25% { opacity: 1; transform: translateY(0); }
  82.69% { opacity: 1; transform: translateY(0); }
  98.08%, 100% { opacity: 0; transform: translateY(0); }
}
@keyframes tla-a-loop {
  0%, 15.38% { opacity: 0; transform: translateY(8%); }
  44.23% { opacity: 1; transform: translateY(0); }
  82.69% { opacity: 1; transform: translateY(0); }
  98.08%, 100% { opacity: 0; transform: translateY(0); }
}
@keyframes tla-shelf-loop {
  0%, 40.38% { opacity: 0; transform: scaleY(0); }
  69.23% { opacity: 1; transform: scaleY(1); }
  82.69% { opacity: 1; transform: scaleY(1); }
  98.08%, 100% { opacity: 0; transform: scaleY(1); }
}

.tla-mark-loader--reduced .tla-t,
.tla-mark-loader--reduced .tla-a,
.tla-mark-loader--reduced .tla-shelf {
  animation: none !important;
  opacity: 1 !important;
  transform: none !important;
}

.tla-mark-loader__label {
  font-size: 0.62rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  font-weight: 500;
  color: rgba(206, 241, 242, 0.72);
}

.tla-mark-loader__sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

@media (prefers-reduced-motion: reduce) {
  .tla-t,
  .tla-a,
  .tla-shelf {
    animation: none !important;
    opacity: 1 !important;
    transform: none !important;
  }
}
</style>
