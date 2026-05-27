<script setup lang="ts">
const offices = [
  {
    lines: ['Rijvisschestraat 122', 'B 9052 Ghent', 'Belgium'],
    mapsUrl: 'https://maps.google.com/?q=Rijvisschestraat+122+9052+Ghent',
    mapsLabel: 'Open Ghent office in maps',
  },
  {
    lines: ['Apollolaan 151', '1077 AR Amsterdam', 'The Netherlands'],
    mapsUrl: 'https://maps.google.com/?q=Apollolaan+151+1077+AR+Amsterdam',
    mapsLabel: 'Open Amsterdam office in maps',
  },
]
</script>

<template>
  <footer id="contact" class="site-footer">
    <div class="footer__top">
      <div class="footer__left">
        <div class="footer__heading-block">
          <p class="footer__eyebrow reveal-wipe" style="--reveal-delay: 0ms">Contact us</p>
          <h2 class="footer__title split-lines" data-split-delay="0.1">Let&rsquo;s discover how we can help you</h2>
        </div>

        <div class="addresses">
          <div
            v-for="(office, i) in offices"
            :key="i"
            class="address reveal"
            :style="`--reveal-delay: ${200 + i * 80}ms`"
          >
            <p class="address__text">
              <template v-for="(line, j) in office.lines" :key="j">
                {{ line }}<br v-if="j < office.lines.length - 1" />
              </template>
            </p>
            <a
              :href="office.mapsUrl"
              target="_blank"
              rel="noopener"
              :aria-label="office.mapsLabel"
            >
              <img class="address__icon" :src="useAsset('/icons/explore.svg')" alt="" />
            </a>
          </div>
        </div>
      </div>

      <ContactForm />
    </div>

    <div class="footer__bottom">
      <img class="logo" :src="useAsset('/logo/straco-logo.svg')" alt="Straco" />
      <span class="divider reveal-line" style="--reveal-delay: 100ms" aria-hidden="true" />
      <a href="#" class="reveal" style="--reveal-delay: 200ms">Privacy policy</a>
      <a href="#" class="reveal" style="--reveal-delay: 260ms">Cookies</a>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  background: var(--c-bg-dark);
  color: var(--c-fg-on-dark);
  padding: var(--fluid-footer-y) var(--fluid-outer);
  display: flex;
  flex-direction: column;
  gap: var(--fluid-footer-gap);
}
.footer__top {
  display: grid;
  grid-template-columns: 1fr clamp(320px, calc(280px + 13vw), 613px);
  gap: clamp(48px, calc(28px + 5.4vw), 166px);
  align-items: start;
}
.footer__left {
  display: flex;
  flex-direction: column;
  gap: clamp(32px, calc(24px + 2.4vw), 86px);
}
.footer__heading-block { display: flex; flex-direction: column; gap: 17px; }
.footer__eyebrow {
  font-size: var(--fluid-s);
  line-height: var(--lh-comfy);
  margin: 0;
}
.footer__title {
  font-size: var(--fluid-xl);
  line-height: var(--lh-tight);
  font-weight: var(--weight-regular);
  margin: 0;
  text-transform: uppercase;
  max-width: 18ch;
}
.addresses {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: clamp(32px, calc(20px + 5.4vw), 158px);
  max-width: 678px;
}
.address {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.address__text {
  font-size: var(--fluid-s);
  line-height: var(--lh-comfy);
  color: var(--c-fg-muted-dark);
  margin: 0;
}
.address__icon { width: 24px; height: 24px; }

.footer__bottom {
  display: flex;
  align-items: center;
  gap: clamp(24px, calc(18px + 1.1vw), 62px);
}
.footer__bottom .logo { height: 48px; width: auto; flex: 0 0 auto; }
.footer__bottom .divider {
  flex: 1 1 0;
  height: 1px;
  background: var(--c-fg-muted-dark);
}
.footer__bottom a {
  font-size: var(--fluid-s);
  line-height: var(--lh-comfy);
  position: relative;
}
.footer__bottom a::after {
  content: "";
  position: absolute;
  left: 0;
  bottom: -4px;
  width: 0;
  height: 1px;
  background: var(--c-fg-on-dark);
  transition: width 400ms var(--ease-expo);
}
.footer__bottom a:hover::after { width: 100%; }

@media (max-width: 900px) {
  .footer__top { grid-template-columns: 1fr; }
  .addresses { grid-template-columns: 1fr; }
  .footer__bottom { flex-wrap: wrap; }
}
</style>
