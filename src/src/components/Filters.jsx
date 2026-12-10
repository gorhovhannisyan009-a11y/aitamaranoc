import { useState } from 'react'
import { ChevronDown, RotateCcw } from 'lucide-react'
import styles from './Filters.module.css'
import {regions,advantages} from '../data/houses'
export default function Filters({filters,setFilters,onApply,onReset}) {
 const [expanded,setExpanded]=useState({region:true,price:true,guests:true,rooms:true,baths:true,pool:true,amenities:true})
 const toggle=(k)=>setExpanded(p=>({...p,[k]:!p[k]})); const set=(k,v)=>setFilters(p=>({...p,[k]:v}))
 const Section=({id,title,children})=><section className={styles.section}><button className={styles.sectionTitle} onClick={()=>toggle(id)}>{title}<ChevronDown size={15} className={expanded[id]?'':styles.rotated}/></button>{expanded[id]&&<div className={styles.sectionBody}>{children}</div>}</section>
 const chip=(key,val,label=val)=> <button key={val} className={`${styles.chip} ${filters[key]===val?styles.active:''}`} onClick={()=>set(key,filters[key]===val?'':val)}>{label}</button>
 return <aside className={styles.sidebar}><div className={styles.filterTop}><b>Ֆիլտրեր</b><button onClick={onReset}><RotateCcw size={14}/> Մաքրել</button></div>
 <Section id="region" title="Տարածաշրջան"><div className={styles.regions}>{regions.map(r=><label key={r} className={styles.check}><input type="checkbox" checked={filters.regions.includes(r)} onChange={e=>set('regions',e.target.checked?[...filters.regions,r]:filters.regions.filter(x=>x!==r))}/><span>{r}</span><small>{({Դիլիջան:179,Ծաղկաձոր:106,Աշտարակ:36,Գառնի:35,Ջերմուկ:25,Երևան:24,Բյուրական:20,Աղվերան:5,Բջնի:7,Ապարան:14,Արզնի:12})[r]}</small></label>)}</div></Section>
 <Section id="price" title="Արժեք"><div className={styles.priceInputs}><input type="number" placeholder="Սկսած" value={filters.minPrice} onChange={e=>set('minPrice',e.target.value)}/><span>—</span><input type="number" placeholder="Մինչև" value={filters.maxPrice} onChange={e=>set('maxPrice',e.target.value)}/></div><div className={styles.currency}>֏ <span>$</span><span>€</span><span>₽</span></div></Section>
 <Section id="guests" title="Մարդկանց թույլատրելի քանակ"><div className={styles.counter}><button onClick={()=>set('guests',Math.max(0,filters.guests-1))}>−</button><b>{filters.guests||0}</b><button onClick={()=>set('guests',filters.guests+1)}>+</button></div><p className={styles.muted}>Գիշերակացի առկայություն</p><div className={styles.chips}>{['Բոլորը','Այո','Ոչ'].map(v=>chip('overnight',v))}</div></Section>
 <Section id="rooms" title="Սենյակների քանակ"><div className={styles.chips}>{['Բոլորը','1','2','3','4','5','6 և ավելի'].map(v=>chip('rooms',v==='Բոլորը'?'':v,v))}</div></Section>
 <Section id="baths" title="Սանհանգույցների քանակ"><div className={styles.chips}>{['Բոլորը','1','2','3+'].map(v=>chip('baths',v==='Բոլորը'?'':v,v))}</div></Section>
 <Section id="pool" title="Լողավազան"><div className={styles.chips}>{['Բոլորը','Բաց','Փակ','Տաքացվող','Չկա'].map(v=>chip('pool',v==='Բոլորը'?'':v,v))}</div></Section>
 <Section id="amenities" title="Առավելություններ"><div className={styles.amenities}>{advantages.map(a=><label key={a} className={styles.check}><input type="checkbox" checked={filters.amenities.includes(a)} onChange={e=>set('amenities',e.target.checked?[...filters.amenities,a]:filters.amenities.filter(x=>x!==a))}/><span>{a}</span></label>)}</div></Section>
 <button className={styles.apply} onClick={onApply}>Ֆիլտրել</button></aside>
}
