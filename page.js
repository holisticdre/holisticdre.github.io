(function(){
  var set=document.documentElement.dataset;
  if(set.redirect){location.replace(set.redirect);return}

  /* scheduled links: data-from="2027-01-01" and/or data-until="2027-02-01" on any link */
  var now=new Date();
  document.querySelectorAll("[data-from],[data-until]").forEach(function(el){
    var d=el.dataset;
    if((d.from&&now<new Date(d.from+"T00:00"))||(d.until&&now>=new Date(d.until+"T00:00")))(el.closest("li")||el).remove();
  });

  /* background clips. Still frame only for people who ask for less motion; a first touch starts it if the phone blocks autoplay. */
  var reel=document.querySelector("video.clips");
  if(reel){
    reel.muted=true;
    if(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches){reel.removeAttribute("autoplay");reel.pause()}
    else{
      var play=function(){var p=reel.play();if(p)p.catch(function(){})};
      play();document.addEventListener("touchstart",play,{once:true,passive:true});
    }
  }

  /* video plays inside the page on a web server; opened as a file it goes to YouTube */
  var vsl=document.querySelector("a.vsl");
  if(vsl&&location.protocol.indexOf("http")===0){
    vsl.addEventListener("click",function(e){
      e.preventDefault();
      var f=document.createElement("iframe");
      f.src="https://www.youtube-nocookie.com/embed/"+vsl.dataset.video+"?autoplay=1&playsinline=1&rel=0";
      f.allow="autoplay; encrypted-media; picture-in-picture; fullscreen";f.allowFullscreen=true;f.title="Intro video";
      var box=document.createElement("div");box.className="vsl";box.appendChild(f);vsl.replaceWith(box);
    });
  }

  /* links to Discounts or About also open them */
  function openFold(id){
    var d=document.getElementById(id);
    if(d&&d.tagName==="DETAILS")d.open=true;
  }
  document.querySelectorAll('a[href^="#"]').forEach(function(a){
    a.addEventListener("click",function(){openFold(a.getAttribute("href").slice(1))});
  });
  if(location.hash){
    openFold(location.hash.slice(1));
    var t=document.getElementById(location.hash.slice(1));
    if(t)t.scrollIntoView();
  }

  if(set.counter){
    var s=document.createElement("script");
    s.async=true;s.src="https://gc.zgo.at/count.js";
    s.setAttribute("data-goatcounter","https://"+set.counter+".goatcounter.com/count");
    document.body.appendChild(s);
  }
})();
