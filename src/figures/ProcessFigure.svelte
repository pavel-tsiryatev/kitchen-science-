<script>
  import Browning from './Browning.svelte';
  import Structure from './Structure.svelte';
  import Heat from './Heat.svelte';
  let { topic } = $props();
  let stage = $state(0);
  const kind = $derived(topic.id);
</script>

<figure class="process" data-process={kind}>
  <figcaption>{topic.title}</figcaption>
  <div class="drawing">
    {#key stage}
      <svg viewBox="0 0 320 168" role="img" aria-label="{topic.title} — {topic.steps[stage][0]}" stroke-linejoin="round" stroke-linecap="round">
        {#if kind === 'maillard' || kind === 'caramel'}
          <Browning {kind} {stage} />
        {:else if kind === 'heat'}
          <Heat {stage} />
        {:else if ['protein', 'starch', 'droplets', 'gluten'].includes(kind)}
          <Structure {kind} {stage} />
        {/if}
      </svg>
    {/key}
  </div>
  {#if kind === 'heat'}
    <div class="legend"><span>Холоднее</span><i></i><span>Горячее</span></div>
  {/if}
  <div class="stages" role="group" aria-label={topic.title}>
    {#each topic.steps as [name], i}
      <button aria-pressed={i === stage} onclick={() => stage = i}>{name}</button>
    {/each}
  </div>
  <p aria-live="polite">{topic.steps[stage][1]}</p>
  <small>{topic.caption}</small>
</figure>

<style>
  figure { margin:0 0 24px; padding:14px; border-radius:18px; background:var(--surface); border:1px solid var(--border) }
  figcaption { font:700 1.24rem/1.2 var(--serif); text-wrap:balance }
  .drawing { margin:14px 0; border-radius:13px; overflow:hidden; background:radial-gradient(ellipse at 42% 42%,#234948,#122d30) }
  svg { display:block; width:100%; max-height:285px; margin:auto }
  @media (prefers-reduced-motion:no-preference) { svg { animation:reveal .25s ease-out } }
  @keyframes reveal { from { opacity:.55 } }
  .legend { display:flex; gap:9px; font-size:.8rem; align-items:center; margin-bottom:14px }
  .legend i { flex:1; height:7px; border-radius:9px; background:linear-gradient(90deg,#83cbd8,#aad6bf,#f8cb74,#ed6239) }
  .stages { display:flex; flex-wrap:wrap; gap:5px }
  button { flex:1 0 auto; min-height:44px; padding:7px 10px; font-size:.86rem; font-weight:600; color:var(--text); background:var(--surface-alt); border:none; border-radius:12px; cursor:pointer }
  button[aria-pressed=true] { background:var(--secondary); color:var(--surface) }
  p { line-height:1.55; margin:14px 0 }
  small { display:block; padding-top:10px; border-top:1px solid var(--border); color:var(--text-muted); font-size:.84rem; line-height:1.45 }
</style>
