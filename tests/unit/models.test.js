import { expect, test } from 'vitest';
import { temperature, curve, models, defaults } from '../../src/sim/models.js';

test('начальное состояние, граничное условие и равновесие', () => {
  for (const sphere of [true,false]) {
    expect(temperature(80,0,44,sphere)).toBe(5);
    expect(temperature(80,3,44,sphere,1)).toBe(80);
    expect(temperature(80,500,44,sphere)).toBeCloseTo(80,5);
    expect(temperature(80,4,44,sphere,.85)).toBeGreaterThan(temperature(80,4,44,sphere));
  }
});

test('при одинаковом числе Фурье прогрев совпадает', () => {
  expect(temperature(75,10,20)).toBeCloseTo(temperature(75,40,40),8);
  expect(temperature(75,10,40)).toBeLessThan(temperature(75,10,20));
});

test('проверка по первому члену при Fo = 1', () => {
  const t = 10**2/(.14*60);
  expect(temperature(95,t,20)).toBeCloseTo(95-90*4/Math.PI*Math.exp(-(Math.PI**2)/4),6);
  expect(temperature(95,t,20,true)).toBeCloseTo(95-180*Math.exp(-(Math.PI**2)),6);
});

test.each(models)('$id — весь диапазон графика ограничен шкалой', m => {
  for(let mask=0;mask<2**m.controls.length;mask++) {
    const p=Object.fromEntries(m.controls.map((c,i)=>[c.key,mask & (1<<i) ? c.max : c.min]));
    const points=curve(m,p);
    expect(points.every(v=>Number.isFinite(v) && v>=0 && v<=m.max)).toBe(true);
    if(m.thermal)expect(points.every(v=>v>=5 && v<=p.temp)).toBe(true);
  }
});

test('вода, лецитин и доля масла', () => {
  const m=models.find(x=>x.id==='emulsion');
  expect(m.value({...defaults(m),oil:0})).toBe(0);
  expect(m.value({...defaults(m),oil:80,lec:5})).toBe(50);
});

test('реакция Майяра в модели интенсивнее при промежуточной активности воды', () => {
  const m=models.find(x=>x.id==='maillard');
  for(const aw of [.05,1])expect(m.value(defaults(m))).toBeGreaterThan(m.value({...defaults(m),aw}));
});
