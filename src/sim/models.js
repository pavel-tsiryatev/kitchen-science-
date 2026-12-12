// Fixed surface temperature, uniform initial temperature, constant diffusivity.
// Fourier solutions of the 1-D heat equation. r = 0 at centre and 1 at surface.
// R is half the slab thickness or the sphere radius. No cooking safety prediction.
export function temperature(surface, minutes, diameter, sphere = false, r = 0) {
  const initial = 5;
  if (minutes === 0) return initial;
  if (r === 1) return surface;
  const fo = 0.14 * minutes * 60 / (diameter / 2) ** 2; // mm²/s
  let residual = 0;
  for (let n = 0; n < 240; n++) {
    const k = Math.PI * (n + (sphere ? 1 : .5));
    const decay = Math.exp(-k*k*fo);
    if (decay < 1e-12) break;
    const mode = sphere ? (r === 0 ? 1 : Math.sin(k*r)/(k*r)) : Math.cos(k*r)/k;
    residual += (n % 2 ? -2 : 2) * mode * decay;
  }
  return initial + (surface - initial) * clamp(1 - residual);
}

const clamp = x => Math.min(1, Math.max(0, x));
const control = (key, label, unit, min, max, step, start) => ({ key, label, unit, min, max, step, start });
const time = (start, max=60) => control('time','Время','мин',0,max,1,start);
const peakMix = p => 8+(p.protein-10)*.65+(p.hydr-65)*.09;
const thick = control('size','Толщина','мм',10,80,2,30);
const bath = (start,min,max) => control('temp','Температура воды','°C',min,max,1,start);
const heatNote = 'Условная модель теплопроводности. В начале весь продукт имеет температуру 5 °C. Поверхность мгновенно принимает температуру воды. Температуропроводность принята равной 0,14 мм²/с. Испарение, изменение свойств и сопротивление на границе не учитываются.';
const heating = (id, name, article, controls, shape, tip) => ({
  id, name, article, controls, axis:id==='heat'?'size':'time', y:'Температура центра, °C', max:100,
  note:shape + ' ' + heatNote, tip, thermal:true,
  value: p => temperature(p.temp,p.time,p.size ?? 44,id === 'egg'),
});
function meatTexture(t) {
  const ranges = [[50,52,'rare'],[54,57,'medium rare'],[60,63,'medium'],[70,100,'well done']];
  const match = ranges.find(([lo,hi])=>t>=lo && t<=hi);
  if (match) return 'Расчётная температура попадает в кулинарный диапазон «'+match[2]+'» из статьи о стейке. Это условная оценка текстуры.';
  return t < 50 ? 'Центр ещё сравнительно холодный.' : 'Температура между ориентирами прожарки из статьи. При дальнейшем нагреве белки уплотняются, мясо теряет больше сока.';
}

export const models = [
  heating('meat','Прожарка мяса','i15',[bath(70,50,95),time(20,120),thick],
    'Стейк представлен пластиной, прогреваемой в воде с двух сторон. Обжарку на сковороде модель не описывает.',
    'Зафиксируйте опыт и удвойте толщину. Сравните температуру в центре.'),
  heating('egg','Приготовление яйца','c8',[bath(90,55,100),time(8,60)],
    'Яйцо представлено однородным шаром диаметром 44 мм. Скорлупа и различия в составе желтка и белка не учитываются.',
    'Сравните короткий и долгий нагрев при одной температуре воды.'),
  {
    id:'caramel',name:'Карамелизация',article:'b1',axis:'time',y:'Потемнение сиропа',max:1,
    controls:[control('temp','Температура сиропа','°C',110,190,2,158),time(6,20)],
    // Dimensionless teaching curves, deliberately not fitted kinetics.
    value:p => 1-Math.exp(-p.time/10 * 2**((p.temp-158)/10)),
    note:'Условная кривая для концентрированного сиропа при постоянной температуре. Коэффициенты выбраны для демонстрации. Цвет зависит от сахара, воды и кислотности.',
    tip:'Сравните одинаковое время нагрева при двух температурах сиропа.',
  },
  {
    id:'maillard',name:'Реакция Майяра',article:'b1',axis:'aw',y:'Интенсивность реакции',max:1,
    controls:[control('temp','Температура поверхности','°C',80,180,5,145),
      control('aw','Активность воды (aw)','',.05,1,.05,.65),control('ph','Кислотность pH','',4,9,.5,6.5)],
    value:p => (1-Math.exp(-.6*2**((p.temp-135)/20+(p.ph-6.5)/2))) * Math.exp(-((p.aw-.65)**2)/.085),
    note:'Активность воды характеризует доступность воды в продукте и отличается от влажности воздуха. Условный максимум при 0,65 выбран для иллюстрации. Реальный максимум зависит от состава. Количество сахаров, аминогрупп и время считаем одинаковыми.',
    tip:'Переведите активность воды от минимума к максимуму. Где поверхность темнеет интенсивнее?',
  },
  {
    id:'emulsion',name:'Эмульсия',article:'d1',axis:'oil',y:'Доля масла, %',max:100,
    controls:[control('oil','Масло','мл',0,300,5,120),control('water','Вода','мл',20,200,5,80),
      control('lec','Лецитин','г',0,5,.1,1)],
    value:p => 100*p.oil/(p.oil+p.water),
    note:'Доля масла рассчитана по объёмам масла и воды. Объём лецитина не учитывается. Зелёные отметки условно показывают количество эмульгатора. Реальный размер капель и срок устойчивости зависят и от способа смешивания.',
    tip:'Измените количество лецитина. Защита капель меняется, доля масла остаётся прежней.',
  },
  {
    id:'dough',name:'Пшеничное тесто',article:'a1',axis:'mix',y:'Развитие клейковины',max:1,
    controls:[control('hydr','Гидратация','%',45,90,1,65),control('mix','Замес','мин',0,30,1,8),
      control('protein','Белок в муке','%',8,15,.5,12)],
    value:p => {
      const t=p.mix/peakMix(p);
      return clamp(t*Math.exp(1-t)*(.56+.44*(p.protein-8)/7)*Math.min(1,p.hydr/65));
    },
    note:'Условная зависимость для пшеничной муки при одинаковой интенсивности замеса. Максимум кривой не задаёт время для вашего миксера. Качество белка, отдых теста и температура тоже влияют на результат.',
    tip:'Сравните развитие сети при коротком и чрезмерно долгом интенсивном замесе.',
  },
  heating('heat','Теплопередача','g1',[thick,bath(85,20,100),time(15,120)],
    'Плоский слой прогревается с двух сторон в воде постоянной температуры.',
    'Сравните пластины 20 и 40 мм. Чтобы достичь одной температуры в центре, более толстой потребуется примерно вчетверо больше времени.'),
];

export const defaults = m => Object.fromEntries(m.controls.map(c=>[c.key,c.start]));
export const fmt = n => Number(n.toFixed(2)).toString().replace('.',',');
export function curve(m,p) {
  const c=m.controls.find(c=>c.key===m.axis);
  return Array.from({length:101},(_,i)=>m.value({...p,[c.key]:c.min+(c.max-c.min)*i/100}));
}
export function describe(m,p) {
  const v=m.value(p);
  const level = v<.2 ? 'слабое' : v<.6 ? 'умеренное' : 'выраженное';
  switch(m.id) {
    case 'meat': return meatTexture(Math.round(v));
    case 'egg': return !p.time ? 'До нагрева температура одинакова во всех слоях.' : v < 60 ? 'Центр прохладнее внешних слоёв при нагреве. Белок у поверхности может загустеть раньше желтка.' : 'Желток при нагревании густеет. При одной температуре его консистенция зависит ещё и от времени выдержки.';
    case 'heat': return p.time === 0 ? 'Пока весь слой имеет начальную температуру.' : 'Разница между поверхностью и центром около '+Math.round(p.temp-v)+' °C. Чем меньше разница, тем медленнее прогревается центр.';
    case 'caramel': return 'Потемнение '+level+'. '+(v>.85?'Дальнейший нагрев может дать горечь.':'Более горячий сироп темнеет быстрее.');
    case 'maillard': return (p.aw<.4?'В очень сухой среде реагентам труднее перемещаться.':p.aw>.8?'При избытке воды реагенты разбавлены.':'При промежуточной активности воды реагенты достаточно подвижны.')+' В выбранной модели повышение pH ускоряет реакцию.';
    case 'emulsion': return !p.oil ? 'Без масла капель нет.' : !p.lec ? 'Без эмульгатора капли после взбивания легче сливаются.' : 'Лецитин помогает удерживать масло в виде капель. При увеличении объёма масла при том же размере капель растёт площадь, которую нужно покрыть.';
    case 'dough': return 'На 500 г муки приходится '+fmt(5*p.hydr)+' г воды. '+(p.mix===0?'Замес ещё не начался.':p.mix>peakMix(p)?'В этой модели длительный замес уже ослабляет сеть.':'При замесе увлажнённые белки образуют упругую сеть.');
  }
}
