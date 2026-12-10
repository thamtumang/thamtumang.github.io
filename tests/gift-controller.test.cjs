const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const G=require('../ca-truc/qua-tang/engine.js');let persisted,click;
const title={tabIndex:0,focus(){},scrollIntoView(){}},pane={scrollTop:0,querySelector:()=>title,addEventListener(){}};
const host={innerHTML:'',querySelector:q=>q==='.content-pane'?pane:title,addEventListener:(type,handler)=>{if(type==='click')click=handler;}};
const ctx={window:{GiftGame:G,frameElement:{caTrucStorage:{load:()=>null,save:s=>persisted=structuredClone(s)}}},document:{getElementById:()=>host}};
vm.runInNewContext(fs.readFileSync('ca-truc/qua-tang/app.js','utf8'),ctx);
function action(type,detail=1){const b={dataset:{action:type}};click({detail,target:{closest:sel=>sel==='button[data-action]'?b:null}});}
action('method');assert.equal(persisted.view,'claim');
// A second physical click lands on a new button at the same position. It must not send data.
action('send-info',2);assert.equal(persisted.infoSent,false);
action('send-info');assert.equal(persisted.infoSent,true);action('send-code',2);assert.equal(persisted.codeSent,false);
action('send-code',0);assert.equal(persisted.codeSent,true);assert.equal(persisted.view,'chat');action('request-support',2);assert.equal(persisted.view,'chat');
assert.equal(persisted.events.filter(x=>x.id==='incident').length,1);
console.log('PASS: controller ignores replacement-button second clicks and still accepts explicit keyboard activation.');

// Visual preferences never count as a decision and survive a scenario replay.
const eventCount=persisted.events.length;action('motion');assert.equal(persisted.motionOff,true);assert.equal(persisted.events.length,eventCount);assert.equal(persisted.codeSent,true);
action('reset');assert.equal(persisted.motionOff,true);assert.equal(persisted.events.length,0);assert.equal(persisted.infoSent,false);
action('motion');assert.equal(persisted.motionOff,false);
console.log('PASS: motion preference is separate from scenario decisions and survives replay.');
