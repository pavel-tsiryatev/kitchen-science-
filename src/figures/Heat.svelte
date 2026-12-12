<script>
  let { stage } = $props();
  // Отдельные идентификаторы для нескольких схем на странице.
  const uid = $props.id();
</script>

{#snippet slice(x, y, w, h, depth, center, suffix)}
  <defs>
    <radialGradient id={uid + suffix}>
      <stop stop-color={center} />
      <stop offset={depth} stop-color={center} />
      <stop offset=".94" stop-color="#f8a557" />
      <stop offset="1" stop-color="#ed6239" />
    </radialGradient>
  </defs>
  <ellipse cx={x} cy={y} rx={w} ry={h} fill={'url(#' + uid + suffix + ')'} stroke="#ffc98a" stroke-width="2" />
  <circle cx={x} cy={y} r="3" fill="#123d49" stroke="white" stroke-width="1.5" />
  {#each [-1,1] as sign}
    <g transform="translate({x} {y+sign*(h+20)}) scale(1 {-sign})" stroke="#ffd19a" stroke-width="2.5" fill="none">
      {#each [-35,0,35] as dx}
        <path transform="translate({dx} 0)" d="M0 0 V15 M-5 10 L0 15 L5 10"/>
      {/each}
    </g>
  {/each}
{/snippet}

{#if stage === 2}
  {@render slice(80,84,66,21,.14,'#f8cb74','thin')}
  {@render slice(240,84,66,52,.35,'#83cbd8','thick')}
{:else}
  {@render slice(160,84,135,54,stage ? .14 : .74,stage ? '#aad6bf' : '#83cbd8','single')}
{/if}
