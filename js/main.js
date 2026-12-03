/* BluePeak Solutions: site behaviour (menu, animations, counters, contact form) */
(function(){
 var CONFIG={whatsapp:"27662338824",email:"kgothatsodavidsegwapa2003@gmail.com"}; // WhatsApp number (country code, digits only) and email used by the contact form
 var d=document,b=d.body;
 b.classList.remove("nojs");
 var rm=matchMedia("(prefers-reduced-motion: reduce)").matches;
 var L=d.getElementById("loader");
 function hide(){L.classList.add("done")}
 addEventListener("load",function(){setTimeout(hide,rm?0:500)});setTimeout(hide,2500);
 var hd=d.getElementById("hd");
 function onS(){hd.classList.toggle("solid",scrollY>30);var pr=d.getElementById("prog"),mx=d.documentElement.scrollHeight-innerHeight;if(pr&&mx>0)pr.style.transform="scaleX("+Math.min(scrollY/mx,1)+")";if(!rm){var m=d.getElementById("mock");if(m&&scrollY<900)m.style.transform="translateY("+(scrollY*-.06)+"px)"}}
 addEventListener("scroll",onS,{passive:true});onS();
 var bg=d.getElementById("burger"),mn=d.getElementById("menu");
 bg.onclick=function(){var o=mn.classList.toggle("open");bg.setAttribute("aria-expanded",o)};
 mn.addEventListener("click",function(e){if(e.target.tagName==="A"){mn.classList.remove("open");bg.setAttribute("aria-expanded","false")}});
 // reveal + counters
 function count(el){var to=+el.dataset.to,t0=null;if(rm){el.textContent=to;return}
  (function f(t){if(!t0)t0=t;var p=Math.min((t-t0)/1200,1);el.textContent=Math.round(to*p);if(p<1)requestAnimationFrame(f)})(performance.now())}
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.15});
 d.querySelectorAll(".rv").forEach(function(el){io.observe(el)});
 var done=false;
 new IntersectionObserver(function(es,o){if(es[0].isIntersecting&&!done){done=true;d.querySelectorAll(".count").forEach(count);o.disconnect()}},{threshold:.4}).observe(d.querySelector(".stats"));
 // price steps: reveal one by one while scrolling
 var stp=[].slice.call(d.querySelectorAll(".stp"));
 if(rm){stp.forEach(function(e){e.classList.add("on")})}
 else{var so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var i=stp.indexOf(e.target);for(var k=0;k<=i;k++)stp[k].classList.add("on")}})},{threshold:.5,rootMargin:"0px 0px -15% 0px"});stp.forEach(function(e){so.observe(e)})}
 // quote buttons preselect
 d.querySelectorAll("[data-svc]").forEach(function(a){a.addEventListener("click",function(){if(a.dataset.svc)d.getElementById("fs").value=a.dataset.svc==="Business website"?"Website":"Web app"})});
 // contact form: validates, then opens WhatsApp or the email app with the enquiry filled in
 var f=d.getElementById("cf"),st=d.getElementById("fst");
 function chk(el,msg,ok){var e=el.parentNode.querySelector(".err");el.setAttribute("aria-invalid",!ok);if(e)e.textContent=ok?"":msg;return ok}
 function val(id){return d.getElementById(id).value.trim()}
 function send(via){
  var n=d.getElementById("fn"),m=d.getElementById("fe"),t=d.getElementById("fd");
  var r=[chk(n,"Enter your full name.",n.value.trim().length>1),
   chk(m,"Enter a valid email address.",/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(m.value.trim())),
   chk(t,"Describe your project in a sentence or two.",t.value.trim().length>9)];
  st.hidden=false;
  if(r.indexOf(false)>-1){st.className="full status bad";st.textContent="Please fix the highlighted fields and try again.";return}
  var text="Hello BluePeak Solutions, I would like a quote.\n\nName: "+val("fn")+"\nBusiness: "+(val("fb")||"-")+"\nEmail: "+val("fe")+"\nPhone: "+(val("fp")||"-")+"\nService: "+val("fs")+"\nBudget: "+val("fbd")+"\n\nProject: "+val("fd");
  st.className="full status";
  if(via==="em"){
   st.textContent="Opening your email app with the enquiry filled in. Press send there to deliver it.";
   location.href="mailto:"+CONFIG.email+"?subject="+encodeURIComponent("Quote request: "+val("fs"))+"&body="+encodeURIComponent(text);
  }else{
   st.textContent="Opening WhatsApp with the enquiry filled in. Press send there to deliver it.";
   open("https://wa.me/"+CONFIG.whatsapp+"?text="+encodeURIComponent(text),"_blank","noopener");
  }
 }
 f.addEventListener("submit",function(e){e.preventDefault();send("wa")});
 d.querySelectorAll("[data-via]").forEach(function(b){b.addEventListener("click",function(){send(b.dataset.via)})});
})();
