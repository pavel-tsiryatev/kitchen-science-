<script>
  import { ARTICLES, GLOSSARY, COLLECTIONS } from '../data/index.js';
  import { state } from '../store.svelte.js';
  import { navigate, goSearch, labGo } from '../router.js';
  import { readMin } from '../utils.js';
  import Icon from '../components/Icon.svelte';
  import ArticleCards from '../components/ArticleCards.svelte';

  import { features, photoFor } from '../features.js';

  const total = ARTICLES.length;
  const featured = features.filter(f => ARTICLES.some(a => a.id === f.id));
  const lead = $derived(featured.find(f => !state.readIds.includes(f.id)) || featured[0]);
  const cover = $derived(ARTICLES.find(a => a.id === lead.id));
  const suggestions = $derived(featured.filter(f => f !== lead && !state.readIds.includes(f.id)));
  const readCount = $derived(state.readIds.length);
  const pct = $derived(Math.round(readCount / total * 100));
  const nextArt = $derived(ARTICLES.find(a => !state.readIds.includes(a.id)) || ARTICLES[0]);
  const rec = $derived((state.recentIds || []).map(id => ARTICLES.find(a => a.id === id)).filter(Boolean).slice(0, 3));

  const DIRS = [
    ['E', 'Химия вкуса', 'Рецепторы, аромат, баланс', 'atom', 't-chem'],
    ['G', 'Физика приготовления', 'Тепло, влага, посуда', 'therm', 't-phys'],
    ['TECH', 'Кулинарные техники', 'Тесто, десерты, мясо, соусы', 'hat', 't-tech'],
    ['H', 'Эксперименты', 'Проверь теорию сам', 'flask', 't-exp'],
  ];
  const ROWS = [
    ['flask', 'Калькуляторы', 'Порции и проценты пекаря', 'calc'],
    ['warn', 'Диагностика ошибок', 'Что пошло не так?', 'trouble'],
    ['book', 'Журнал экспериментов', 'Результаты и наблюдения', 'journal'],
  ];
</script>

<button class="searchbar" onclick={goSearch}><Icon name="search" size={20} />Поиск по материалам</button>
<section class="cover" aria-label="Обложка исследования">
  <img src={photoFor(lead.id)} alt="" />
  <div class="cover-body">
    <span class="mark">{lead.tag} · {readMin(cover)} мин</span>
    <h2>{lead.title}</h2>
    <button class="btn" onclick={() => navigate('article', cover.id)}>Читать <Icon name="chev" size={16} /></button>
  </div>
</section>
<div class="shortcuts">
  <button onclick={() => navigate('fridge')} aria-label="Что приготовить из того, что есть"><Icon name="pan" />Что приготовить?</button>
  <button onclick={() => navigate('menu')}><Icon name="clock" />Меню на неделю</button>
  <button onclick={() => { state.calcMode = 'portions'; labGo('calc'); }}><Icon name="flask" />Расчёт порций</button>
</div>

{#if rec.length || readCount}
  <div class="eyebrow"><h3>Продолжить обучение</h3><span class="mono-s">{readCount} из {total}</span></div>
  <div class="progress-bar"><div class="progress-fill" style="width:{pct}%"></div></div>
  {#if readCount < total}
    <ArticleCards list={[rec.find(a => !state.readIds.includes(a.id)) || nextArt]} />
  {:else}
    <p>Все статьи прочитаны</p>
  {/if}
{/if}
<div class="eyebrow"><h3>Направления</h3><button class="link" onclick={() => navigate('catalog', 'ALL')}>Все темы</button></div>
<div class="dirs">
  {#each DIRS as [k, t, d, i, c]}
    <button class="dir {c}" onclick={() => navigate('catalog', k)}><Icon name={i} /><b>{t}</b><span>{d}</span></button>
  {/each}
  <button class="dir t-dish wide" onclick={() => navigate('catalog', 'I')}><Icon name="pan" /><b>Популярные блюда</b><span>Сырники, картошка, паста — рецепт и почему он работает</span></button>
  <button class="dir t-skill wide" onclick={() => navigate('catalog', 'J')}><Icon name="therm" /><b>Базовые навыки</b><span>Сковорода, соль, нож, соусы, духовка, термометр</span></button>
  <button class="dir t-jar wide" onclick={() => navigate('catalog', 'K')}><Icon name="jar" /><b>Домашние заготовки</b><span>Квашеная капуста, огурцы, маринады, варенье — безопасно</span></button>
</div>
<div class="eyebrow"><h3>Подборки</h3></div>
<div class="cols">
  {#each COLLECTIONS as c (c.id)}
    <button class="col-card" onclick={() => navigate('collection', c.id)}><b>{c.title}</b><span>{c.desc}</span><small>{c.ids.length} статей</small></button>
  {/each}
</div>
{#if suggestions.length}
  <div class="eyebrow"><h3>Рекомендуем</h3></div>
  <div class="cols">
    {#each suggestions as item (item.id)}
      <button class="story" onclick={() => navigate('article', item.id)}>
        <img src={photoFor(item.id)} alt="" loading="lazy" />
        <span class="kicker">{item.tag}</span>
        <b>{item.title}</b>
      </button>
    {/each}
  </div>
{/if}
{#if !rec.length && !readCount}
  <div class="eyebrow"><h3>Прочитано</h3><span class="mono-s">{readCount} из {total}</span></div>
  <div class="progress-bar"><div class="progress-fill" style="width:0"></div></div>
{/if}
<div class="eyebrow"><h3>Твоя лаборатория</h3></div>
<div class="list">
  <button class="row" onclick={() => navigate('simulators')}><Icon name="sliders" size={22} /><span><b>Симуляторы</b><small>Меняйте условия и сравнивайте опыты</small></span><span class="go"><Icon name="chev" size={18} /></span></button>
  <button class="row" onclick={() => navigate('atlas')}><Icon name="atom" size={22} /><span><b>Атлас процессов</b><small>Как меняются продукты при приготовлении</small></span><span class="go"><Icon name="chev" size={18} /></span></button>
  {#each ROWS as [i, t, d, k]}
    <button class="row" onclick={() => labGo(k)}><Icon name={i} size={22} /><span><b>{t}</b><small>{d}</small></span><span class="go"><Icon name="chev" size={18} /></span></button>
  {/each}
  <button class="row" onclick={() => { state.searchQuery = ''; state.secFilter = 'I'; state.dishGroup = 'haute'; navigate('catalog'); }}><Icon name="star" size={22} /><span><b>Высокая кухня</b><small>Робюшон, Бокюз, Блюменталь, Адриа и другие: история, наука и домашние версии</small></span><span class="go"><Icon name="chev" size={18} /></span></button>
  <button class="row" onclick={() => navigate('favorites')}><Icon name="pan" size={22} /><span><b>Мои рецепты</b><small>{state.myRecipes.length ? `${state.myRecipes.length} — с пересчётом порций, покупками и меню` : 'Добавьте свои блюда: порции, покупки, меню, таймеры'}</small></span><span class="go"><Icon name="chev" size={18} /></span></button>
  <button class="row" onclick={() => navigate('shopping')}><Icon name="cart" size={22} /><span><b>Список покупок</b><small>{state.shopping.length ? `${state.shopping.filter(x => !x.done).length} продуктов осталось купить` : 'Ингредиенты из рецептов с галочками'}</small></span><span class="go"><Icon name="chev" size={18} /></span></button>
  <button class="row" onclick={() => navigate('tables')}><Icon name="therm" size={22} /><span><b>Справочные таблицы</b><small>Температуры, варка, масло для жарки, сроки хранения, меры и веса, замены</small></span><span class="go"><Icon name="chev" size={18} /></span></button>
  <button class="row" onclick={() => navigate('glossary')}><Icon name="book" size={22} /><span><b>Глоссарий терминов</b><small>{GLOSSARY.length} понятий простыми словами</small></span><span class="go"><Icon name="chev" size={18} /></span></button>
</div>
{#if rec.length}
  <div class="eyebrow"><h3>Недавно открытые</h3></div>
  <ArticleCards list={rec} />
{/if}
