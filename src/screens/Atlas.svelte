<script>
  import { FIGURES, ARTICLES } from '../data/index.js';
  import Figure from '../components/Figure.svelte';
  import Icon from '../components/Icon.svelte';
  import { navigate } from '../router.js';

  let current = $state(Math.max(0, FIGURES.findIndex(f => f.id === history.state?.figure)));
  const topic = $derived(FIGURES[current]);
  const related = $derived(ARTICLES.filter(a => a.figures?.includes(topic.id)));

  function select(index) {
    current = (index + FIGURES.length) % FIGURES.length;
    try { history.replaceState({ ...history.state, figure: topic.id }, ''); } catch {}
  }
</script>

<h1 class="screen-title">Атлас процессов</h1>
<p class="sub">Выберите схему или листайте стрелками.</p>
<div class="selector">
  <button class="icon-btn" aria-label="Предыдущая схема" onclick={() => select(current - 1)}><Icon name="back" /></button>
  <select class="field" aria-label="Научная схема" value={current} onchange={e => select(Number(e.currentTarget.value))}>
    {#each FIGURES as f,i}<option value={i}>{i+1}. {f.title}</option>{/each}
  </select>
  <button class="icon-btn" aria-label="Следующая схема" onclick={() => select(current + 1)}><Icon name="chev" /></button>
</div>
<div class="kicker" aria-live="polite">Схема {current+1} из {FIGURES.length}</div>
{#key topic.id}<Figure id={topic.id} />{/key}
<h3>Статьи и источники</h3>
{#each related as a}
  <button class="row" onclick={() => navigate('article', a.id)}><Icon name="book" /><span>{a.title}</span><span class="go"><Icon name="chev" /></span></button>
{/each}

<style>
  .selector { display:grid; grid-template-columns:44px minmax(0,1fr) 44px; gap:6px; margin-bottom:18px }
  .selector button { padding:0 }
  .kicker { margin-bottom:8px }
  h3 { margin:20px 0 0 }
</style>
