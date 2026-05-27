<script setup lang="ts">
useHead({
  title: 'Straco — Active partnerships for long-term growth',
})

const heroNumbers = [
  { value: '25',      label: 'Ongoing\nprojects' },
  { value: '2.000',   label: 'Projects\nin development' },
  { value: '300.000', label: 'm² in\ndevelopment' },
  { value: '1.000',   label: 'm² in\ndevelopment' },
  { value: '12.000',  label: 'm² in\ndevelopment' },
  { value: '30',      label: 'Years of\nexperience' },
]

const cards = [
  {
    title: 'Real estate',
    body: [
      'Projects across multiple European markets, from new build to redevelopment. Our real estate book is patient capital — long holds, controlled growth, partnerships with local operators.',
      'Currently 300.000 m² in development.',
    ],
    href: '#real-estate',
  },
  {
    title: 'Private equity',
    body: [
      'Partnering with ambitious founders and management teams. We combine strategic insight with operational engagement to support sustainable value creation over the long term.',
      'European businesses across stable sectors.',
    ],
    href: '#private-equity',
  },
  {
    title: 'Investments',
    body: [
      'A selective book of entrepreneurial, hands-on and discreet investments. We focus on quality businesses and durable structures, not headline returns.',
      'Built over thirty years of practice.',
    ],
    href: '#investments',
  },
]
</script>

<template>
  <div class="page-shell">
    <AppHeader />
    <main>
      <Hero
      pill-kind="private-equity"
      pill-label="Private equity"
      title="Active partnerships for long-term growth"
      lede="Straco's private equity team partners with ambitious founders and management to support sustainable value creation and long-term growth in European businesses. We combine strategic insight with operational engagement to accelerate development and deliver durable outcomes."
      :columns="[
        {
          eyebrow: 'What we do',
          body: 'Straco’s private equity team partners with ambitious founders and management to support sustainable value creation and long-term growth in European businesses. We combine strategic insight with operational engagement to accelerate development and deliver durable outcomes.',
        },
        {
          eyebrow: 'Investment focus',
          body: 'Straco’s private equity team partners with ambitious founders and management to support sustainable value creation and long-term growth in European businesses. We combine strategic insight with operational engagement to accelerate development and deliver durable outcomes.',
        },
      ]"
      :numbers="heroNumbers"
    />

    <SectionCards
      eyebrow="Our service"
      title="Our activities are organised around three complementary pillars."
      :cards="cards"
    />

      <MissionSection
        eyebrow="Our mission"
        title="Straco is a privately owned family office with a long-term perspective."
        body="We invest across private equity, real estate and selected investments. Our approach is entrepreneurial, hands-on and discreet, working closely with founders and partners. We focus on building and supporting businesses over time."
        cta-label="About Straco"
        cta-href="/"
      />
    </main>
    <AppFooter />
  </div>
</template>
