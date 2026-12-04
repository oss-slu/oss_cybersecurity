(function () {
'use strict';
/* Security @ Open Source with SLU: the home page.

   Where the page's content comes from, so that nobody has to edit this file to keep it current:
   1. Projects, the picture, the project cards and the first two numbers: the dated snapshot files in
      docs/audits/code-futures/ (YYYY-MM-DD-snapshot.json). For each project in the newest snapshot the page shows
      the fullest reading it has, meaning the snapshot with the fewest "unreadable" practices for that project,
      and the newer one when two are equally full. A sweep run without organization credentials therefore adds
      projects but does not erase what a fuller sweep could see.
   2. The library and the count of published documents: the list of files that GitHub's site build writes into
      index.html (the block with id "site-data").
   3. The two values no file can supply (the number of automated bill-of-materials builds, and the semester):
      docs/_data/site.yml.
   If any of these cannot be read, the page uses the copy below, taken on 2026-12-04, so it never comes up empty. */
var SETTINGS = {"radius": 16, "width": 1200, "mono": true, "wash": 11, "joins": {"doors": {"t": "tilt", "d": 70, "f": false, "e": "soft", "es": 60, "er": 36}, "numbers": {"t": "tilt", "d": 70, "f": true, "e": "none", "es": 60, "er": 36}, "library": {"t": "hard", "d": 24, "f": false, "e": "shadow", "es": 60, "er": 36}, "footer": {"t": "tilt", "d": 70, "f": false, "e": "halo", "es": 60, "er": 36}}, "ground": "ice", "grand": true, "fount": true, "accent": "gold", "room": 130, "gap": 0, "thread": "both", "thCover": "right", "thStrength": 26, "thSpace": 13, "dSurf": "tint", "libSurf": "ground", "nameSize": 24, "barPad": 11, "navGap": 28, "nameOne": true, "hero": "wide", "hSurf": "none", "heroH": 820, "heroTW": 500, "heroVA": "center", "heroTY": -20, "heroTX": 56, "heroTop": 0, "heroBot": 0, "heroSub": true, "heroBtn2": true, "headText": "Open source, openly audited.", "subText": "We are the security team for Open Source with SLU. Every audit, guide and bill of materials we produce is published here.", "headSize": 72, "cWaves": 2, "scatter": 50, "cTwist": 0, "cLean": 0, "cEven": false, "spread": 140, "ring": 130, "spin": true, "speed": 3, "mRoll": 3, "mWave": 3, "mBreathe": 3, "sizeBy": true, "block": 58, "depth": 135, "fillIn": 66, "fillOp": 65, "names": "gate", "nCount": 5, "nPace": 3, "nOrder": "alpha", "nEvery": 2, "lSurf": "blue", "lSize": 14, "lRound": 5, "lDist": 210, "lLead": true, "ctl": "off", "card": "near", "hit": 12, "cardLine": true, "vizX": 60, "vizY": 25, "zoom": 120, "tilt": 24, "vEnd": "behind", "vBleed": 140, "vFade": 0, "caption": "edge", "capX": 100, "capY": 100, "capW": 320, "capSurf": "line", "capSize": 12, "capLay": "row", "capTitle": true, "capDate": false, "legend": false, "capLink": true, "dlay": "slant", "dCellH": 195, "dShadow": 35, "dGlyph": 48, "dGap": 12, "dDiv": true, "dNum": true, "da": {"tone": "grad", "icon": "grid", "num": false, "text": true}, "dg": {"tone": "grand", "icon": "book", "num": false, "text": true}, "cTone": "beige", "numbers": "even", "numTone": "fount", "numAlign": "center", "numSize": 85, "nums": [true, true, true, true], "numSrc": false, "libFrame": "raised", "libHead": "rule", "libPlace": "centre", "libW": 1380, "libLift": 0, "libPad": 8, "libKW": 275, "libPW": 340, "libData": true, "libTeam": true, "libDense": 40, "libH": 540, "fTone": "grand", "fLogoSize": 120, "fSpace": "pushed", "fGut": 52, "fCol": "side", "fBase": "bar", "fBtn": "outline", "fBarLine": false, "fTop": 58, "fBot": 24, "fGapLogo": 24, "fGapBrand": 92, "fGapCol": 8, "fLink": 6, "fHead": 8, "fBaseLine": 12, "order": ["doors", "numbers", "library"], "show": {"doors": true, "numbers": true, "library": true}, "nSpot": "dir", "nAng": 330, "nWide": 360, "nPX": 50, "nPY": 75, "nRad": 420, "nHold": 50, "nMark": false, "sAng": 320, "cardAt": "near", "cSide": "below", "cDist": 112, "cOff": -32, "cX": 70, "cY": 30, "sMove": 0, "hMove": 0, "sGrow": 118, "dDown": 0, "dBelow": 0, "capB": 14, "num3": "kept", "pw": 0, "rz": "scale", "designW": 1100, "rzB": 900, "rzS": "behind", "notes": {}};
var PROBE_NAMES = {"practice.readme": "README", "practice.contributing": "Contributing guide", "practice.code_of_conduct": "Code of conduct", "practice.license": "Licence", "practice.pull_request_template": "Pull request template", "practice.security_policy": "Security policy", "practice.issue_template": "Issue template", "practice.readme_sections": "README sections", "ci.present": "Continuous integration (CI)", "lint": "Linter", "format": "Formatter", "test.unit": "Unit tests", "test.integration": "Integration tests", "test.e2e": "End-to-end tests", "test.coverage": "Coverage", "test.mutation": "Mutation testing", "structure.hotspots": "Hotspots", "structure.change_coupling": "Change coupling", "structure.untested_modules": "Untested modules", "structure.cohesion": "Cohesion", "structure.blast_radius": "Blast radius", "structure.tidy_first": "Tidy first", "structure.duplication": "Duplication", "structure.complexity": "Complexity", "review.required": "Review required", "review.practiced": "Review practiced", "security.sast": "Static application security testing (SAST)", "security.token_permissions": "Workflow token permissions", "security.workflow_safety": "Workflow safety", "deps.update_tool": "Dependency update tool", "deps.known_vulnerabilities": "Known vulnerabilities", "quality.project": "Quality project", "quality.gate": "Quality gate", "quality.hotspots_reviewed": "Security hotspots reviewed"};
var FALLBACK = { R: [["civickit","PPAPAAPPEEPEEAAAPPPPPPUUUUUUUUUUUU",13,"2026-11-23"],["core_desk","AAAPAPAUUEAPAPAAPPPPPPPPUEEAEEPEEA",16,"2026-11-02"],["cv_zebrafish","PPPPPPPPUAAEAAAAPPPPPPPPUPEEEAAEEA",14,"2026-11-02"],["dads","PAAPPPPPUEAEAAEAPPPAPPPPUEAEEEPEEA",27,"2026-11-02"],["DigitalBoneBox","PPAPPPPPUEAPAAAAPPPAPPAPUEAEEEPEEA",28,"2026-11-02"],["geo-enricher","PPAPAAPPUAEEAAAAPPPPPPUUUPAEEEPUUU",8,"2026-11-02"],["GradEval360","PPPPPAPPUPPEAAAAPAPAPPAPUEEEEAPEEA",8,"2026-11-02"],["lrda_mobile","PAAPAAAPUEPEAAAAPPPPPPAPUPEAEEPEEA",17,"2026-11-02"],["lrda_website","PPPPAAAPUPPPAPAAPPPAPPAPUEEAEEAEEA",20,"2026-11-02"],["material-derailleur","PPPPPAPPUPEEAAAAPPPAPPPPUUEAEEPEEA",36,"2026-11-02"],["mechatronics-vr","PPPPPPPPUPEAAAAAPPAAPPAPUPEEEAAEEA",10,"2026-11-02"],["mithridatium","PPPPPAPPUEAEAAPAPPPPPPAPUPEEEAPEEA",16,"2026-11-02"],["oss_dev_analytics","AAAPAAPUUEAEAAAAPAPAPPAPUPEAEEPEEA",11,"2026-11-02"],["oss-orb","PPAPAAPPUPEAAAAAPPPPPPAPUAAEEAPEEA",2,"2026-11-02"],["oss-slu.github.io","PAAAAAAPEAAAAAAAPPPPPPUUUUUUUUUUUU",89,"2026-11-23"],["pao_surgery_simulator","PPPPPPPPUAAEAAAAPPPPPPAPUEEAEEPEEA",14,"2026-11-02"],["PilotDataSynchronization","PPPAPAPPUPEPAAAAPPPPPPPPUEAEEEPEEA",17,"2026-11-02"],["repoexplorer","PPAPAAPPUEEEAAAAPPPAPPAPUPEEEAPEEA",12,"2026-11-02"],["SpeechTranscription","PAAPPAPPUEAAAAAAPPPAPPAPUEAAEAAEEA",27,"2026-11-02"],["shelter_volunteers","PPPPPAPPUEEEAAAAPPPPPPAPUPEAEEPEEA",33,"2026-11-02"],["TheHealthApp","PPAPAAAPUEPEAAAAPAPAPPAPUEAAEEPEEA",13,"2026-11-02"],["TULIP","PPPPAAAPUEAAAAAAPPPPPPAPUPEEEAPEEA",5,"2026-11-02"]], LIB: [["A","Branch Protection Compliance Matrix — Fall 2026","audits/branch_protection_compliance_matrix_fall2026.md","audits/branch_protection_compliance_matrix_fall2026.html","p",36099,"2026-11-13"],["A","Code Futures Practice Matrix — Fall 2026","audits/code_futures_practice_matrix_fall2026.md","audits/code_futures_practice_matrix_fall2026.html","p",11298,"2026-11-23"],["A","Code Futures Snapshots","audits/code-futures/README.md","audits/code-futures/","p",2003,"2026-11-23"],["A","SonarQube Quality Gate Matrix - Fall 2026","audits/sonarqube_quality_gate_matrix_fall2026.md","audits/sonarqube_quality_gate_matrix_fall2026.html","p",3940,"2026-11-23"],["A","2026-11-02 snapshot","audits/code-futures/2026-11-02-snapshot.json","audits/code-futures/2026-11-02-snapshot.json","j",279405,"2026-11-23"],["A","2026-11-23 snapshot","audits/code-futures/2026-11-23-snapshot.json","audits/code-futures/2026-11-23-snapshot.json","j",230252,"2026-11-23"],["A","Branch protection audit fall2026","audits/branch_protection_audit_fall2026.json","audits/branch_protection_audit_fall2026.json","j",65403,"2026-11-13"],["G","Branch Protection Guide","standards/branch-protection-guide.md","standards/branch-protection-guide.html","p",10350,"2026-11-13"],["G","Credential Hygiene and Secret Leak Remediation Guide","guides/credential_hygiene_and_remediation_guide.md","guides/credential_hygiene_and_remediation_guide.html","p",42724,"2026-11-25"],["G","Dependency Pinning and Deterministic Lockfile Guide","standards/dependency-pinning-guide.md","standards/dependency-pinning-guide.html","p",7601,"2026-11-11"],["G","Branch protection baseline","standards/branch-protection-baseline.ruleset.json","standards/branch-protection-baseline.ruleset.json","j",597,"2026-11-13"],["C","Case Study: Automating SBOMs and Build Attestation at Open Source with SLU","case_studies/sbom_automation_case_study_fall2026.md","case_studies/sbom_automation_case_study_fall2026.html","p",36812,"2026-11-14"],["C","Case Study: Secret Scanning and Push Protection at Open Source with SLU","case_studies/secret_scanning_push_protection_case_study_fall2026.md","case_studies/secret_scanning_push_protection_case_study_fall2026.html","p",34592,"2026-11-23"],["W","Governing Open Source on a Semester Clock","white_papers/cybersecurity_governance_white_paper.md","white_papers/cybersecurity_governance_white_paper.html","p",37656,"2026-11-14"],["W","Zero-Trust Secret Governance for University Open-Source Programs","white_papers/zero_trust_secret_governance_white_paper.md","white_papers/zero_trust_secret_governance_white_paper.html","p",61733,"2026-11-24"],["P","Access control policy","access_control_policy.pdf","access_control_policy.pdf","d",80987,"2026-04-29"],["P","Incident response plan","incident_response_plan.pdf","incident_response_plan.pdf","d",111381,"2026-05-11"],["P","Security Controls Inventory — Open Source with SLU","security_controls_inventory.md","security_controls_inventory.html","p",4385,"2026-11-13"],["P","Security Risk Register","risk_assessment.md","risk_assessment.html","p",8177,"2026-11-13"],["R","SAML Impact Report","SAML_Impact_Report.pdf","SAML_Impact_Report.pdf","d",67508,"2026-03-06"],["S","core_desk · notes","sbom/core_desk-sbom-readme.md","sbom/core_desk-sbom-readme.html","p",1523,"2026-09-27"],["S","DigitalBoneBox · notes","sbom/DigitalBoneBox-sbom-readme.md","sbom/DigitalBoneBox-sbom-readme.html","p",3303,"2026-09-28"],["S","GradEval360 · notes","sbom/GradEval360-sbom-readme.md","sbom/GradEval360-sbom-readme.html","p",1060,"2026-09-21"],["S","material-derailleur · notes","sbom/material-derailleur-sbom-readme.md","sbom/material-derailleur-sbom-readme.html","p",10015,"2026-09-26"],["S","mechatronics_vr · notes","sbom/mechatronics_vr-sbom-readme.md","sbom/mechatronics_vr-sbom-readme.html","p",5005,"2026-09-28"],["S","saltify · notes","sbom/saltify-sbom-readme.md","sbom/saltify-sbom-readme.html","p",7972,"2026-09-21"],["S","shelter_volunteers · notes","shelter_volunteers-sbom-readme.md","shelter_volunteers-sbom-readme.html","p",1493,"2026-09-30"],["S","core_desk · data","sbom/core_desk-sbom.spdx.json","sbom/core_desk-sbom.spdx.json","j",9872368,"2026-09-22"],["S","DigitalBoneBox · data","sbom/DigitalBoneBox-sbom.spdx.json","sbom/DigitalBoneBox-sbom.spdx.json","j",364653,"2026-09-28"],["S","GradEval360 · data","sbom/GradEval360-sbom.spdx.json","sbom/GradEval360-sbom.spdx.json","j",1117621,"2026-09-21"],["S","material-derailleur · data","sbom/material-derailleur-sbom.spdx.json","sbom/material-derailleur-sbom.spdx.json","j",9177847,"2026-09-25"],["S","mechatronics_vr · data","sbom/mechatronics_vr.spdx.json","sbom/mechatronics_vr.spdx.json","j",9848,"2026-09-28"],["S","saltify · data","sbom/saltify-sbom.spdx.json","sbom/saltify-sbom.spdx.json","j",683713,"2026-09-21"],["S","shelter_volunteers · data","shelter_volunteers-sbom.spdx.json","shelter_volunteers-sbom.spdx.json","j",3477725,"2026-09-28"],["T","Henehan Sprint 1 documentation","henehan_Sprint 1 documentation.pdf","henehan_Sprint 1 documentation.pdf","d",67399,"2026-03-16"],["T","Henehan sprint 2 documentation","henehan_sprint 2 documentation.pdf","henehan_sprint 2 documentation.pdf","d",69826,"2026-03-16"],["T","SOSS Roadmap Sp26","SOSS_Roadmap_Sp26.pdf","SOSS_Roadmap_Sp26.pdf","d",119783,"2026-01-26"],["T","SOSS Team Working Agreement Spr26","SOSS_Team_Working_Agreement_Spr26.pdf","SOSS_Team_Working_Agreement_Spr26.pdf","d",63617,"2026-02-04"]], SWEEP: '2026-11-23', sbom: 16, semester: 'Fall 2026', snaps: ['audits/code-futures/2026-11-02-snapshot.json', 'audits/code-futures/2026-11-23-snapshot.json'], renamed: { 'enroll-dash': 'geo-enricher' } };

function probeName(id) { return PROBE_NAMES[id] || String(id).replace(/^[a-z_]+\./, '').replace(/[._]+/g, ' ').replace(/^./, function (c) { return c.toUpperCase(); }); }
function siteData() {
  try { var j = JSON.parse(document.getElementById('site-data').textContent); if (j && j.files && j.pages) return j; } catch (e) { }
  return null;
}
/* one library entry: [kind, title, path, address, format, size, last change] */
function libEntry(path, url, title, size) {
  var base = path.split('/').pop(), folder = path.indexOf('/') >= 0 ? path.split('/')[0] : '', ext = (base.match(/\.([a-z0-9]+)$/i) || ['', ''])[1].toLowerCase();
  var fmt = { md: 'p', pdf: 'd', json: 'j' }[ext]; if (!fmt || folder === 'assets') return null;
  var kind, sb = base.match(/^(.+?)(-sbom-readme\.md|-sbom\.spdx\.json|\.spdx\.json)$/);
  if (sb) { kind = 'S'; title = sb[1] + (ext === 'md' ? ' · notes' : ' · data'); }
  else if (folder === 'audits') kind = 'A';
  else if (folder === 'standards' || folder === 'guides') kind = 'G';
  else if (folder === 'case_studies') kind = 'C';
  else if (folder === 'white_papers') kind = 'W';
  else if (folder === 'sbom') kind = 'S';
  else if (/policy|plan|risk|controls/i.test(base)) kind = 'P';
  else if (/report/i.test(base)) kind = 'R';
  else if (/^(?:soss|henehan)/i.test(base) || /sprint|agreement|roadmap/i.test(base)) kind = 'T';
  else kind = 'O';
  if (!title) {
    var stem = base.replace(/\.(spdx\.json|ruleset\.json|json|pdf|md)$/i, '');
    title = /^\d{4}-\d\d-\d\d/.test(stem) ? stem.replace('-snapshot', ' snapshot') : stem.replace(/[_-]+/g, ' ').trim().replace(/^./, function (c) { return c.toUpperCase(); });
  }
  return [kind, String(title), path, url, fmt, size || 0, ''];
}
function libFrom(site) {
  var out = [], seen = {}, add = function (e) { if (e && !seen[e[2]]) { seen[e[2]] = 1; out.push(e); } };
  site.pages.forEach(function (p) { if (p && /\.md$/i.test(p.p || '')) add(libEntry(String(p.p).replace(/^\//, ''), String(p.u || '').replace(/^\//, ''), p.t, 0)); });
  site.files.forEach(function (f) { var p = String(f && f.p || '').replace(/^\//, ''); if (/\.(pdf|json)$/i.test(p)) add(libEntry(p, p, '', 0)); });
  var order = 'AGCWPRSTO';
  out.sort(function (a, b) { return order.indexOf(a[0]) - order.indexOf(b[0]) || (a[4] === 'j') - (b[4] === 'j') || (a[1].toLowerCase() < b[1].toLowerCase() ? -1 : 1); });
  return out.length ? out : null;
}
/* the rule in point 1 above */
function mergeSnapshots(snaps, renamed) {
  snaps.sort(function (a, b) { return a.date < b.date ? -1 : 1; });
  var newest = snaps[snaps.length - 1], ids = newest.data.reports[0].probes.map(function (p) { return p.id; }), L = { enforced: 'E', present: 'P', absent: 'A', unreadable: 'U' };
  var canon = function (r) { var n = String(r.repository).split('/').pop(); return renamed && renamed[n] || n; };
  var R = newest.data.reports.map(function (rep) {
    var name = canon(rep), best = null;
    snaps.forEach(function (sn) {
      sn.data.reports.forEach(function (r2) {
        if (canon(r2) !== name) return;
        var m = {}; r2.probes.forEach(function (p) { m[p.id] = p.outcome; });
        var row = ids.map(function (k) { return L[m[k]] || 'U'; }).join(''), un = row.split('U').length - 1;
        if (!best || un <= best.un) best = { un: un, row: row, c: r2.contributors || 0, date: sn.date };
      });
    });
    return [name, best.row, best.c, best.date];
  });
  if (!R.length || !ids.length) throw new Error('empty snapshot');
  return { R: R, NQ: ids.length, PROBES: ids.map(probeName), SWEEP: newest.date };
}
function loadSnapshots(site) {
  var re = /(^|\/)audits\/code-futures\/(\d{4}-\d\d-\d\d)-snapshot\.json$/, list = [];
  if (site) site.files.forEach(function (f) { var p = String(f && f.p || '').replace(/^\//, ''); if (re.test(p)) list.push(p); });
  if (!list.length) list = FALLBACK.snaps.slice();
  if (!window.fetch) return Promise.reject(new Error('no fetch'));
  return Promise.all(list.map(function (p) {
    return fetch(p).then(function (r) { if (!r.ok) throw new Error(p); return r.json(); }).then(function (j) {
      if (!j || !/^code-futures\//.test(j.schema || '') || !j.reports || !j.reports.length) throw new Error('not a snapshot: ' + p);
      return { date: p.match(re)[2], data: j };
    }).catch(function () { return null; }); /* one unreadable file does not cost the others */
  })).then(function (snaps) { snaps = snaps.filter(Boolean); if (!snaps.length) throw new Error('no snapshot could be read'); return mergeSnapshots(snaps, site && site.renamed || FALLBACK.renamed); });
}
function boot() {
  var site = siteData(), lib = site && libFrom(site), done = false;
  var base = { LIB: lib || FALLBACK.LIB, live: !!lib, sbom: site && site.sbom_builds || FALLBACK.sbom, semester: site && site.semester || FALLBACK.semester };
  var go = function (snap) {
    if (done) return; done = true;
    var d = snap || { R: FALLBACK.R, NQ: FALLBACK.R[0][1].length, PROBES: Object.keys(PROBE_NAMES).map(probeName), SWEEP: FALLBACK.SWEEP };
    for (var k in base) d[k] = base[k];
    start(d);
  };
  loadSnapshots(site).then(go, function () { go(null); });
  setTimeout(function () { go(null); }, 3500);
}
function start(DATA) {

var OSS = 'assets/oss-logo.png';
var BASE = './';
var GH = 'https://github.com/oss-slu/oss_cybersecurity/commits/main/docs/';
var ADV = 'https://github.com/oss-slu/oss_cybersecurity/security/advisories/new';
var MATRIX = BASE + 'audits/code_futures_practice_matrix_fall2026.html';
var PROBES = DATA.PROBES;
var OUT = { E: 'enforced', P: 'present', A: 'absent', U: 'unreadable' };
var R = DATA.R;
var NP = R.length, NQ = DATA.NQ, N = NP * NQ;
var G = { grid: '<rect x="6" y="6" width="52" height="52" rx="5"/><path d="M6 23h52M6 41h52M23 6v52M41 6v52"/>', branch: '<path d="M16 8v48M16 22c0 14 22 8 22 22v12M38 44c0-14 14-8 14-26V8"/><circle cx="16" cy="8" r="4"/><circle cx="52" cy="8" r="4"/>', gate: '<path d="M8 58V32a24 24 0 0148 0v26M20 58V32a12 12 0 0124 0v26"/>', shield: '<path d="M32 6l22 8v16c0 14-9 22-22 28C19 52 10 44 10 30V14z"/><path d="M32 20v24"/>', pin: '<rect x="6" y="10" width="18" height="18" rx="3"/><rect x="40" y="10" width="18" height="18" rx="3"/><rect x="23" y="38" width="18" height="18" rx="3"/><path d="M24 19h16M32 19v19"/>', key: '<circle cx="20" cy="32" r="12"/><path d="M32 32h26M48 32v10M56 32v7"/>', stack: '<path d="M8 20l24-12 24 12-24 12zM8 32l24 12 24-12M8 44l24 12 24-12"/>', scan: '<path d="M6 16h52M6 32h30M6 48h52"/><rect x="42" y="25" width="16" height="14" rx="3"/>', clock: '<circle cx="32" cy="32" r="24"/><path d="M32 32V14M32 32l13 8"/>', zero: '<ellipse cx="32" cy="32" rx="15" ry="24"/><path d="M22 48l20-32"/>', book: '<path d="M32 14v42M32 14c-6-5-14-6-24-6v42c10 0 18 1 24 6 6-5 14-6 24-6V8c-10 0-18 1-24 6z"/>', page: '<path d="M14 6h26l12 12v40H14z"/><path d="M40 6v12h12M22 30h22M22 40h22M22 50h14"/>', policy: '<path d="M12 6h40v52H12z"/><path d="M22 18h20M22 28h20"/><circle cx="32" cy="44" r="7"/>', people: '<circle cx="22" cy="22" r="8"/><circle cx="44" cy="24" r="6"/><path d="M6 54c0-10 7-16 16-16s16 6 16 16M42 38c8 0 14 5 14 14"/>', chart: '<path d="M8 8v48h48"/><path d="M20 46V32M32 46V20M44 46V28"/>', data: '<path d="M24 8c-8 0-8 6-8 12s-2 12-8 12c6 0 8 6 8 12s0 12 8 12M40 8c8 0 8 6 8 12s2 12 8 12c-6 0-8 6-8 12s0 12-8 12"/>', folder: '<path d="M6 14h20l6 8h26v30H6z"/>' };
var DOCS = [['Branch Protection Compliance Matrix', 'audits/branch_protection_compliance_matrix_fall2026.html', 'branch'], ['Code Futures Practice Matrix', 'audits/code_futures_practice_matrix_fall2026.html', 'grid'], ['SonarQube Quality Gate Matrix', 'audits/sonarqube_quality_gate_matrix_fall2026.html', 'gate'], ['Branch Protection Guide', 'standards/branch-protection-guide.html', 'shield'], ['Dependency Pinning and Deterministic Lockfile Guide', 'standards/dependency-pinning-guide.html', 'pin'], ['Credential Hygiene and Secret Leak Remediation Guide', 'guides/credential_hygiene_and_remediation_guide.html', 'key']];
var BLK = { a: { t: 'Three audits', p: 'Branch protection, development practice and code quality, checked across the same ' + R.length + ' repositories.', from: 0, key: 'da' }, g: { t: 'Three guides', p: 'Branch protection, dependency pinning and credential hygiene, written for project leads and students.', from: 3, key: 'dg' } };
/* the library: every file in docs/ on origin/main at c038124, read 2026-12-03. [kind, title, path, url, format, bytes, last change] */
var LIB = DATA.LIB;
var KINDS = [['A', 'Audits', 'grid', 'Audit'], ['G', 'Guides and standards', 'book', 'Guide'], ['C', 'Case studies', 'scan', 'Case study'], ['W', 'White papers', 'page', 'White paper'], ['P', 'Policies', 'policy', 'Policy'], ['R', 'Reports', 'chart', 'Report'], ['S', 'Bills of materials', 'stack', 'Bill of materials'], ['T', 'Team records', 'people', 'Team record']];
var KN = {}; KINDS.forEach(function (k) { KN[k[0]] = k; });
var FMT = { p: 'Web page', d: 'Download', j: 'Data' };
var FOLD = { audits: 'Audits', 'code-futures': 'Code futures snapshots', case_studies: 'Case studies', guides: 'Guides', standards: 'Standards', white_papers: 'White papers', sbom: 'Bills of materials' };
var NV = [String(R.length), String(NQ), String(DATA.sbom), String(LIB.filter(function (d) { return 'AGCW'.indexOf(d[0]) >= 0 && d[4] === 'p' && !/readme/i.test(d[2]); }).length)];
var CAPL = ['repositories audited this semester', 'practices checked in each one', 'now build a Software Bill of Materials (SBOM) automatically, up from 0', 'audits, guides and papers published'];
var CAP2 = ['repositories<br>audited this semester', 'practices checked<br>in every repository', 'automated Software Bill<br>of Materials (SBOM) builds', 'audits, guides<br>and papers published'];
var CAPS = ['repositories audited', 'practices per repository', 'Software Bill of Materials (SBOM) builds', 'documents published'];
var ARW = '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
var SWEEP = DATA.SWEEP;
var JD = { e: 'none', es: 60, er: 36 };
var S = SETTINGS;
var U = { kind: '', file: '', sel: -1, paused: false };
function clone(o) { return JSON.parse(JSON.stringify(o)); }
function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
function $(q, el) { return (el || document).querySelector(q); }
function ico(g, cls) { return '<svg aria-hidden="true" viewBox="0 0 64 64"' + (cls ? ' class="' + cls + '"' : '') + '>' + G[g] + '</svg>'; }
function pad(n) { return (n < 10 ? '0' : '') + n; }
function gv(p) { var a = p.split('.'), o = S; for (var i = 0; i < a.length; i++) o = o[a[i]]; return o; }
function sv(p, v) { var a = p.split('.'), o = S; for (var i = 0; i < a.length - 1; i++) o = o[a[i]]; o[a[a.length - 1]] = v; }
function kb(n) { return n >= 1048576 ? (n / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(n / 1024)) + ' kB'; }
function libList() { return LIB.filter(function (d) { return (S.libData || d[4] !== 'j') && (S.libTeam || d[0] !== 'T'); }); }
function dgl(d, cls) { return ico(d[4] === 'j' ? 'data' : KN[d[0]][2], cls); }
function byKind(list) { var o = {}; list.forEach(function (d) { (o[d[0]] = o[d[0]] || []).push(d); }); return KINDS.filter(function (k) { return o[k[0]]; }).map(function (k) { return [k, o[k[0]]]; }); }

/* ---------- the page ---------- */
function rbtn(onLight) { return '<a class="rp rp-arrow' + (onLight ? ' onl' : '') + '" href="' + ADV + '"><span class="rl">Report a vulnerability</span><span class="rs" aria-hidden="true">Report</span>' + ARW + '</a>'; }
function colored(k) { return k === 'numbers' || k === 'footer' ? true : k === 'hero' ? S.hSurf === 'night' : k === 'doors' ? S.dSurf !== 'ground' : S.libSurf !== 'ground'; }
function seq() { return ['hero'].concat(S.order.filter(function (k) { return S.show[k]; }), ['footer']); }
/* each boundary is drawn by whichever of its two sections has a surface of its own; the other one makes room for it */
function shp(J, e, cls, st) { return '<i class="jn jn-' + e + ' j-' + J.t + (J.f ? ' jf' : '') + (cls || '') + '" style="--jh:' + J.d + 'px' + (st ? ';' + st : '') + '"></i>'; }
function joinHTML(J, e) {
  var fin = J.e || 'none', R = J.er, a = J.es / 100, dir = e === 't' ? -1 : 1, hard = J.t === 'hard', h = '';
  var box = function (inner, wide, st) { return '<i class="jc jc-' + e + '" style="--jh:' + J.d + 'px;--jr:' + R + 'px"><i class="jfx' + (wide ? ' jfw' : '') + '"' + (st ? ' style="' + st + '"' : '') + '>' + inner + '</i></i>'; }, fill = '<i class="jfl"></i>';
  if (fin === 'shadow') h = box(shp(J, e) + fill, 1, 'filter:drop-shadow(0 ' + (dir * R * .3).toFixed(1) + 'px ' + (R * .6).toFixed(1) + 'px rgba(0,36,77,' + (a * .6).toFixed(2) + '))');
  else if (fin === 'halo') h = box(shp(J, e) + fill, 1, 'filter:blur(' + R + 'px);opacity:' + a.toFixed(2));
  else if (fin === 'soft') return box(shp(J, e) + fill, 1, 'filter:blur(' + (R * .5).toFixed(1) + 'px)');
  else if (fin === 'layers') h = box([3, 2, 1].map(function (n) { return hard ? '<i class="jn jn-' + e + ' j-hard" style="height:' + (R * n / 3).toFixed(1) + 'px;opacity:' + (a * (.75 - n * .2)).toFixed(2) + '"></i>' : shp(J, e, '', 'transform:translateY(' + (dir * R * n / 3).toFixed(1) + 'px);opacity:' + (a * (.75 - n * .2)).toFixed(2)); }).join(''));
  else if (fin === 'line') { var th = Math.max(1, Math.round(a * 8)); h = box(hard ? '<i class="jn jn-' + e + ' j-hard jln" style="height:' + th + 'px"></i>' : shp(J, e, ' jln', 'transform:translateY(' + (dir * th) + 'px)')); }
  return h + (hard ? '' : shp(J, e));
}
function plan() {
  var q = seq(), P = {}, i;
  q.forEach(function (k) { P[k] = { jt: '', jb: '', pt: 0, pb: 0 }; });
  for (i = 1; i < q.length; i++) {
    var lo = q[i], up = q[i - 1], J = S.joins[lo]; if (!J) continue;
    var hard = J.t === 'hard'; if (hard && (J.e || 'none') === 'none') continue;
    var JJ = hard ? { t: 'hard', d: 0, f: false, e: J.e, es: J.es, er: J.er } : J;
    if (colored(lo)) { P[lo].jt = joinHTML(JJ, 't'); P[up].pb += JJ.d; } else if (colored(up)) { P[up].jb = joinHTML(JJ, 'b'); P[lo].pt += JJ.d; }
  }
  return P;
}
function pads(p) { return (p.pt ? 'padding-top:' + p.pt + 'px;' : '') + (p.pb ? 'padding-bottom:' + p.pb + 'px;' : ''); }
function pHeader() {
  return '<div data-sec="header" class="hbar hf-bar hl-center hn-plain" style="--hp:' + S.barPad + 'px;--ns:' + S.nameSize + 'px;--ng:' + S.navGap + 'px"><div class="wrap"><div class="hdr"><a class="brand" href="' + BASE + '"><img class="m-oss inv" src="' + OSS + '" alt="Open Source with SLU"><i class="dv"></i><span class="nm' + (S.nameOne ? ' nw' : '') + '">Security @ Open Source with SLU</span></a><nav id="sitenav"><a href="#audits">State of the projects</a><a href="#library">Library</a><a href="#policies">Policies</a></nav><span class="rpw">' + rbtn(false) + '</span><button type="button" class="mbtn" aria-label="Menu" aria-expanded="false" aria-controls="sitenav"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button></div></div></div>';
}
function capHTML() {
  var t = S.capTitle ? '<b>' + R.length + ' projects · ' + NQ + ' practices each' + (S.capDate ? ' · sweep of ' + SWEEP : '') + '</b>' : '';
  var leg = S.legend ? '<div class="cleg cl-' + S.capLay + '"><span><i class="cE"></i>enforced</span><span><i class="cP"></i>present</span><span><i class="cA"></i>absent</span><span><i class="cU"></i>unreadable</span></div>' : '';
  return t + leg + (S.capLink ? '<a href="' + MATRIX + '">Read the practice matrix</a>' : '');
}
function cap(where) {
  if (S.caption !== where) return '';
  var c = capHTML(); if (!c) return '';
  return '<div class="cap cp-' + where + ' cs-' + S.capSurf + (where === 'side' && S.capX < 50 ? ' cpl' : '') + '" style="--cx:' + (S.capX / 100) + ';--cy:' + (S.capY / 100) + ';--cw:' + S.capW + 'px;--cs:' + S.capSize + 'px;--cb:' + S.capB + 'px">' + c + '</div>';
}
function pHero() {
  var txt = '<div class="txt"><h1>' + esc(S.headText) + '</h1><p>' + esc(S.subText) + '</p><div class="cta"><a class="btn btn1" href="' + MATRIX + '">See the state of the projects</a><a class="btn btn2" href="#library">Open the library</a></div></div>';
  /* below the design width every size in the top is the same share of the page width that it is at the design width, so the composition holds; above it, sizes stop growing */
  var k = 100 / (S.designW || 1440), fl = S.rz === 'scale';
  var fv = function (px, lo) { return fl ? 'max(' + lo + 'px,min(' + px + 'px,' + (px * k).toFixed(3) + 'cqw))' : px + 'px'; };
  var ty = !fl ? S.heroTY + 'px' : S.heroTY >= 0 ? 'min(' + S.heroTY + 'px,' + (S.heroTY * k).toFixed(3) + 'cqw)' : 'max(' + S.heroTY + 'px,' + (S.heroTY * k).toFixed(3) + 'cqw)';
  return '<div data-sec="hero" class="hero hx hl-wide hva-' + S.heroVA + ' rs-' + S.rzS + '" style="--hh:' + fv(S.heroH, 300) + ';--hhx:' + S.heroH + 'px;--tw:' + fv(S.heroTW, 270) + ';--ty:' + ty + ';--tx:' + fv(S.heroTX, 20) + ';--hs1:' + fv(S.headSize, 36) + ';--hsx:' + S.headSize + 'px;--hp:' + fv(20, 15) + ';--hb:' + fv(16, 14) + ';padding-top:' + S.heroTop + 'px;padding-bottom:' + S.heroBot + 'px"><i class="fadeb"></i>' + txt + '<div class="vis" data-sec="viz"><div class="vslot"></div></div>' + cap('edge') + '</div>';
}
var DOCROW = function (d, i) { return '<a class="zrow" href="' + BASE + d[1] + '">' + ico(d[2]) + '<b>' + esc(d[0]) + '</b>' + ARW + '</a>'; };
function pDoors(p) {
  var A = BLK.a, Gd = BLK.g, oa = S.da, og = S.dg, H = S.dCellH, inner;
  var docs = function (b) { return DOCS.slice(b.from, b.from + 3); }, icn = function (o) { return o.icon !== 'none' ? ico(o.icon, 'dic') : ''; }, sen = function (b, o, c) { return o.text ? '<p' + (c ? ' class="' + c + '"' : '') + '>' + b.p + '</p>' : ''; }, nu = function (o) { return o.num ? '<span class="bnum" aria-hidden="true">3</span>' : ''; };
  if (S.dlay === 'slant') {
    var half = function (b, o, c) { return '<div class="' + c + ' blk tn-' + o.tone + '"><span class="zh">' + icn(o) + b.t + '</span>' + sen(b, o, 'zp') + docs(b).map(function (d) { return DOCROW(d); }).join('') + '</div>'; };
    inner = '<div class="dzw" style="margin-top:' + S.dDown + 'px' + (S.dShadow ? ';filter:drop-shadow(0 ' + (6 + S.dShadow * .22).toFixed(1) + 'px ' + (10 + S.dShadow * .32).toFixed(1) + 'px rgba(0,36,77,' + (S.dShadow / 100 * .6).toFixed(2) + '))' : '') + '"><div class="dz" style="--dh:' + Math.round(H * 1.5) + 'px">' + half(A, oa, 'dz-a') + half(Gd, og, 'dz-b') + '</div></div>';
  } else if (S.dlay === 'hex') {
    var hx = function (b, o, row) { return docs(b).map(function (d, i) { var n = i * 2 + row; return '<a class="hx" href="' + BASE + d[1] + '" style="left:' + (n * 15.84).toFixed(2) + '%;top:' + (row ? 'calc(var(--hh)/2 + 3px)' : '0') + ';background:var(--tbg);color:var(--tfg)!important">' + ico(d[2]) + (S.dNum ? '<em>' + pad(i + 1) + '</em>' : '') + '<b>' + esc(d[0]) + '</b></a>'; }).join(''); };
    var lab = function (b, o, c) { return '<div class="dhx-l ' + c + '">' + icn(o) + '<div><b>' + b.t + '</b>' + sen(b, o) + '</div></div>'; };
    inner = '<div class="dhx" style="--hh:' + Math.round(H * 1.12) + 'px">' + lab(A, oa, 'dhx-la') + '<div class="dhx-c"><div class="blk tn-' + oa.tone + '" style="background:none">' + hx(A, oa, 0) + '</div><div class="blk tn-' + og.tone + '" style="background:none">' + hx(Gd, og, 1) + '</div></div>' + lab(Gd, og, 'dhx-lg') + '</div>';
  } else if (S.dlay === 'venn') {
    var disc = function (b, o, c) { return '<div class="vn ' + c + ' blk tn-' + o.tone + '"><span class="zh">' + icn(o) + b.t + '</span><ol class="dl">' + docs(b).map(function (d) { return '<li><a href="' + BASE + d[1] + '">' + esc(d[0]) + '</a></li>'; }).join('') + '</ol></div>'; };
    inner = '<div class="dvn" style="--vd:' + Math.round(H * 2.05) + 'px"><p>' + (oa.text ? A.p : '') + '</p><div class="dvn-c">' + disc(A, oa, 'vn-a') + disc(Gd, og, 'vn-g') + '</div><p>' + (og.text ? Gd.p : '') + '</p></div>';
  } else if (S.dlay === 'path') {
    var ph = Math.round(H * 1.25), up = 42 / ph * 200, dn = 200 - up, pts = [0, 1, 2, 3, 4, 5].map(function (i) { return [100 + 200 * i, i % 2 ? dn : up]; }), dpath = 'M0 100C40 100 60 ' + pts[0][1] + ' 100 ' + pts[0][1];
    for (var i = 1; i < 6; i++) dpath += 'C' + (pts[i - 1][0] + 100) + ' ' + pts[i - 1][1] + ' ' + (pts[i][0] - 100) + ' ' + pts[i][1] + ' ' + pts[i][0] + ' ' + pts[i][1];
    dpath += 'C1140 ' + pts[5][1] + ' 1160 100 1200 100';
    var node = function (b, o, d, i, n) { return '<a class="pn' + (n % 2 ? ' dn' : '') + '" href="' + BASE + d[1] + '"><span class="pn-dot blk tn-' + o.tone + '">' + ico(d[2]) + '</span><span>' + (S.dNum ? '<em>' + pad(i + 1) + '</em>' : '') + '<b>' + esc(d[0]) + '</b></span></a>'; };
    var capb = function (b, o) { return '<div>' + (o.icon !== 'none' ? ico(o.icon, 'dic') : '') + '<span><b>' + b.t + '</b>' + sen(b, o) + '</span></div>'; };
    inner = '<div class="dpt" style="--ph:' + ph + 'px"><svg class="dpt-l" aria-hidden="true" viewBox="0 0 1200 200" preserveAspectRatio="none"><path d="' + dpath + '"/></svg><div class="dpt-g">' + docs(A).map(function (d, i) { return node(A, oa, d, i, i); }).join('') + docs(Gd).map(function (d, i) { return node(Gd, og, d, i, i + 3); }).join('') + '</div><div class="dpt-cap">' + capb(A, oa) + capb(Gd, og) + '</div></div>';
  } else {
    var row = function (b, o) { return '<div class="dg-row blk tn-' + o.tone + '"><div class="dg-head">' + nu(o) + icn(o) + '<b>' + b.t + '</b>' + sen(b, o) + '</div>' + docs(b).map(function (d, i) { return '<a class="dg-cell" href="' + BASE + d[1] + '">' + ico(d[2]) + '<em>' + pad(i + 1) + '</em><b>' + esc(d[0]) + '</b></a>'; }).join('') + '</div>'; };
    inner = '<div class="dgrid dl-rows' + (S.dDiv ? '' : ' nodiv') + (S.dNum ? '' : ' nonum') + '" style="--cellh:' + H + 'px;--gs:' + S.dGlyph + 'px;--dgap:' + S.dGap + 'px">' + row(A, oa) + row(Gd, og) + '</div>';
  }
  var call = '<div class="call cslim c-' + S.cTone + '"><div>' + ico('shield', 'sh') + '<b>Found something?</b><p>Report it privately. Please keep it out of public issues.</p></div>' + rbtn(S.cTone === 'beige' || S.cTone === 'line') + '</div>';
  return '<div data-sec="doors" id="audits"><div class="sx sf-' + S.dSurf + '" style="' + pads(p) + '">' + p.jt + '<div class="wrap doors">' + inner + call + (S.dBelow ? '<div style="height:' + S.dBelow + 'px"></div>' : '') + '</div>' + p.jb + '</div></div>';
}
var SBN = LIB.filter(function (d) { return d[0] === 'S' && d[4] === 'j'; }).length;
function pNums(p) {
  var caps = S.numbers === 'band' ? CAPL : CAP2;
  var nn = 0, items = NV.map(function (v, i) {
    if (!S.nums[i] || (i === 2 && S.num3 === 'out')) return '';
    var c = caps[i]; if (i === 2 && S.num3 === 'count') { v = String(SBN); c = 'projects with a published<br>Software Bill of Materials (SBOM)'; }
    nn++; return '<div><b>' + v + '</b><span>' + c.replace(/<br>/g, ' <br>') + '</span></div>';
  }).join('');
  return '<div data-sec="numbers"><div class="nsec sx n-' + S.numbers + ' nt-' + S.numTone + ' na-' + S.numAlign + '" style="--ns:' + (S.numSize / 100) + ';--nn:' + nn + ';' + pads(p) + '">' + p.jt + '<div class="wrap"><div class="ng">' + items + '</div>' + (S.numSrc ? '<div class="nsrc">Counted from the sweep of ' + SWEEP + ' and the files in the library</div>' : '') + '</div>' + p.jb + '</div></div>';
}
function lBrw(list, head) {
  var gs = byKind(list), cur = gs.filter(function (g) { return g[0][0] === U.kind; })[0] || gs[0], files = cur[1], f = files.filter(function (d) { return d[2] === U.file; })[0] || files[0];
  var c1 = gs.map(function (g) { return '<button type="button" data-ui="kind" data-v="' + g[0][0] + '" aria-selected="' + (g === cur) + '">' + ico(g[0][2], 'kg') + g[0][1] + '<span>' + g[1].length + '</span></button>'; }).join('');
  var c2 = files.map(function (d) { return '<button type="button" data-ui="file" data-v="' + esc(d[2]) + '" aria-selected="' + (d === f) + '"><b>' + esc(d[1]) + '</b><em>' + FMT[d[4]] + '</em></button>'; }).join('');
  var c3 = '<span class="cov k' + f[0] + '">' + dgl(f) + '<span>' + (f[4] === 'j' ? 'Data' : KN[f[0]][3]) + '</span></span><b>' + esc(f[1]) + '</b><dl><dt>Format</dt><dd>' + FMT[f[4]] + '</dd>' + (f[5] ? '<dt>Size</dt><dd>' + kb(f[5]) + '</dd>' : '') + (f[6] ? '<dt>Last change</dt><dd>' + f[6] + '</dd>' : '') + '<dt>Path</dt><dd>docs/' + esc(f[2]) + '</dd></dl><div class="acts"><a class="btn btn1" href="' + esc(BASE + encodeURI(f[3])) + '">Open</a><a href="' + esc(GH + encodeURI(f[2])) + '">History on GitHub</a></div>';
  return '<div class="brw lf-' + S.libFrame + '" style="height:' + S.libH + 'px;--lkw:' + S.libKW + 'px;--lpw:' + S.libPW + 'px;--lp:' + S.libPad + 'px"><div class="bk" role="tablist" aria-label="Kinds">' + (head ? '<h2 class="bk-t">Library</h2>' : '') + c1 + (head ? '<div class="bk-c">' + head + '</div>' : '') + '</div><div class="bf">' + c2 + '</div><div class="bd">' + c3 + '</div></div>';
}
function pLib(p) {
  var list = libList(), m = '';
  list.forEach(function (d) { if (d[6] && d[6] > m) m = d[6]; });
  var cnt = list.length + ' files · ' + byKind(list).length + ' kinds' + (m ? ' · last change ' + m : ''), pl = S.libPlace, side = pl === 'beside' || pl === 'upright';
  var lh = '<div class="lh"><h2>Library</h2><span>' + (pl === 'beside' ? cnt.replace(/ · /g, '<br>') : cnt) + '</span></div>';
  return '<div data-sec="library" id="library"><div class="sx sf-' + S.libSurf + '" style="' + pads(p) + '">' + p.jt + '<div class="lib lp-' + pl + '" style="--rh:' + S.libDense + 'px;--lw:' + S.libW + 'px;--lift:' + (side ? S.libLift : 0) + 'px">' + lh + lBrw(list, '') + '</div>' + p.jb + '</div></div>';
}
function pFoot(p) {
  var a = function (t, u) { return '<a href="' + u + '">' + t + '</a>'; };
  var pol = [a('Incident Response Plan', BASE + 'incident_response_plan.pdf'), a('Access Control Policy', BASE + 'access_control_policy.pdf'), a('Security Risk Register', BASE + 'risk_assessment.html'), a('Security Controls Inventory', BASE + 'security_controls_inventory.html')];
  var team = [a('Roadmap', BASE + 'SOSS_Roadmap_Sp26.pdf'), a('Repository on GitHub', 'https://github.com/oss-slu/oss_cybersecurity'), a('Open Source with SLU', 'https://oss-slu.github.io')];
  var cols = '<div class="col" id="policies"><span class="hd">Policies</span>' + pol.join('') + '</div><div class="col"><span class="hd">The team</span>' + team.join('') + '</div>';
  var brand = '<div class="fbrand"><span class="flg"><img class="l-oss inv" src="' + OSS + '" alt="Open Source with SLU"></span><div><b>Security @ Open Source with SLU</b><span>Open Source with SLU is the open source program office of Saint Louis University.</span></div></div>';
  var uni = 'Saint Louis University', sem = esc(DATA.semester), b = S.fBase;
  var btn = S.fBtn === 'text' ? a('Report a vulnerability', ADV) : '<a class="fbtn fb-' + S.fBtn + '" href="' + ADV + '">Report a vulnerability' + ARW + '</a>';
  var bar = '<div class="fstrip fbar-' + b + (S.fBarLine ? ' fbl' : '') + '"><div class="wrap">' + (b === 'bar3' ? '<span>' + uni + '</span><span>' + sem + '</span>' : '<span>' + uni + ' · ' + sem + '</span>') + btn + '</div></div>';
  var h = '<div class="foot sx ft-' + S.fTone + ' fc-' + S.fCol + '" style="' + pads(p) + '">' + p.jt + '<div class="wrap"><div class="fmain fs-' + S.fSpace + '">' + brand + cols + '</div></div>' + bar + '</div>';
  return '<div data-sec="footer" style="--fls:' + (S.fLogoSize / 100) + ';--fp:1;--fpt:' + S.fTop + 'px;--fpb:' + S.fBot + 'px;--fgl:' + S.fGapLogo + 'px;--fgb:' + S.fGapBrand + 'px;--fgc:' + S.fGapCol + 'px;--fll:' + S.fLink + 'px;--fhd:' + S.fHead + 'px;--fbl:' + S.fBaseLine + 'px;--fgut:' + S.fGut + 'px">' + h + '</div>';
}
/* enforced, present, absent, unreadable, absent outline */
function pal() { if (S.hSurf === 'night') return ['#FFFFFF', '#8FD6F5', '#2A60CC', '#1B4BB0', '#8FD6F5']; var p = S.fount ? '#7CCFF2' : '#8FB3E8'; return ['#003DA5', p, '#FFFFFF', '#EDF0F5', p]; }
function renderPage() {
  var pg = $('#page'), parts = { doors: pDoors, numbers: pNums, library: pLib }, p = pal(), st = pg.style, P = plan();
  pg.className = (S.mono ? '' : 'nomono ') + (S.grand ? 'c-grand ' : '') + (S.fount ? 'c-fount ' : '') + 'g-' + S.ground + ' th-' + S.thread + ' tc-' + S.thCover + (S.accent !== 'none' ? ' a-on' : '') + (S.heroSub ? '' : ' nosub') + (S.heroBtn2 ? '' : ' nobtn2');
  st.setProperty('--r', S.radius + 'px'); st.setProperty('--w', S.width + 'px'); st.setProperty('--hs', S.headSize + 'px'); st.setProperty('--wash', S.wash / 100);
  st.setProperty('--room', S.room / 100); st.setProperty('--gap', S.gap + 'px'); st.setProperty('--acc', S.accent === 'gold' ? '#FFC72C' : 'transparent'); st.setProperty('--tha', S.thStrength / 100); st.setProperty('--ths', S.thSpace + 'px');
  st.setProperty('--cE', p[0]); st.setProperty('--cP', p[1]); st.setProperty('--cA', p[2]); st.setProperty('--cAb', p[4]); st.setProperty('--cU', p[3]);
  var keep = VIZ.el; if (keep.parentNode) keep.parentNode.removeChild(keep);
  pg.innerHTML = '<div class="top sx t-bar e-fade hb-grid hs-' + S.hSurf + '" style="' + pads(P.hero) + '">' + pHeader() + pHero() + P.hero.jb + '</div>' + seq().slice(1, -1).map(function (k) { return parts[k](P[k]); }).join('') + pFoot(P.footer);
  var slot = $('.vslot', pg); if (slot) slot.appendChild(keep);
  VIZ.apply();
  if (DATA.live) enrich();
}

/* ---------- 3 · the projects visual: a coil of 22 rings, 34 blocks each ---------- */
var VC = { prev: '<path d="M15 6l-6 6 6 6"/>', next: '<path d="M9 6l6 6-6 6"/>', pause: '<path d="M9 6v12M15 6v12"/>', play: '<path d="M8 5l11 7-11 7z"/>', out: '<path d="M8 16L16 8M9 8h7v7"/>' };
var ORD = { around: R.map(function (_, i) { return i; }), alpha: R.map(function (_, i) { return i; }).sort(function (a, b) { return R[a][0].toLowerCase() < R[b][0].toLowerCase() ? -1 : 1; }), size: R.map(function (_, i) { return i; }).sort(function (a, b) { return R[b][2] - R[a][2]; }) };
var VIZ = (function () {
  var T = window.THREE, el = document.createElement('div'), ok = false, built = false, v3, tip, ctl, card, svg, paths = [], labs = [], LS = [], renderer, scene, cam, grp, mesh, fillM = null, fillKey = '', raf = 0, cur = [], tgt = [], cen = [], below = [], bot = [], RD = [], FL = [], yaw = .55, yawT = .55, tiltOff = 0, drag = null, moved = 0, hover = -1, last = 0, dist = 52, zoomV = 1, shiftX = 0, shiftY = 0, ph = { roll: 0, wave: 0, breathe: 0 }, clock = 0, gate = [], offX = 0, offY = 0, VW = 600, VH = 400, lastW = 0, lastH = 0, hoverRing = -1, mv = 1, cardPos = null, cpath = null, capEl = null, heroOX = 0, heroOY = 0, SP = [], ORG = null, XAX = null, BW = 600, BH = 400, smark = null, stk = false, vsc = 1, ray, mouse, dum, ro, tm, vR, vT, vN, vZ, vP, stats = { toggles: 0, maxStep: 0 };
  var NS = 'http://www.w3.org/2000/svg';
  el.id = 'viz';
  function vsvg(k) { return '<svg aria-hidden="true" viewBox="0 0 24 24">' + VC[k] + '</svg>'; }
  function shell() {
    el.innerHTML = '<div class="vtip"></div>' + (!ok ? '<div class="vnote">The moving view needs WebGL, which this browser has switched off. Showing the flat grid.</div>' : '') +
      '<div class="vctl vc-' + S.ctl + '"><button type="button" data-vc="prev" aria-label="Previous project">' + vsvg('prev') + '</button><button type="button" data-vc="play" aria-pressed="' + U.paused + '" aria-label="' + (U.paused ? 'Play' : 'Pause') + '">' + vsvg(U.paused ? 'play' : 'pause') + '</button><button type="button" data-vc="next" aria-label="Next project">' + vsvg('next') + '</button><span>Drag to turn · click a ring</span></div><div class="vcard vk-' + S.card + '"></div>';
    tip = $('.vtip', el); ctl = $('.vctl', el); card = $('.vcard', el);
    if (ok) el.insertBefore(v3, tip);
    else { var c = document.createElement('div'); c.className = 'vflatc'; c.innerHTML = '<div class="vflat" role="img" aria-label="Grid of ' + R.length + ' projects by ' + NQ + ' practices">' + R.map(function (r, i) { return '<div>' + r[1].split('').map(function (ch, j) { return '<i class="c' + ch + '" data-k="' + (i * NQ + j) + '"></i>'; }).join('') + '</div>'; }).join('') + '</div>'; el.insertBefore(c, tip); }
    drawCard();
  }
  function drawCard() {
    if (!card) return;
    var i = U.sel; card.classList.toggle('on', i >= 0); card.style.transform = 'translate(' + (cardPos ? cardPos.x : 24) + 'px,' + (cardPos ? cardPos.y : 24) + 'px)'; if (i < 0) return;
    var c = { E: 0, P: 0, A: 0, U: 0 }; R[i][1].split('').forEach(function (x) { c[x]++; });
    card.innerHTML = '<button type="button" class="vx" data-vc="close" aria-label="Close">×</button><small>Project ' + pad(i + 1) + ' of ' + NP + '</small><b>' + esc(R[i][0]) + '</b><ul><li><i class="cE"></i>' + c.E + ' enforced</li><li><i class="cP"></i>' + c.P + ' present</li><li><i class="cA"></i>' + c.A + ' absent</li><li><i class="cU"></i>' + c.U + ' unreadable</li></ul><small>' + R[i][2] + ' contributors · sweep of ' + (R[i][3] || SWEEP) + '</small><div class="vl"><a href="https://github.com/oss-slu/' + esc(R[i][0]) + '">Repository on GitHub' + vsvg('out') + '</a><a href="' + MATRIX + '">Its row in the practice matrix' + ARW + '</a></div>';
  }
  /* where the card goes: beside the place its ring comes to rest, worked out once, so the card never moves */
  function place(i) {
    layout();
    var y0 = grp.rotation.y; grp.rotation.x = .5 * (S.tilt / 50) + tiltOff; grp.rotation.y = yawT; grp.updateMatrixWorld(true); cam.updateMatrixWorld(true);
    var P = proj(cen[i], VW, VH); grp.rotation.y = y0; grp.updateMatrixWorld(true);
    var x = P[0] - offX, y = P[1] - offY, CW = 270, CH = 240, g = S.cDist, o = S.cOff, cx, cy;
    if (S.cardAt === 'set') { cx = (BW - CW) * S.cX / 100; cy = (BH - CH) * S.cY / 100; }
    else {
      /* if the card would not fit on the side you chose, it goes to the opposite side instead of sliding over its own ring */
      var minX = 8 - offX, maxX = VW - offX - CW - 8, minY = 8, maxY = BH - CH - 10, sd = S.cSide;
      if (sd === 'right' && x + g > maxX && x - g - CW >= minX) sd = 'left'; else if (sd === 'left' && x - g - CW < minX && x + g <= maxX) sd = 'right';
      else if (sd === 'above' && y - g - CH < minY && y + g <= maxY) sd = 'below'; else if (sd === 'below' && y + g > maxY && y - g - CH >= minY) sd = 'above';
      if (sd === 'left') { cx = x - g - CW; cy = y - CH / 2 + o; } else if (sd === 'above') { cx = x - CW / 2 + o; cy = y - g - CH; } else if (sd === 'below') { cx = x - CW / 2 + o; cy = y + g; } else { cx = x + g; cy = y - CH / 2 + o; }
    }
    return { x: Math.round(Math.max(8 - offX, Math.min(VW - offX - CW - 8, cx))), y: Math.round(Math.max(8, Math.min(BH - CH - 10, cy))) };
  }
  /* where a clicked ring comes to rest: an angle around the coil as you look at it, 0 at the front */
  function rest(i) { var t = i / NP * Math.PI * 2 - Math.PI / 2 + S.sAng * Math.PI / 180; yawT = t + Math.round((yaw - t) / (Math.PI * 2)) * Math.PI * 2; }
  function select(i) {
    U.sel = i; cardPos = null;
    if (i >= 0) { rest(i); if (ok) cardPos = place(i); }
    drawCard();
  }
  /* which ring the pointer means: the nearest block within reach, nearer rings first; failing that, the ring whose outline the pointer is inside */
  function pick(mx, my) {
    var hr = S.hit, best = -1, bs = 1e9, bd = 1e9, k, i, j, P, d, s2;
    if (!SP.length) for (k = 0; k < N; k++) SP.push([0, 0, 0]);
    for (k = 0; k < N; k++) {
      P = proj(cur[k].p, VW, VH); SP[k][0] = P[0]; SP[k][1] = P[1]; SP[k][2] = P[2];
      d = Math.sqrt((P[0] - mx) * (P[0] - mx) + (P[1] - my) * (P[1] - my));
      if (d <= hr) { s2 = d - P[2] * 1.2; if (s2 < bs) { bs = s2; best = k; bd = d; } }
    }
    if (best >= 0) return [Math.floor(best / NQ), bd <= 10 ? best : -1];
    var br = -1, bz = -1e9;
    for (i = 0; i < NP; i++) {
      var ins = false;
      for (j = 0, k = NQ - 1; j < NQ; k = j++) { var a = SP[i * NQ + j], c = SP[i * NQ + k]; if ((a[1] > my) !== (c[1] > my) && mx < (c[0] - a[0]) * (my - a[1]) / (c[1] - a[1]) + a[0]) ins = !ins; }
      if (ins) { var z = proj(cen[i], VW, VH)[2]; if (z > bz) { bz = z; br = i; } }
    }
    return [br, -1];
  }
  function at(e) { var b = v3.getBoundingClientRect(), bw = b.width || VW, bh = b.height || VH, pk = pick((e.clientX - b.left) * VW / bw, (e.clientY - b.top) * VH / bh); hoverRing = pk[0]; hover = pk[1]; }
  function showTip(k, x, y) {
    if (!tip) return;
    if (k < 0) { tip.style.display = 'none'; return; }
    var i = Math.floor(k / NQ), j = k % NQ;
    tip.innerHTML = '<b>' + esc(R[i][0]) + '</b>' + esc(PROBES[j]) + ': ' + OUT[R[i][1][j]];
    tip.style.display = 'block';
    var w = el.clientWidth; tip.style.left = Math.max(0, Math.min(x + 14, w - 250)) + 'px'; tip.style.top = (y + 14) + 'px';
  }
  function build() {
    if (built || !T) return;
    built = true;
    try {
      v3 = document.createElement('div'); v3.className = 'v3';
      renderer = new T.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      if (T.sRGBEncoding !== undefined) renderer.outputEncoding = T.sRGBEncoding;
      v3.appendChild(renderer.domElement);
      scene = new T.Scene(); cam = new T.PerspectiveCamera(30, 1.4, .1, 400); grp = new T.Group(); scene.add(grp);
      scene.add(new T.HemisphereLight(0xffffff, 0xd4dff2, .95));
      var dl = new T.DirectionalLight(0xffffff, .55); dl.position.set(8, 16, 10); scene.add(dl);
      ORG = new T.Vector3(); XAX = new T.Vector3(1, 0, 0); ray = new T.Raycaster(); mouse = new T.Vector2(); dum = new T.Object3D(); tm = new T.Matrix4(); vR = new T.Vector3(); vT = new T.Vector3(); vN = new T.Vector3(); vZ = new T.Vector3(); vP = new T.Vector3();
      for (var k = 0; k < N; k++) { cur.push({ p: new T.Vector3(), q: new T.Quaternion(), s: new T.Vector3(.01, .01, .01) }); tgt.push({ p: new T.Vector3(), q: new T.Quaternion(), s: new T.Vector3(1, 1, 1) }); FL.push(0); }
      svg = document.createElementNS(NS, 'svg'); svg.setAttribute('class', 'vln'); v3.appendChild(svg); cpath = document.createElementNS(NS, 'path'); cpath.setAttribute('class', 'vcl'); svg.appendChild(cpath); smark = document.createElementNS(NS, 'circle'); smark.setAttribute('class', 'vsm'); smark.setAttribute('r', '15'); svg.appendChild(smark);
      for (var i = 0; i < NP; i++) {
        cen.push(new T.Vector3()); below.push(new T.Vector3()); bot.push(new T.Vector3()); RD.push({ c: new T.Vector3(), u: new T.Vector3(), w: new T.Vector3(), r: 1 });
        LS.push({ a: 0, x: 0, y: 0, on: false, init: false, shown: false, slot: -1 });
        var l = document.createElement('span'); l.className = 'vlab'; l.textContent = R[i][0]; labs.push(l); v3.appendChild(l);
        var pa = document.createElementNS(NS, 'path'); paths.push(pa); svg.appendChild(pa);
      }
      v3.addEventListener('pointerdown', function (e) { at(e); drag = { x: e.clientX, y: e.clientY, yaw: yaw, t: tiltOff }; moved = 0; v3.style.cursor = 'grabbing'; try { v3.setPointerCapture(e.pointerId); } catch (x) { } });
      v3.addEventListener('pointermove', function (e) {
        var b = v3.getBoundingClientRect();
        if (drag) { moved = Math.max(moved, Math.abs(e.clientX - drag.x) + Math.abs(e.clientY - drag.y)); yaw = drag.yaw + (e.clientX - drag.x) * .008; tiltOff = Math.max(-1.2, Math.min(1.2, drag.t + (e.clientY - drag.y) * .006)); showTip(-1); return; }
        at(e);
        v3.style.cursor = hoverRing >= 0 ? 'pointer' : 'grab';
        var eb = el.getBoundingClientRect(); showTip(hover, e.clientX - eb.left, e.clientY - eb.top);
      });
      v3.addEventListener('pointerup', function () { var wasDrag = drag && moved > 5; drag = null; v3.style.cursor = hoverRing >= 0 ? 'pointer' : 'grab'; if (wasDrag) yawT = yaw; else if (hoverRing >= 0) select(hoverRing); else if (U.sel >= 0) select(-1); });
      v3.addEventListener('pointercancel', function () { drag = null; });
      v3.addEventListener('pointerleave', function () { hover = -1; hoverRing = -1; showTip(-1); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && U.sel >= 0) select(-1); });
      if (window.ResizeObserver) ro = new ResizeObserver(function () { fit(); });
      ok = true;
    } catch (e) { ok = false; }
  }
  /* the picture has no box of its own: it covers the whole top of the page, and the place reserved for it in the hero only says where its middle is */
  function fit() {
    var top = el.closest ? el.closest('.top') : null, hero = el.closest ? el.closest('.hero') : null, eb = el.getBoundingClientRect(), tb = top ? top.getBoundingClientRect() : eb, hb = hero ? hero.getBoundingClientRect() : eb;
    var vw = eb.width || 600, vh = eb.height || 400; BW = vw; BH = vh;
    /* resizing: below 1000 wide the hero stacks and the picture sits under the text; the picture shrinks with the room it has, and is full size from 1000 of room upward */
    var pgw = hb.width || 1200; stk = pgw <= S.rzB;
    /* side by side the picture follows the hero's own height, so it scales with the composition; stacked, it is sized so the whole coil fits the width */
    var ppu = (S.heroH / 2) / (52 / (S.zoom / 100) * Math.tan(15 * Math.PI / 180)), coilW = 2 * (10 * S.spread / 100 + 1.75 * S.ring / 100) * ppu;
    vsc = stk ? Math.max(.2, Math.min(1, vw * .94 / coilW)) : 1; shiftX = S.vizX * .12 * (stk ? 0 : 1);
    var lf = stk ? Math.max(.8, vsc) : S.rz === 'scale' ? Math.max(.72, Math.min(1, pgw / (S.designW || 1440))) : 1;
    if (v3) v3.style.setProperty('--ls', Math.max(10, Math.round(S.lSize * lf * 10) / 10) + 'px');
    var front = S.vEnd === 'front', W = Math.round(tb.width || vw), H = Math.round((tb.height || vh) + (front ? S.vBleed : 0));
    offX = top ? eb.left - tb.left : 0; offY = top ? eb.top - tb.top : 0; heroOX = hb.left - tb.left; heroOY = hb.top - tb.top;
    if (capEl && !ok) capEl.style.transform = 'translate(-50%,-50%) translate(' + (offX - heroOX + vw / 2).toFixed(0) + 'px,' + (offY - heroOY + vh / 2).toFixed(0) + 'px)';
    if (!ok) return;
    var st = v3.style; st.left = (-offX) + 'px'; st.top = (-offY) + 'px'; st.right = 'auto'; st.bottom = 'auto'; st.width = W + 'px'; st.height = H + 'px'; st.zIndex = front ? '1' : '';
    st.webkitMaskImage = st.maskImage = front ? 'linear-gradient(180deg,#000 calc(100% - 90px),transparent)' : 'none';
    if (W !== lastW || H !== lastH) { renderer.setSize(W, H, false); lastW = W; lastH = H; }
    VW = W; VH = H; cam.aspect = W / H; cam.fov = 2 * Math.atan(Math.tan(15 * Math.PI / 180) * H / ((stk ? S.heroH : vh) * vsc)) * 180 / Math.PI;
    cam.setViewOffset(W, H, W / 2 - (offX + vw / 2), H / 2 - (offY + vh / 2), W, H); cam.updateProjectionMatrix();
  }
  function paint(m, n) {
    var p = pal(), map = { E: p[0], P: p[1], A: p[2], U: p[3] }, c = new T.Color();
    for (var k = 0; k < n; k++) { var b = k % N; c.set(map[R[Math.floor(b / NQ)][1][b % NQ]]); if (c.convertSRGBToLinear) c.convertSRGBToLinear(); m.setColorAt(k, c); }
    m.instanceColor.needsUpdate = true;
  }
  function meshes() {
    if (!mesh) { mesh = new T.InstancedMesh(new T.BoxGeometry(1, 1, 1), new T.MeshStandardMaterial({ roughness: .5, metalness: .05 }), N); mesh.instanceMatrix.setUsage(T.DynamicDrawUsage); grp.add(mesh); }
    if (!fillM) { fillM = new T.InstancedMesh(new T.BoxGeometry(1, 1, 1), new T.MeshStandardMaterial({ roughness: .6, metalness: 0, transparent: true, opacity: .65, side: T.DoubleSide }), N * 2); fillM.instanceMatrix.setUsage(T.DynamicDrawUsage); grp.add(fillM); }
    var key = S.hSurf + '|' + S.fount; if (key !== fillKey) { paint(mesh, N); paint(fillM, N * 2); fillKey = key; }
    fillM.material.opacity = S.fillOp / 100;
  }
  function layout() {
    var b = S.block / 100, hs = S.depth / 100, E = { E: 1, P: .5, A: .14, U: .05 }, PI2 = Math.PI * 2, rg = S.ring / 100, k = b * .2, tw = S.cTwist * Math.PI / 180, fin = S.fillIn / 100, SR = 10 * S.spread / 100, sc = S.scatter / 100, i, j;
    for (i = 0; i < NP; i++) {
      var d = RD[i], s = i / NP, A = s * PI2;
      d.c.set(Math.cos(A) * SR, Math.sin(S.cWaves * A + ph.wave) * 1.2 * sc, Math.sin(A) * SR); vT.set(-Math.sin(A), 0, Math.cos(A));
      d.u.set(0, 1, 0).cross(vT).normalize(); d.w.copy(vT).cross(d.u).normalize();
      if (S.cLean) { var L = S.cLean * Math.PI / 180; d.u.multiplyScalar(Math.cos(L)).addScaledVector(vT, Math.sin(L)).normalize(); }
      d.r = (S.cEven ? 1.9 : 1 + Math.sqrt(R[i][2]) * .14) * rg * .95 * (1 + .12 * Math.sin(ph.breathe - s * PI2 * 2) * (S.mBreathe ? 1 : 0)) * (i === U.sel ? S.sGrow / 100 : i === hoverRing ? 1.05 : 1);
      cen[i].copy(d.c); bot[i].copy(d.c).addScaledVector(d.w, -d.r); below[i].copy(d.c).addScaledVector(d.w, -d.r - .9 * S.lDist / 100);
      vN.crossVectors(d.u, d.w);
      var arc = PI2 * d.r / NQ;
      for (j = 0; j < NQ; j++) {
        var e0 = E[R[i][1][j]], e = S.sizeBy ? e0 : .5, t = tgt[i * NQ + j], a = j / NQ * PI2 + tw * s + ph.roll * (i % 2 ? 1 : -1), ca = Math.cos(a), sa = Math.sin(a);
        vR.copy(d.u).multiplyScalar(ca).addScaledVector(d.w, sa);
        vT.copy(d.u).multiplyScalar(-sa).addScaledVector(d.w, ca);
        t.p.copy(d.c).addScaledVector(vR, d.r);
        vZ.copy(vR).negate(); tm.makeBasis(vN, vT, vZ);
        t.q.setFromRotationMatrix(tm); t.s.set(k * .7, arc * .84, .07 + e * .36 * hs);
        FL[i * NQ + j] = fin * d.r * (S.sizeBy ? .3 + .7 * e0 : 1);
      }
    }
  }
  function fills() {
    for (var k = 0; k < N; k++) {
      var c = cur[k]; vZ.set(0, 0, 1).applyQuaternion(c.q);
      for (var m = 0; m < 2; m++) { var f = (m + 1) / 2.4; dum.position.copy(c.p).addScaledVector(vZ, FL[k] * f * 1.15); dum.quaternion.copy(c.q); dum.scale.copy(c.s).multiplyScalar(1 - f * .55); dum.updateMatrix(); fillM.setMatrixAt(k + m * N, dum.matrix); }
    }
    fillM.instanceMatrix.needsUpdate = true;
  }
  /* ----- names: which rings are named is decided by a pattern, never by chance ----- */
  function proj(v, w, h) { vP.copy(v); grp.localToWorld(vP); var x = vP.x, z = vP.z; vP.project(cam); return [(vP.x + 1) / 2 * w, (1 - vP.y) / 2 * h, z, x]; }
  function named(w, h) {
    var n = Math.min(S.nCount, NP, !stk ? 99 : BW < 520 ? 2 : BW < 820 ? 3 : 99), out = {}, ord = ORD[S.nOrder] || ORD.around, hp = hover >= 0 ? Math.floor(hover / NQ) : -1, k, i, m = S.names;
    if (U.sel >= 0) return out; /* while a card is open no name label shows: the card carries the name */
    if (m === 'cycle') { var st = Math.floor(clock / S.nPace); for (k = 0; k < n; k++) out[ord[(st + k) % NP]] = -1; }
    else if (m === 'slots') { var g = Math.floor(clock / S.nPace); for (k = 0; k < n; k++) out[ord[(g * n + k) % NP]] = k; }
    else if (m === 'fixed') { for (i = 0; i < NP; i += Math.max(1, S.nEvery)) out[i] = -2; }
    else if (m === 'gate') {
      /* the spot is either a direction around the coil as you look at it, or a point on the picture; the nearest rings inside its reach get the names */
      var sc = [], th = S.nAng * Math.PI / 180, pt = S.nSpot === 'point', px = offX + BW * S.nPX / 100, py = offY + BH * S.nPY / 100, dd;
      for (i = 0; i < NP; i++) {
        var P = proj(cen[i], w, h), had = gate.indexOf(i) >= 0;
        if (pt) { dd = Math.sqrt((P[0] - px) * (P[0] - px) + (P[1] - py) * (P[1] - py)); if (dd > S.nRad) continue; if (had) dd -= S.nHold * 1.2; }
        else { var a = Math.atan2(P[3] - grp.position.x, P[2] - grp.position.z) - th; dd = Math.abs(Math.atan2(Math.sin(a), Math.cos(a))) * 180 / Math.PI; if (dd > S.nWide / 2) continue; if (had) dd -= S.nHold * .4; }
        sc.push([i, dd]);
      }
      sc.sort(function (a, b) { return a[1] - b[1]; }); gate = sc.slice(0, n).map(function (x) { return x[0]; }); gate.forEach(function (x) { out[x] = -1; });
    }
    if (m !== 'off' && hp >= 0 && out[hp] === undefined) out[hp] = -1;
    return out;
  }
  function labelStyle() {
    v3.className = 'v3 lf-sans lc-asis lsf-' + S.lSurf;
    v3.style.setProperty('--ls', S.lSize + 'px'); v3.style.setProperty('--lw', 600); v3.style.setProperty('--lr', S.lRound + 'px');
  }
  function labels(dt) {
    var w = VW, h = VH, set = named(w, h), n = Math.min(S.nCount, NP), i, st, P;
    for (i = 0; i < NP; i++) {
      st = LS[i]; var slot = set[i], want = slot !== undefined;
      P = proj(below[i], w, h);
      if (want && slot === -2 && P[2] < -.6) want = false;
      if (slot >= 0) { st.tx = w * (.14 + .74 * (slot + .5) / n); st.ty = h - 30; } else { st.tx = P[0]; st.ty = P[1]; }
      if (want !== st.on) { stats.toggles++; st.on = want; }
      var d = ((want ? 1 : 0) - st.a) * Math.min(1, dt * 5); if (Math.abs(d) > stats.maxStep) stats.maxStep = Math.abs(d); st.a += d;
      var a = st.a, l = labs[i], vis = a > .02;
      if (!st.init || (!vis && !want)) { st.x = st.tx; st.y = st.ty; st.init = true; } else { st.x += (st.tx - st.x) * Math.min(1, dt * 12); st.y += (st.ty - st.y) * Math.min(1, dt * 12); }
      if (vis !== st.shown) { l.style.display = vis ? 'block' : 'none'; st.shown = vis; }
      var pa = paths[i];
      if (vis) {
        l.style.opacity = (a * (P[2] > -1 || slot >= 0 ? 1 : .6)).toFixed(3); l.style.transform = 'translate(-50%,-50%) translate(' + st.x.toFixed(2) + 'px,' + st.y.toFixed(2) + 'px)';
        if (S.lLead || slot >= 0) { var B = proj(bot[i], w, h); pa.setAttribute('d', 'M' + st.x.toFixed(1) + ' ' + (st.y - S.lSize * .85).toFixed(1) + 'L' + B[0].toFixed(1) + ' ' + B[1].toFixed(1)); pa.style.opacity = (a * .6).toFixed(3); } else pa.style.opacity = '0';
      } else if (pa.style.opacity !== '0') pa.style.opacity = '0';
    }
    if (cpath) {
      var showL = false;
      if (U.sel >= 0 && cardPos && S.cardLine) { P = proj(cen[U.sel], w, h); var kx = cardPos.x + offX, ky = cardPos.y + offY, ax = Math.max(kx, Math.min(kx + 270, P[0])), ay = Math.max(ky, Math.min(ky + 240, P[1])); if (ax !== P[0] || ay !== P[1]) { showL = true; cpath.setAttribute('d', 'M' + ax.toFixed(1) + ' ' + ay.toFixed(1) + 'L' + P[0].toFixed(1) + ' ' + P[1].toFixed(1)); } }
      var lo = showL ? '.75' : '0'; if (cpath.style.opacity !== lo) cpath.style.opacity = lo;
    }
    if (smark) {
      if (S.nMark) {
        var mx, my;
        if (S.nSpot === 'point') { mx = offX + BW * S.nPX / 100; my = offY + BH * S.nPY / 100; }
        else { var ta = S.nAng * Math.PI / 180, sr = 10 * S.spread / 100; vT.set(Math.sin(ta) * sr, 0, Math.cos(ta) * sr).applyAxisAngle(XAX, grp.rotation.x).add(grp.position).project(cam); mx = (vT.x + 1) / 2 * w; my = (1 - vT.y) / 2 * h; }
        smark.setAttribute('cx', mx.toFixed(1)); smark.setAttribute('cy', my.toFixed(1)); smark.style.opacity = '1';
      } else if (smark.style.opacity !== '0') smark.style.opacity = '0';
    }
    if (capEl) { P = proj(ORG, w, h); capEl.style.transform = 'translate(-50%,-50%) translate(' + (P[0] - heroOX).toFixed(1) + 'px,' + (P[1] - heroOY).toFixed(1) + 'px)'; }
  }
  function frame(ts) {
    raf = requestAnimationFrame(frame);
    var dt = Math.min(.05, (ts - last) / 1000 || .016); last = ts;
    var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches, run = !still && !U.paused;
    /* everything holds still while a ring is under the pointer or its card is open, so links and rings can be clicked */
    /* motion is turned down, to a level you set, while a card is open or a ring is under the pointer */
    var want1 = !run ? 0 : U.sel >= 0 ? S.sMove / 100 : (hoverRing >= 0 && !drag) ? S.hMove / 100 : 1;
    mv += (want1 - mv) * Math.min(1, dt * 8); if (mv < .003 && want1 === 0) mv = 0;
    var dm = dt * mv;
    if (dm) { clock += dm; if (S.spin && !drag && U.sel < 0) { yaw += dm * S.speed * .06; yawT = yaw; } ph.roll += dm * S.mRoll * .12; ph.wave += dm * S.mWave * .25; ph.breathe += dm * S.mBreathe * .3; }
    if (!drag && (U.sel >= 0 || Math.abs(yawT - yaw) > .001)) yaw += (yawT - yaw) * Math.min(1, dt * 3.2);
    layout();
    var want = 52 / (S.zoom / 100) / zoomV; dist += (want - dist) * Math.min(1, dt * 4);
    cam.position.set(0, 0, dist); cam.lookAt(0, 0, 0);
    grp.rotation.x = .5 * (S.tilt / 50) + tiltOff; grp.rotation.y = yaw;
    grp.position.x += (shiftX - grp.position.x) * Math.min(1, dt * 5); grp.position.y += (shiftY - grp.position.y) * Math.min(1, dt * 5);
    var h0 = hoverRing >= 0 ? hoverRing * NQ : -1;
    for (var k = 0; k < N; k++) {
      var c = cur[k], t = tgt[k], r = still ? 1 : 1 - Math.exp(-dt * (2.5 + 5 * (k / N)));
      c.p.lerp(t.p, r); c.q.slerp(t.q, r); c.s.lerp(t.s, r);
      dum.position.copy(c.p); dum.quaternion.copy(c.q); dum.scale.copy(c.s); if (h0 >= 0 && k >= h0 && k < h0 + NQ) { dum.scale.x *= 1.9; dum.scale.z *= 1.25; } if (k === hover) dum.scale.multiplyScalar(1.3);
      dum.updateMatrix(); mesh.setMatrixAt(k, dum.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
    fills();
    renderer.render(scene, cam);
    labels(dt);
  }
  function apply() {
    build();
    shell();
    shiftX = S.vizX * .12; shiftY = S.vizY * .1;
    capEl = document.querySelector('#page .cap.cp-coil');
    if (ro) { ro.disconnect(); var tp = el.closest('.top'); if (tp) ro.observe(tp); ro.observe(el); }
    if (ok) { meshes(); labelStyle(); layout(); fit(); if (U.sel >= 0) { rest(U.sel); cardPos = place(U.sel); drawCard(); } if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); } }
    else fit();
    if (!ok) { if (raf) { cancelAnimationFrame(raf); raf = 0; } }
  }
  el.addEventListener('click', function (e) {
    var b = e.target.closest('[data-vc]'); if (!b) return;
    e.stopPropagation(); e.preventDefault();
    var a = b.dataset.vc;
    if (a === 'play') { U.paused = !U.paused; b.setAttribute('aria-pressed', U.paused); b.setAttribute('aria-label', U.paused ? 'Play' : 'Pause'); b.innerHTML = vsvg(U.paused ? 'play' : 'pause'); }
    else if (a === 'close') select(-1);
    else select(((U.sel < 0 ? (a === 'next' ? -1 : 0) : U.sel) + (a === 'next' ? 1 : -1) + NP) % NP);
  });
  el.addEventListener('mouseover', function (e) { var t = e.target; if (t && t.tagName === 'I' && t.getAttribute('data-k') !== null) { var b = el.getBoundingClientRect(); showTip(+t.getAttribute('data-k'), e.clientX - b.left, e.clientY - b.top); } });
  el.addEventListener('mouseout', function (e) { if (e.target.tagName === 'I') showTip(-1); });
  return { el: el, apply: apply, select: select, pick: pick, isOk: function () { return ok; }, _t: function () { return { cur: cur, tgt: tgt, labs: labs, LS: LS, cen: cen, grp: grp, cam: cam, stats: stats, paths: paths, yaw: yaw, yawT: yawT, clock: clock, fillM: fillM, ph: ph, mv: mv, cardPos: cardPos, hoverRing: hoverRing, ls: v3 ? v3.style.getPropertyValue('--ls') : '', stk: stk, vsc: vsc, shiftX: shiftX, fov: cam ? cam.fov : 0, gate: gate.slice(), mark: smark ? [smark.getAttribute('cx'), smark.getAttribute('cy'), smark.style.opacity] : null, off: [offX, offY, VW, VH], proj: proj, setHover: function (r) { hoverRing = r; } }; } };
})();

$('#page').addEventListener('click', function (e) {
  var ui = e.target.closest('[data-ui]');
  if (ui) {
    e.preventDefault();
    var a = ui.dataset.ui, v = ui.dataset.v, top = window.pageYOffset;
    if (a === 'kind') { U.kind = v; U.file = ''; } else if (a === 'file') U.file = v;
    renderPage(); window.scrollTo(0, top);
    return;
  }
  var mb = e.target.closest('.mbtn');
  if (mb) { var hd = mb.closest('.hdr'), on = !hd.classList.contains('mopen'); hd.classList.toggle('mopen', on); mb.setAttribute('aria-expanded', String(on)); return; }
  var lk = e.target.closest('a');
  if (lk) {
    var hr = lk.getAttribute('href') || '';
    if (hr.charAt(0) === '#') { e.preventDefault(); var tg = hr.length > 1 && document.getElementById(hr.slice(1)); if (tg && tg.scrollIntoView) tg.scrollIntoView({ behavior: 'smooth', block: 'start' }); var h2 = lk.closest('.hdr'); if (h2) h2.classList.remove('mopen'); }
    else if (/^https?:/.test(hr)) { lk.target = '_blank'; lk.rel = 'noopener'; } /* links that leave this site open in a new tab */
    return;
  }
});
/* When the file list comes from the site build it carries no sizes or dates, so the open file's are asked of GitHub once and remembered. If GitHub does not answer, those two lines simply stay out. */
var seenInfo = {};
function enrich() {
  var gs = byKind(libList()), cur = gs.filter(function (g) { return g[0][0] === U.kind; })[0] || gs[0]; if (!cur) return;
  var f = cur[1].filter(function (d) { return d[2] === U.file; })[0] || cur[1][0]; if (!f || seenInfo[f[2]] || !window.fetch) return;
  seenInfo[f[2]] = 1;
  var api = 'https://api.github.com/repos/oss-slu/oss_cybersecurity/', p = 'docs/' + f[2];
  Promise.all([
    fetch(api + 'commits?per_page=1&path=' + encodeURIComponent(p)).then(function (r) { return r.ok ? r.json() : []; }),
    fetch(api + 'contents/' + encodeURI(p)).then(function (r) { return r.ok ? r.json() : {}; })
  ]).then(function (a) {
    var d = a[0] && a[0][0] && a[0][0].commit && a[0][0].commit.committer && a[0][0].commit.committer.date, n = a[1] && a[1].size, ch = false;
    /* GitHub's own answer is the exact one, so it replaces whatever the page had */
    if (d && f[6] !== String(d).slice(0, 10)) { f[6] = String(d).slice(0, 10); ch = true; }
    if (n && f[5] !== n) { f[5] = n; ch = true; }
    if (ch) { var top = window.pageYOffset; renderPage(); window.scrollTo(0, top); }
  }).catch(function () { });
}
renderPage();
}
boot();
})();
