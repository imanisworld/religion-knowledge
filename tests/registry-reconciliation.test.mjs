import test from 'node:test';
import assert from 'node:assert/strict';
import {reconcileRegistry,checkCarryForward} from '../scripts/reconcile-claim-registry.mjs';
const r=(claim_id,claim_text)=>({claim_id,claim_text});
test('keeps unrelated additions and changes',()=>{
 const a=r('A','old'),b=r('B','old'),l=r('L','new'),i=r('I','new');
 assert.deepEqual(reconcileRegistry([a,b],[a,r('B','changed'),l],[r('A','changed'),b,i]),[r('A','changed'),r('B','changed'),l,i]);
});
test('refuses conflicts, ID collisions, duplicates and deletions',()=>{
 const a=r('A','old');
 assert.throws(()=>reconcileRegistry([a],[r('A','x')],[r('A','y')]),/concurrent edit/);
 assert.throws(()=>reconcileRegistry([],[r('A','x')],[r('A','y')]),/collision/);
 assert.throws(()=>reconcileRegistry([a],[a,a],[a]),/duplicate/);
 assert.throws(()=>reconcileRegistry([a],[a],[]),/deletion/);
 assert.throws(()=>checkCarryForward([a],[]),/Missing existing claims/);
 assert.deepEqual(checkCarryForward([a],[r('A','new')]),{existing:1,candidate:1});
});
test('identical concurrent corrections and additions accepted once',()=>{
 const a=r('A','old'),b=r('A','new'),c=r('C','new');
 assert.deepEqual(reconcileRegistry([a],[b,c],[b,c]),[b,c]);
});
