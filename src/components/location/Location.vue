<template>
  <div class="fixed inset-0 z-40 bg-slate-100">
    <!-- Full-screen map -->
    <div ref="mapEl" class="absolute inset-0 z-0"></div>

    <!-- Error toast -->
    <transition name="fade">
      <div
        v-if="error"
        class="absolute left-1/2 top-4 z-[1000] -translate-x-1/2 rounded-full bg-red-600 px-4 py-2 text-sm font-medium text-white shadow-lg"
      >
        {{ error }}
      </div>
    </transition>

    <!-- Info card -->
    <div
      class="absolute left-4 right-4 top-4 z-[1000] overflow-hidden rounded-2xl bg-white/90 shadow-xl ring-1 ring-sky-900/10 backdrop-blur sm:right-auto sm:w-80"
    >
      <div class="flex items-center gap-3 bg-gradient-to-r from-sky-600 to-cyan-500 px-4 py-3 text-white">
        <button
          type="button"
          title="Back"
          class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/20 hover:bg-white/30"
          @click="goBack"
        >
          <svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2.5">
            <path d="M15 18l-6-6 6-6" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </button>
        <span class="flex h-9 w-9 items-center justify-center rounded-full bg-white/20">
          <svg viewBox="0 0 24 24" class="h-5 w-5" fill="currentColor">
            <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
          </svg>
        </span>
        <div>
          <p class="text-xs uppercase tracking-wide text-sky-100">Selected point</p>
          <p class="text-sm font-semibold">Your map location</p>
        </div>
      </div>

      <div class="space-y-3 p-4 text-sm text-slate-700">
        <div class="grid grid-cols-2 gap-2">
          <div class="rounded-xl bg-sky-50 px-3 py-2">
            <p class="text-[11px] uppercase tracking-wide text-sky-600">Latitude</p>
            <p class="font-semibold text-slate-800">{{ lat }}</p>
          </div>
          <div class="rounded-xl bg-sky-50 px-3 py-2">
            <p class="text-[11px] uppercase tracking-wide text-sky-600">Longitude</p>
            <p class="font-semibold text-slate-800">{{ lng }}</p>
          </div>
        </div>

        <p v-if="address" class="leading-snug text-slate-600">{{ address }}</p>
        <p v-else class="text-slate-400">Finding address…</p>

        <p v-if="capturedAt" class="flex items-center gap-1.5 text-xs text-slate-500">
          <svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7v5l3 2" stroke-linecap="round" />
          </svg>
          {{ capturedAt }}
        </p>

        <p class="text-xs text-slate-400">Tap the map or drag the pin to change the point.</p>
      </div>
    </div>

    <!-- QR card -->
    <div
      v-if="qrImage"
      class="absolute bottom-4 right-4 z-[1000] w-52 rounded-2xl bg-white/90 p-4 text-center shadow-xl ring-1 ring-sky-900/10 backdrop-blur"
    >
      <img :src="qrImage" alt="QR code for the selected location" class="mx-auto h-40 w-40 rounded-lg" />
      <p class="mt-2 text-xs text-slate-500">Scan to open in Google Maps</p>
      <button
        type="button"
        class="mt-3 w-full rounded-xl bg-gradient-to-r from-sky-600 to-cyan-500 px-4 py-2 text-sm font-semibold text-white shadow hover:from-sky-700 hover:to-cyan-600"
        @click="downloadQr"
      >
        Download QR
      </button>
    </div>

    <!-- My location button -->
    <button
      type="button"
      title="Use my location"
      class="absolute bottom-4 left-16 z-[1000] flex h-11 w-11 items-center justify-center rounded-full bg-white text-sky-600 shadow-xl ring-1 ring-sky-900/10 hover:bg-sky-50"
      @click="useMyLocation"
    >
      <svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="12" cy="12" r="3" />
        <circle cx="12" cy="12" r="8" />
        <path d="M12 2v3M12 19v3M2 12h3M19 12h3" stroke-linecap="round" />
      </svg>
    </button>
  </div>
</template>

<script>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { useRouter } from 'vue-router'
import L from 'leaflet'
import QRCode from 'qrcode'
import 'leaflet/dist/leaflet.css'

// Fix default marker icons when bundling with Vite/Webpack
import markerIcon from 'leaflet/dist/images/marker-icon.png'
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png'
import markerShadow from 'leaflet/dist/images/marker-shadow.png'

delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
})

export default {
  name: 'MapLocationPicker',
  props: {
    initialLat: { type: Number, default: 11.534884 },
    initialLng: { type: Number, default: 104.82987 },
    zoom: { type: Number, default: 13 },
  },
  emits: ['update:location', 'back'],
  setup(props, { emit }) {
    const router = useRouter()
    const mapEl = ref(null)
    const error = ref('')
    const address = ref('')
    const lat = ref(props.initialLat)
    const lng = ref(props.initialLng)
    const capturedAt = ref('')
    const qrImage = ref('')

    let map = null
    let marker = null
    let errorTimer = null

    const round = (n) => Math.round(n * 1e6) / 1e6

    const showError = (msg) => {
      error.value = msg
      clearTimeout(errorTimer)
      errorTimer = setTimeout(() => (error.value = ''), 4000)
    }

    // QR code that opens the selected point in Google Maps
    const makeQr = async () => {
      const link = `https://www.google.com/maps?q=${lat.value},${lng.value}`
      try {
        qrImage.value = await QRCode.toDataURL(link, {
          width: 300,
          margin: 2,
          color: { dark: '#0c4a6e', light: '#ffffff' },
        })
      } catch (e) {
        qrImage.value = ''
      }
    }

    const downloadQr = () => {
      const a = document.createElement('a')
      a.href = qrImage.value
      a.download = `location-${lat.value}-${lng.value}.png`
      a.click()
    }

    // Popup on the marker showing the point you mapped
    const updatePopup = () => {
      if (!marker) return
      const html =
        `<strong>Selected point</strong><br>${lat.value}, ${lng.value}` +
        (address.value ? `<br>${address.value}` : '') +
        (capturedAt.value ? `<br><small>${capturedAt.value}</small>` : '')
      marker.bindPopup(html).openPopup()
    }

    const reverseGeocode = async () => {
      try {
        const res = await fetch(
          `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat.value}&lon=${lng.value}`
        )
        const data = await res.json()
        address.value = data.display_name || ''
      } catch (e) {
        address.value = ''
      }
      updatePopup()
    }

    const setLocation = (la, ln, { pan = true } = {}) => {
      lat.value = round(la)
      lng.value = round(ln)
      address.value = ''
      if (!marker) {
        marker = L.marker([lat.value, lng.value], { draggable: true }).addTo(map)
        marker.on('dragend', () => {
          const p = marker.getLatLng()
          setLocation(p.lat, p.lng, { pan: false })
        })
      } else {
        marker.setLatLng([lat.value, lng.value])
      }
      if (pan) map.setView([lat.value, lng.value], Math.max(map.getZoom(), 15))
      const now = new Date()
      capturedAt.value = now.toLocaleString()
      updatePopup()
      makeQr()
      emit('update:location', { lat: lat.value, lng: lng.value, date: now.toISOString() })
      reverseGeocode()
    }

    const useMyLocation = () => {
      error.value = ''
      if (!navigator.geolocation) {
        showError('Your browser does not support location.')
        return
      }
      navigator.geolocation.getCurrentPosition(
        (pos) => setLocation(pos.coords.latitude, pos.coords.longitude),
        () => showError('Location permission was denied.')
      )
    }

    // Go back to the previous page
    const goBack = () => {
      emit('back')
      if (window.history.length > 1) router.back()
      else router.push('/')
    }

    onMounted(() => {
      // Zoom buttons go bottom-left so the info card stays clear
      map = L.map(mapEl.value, { zoomControl: false }).setView([lat.value, lng.value], props.zoom)
      L.control.zoom({ position: 'bottomleft' }).addTo(map)
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '&copy; OpenStreetMap contributors',
      }).addTo(map)

      map.on('click', (e) => setLocation(e.latlng.lat, e.latlng.lng, { pan: false }))
      setLocation(lat.value, lng.value, { pan: false })
      useMyLocation() // start at the current location
    })

    onBeforeUnmount(() => {
      clearTimeout(errorTimer)
      if (map) map.remove()
    })

    return {
      mapEl,
      error,
      address,
      lat,
      lng,
      capturedAt,
      qrImage,
      downloadQr,
      useMyLocation,
      goBack,
    }
  },
}
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>