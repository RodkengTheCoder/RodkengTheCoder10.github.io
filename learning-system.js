(function(){
  "use strict";
  var cards=[].slice.call(document.querySelectorAll(".idx-card"));
  var details=[].slice.call(document.querySelectorAll(".detail"));
  var sections=[].slice.call(document.querySelectorAll(".cat-sec"));
  var cardData=cards.map(function(card){
    var name=(card.querySelector(".ic-name")?card.querySelector(".ic-name").textContent:card.textContent).replace("⭐","").trim();
    return {card:card,name:name,upper:name.toUpperCase(),href:card.getAttribute("href"),cat:card.getAttribute("data-cat")};
  });
  var byHref={}; cardData.forEach(function(x){byHref[x.href]=x});

  var preferred={
    basic:["SUM","AVERAGE","COUNT","COUNTA","MAX","MIN","IF","AND","OR","IFERROR","SUMIF","COUNTIF","AVERAGEIF","SUMIFS","COUNTIFS","ROUND","ROUNDUP","ROUNDDOWN","ABS","MOD","SUBTOTAL","VLOOKUP","XLOOKUP","INDEX","MATCH","LEFT","RIGHT","MID","LEN","TRIM","CONCAT","TEXTJOIN","FIND","SEARCH","SUBSTITUTE","UPPER","LOWER","PROPER","TODAY","NOW","DATE","YEAR","MONTH","DAY","NETWORKDAYS","WORKDAY","FILTER","SORT","UNIQUE","ISBLANK"],
    office:["IF","IFS","IFERROR","AND","OR","XLOOKUP","VLOOKUP","INDEX","MATCH","XMATCH","SUM","SUMIF","SUMIFS","COUNTIF","COUNTIFS","AVERAGEIF","SUBTOTAL","AGGREGATE","ROUND","TEXT","TEXTJOIN","CONCAT","LEFT","RIGHT","MID","LEN","TRIM","CLEAN","SUBSTITUTE","SEARCH","FIND","DATE","TODAY","NOW","YEAR","MONTH","DAY","EOMONTH","EDATE","NETWORKDAYS","WORKDAY","WEEKDAY","FILTER","SORT","SORTBY","UNIQUE","SEQUENCE","CHOOSECOLS","TAKE","DROP"],
    cleaning:["TRIM","CLEAN","SUBSTITUTE","REPLACE","TEXTSPLIT","TEXTBEFORE","TEXTAFTER","LEFT","RIGHT","MID","LEN","FIND","SEARCH","UPPER","LOWER","PROPER","VALUE","TEXT","NUMBERVALUE","DATEVALUE","TIMEVALUE","CONCAT","TEXTJOIN","EXACT","UNIQUE","FILTER","SORT","SORTBY","TOCOL","TOROW","WRAPROWS","WRAPCOLS","CHOOSECOLS","CHOOSEROWS","TAKE","DROP","EXPAND","VSTACK","HSTACK","LET","IFERROR","IFNA","ISBLANK","ISTEXT","ISNUMBER","TYPE","CELL","ROW","COLUMN","ROWS","COLUMNS"],
    accounting:["SUM","SUMIF","SUMIFS","SUBTOTAL","AGGREGATE","ROUND","ROUNDUP","ROUNDDOWN","MROUND","CEILING","FLOOR","ABS","IF","IFERROR","XLOOKUP","VLOOKUP","INDEX","MATCH","COUNTIF","COUNTIFS","AVERAGE","MIN","MAX","DATE","EOMONTH","EDATE","NETWORKDAYS","YEARFRAC","PMT","PV","FV","NPV","XNPV","IRR","XIRR","RATE","NPER","IPMT","PPMT","CUMIPMT","CUMPRINC","SLN","SYD","DB","DDB","VDB","EFFECT","NOMINAL","RRI","PDURATION","PRICE"]
  };
  function findPreferred(list){
    var chosen=[];
    list.forEach(function(term){
      var hit=cardData.find(function(x){return x.upper===term||x.upper.split(/\s*\/\s*/).indexOf(term)>=0||x.upper.indexOf(term+" ")===0});
      if(hit&&chosen.indexOf(hit)<0) chosen.push(hit);
    });
    return chosen;
  }
  function makePack(id,cats){
    var chosen=findPreferred(preferred[id]);
    cardData.forEach(function(x){if(chosen.length<50&&cats.indexOf(x.cat)>=0&&chosen.indexOf(x)<0) chosen.push(x)});
    cardData.forEach(function(x){if(chosen.length<50&&chosen.indexOf(x)<0) chosen.push(x)});
    return chosen.slice(0,50);
  }
  var packs={
    basic:makePack("basic",["logical","math","lookup","text","date","info"]),
    office:makePack("office",["logical","lookup","text","date","dynamic","math"]),
    cleaning:makePack("cleaning",["text","dynamic","info","lookup"]),
    accounting:makePack("accounting",["financial","math","date","lookup","logical"])
  };

  function inPack(x,id){return packs[id].indexOf(x)>=0}
  function usecases(x){
    var out=[];
    if(inPack(x,"basic")) out.push("ใช้บ่อย");
    if(inPack(x,"office")) out.push("งานออฟฟิศ");
    if(inPack(x,"cleaning")) out.push("Data Cleaning");
    if(inPack(x,"accounting")) out.push("งานบัญชี");
    if(["stat","dynamic","database"].indexOf(x.cat)>=0) out.push("วิเคราะห์ข้อมูล");
    if(["engineering","trig","web"].indexOf(x.cat)>=0) out.push("งานเฉพาะทาง");
    return out;
  }
  cardData.forEach(function(x){
    var uses=usecases(x);x.card.dataset.usecases=uses.join("|");
    var level=inPack(x,"basic")?"basic":((x.card.querySelector(".feat")||inPack(x,"office")||inPack(x,"cleaning")||inPack(x,"accounting"))?"mid":"advanced");
    x.card.dataset.level=level;
    var meta=document.createElement("div");meta.className="learning-meta";
    var levelLabel=level==="basic"?"พื้นฐาน":level==="mid"?"ระดับกลาง":"ขั้นสูง";
    meta.innerHTML='<span class="mini-tag level-'+level+'">'+levelLabel+'</span>'+(uses[0]?'<span class="mini-tag use">'+uses[0]+'</span>':"");
    x.card.appendChild(meta);
  });

  var guide=document.querySelector(".learn-guide");
  var packSection=document.createElement("section");packSection.className="learning-paths";
  var packInfo=[
    ["basic","🌱","50 ฟังก์ชันพื้นฐานที่ควรรู้","เริ่มจากสูตรที่ใช้บ่อย ครอบคลุมการคำนวณ เงื่อนไข ค้นหา ข้อความ และวันที่"],
    ["office","💼","50 ฟังก์ชันสำหรับงานออฟฟิศ","สรุปรายงาน เชื่อมข้อมูล จัดข้อความ จัดการวันทำงาน และสร้างรายการอัตโนมัติ"],
    ["cleaning","🧹","50 ฟังก์ชันสำหรับ Data Cleaning","ลบช่องว่าง แยกข้อความ แปลงชนิดข้อมูล กรองรายการซ้ำ และจัดโครงสร้างข้อมูล"],
    ["accounting","🧾","50 ฟังก์ชันสำหรับงานบัญชี","รวมยอด ปัดเศษ วันที่ทางบัญชี กระแสเงินสด ดอกเบี้ย และค่าเสื่อมราคา"]
  ];
  packSection.innerHTML='<div class="lp-head"><div><h2>ชุดเรียนสำเร็จรูป</h2><p>แต่ละชุดคัดเลือก 50 ฟังก์ชัน เรียนตามเป้าหมายได้โดยไม่ต้องไล่ดูทั้งหมด</p></div><span class="lp-count">4 เส้นทาง • 200 รายการเรียน</span></div><div class="pack-grid">'+packInfo.map(function(p){return '<article class="pack-card"><span class="pack-icon">'+p[1]+'</span><h3>'+p[2]+'</h3><p>'+p[3]+'</p><div class="pack-preview">'+packs[p[0]].slice(0,6).map(function(x){return '<span>'+x.name.split(" /")[0]+'</span>'}).join("")+'</div><button class="open-pack" type="button" data-pack="'+p[0]+'">เปิดชุดเรียน 50 ฟังก์ชัน →</button></article>'}).join("")+'</div>';
  if(guide) guide.insertAdjacentElement("afterend",packSection);

  function showCards(predicate,label){
    cardData.forEach(function(x){x.card.style.display=predicate(x)?"":"none"});
    sections.forEach(function(s){var any=[].some.call(s.querySelectorAll(".idx-card"),function(c){return c.style.display!=="none"});s.style.display=any?"":"none"});
    var result=document.querySelector(".resultline");if(result) result.innerHTML='กำลังแสดง <strong>'+label+'</strong> • 50 ฟังก์ชัน';
    var index=document.getElementById("index");if(index) index.scrollIntoView({behavior:"smooth"});
  }
  packSection.querySelectorAll(".open-pack").forEach(function(btn){btn.addEventListener("click",function(){var id=btn.dataset.pack;showCards(function(x){return packs[id].indexOf(x)>=0},packInfo.find(function(p){return p[0]===id})[2])})});

  var work=document.createElement("div");work.className="work-filters";
  var filters=[["all","ทั้งหมด"],["frequent","ใช้บ่อย"],["office","งานออฟฟิศ"],["cleaning","Data Cleaning"],["accounting","งานบัญชี"],["analysis","วิเคราะห์ข้อมูล"],["advanced","ขั้นสูง"]];
  work.innerHTML='<div class="work-filter-row"><span class="work-label">จัดตามงานจริง:</span>'+filters.map(function(f){return '<button type="button" class="work-chip'+(f[0]==="all"?' active':'')+'" data-work="'+f[0]+'">'+f[1]+'</button>'}).join("")+'</div>';
  var toolbar=document.querySelector(".toolbar");if(toolbar) toolbar.insertAdjacentElement("afterend",work);
  work.querySelectorAll(".work-chip").forEach(function(btn){btn.addEventListener("click",function(){
    work.querySelectorAll(".work-chip").forEach(function(b){b.classList.remove("active")});btn.classList.add("active");var f=btn.dataset.work;
    cardData.forEach(function(x){var ok=f==="all"||(f==="frequent"&&inPack(x,"basic"))||(f==="office"&&inPack(x,"office"))||(f==="cleaning"&&inPack(x,"cleaning"))||(f==="accounting"&&inPack(x,"accounting"))||(f==="analysis"&&x.card.dataset.usecases.indexOf("วิเคราะห์ข้อมูล")>=0)||(f==="advanced"&&x.card.dataset.level==="advanced");x.card.style.display=ok?"":"none"});
    sections.forEach(function(s){var any=[].some.call(s.querySelectorAll(".idx-card"),function(c){return c.style.display!=="none"});s.style.display=any?"":"none"});
    var visible=cardData.filter(function(x){return x.card.style.display!=="none"}).length;var result=document.querySelector(".resultline");if(result) result.innerHTML='แสดง <strong>'+visible.toLocaleString("th-TH")+'</strong> ฟังก์ชันตามงานจริง';
  })});

  var datasets={
    logical:{h:["พนักงาน","คะแนน","สถานะ"],r:[["Anan",82,"Active"],["Mali",65,"Active"],["Nida",91,"Review"],["Somchai",54,"Inactive"],["Ploy",76,"Active"]]},
    lookup:{h:["รหัส","สินค้า","ราคา"],r:[["P001","Keyboard",890],["P002","Mouse",450],["P003","Monitor",6200],["P004","Headset",1290],["P005","Webcam",1750]]},
    text:{h:["ข้อความดิบ","ชื่อ","จังหวัด"],r:[["  ANAN  ","Anan","Bangkok"],["MALI-001","Mali","Chiang Mai"],["nida@email.com","Nida","Phuket"],["SOMCHAI  ","Somchai","Khon Kaen"],["Ploy,Sales","Ploy","Rayong"]]},
    date:{h:["วันที่","วันเริ่มต้น","วันสิ้นสุด"],r:[["2026-01-05","2026-01-01","2026-01-31"],["2026-02-12","2026-02-01","2026-02-28"],["2026-03-18","2026-03-01","2026-03-31"],["2026-04-23","2026-04-01","2026-04-30"],["2026-05-29","2026-05-01","2026-05-31"]]},
    math:{h:["เดือน","ยอดขาย","ต้นทุน"],r:[["Jan",125000,82000],["Feb",138000,87000],["Mar",119000,79000],["Apr",152000,96000],["May",164000,101000]]},
    trig:{h:["จุด","มุม","ระยะทาง"],r:[["A",15,12.5],["B",30,18.2],["C",45,24.1],["D",60,31.8],["E",75,40.3]]},
    stat:{h:["กลุ่ม","คะแนน","จำนวน"],r:[["A",72,18],["A",85,22],["B",67,16],["B",91,25],["C",78,20]]},
    dynamic:{h:["Order ID","ภูมิภาค","ยอดขาย"],r:[["SO001","North",12500],["SO002","South",9800],["SO003","East",15200],["SO004","North",11100],["SO005","West",13400]]},
    financial:{h:["งวด","กระแสเงินสด","อัตรา"],r:[[0,-100000,"5%"],[1,28000,"5%"],[2,32000,"5%"],[3,36000,"5%"],[4,41000,"5%"]]},
    engineering:{h:["การวัด","ค่า","หน่วย"],r:[["Sample A",12.5,"mm"],["Sample B",18.2,"mm"],["Sample C",9.7,"mm"],["Sample D",21.4,"mm"],["Sample E",16.8,"mm"]]},
    info:{h:["เซลล์","ค่าตัวอย่าง","ชนิดข้อมูล"],r:[["A2",1250,"Number"],["A3","Excel","Text"],["A4","2026-07-22","Date"],["A5","", "Blank"],["A6","#N/A","Error"]]},
    web:{h:["รายการ","URL","สถานะ"],r:[["API 1","https://example.com/api/1","Ready"],["API 2","https://example.com/api/2","Ready"],["Page A","https://example.com/a","Active"],["Page B","https://example.com/b","Active"],["Feed","https://example.com/feed","Ready"]]},
    database:{h:["ID","แผนก","ยอดขาย"],r:[[1,"Sales",125000],[2,"HR",42000],[3,"Sales",98000],[4,"IT",76000],[5,"Sales",142000]]}
  };
  function cleanSyntax(box){var clone=box.cloneNode(true);clone.querySelectorAll("button").forEach(function(b){b.remove()});return clone.textContent.trim().split("|")[0].trim()}
  function splitArgs(text){var out=[],part="",depth=0;for(var i=0;i<text.length;i++){var ch=text[i];if(ch==="(")depth++;if(ch===")")depth--;if(ch===","&&depth===0){out.push(part.trim());part=""}else part+=ch}if(part.trim())out.push(part.trim());return out}
  function syntaxParts(syntax){var open=syntax.indexOf("("),close=syntax.lastIndexOf(")");if(open<0||close<open)return[];return splitArgs(syntax.slice(open+1,close)).filter(function(x){return x&&x!=="..."})}
  function explainArg(raw){
    var n=raw.replace(/[\[\]]/g,"").replace(/\.\.\./g,"").trim().toLowerCase();
    var rules=[[/logical_test|condition/,"เงื่อนไขที่ต้องตรวจสอบ โดยผลลัพธ์ต้องเป็น TRUE หรือ FALSE"],[/value_if_true/,"ค่าที่ให้แสดงเมื่อเงื่อนไขเป็นจริง"],[/value_if_false/,"ค่าที่ให้แสดงเมื่อเงื่อนไขเป็นเท็จ"],[/lookup_value/,"ค่าหรือเซลล์ที่ต้องการค้นหา"],[/lookup_array|lookup_range/,"ช่วงข้อมูลที่ใช้ค้นหาค่า"],[/return_array|result_range/,"ช่วงข้อมูลที่ต้องการให้คืนผลลัพธ์"],[/table_array/,"ตารางข้อมูลทั้งหมดที่ใช้ค้นหา"],[/criteria_range/,"ช่วงข้อมูลที่นำไปตรวจสอบเงื่อนไข"],[/criteria|criterion/,"เงื่อนไข เช่น \"Sales\" หรือ \">=1000\""],[/sum_range/,"ช่วงตัวเลขที่ต้องการนำมารวม"],[/average_range/,"ช่วงตัวเลขที่ต้องการหาค่าเฉลี่ย"],[/database/,"ช่วงฐานข้อมูลที่มีหัวตารางรวมอยู่ด้วย"],[/field/,"ชื่อหรือหมายเลขคอลัมน์ที่จะนำมาคำนวณ"],[/delimiter|separator/,"อักขระที่ใช้คั่นข้อความ เช่น เครื่องหมายจุลภาคหรือช่องว่าง"],[/text/,"ข้อความหรือเซลล์ข้อความที่ต้องการนำไปประมวลผล"],[/start_date/,"วันที่เริ่มต้นของช่วงเวลา"],[/end_date/,"วันที่สิ้นสุดของช่วงเวลา"],[/date/,"วันที่หรือเซลล์ที่เก็บวันที่"],[/num_digits|digits/,"จำนวนหลักทศนิยมหรือตำแหน่งที่ต้องการ"],[/number|num|value|x|y/,"ตัวเลข ค่า หรือเซลล์ที่ต้องการคำนวณ"],[/array|range|reference|ref/,"ช่วงเซลล์หรืออาเรย์ข้อมูลที่ฟังก์ชันจะนำไปใช้"],[/rate/,"อัตราดอกเบี้ยต่อหนึ่งงวด"],[/nper|period/,"จำนวนงวดทั้งหมด"],[/pmt|payment/,"จำนวนเงินที่จ่ายหรือรับในแต่ละงวด"],[/pv/,"มูลค่าปัจจุบัน"],[/fv/,"มูลค่าในอนาคต"],[/row_num/,"ลำดับแถวที่ต้องการคืนค่า"],[/col_num|column_num/,"ลำดับคอลัมน์ที่ต้องการคืนค่า"],[/if_not_found/,"ค่าที่ให้แสดงเมื่อค้นหาไม่พบ"],[/function_num/,"หมายเลขที่กำหนดว่าจะใช้การคำนวณชนิดใด"],[/lambda|function/,"ฟังก์ชันหรือ LAMBDA ที่ต้องการนำไปใช้กับข้อมูล"]];
    for(var i=0;i<rules.length;i++)if(rules[i][0].test(n))return rules[i][1];
    return "ค่าหรือช่วงข้อมูลสำหรับ "+n+" ให้แทนด้วยเซลล์ที่ตรงกับงานของคุณ";
  }
  function sampleArg(raw,i){var n=raw.replace(/[\[\].]/g,"").toLowerCase();if(/lookup_value/.test(n))return "E2";if(/lookup_array/.test(n))return "A2:A6";if(/return_array/.test(n))return "C2:C6";if(/database/.test(n))return "A1:C6";if(/field/.test(n))return '"ยอดขาย"';if(/criteria_range/.test(n))return "B2:B6";if(/criteria|criterion/.test(n))return '">=70"';if(/sum_range|average_range/.test(n))return "C2:C6";if(/logical_test|condition/.test(n))return "B2>=70";if(/value_if_true/.test(n))return '"ผ่าน"';if(/value_if_false/.test(n))return '"ไม่ผ่าน"';if(/url/.test(n))return "B2";if(/delimiter|separator/.test(n))return '", "';if(/text/.test(n))return "A2";if(/date/.test(n))return "A2";if(/rate/.test(n))return "0.05";if(/nper|period/.test(n))return "12";if(/pmt|payment/.test(n))return "-1000";if(/array|range|reference|ref/.test(n))return String.fromCharCode(65+(i%3))+"2:"+String.fromCharCode(65+(i%3))+"6";if(/row_num/.test(n))return "2";if(/col_num/.test(n))return "3";if(/if_not_found/.test(n))return '"ไม่พบ"';return ["B2","C2","B2:B6","A2","1","0"][i%6]}
  function exampleFormula(syntax){var open=syntax.indexOf("("),close=syntax.lastIndexOf(")");if(open<0||close<open)return syntax;var name=syntax.slice(0,open);var args=syntaxParts(syntax).slice(0,6);return name+"("+args.map(sampleArg).join(", ")+")"}
  function makeTable(ds){var html='<table class="sheet"><tr class="hdrrow"><td></td>'+ds.h.map(function(h){return '<td>'+h+'</td>'}).join("")+'</tr>';ds.r.forEach(function(row,i){html+='<tr><th>'+(i+2)+'</th>'+row.map(function(v){return '<td>'+v+'</td>'}).join("")+'</tr>'});return html+'</table>'}

  details.forEach(function(detail){
    var data=byHref["#"+detail.id];if(!data)return;
    var syntaxBox=detail.querySelector(".formula");if(!syntaxBox)return;var syntax=cleanSyntax(syntaxBox),parts=syntaxParts(syntax);
    var breakdown=document.createElement("div");breakdown.className="syntax-breakdown";
    breakdown.innerHTML='<h3>🧩 แยก Syntax ทีละส่วน</h3><p class="panel-help">อ่านจากซ้ายไปขวา: ค่าที่ไม่มี [ ] ต้องใส่ ส่วนค่าที่อยู่ใน [ ] เป็นตัวเลือก</p>'+(parts.length?'<div class="arg-list">'+parts.map(function(raw){var optional=raw.indexOf("[")>=0;return '<div class="arg-item"><code class="arg-name">'+raw.replace(/</g,"&lt;")+'</code><span class="arg-status '+(optional?'optional':'required')+'">'+(optional?'เลือกใส่':'ต้องใส่')+'</span><span class="arg-explain">'+explainArg(raw)+'</span></div>'}).join("")+'</div>':'<div class="no-args">ฟังก์ชันนี้ไม่ต้องระบุ argument เพียงพิมพ์ชื่อฟังก์ชันและวงเล็บให้ครบ</div>');
    var firstSec=detail.querySelector(".sec");if(firstSec) firstSec.insertAdjacentElement("afterend",breakdown);
    if(!detail.querySelector(".sheet")){
      var ds=datasets[data.cat]||datasets.math;var panel=document.createElement("div");panel.className="sec auto-dataset";
      panel.innerHTML='<div class="sec-h"><div class="dot">D</div><div class="title">Dataset สำหรับทดลอง <span class="auto-label">สร้างให้ครบทุกฟังก์ชัน</span></div></div><p class="dataset-note">ใช้ตารางตัวอย่างนี้เพื่อแทนค่าหรือช่วงเซลล์ใน Syntax แล้วปรับให้ตรงกับข้อมูลจริงของคุณ</p>'+makeTable(ds)+'<div class="trial-formula">'+exampleFormula(syntax).replace(/</g,"&lt;")+'</div><div class="trial-caption">โครงทดลองอัตโนมัติ — ตรวจชนิด argument ด้านบนก่อนนำไปใช้กับงานจริง</div>';
      var bottom=detail.querySelector(".backbar.bottom");detail.insertBefore(panel,bottom||null);
    }
  });
  cardData.forEach(function(x){
    if(!x.card.querySelector(".dataset-badge")){
      var badge=document.createElement("span");badge.className="dataset-badge dataset-complete";badge.textContent="▦ มี Dataset";x.card.appendChild(badge);
    }
  });

  var explicit={VLOOKUP:["XLOOKUP","INDEX","MATCH"],HLOOKUP:["XLOOKUP","INDEX","MATCH"],XLOOKUP:["VLOOKUP","INDEX","XMATCH"],CONCATENATE:["CONCAT","TEXTJOIN"],CONCAT:["TEXTJOIN","CONCATENATE"],IF:["IFS","SWITCH","IFERROR"],IFERROR:["IFNA","IF"],SUMIF:["SUMIFS","SUMPRODUCT"],COUNTIF:["COUNTIFS","SUMPRODUCT"],AVERAGEIF:["AVERAGEIFS"],INDEX:["MATCH","XMATCH","XLOOKUP"],MATCH:["XMATCH","INDEX","XLOOKUP"],LEFT:["TEXTBEFORE","MID"],RIGHT:["TEXTAFTER","MID"],MID:["TEXTSPLIT","LEFT","RIGHT"],FIND:["SEARCH"],SEARCH:["FIND"],TODAY:["NOW","DATE"],NOW:["TODAY","TIME"],FILTER:["SORT","UNIQUE","TAKE"],MAX:["MAXIFS","MIN"],MIN:["MINIFS","MAX"]};
  function findCard(term){return cardData.find(function(x){return x.upper===term||x.upper.split(/\s*\/\s*/).indexOf(term)>=0})}
  details.forEach(function(detail){var current=byHref["#"+detail.id];if(!current)return;var key=current.upper.split(/[\s/]/)[0],related=[];(explicit[key]||[]).forEach(function(n){var x=findCard(n);if(x&&x!==current&&related.indexOf(x)<0)related.push(x)});cardData.forEach(function(x){if(related.length<4&&x!==current&&x.cat===current.cat&&related.indexOf(x)<0)related.push(x)});var panel=document.createElement("div");panel.className="related-panel";panel.innerHTML='<h3>🔗 เกี่ยวข้องและใช้แทนกันได้</h3><p class="panel-help">เปรียบเทียบฟังก์ชันใกล้เคียงก่อนเลือกใช้ โดยเฉพาะสูตรรุ่นเก่ากับฟังก์ชัน Microsoft 365</p><div class="related-links">'+related.slice(0,4).map(function(x){return '<a class="related-link" href="'+x.href+'">'+x.name+' →</a>'}).join("")+'</div><p class="related-note">ฟังก์ชันในกลุ่มเดียวกันอาจให้ผลต่างกัน ควรตรวจ Syntax และเวอร์ชัน Excel ในหน้ารายละเอียด</p>';var bottom=detail.querySelector(".backbar.bottom");detail.insertBefore(panel,bottom||null)});

  var oldDatasetChip=document.querySelector('.chip[data-f="dataset"]');if(oldDatasetChip)oldDatasetChip.remove();
  var result=document.querySelector(".resultline");if(result)result.innerHTML='แสดง <strong>441</strong> ฟังก์ชัน • มี Dataset และคำอธิบาย Syntax ครบ 441 รายการ';
  var allChip=document.querySelector('.chip[data-f="all"]');if(allChip)allChip.addEventListener("click",function(){work.querySelectorAll(".work-chip").forEach(function(b){b.classList.remove("active")});work.querySelector('[data-work="all"]').classList.add("active")});
})();
