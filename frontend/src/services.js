const API=import.meta.env.VITE_API_URL
export async function send(path,formData){
  if(!API) return {demo:true}
  const r=await fetch(API+path,{method:'POST',body:formData})
  if(!r.ok) throw new Error('Request failed')
  return {demo:false}
}
