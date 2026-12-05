const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const source=fs.readFileSync('ca-truc/ban-thu/app.js','utf8').replace('  render();\n})();','  globalThis.test={act,render,state,caseContext,reasonStale,nextActions,total};\n  render();\n})();');
function load(saved){
 let persisted;const host={innerHTML:'',addEventListener(){},querySelector(){return null}},location={hash:''};
 const context={document:{getElementById:()=>host},window:{scrollY:0,scrollTo(){},frameElement:{caTrucStorage:{load:()=>saved,save:s=>persisted=JSON.parse(JSON.stringify(s))}}},location,history:{replaceState(a,b,h){location.hash=h}},addEventListener(){}};
 vm.runInNewContext(source,context);const t=context.test;
 t.view=v=>{location.hash='#'+v;t.render()};t.do=(a,id)=>{t.act(a,id);t.render()};t.saved=()=>persisted;t.html=()=>host.innerHTML;return t;
}
let t=load();assert.equal(t.state.openingVersion,5);assert.equal(t.state.messages.length,0);assert.equal(t.state.seen.length,0);assert.equal(t.state.timeline.length,0);
assert.match(t.html(),/Giúp bạn ấy quyết định có chuyển thêm tiền hay không/);assert.equal((t.html().match(/class="shared-preview /g)||[]).length,4);
for(const kind of ['chat-attachment','transaction-attachment','task-attachment','post-attachment'])assert.match(t.html(),new RegExp(kind));
// Previewing attachments is not opening sources or a sent interpretation.
assert.equal(t.caseContext().opened.length,0);assert.equal(t.caseContext().interpretations.length,0);t.render();assert.doesNotMatch(t.html(),/class="role-hint"/);
// View choice immediately exposes the same available sources, one exchange, no new permission gate.
t.do('pause');assert.equal(t.state.messages.length,2);assert.equal(t.state.disclosures.shared,true);assert.equal(t.state.asked.length,0);assert.equal(t.state.seen.length,0);assert.equal(t.total(),'500.000đ');t.do('pause');assert.equal(t.state.messages.length,2);
// Early stopping is complete without opening a source; nothing else is silently done.
t=load();t.do('scene','stop');t.do('scene','stop');assert.equal(t.state.messages.length,2);assert.equal(t.state.stopped,true);assert.equal(t.state.receiptSaved,false);assert.equal(t.state.dossier,false);t.view('result');assert.match(t.html(),/class="result-export"><summary>/);assert.doesNotMatch(t.html(),/class="result-export" open/);
// Weak receipt creates a specific question, never a payment or independent verification.
t=load();t.view('receipt');t.do('send-evidence','receipt-0');assert.match(t.state.messages.at(-1).text,/cách Studio tuyển cộng tác viên/);assert.equal(t.total(),'500.000đ');assert.equal(t.state.stopped,false);assert.equal(t.state.verifiedShared,false);assert.match(t.nextActions(),/href="#post"/);assert.doesNotMatch(t.nextActions(),/data-action="pause"/);
// Already-stopped and already-paid friends receive different process acknowledgements.
for(const kind of ['fresh','stopped','paid']){
 t=load();if(kind==='stopped')t.do('scene','stop');if(kind==='paid'){t.do('risk');t.do('proceed');t.view('recover');t.do('stop');}
 t.view('club');t.do('ask','post');assert.equal(t.state.verifiedShared,false);t.do('ask','process');assert.equal(t.state.verifiedShared,false);t.do('share-process');
 assert.equal(t.state.stopped,true);assert.equal(t.total(),kind==='paid'?'1.500.000đ':'500.000đ');
 if(kind==='paid')assert.match(t.state.messages.at(-1).text,/1,5 triệu vẫn chưa về/);if(kind==='stopped')assert.match(t.state.messages.at(-1).text,/giữ quyết định/);
 const count=t.state.messages.length;t.do('share-process');assert.equal(t.state.messages.length,count);
 t.view('receipt');t.do('send-evidence','receipt-0');assert.equal(t.total(),kind==='paid'?'1.500.000đ':'500.000đ');assert.equal(t.state.stopped,true);assert.doesNotMatch(t.nextActions(),/data-action="risk"/);
}
// v4 payloads/ongoing drafts/zero scroll and saved reason contexts are immutable on appearance upgrade.
t=load();t.do('scene','stop');let old=JSON.parse(JSON.stringify(t.saved()));old.openingVersion=4;delete old.roleHintShown;old.draft={id:'receipt',choice:1};old.scrolls={recruiter:0};old.reasonDraft='Nháp cũ';old.reasonSaved={text:'Lí do cũ',savedAt:'2026-12-05T12:00:00Z',context:t.caseContext()};const copy=JSON.stringify(old);
t=load(old);for(const key of ['messages','timeline','draft','scrolls','reasonDraft','reasonSaved'])assert.equal(JSON.stringify(t.state[key]),JSON.stringify(old[key]));assert.equal(t.state.openingVersion,4);assert.equal(t.reasonStale(),false);assert.equal(JSON.stringify(old),copy);assert.equal(t.state.roleHintShown,true);
t=load(t.saved());assert.equal(t.state.reasonDraft,'Nháp cũ');assert.equal(t.state.draft.choice,1);assert.equal(t.state.scrolls.recruiter,0);
console.log('PASS: social opening, one-time role cue, distinct attachment previews, direct-source discovery, explicit/idempotent choices, context-aware process replies and immutable v4 payloads.');
