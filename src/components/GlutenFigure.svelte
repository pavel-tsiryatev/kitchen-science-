<script>
  const stages = [
    ['Мука', 'В сухой муке белки ещё не образуют сплошную сеть.'],
    ['Вода', 'Белки впитывают воду, набухают и начинают соединяться.'],
    ['Замес', 'Замес и отдых помогают сформировать упругую сеть. При брожении она удерживает пузырьки газа.'],
  ];
  let stage = $state(0);
</script>

<figure>
  <figcaption>Как тесто удерживает газ</figcaption>
  <svg viewBox="0 0 300 124" aria-hidden="true">
    {#if stage === 2}
      {#each [[50,54,23],[111,86,17],[167,52,29],[246,83,21],[268,24,12]] as [cx,cy,r]}
        <circle {cx} {cy} {r} fill="var(--surface)" stroke="var(--border)" />
      {/each}
    {/if}
    {#each [0,1,2,3,4,5] as n}
      <path d="M-5 0 q25 -17 50 0 t50 0 t50 0 t50 0 t50 0 t60 0"
        transform="translate(0 {10+n*21})" stroke={n%2 ? 'var(--primary)' : 'var(--secondary)'}
        stroke-dasharray={['8 11 4 15','31 10 17 9','none'][stage]} stroke-dashoffset={n*9} />
    {/each}
    {#if stage === 2}
      {#each [22,85,131,208,284] as x}
        <path d="M{x} -4 q-14 16 0 32 t0 32 t0 32 t0 36" stroke="var(--primary)" />
      {/each}
    {/if}
  </svg>
  <div role="group" aria-label="Этапы развития клейковины">
    {#each stages as [title], i}
      <button class="pill" class:active={stage === i} aria-pressed={stage === i}
        onclick={() => stage = i}>{title}</button>
    {/each}
  </div>
  <p aria-live="polite">{stages[stage][1]}</p>
</figure>

<style>
  figure { margin:0 0 24px; padding:16px; background:var(--surface-alt); border-radius:16px }
  figcaption { font:700 1.15rem/1.3 var(--serif) }
  svg { display:block; width:100%; margin:14px 0 }
  path { fill:none; stroke-width:2.5; stroke-linecap:round }
  div { display:flex; flex-wrap:wrap; gap:6px }
  button { flex:1; padding-inline:8px; min-height:44px }
  p { margin:12px 0 0; font-size:.94rem }
</style>
