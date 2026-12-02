import {useMemo} from 'react';
import {products} from '../db.js';
export function useProducts({category='',query='',sort='featured',collection='all'}={}){
 return useMemo(()=>products.filter(p=>(!category||p.category===category)&&`${p.name} ${p.category} ${p.detail}`.toLowerCase().includes(query.trim().toLowerCase())&&(collection==='new'?p.tag==='NEW':collection==='best'?p.tag==='BESTSELLER':collection==='offers'?1-p.price/p.mrp>=.25:true)).sort((a,b)=>sort==='low'?a.price-b.price:sort==='high'?b.price-a.price:sort==='rating'?b.rating-a.rating:a.id-b.id),[category,query,sort,collection]);
}
