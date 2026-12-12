<script>
  let { kind, stage } = $props();
  const spots = [[44,43],[123,39],[205,49],[281,37],[59,122],[155,119],[254,121]];
  const palette = ['#ffcc7d','#8ce0cd','#f39c83'];
</script>

{#if kind === 'droplets'}
  <rect width="320" height="168" fill="#24637a" />
  {#if stage === 0}
    <path fill="#f2b847" d="M0 0 H320 V47 Q240 40 160 47 T0 47Z"/>
  {:else}
    {#each spots as [x,y],i}
      {@const r = [23,27,19,24,28,30,22][i]}
      <g transform="translate({x} {y})">
        <circle {r} fill="#f2b847" stroke="#ffdc8a" stroke-width="2" />
        <ellipse cx={-r*.32} cy={-r*.37} rx={r*.23} ry={r*.14} fill="#fff2c6" />
        {#if stage === 2}
          {#each Array(12) as _,j}
            <g transform="rotate({30*j}) translate(0 {-r})">
              <path d="M0 0 L-2 9 M0 0 L2 9" stroke="#246052" stroke-width="1.6" />
              <circle cy="-3" r="3.6" fill="#92f4bd" />
            </g>
          {/each}
        {/if}
      </g>
    {/each}
  {/if}
{:else if kind === 'starch'}
  {#each spots as [x,y],i}
    {@const r = [13,24,34][stage] - i%3}
    <g transform="translate({x} {y}) rotate({i*47})">
      <ellipse rx={r} ry={r*.86} stroke="#ffdc99" stroke-width="2" fill="#eab560" fill-opacity={.85-stage*.22} />
      {#each Array(3-stage) as _,j}
        <ellipse cx="-2" rx={r*(.72-.2*j)} ry={r*(.58-.18*j)} stroke="#ffe0a2" fill="none" />
      {/each}
      {#if stage === 2}
        <path d="M-14 3 Q-5 -14 5 3 T25 3 T45 3 T65 3" fill="none" stroke="#abebd7" stroke-width="3" />
      {/if}
    </g>
  {/each}
{:else if kind === 'protein'}
  {#if stage === 2}
    <path d="M37 33 Q61 64 92 42 T154 41 T216 44 T277 40 M58 120 Q83 95 108 119 T156 117 T205 117 T257 122 M156 42 Q133 65 155 79 T156 119"
      fill="none" stroke="#90d5bc" stroke-width="3" />
  {/if}
  {#each spots as [x,y],i}
    <g transform="translate({x} {y}) rotate({stage === 2 ? i*51 : i*27})" fill="none" stroke={palette[i%3]} stroke-width="4">
      {#if stage === 0}
        <path d="M-20 5 C-40 -35 24 -25 16 -1 S-21 25 -11 -8 S40 -8 19 13 S-19 6 -1 -2" />
      {:else if stage === 1}
        <path d="M-31 16 C-22 -13 -1 20 1 -3 S-28 -8 -9 -18 S15 18 32 -10" />
      {:else}
        <path d="M-63 7 Q-48 -19 -32 2 T2 0 T33 3 T64 4"/>
        <path d="M-4 -48 Q21 -30 0 -7 T2 42" />
      {/if}
    </g>
  {/each}
{:else if kind === 'gluten'}
  {#each Array(7) as _,i}
    <path transform="translate(0 {10+25*i})" d="M-5 0 q25 -17 50 0 t50 0 t50 0 t50 0 t50 0 t80 0"
      stroke={palette[i%2]} stroke-width="2.6" fill="none" stroke-dasharray={['8 11 4 15','31 10 17 9','none'][stage]} stroke-dashoffset={i*9} />
  {/each}
  {#if stage === 2}
    {#each [20,85,131,208,292] as x}
      <path d="M{x} -4 q-14 16 0 32 t0 32 t0 32 t0 32 t0 50" fill="none" stroke="#ffcc7d" stroke-width="2.5" />
    {/each}
    {#each [[50,54,23],[111,86,17],[167,52,29],[246,100,21],[268,32,12],[151,131,13],[59,126,17]] as [cx,cy,r]}
      <circle {cx} {cy} {r} stroke="#91d9ce" stroke-width="3" fill="#d2eee2" />
    {/each}
  {/if}
{/if}
