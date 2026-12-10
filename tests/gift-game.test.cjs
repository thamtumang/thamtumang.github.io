const assert=require('node:assert/strict'),fs=require('node:fs');
const G=require('../ca-truc/qua-tang/engine.js');
const run=(actions,s=G.fresh())=>actions.reduce((x,a)=>G.apply(x,typeof a==='string'?{type:a}:a),s);
const view=v=>({type:'open',view:v});
let s=run(['stop']);assert.equal(G.outcome(s).kind,'stopped');assert.equal(s.seen.length,0);assert.equal(s.infoSent,false);
s=run(['check']);assert.deepEqual(s.seen,['game']);assert.equal(s.asked.length,0);assert.equal(G.outcome(s).kind,'pending');
s=run([view('event'),'stop'],s);assert.equal(G.outcome(s).kind,'checked');assert.equal(s.infoSent,false);assert.equal(s.reported,false);
s=run(['check',view('event'),'ask-private']);assert.equal(s.asked[0],'private');assert.equal(s.asked.includes('process'),false);assert.equal(s.stopped,false);assert.match(s.messages.at(-1).text,/suất riêng/);
s=run([view('support')],s);assert.equal(s.supportSent,false);s=run(['ask-process','ask-process'],s);assert.equal(s.asked.filter(x=>x==='process').length,1);assert.equal(s.supportSent,false);assert.match(G.answer,/chưa xác định/);
s=run(['method',view('chat'),view('result')]);assert.equal(s.infoSent,false);assert.equal(s.stopped,false);assert.equal(G.outcome(s).kind,'pending');
s=run(['method','send-info','send-info','stop']);assert.equal(G.outcome(s).kind,'info');assert.equal(s.events.filter(x=>x.id==='send-info').length,1);assert.equal(s.codeSent,false);assert.equal(s.events.some(x=>x.id==='incident'),false);
s=run([view('support'),'request-support','request-support'],s);assert.equal(s.supportSent,true);assert.equal(s.events.filter(x=>x.id==='support').length,1);assert.deepEqual(s.supportSnapshot,{infoSent:true,codeSent:false});
s=run(['method','send-info','send-code','send-code']);assert.equal(G.outcome(s).kind,'both');assert.equal(s.events.filter(x=>x.id==='incident').length,1);assert.match(s.messages.at(-1).text,/thiết bị lạ/);assert.doesNotMatch(G.outcome(s).text,/mất tiền/);
const n=s.messages.length;s=run([view('claim'),'send-info','send-code'],s);assert.equal(s.messages.length,n);
s=run(['preview-report','cancel-report'],s);assert.equal(s.reported,false);assert.equal(s.reportDraft,null);s=run(['preview-report'],s);assert.equal(s.reportDraft.target,G.senderId);s=run(['report','report'],s);assert.equal(s.reported,true);assert.equal(s.events.filter(x=>x.id==='report').length,1);assert.equal(G.outcome(s).kind,'both');
// No state transition from viewing results, and old sources never send data.
s=run(['check',view('event'),view('result'),view('chat')]);assert.equal(s.stopped,false);s=run(['method','send-info'],s);assert.equal(s.infoSent,true);
const snapshot=JSON.stringify(s);s=G.restore(s);assert.equal(JSON.stringify(s),snapshot);const reset=run(['reset'],s);assert.equal(reset.events.length,0);assert.equal(reset.messages.length,2);assert.equal(s.infoSent,true);
const old={scenario:'payment-v1',messages:['old'],dossier:true};assert.equal(G.restore(old).infoSent,false);assert.deepEqual(old,{scenario:'payment-v1',messages:['old'],dossier:true});
const game=fs.readFileSync('js/game.js','utf8');const integration=game.slice(game.indexOf('  function renderCaTruc('),game.indexOf('  /* ---------------- Các ứng dụng'));
assert.match(integration,/caTrucStorage\('gift-game-v1'\)/);assert.doesNotMatch(integration,/payment-v1|sao-mai-v2|ban-thu/);assert.match(integration,/qua-tang/);
const app=fs.readFileSync('ca-truc/qua-tang/app.js','utf8');assert.doesNotMatch(app,/<input|<textarea|fetch\(|XMLHttpRequest/);assert.match(app,/qua-dao-sao.example/);assert.match(fs.readFileSync('ca-truc/qua-tang/style.css','utf8'),/prefers-reduced-motion/);
console.log('PASS: gift A–H transitions, no inferred verification, sample-data/code separation, incident/report/support idempotency, passive views, replay, isolated storage integration and no real-secret form.');
// Later exploration must not rewrite what informed the original stop decision.
s=run(['stop',view('event')]);assert.equal(G.outcome(s).kind,'stopped');
assert.match(G.outcome(s).text,/Sau khi dừng/);
s=run(['check',view('event'),'stop']);assert.equal(G.outcome(s).kind,'checked');
// Reports only include requests and incidents actually encountered in this run.
s=run(['stop','preview-report']);assert.doesNotMatch(s.reportDraft.text,/mật khẩu|mã xác thực|đăng nhập lạ/);
s=run(['method','stop','preview-report']);assert.match(s.reportDraft.text,/mật khẩu/);assert.doesNotMatch(s.reportDraft.text,/mã xác thực|đăng nhập lạ/);
s=run(['method','send-info','stop','preview-report']);assert.match(s.reportDraft.text,/mã xác thực/);assert.doesNotMatch(s.reportDraft.text,/đăng nhập lạ/);
s=run(['method','send-info','send-code','preview-report']);assert.match(s.reportDraft.text,/đăng nhập lạ/);
console.log('PASS: stop chronology and report preview only use events actually encountered.');
