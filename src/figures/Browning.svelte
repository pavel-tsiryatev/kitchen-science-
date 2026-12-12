<script>
  let { kind, stage } = $props();
  const syrup = ['#faeabb','#e79723','#89330e'];
  const crust = ['#f5d399','#cf843b','#984019'];
</script>

{#if kind === 'maillard'}
  {#each [55,160,265] as x,i}
    <g transform="translate({x} 0)">
      {#if stage < 2}
        <path d="M-38 18 q12 -13 26 0 t26 0 t26 0 M0 18 V30" stroke="#97dfcd" stroke-width="4" fill="none" />
        <circle cy="32" r="7" fill="#97dfcd" />
        {#if stage === 1}<path d="M0 39 V52" stroke="white" stroke-width="3"/>{/if}
        <path transform="translate({stage ? 0 : (i-1)*12} {stage ? 65 : 75})" d="M0 -14 L13 -7 V7 L0 14 L-13 7 V-7Z" stroke="#ffdfa1" stroke-width="2" fill="#c37829" />
      {:else}
        <path d="M-10 85 c-28 -28 26 -31 2 -63 M13 75 c-14 -18 13 -25 6 -38" fill="none" stroke="#ffdfa1" stroke-width="3" />
        <circle cx="27" cy="21" r="4" fill="#f3bd76" />
      {/if}
    </g>
  {/each}
  <path d="M12 146 Q8 94 52 100 Q85 89 125 100 Q155 88 196 98 Q239 86 264 100 Q310 95 308 146 L303 158 H17Z" fill="#f2d69f" />
  <path d="M13 131 Q8 94 52 100 Q85 89 125 100 Q155 88 196 98 Q239 86 264 100 Q310 95 307 131 Q160 109 13 131" fill={crust[stage]} />
  {#each Array(20) as _,i}
    <ellipse cx={24+14*i} cy={131+i*13%21} rx={3+i%5} ry={2+i%4} fill="#b27c47" opacity=".65" />
    <circle cx={26+14*i} cy={104+i*7%12} r={1+i%3} fill="#662405" opacity={.1+stage*.22} />
  {/each}
{:else}
  <path d="M30 54 H290 L278 129 Q274 145 252 145 H68 Q46 145 42 129Z" fill="#9cafac"/>
  <path d="M32 58 H288 L277 119 Q274 134 253 134 H67 Q46 134 43 118Z" fill="#526567"/>
  {#each [0,1] as i}
    <path transform="translate({320*i} 0) scale({i ? -1 : 1} 1)" d="M36 65 H13 V86 H34" stroke="#b3c5bf" stroke-width="7" fill="none" />
  {/each}
  <ellipse cx="160" cy="56" rx="131" ry="43" fill="#243739" stroke="#d7e7dd" stroke-width="4" />
  <ellipse cx="160" cy="61" rx="120" ry="33" fill={syrup[stage]} />
  {#each Array(24) as _,i}
    <circle cx={160+Math.cos(i*2.4)*Math.sqrt(i)*22} cy={61+Math.sin(i*2.4)*Math.sqrt(i)*5} r={2+i%6} stroke="#fff4d5" stroke-opacity=".68" fill="#783408" fill-opacity=".12"/>
  {/each}
  <path d="M67 154 H253" stroke="#ff9058" stroke-width="6" />
{/if}
