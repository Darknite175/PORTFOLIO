const projects = [
  {
    number:"01", icon:"⌘", title:"SOC Home Lab",
    summary:"A personal lab environment for practising security monitoring, alert triage and incident investigation.",
    tags:["SOC OPERATIONS","LOG ANALYSIS","BLUE TEAM"],
    why:"To build practical familiarity with the workflow of a Security Operations Centre and understand how defenders monitor systems.",
    objective:"Set up a controlled environment for collecting security events, reviewing alerts and documenting investigation steps.",
    tools:["Lab virtual machines (details to be added)","Operating system and log sources (to be documented)","Monitoring tools (to be confirmed)"],
    actions:["Plan a small isolated lab environment.","Generate or collect representative system and security events.","Review logs and identify unusual activity.","Record investigation steps, observations and lessons learned."],
    skills:["Security monitoring concepts","Log analysis","Alert triage","Technical documentation"],
    outcome:"Project in progress. Add the final lab architecture, screenshots, detection examples and verified findings after completing the build.",
    relevance:"SOC analysts need to interpret telemetry, prioritise alerts and communicate evidence clearly. This lab is designed to practise those core tasks.",
    evidence:["GitHub repository","Lab screenshots","Technical write-up","Architecture diagram"]
  },
  {
    number:"02", icon:"◉", title:"Honeypot & SIEM Threat Detection Lab",
    summary:"A defensive lab concept focused on observing suspicious activity and examining security events through a SIEM workflow.",
    tags:["HONEYPOT","SIEM","THREAT DETECTION"],
    why:"To understand how exposed services attract suspicious activity and how collected events support security investigations.",
    objective:"Deploy a controlled honeypot and examine its event data using a security monitoring workflow.",
    tools:["Honeypot platform (to be specified)","SIEM platform (to be specified)","Isolated virtual lab environment"],
    actions:["Design an isolated and safe lab scope.","Configure the honeypot and event collection.","Review event patterns and identify suspicious behaviour.","Create detection notes and document observations."],
    skills:["Threat observation","Event analysis","SIEM concepts","Detection thinking","Safe lab design"],
    outcome:"Project in progress. Add the platform names, event examples, screenshots and validated findings when the lab is complete.",
    relevance:"Honeypot telemetry and SIEM workflows help defenders understand attacker behaviour, improve detection coverage and investigate suspicious events.",
    evidence:["GitHub repository","SIEM screenshots","Detection write-up","Technical documentation"]
  },
  {
    number:"03", icon:"✉", title:"Phishing Email Investigation",
    summary:"An investigation exercise examining the indicators in a suspicious email and assessing its potential risk.",
    tags:["PHISHING","EMAIL ANALYSIS","THREAT INTEL"],
    why:"Phishing remains a common route for credential theft and malware delivery. I want to practise a structured approach to suspicious messages.",
    objective:"Assess an example phishing email, identify relevant indicators and document a safe investigation.",
    tools:["Email header analysis tools (to be recorded)","URL and domain reputation resources (to be recorded)","Isolated analysis workflow"],
    actions:["Inspect sender details and message headers.","Review links, domains and message characteristics without opening unsafe content.","Identify indicators of compromise and assess the likely objective.","Document findings and recommend appropriate defensive actions."],
    skills:["Email header analysis","Indicator identification","Risk assessment","Incident reporting"],
    outcome:"Project in progress. Add the sample source, redacted evidence, analysis results and conclusions after completing the investigation.",
    relevance:"Employees and security teams rely on clear phishing triage to reduce account compromise, malware infections and financial fraud.",
    evidence:["Investigation write-up","Redacted email screenshots","Indicator list","Repository or lab notes"]
  },
  {
    number:"04", icon:"⌕", title:"Suspicious IP & Windows Brute-Force Investigation",
    summary:"A blue-team investigation into suspicious IP activity and repeated Windows authentication failures.",
    tags:["WINDOWS LOGS","BRUTE FORCE","IOC ANALYSIS"],
    why:"Repeated failed logins and suspicious source addresses are useful scenarios for learning how defenders identify and investigate possible account attacks.",
    objective:"Review relevant Windows security events, examine a suspicious IP indicator and build a concise incident timeline.",
    tools:["Windows Event Viewer or exported event logs (to be confirmed)","IP reputation resources (to be recorded)","Lab environment and investigation notes"],
    actions:["Review relevant authentication events and event details.","Identify repeated failures and related account activity.","Research the suspicious IP using appropriate reputation sources.","Build a timeline and document a proportionate response."],
    skills:["Windows event analysis","Authentication monitoring","IOC research","Timeline building","Incident documentation"],
    outcome:"Project in progress. Add event IDs, redacted log screenshots, the IP research source and verified conclusions.",
    relevance:"Investigating authentication anomalies supports account protection, threat detection and incident response in enterprise environments.",
    evidence:["Windows event screenshots","Investigation write-up","IOC research notes","Technical documentation"]
  }
];

const projectGrid = document.querySelector("#projectGrid");
const dialog = document.querySelector("#projectDialog");
const dialogContent = document.querySelector("#dialogContent");

function renderProjects(){
  projectGrid.innerHTML = projects.map((project,index)=>`
    <article class="project-card" role="button" tabindex="0" data-project="${index}" aria-label="View details for ${project.title}">
      <div class="project-card-top"><span class="project-number">PROJECT / ${project.number}</span><span class="status-progress">IN PROGRESS</span></div>
      <div class="project-icon" aria-hidden="true">${project.icon}</div>
      <h3>${project.title}</h3><p>${project.summary}</p>
      <div class="project-card-bottom"><div class="project-tags">${project.tags.map(tag=>`<span>${tag}</span>`).join("")}</div><span class="open-project">VIEW DETAILS ↗</span></div>
    </article>`).join("");
}

function openProject(index){
  const p = projects[index];
  dialogContent.innerHTML = `
    <span class="dialog-eyebrow">PROJECT ${p.number} / <span class="status-progress">IN PROGRESS</span></span>
    <h2 id="dialogTitle">${p.title}</h2><p class="dialog-intro">${p.summary}</p>
    <div class="detail-grid">
      <section class="detail-block"><h3>01 / WHAT IS THE PROJECT?</h3><p>${p.summary}</p></section>
      <section class="detail-block"><h3>02 / WHY I’M BUILDING IT</h3><p>${p.why}</p></section>
      <section class="detail-block"><h3>03 / OBJECTIVE</h3><p>${p.objective}</p></section>
      <section class="detail-block"><h3>04 / TOOLS & TECHNOLOGIES</h3><ul>${p.tools.map(x=>`<li>${x}</li>`).join("")}</ul></section>
      <section class="detail-block"><h3>05 / WHAT I’M DOING</h3><ul>${p.actions.map(x=>`<li>${x}</li>`).join("")}</ul></section>
      <section class="detail-block"><h3>06 / SKILLS DEVELOPED</h3><ul>${p.skills.map(x=>`<li>${x}</li>`).join("")}</ul></section>
      <section class="detail-block"><h3>07 / OUTCOME</h3><p>${p.outcome}</p></section>
      <section class="detail-block"><h3>08 / REAL-WORLD RELEVANCE</h3><p>${p.relevance}</p></section>
    </div>
    <h3 class="dialog-eyebrow" style="margin-top:28px">09 / EVIDENCE & RESOURCES</h3>
    <div class="evidence-list">
      <a href="https://github.com/Darknite175" target="_blank" rel="noopener">GitHub profile ↗</a>
      ${p.evidence.map(item=>`<span class="placeholder">${item.toUpperCase()} / ADD LINK</span>`).join("")}
    </div>
    <p class="dialog-note">Evidence links are placeholders until you add a real repository, screenshot, write-up, demo or document. No project results or tool versions have been assumed.</p>`;
  dialog.showModal();
}

renderProjects();
projectGrid.addEventListener("click",event=>{
  const card=event.target.closest("[data-project]");
  if(card) openProject(Number(card.dataset.project));
});
projectGrid.addEventListener("keydown",event=>{
  const card=event.target.closest("[data-project]");
  if(card && (event.key==="Enter" || event.key===" ")){event.preventDefault();openProject(Number(card.dataset.project));}
});
document.querySelector(".dialog-close").addEventListener("click",()=>dialog.close());
dialog.addEventListener("click",event=>{if(event.target===dialog)dialog.close();});
document.querySelectorAll("[data-placeholder]").forEach(link=>link.addEventListener("click",event=>event.preventDefault()));

const menuToggle=document.querySelector(".menu-toggle");
const nav=document.querySelector(".nav");
menuToggle.addEventListener("click",()=>{
  const isOpen=nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded",String(isOpen));
});
nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded","false");
}));
document.querySelector("#year").textContent=new Date().getFullYear();
