const initialUsers=[
{name:"Olivia Rhye",email:"olivia@northstar.io",role:"Admin",status:"Active",joined:"Jan 12, 2026",initials:"OR"},
{name:"Phoenix Baker",email:"phoenix@northstar.io",role:"Editor",status:"Active",joined:"Feb 03, 2026",initials:"PB"},
{name:"Lana Steiner",email:"lana@northstar.io",role:"Viewer",status:"Pending",joined:"Feb 18, 2026",initials:"LS"},
{name:"Demi Wilkinson",email:"demi@northstar.io",role:"Editor",status:"Active",joined:"Mar 02, 2026",initials:"DW"},
{name:"Candice Wu",email:"candice@northstar.io",role:"Viewer",status:"Active",joined:"Mar 14, 2026",initials:"CW"}
];
let users=JSON.parse(localStorage.getItem("northstarUsers")||"null")||initialUsers;
const $=s=>document.querySelector(s);
$("#today").textContent=new Date().toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"});
function renderChart(){let vals=$("#period").value==="Last 7 days"?[38,55,48,70,60,82,95]:[28,42,35,56,49,68,75];let labels=$("#period").value==="Last 7 days"?["Mon","Tue","Wed","Thu","Fri","Sat","Sun"]:["W1","W2","W3","W4","W5","W6","W7"];$("#chart .bars").innerHTML=vals.map(v=>`<div class="bar" style="height:${v}%"></div>`).join("");$("#chart .x-labels").innerHTML=labels.map(x=>`<span>${x}</span>`).join("")}
function renderUsers(){let q=$("#userSearch").value.toLowerCase(),role=$("#roleFilter").value;let list=users.filter(u=>(role==="All"||u.role===role)&&(u.name.toLowerCase().includes(q)||u.email.toLowerCase().includes(q)));$("#userRows").innerHTML=list.map(u=>`<tr><td><div class="person"><span class="mini-avatar">${u.initials}</span><span>${u.name}<br><small style="font-weight:400;color:#a0a2b0">${u.email}</small></span></div></td><td><span class="role-pill">${u.role}</span></td><td><span class="status ${u.status==="Pending"?"pending":""}">${u.status}</span></td><td>${u.joined}</td><td class="row-actions"><button data-remove="${users.indexOf(u)}" title="Remove member">···</button></td></tr>`).join("")||`<tr><td colspan="5">No team members match your search.</td></tr>`;$("#totalUsers").textContent=(1248+users.length-initialUsers.length).toLocaleString();$("#activeUsers").textContent=(986+users.filter(u=>u.status==="Active").length-initialUsers.filter(u=>u.status==="Active").length).toLocaleString();$("#pendingUsers").textContent=24+users.filter(u=>u.status==="Pending").length-initialUsers.filter(u=>u.status==="Pending").length}
function save(){localStorage.setItem("northstarUsers",JSON.stringify(users));renderUsers()}
function toast(s){$("#toast").textContent=s;$("#toast").classList.add("show");setTimeout(()=>$("#toast").classList.remove("show"),2000)}
function closeModal(){$("#modal").classList.remove("open")}
$("#period").onchange=renderChart;$("#userSearch").oninput=renderUsers;$("#roleFilter").onchange=renderUsers;
$("#addUserBtn").onclick=()=>$("#modal").classList.add("open");$("#modalClose").onclick=closeModal;$("#cancelBtn").onclick=closeModal;$("#modal").onclick=e=>{if(e.target===$("#modal"))closeModal()};
$("#userForm").onsubmit=e=>{e.preventDefault();let name=$("#name").value.trim(),email=$("#email").value.trim();if(users.some(u=>u.email.toLowerCase()===email.toLowerCase())){toast("That email is already in the team");return}users.unshift({name,email,role:$("#role").value,status:"Active",joined:new Date().toLocaleDateString("en-US",{month:"short",day:"2-digit",year:"numeric"}),initials:name.split(" ").map(x=>x[0]).slice(0,2).join("").toUpperCase()});save();e.target.reset();closeModal();toast("Team member added")};
$("#userRows").onclick=e=>{let i=e.target.dataset.remove;if(i===undefined)return;if(confirm("Remove "+users[i].name+" from this demo workspace?")){users.splice(Number(i),1);save();toast("Team member removed")}};
$("#logoutBtn").onclick=()=>toast("Demo mode: no account is connected");
renderChart();renderUsers();