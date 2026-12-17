  var p = new URLSearchParams(location.search);
  var service = p.get("service") || "Barangay Clearance";
  var copies = p.get("copies") || "1";
  var purpose = p.get("purpose") || "Others";
  var fullName = [p.get("first"), p.get("middle"), p.get("last")]
    .filter(function (x) { return x && x.trim(); })
    .join(" ") || "Juan Dela Sample";

  var nav = performance.getEntriesByType("navigation")[0];
  var reloaded = nav && nav.type === "reload";
  var ref = localStorage.getItem("currentRef");

  if (!reloaded || !ref) {
    var next = Number(localStorage.getItem("lastRef") || 8) + 1;
    localStorage.setItem("lastRef", next);
    ref = "REQ-" + String(next).padStart(3, "0");
    localStorage.setItem("currentRef", ref);
  }

  document.getElementById("cf-name").textContent = fullName;
  document.getElementById("cf-doc").textContent = service;
  document.getElementById("cf-ref").textContent = ref;
  document.getElementById("cf-track").setAttribute(
    "href",
    "status.html?ref=" + ref +
    "&service=" + encodeURIComponent(service) +
    "&copies=" + encodeURIComponent(copies) +
    "&purpose=" + encodeURIComponent(purpose) +
    "&name=" + encodeURIComponent(fullName)
  );