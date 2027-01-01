import React, { useReducer, useState } from "react";
import { STATIONS,SLOTS,MODES,initialState,reducePreview } from "./reviewer-model.mjs"
import "./reviewer.css"
export default function ReviewerApp(){
  const [state,dispatch]=useReducer(reducePreview,undefined,initialState)
  const [station,setStation]=useState(STATIONS[0].id)
  const [slot,setSlot]=useState(SLOTS[0].id)
  const [mode,setMode]=useState(MODES[0])
  return <main className="shell">
    <header><p className="eyebrow">SIH concept · Local reviewer demonstration</p><h1>Gramin Swasthya Connect</h1><p className="lead">Explore a fictional appointment interface without patient intake, triage, diagnosis or real booking.</p></header>
    <section className="notice" aria-label="Demo limitations">
      <strong>Fictional interface only / केवल डेमो / ਸਿਰਫ਼ ਡੈਮੋ</strong>
      <p>No clinical advice, live clinician, appointment, video/audio call, record sharing or emergency service. Do not enter personal or health details. For a real emergency, contact your local emergency services directly.</p>
      <p>Nothing is sent or saved outside this page; reload clears the local exercise. This is not a production healthcare system.</p>
    </section>
    <div className="grid">
    <section className="panel" aria-labelledby="draft-heading">
      <h2 id="draft-heading">1. Create a fictional draft</h2>
      <form onSubmit={event=>{event.preventDefault();dispatch({type:"add",station,slot,mode})}}>
        <label htmlFor="station">Fictional station</label><select id="station" value={station} onChange={e=>setStation(e.target.value)}>{STATIONS.map(s=><option key={s.id} value={s.id}>{s.label}</option>)}</select>
        <label htmlFor="slot">Sample slot (not a calendar date)</label><select id="slot" value={slot} onChange={e=>setSlot(e.target.value)}>{SLOTS.map(s=><option key={s.id} value={s.id}>{s.label}</option>)}</select>
        <label htmlFor="mode">Interface only</label><select id="mode" value={mode} onChange={e=>setMode(e.target.value)}><option value="audio-interface">Audio interface mockup</option><option value="video-interface">Video interface mockup</option></select>
        <button type="submit">Create local draft</button>
      </form>
    </section>
    <section className="panel" aria-labelledby="review-heading">
      <h2 id="review-heading">2. Review local drafts</h2>
      <p className="status" role="status" aria-live="polite">{state.message}</p>
      {state.records.length===0 ? <p>There are no local previews.</p> : <ul className="records">{state.records.map(record=><li key={record.id}>
        <strong>{STATIONS.find(s=>s.id===record.station)?.label}</strong><span>{SLOTS.find(s=>s.id===record.slot)?.label}</span><span>{record.mode==="audio-interface"?"Audio":"Video"} mockup · {record.status}</span>
        <div className="actions">{record.status==="draft"&&<button type="button" onClick={()=>dispatch({type:"review",id:record.id})}>Mark UI reviewed</button>}{record.status!=="removed"&&<button className="secondary" type="button" onClick={()=>dispatch({type:"remove",id:record.id})}>Remove preview</button>}</div>
      </li>)}</ul>}
      <button className="secondary" type="button" onClick={()=>dispatch({type:"reset"})}>Reset local exercise</button>
    </section>
    </div>
    <footer>Prototype: no account identity, persistence, medical workflow, real scheduling, operational connectivity or clinical validation.</footer>
  </main>
}
