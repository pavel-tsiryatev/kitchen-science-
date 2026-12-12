<script>
  import { recipePhoto } from '../recipePhotos.js';
  import { dishArt } from '../dishArt.js';
  import DishArt from './DishArt.svelte';

  let { article, banner = false } = $props();
  const tile = $derived(recipePhoto(article.id));
  let failed = $state(false);
  let expanded = $state(false);
</script>

{#snippet picture(frame)}
  <span class="frame" aria-hidden="true">
    <img alt="" src={frame.src} decoding="async" loading={banner ? 'eager' : 'lazy'}
      style:transform={'translate(' + (-25 * frame.x) + '%, ' + (-25 * frame.y) + '%)'}
      onerror={() => failed = true} />
  </span>
{/snippet}

{#if tile && !failed}
  {#if banner}
    <figure>
      <button class="dish-art photo" class:expanded aria-expanded={expanded}
        aria-label={expanded ? 'Свернуть изображение блюда' : 'Показать блюдо целиком'}
        onclick={() => expanded = !expanded}>
        {@render picture(tile)}
        <span class="expand" aria-hidden="true">{expanded ? '−' : '+'}</span>
      </button>
      <figcaption>Вариант подачи · ИИ-иллюстрация</figcaption>
    </figure>
  {:else}
    <span class="dish-art photo thumb">{@render picture(tile)}</span>
  {/if}
{:else if dishArt(article)}
  <DishArt kind={dishArt(article)} size={banner ? 'banner' : 'tile'} />
{/if}

<style>
  figure { margin:0 0 16px }
  figcaption { margin-top:6px; font-size:.76rem; color:var(--text-muted) }
  .photo { display:block; position:relative; isolation:isolate; overflow:hidden; background:var(--surface-alt); border-radius:14px }
  .thumb { width:26%; max-width:110px; aspect-ratio:1; flex:none }
  button.photo { width:100%; aspect-ratio:1.75; border:0; padding:0; cursor:zoom-in }
  button.expanded { aspect-ratio:1; cursor:zoom-out }
  .expand { position:absolute; right:10px; bottom:10px; border-radius:50%; background:#170e08bb; color:white; width:32px; font:22px/32px sans-serif }
  .frame { position:absolute; top:50%; left:0; width:100%; aspect-ratio:1; transform:translateY(-50%); overflow:hidden }
  img { position:absolute; left:0; top:0; display:block; width:400%; max-width:none; height:auto }
</style>
