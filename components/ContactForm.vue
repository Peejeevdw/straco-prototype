<script setup lang="ts">
const form = reactive({
  firstName: '',
  lastName: '',
  email: '',
  message: '',
})

const submit = () => {
  // Hook up to a backend / form endpoint later.
  // For now, just log so the dev experience is silent-but-working.
  console.info('[contact form] submitted', { ...form })
}
</script>

<template>
  <form class="form reveal" style="--reveal-delay: 160ms" @submit.prevent="submit">
    <div class="form__fields">
      <div class="form__field">
        <input
          id="first-name"
          v-model="form.firstName"
          name="firstName"
          type="text"
          autocomplete="given-name"
          placeholder=" "
        />
        <label for="first-name">First name</label>
      </div>
      <div class="form__field">
        <input
          id="last-name"
          v-model="form.lastName"
          name="lastName"
          type="text"
          autocomplete="family-name"
          placeholder=" "
        />
        <label for="last-name">Last name</label>
      </div>
      <div class="form__field">
        <input
          id="email"
          v-model="form.email"
          name="email"
          type="email"
          autocomplete="email"
          placeholder=" "
        />
        <label for="email">E-mailadres</label>
      </div>
      <div class="form__field">
        <textarea
          id="message"
          v-model="form.message"
          name="message"
          rows="2"
          placeholder=" "
        />
        <label for="message">Your message</label>
      </div>
    </div>
    <Btn variant="white" type="submit">Submit</Btn>
  </form>
</template>

<style scoped>
.form {
  padding-top: clamp(0px, calc(-30px + 7.8vw), 170px);
  display: flex;
  flex-direction: column;
  gap: 40px;
}
.form > :deep(.btn) { align-self: flex-start; }
.form__fields {
  display: flex;
  flex-direction: column;
  gap: 32px;
}
.form__field {
  position: relative;
  padding-top: 26px;
}
.form__field label {
  position: absolute;
  left: 0;
  top: 26px;
  font-size: var(--fluid-s);
  line-height: var(--lh-comfy);
  color: var(--c-fg-muted-dark);
  pointer-events: none;
  transform-origin: left top;
  transition:
    transform 500ms var(--ease-expo),
    color 300ms ease;
}
.form__field input,
.form__field textarea {
  appearance: none;
  background: transparent;
  border: 0;
  border-bottom: 1px solid var(--c-off-white);
  padding: 0 0 6px;
  font: inherit;
  font-size: var(--fluid-s);
  line-height: var(--lh-comfy);
  color: var(--c-fg-on-dark);
  outline: none;
  width: 100%;
  display: block;
  font-family: inherit;
}
.form__field input::placeholder,
.form__field textarea::placeholder {
  color: transparent;
}
.form__field textarea {
  resize: vertical;
  min-height: 1.6em;
  line-height: var(--lh-comfy);
  padding-bottom: 18px;
}
.form__field:focus-within label,
.form__field:has(input:not(:placeholder-shown)) label,
.form__field:has(textarea:not(:placeholder-shown)) label {
  transform: translateY(-26px) scale(0.78);
  color: var(--c-fg-muted-dark);
}
</style>
