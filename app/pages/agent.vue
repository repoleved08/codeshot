<script setup lang="ts">
useSeoMeta({
  title: 'Agent mode · Codeshot',
  description: 'Paste a code snippet, open it in Codeshot, then copy or download a shareable image.',
})

const languages = [
  'JavaScript', 'TypeScript', 'HTML', 'CSS', 'Vue', 'Python', 'Bash', 'JSON',
  'Go', 'Rust', 'Zig', 'Laravel', 'PHP', 'C++', 'Java', 'SQL', 'Ruby',
  'Swift', 'Kotlin', 'YAML', 'Markdown',
]
const code = ref('')
const language = ref('JavaScript')
const fileName = ref('untitled')
const error = ref('')
const isOpening = ref(false)

async function openEditor() {
  if (!code.value.trim()) {
    error.value = 'Paste a code snippet to continue.'
    return
  }

  isOpening.value = true
  error.value = ''
  try {
    sessionStorage.setItem('codeshot:agent-input:v1', JSON.stringify({
      code: code.value,
      language: language.value,
      fileName: fileName.value.trim() || 'untitled',
    }))
    await navigateTo('/')
  } catch {
    error.value = 'Could not hand off this snippet. Check browser storage permissions and try again.'
    isOpening.value = false
  }
}
</script>

<template>
  <main class="agent-page">
    <div class="agent-frame">
      <NuxtLink class="agent-brand" to="/">
        <span class="agent-brand-mark"><span></span><span></span><span></span></span>
        <span>code<span>shot</span></span>
      </NuxtLink>

      <section class="agent-card" aria-labelledby="agent-title">
        <div class="agent-eyebrow"><span></span> A simple handoff for browser agents</div>
        <h1 id="agent-title">Turn pasted code into a shareable image.</h1>
        <p class="agent-intro">Paste the snippet, choose its language, and continue to the editor. From there, use <strong>Copy PNG</strong> or download in PNG, JPEG, or JPG.</p>

        <form class="agent-form" @submit.prevent="openEditor">
          <div class="agent-field-row">
            <label class="agent-field">
              <span>Language</span>
              <select v-model="language" aria-label="Code language">
                <option v-for="item in languages" :key="item" :value="item">{{ item }}</option>
              </select>
            </label>
            <label class="agent-field">
              <span>Image title <small>(optional)</small></span>
              <input v-model="fileName" type="text" maxlength="80" placeholder="untitled">
            </label>
          </div>

          <label class="agent-field">
            <span>Code snippet</span>
            <textarea
              v-model="code"
              required
              rows="15"
              spellcheck="false"
              autocapitalize="off"
              autocomplete="off"
              autocorrect="off"
              placeholder="Paste the code you want to turn into an image…"
              aria-describedby="agent-code-help"
            ></textarea>
          </label>
          <div class="agent-form-meta">
            <span id="agent-code-help">Your snippet stays in this browser tab and is not uploaded.</span>
            <span>{{ code.length.toLocaleString() }} characters</span>
          </div>

          <p v-if="error" class="agent-error" role="alert">{{ error }}</p>
          <div class="agent-submit-row">
            <span class="agent-private-note"><span aria-hidden="true">●</span> No account or server upload</span>
            <UButton type="submit" color="neutral" size="lg" :loading="isOpening" :disabled="!code.trim()">
              Open in editor <span aria-hidden="true">→</span>
            </UButton>
          </div>
        </form>

        <aside class="agent-next-steps" aria-label="Next steps">
          <span><b>1</b> Review the preview</span>
          <span><b>2</b> Choose a look</span>
          <span><b>3</b> Copy PNG or download</span>
        </aside>
      </section>

      <footer class="agent-footer">
        <NuxtLink to="/">Back to Codeshot</NuxtLink>
        <span>Developed &amp; maintained by <a href="https://techxtrasol.com" target="_blank" rel="noreferrer">TechXtraSol</a> · @techxtrasol.com</span>
      </footer>
    </div>
  </main>
</template>

<style>
.agent-page {
  min-height: 100vh;
  padding: 32px 20px 40px;
  color: #292d27;
  background:
    radial-gradient(ellipse at 50% -20%, rgba(206, 219, 184, .58), transparent 52%),
    #f6f7f3;
}
.agent-frame { width: min(760px, 100%); margin: 0 auto; }
.agent-brand { display: inline-flex; align-items: center; gap: 10px; color: #292d27; text-decoration: none; font-size: 18px; font-weight: 750; letter-spacing: -1px; }
.agent-brand > span:last-child > span { color: #777d71; font-weight: 400; }
.agent-brand-mark { width: 25px; height: 25px; display: flex; align-items: center; justify-content: center; gap: 2px; border-radius: 8px; background: #262b24; }
.agent-brand-mark span { width: 2px; border-radius: 2px; background: #c4d27a; }
.agent-brand-mark span:nth-child(1) { height: 7px; }
.agent-brand-mark span:nth-child(2) { height: 13px; }
.agent-brand-mark span:nth-child(3) { height: 9px; }
.agent-card { margin-top: 35px; padding: clamp(24px, 5vw, 48px); border: 1px solid #e0e5d9; border-radius: 22px; background: rgba(255,255,255,.94); box-shadow: 0 26px 80px rgba(45,51,39,.1); }
.agent-eyebrow { display: inline-flex; align-items: center; gap: 9px; padding: 7px 12px; border: 1px solid #e3e8dc; border-radius: 999px; color: #69745a; background: #f7f9f3; font: 10px 'DM Mono', monospace; letter-spacing: .04em; }
.agent-eyebrow > span { width: 7px; height: 7px; border-radius: 50%; background: #9bb178; box-shadow: 0 0 0 4px #9bb17825; }
.agent-card h1 { margin: 22px 0 10px; color: #292d27; font-size: clamp(30px, 5vw, 43px); line-height: 1.1; letter-spacing: -.045em; }
.agent-intro { max-width: 570px; margin: 0; color: #73796c; font-size: 14px; line-height: 1.7; }
.agent-intro strong { color: #49563a; }
.agent-form { display: grid; gap: 20px; margin-top: 30px; }
.agent-field-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.agent-field { display: grid; gap: 8px; color: #454c3e; font-size: 12px; font-weight: 650; }
.agent-field small { color: #92988b; font-size: 11px; font-weight: 400; }
.agent-field select, .agent-field input, .agent-field textarea {
  width: 100%;
  border: 1px solid #dfe4d8;
  border-radius: 10px;
  outline: none;
  color: #30352b;
  background: #fbfcf9;
  font: 13px 'DM Sans', sans-serif;
  transition: border-color .16s, box-shadow .16s, background .16s;
}
.agent-field select, .agent-field input { min-height: 44px; padding: 0 12px; }
.agent-field textarea { min-height: 300px; padding: 15px; resize: vertical; color: #d8e0ce; background: #20241d; font: 13px/1.7 'Iosevka', monospace; tab-size: 2; }
.agent-field textarea::placeholder { color: #858d7b; }
.agent-field :is(select, input, textarea):focus { border-color: #9aaa7c; box-shadow: 0 0 0 3px rgba(153,170,126,.2); }
.agent-form-meta { display: flex; justify-content: space-between; gap: 12px; margin-top: -12px; color: #858b7d; font-size: 10px; }
.agent-error { margin: -5px 0 0; color: #b53d3d; font-size: 12px; }
.agent-submit-row { display: flex; align-items: center; justify-content: space-between; gap: 14px; }
.agent-private-note { color: #777e70; font-size: 11px; }
.agent-private-note span { margin-right: 6px; color: #8eaa6a; font-size: 9px; }
.agent-next-steps { display: flex; flex-wrap: wrap; gap: 10px 20px; margin-top: 27px; padding-top: 21px; border-top: 1px solid #edf0e9; color: #747a6c; font-size: 11px; }
.agent-next-steps span { display: inline-flex; align-items: center; gap: 7px; }
.agent-next-steps b { display: grid; width: 20px; height: 20px; place-items: center; border-radius: 50%; color: #5c6b47; background: #edf2e5; font: 10px 'DM Mono', monospace; }
.agent-footer { display: flex; justify-content: space-between; gap: 12px; margin-top: 22px; color: #858b7d; font-size: 10px; }
.agent-footer a { color: #68794c; text-decoration: none; }
.agent-footer a:hover { text-decoration: underline; }
html.dark .agent-page { color: #e6e8df; background: radial-gradient(ellipse at 50% -20%, rgba(78, 94, 59, .28), transparent 52%), #141711; }
html.dark .agent-brand { color: #eef0e8; }
html.dark .agent-brand > span:last-child > span { color: #a4aa9a; }
html.dark .agent-brand-mark { background: #d6dfc5; }
html.dark .agent-brand-mark span { background: #404b32; }
html.dark .agent-card { border-color: #34392f; background: rgba(29,33,26,.96); box-shadow: 0 26px 80px #0005; }
html.dark .agent-eyebrow { border-color: #394132; color: #c3cbb8; background: #252b20; }
html.dark .agent-card h1 { color: #eff1e9; }
html.dark .agent-intro { color: #a3a997; }
html.dark .agent-intro strong { color: #c1cf9f; }
html.dark .agent-field { color: #d3d8ca; }
html.dark .agent-field small, html.dark .agent-form-meta, html.dark .agent-private-note, html.dark .agent-next-steps { color: #a1a695; }
html.dark .agent-field select, html.dark .agent-field input { border-color: #41483a; color: #e4e8dc; background: #252a22; }
html.dark .agent-next-steps { border-color: #3a4034; }
html.dark .agent-next-steps b { color: #d0dbb9; background: #394631; }
html.dark .agent-footer { color: #a1a695; }
html.dark .agent-footer a { color: #c1cf9f; }
@media (max-width: 600px) {
  .agent-page { padding: 20px 14px 28px; }
  .agent-card { margin-top: 24px; border-radius: 17px; }
  .agent-field-row { grid-template-columns: 1fr; }
  .agent-field textarea { min-height: 240px; }
  .agent-form-meta, .agent-footer { flex-direction: column; }
  .agent-submit-row { align-items: flex-start; flex-direction: column; }
  .agent-next-steps { flex-direction: column; }
}
</style>
