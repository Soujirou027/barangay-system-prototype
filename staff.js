const requests = [
  {ref:"REQ-001", name:"Juan Sample",        doc:"Barangay Clearance",       date:"Dec 10", copies:1, purpose:"Employment",         claim:"Pick up at barangay hall", status:"Pending"},
  {ref:"REQ-002", name:"Maria Sample",       doc:"Certificate of Residency", date:"Dec 7",  copies:2, purpose:"School requirement", claim:"Pick up at barangay hall", status:"Approved"},
  {ref:"REQ-003", name:"Pedro Sample",       doc:"Certificate of Indigency", date:"Dec 2",  copies:1, purpose:"Scholarship or assistance", claim:"Pick up at barangay hall", status:"Released"},
  {ref:"REQ-004", name:"Ana Dela Sample",    doc:"Barangay Clearance",       date:"Dec 11", copies:1, purpose:"Government ID application", claim:"Home delivery", status:"Pending"},
  {ref:"REQ-005", name:"Jose Sample Jr.",    doc:"Business Permit",          date:"Dec 11", copies:1, purpose:"Others",             claim:"Pick up at barangay hall", status:"Pending"},
  {ref:"REQ-006", name:"Liza Sample",        doc:"Special Permit",           date:"Dec 9",  copies:1, purpose:"Others",             claim:"Pick up at barangay hall", status:"Approved"},
  {ref:"REQ-007", name:"Carlo Sample",       doc:"Certificate of Residency", date:"Dec 5",  copies:1, purpose:"Employment",         claim:"Home delivery", status:"Released"},
  {ref:"REQ-008", name:"Rosa Sample",        doc:"Barangay Clearance",       date:"Dec 4",  copies:3, purpose:"Employment",         claim:"Pick up at barangay hall", status:"Rejected"},
  {ref:"REQ-009", name:"Nilo Sample",        doc:"Blotter",                  date:"Dec 12", copies:1, purpose:"Others",             claim:"Hindi applicable", status:"Pending"},
  {ref:"REQ-010", name:"Tessa Sample",       doc:"Complaint",                date:"Dec 12", copies:1, purpose:"Others",             claim:"Hindi applicable", status:"Approved"}
];

const $ = id => document.getElementById(id);
const badge = s => `<span class="s-badge s-${s.toLowerCase()}">${s}</span>`;
let current = null;

function renderStats(){
  const c = s => requests.filter(r => r.status === s).length;
  $("s-stats").innerHTML = [
    ["Total", requests.length], ["Pending", c("Pending")],
    ["Approved", c("Approved")], ["Released", c("Released")]
  ].map(([l,n]) => `<div class="s-stat"><b>${n}</b><span>${l}</span></div>`).join("");
}

function renderTable(){
  const q = $("s-search").value.trim().toLowerCase();
  const st = $("s-status").value, dc = $("s-doc").value;
  const rows = requests.filter(r =>
    (!q || r.ref.toLowerCase().includes(q) || r.name.toLowerCase().includes(q)) &&
    (!st || r.status === st) && (!dc || r.doc === dc));
  $("s-body").innerHTML = rows.map(r => `
    <tr>
      <td>${r.ref}</td><td>${r.name}</td><td>${r.doc}</td><td>${r.date}</td>
      <td>${badge(r.status)}</td>
      <td><button type="button" class="btn s-view" data-ref="${r.ref}">View</button></td>
    </tr>`).join("");
  $("s-empty").hidden = rows.length > 0;
}

function toast(msg){
  const t = $("s-toast"); t.textContent = msg; t.hidden = false;
  clearTimeout(toast.id); toast.id = setTimeout(() => t.hidden = true, 3500);
}

function openDialog(ref){
  current = requests.find(r => r.ref === ref);
  $("s-d-title").textContent = `${current.ref} · ${current.doc}`;
  $("s-d-list").innerHTML = [
    ["Resident", current.name], ["Date submitted", current.date],
    ["Copies", current.copies], ["Purpose", current.purpose], ["Claim method", current.claim]
  ].map(([k,v]) => `<dt>${k}</dt><dd>${v}</dd>`).join("");
  refreshDialog();
  $("s-dialog").showModal();
}

function refreshDialog(){
  $("s-d-badge").innerHTML = badge(current.status);
  $("s-approve").disabled = current.status !== "Pending";
  $("s-reject").disabled  = current.status !== "Pending";
  $("s-release").disabled = current.status !== "Approved";
}

function setStatus(newStatus, message){
  current.status = newStatus;
  refreshDialog(); renderStats(); renderTable();
  toast(`${current.ref}: ${message}`);
  $("s-dialog").close();
}

$("s-body").addEventListener("click", e => {
  const b = e.target.closest(".s-view"); if (b) openDialog(b.dataset.ref);
});
["s-search","s-status","s-doc"].forEach(id => $(id).addEventListener("input", renderTable));
$("s-close").addEventListener("click", () => $("s-dialog").close());
$("s-approve").addEventListener("click", () => setStatus("Approved", "Approved na (simulated)."));
$("s-release").addEventListener("click", () => setStatus("Released", "Na-release na ang dokumento (simulated)."));
$("s-reject").addEventListener("click", () => setStatus("Rejected", "Na-reject ang request (simulated)."));

renderStats(); renderTable();