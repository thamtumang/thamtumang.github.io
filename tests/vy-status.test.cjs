const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const source=fs.readFileSync('ca-truc/ban-thu/app.js','utf8').replace('  render();\n})();','  globalThis.test={act,render,state,total,nextActions,summary};\n  render();\n})();');
function load(saved){
 let persisted;const host={innerHTML:'',addEventListener(){},querySelector(){return null}},location={hash:''};
 const ctx={document:{getElementById:()=>host},window:{scrollY:0,scrollTo(){},frameElement:{caTrucStorage:{load:()=>saved,save:s=>persisted=JSON.parse(JSON.stringify(s))}}},location,history:{replaceState(a,b,h){location.hash=h}},addEventListener(){}};
 vm.runInNewContext(source,ctx);const t=ctx.test;t.do=(a,id)=>{t.act(a,id);t.render()};t.view=v=>{location.hash='#'+v;t.render()};t.html=()=>host.innerHTML;t.saved=()=>persisted;return t;
}
// Both ways of choosing to check put exactly one source group after Vy's reply.
for(const rethink of [false,true]){
 let t=load();if(rethink){t.do('risk');t.do('rethink')}else t.do('pause');
 const ui=t.html(),reply=t.state.messages.at(-1).text;
 assert.equal((ui.match(/class="shared-content"/g)||[]).length,1);
 assert.ok(ui.indexOf('class="shared-content"')>ui.indexOf(reply));
 for(const title of ['Chat Hương Giang','Giao dịch','Bảng nhiệm vụ','Bài tuyển gốc'])assert.match(ui,new RegExp(title));
 assert.equal(t.state.disclosures.shared,true);assert.equal(t.state.seen.length,0);assert.equal(t.state.asked.length,0);assert.equal(t.total(),'500.000đ');
 assert.match(t.nextActions(),/class="button status-link"[^>]*>Xem tình hình hiện tại/);
 assert.doesNotMatch(t.nextActions(),/Kết thúc tại đây|data-action="finish"/);
 const before={messages:JSON.stringify(t.state.messages),timeline:JSON.stringify(t.state.timeline),finished:t.state.finished};
 t.do('finish');t.view('inbox');
 assert.equal(JSON.stringify(t.state.messages),before.messages);assert.equal(JSON.stringify(t.state.timeline),before.timeline);assert.equal(t.state.finished,before.finished);
 assert.match(t.nextActions(),/data-action="risk"/);assert.equal(t.state.stopped,false);
 t.state.disclosures.shared=false;t.view('receipt');t.view('inbox');assert.equal(t.state.disclosures.shared,false);
 t=load(t.saved());assert.equal(t.state.disclosures.shared,false);assert.equal(t.state.uiSharedAtTurn,rethink?2:0);
}
// Old `finished` meant viewing the result. Retain its data but never lock a real decision.
let t=load({finished:true,paused:true,messages:[{name:'Vy',text:'Tin cũ'}],timeline:['Lịch sử cũ'],draft:{id:'receipt',choice:0}});
assert.match(t.nextActions(),/data-action="risk"/);assert.match(t.nextActions(),/Xem tình hình hiện tại/);
assert.equal(t.state.finished,true);assert.deepEqual(Array.from(t.state.timeline),['Lịch sử cũ']);assert.equal(t.state.messages[0].text,'Tin cũ');
t.do('risk');t.do('proceed');t.do('proceed');assert.equal(t.total(),'1.500.000đ');assert.match(t.nextActions(),/Xem kết quả/);
// Checking again while a source is open retains its view, reading offset and history.
t=load();t.view('recruiter');t.state.scrolls.recruiter=321;t.do('risk');t.do('rethink');
assert.equal(t.state.view,'recruiter');assert.equal(t.state.scrolls.recruiter,321);assert.equal(t.state.seen.length,1);assert.equal(t.state.messages.length,4);
assert.match(t.html(),/shared-chat/);assert.match(t.html(),/speaker">Vy<\/small>/);assert.match(t.html(),/class="bubble sent"/);assert.doesNotMatch(t.html(),/<input|<textarea/);
// A weak source remains a question, not a transfer, verification or forced ending.
t=load();t.view('receipt');assert.match(t.html(),/receipt-document/);t.do('send-evidence','receipt-0');assert.match(t.nextActions(),/Xem bài tuyển gốc/);assert.match(t.nextActions(),/Xem tình hình hiện tại/);
t.view('result');const facts=JSON.stringify({timeline:t.state.timeline,messages:t.state.messages,stopped:t.state.stopped,extraPaid:t.state.extraPaid});t.summary();t.view('inbox');
assert.equal(JSON.stringify({timeline:t.state.timeline,messages:t.state.messages,stopped:t.state.stopped,extraPaid:t.state.extraPaid}),facts);assert.match(t.nextActions(),/data-action="risk"/);
t.do('scene','stop');t.view('result');t.view('inbox');t.do('risk');assert.equal(t.state.transferPrompt,false);assert.equal(t.state.stopped,true);
// Transaction directions and amounts remain selectable text, not images/social guarantees.
t=load();t.view('transactions');assert.match(t.html(),/transaction-list/);assert.match(t.html(),/Tiền nhận/);assert.match(t.html(),/−500.000đ/);assert.match(t.html(),/Chưa chuyển/);
t.view('post');assert.match(t.html(),/publisher source" href="#page"/);assert.match(t.html(),/Xem trang →/);assert.equal(t.state.asked.length,0);
console.log('PASS: one contextual source rail, passive status views, legacy finished flags, retained reading state, preserved money/decisions and distinct accessible source layouts.');
