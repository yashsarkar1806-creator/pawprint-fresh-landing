(function(){var P=window.Pawprint,$=function(i){return document.getElementById(i)};var dl=window.dataLayer=window.dataLayer||[];var debug=/[?&]debug=1/.test(location.search);
var utm=P.parseUtm(location.search);var plan="weekly";
function ev(n,p){var o=Object.assign({event:n},p||{});dl.push(o);if(debug){$("dbg").style.display="block";$("dbg").textContent+=JSON.stringify(o)+"\n"}}
var H={A:["Fresh meals, portioned for your dog.","Tell us their weight and life stage. We work out a daily portion and a box that fits."],B:["Stop guessing how much to feed.","Get a daily portion in grams and a delivery plan in under a minute."],C:["Real food. Real portions. Real simple.","A fictional fresh-food subscription with a transparent feeding formula."]};
var v=P.pickVariant(Math.random());try{var s=sessionStorage.getItem("pp_v");if(s&&H[s])v=s;else sessionStorage.setItem("pp_v",v)}catch(e){}
$("hl").textContent=H[v][0];$("sub").textContent=H[v][1];ev("hero_view",{variant:v});
var pd=$("plans");Object.keys(P.PLANS).forEach(function(k){var l=document.createElement("label");l.innerHTML='<input type="radio" name="plan" value="'+k+'"'+(k===plan?" checked":"")+'> '+P.PLANS[k].label+" (−"+Math.round(P.PLANS[k].discount*100)+"%)";pd.appendChild(l)});
function inp(){return{weightKg:parseFloat($("w").value),stage:$("st").value,activity:$("ac").value,currency:$("cur").value}}
function money(n,c){return(c==="INR"?"₹":"A$")+n.toLocaleString(c==="INR"?"en-IN":"en-AU",{minimumFractionDigits:c==="INR"?0:2,maximumFractionDigits:2})}
function render(){var i=inp(),q=P.quote(i,plan);$("e").textContent=q.errors.join(" ");if(q.errors.length){$("out").innerHTML="<p>Enter valid details to see a plan.</p>";return}
$("out").innerHTML='<div class="big">'+q.gramsPerDay+' g / day</div><p>'+q.kcal+' kcal across '+q.mealsPerDay+' meals</p><p>Box: '+q.kgPerBox+' kg · <b>'+money(q.price,i.currency)+'</b> <s>'+money(q.listPrice,i.currency)+'</s> ('+Math.round(q.discount*100)+'% off'+(q.discountCapped?', capped to protect margin':'')+')</p><p>'+money(q.perDay,i.currency)+' per day · modelled gross margin '+Math.round(q.margin*100)+'%</p><button class="btn" id="add">Add this plan</button>';
$("add").onclick=function(){ev("add_to_cart",{currency:i.currency,value:q.price,items:[{item_id:"fresh-box-"+plan,quantity:1}]});$("lr").textContent="Plan noted (demo, nothing stored). Join the waitlist below."}}
["w","st","ac","cur"].forEach(function(id){$(id).addEventListener("change",function(){ev("plan_calc",{field:id});render()});$(id).addEventListener("input",render)});
pd.addEventListener("change",function(e){plan=e.target.value;ev("plan_select",{plan:plan});render()});
$("cta").onclick=function(){ev("cta_click",{variant:v});$("f").scrollIntoView({behavior:"smooth"})};
$("lead").addEventListener("submit",function(e){e.preventDefault();var em=$("em").value,i=inp();if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)){$("le").textContent="Enter a valid email.";return}
if(!$("co").checked){$("le").textContent="Please tick consent.";return}$("le").textContent="";var sc=P.leadScore({email:em,weightKg:i.weightKg,plan:plan,utm:utm,consent:true});
ev("generate_lead",{lead_score:sc,plan:plan,variant:v,utm:utm});$("lr").textContent="Thanks! Demo lead score: "+sc+"/100. Nothing was sent or stored."});
render()})();