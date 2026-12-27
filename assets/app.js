
(function(){
"use strict";
var root=document.documentElement;
try{var t=localStorage.getItem("playtag-theme");if(t)root.setAttribute("data-theme",t);}catch(e){}
function themeMeta(){var light=root.getAttribute("data-theme")==="light";
 document.querySelectorAll('meta[name="theme-color"]').forEach(function(m){
  var media=m.getAttribute("media")||"";
  if(media.indexOf("light")>-1)m.setAttribute("content",light?"#f2f9e8":"#f2f9e8");
  else if(media.indexOf("dark")>-1)m.setAttribute("content","#07131f");});}
document.addEventListener("DOMContentLoaded",function(){
 themeMeta();
 var tb=document.getElementById("themeBtn");
 if(tb)tb.addEventListener("click",function(){
  var next=root.getAttribute("data-theme")==="light"?"dark":"light";
  root.setAttribute("data-theme",next);
  try{localStorage.setItem("playtag-theme",next);}catch(e){}
  themeMeta();});
 var nt=document.getElementById("navToggle"),nl=document.getElementById("navLinks");
 if(nt&&nl)nt.addEventListener("click",function(){nl.classList.toggle("open");});
 var search=document.getElementById("toolSearch");
 if(search)search.addEventListener("input",function(){
  var q=search.value.toLowerCase();
  document.querySelectorAll("[data-search]").forEach(function(c){
   c.style.display=c.getAttribute("data-search").toLowerCase().indexOf(q)>-1?"":"none";});});
 if("IntersectionObserver" in window){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);}});},{threshold:.12});
  document.querySelectorAll(".reveal").forEach(function(el){io.observe(el);});
 }else document.querySelectorAll(".reveal").forEach(function(el){el.classList.add("in");});
 document.querySelectorAll("[data-copy]").forEach(function(btn){
  btn.addEventListener("click",function(){
   var el=document.getElementById(btn.getAttribute("data-copy"));if(!el)return;
   var text=el.textContent;
   function done(){toast("Code copied!");}
   if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(text).then(done,function(){fallback();});}
   else fallback();
   function fallback(){var ta=document.createElement("textarea");ta.value=text;document.body.appendChild(ta);ta.select();
    try{document.execCommand("copy");done();}catch(e){toast("Copy failed — select the code manually.");}ta.remove();}
  });});
 document.querySelectorAll("[data-download]").forEach(function(btn){
  btn.addEventListener("click",function(){
   var el=document.getElementById(btn.getAttribute("data-download"));if(!el)return;
   var blob=new Blob([el.textContent],{type:"text/html"});
   var a=document.createElement("a");a.href=URL.createObjectURL(blob);
   a.download=btn.getAttribute("data-filename")||"playtag-code.html";
   document.body.appendChild(a);a.click();a.remove();
   setTimeout(function(){URL.revokeObjectURL(a.href);},2000);toast("Download started!");});});
 var cl=document.getElementById("copyLink");
 if(cl)cl.addEventListener("click",function(){
  if(navigator.clipboard)navigator.clipboard.writeText(location.href).then(function(){toast("Link copied!");});});
});
function toast(msg){var t=document.querySelector(".toast");
 if(!t){t=document.createElement("div");t.className="toast";document.body.appendChild(t);}
 t.textContent=msg;t.classList.add("show");
 setTimeout(function(){t.classList.remove("show");},2200);}
window.PlayTagToast=toast;
})();
