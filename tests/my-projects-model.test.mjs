import test from 'node:test';
import assert from 'node:assert/strict';
import * as app from '../my-projects-model.mjs';
const id=n=>'55000000-0000-4000-8000-'+String(n).padStart(12,'0'), stamp='2026-12-22T00:05:00.000Z';
const p={activityId:id(1),caseId:id(2),action:'TARP_DETACH',status:'PENDING',day:'2026-12-22',caseName:'Roof',client:'Fixture',address:'1 Demo Rd',zone:'Roof',slots:['TP']};
const data={state:'READY',readAt:stamp,more:false,projects:[p,{...p,activityId:id(3),action:'TARP_RESET',slots:['TA1']}]};
test('UI keeps separate activities and refuses any cross-role or unexpected detail',()=>{
 assert.deepEqual(app.parseAssignedProjects(data),data);
 for(const patch of [{crew:['someone']},{amount:50},{slots:['TA1','TA1']},{status:'COMPLETE'},{day:'2026-02-30'},{reportUrl:'https://example.invalid'}]){
  assert.equal(app.parseAssignedProjects({...data,projects:[{...p,...patch}]}),null);
 }
 assert.equal(app.parseAssignedProjects({...data,projects:[p,p]}),null);
});
test('stale source is not an empty successful list and must not contain rows',()=>{
 assert.deepEqual(app.parseAssignedProjects({state:'STALE',readAt:null,more:false,projects:[]}),{state:'STALE',readAt:null,more:false,projects:[]});
 assert.equal(app.parseAssignedProjects({state:'STALE',readAt:null,more:false,projects:[p]}),null);
 assert.equal(app.parseAssignedProjects({state:'READY',readAt:null,more:false,projects:[]}),null);
});
