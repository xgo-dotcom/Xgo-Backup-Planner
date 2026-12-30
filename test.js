// Xgo Backup Planner v1000.0 — jsdom tests (Xgo new specifications v1000.0)
// Run: node test.js  (needs jsdom: npm install jsdom, or NODE_PATH to a jsdom install)
"use strict";
const fs = require("fs");
const path = require("path");
let JSDOM, VirtualConsole;
try { ({ JSDOM, VirtualConsole } = require("jsdom")); }
catch (e) { ({ JSDOM, VirtualConsole } = require(path.join(process.env.HOME, "workspace/test-v130/node_modules/jsdom"))); }
const html = fs.readFileSync(path.join(__dirname, "index.html"), "utf8");
const readme = fs.readFileSync(path.join(__dirname, "README.md"), "utf8");
let pass = 0, fail = 0;
function check(name, cond) { if (cond) { pass++; console.log("PASS", name); } else { fail++; console.log("FAIL", name); } }
const errors = [];
const vc = new VirtualConsole();
vc.on("jsdomError", (e) => { const m = String((e && e.message) || e); if (/scrollTo|scrollIntoView|getContext|canvas|Not implemented/i.test(m)) return; errors.push(m); });
const dom = new JSDOM(html, { runScripts: "dangerously", url: "http://localhost/", pretendToBeVisual: true, virtualConsole: vc });
const w = dom.window, d = w.document;
const $ = (id) => d.getElementById(id);
function fire(el, type) { el.dispatchEvent(new w.Event(type, { bubbles: true })); }

// --- spec v1000.0 ---
check("spec v1000.0 in title and visible on page", d.title.includes("Xgo Backup Planner") && d.title.includes("v1000.0") && d.body.textContent.includes("v1000.0"));
check("spec viewport meta (phone-first)", !!d.querySelector("meta[name=viewport]"));
check("spec left icon rail with labelled buttons", d.querySelectorAll(".rail button").length >= 8 && [...d.querySelectorAll(".rail button")].every((b) => b.getAttribute("aria-label") && b.getAttribute("data-xgo-target")));
check("spec rail buttons click without throwing", (() => { try { d.querySelectorAll(".rail button").forEach((b) => b.click()); return true; } catch (e) { return false; } })());
check("spec rail marks active button aria-current", !!d.querySelector(".rail button[aria-current]"));
const help = $("xgo-help");
check("spec help: steps, honest limits, privacy, licence", !!help && help.textContent.includes("How to use") && help.textContent.includes("Honest limits") && help.textContent.includes("privacy") && help.textContent.includes("All Rights Reserved"));
check("spec phone css: rail padding + no overflow-x", html.includes("padding-left:64px") && html.includes("overflow-x:hidden") && html.includes(".rail{position:fixed;left:0"));
check("spec focus visible + reduced motion + print", html.includes(":focus-visible") && html.includes("prefers-reduced-motion") && html.includes("@media print"));
check("spec local/offline-first privacy note", html.includes("Local/offline-first privacy") && html.includes("data stays on this device"));
check("spec A$20/month suggested price shown", html.includes("A$20/month"));
check("spec copyright line", html.includes("© 2026 Joel Garland / Xgo") && html.includes("All Rights Reserved"));

// --- honest limits, no network ---
check("honest: does not back up/copy/sync/scan", /does not back up, copy, sync or scan/i.test(html));
check("honest: no cloud", /no cloud/i.test(html));
check("honest: user does backups themselves", /you do the backups yourself/i.test(html));
check("honest: estimates only", /estimates only/i.test(html));
check("honest: no reminders claim", /sends no reminders/i.test(html));
check("no fetch/XHR/WebSocket", !/fetch\(|XMLHttpRequest|WebSocket/.test(html));
check("no external scripts/links/images", !/<script[^>]+src=|<link[^>]+href="(?!data:image\/webp;base64,)|<img[^>]+src="http/i.test(html));
check("no external URLs except Stripe/PayPal subscription", !/https?:\/\//.test(html.replace(/https:\/\/(?:buy\.stripe\.com|checkout\.stripe\.com|www\.paypal\.com)\/[^\s\"'<]+/g, "")));
check("subscription-only Stripe+PayPal buttons present", html.includes('id="xgo-subscribe"') && html.includes('Subscribe with Stripe — A$20/month') && html.includes('Subscribe with PayPal — A$20/month') && !html.includes('Buy Now') && readme.includes('Subscribe with Stripe — A$20/month') && readme.includes('Subscribe with PayPal — A$20/month'));
check("subscription-only Stripe+PayPal buttons present", html.includes('id="xgo-subscribe"') && html.includes('Subscribe with Stripe — A$20/month') && html.includes('Subscribe with PayPal — A$20/month') && !html.includes('Buy Now') && readme.includes('Subscribe with Stripe — A$20/month') && readme.includes('Subscribe with PayPal — A$20/month'));
check("data in localStorage only", html.includes("localStorage") && html.includes("xgo-backup-planner-v1000"));

// --- sections & controls exist ---
["overview","items","checklist","calculator","schedule","restore","summary"].forEach((id) =>
  check("section #" + id + " exists", !!$(id)));
check("item form: name/category/size/importance", !!($("itemName") && $("itemCat") && $("itemSize") && $("itemImp")));
check("categories files/photos/projects/other", ["files","photos","projects","other"].every((v) => !!d.querySelector('#itemCat option[value="' + v + '"]')));
check("importance low/medium/high/critical", ["low","medium","high","critical"].every((v) => !!d.querySelector('#itemImp option[value="' + v + '"]')));
check("schedule picker daily/weekly/monthly", ["daily","weekly","monthly"].every((v) => !!d.querySelector('[data-schedule="' + v + '"]')));
check("3-2-1 wording present", html.includes("3 copies") && html.includes("2 media types") && html.includes("1 offsite"));
check("export/import/reset/copy controls", !!($("exportBtn") && $("importBtn") && $("resetBtn") && $("copyBtn") && $("jsonText") && $("summaryText")));

// --- pure logic ---
const X = w.XgoBackup;
check("logic exposed", !!X && typeof X.calcStorage === "function");
let c = X.calcStorage(100, 3, 20);
check("calc: 100GB x3 = 300GB all copies", c.all === 300);
check("calc: +20% headroom = 360GB", c.withHeadroom === 360);
check("calc: per-copy with headroom 120GB -> 250GB drive", c.perCopyWithHeadroom === 120 && c.driveGB === 250);
check("calc: copies clamp high to 5", X.calcStorage(10, 9, 0).copies === 5);
check("calc: copies clamp low to 1", X.calcStorage(10, 0, 0).copies === 1);
check("calc: headroom clamp to 200", X.calcStorage(10, 1, 999).headroomPct === 200);
check("calc: 900GB copy -> 1TB drive", X.calcStorage(900, 3, 0).driveGB === 1000);
check("calc: huge plan -> no single drive", X.calcStorage(30000, 3, 20).driveGB === null);
check("calc: zero items -> zero totals", X.calcStorage(0, 3, 20).all === 0);
check("fmtGB under 1TB stays GB", X.fmtGB(500) === "500 GB");
check("fmtGB 1500GB shows TB", X.fmtGB(1500).includes("1.5 TB"));
check("totalGB sums items", X.totalGB([{sizeGB:10},{sizeGB:2.5}]) === 12.5);
check("progress 0% fresh", X.progressPct({checks:{},restore:{}}) === 0);
check("progress 50% at 5/10 ticks", X.progressPct({checks:{copy1:1,copy2:1,copy3:1,media:1,offsite:1},restore:{}}) === 50);
check("progress 100% at 10/10 ticks", X.progressPct({checks:{copy1:1,copy2:1,copy3:1,media:1,offsite:1},restore:{pick:1,restore:1,open:1,version:1,note:1}}) === 100);
check("checklists are 5 + 5", X.CHECKS.length === 5 && X.RESTORE.length === 5);

// --- DOM flow: items ---
check("starts empty", $("statItems").textContent === "0" && $("statProgress").textContent === "0%");
$("itemName").value = "Family photos"; $("itemCat").value = "photos"; $("itemSize").value = "120"; $("itemImp").value = "critical";
$("addBtn").click();
check("add item: listed + stats", $("itemList").textContent.includes("Family photos") && $("statItems").textContent === "1" && $("statSize").textContent.includes("120"));
check("add item: saved to localStorage", (w.localStorage.getItem("xgo-backup-planner-v1000") || "").includes("Family photos"));
$("itemName").value = ""; $("itemSize").value = "10"; $("addBtn").click();
check("invalid: no name rejected", $("statItems").textContent === "1" && $("itemStatus").textContent.includes("name"));
$("itemName").value = "Bad size"; $("itemSize").value = "-5"; $("addBtn").click();
check("invalid: negative size rejected", $("statItems").textContent === "1");
$("itemName").value = "Xgo projects"; $("itemCat").value = "projects"; $("itemSize").value = "80"; $("itemImp").value = "high";
$("addBtn").click();
check("second item: total 200GB + category table", $("statSize").textContent.includes("200") && $("catTotals").textContent.includes("photos") && $("catTotals").textContent.includes("projects"));
check("calculator defaults: 3 copies of 200GB = 600GB", $("calcAll").textContent.includes("600"));
check("calculator headroom 20% = 720GB", $("calcHead").textContent.includes("720"));
$("copiesInput").value = "2"; fire($("copiesInput"), "change");
check("copies input updates calculator", $("calcAll").textContent.includes("400") && $("statCopies").textContent === "2");
$("headroomInput").value = "0"; fire($("headroomInput"), "change");
check("headroom input updates calculator", $("calcHead").textContent.includes("400"));
$("copiesInput").value = "3"; fire($("copiesInput"), "change");
$("headroomInput").value = "20"; fire($("headroomInput"), "change");

// --- DOM flow: checklists & progress ---
const boxes = () => [...d.querySelectorAll("#checkList input[type=checkbox]")];
check("3-2-1 checklist renders 5 boxes", boxes().length === 5);
boxes()[0].click(); boxes()[1].click();
check("ticking 2 updates score", $("checkScore").textContent.includes("2 / 5"));
check("progress 20% at 2/10 ticks", $("statProgress").textContent === "20%");
const rboxes = () => [...d.querySelectorAll("#restoreList input[type=checkbox]")];
check("restore checklist renders 5 boxes", rboxes().length === 5);
rboxes()[0].click();
check("restore tick updates score + progress 30%", $("restoreScore").textContent.includes("1 / 5") && $("statProgress").textContent === "30%");
$("untickBtn").click();
check("untick all resets progress", $("statProgress").textContent === "0%" && $("checkScore").textContent.includes("0 / 5"));

// --- DOM flow: schedule, restore date, summary ---
d.querySelector('[data-schedule="daily"]').click();
check("schedule daily picked", $("scheduleText").textContent.includes("daily") && $("scheduleText").textContent.includes("365"));
d.querySelector('[data-schedule="monthly"]').click();
check("schedule monthly picked", $("scheduleText").textContent.includes("monthly") && $("scheduleText").textContent.includes("12 runs"));
check("schedule button aria-pressed", d.querySelector('[data-schedule="monthly"]').getAttribute("aria-pressed") === "true");
$("lastTested").value = "2026-12-28"; fire($("lastTested"), "change");
check("last tested date recorded", $("lastTestedText").textContent.includes("2026-12-28"));
check("summary is copyable plan text", $("summaryText").value.includes("Family photos") && $("summaryText").value.includes("Schedule: Monthly") && $("summaryText").value.includes("Progress:"));
check("summary carries honest limits", /does not back up/i.test($("summaryText").value));
$("copyBtn").click();
check("copy button gives status", $("copyStatus").textContent.length > 0);
$("printBtn").click();
check("print button clicks without throwing", true);

// --- DOM flow: example, delete, export/import, reset ---
$("exampleBtn").click();
check("example plan loads 3 items", $("statItems").textContent === "3" && $("itemList").textContent.includes("example"));
d.querySelector("[data-del]").click();
check("delete item works", $("statItems").textContent === "2" && $("itemStatus").textContent.includes("Deleted"));
$("exportBtn").click();
let exported = null;
try { exported = JSON.parse($("jsonText").value); } catch (e) {}
check("export JSON parseable with items", !!exported && Array.isArray(exported.items) && exported.items.length === 2);
$("jsonText").value = JSON.stringify({items:[{name:"Imported thing",category:"files",sizeGB:5,importance:"low"}],checks:{copy1:true},restore:{},schedule:"weekly",copies:3,headroom:20,lastTested:""});
$("importBtn").click();
check("import JSON applies", $("statItems").textContent === "1" && $("itemList").textContent.includes("Imported thing") && $("checkScore").textContent.includes("1 / 5"));
$("jsonText").value = "not json {";
$("importBtn").click();
check("invalid import rejected, plan unchanged", $("statItems").textContent === "1" && $("jsonStatus").textContent.includes("could not be imported"));
$("resetBtn").click();
check("reset first tap only arms", $("statItems").textContent === "1" && $("resetBtn").textContent.includes("confirm"));
$("resetBtn").click();
check("reset second tap clears plan", $("statItems").textContent === "0" && $("statProgress").textContent === "0%");

// --- files & governance ---
const files = fs.readdirSync(__dirname).filter((f) => !f.startsWith(".")).sort();
check("exactly 9 files", files.length === 9);
check("9 expected filenames", JSON.stringify(files) === JSON.stringify(["BRANCH-PROTECTION.md","CODEOWNERS","CODE_OF_CONDUCT.md","CONTRIBUTING.md","LICENSE","README.md","icon.webp","index.html","test.js"]));
const license = fs.readFileSync(path.join(__dirname, "LICENSE"), "utf8");
check("licence All Rights Reserved Joel Garland / Xgo", license.includes("All Rights Reserved") && license.includes("Joel Garland / Xgo"));
check("codeowners @mrj101-dotcom", fs.readFileSync(path.join(__dirname, "CODEOWNERS"), "utf8").includes("* @mrj101-dotcom"));
const contrib = fs.readFileSync(path.join(__dirname, "CONTRIBUTING.md"), "utf8");
check("contributing ask-first + open issue", /ask first/i.test(contrib) && /open an issue/i.test(contrib));
check("contributing PR only + moelzy merges", /pull request/i.test(contrib) && contrib.includes("moelzy) merges"));
check("branch protection doc present", fs.readFileSync(path.join(__dirname, "BRANCH-PROTECTION.md"), "utf8").includes("main"));
check("code of conduct present", /be kind/i.test(fs.readFileSync(path.join(__dirname, "CODE_OF_CONDUCT.md"), "utf8")));
check("readme title + version", readme.includes("# Xgo Backup Planner") && readme.includes("v1000.0"));
check("readme price A$20/month", readme.includes("A$20/month"));
check("readme honest limits", /does not back up/i.test(readme) && /estimates only/i.test(readme));
check("readme spec section + guide/promo", readme.includes("## New specifications v1000.0") && readme.includes("guide.png") && readme.includes("promo.mp4"));
check("readme permission rules", readme.includes("moelzy merges") && readme.includes("All Rights Reserved"));
check("readme test command", readme.includes("node test.js"));

check("no JS errors", errors.length === 0);
/* Xgo style + picture guide */
check("style: watermark", html.includes("xgo-watermark"));
check("style: embedded icon data URI (favicon + watermark)", (html.match(/data:image\/webp;base64,/g)||[]).length >= 2);
check("style: AI-generated illustration label", html.includes("AI-generated illustration"));
check("style: diagram", html.includes("xgo-diagram"));
check("style: picture guide", html.includes("How it works — picture guide"));
check("style: diagram steps", html.includes("List files") && html.includes("Test restore"));
check("style: smaller clearer font 15.5px", html.includes("font-size:15.5px"));

console.log("\n" + pass + " passed, " + fail + " failed, " + errors.length + " JS errors");
if (errors.length) console.log(errors);
w.close(); process.exit(fail || errors.length ? 1 : 0);
