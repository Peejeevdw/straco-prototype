import gsap from 'gsap'
import { CustomEase } from 'gsap/CustomEase'

export default defineNuxtPlugin(() => {
  gsap.registerPlugin(CustomEase)
  CustomEase.create('osmo', '0.625, 0.05, 0, 1')
})
