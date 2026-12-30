// Run with Node.js 18 or newer from any directory.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict')
const page=fs.readFileSync(path.join(__dirname,'./index.html'),'utf8')
const code=page.split('<script>')[1].split('</script>')[0]
const memory=new Map(),elements={}
const sandbox={assert, console, matchMedia:()=>({matches:false}),setInterval(){},window:{scrollTo(){}},
 document:{body:{classList:{toggle(){}}},querySelector(){return null},getElementById(id){return elements[id]??={value:'0',showModal(){this.open=true},close(){this.open=false},reportValidity(){return true}}}},
 localStorage:{setItem:(k,v)=>memory.set(k,v),getItem:k=>memory.get(k)??null,removeItem:k=>memory.delete(k)}}
vm.runInNewContext(code+`
assert(home().includes('href="https://github.com/bang50/ShiTi"'))
archive();assert(modal.innerHTML.includes('href="https://github.com/bang50/ShiTi"'))
for(let i=0;i<100;i++){
 const set=paper()
 assert.equal(new Set(set.map(q=>q.id)).size,90)
 assert(!set.some(q=>q.hold))
}
for(const q of pool){
 const [choices,answer]=cardOptions(q).split('<details')
 assert(!choices.includes('正确答案')&&answer.includes('正确答案'))
}
setup();preset(defaults);begin()
for(const id of S.run.ids)S.run.done[id]=D[id].a
finish(false);assert(results().includes('需要网络环境'));assert(results().includes('href="https://github.com/bang50/ShiTi"'));assert.equal(results().split('Star on GitHub').length,2);assert.equal(S.log[0].score,100)
const completed=fileData()
setup();preset([0,1,0]);begin()
const target=D[S.run.ids[0]]
choose(target.a[0]);finish(false)
assert.equal(S.log[0].score,0);assert.equal(wrong().length,1)
previewSave(completed);applySave();assert.equal(wrong().length,0)
undoImport();applySave();assert.equal(wrong().length,1)
for(let i=0;i<3;i++){setup([target]);begin();S.run.done[target.id]=target.a;finish(false)}
assert.equal(wrong().length,0)
assert.throws(()=>parseSave('not-a-backup'))
assert.throws(()=>parseSave(completed.replace(bankName,'other')))
assert(home().includes('错题重练（0 题）'))
setup();preset(defaults);begin()
const badId=S.run.ids[0],okId=S.run.ids[1]
S.run.done[badId]=D[badId].a==='A'?'B':'A';S.run.done[okId]=D[okId].a
finish(false);assert.equal(missed().length,1);assert(results().includes('重新练习本次错题'))
S.mode=0;S.mins=45;retry(missed(),'本次错题重练');begin()
assert.equal(S.run.ids.length,1);assert.equal(S.run.ids[0],badId);assert.equal(S.run.mode,1);assert.equal(S.run.end,0)
assert.equal(S.mode,0);assert.equal(S.mins,45);finish(false)
go(2);assert(library().includes('开始错题专项练习'));subset();assert(pending.retrying)
for(let [i,q] of pool.entries()){S.stats[q.id]={e:i+1,c:0,n:i+1};S.wrong[q.id]={streak:0}}
retry();$('rorder').value='1'
for(let size of [10,20,30,0]){
 $('rsize').value=String(size);retryInfo();let arr=retrySet()
 assert.equal(arr.length,Math.min(size||pool.length,pool.length));assert.equal(new Set(arr).size,arr.length);assert.equal(arr[0].id,pool[pool.length-1].id)
}
$('rtype').value='2';$('rorder').value='0';$('rsize').value='10';begin()
assert(S.run.ids.every(id=>D[id].y===1));assert.equal(S.run.ids.length,Math.min(10,pool.filter(q=>q.y===1).length))
console.log('Retry checks passed')
console.log('ShiTi smoke checks passed')
`,sandbox)
