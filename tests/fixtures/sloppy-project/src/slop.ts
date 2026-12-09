// TODO: implement this properly
// This function does the thing
var unusedValue:any = 42
export function   doEverything(a:any,b:any,c:any,d:any,e:any,f:any,g:any){
    console.log("debug", a)
  try {
    if(a){ if(b){ if(c){ if(d){ if(e){ if(f){ console.log(g) } } } } } }
  } catch (err) {}
  // @ts-ignore
  const result = eval("1+1") as any
    console.log(result)
  debugger
  return result
}
export function another(x:any){
  try { JSON.parse(x) } catch (e) { }
  console.log('another')
  console.log('another')
  console.log('another')
  return x as any
}
