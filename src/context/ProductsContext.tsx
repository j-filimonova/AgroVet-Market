import {createContext,useContext,useEffect,useState,type ReactNode} from "react";
import type {Product} from "../types/Product";
type ContextType={products:Product[];loading:boolean;refresh:()=>Promise<void>;addProduct:(p:Omit<Product,"id">)=>Promise<void>;removeProduct:(id:number)=>Promise<void>;toggleAvailability:(id:number)=>Promise<void>};
const C=createContext<ContextType|null>(null); const API="http://localhost:3000/api/products";
export function ProductsProvider({children}:{children:ReactNode}){
 const [products,setProducts]=useState<Product[]>([]);const [loading,setLoading]=useState(true);
 async function refresh(){try{const r=await fetch(API);if(!r.ok)throw new Error();setProducts(await r.json());}catch{console.error("Не удалось загрузить каталог. Проверьте, запущен ли backend.");}finally{setLoading(false);}}
 useEffect(()=>{void refresh()},[]);
 async function addProduct(p:Omit<Product,"id">){const r=await fetch(API,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(p)});if(!r.ok)throw new Error("Не удалось добавить позицию");await refresh();}
 async function removeProduct(id:number){await fetch(`${API}/${id}`,{method:"DELETE"});await refresh();}
 async function toggleAvailability(id:number){const p=products.find(x=>x.id===id);if(p){await fetch(`${API}/${id}`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({inStock:!p.inStock})});await refresh();}}
 return <C.Provider value={{products,loading,refresh,addProduct,removeProduct,toggleAvailability}}>{children}</C.Provider>;
}
export function useProducts(){const v=useContext(C);if(!v)throw new Error("ProductsProvider required");return v;}
