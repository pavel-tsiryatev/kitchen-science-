<script>
  import { curve, fmt } from './models.js';
  let { model, p, saved } = $props();
  const axis = $derived(model.controls.find(c=>c.key===model.axis));
  const line = params => curve(model,params).map((v,i)=>[63+2.28*i,97-80*v/model.max].join(',')).join(' ');
  const point = params => [63+228*(params[axis.key]-axis.min)/(axis.max-axis.min),97-80*model.value(params)/model.max];
  const now = $derived(point(p));
  const before = $derived(saved && point(saved));
</script>

<figure>
  <figcaption>{model.y}{model.max===1?' · условная шкала':''}</figcaption>
  <svg viewBox="0 0 320 127" role="img" aria-label="{model.y}. По горизонтали — {axis.label}">
    {#each [0,.5,1] as t}
      <path d="M63 {97-80*t} H291" stroke="var(--border)" stroke-dasharray={t===0?'none':'3 3'}/>
      <text x="56" y={101-80*t} text-anchor="end">{model.max===1 ? ['Меньше','','Больше'][t*2] : model.max*t}</text>
      <text x={63+228*t} y="116" text-anchor="middle">{fmt(axis.min+t*(axis.max-axis.min))}</text>
    {/each}
    {#if saved}
      <polyline points={line(saved)} stroke="var(--primary)" stroke-dasharray="5 5"/>
      <circle cx={before[0]} cy={before[1]} r="7" fill="none" stroke="var(--primary)" stroke-width="2"/>
    {/if}
    <polyline points={line(p)} stroke="var(--secondary)"/>
    <path d="M{now[0]} 97 V{now[1]}" stroke="var(--secondary)" stroke-dasharray="3 3"/>
    <circle cx={now[0]} cy={now[1]} r="4.5" fill="var(--secondary)" stroke="var(--surface)"/>
  </svg>
  <div>{axis.label}{axis.unit ? ', '+axis.unit : ''}</div>
  {#if saved}<div class="key">● Сейчас　<span>○ Сохранённый опыт</span></div>{/if}
</figure>

<style>
  figure { margin:16px 0 10px; padding:14px; background:var(--surface); border-radius:14px; border:1px solid var(--border) }
  figcaption { font-weight:700; font-size:.91rem }
  svg { display:block; width:100%; max-height:220px; overflow:visible }
  polyline { fill:none; stroke-width:2.6; stroke-linejoin:round }
  text { font:12px system-ui; fill:var(--text-muted) }
  div { font-size:.83rem; text-align:center; color:var(--text-muted) }
  .key { margin-top:10px; color:var(--secondary); font-weight:600 }
  span { color:var(--primary) }
</style>
