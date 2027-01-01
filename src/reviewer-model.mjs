// Local fictional appointment scheduling exercise; no health or patient data.
export const STATIONS = Object.freeze([{id:"sample-a",label:"Fictional desk A"},{id:"sample-b",label:"Fictional desk B"}].map(Object.freeze))
export const SLOTS = Object.freeze([{id:"day1-am",label:"Preview day 1 · 10:00"},{id:"day1-pm",label:"Preview day 1 · 14:00"},{id:"day2-am",label:"Preview day 2 · 10:00"}].map(Object.freeze))
export const MODES = Object.freeze(["audio-interface","video-interface"])
export const initialState = () => ({ records: [], nextId: 1, message: "No appointment preview created." })
const exact = (value, keys) => value && typeof value === "object" && !Array.isArray(value) && Object.keys(value).length===keys.length && keys.every(key => Object.hasOwn(value,key))
const reject = (state,message)=>({...state,message})
export function reducePreview(state, action) {
  if (!action || typeof action !== "object") return reject(state,"Invalid preview action.")
  if(action.type==="add"){
    if(!exact(action,["type","station","slot","mode"])||
      !STATIONS.some(s=>s.id===action.station)||!SLOTS.some(s=>s.id===action.slot)||!MODES.includes(action.mode)){
      return reject(state,"Choose only a fictional station, slot and interface.")
    }
    if(state.records.length>=12) return reject(state,"Preview history limit reached; reset to continue.")
    if(state.records.some(r=>r.station===action.station&&r.slot===action.slot&&r.status!=="removed")){
      return reject(state,"That fictional station and slot already has an active preview.")
    }
    const record={id:"preview-"+state.nextId,station:action.station,slot:action.slot,mode:action.mode,status:"draft"}
    return {records:[...state.records,record],nextId:state.nextId+1,message:"Local draft created; no appointment booked."}
  }
  if(action.type==="review"||action.type==="remove"){
    if(!exact(action,["type","id"]) || typeof action.id!=="string") return reject(state,"Invalid preview action.")
    const record=state.records.find(r=>r.id===action.id)
    if(!record) return reject(state,"Preview not found.")
    if(action.type==="review"&&record.status!=="draft") return reject(state,"Only a local draft can be reviewed.")
    if(action.type==="remove"&&record.status==="removed") return reject(state,"Preview already removed.")
    return {...state,records:state.records.map(r=>r.id===record.id?{...r,status:action.type==="review"?"reviewed":"removed"}:r),
      message:action.type==="review"?"UI exercise reviewed; not a consultation or booking.":"Local preview removed."}
  }
  if(action.type==="reset"&&exact(action,["type"]))return initialState()
  return reject(state,"Invalid preview action.")
}
