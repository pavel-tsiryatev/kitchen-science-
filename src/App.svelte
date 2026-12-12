<script>
  import { state } from './store.svelte.js';
  import { navigate } from './router.js';
  import Icon from './components/Icon.svelte';
  import Home from './screens/Home.svelte';
  import Catalog from './screens/Catalog.svelte';
  import Article from './screens/Article.svelte';
  import Simulators from './screens/Simulators.svelte';
  import Atlas from './screens/Atlas.svelte';
  import Tools from './screens/Tools.svelte';
  import Lab from './screens/Lab.svelte';
  import Favorites from './screens/Favorites.svelte';
  import Settings from './screens/Settings.svelte';
  import Glossary from './screens/Glossary.svelte';
  import Tables from './screens/Tables.svelte';
  import Shopping from './screens/Shopping.svelte';
  import UpdateBanner from './components/UpdateBanner.svelte';
  import TimerBar from './components/TimerBar.svelte';
  import Cook from './screens/Cook.svelte';
  import Fridge from './screens/Fridge.svelte';
  import Collection from './screens/Collection.svelte';
  import Menu from './screens/Menu.svelte';
  import MyRecipe from './screens/MyRecipe.svelte';
  import MyRecipeEdit from './screens/MyRecipeEdit.svelte';
  import Onboarding from './components/Onboarding.svelte';
  import { ui } from './ui-state.svelte.js';

  const NAV = [
    ['home', 'home', 'Главная'],
    ['catalog', 'book', 'Библиотека'],
    ['tools', 'flask', 'Лаборатория'],
    ['favorites', 'bookmark', 'Сохранённое'],
  ];
  // Статья подсвечивает «Библиотеку», журнал и тесты — «Лабораторию»
  const shopLeft = $derived(state.shopping.filter(x => !x.done).length);
  const activeNav = $derived({ article: 'catalog', glossary: 'catalog', tables: 'catalog', cook: 'catalog', collection: 'home', fridge: 'home', menu: 'home', lab: 'tools', atlas: 'tools', simulators: 'tools', myrecipe: 'favorites', myedit: 'favorites' }[state.tab] || state.tab);

  function brandKey(e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); navigate('home'); } }
</script>

<header class="app-bar">
  <div class="brand" role="button" tabindex="0" onclick={() => navigate('home')} onkeydown={brandKey}><svg class="ic mark-ic" style="width:30px;height:30px" aria-hidden="true"><use href="#i-flask" /></svg><div><b>Кухня.</b><span class="s">Наука вкуса</span></div></div>
  <div class="bar-actions">
    <button class="icon-btn cart-btn" onclick={() => navigate('shopping')} title="Список покупок" aria-label="Список покупок{shopLeft ? `, осталось ${shopLeft}` : ''}"><Icon name="cart" />{#if shopLeft}{#key shopLeft}<span class="badge">{shopLeft > 99 ? '99+' : shopLeft}</span>{/key}{/if}</button>
    <button class="icon-btn" onclick={() => navigate('settings')} title="Настройки" aria-label="Настройки"><Icon name="sliders" /></button>
  </div>
</header>

<main id="app-Main">
  <UpdateBanner />
  {#key state.tab + (state.tab === 'article' || state.tab === 'myrecipe' ? state.currentArticleId : '') + (state.tab === 'myedit' ? state.editRecipeId : '')}
  <div class="screen-in" data-screen={state.tab}>
  {#if state.tab === 'home'}<Home />
  {:else if state.tab === 'catalog'}<Catalog />
  {:else if state.tab === 'article'}<Article />
  {:else if state.tab === 'simulators'}<Simulators />
  {:else if state.tab === 'atlas'}<Atlas />
  {:else if state.tab === 'tools'}<Tools />
  {:else if state.tab === 'lab'}<Lab />
  {:else if state.tab === 'favorites'}<Favorites />
  {:else if state.tab === 'settings'}<Settings />
  {:else if state.tab === 'glossary'}<Glossary />
  {:else if state.tab === 'tables'}<Tables />
  {:else if state.tab === 'shopping'}<Shopping />
  {:else if state.tab === 'cook'}<Cook />
  {:else if state.tab === 'fridge'}<Fridge />
  {:else if state.tab === 'collection'}<Collection />
  {:else if state.tab === 'menu'}<Menu />
  {:else if state.tab === 'myrecipe'}<MyRecipe />
  {:else if state.tab === 'myedit'}<MyRecipeEdit />
  {/if}
  </div>
  {/key}
</main>

<TimerBar />

{#if ui.onboarding}<Onboarding />{/if}

<nav class="bottom-nav" aria-label="Основная навигация">
  {#each NAV as [tab, icon, label]}
    <button class="nav-item" class:active={activeNav === tab} data-tab={tab} aria-current={activeNav === tab ? 'page' : 'false'} onclick={() => navigate(tab)}><Icon name={icon} /><span>{label}</span></button>
  {/each}
</nav>
