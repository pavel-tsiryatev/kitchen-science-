<script>
  import { state } from '../store.svelte.js';
  import { labGo, navigate } from '../router.js';

  import Icon from './Icon.svelte';
  const icons = { calc: 'flask', trouble: 'warn', compare: 'atom', journal: 'book', quiz: 'check' };
  const ITEMS = [['calc', 'Калькулятор'], ['trouble', 'Ошибки'], ['compare', 'Сравнение'], ['journal', 'Журнал'], ['quiz', 'Тесты']];
  const cur = $derived(state.tab === 'lab' ? state.labTab : state.subTab);
</script>

<h1 class="screen-title">Лаборатория</h1><p class="sub"><button class="link" onclick={() => navigate('simulators')}><Icon name="sliders" /> Симуляторы →</button> <button class="link" onclick={() => navigate('atlas')}><Icon name="atom" /> Атлас процессов →</button></p>
<div class="lab-switch" role="group" aria-label="Разделы лаборатории">
  {#each ITEMS as [k, t]}<button class="pill" class:active={cur === k} aria-pressed={cur === k} onclick={() => labGo(k)}><Icon name={icons[k]} size={20} />{t}</button>{/each}
</div>
