<script>
  import { temperature } from './models.js';
  let { model, p, value } = $props();
  const id = $derived(model.id);
  const ramp = t => `hsl(${196-180*Math.min(1,Math.max(0,(t-5)/95))} 75% 67%)`;
  const at = r => temperature(p.temp,p.time,p.size ?? 44,id==='egg',r);
  const drops = Array.from({length:24},(_,i)=>[21+i%8*39+((i%3)*3),21+Math.floor(i/8)*36]);
</script>

<svg viewBox="0 0 320 114" aria-hidden="true">
  {#if id==='egg'}
    {#each Array(28) as _,i}
      <circle cx="160" cy="57" r={51*(1-i/28)} fill={ramp(at(1-i/28))} />
    {/each}
    <circle cx="160" cy="57" r="26" fill="none" stroke="#1b3738" stroke-dasharray="3 4"/>
    <path d="M92 27 H122 M178 58 H220" stroke="#fff"/>
    <text x="50" y="31">Белок</text><text x="260" y="62">Желток</text>
  {:else if id==='heat'}
    {#each [0,1] as side}
      <g transform="translate({side*320} 0) scale({side ? -1 : 1} 1)">
        {#each Array(70) as _,i}
          <rect x={20+i*2} y="30" width="2.3" height="52" fill={ramp(at(1-i/70))}/>
        {/each}
        <path d="M4 56 H31 M24 49 L31 56 L24 63" fill="none" stroke="#fff" stroke-width="2" />
      </g>
    {/each}
    <path d="M160 25 V87" stroke="#102e31" stroke-dasharray="3 4"/>
    <text x="160" y="18">Центр</text>
    <text x="160" y="103">Разрез · {p.size} мм</text>
  {:else if model.thermal}
    {@const h = p.size*1.16}
    <g transform="translate(0 57)">
      {#each Array(40) as _,i}
        {@const r=1-i/40}
        <rect x="22" y={-h*r/2} width="276" height={h*r} rx={Math.min(7,h*r/2)} fill={ramp(at(r))}/>
      {/each}
      <path d="M24 0 H296" stroke="#152f30" stroke-dasharray="4 5"/>
      <circle cx="160" r="3" fill="#192d30" stroke="white"/>
    </g>
  {:else if id==='emulsion'}
    {#each drops as [x,y],i}
      {@const radius = Math.sqrt(value/100)*17}
      {#if radius}
        <g transform="translate({x} {y})">
          <circle r={radius} fill="#ffc55e" stroke="#ffe2a1"/>
          {#each Array(Math.round(12*p.lec/5)) as _,j}
            <circle cx={radius*Math.cos(j*2.4)} cy={radius*Math.sin(j*2.4)} r="1.85" fill="#65f4bb" stroke="#184747" stroke-width=".6"/>
          {/each}
        </g>
      {/if}
    {/each}
  {:else if id==='dough'}
    {#each Array(7) as _,i}
      <path d="M-5 {10+i*16} q20 -13 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t50 0"
        stroke={i%2?'#ffcd7b':'#98ddc4'} stroke-dasharray="{4+value*60} {18-17*value}" stroke-dashoffset={i*12} stroke-width="2.6" fill="none"/>
    {/each}
    {#each Array(Math.round(value*11)) as _,i}
      <path d="M{16+((i*97)%290)} 0 q-12 14 0 28 t0 28 t0 28 t0 32" fill="none" stroke="#fdd897" stroke-width="2"/>
    {/each}
  {:else if id==='caramel'}
    <ellipse cx="145" cy="60" rx="114" ry="48" stroke="#b0bfb7" stroke-width="7" fill="#142b30"/>
    <path d="M262 57 H316" stroke="#b0bfb7" stroke-width="13"/>
    <ellipse cx="145" cy="60" rx="107" ry="41" fill={'hsl('+(48-30*value)+' 88% '+(88-67*value)+'%)'}/>
    {#each Array(25) as _,i}
      <circle cx={145+Math.cos(i*2.4)*Math.sqrt(i)*19} cy={60+Math.sin(i*2.4)*Math.sqrt(i)*7}
        r={2+i%5} stroke="#fff3cd" fill="#562412" fill-opacity=".09" opacity={.28+value*.65}/>
    {/each}
  {:else}
    <rect x="23" y="28" width="274" height="73" rx="17" fill="#eac88c"/>
    <rect x="23" y="16" width="274" height="55" rx="17" fill={'hsl('+(40-24*value)+' 67% '+(79-59*value)+'%)'}/>
    {#each Array(42) as _,i}
      <ellipse cx={36+i*53%246} cy={24+i*29%39} rx={2+i%5} ry={2+i%3} fill="#45230d" opacity={value*.75}/>
    {/each}
    {#each Array(16) as _,i}
      <ellipse cx={35+i*16} cy={82+i%3*3} rx={3+i%4} ry={3+i%3} fill="#996034" opacity=".6"/>
    {/each}
  {/if}
</svg>

<style>
  svg { width:100%; display:block; max-height:172px; border-radius:14px; background:radial-gradient(ellipse,#275656,#102e31) }
  text { font:600 13px system-ui; fill:white; text-anchor:middle }
</style>
