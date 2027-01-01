import fs from "node:fs"
import assert from "node:assert/strict"
const html=fs.readFileSync("build/index.html","utf8")
assert.match(html,/connect-src 'none'/);assert.match(html,/form-action 'none'/)
const js=fs.readdirSync("build/assets").filter(name=>name.endsWith(".js")).map(name=>fs.readFileSync("build/assets/"+name,"utf8")).join("\n")
for(const forbidden of ["api.graminswasthya.com","stun.l.google.com","auth_token","refresh_token","send-otp","getUserMedia","EmergencyScreen","SymptomCheckerScreen","VeterinaryDiagnosisScreen"]){assert.ok(!js.includes(forbidden),"Unexpected legacy capability in bundle")}
assert.match(js,/Create local draft/);assert.match(js,/Mark UI reviewed/);console.log("PASS: built reviewer entry excludes legacy health/provider capabilities; CSP denies connections.")
