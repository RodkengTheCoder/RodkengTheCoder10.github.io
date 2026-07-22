(function(){
  "use strict";
  var cards=[].slice.call(document.querySelectorAll(".idx-card"));
  var sections=[].slice.call(document.querySelectorAll(".cat-sec"));
  var details=[].slice.call(document.querySelectorAll(".detail"));
  var datasetTargets=new Set();

  details.forEach(function(detail){
    if(detail.querySelector(".sheet")) datasetTargets.add("#"+detail.id);
  });
  cards.forEach(function(card){
    if(datasetTargets.has(card.getAttribute("href"))){
      card.classList.add("has-dataset");
      var badge=document.createElement("span");
      badge.className="dataset-badge";
      badge.textContent="▦ มี Dataset";
      card.appendChild(badge);
    }
  });

  var chips=document.querySelector(".chips");
  var datasetChip=document.createElement("button");
  datasetChip.type="button";
  datasetChip.className="chip";
  datasetChip.setAttribute("data-f","dataset");
  datasetChip.textContent="▦ มี Dataset";
  if(chips) chips.appendChild(datasetChip);

  var result=document.createElement("div");
  result.className="resultline";
  result.setAttribute("aria-live","polite");
  if(chips) chips.insertAdjacentElement("afterend",result);
  function updateResult(){
    var visible=cards.filter(function(c){return c.style.display!=="none";}).length;
    result.innerHTML="แสดง <strong>"+visible.toLocaleString("th-TH")+"</strong> จาก 441 ฟังก์ชัน • มี Dataset "+datasetTargets.size.toLocaleString("th-TH")+" รายการ";
    sections.forEach(function(s){
      var any=[].some.call(s.querySelectorAll(".idx-card"),function(c){return c.style.display!=="none";});
      s.style.display=any?"":"none";
    });
  }
  datasetChip.addEventListener("click",function(){
    document.querySelectorAll(".chip").forEach(function(c){c.classList.remove("active")});
    datasetChip.classList.add("active");
    var search=document.getElementById("search"); if(search) search.value="";
    cards.forEach(function(card){card.style.display=datasetTargets.has(card.getAttribute("href"))?"":"none"});
    updateResult();
  });
  document.querySelectorAll(".chip:not([data-f='dataset'])").forEach(function(chip){chip.addEventListener("click",function(){setTimeout(updateResult,0)})});
  var search=document.getElementById("search");
  if(search) search.addEventListener("input",function(){document.querySelectorAll(".chip").forEach(function(c){c.classList.remove("active")});setTimeout(updateResult,0)});

  var toast=document.createElement("div");toast.className="copy-toast";toast.textContent="คัดลอกสูตรแล้ว";document.body.appendChild(toast);
  var toastTimer;
  function copied(){clearTimeout(toastTimer);toast.classList.add("show");toastTimer=setTimeout(function(){toast.classList.remove("show")},1400)}
  function copyText(text,done){
    if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(text).then(done).catch(function(){fallback(text,done)});return}
    fallback(text,done);
  }
  function fallback(text,done){var a=document.createElement("textarea");a.value=text;a.style.position="fixed";a.style.opacity="0";document.body.appendChild(a);a.select();try{document.execCommand("copy");done()}catch(e){}a.remove()}
  document.querySelectorAll(".formula").forEach(function(box){
    var formula=box.textContent.trim();
    if(!formula||formula.charAt(0)!=="=") return;
    var button=document.createElement("button");button.type="button";button.className="copy-formula";button.textContent="คัดลอก";button.setAttribute("aria-label","คัดลอกสูตร "+formula);
    button.addEventListener("click",function(e){e.preventDefault();e.stopPropagation();copyText(formula,function(){button.textContent="คัดลอกแล้ว";button.classList.add("copied");copied();setTimeout(function(){button.textContent="คัดลอก";button.classList.remove("copied")},1400)})});
    box.appendChild(button);
  });
  updateResult();
})();

