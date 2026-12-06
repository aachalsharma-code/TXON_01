const machines = [
  {id:"M-001",health:76,risk:71,status:"Warning",action:"Inspect",temp:302,rpm:1820,torque:52,wear:180,hours:600},
  {id:"M-002",health:91,risk:12,status:"Healthy",action:"None",temp:295,rpm:1710,torque:39,wear:72,hours:420},
  {id:"M-003",health:38,risk:84,status:"Critical",action:"Maintenance",temp:315,rpm:2050,torque:70,wear:245,hours:890},
  {id:"M-004",health:86,risk:18,status:"Healthy",action:"None",temp:297,rpm:1760,torque:42,wear:91,hours:510},
  {id:"M-005",health:72,risk:61,status:"Warning",action:"Inspect",temp:305,rpm:1900,torque:57,wear:195,hours:710}
];

const pageMeta = {
  dashboard:["AI-Based Predictive Maintenance System","Machine Health Monitoring for Small-Scale Industries"],
  prediction:["Machine Prediction","AI-assisted machine condition analysis"],
  history:["Machine History","Historical sensor and health trends"],
  analytics:["Analytics","Fleet-level machine health and risk overview"],
  maintenance:["Maintenance Management","Prioritize inspections using predicted machine risk"],
  model:["ML Model Performance","Sample frontend metrics — connect real model results later"],
  about:["About the System","AI + data-driven monitoring for smarter industrial maintenance"]
};

let charts = {};

document.addEventListener("DOMContentLoaded", () => {
  lucide.createIcons();
  updateClock();
  setInterval(updateClock,1000);
  setupNavigation();
  renderImportance();
  renderTable();
  initCharts();
  syncPredictionForms(machines[0]);
  document.getElementById("analyzeBtn").addEventListener("click", () => runPrediction("dashboard"));
  document.getElementById("predAnalyzeBtn").addEventListener("click", () => runPrediction("prediction"));
  document.getElementById("historyMachine").addEventListener("change", e => updateHistory(e.target.value));
  document.getElementById("machineSelect").addEventListener("change", e => loadMachine(e.target.value));
  document.getElementById("predMachineSelect").addEventListener("change", e => loadPredictionMachine(e.target.value));
  document.getElementById("mobileMenu").addEventListener("click",()=>document.getElementById("sidebar").classList.toggle("open"));
});

function updateClock(){
  const now = new Date();
  document.getElementById("dateText").textContent = now.toLocaleDateString("en-IN",{month:"short",day:"numeric",year:"numeric"});
  document.getElementById("timeText").textContent = now.toLocaleTimeString("en-IN",{hour:"2-digit",minute:"2-digit"});
}

function setupNavigation(){
  document.querySelectorAll(".nav-item").forEach(btn => btn.addEventListener("click",()=>showPage(btn.dataset.page)));
  document.querySelectorAll("[data-page-link]").forEach(btn => btn.addEventListener("click",()=>showPage(btn.dataset.pageLink)));
}
function showPage(id){
  document.querySelectorAll(".page").forEach(p=>p.classList.toggle("active",p.id===id));
  document.querySelectorAll(".nav-item").forEach(n=>n.classList.toggle("active",n.dataset.page===id));
  const meta=pageMeta[id]||pageMeta.dashboard;
  document.getElementById("pageTitle").textContent=meta[0];
  document.getElementById("pageSubtitle").textContent=meta[1];
  document.getElementById("sidebar").classList.remove("open");
  setTimeout(()=>Object.values(charts).forEach(c=>c?.resize()),50);
}
function getMachine(id){return machines.find(m=>m.id===id)||machines[0]}
function loadMachine(id){const m=getMachine(id); document.getElementById("temperature").value=m.temp;document.getElementById("rpm").value=m.rpm;document.getElementById("torque").value=m.torque;document.getElementById("toolWear").value=m.wear;document.getElementById("hours").value=m.hours}
function loadPredictionMachine(id){const m=getMachine(id);document.getElementById("predTemp").value=m.temp;document.getElementById("predRpm").value=m.rpm;document.getElementById("predTorque").value=m.torque;document.getElementById("predWear").value=m.wear;document.getElementById("predHours").value=m.hours}
function syncPredictionForms(m){loadMachine(m.id);loadPredictionMachine(m.id)}

function calculatePrediction(data){
  // FRONTEND DEMO ONLY. Replace this function with fetch('/predict', ...) later.
  let risk = 20;
  risk += Math.max(0,(data.temp-295))*1.7;
  risk += Math.max(0,(data.rpm-1750))*0.045;
  risk += Math.max(0,(data.torque-42))*1.25;
  risk += Math.max(0,(data.wear-80))*0.25;
  risk += Math.max(0,(data.hours-400))*0.035;
  risk = Math.max(5,Math.min(96,Math.round(risk)));
  const health=Math.max(4,100-risk+Math.round((data.rpm>=1650&&data.rpm<=1900)?4:0));
  let status=risk>=75?"Critical":risk>=45?"Warning":"Healthy";
  let action=status==="Critical"?"Immediate maintenance":status==="Warning"?"Preventive inspection":"Continue monitoring";
  let concerns=[];
  if(data.wear>150) concerns.push("High tool wear");
  if(data.torque>50) concerns.push("Increased torque");
  if(data.rpm>1950||data.rpm<1550) concerns.push("Abnormal rotational speed");
  if(data.temp>305) concerns.push("Elevated temperature");
  if(data.hours>750) concerns.push("High operating hours");
  if(!concerns.length) concerns=["Parameters within expected operating range"];
  const importance=[
    ["Tool Wear", Math.min(55,Math.max(12,data.wear/5)), "#f0525d"],
    ["Torque", Math.min(38,Math.max(10,data.torque*.5)), "#f59e0b"],
    ["Rotational Speed", Math.min(30,Math.max(8,Math.abs(data.rpm-1750)/5+12)), "#60a5fa"],
    ["Temperature", Math.min(25,Math.max(7,Math.abs(data.temp-295)*1.4)), "#34d399"]
  ];
  const total=importance.reduce((s,x)=>s+x[1],0);
  return {risk,health,status,action,concerns,importance:importance.map(x=>[x[0],Math.round(x[1]/total*100),x[2]])};
}
function readInputs(prefix=""){
  return {temp:+document.getElementById(prefix+"temp".replace("temp","temperature")).value||295};
}
function collectDashboardData(){
  return {temp:+document.getElementById("temperature").value||295,rpm:+document.getElementById("rpm").value||1750,torque:+document.getElementById("torque").value||40,wear:+document.getElementById("toolWear").value||80,hours:+document.getElementById("hours").value||400};
}
function collectPredictionData(){
  return {temp:+document.getElementById("predTemp").value||295,rpm:+document.getElementById("predRpm").value||1750,torque:+document.getElementById("predTorque").value||40,wear:+document.getElementById("predWear").value||80,hours:+document.getElementById("predHours").value||400};
}
function runPrediction(page){
  const data=page==="dashboard"?collectDashboardData():collectPredictionData();
  const result=calculatePrediction(data);
  if(page==="dashboard") updateDashboardPrediction(result);
  else updatePredictionPage(result);
}
function updateDashboardPrediction(r){
  document.getElementById("riskValue").textContent=r.risk+"%";
  document.getElementById("healthValue").textContent=r.health+"%";
  document.getElementById("anomalyValue").textContent=r.status==="Healthy"?"Not detected":"Detected";
  document.getElementById("actionValue").textContent=r.action;
  document.getElementById("statusText").textContent=r.status.toUpperCase();
  document.getElementById("statusMessage").textContent=r.status==="Critical"?"Immediate inspection is recommended.":r.status==="Warning"?"Machine is at risk of failure.":"Machine operating conditions are within the expected range.";
  const box=document.getElementById("statusBox");box.className="status-box "+r.status.toLowerCase();
  document.getElementById("riskRing").style.background=`conic-gradient(${r.status==="Critical"?"#dc2626":r.status==="Warning"?"#f0525d":"#16a34a"} 0 ${r.risk}%,#e7edf5 ${r.risk}% 100%)`;
  document.getElementById("concernsList").innerHTML=r.concerns.map(x=>`<li>${x}</li>`).join("");
  document.getElementById("recommendationBox").innerHTML=`<i data-lucide="wrench"></i><div><strong>${r.status==="Critical"?"Immediate Maintenance":r.status==="Warning"?"Maintenance Recommended":"Routine Monitoring"}</strong><p>${r.action}. Review the abnormal parameters before the next production cycle.</p></div>`;
  renderImportance(r.importance);
  lucide.createIcons();
}
function updatePredictionPage(r){
  document.getElementById("predRisk").textContent=r.risk+"%";document.getElementById("predHealth").textContent=r.health+"%";document.getElementById("predAnomaly").textContent=r.status==="Healthy"?"Not detected":"Detected";document.getElementById("predAction").textContent=r.action;document.getElementById("predStatus").textContent=r.status.toUpperCase();document.getElementById("predMessage").textContent=r.status==="Critical"?"Immediate inspection is recommended.":r.status==="Warning"?"Machine is at risk of failure.":"Machine operating conditions are within the expected range.";document.getElementById("predStatusBox").className="status-box "+r.status.toLowerCase();document.getElementById("predConcerns").innerHTML=r.concerns.map(x=>`<li>${x}</li>`).join("");
  lucide.createIcons();
}
function renderImportance(items){
  const data=items||[["Tool Wear",42,"#f0525d"],["Torque",28,"#f59e0b"],["Rotational Speed",18,"#60a5fa"],["Temperature",12,"#34d399"]];
  const html=data.map(([name,val,color])=>`<div class="importance-row"><span>${name}</span><div class="bar"><span style="width:${val}%;background:${color}"></span></div><b>${val}%</b></div>`).join("");
  const a=document.getElementById("importanceBars");if(a)a.innerHTML=html;
  const b=document.getElementById("analyticsImportance");if(b)b.innerHTML=html;
}
function renderTable(){
  document.getElementById("statusTable").innerHTML=machines.map(m=>`<tr><td><b>${m.id}</b></td><td>${m.health}%</td><td>${m.risk}%</td><td><span class="badge ${m.status.toLowerCase()}">${m.status}</span></td><td>${m.action}</td></tr>`).join("");
}
const labels=["0","5","10","15","20","25","30","35","40","45","50","55"];
function chartBase(type,data,labels,opts={}){return new Chart(data.ctx,{type,data:{labels,datasets:data.datasets},options:{responsive:true,maintainAspectRatio:false,interaction:{mode:"index",intersect:false},plugins:{legend:{display:true,position:"top",labels:{boxWidth:9,font:{size:10}}},tooltip:{enabled:true}},scales:type==="doughnut"?{}:{x:{grid:{color:"#edf1f5"},ticks:{font:{size:9}}},y:{grid:{color:"#edf1f5"},ticks:{font:{size:9}},...opts.y||{}}}}})}
function initCharts(){
  charts.parameters=chartBase("line",{ctx:document.getElementById("parametersChart"),datasets:[
    {label:"Temperature (K)",data:[298,299,300,299,301,300,302,301,302,303,303,304],borderColor:"#ef5b67",backgroundColor:"#ef5b6715",tension:.35,pointRadius:2},
    {label:"RPM",data:[1540,1600,1650,1700,1750,1720,1800,1770,1850,1810,1900,1980],borderColor:"#2563eb",tension:.35,pointRadius:2},
    {label:"Torque (Nm)",data:[35,37,38,39,40,41,44,45,48,49,51,52],borderColor:"#34b77b",tension:.35,pointRadius:2},
    {label:"Tool Wear (min)",data:[55,62,70,75,82,90,101,118,132,150,165,180],borderColor:"#f59e0b",tension:.35,pointRadius:2}
  ]},labels);
  charts.health=chartBase("line",{ctx:document.getElementById("healthChart"),datasets:[{label:"Health Score",data:[95,92,88,85,82,84,80,77,72,65,58,76],borderColor:"#2563eb",backgroundColor:"#2563eb12",fill:true,tension:.35,pointRadius:2}]},labels);
  const hLabels=["1","2","3","4","5","6","7","8","9","10"];
  charts.distribution=chartBase("doughnut",{ctx:document.getElementById("distributionChart"),datasets:[{data:[60,20,20],backgroundColor:["#22c55e","#f59e0b","#dc2626"],borderWidth:0}]},hLabels);
  charts.riskDist=chartBase("doughnut",{ctx:document.getElementById("riskDistributionChart"),datasets:[{data:[6,2,2],backgroundColor:["#22c55e","#f59e0b","#dc2626"],borderWidth:0}]},hLabels);
  initHistoryCharts();
}
function initHistoryCharts(){
  const hist=["0","10","20","30","40","50","60"];
  charts.historyHealth=chartBase("line",{ctx:document.getElementById("historyHealthChart"),datasets:[{label:"Health %",data:[94,91,87,82,79,71,76],borderColor:"#2563eb",tension:.35,pointRadius:3}]},hist);
  charts.historyRisk=chartBase("line",{ctx:document.getElementById("historyRiskChart"),datasets:[{label:"Risk %",data:[12,17,21,29,35,49,71],borderColor:"#ef5b67",tension:.35,pointRadius:3}]},hist);
  charts.historySensor=chartBase("line",{ctx:document.getElementById("historySensorChart"),datasets:[
    {label:"Temperature",data:[296,298,299,301,302,303,302],borderColor:"#ef5b67",tension:.35},
    {label:"RPM",data:[1600,1650,1700,1760,1800,1850,1820],borderColor:"#2563eb",tension:.35},
    {label:"Torque",data:[38,40,42,44,47,50,52],borderColor:"#34b77b",tension:.35}
  ]},hist);
}
function updateHistory(id){
  const m=getMachine(id);
  document.getElementById("histHealth").textContent=m.health+"%";document.getElementById("histRisk").textContent=m.risk+"%";document.getElementById("histHours").textContent=m.hours+" h";
  if(charts.historyHealth){charts.historyHealth.data.datasets[0].data=[Math.min(99,m.health+18),Math.min(98,m.health+13),Math.min(96,m.health+9),m.health+5,m.health+2,Math.max(20,m.health-5),m.health];charts.historyHealth.update()}
  if(charts.historyRisk){charts.historyRisk.data.datasets[0].data=[Math.max(5,m.risk-50),Math.max(8,m.risk-42),Math.max(10,m.risk-34),Math.max(12,m.risk-25),Math.max(15,m.risk-18),Math.max(18,m.risk-8),m.risk];charts.historyRisk.update()}
  if(charts.historySensor){charts.historySensor.data.datasets[0].data=[m.temp-7,m.temp-6,m.temp-5,m.temp-3,m.temp-2,m.temp-1,m.temp];charts.historySensor.data.datasets[1].data=[m.rpm-170,m.rpm-140,m.rpm-100,m.rpm-70,m.rpm-45,m.rpm-20,m.rpm];charts.historySensor.data.datasets[2].data=[m.torque-10,m.torque-8,m.torque-6,m.torque-5,m.torque-3,m.torque-1,m.torque];charts.historySensor.update()}
}
