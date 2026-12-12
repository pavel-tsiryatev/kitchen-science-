<script>
  import { navigate } from '../router.js';
  import { models, defaults, fmt, describe } from '../sim/models.js';
  import Plot from '../sim/Plot.svelte';
  import Visual from '../sim/Visual.svelte';

  const prior = history.state?.experiment;
  let index = $state(prior?.index ?? 0);
  let trials = $state(prior?.trials ?? models.map(m=>({ p:defaults(m), saved:null })));
  const model = $derived(models[index]);
  const trial = $derived(trials[index]);
  const p = $derived(trial.p);
  const value = $derived(model.value(p));
  function display(v) {
    if (model.thermal) return 'Центр ≈ '+Math.round(v)+' °C';
    if (model.id==='emulsion') return 'Масло · '+fmt(Math.round(v*10)/10)+' %';
    return v<.2?'Низкий уровень':v<.6?'Средний уровень':'Высокий уровень';
  }
  function article() {
    try { history.replaceState({ ...history.state, experiment:{index,trials:$state.snapshot(trials)} }, ''); } catch {}
    navigate('article',model.article);
  }
</script>

<h1 class="screen-title">Симуляторы</h1>
<select class="field" aria-label="Выберите опыт" bind:value={index}>
  {#each models as m,i}<option value={i}>{i+1}. {m.name}</option>{/each}
</select>
<section class="experiment" data-model={model.id}>
  <header>
    <div class="kicker">{model.thermal?'Модель прогрева':model.id==='emulsion'?'Объёмная доля':'Качественная модель'}</div>
    <strong aria-live="polite">{display(value)}</strong>
  </header>
  <Visual {model} {p} {value}/>
  {#if model.thermal}
    <div class="scale">Холоднее <i></i> Горячее</div>
    <p class="warning">Учебная модель. По расчёту и цвету нельзя судить о безопасности еды. Проверяйте температуру пищевым термометром.</p>
  {:else if model.max===1}
    <p class="warning">Шкала показывает тенденцию. Значения условны и не задают режим приготовления.</p>
  {/if}
  {#each model.controls as c (model.id+c.key)}
    <label>
      <span>{c.label} <b>{fmt(p[c.key])} {c.unit}</b></span>
      <input type="range" aria-label={c.label} aria-valuetext="{fmt(p[c.key])} {c.unit}" min={c.min} max={c.max} step={c.step} bind:value={p[c.key]} />
    </label>
  {/each}
  <div class="actions">
    <button class="btn" onclick={() => trial.saved = {...p}}>{trial.saved?'Обновить опыт':'Зафиксировать опыт'}</button>
    <button class="btn outline" onclick={() => trials[index] = {p:defaults(model),saved:null}}>Сбросить</button>
  </div>
  {#if trial.saved}
    <aside>Было · <b>{display(model.value(trial.saved))}</b>
      <p>{model.controls.map(c=>c.label+' '+fmt(trial.saved[c.key])+' '+c.unit).join(' · ')}</p>
      <button class="link" onclick={() => trial.saved = null}>Убрать сравнение</button>
    </aside>
  {/if}
  <Plot {model} {p} saved={trial.saved}/>
  <p>{describe(model,p)}</p>
  <aside><b>Попробуйте</b><p>{model.tip}</p></aside>
  <details><summary>Как устроена модель</summary><p>{model.note}</p></details>
  <button class="btn outline full" onclick={article}>Статья и источники →</button>
</section>
<style>
  header { display:grid; gap:4px; margin:18px 0 12px }
  strong { font:700 1.48rem/1.2 var(--serif) }
  label { display:block; margin-top:6px; font-size:.94rem }
  label span,.actions,.scale { display:flex; gap:8px; justify-content:space-between; align-items:center }
  .actions { flex-wrap:wrap }
  .actions button { flex:auto }
  b { color:var(--secondary); font-variant-numeric:tabular-nums }
  label b { white-space:nowrap }
  input { display:block; width:100%; height:40px; margin:0; cursor:pointer }
  .scale,.warning { color:var(--text-muted); font-size:.8rem; margin-block:8px 14px }
  i { height:6px; border-radius:6px; flex:1; background:linear-gradient(90deg,#6ac1e7,#72eab0,#e5ea72,#ea946e) }
  aside { padding:14px; margin-top:12px; background:var(--secondary-soft); border-radius:14px; font-size:.92rem }
  aside p { margin:4px 0 0 }
  details { margin:15px 0; font-size:.92rem }
  summary { cursor:pointer; padding:12px 0; font-weight:600 }
</style>
