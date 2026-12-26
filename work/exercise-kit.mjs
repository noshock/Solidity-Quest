// Each marked region becomes one editor blank. The optional second expression
// is a compiling counterexample for the regression suite.
export function exercise(name,title,intro,steps,hint,body,tests,options={}){
 const source=(options.prefix??'')+'contract '+name+(options.base??'')+' {\n    '+body.replaceAll('\n','\n    ')+'\n}'
 // Solidity string literals accept ASCII only.
 const named=s=>s.replaceAll('$',name)
 const region=/~([^~]+)~/g
 const fill=(wrong=()=>false)=>{
  let i=0
  return source.replace(region,(_,s)=>{const parts=s.split('::');return (wrong(i++)?parts[1]:undefined)??parts[0]})
 }
 // One mistake at a time, so that no fault can hide behind another.
 const mistakes=[...source.matchAll(region)].flatMap(([,s],i)=>s.includes('::')?[fill(k=>k===i)]:[])
 return {file:name+'.sol',title,intro,tasks:steps.split('|'),hint,
  tip:'Replace the blanks with Solidity. Press Tab to move to the next blank.',
  template:source.replace(/~[^~]+~/g,'___'),sample:fill(),counterexample:fill(()=>true),mistakes,
  tests:typeof tests==='string'?named(tests):tests.map(([label,body,logs])=>[label,named(body).replaceAll('’',"'"),logs]),...options}
}
