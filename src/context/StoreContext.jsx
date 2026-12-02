import React,{createContext,useContext,useEffect,useState} from 'react';
import {useLocalStorage} from '../hooks/useLocalStorage.js';
import {products} from '../db.js';
const StoreContext=createContext(null);
export function StoreProvider({children}){
 const [cart,setCart]=useLocalStorage('voltora2-cart',{}),[user,setUser]=useLocalStorage('voltora2-user',null),[orders,setOrders]=useLocalStorage('voltora2-orders',[]),[records,setRecords]=useLocalStorage('voltora2-records',[]),[notice,setNotice]=useState('');
 const items=products.filter(p=>Number.isInteger(cart?.[p.id])&&cart[p.id]>0).map(p=>({...p,quantity:cart[p.id]}));
 const count=items.reduce((s,p)=>s+p.quantity,0),subtotal=items.reduce((s,p)=>s+p.quantity*p.price,0);
 useEffect(()=>{if(!notice)return;const timer=setTimeout(()=>setNotice(''),3000);return()=>clearTimeout(timer)},[notice]);
 function add(p,quantity=1){setCart(c=>({...c,[p.id]:Math.min(99,(c?.[p.id]||0)+quantity)}));setNotice(`${p.name} added to cart`)}
 function update(id,quantity){setCart(c=>{const next={...c};if(quantity<=0)delete next[id];else next[id]=Math.min(99,quantity);return next})}
 function placeOrder(){const order={id:`ORD-${Date.now()}`,date:new Date().toISOString(),items,total:subtotal,status:'Demo confirmed'};setOrders(o=>[order,...o]);setCart({});return order}
 function createRecord(type,label){const r={id:`ZMX-${Date.now()}`,type,label,date:new Date().toISOString()};setRecords(o=>[r,...o]);return r}
 function reset(){setCart({});setUser(null);setOrders([]);setRecords([]);setNotice('Demo data cleared')}
 return <StoreContext.Provider value={{items,count,subtotal,add,update,user,setUser,orders,records,placeOrder,createRecord,reset,notice,setNotice}}>{children}</StoreContext.Provider>
}
export function useStore(){const value=useContext(StoreContext);if(!value)throw new Error('StoreProvider missing');return value}
