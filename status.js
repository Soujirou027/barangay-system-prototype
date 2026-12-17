function esc(t) {
  var d = document.createElement("div");
  d.textContent = t;
  return d.innerHTML;
}

var requests = {
  "REQ-001": {name: "Juan Sample",     doc: "Barangay Clearance",       date: "Dec 10", copies: 1, purpose: "Employment",                status: "Pending"},
  "REQ-002": {name: "Maria Sample",    doc: "Certificate of Residency", date: "Dec 7",  copies: 1, purpose: "School requirement",        status: "Approved"},
  "REQ-003": {name: "Pedro Sample",    doc: "Certificate of Indigency", date: "Dec 2",  copies: 1, purpose: "Scholarship or assistance", status: "Released"},
  "REQ-004": {name: "Ana Dela Sample", doc: "Barangay Clearance",       date: "Dec 11", copies: 1, purpose: "Government ID application", status: "Pending"}
};

var steps = [
  ["Submitted",    "Natanggap na ang request mo"],
  ["Under Review", "Sinusuri ng staff ang details mo"],
  ["Approved",     "Naaprubahan na ang request"],
  ["Released",     "Ready na sa barangay hall"]
];
var currentStep = {Pending: 1, Approved: 2, Released: 3};

function show(ref) {
  var r = requests[ref];
  var result = document.getElementById("result");
  var nf = document.getElementById("notfound");
  nf.classList.toggle("show", !r);
  result.classList.toggle("show", !!r);
  if (!r) { result.innerHTML = ""; return; }

  var cur = currentStep[r.status];
  var items = steps.map(function (s, n) {
    var cls = n < cur || (n === cur && r.status === "Released") ? "done" : (n === cur ? "current" : "");
    return '<li class="' + cls + '"><b>' + s[0] + '</b><span>' + s[1] + '</span></li>';
  }).join("");

  result.innerHTML =
    '<div class="form-card"><div class="result-head"><div>' +
    '<h2>' + ref + ' · ' + r.doc + '</h2>' +
    '<p>Requested by ' + r.name + '</p>' +
    '<p>Submitted on ' + r.date + ' · ' + r.copies + ' copy · Purpose: ' + r.purpose + '</p></div>' +
    '<span class="badge badge-' + r.status.toLowerCase() + '">' + r.status + '</span></div>' +
    '<ol class="timeline">' + items + '</ol></div>';
}

document.getElementById("track-form").addEventListener("submit", function (e) {
  e.preventDefault();
  show(document.getElementById("track-ref").value.trim().toUpperCase());
});

var params = new URLSearchParams(location.search);
var q = params.get("ref");
if (q) {
  var key = q.toUpperCase();
  if (!requests[key] && params.get("service")) {
    requests[key] = {
      name: esc(params.get("name") || "Juan Dela Sample"),
      doc: esc(params.get("service")),
      date: new Date().toLocaleDateString("en-US", {month: "short", day: "numeric"}),
      copies: esc(params.get("copies") || "1"),
      purpose: esc(params.get("purpose") || "Others"),
      status: "Pending"
    };
  }
  document.getElementById("track-ref").value = q;
  show(key);
}