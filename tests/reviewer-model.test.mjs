import test from "node:test"
import assert from "node:assert/strict"
import {initialState,reducePreview,STATIONS,SLOTS,MODES} from "../src/reviewer-model.mjs"
const add=(patch={})=>({type:"add",station:STATIONS[0].id,slot:SLOTS[0].id,mode:MODES[0],...patch})
test("complete fictional draft, review, remove and reset",()=>{
  let s=reducePreview(initialState(),add());assert.equal(s.records[0].status,"draft");assert.match(s.message,/no appointment booked/)
  s=reducePreview(s,{type:"review",id:s.records[0].id});assert.equal(s.records[0].status,"reviewed");assert.match(s.message,/not a consultation/)
  s=reducePreview(s,{type:"remove",id:s.records[0].id});assert.equal(s.records[0].status,"removed")
  s=reducePreview(s,{type:"reset"});assert.deepEqual(s,initialState())
})
test("invalid values and personal or health fields are rejected",()=>{
  for(const action of [add({station:"unknown"}),add({slot:"2027-01-01"}),add({mode:"actual-video"}),add({phone:"synthetic"}),add({symptoms:"synthetic"}),add({patient:"synthetic"}),null,[],{type:"unknown"}]){
    assert.deepEqual(reducePreview(initialState(),action).records,[])
  }
})
test("duplicate active station slot rejected even for different mockup and reviewed state",()=>{
  let s=reducePreview(initialState(),add());s=reducePreview(s,add({mode:MODES[1]}));assert.equal(s.records.length,1)
  s=reducePreview(s,{type:"review",id:s.records[0].id});assert.equal(reducePreview(s,add()).records.length,1)
  s=reducePreview(s,{type:"remove",id:s.records[0].id});assert.equal(reducePreview(s,add()).records.length,2)
})
test("unknown IDs and illegal status transitions leave existing records unchanged",()=>{
  const s=reducePreview(initialState(),add())
  for(const action of [{type:"review",id:"other"},{type:"remove",id:"other"},{type:"review",id:s.records[0].id,extra:true}]){
    assert.deepEqual(reducePreview(s,action).records,s.records)
  }
  const removed=reducePreview(s,{type:"remove",id:s.records[0].id});assert.deepEqual(reducePreview(removed,{type:"review",id:s.records[0].id}).records,removed.records)
})
test("independent local state and bounded history",()=>{
  const untouched=initialState();let s=initialState()
  for(let i=0;i<12;i++){s=reducePreview(s,add());s=reducePreview(s,{type:"remove",id:s.records.at(-1).id})}
  assert.equal(s.records.length,12);assert.equal(reducePreview(s,add()).records.length,12);assert.deepEqual(untouched.records,[])
  assert.equal(reducePreview(reducePreview(s,{type:"reset"}),add()).records.length,1)
})
