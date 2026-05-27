<script setup lang="ts">
useHead({
  title: 'Straco — For the long run only',
})

const slides = [
  {
    image: '/images/Foto-1.jpg',
    quote:
      'Egestas libero orci dis arcu aliquam est consectetur ipsum amet. Ut diam amet dignissim orci consectetur nibh ornare.',
    author: 'First name Last name',
    function: 'Function',
    link: { label: 'Link to page', href: '#' },
  },
  {
    image: '/images/Foto-2.jpg',
    quote:
      'Consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    author: 'First name Last name',
    function: 'Function',
    link: { label: 'Link to page', href: '#' },
  },
  {
    image: '/images/Foto-4.jpg',
    quote:
      'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium totam rem aperiam.',
    author: 'First name Last name',
    function: 'Function',
    link: { label: 'Link to page', href: '#' },
  },
]
</script>

<template>
  <div class="page-shell">
    <AppHeader />
    <main>
      <HeroSplit
        title="For the long run only"
        intro="Straco is a privately owned family office"
      />
      <CascadingSlider :slides="slides" />
      <MissionSection
        eyebrow="Our mission"
        title="Straco is a privately owned family office with a long-term perspective."
        body="We invest across private equity, real estate and selected investments. Our approach is entrepreneurial, hands-on and discreet, working closely with founders and partners. We focus on building and supporting businesses over time."
        cta-label="About Straco"
        cta-href="#about"
      />
    </main>
    <AppFooter />
  </div>
</template>
