import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
// =================================================
// SCROLL Y + SCROLL REVEAL (composable)
// =================================================
export function useScrollEffects() {
  const scrollY = ref(0)
  // true when the page is scrolled 200px or more
  const isScrolled = computed(() => scrollY.value >= 200)
  const updateScroll = () => {
    scrollY.value = Math.round(window.scrollY)
  }
  let observer = null
  onMounted(() => {
    updateScroll()
    window.addEventListener('scroll', updateScroll, { passive: true })
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-show')
            observer.unobserve(entry.target) // animate only once
          }
        })
      },
      { threshold: 0.15 }
    )
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
  })
  onBeforeUnmount(() => {
    window.removeEventListener('scroll', updateScroll)
    if (observer) observer.disconnect()
  })
  return { scrollY, isScrolled }
}