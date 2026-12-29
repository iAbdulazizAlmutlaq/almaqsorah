/* المقصورة: the approved design. Content (menus, photos, contact) comes from #mq-data, written by front-page.php. */
(function(){
const D=JSON.parse(document.getElementById('mq-data').textContent),MENUS=D.menus;
const LOGO_D="M228.5 676.3C217.6 672.5 211.5 668.4 202.1 658.4C186.6 642.0 177.7 617.1 172.0 574.0C171.3 569.3 170.7 565.4 170.6 565.3C170.4 565.1 166.8 567.0 162.4 569.5C124.4 591.2 79.5 593.8 10.7 578.4C-0.6 575.8 2.3 574.6 18.2 575.4C85.5 578.4 144.6 546.6 185.9 484.9C213.1 444.4 225.9 403.6 249.0 283.6C260.0 226.7 264.2 212.0 273.6 197.9C285.8 179.5 306.9 172.0 312.9 183.8C319.0 195.8 329.1 221.3 328.1 222.3C327.4 223.0 325.0 222.8 320.1 221.7C308.3 218.8 299.9 221.9 289.7 233.0C273.8 250.2 266.1 277.0 252.4 364.0C243.4 421.2 237.0 450.7 226.5 482.8C216.8 512.2 206.5 530.2 189.1 548.2L178.8 559.0L180.0 568.7C185.3 611.1 202.3 636.4 226.4 637.8C245.0 638.9 264.0 629.5 282.2 610.1C308.8 581.9 323.7 541.7 326.6 490.5L327.2 478.5L322.9 482.5C316.8 488.1 312.7 490.4 303.8 493.4C283.5 500.2 268.5 494.2 263.2 477.1C259.7 465.6 261.6 430.8 266.6 414.8C273.9 391.7 295.8 388.5 314.7 407.7C318.2 411.2 321.2 414.0 321.4 414.0C322.5 414.0 327.4 404.5 329.1 398.9C330.1 395.6 331.7 386.8 332.5 379.2C335.4 354.0 341.6 328.4 346.1 322.6C349.2 318.7 350.9 320.8 352.1 329.9C354.5 347.4 362.8 358.0 374.2 358.0C377.3 358.0 384.0 356.3 384.0 355.5C384.0 355.4 382.5 351.9 380.6 347.9C373.4 331.9 366.0 308.0 362.9 290.0C360.5 276.7 361.3 252.3 364.3 240.6C370.7 216.7 388.3 192.6 400.4 191.3C404.4 190.8 405.1 191.1 409.2 194.8C425.9 210.2 439.0 280.7 434.1 328.1C431.4 353.9 425.3 372.4 415.6 383.7L412.0 387.8L417.0 395.2C422.3 403.0 423.6 408.5 420.4 409.7C417.9 410.6 415.9 408.9 410.9 401.4C408.4 397.6 405.9 394.5 405.4 394.6C404.9 394.6 402.3 395.7 399.6 396.9C395.4 398.9 393.5 399.2 386.4 398.8L378.1 398.4L376.6 404.9C371.7 426.8 370.3 454.4 373.4 469.5C378.7 495.1 394.9 508.8 415.5 505.1C421.4 504.0 435.2 497.8 439.9 494.1C442.3 492.2 442.3 492.2 438.8 487.9C424.7 470.5 424.4 442.0 438.0 405.0C452.1 366.3 469.9 354.1 485.6 372.3C495.1 383.4 498.6 397.6 497.6 420.5L496.9 434.5L502.0 427.0C510.5 414.5 515.6 403.2 520.5 386.3C523.0 377.6 526.1 368.4 527.3 365.9C529.6 361.3 529.6 361.3 525.7 356.9C515.3 345.2 509.7 326.5 506.5 293.0C500.4 229.8 471.6 159.0 431.1 108.0C417.4 90.6 381.5 56.0 378.9 57.6C378.4 57.8 378.3 59.3 378.5 60.8C378.8 62.3 380.2 71.2 381.6 80.5C383.0 89.8 386.3 108.5 389.0 122.0C391.8 135.5 394.7 151.0 395.5 156.5C397.2 167.6 397.5 186.7 396.0 189.0C394.8 190.9 394.6 190.3 392.1 178.5C391.0 173.6 387.8 159.0 385.1 146.2C366.9 62.6 358.8 16.3 360.6 7.1C361.5 2.7 363.4 3.1 373.6 10.2C388.7 20.6 400.9 30.9 415.5 45.5C439.9 69.8 453.6 88.8 469.2 119.6C499.3 179.1 513.1 226.0 516.9 282.0C518.1 299.1 520.2 305.3 527.4 312.6C533.3 318.4 540.7 321.7 550.2 322.7C556.1 323.3 556.1 323.3 555.4 320.4C555.0 318.8 550.0 300.6 544.3 280.0C527.6 219.7 517.2 177.3 507.5 129.9C502.3 104.5 501.1 83.0 504.8 83.0C506.3 83.0 522.0 93.8 532.0 101.7C546.3 113.1 574.1 141.5 584.7 155.7C640.9 230.7 657.6 339.2 629.9 448.5C607.2 537.7 569.0 591.0 502.0 626.8C480.3 638.4 457.7 646.4 421.5 655.5L396.5 661.8L395.4 667.6L394.2 673.5L394.1 667.8C394.0 664.6 393.8 662.0 393.5 662.0C393.3 662.0 387.5 662.9 380.8 664.0C347.9 669.2 295.0 673.0 295.0 670.1C295.0 668.6 296.7 668.0 320.9 661.0C344.7 654.2 372.9 644.9 388.4 638.8L399.1 634.5L402.1 625.5C414.2 588.6 440.7 559.1 477.3 541.4C490.4 535.1 492.6 535.0 491.7 540.6C490.6 547.3 492.2 548.2 500.3 545.4C504.5 544.0 505.0 543.5 505.5 540.2C507.0 530.7 510.3 518.0 512.4 513.5C516.9 503.8 524.7 500.3 530.5 505.3C533.0 507.4 533.2 508.0 533.1 517.0C533.1 534.2 527.0 544.7 510.9 555.8C506.3 558.9 506.2 559.0 505.5 565.8C504.5 575.8 502.7 577.5 503.5 567.8L504.1 560.0L499.5 562.0C490.8 565.7 487.0 564.2 487.0 557.1C487.0 555.4 486.8 554.0 486.7 554.0C484.8 554.0 473.2 558.8 465.8 562.7C442.3 574.8 423.9 594.2 410.6 620.7C408.1 625.8 406.0 630.4 406.0 630.9C406.0 632.1 421.6 625.3 441.0 615.6C483.3 594.5 515.3 571.7 546.1 541.0C580.3 506.9 600.7 475.0 615.2 433.0C629.0 393.0 634.2 339.9 628.0 302.2C619.0 247.5 581.9 187.2 530.9 144.2C522.2 137.0 519.4 135.5 520.4 138.8C523.2 148.6 558.4 306.7 559.3 313.5C559.9 318.4 560.5 322.7 560.7 322.9C560.8 323.1 568.6 322.2 577.9 321.0C592.6 318.9 595.1 318.8 596.6 320.0C598.1 321.3 598.2 323.5 597.8 342.5C597.5 355.9 596.9 364.4 596.1 365.8C595.0 367.8 594.2 368.0 585.7 368.0C564.5 368.1 548.4 375.6 541.8 388.5C540.6 390.7 537.3 400.4 534.4 410.2C519.1 460.6 502.7 488.6 482.9 497.9C477.7 500.4 476.4 501.7 473.2 507.0C463.8 522.4 449.1 537.5 437.1 543.9C412.1 557.2 384.5 547.0 371.6 519.6C359.5 493.9 358.2 453.1 367.9 407.3L370.7 394.1L365.9 389.4C361.7 385.3 360.3 382.9 356.8 374.0C355.8 371.5 355.8 371.5 353.9 373.9C350.1 378.5 347.2 393.1 344.4 420.5C343.5 430.4 341.7 441.4 340.2 447.0C338.8 452.2 337.7 458.5 337.8 461.0C339.2 518.2 336.6 552.4 328.0 586.0C316.2 632.8 293.9 664.7 265.5 675.6C254.6 679.8 239.4 680.1 228.5 676.3Z M523.1 528.7C525.2 525.4 527.0 522.1 527.0 521.4C527.0 519.0 521.5 519.8 518.6 522.5C515.7 525.2 510.0 536.3 510.0 539.3C510.0 542.4 518.6 535.4 523.1 528.7Z M119.5 488.2C95.4 479.2 76.9 448.5 70.3 406.5C67.9 391.3 67.9 354.6 70.3 340.5C75.0 313.5 87.6 280.5 101.7 258.5C119.6 230.7 149.1 204.8 188.0 182.7C194.3 179.2 208.1 171.4 218.5 165.5C264.8 139.3 276.6 130.3 293.6 108.0C300.1 99.6 304.2 93.0 307.7 85.5L310.4 79.5L311.4 84.5C314.1 98.8 304.0 117.0 280.5 140.5C263.2 157.9 248.7 168.0 214.0 186.9C167.3 212.5 127.5 247.5 103.5 284.3C96.3 295.3 88.1 312.7 84.2 325.0C78.9 341.5 77.6 350.7 77.5 370.0C77.5 389.3 78.9 398.8 83.9 411.6C86.6 418.5 93.8 430.5 94.7 429.6C95.0 429.3 94.6 425.8 93.9 421.8C93.1 417.4 92.5 407.5 92.5 397.0C92.6 377.6 94.2 370.0 101.4 356.5C111.7 336.9 134.4 326.0 149.5 333.4C163.3 340.2 173.8 360.3 177.0 386.4C178.8 400.3 177.8 431.6 175.2 443.5C170.4 465.4 161.3 480.2 148.5 486.8C141.7 490.3 127.1 491.0 119.5 488.2Z M470.0 455.1C478.2 451.0 482.7 440.1 481.8 427.0C480.3 407.0 463.8 401.6 450.0 416.6C437.8 429.8 438.0 448.2 450.3 454.7C457.3 458.3 463.4 458.4 470.0 455.1Z M138.7 443.4C149.4 438.2 158.2 424.4 162.2 406.7C164.4 396.9 164.4 396.9 161.1 390.4C155.1 378.8 145.3 372.7 136.4 375.1C115.1 380.9 102.8 401.0 104.4 427.3C105.1 439.1 105.5 439.9 111.6 442.9C121.1 447.7 129.6 447.8 138.7 443.4Z M310.5 351.2C320.3 327.0 322.6 291.4 314.9 283.1C309.7 277.5 303.1 282.5 299.3 294.7L297.0 302.5L297.3 291.0C297.9 272.6 303.6 262.0 312.7 262.0C326.2 262.0 330.3 292.0 321.5 326.6C319.3 335.4 311.9 353.0 310.5 353.0C310.1 353.0 310.1 352.2 310.5 351.2Z M401.0 338.3C413.5 319.4 421.7 281.9 419.1 255.7C417.3 237.2 416.0 234.7 409.6 237.4C405.4 239.2 400.2 244.4 394.9 252.1C377.2 278.2 375.5 310.7 390.1 344.7C392.0 349.3 392.1 349.3 394.2 347.4C395.3 346.3 398.4 342.3 401.0 338.3Z M462.0 339.9C452.3 336.0 448.7 322.8 454.9 314.3C462.2 304.2 477.6 305.3 483.1 316.3C485.7 321.4 485.3 329.7 482.3 333.8C477.9 339.8 468.7 342.5 462.0 339.9Z M185.6 321.9C180.1 317.5 177.9 309.6 177.9 293.8C178.0 274.9 182.5 253.8 189.6 239.9C193.9 231.2 194.7 231.4 191.5 240.3C182.2 265.9 182.2 302.3 191.5 304.6C197.4 306.1 202.0 301.0 205.0 289.9L207.0 282.5L206.6 294.5C206.2 308.5 204.4 314.4 198.9 320.2C194.6 324.7 189.9 325.3 185.6 321.9Z M459.9 298.7C454.6 295.1 452.0 290.5 452.0 284.5C452.0 278.5 454.6 273.9 459.9 270.3C467.1 265.4 477.4 268.0 482.7 275.9C487.6 283.1 485.0 293.4 477.1 298.7C474.6 300.4 472.3 301.0 468.5 301.0C464.7 301.0 462.4 300.4 459.9 298.7Z M246.5 112.3C245.5 110.8 239.3 104.3 232.8 97.9L220.9 86.3L229.7 70.9C235.2 61.2 239.2 55.4 240.3 55.2C241.5 54.9 246.1 58.8 254.4 67.2L266.8 79.6L275.1 66.2C279.7 58.9 283.8 52.6 284.2 52.4C287.0 50.7 304.2 66.1 305.6 71.4C306.6 75.5 305.5 81.5 302.6 87.3C299.9 92.7 290.3 106.0 289.2 105.9C288.8 105.9 286.6 103.2 284.3 100.0C279.9 93.9 272.6 87.7 270.3 88.2C269.6 88.4 265.1 94.3 260.3 101.5C255.4 108.7 250.8 114.6 249.9 114.8C249.0 115.0 247.5 113.8 246.5 112.3Z";
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const arrow='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>';
const waI='<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm4.5 12.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.1.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3z"/></svg>';
const P=(slot,i=0)=>esc(D.photos[slot][i]);
const app=$('#app');
const ICO={call:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>',
 wa:waI.replace('width="20" height="20"','width="24" height="24"'),
 mail:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/></svg>'};
const CONTACT={call:{t:'مكالمة',s:'نتصل عليك',q:'على أي رقم نتصل؟',f:'phone'},wa:{t:'واتساب',s:'نراسلك',q:'وش رقم واتسابك؟',f:'phone'},mail:{t:'بريد إلكتروني',s:'نرسل لك التفاصيل',q:'وش بريدك؟',f:'email'}};

/* data */
const GN={breakfast:'فطور صباحي',coffee:'كوفي بريك',lunch:'كوفي بريك وغداء',party:'حفلة عشاء',cocktail:'كوكتيل',special:'قوائم خاصة'};
MENUS.forEach((m,i)=>{const same=MENUS.filter(x=>x.g==m.g);const l=D.photos['cards_'+m.g];m.img=esc(l[same.indexOf(m)%l.length]);m.id=i});
const has=g=>MENUS.some(m=>m.g==g),nMenus=n=>n==1?'قائمة واحدة':n==2?'قائمتان':n>10?n+' قائمة':n+' قوائم';
const HALLS=[{n:'غرناطة',img:D.photos.hall_1},{n:'قرطبة',img:D.photos.hall_2},{n:'إشبيليا',img:D.photos.hall_3}];
const WHEN=[['خلال شهر','قريب جدًا'],['خلال 3 أشهر','نخطط الحين'],['خلال 6 أشهر','بدري'],['ما حددنا','نتفاهم']];

const PATHS={
 weddings:{t:'زواج',img:P('lead_weddings'),h:'ليلة العمر',p:'قاعة، كوشة، وعشاء. وكل التفاصيل علينا.',
  steps:['guests','hall','menu:party,special','when','contact','form']},
 catering:{t:'ضيافة',img:P('lead_catering'),h:'ضيافة تفرّح ضيوفك',p:'من فطور الصباح لعشاء الحفل، عندنا أو عندك.',
  steps:['group','menu','guests','where','when','contact','form']},
 business:{t:'أعمال',img:P('lead_business'),h:'مكان يليق بفريقك',p:'اجتماعات، دورات، ومؤتمرات، بضيافة طول اليوم.',
  steps:['kind','people','bgroup','menu','plan','when','contact','form']}
};
const lastPic={};
function pic(k){const all=D.photos['home_'+k],l=all.length>1?all.filter(x=>x!=lastPic[k]):all;return esc(lastPic[k]=l[Math.random()*l.length|0])}
const GUESTS=[['أقل من 100','جلسة خاصة','50+'],['100 – 300','متوسطة','200'],['300 – 600','كبيرة','400+'],['أكثر من 600','الكل معزوم','600+']];
const PEOPLE=[['أقل من 20','فريق صغير','10+'],['20 – 50','ورشة','30+'],['50 – 150','دورة كبيرة','100+'],['أكثر من 150','مؤتمر','150+']];

/* state */
const fresh=path=>({path,i:0,a:{},t0:Date.now(),key:[...crypto.getRandomValues(new Uint8Array(16))].map(x=>x.toString(16).padStart(2,'0')).join('')});
let S=fresh(''),hist=[],introDone=false;

function prog(){const p=PATHS[S.path];const n=p?p.steps.length+2:0;$('#prog').style.width=p?((S.i+1)/n*100)+'%':'0';$('#count').textContent=p&&S.i>0&&S.i<=p.steps.length?`${S.i} / ${p.steps.length}`:'';$('#bar').classList.toggle('on',!!p)}

/* HOME */
function home(){
 S=fresh('');hist=[];prog();
 const paths=Object.entries(PATHS).map(([k,p])=>`<a class="pc" href="#${k}" aria-label="${p.t}"><div class="frame"><span class="knot"></span><div class="ph"><img src="${pic(k)}" alt="" onload="this.classList.add('in')"></div><span class="band"></span><span class="word"><svg viewBox="0 0 400 200" aria-hidden="true"><text x="200" y="${k=='weddings'?128:140}" text-anchor="middle">${p.t}</text></svg></span><span class="go">${arrow}</span></div></a>`).join('')+`<a class="pc pc4" href="#about" aria-label="${ABOUT_WORD}"><div class="frame"><span class="knot"></span><div class="ph"><img src="${pic('about')}" alt="" onload="this.classList.add('in')"><span class="band"></span></div><span class="word">${ABOUT_WORD}</span></div></a>`;
 app.innerHTML=`<section class="home${introDone?' ready':''}" id="home">
  <div class="wm" id="wm"><svg viewBox="0 0 647 683" role="img" aria-label="المقصورة"><path class="lg-f" fill-rule="evenodd" d="${LOGO_D}"/><g class="lg-s">${LOGO_D.split('Z').filter(x=>x.trim()).map(x=>`<path pathLength="1" d="${x}Z"/>`).join('')}</g></svg></div>
  <h1 class="sr">المقصورة</h1>
  <nav class="paths" aria-label="اختر مناسبتك">${paths}</nav></section>`;
 const h=$('#home'),wm=$('#wm');
 document.fonts&&document.fonts.load("700 118px 'Aref Ruqaa'","زواج ضيافة أعمال").then(()=>h.classList.add('fonts'),()=>h.classList.add('fonts'));
 if(!document.fonts)h.classList.add('fonts');
 tilt();
 if(introDone){wm.querySelector('.lg-f').style.opacity=.85;wm.querySelector('.lg-s').style.display='none';return}
 requestAnimationFrame(()=>wm.classList.add('drawn'));
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 setTimeout(()=>{h.classList.add('ready');introDone=true},reduce?50:2900);
}
function tilt(){
 if(matchMedia('(hover:none)').matches)return;
 document.querySelectorAll('.pc').forEach(c=>{const f=c.querySelector('.frame');
  c.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;f.style.transform=`rotateY(${x*7}deg) rotateX(${-y*5}deg) translateY(-8px)`});
  c.addEventListener('mouseleave',()=>{f.style.transform=''})});
}

/* about page «تعرّف على المقصورة» */
const ABOUT_WORD='تعرّف على المقصورة';
const C=Object.fromEntries(Object.entries(D.contact).map(([k,v])=>[k,esc(v)])),TEL=C.tel,MAIL=C.email,INSTA=C.instagram,MAP=C.map;
const A_HALLS=[['غرناطة','gharnata'],['قرطبة','qurtuba'],['إشبيليا','ishbilia']];
const A_BAYS=[['الاستقبال','reception'],['جلسة العريس','groom'],['الاجتماعات','meeting'],['الحديقة','garden']];
const MORE='<svg class="more" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';
const si=d=>`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const I_TEL='<path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>';
let offAbout=null;
function about(){
 S=fresh('');hist=[];introDone=true;
 const inl=(w,p,g)=>`<span>${w}<button class="pill" data-g="${g}" data-n="${w.replace(/^و/,'')}" aria-label="صور: ${w.replace(/^و/,'')}"><img src="${P('about_'+p)}" alt="">${MORE}</button></span>`;
 app.innerHTML=`<article class="ab">
 <section class="gate"><div class="pin"><h1><small>في قلب الرياض،</small> <b>المكان مكانك</b></h1><div class="ln"></div><div class="hole"><picture><source media="(max-width:760px)" srcset="${P('about_hero_phone')}"><img src="${P('about_hero')}" alt="قبة قاعة قرطبة وثرياتها"></picture></div></div></section>
 <section class="halls" aria-label="القاعات"><div class="pin"><div class="names">${A_HALLS.map(([n],i)=>`<button data-h="${i}"${i?'':' class="on"'}><b>${n}</b></button>`).join('')}</div><button class="arch" id="hallPics" aria-label="صور قاعة غرناطة"><div class="in-a">${A_HALLS.map(([n,p])=>`<img src="${P('about_'+p)}" alt="قاعة ${n}">`).join('')}</div>${MORE}</button></div></section>
 <section class="riwaq" aria-label="المرافق"><div class="row-a">${A_BAYS.map(([n,p],i)=>`<button class="bay${i?'':' on'}" data-g="${p}" data-n="${n}" aria-label="صور ${n}"><img src="${P('about_'+p)}" alt="" loading="lazy"><span>${n}</span>${MORE}</button>`).join('')}</div></section>
 <section class="say"><div class="pin"><p><u>${inl('نزيّن','flowers','decor')} ${inl('ونضيّف','table','food')}</u><u>${inl('ونرتّب','hall','setup')} <span><em>والفرحة لكم</em></span></u></p></div></section>
 <section class="night" id="call"><div class="arch"><div class="in-a"><img src="${P('about_night')}" alt="مدخل المقصورة ليلًا" loading="lazy"></div></div><h2>حيّاكم الله</h2>
  <a class="tel" href="tel:${TEL}">${si(I_TEL)}<span dir="ltr">${C.phone}</span></a>
  <div class="ic"><a href="${MAP}" target="_blank" rel="noopener" aria-label="الموقع">${si('<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>')}</a><a href="mailto:${MAIL}" aria-label="البريد">${si('<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/>')}</a><a href="${INSTA}" target="_blank" rel="noopener" aria-label="إنستغرام">${si('<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17 7h.01"/>')}</a></div>
  <p class="ad">${C.address}</p></section><div class="dim" aria-hidden="true"></div></article>`;
 scrollTo(0,0);prog();$('#bar').classList.add('on');
 const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ease=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,mix=(a,b,t)=>a+(b-a)*t;
 const q=s=>app.querySelector(s),gate=q('.gate'),h1=q('.gate h1'),hole=q('.hole'),him=q('.hole img'),ln=q('.ln'),halls=q('.halls'),hi=[...app.querySelectorAll('.halls .in-a img')],nb=[...app.querySelectorAll('.names button')],say=q('.say'),sp=[...app.querySelectorAll('.say span')],bar=$('#bar'),hp=q('#hallPics');
 let last=0,tick=0;
 const pr=el=>{const r=el.getBoundingClientRect(),d=r.height-innerHeight;return d>0?cl(-r.top/d):0};
 function draw(){tick=0;if(!hole.isConnected)return;
  const W=hole.clientWidth,H=hole.clientHeight,ph=W<=760;
  const g=ease(cl(pr(gate)/.72)),aw=ph?W*.7:Math.min(W*.34,H*.62),top=Math.max(h1.offsetTop+h1.offsetHeight+(ph?34:38),H*(ph?.36:.34));
  const sx=mix((W-aw)/2,0,g),r=W/2-sx,t=mix(top,-r-2,g);
  hole.style.clipPath=`inset(${t}px ${sx}px 0 ${sx}px round ${r}px ${r}px 0 0)`;him.style.transform=`scale(${Math.min(1,Math.max(1-t/H,1-2*sx/W+.01))+g*.04})`;
  ln.style.cssText=`top:${t-12}px;left:${sx-12}px;right:${sx-12}px;bottom:0;opacity:${1-g*2}`;
  h1.style.opacity=cl(1-g*2.6);h1.style.transform=`translateY(${-g*90}px)`;
  const p=pr(halls)*3,k=Math.min(2,Math.floor(p+.001));
  hi.forEach((m,i)=>{if(i){const e=ease(cl((p-i+.16)/.32));m.style.clipPath=`inset(${(1-e)*100}% 0 0 0)`;m.style.transform=`scale(${mix(1.18,1,e)})`}});
  nb.forEach((b,i)=>b.classList.toggle('on',i==k));if(hp.k!==k){hp.k=k;hp.dataset.g=A_HALLS[k][1];hp.dataset.n=A_HALLS[k][0];hp.setAttribute('aria-label','صور قاعة '+A_HALLS[k][0])}
  const sb=say.getBoundingClientRect(),s=sb.top>innerHeight*.35?-1:pr(say);sp.forEach((x,i)=>x.classList.toggle('on',s>-.01+i*.24));
  const y=scrollY;if(Math.abs(y-last)>6){bar.classList.toggle('up',y>last&&y>80);last=y}
  bar.classList.toggle('over',scrollY>innerHeight*.3);
 }
 const on=()=>{if(!tick)tick=requestAnimationFrame(draw)};
 offAbout&&offAbout();addEventListener('scroll',on,{passive:true});addEventListener('resize',on);
 offAbout=()=>{removeEventListener('scroll',on);removeEventListener('resize',on);bar.classList.remove('up','over');offAbout=null};
 document.fonts&&document.fonts.ready.then(on);draw();
 const to=y=>scrollTo({top:y,behavior:calm?'auto':'smooth'});
 nb.forEach((b,i)=>b.onclick=()=>to(halls.offsetTop+(halls.offsetHeight-innerHeight)*(i+.35)/3));
 const bays=[...app.querySelectorAll('.bay')],act=b=>bays.forEach(x=>x.classList.toggle('on',x==b));
 bays.forEach(b=>{b.onmouseenter=b.onfocus=()=>act(b)});
 /* call button: the contact part opens over the page as an arch, then the page is already there; nothing scrolls past */
 const night=q('#call'),dim=q('.dim'),stop=e=>e.preventDefault();let rising=0;
 $('#toCall').onclick=()=>{
  if(rising)return;const tel=()=>q('.tel').focus({preventScroll:true});
  if(night.getBoundingClientRect().top<innerHeight||calm){to(night.offsetTop);tel();return}
  night.style.minHeight=innerHeight+'px';night.querySelector('img').loading='eager';
  night.classList.remove('hello');void night.offsetWidth;night.classList.add('rise','hello');dim.classList.add('on');
  ['wheel','touchmove'].forEach(t=>addEventListener(t,stop,{passive:false}));
  const done=()=>{if(!rising)return;clearTimeout(rising);rising=0;['wheel','touchmove'].forEach(t=>removeEventListener(t,stop));if(!night.isConnected)return;
   night.classList.remove('rise');dim.classList.remove('on');scrollTo({top:night.offsetTop,behavior:'instant'});tel()};
  rising=setTimeout(done,1800);night.onanimationend=e=>{if(e.target==night)done()};
 };
 app.querySelectorAll('[data-g],#hallPics').forEach(b=>b.addEventListener('click',()=>gallery(b.dataset.g,b.dataset.n,b)));
 (window.requestIdleCallback||setTimeout)(()=>{new Image().src=D.photos.about_night[0];['gharnata','reception'].forEach(g=>{new Image().src=D.photos['set_'+g][0]})});
}
/* photo viewer: opens over the page, swipe or arrows */
let shut=null;
function gallery(g,name,from){
 shut&&shut();
 const l=D.photos['set_'+g],n=l.length,v=document.createElement('div');v.className='view';v.setAttribute('role','dialog');v.setAttribute('aria-modal','true');v.setAttribute('aria-label','صور '+name);
 const ch=d=>`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
 v.innerHTML=`<h2>${name}</h2><button class="ic-btn x" aria-label="إغلاق">${ch('M6 6l12 12M18 6L6 18')}</button><div class="reel" tabindex="-1">${Array.from({length:n},(_,i)=>`<img src="${esc(l[i])}" alt="${name}، صورة ${i+1}">`).join('')}</div><button class="ic-btn pv" aria-label="السابقة">${ch('M9 6l6 6-6 6')}</button><button class="ic-btn nx" aria-label="التالية">${ch('M15 6l-6 6 6 6')}</button>`;
 document.body.append(v);document.documentElement.classList.add('still');
 const calm=matchMedia('(prefers-reduced-motion: reduce)').matches,reel=v.querySelector('.reel'),im=[...reel.children],pv=v.querySelector('.pv'),nx=v.querySelector('.nx');let k=0,moved=false;/* until the visitor moves, late-loading photos must not push the first one away */
 ['pointerdown','touchstart','wheel'].forEach(t=>reel.addEventListener(t,()=>moved=true,{passive:true}));
 const mark=()=>{const c=innerWidth/2;let b=0,bd=1e9;im.forEach((m,i)=>{const r=m.getBoundingClientRect(),d=Math.abs(r.left+r.width/2-c);if(d<bd){bd=d;b=i}});k=b;im.forEach((m,i)=>m.classList.toggle('on',i==b));pv.disabled=b==0;nx.disabled=b==n-1;if(document.activeElement===document.body)v.querySelector('.x').focus({preventScroll:true})};
 const go=d=>{moved=true;const t=im[Math.min(n-1,Math.max(0,k+d))],r=t.getBoundingClientRect();reel.scrollBy({left:r.left+r.width/2-innerWidth/2,behavior:calm?'auto':'smooth'})};
 reel.addEventListener('scroll',mark,{passive:true});im.forEach((m,i)=>{m.onload=()=>{m.classList.toggle('sm',m.naturalWidth<=800);if(!moved)reel.scrollTo({left:0,behavior:'instant'});mark()};m.onclick=e=>{e.stopPropagation();if(i!=k)go(i-k)}});
 pv.onclick=()=>go(-1);nx.onclick=()=>go(1);const bye=()=>{if(history.state&&history.state.view)history.back();else shut&&shut()};v.querySelector('.x').onclick=bye;reel.onclick=bye;
 const key=e=>{if(e.key=='Escape')bye();else if(e.key=='ArrowLeft'){e.preventDefault();go(1)}else if(e.key=='ArrowRight'){e.preventDefault();go(-1)}else if(e.key=='Tab'){const f=[...v.querySelectorAll('button:not(:disabled)')],i=f.indexOf(document.activeElement);e.preventDefault();f[(i+(e.shiftKey?-1:1)+f.length)%f.length].focus()}};
 addEventListener('keydown',key);const pop=()=>shut&&shut();addEventListener('popstate',pop);try{history.pushState({view:1},'')}catch(_){}
 shut=()=>{removeEventListener('keydown',key);removeEventListener('popstate',pop);document.documentElement.classList.remove('still');v.classList.remove('on');shut=null;setTimeout(()=>v.remove(),calm?0:450);from&&from.isConnected&&from.focus({preventScroll:true})};
 requestAnimationFrame(()=>{v.classList.add('on');mark();v.querySelector('.x').focus({preventScroll:true})});
}

/* sparkles */
{
 const cv=document.getElementById('spark'),cx=cv.getContext('2d');let W,H,P=[];
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 function size(){const d=Math.min(devicePixelRatio||1,2);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0)}
 const ro=new ResizeObserver(size);ro.observe(cv);size();
 const N=Math.round(Math.min(46,W*H/26000));
 for(let i=0;i<N;i++)P.push({x:Math.random()*W,y:Math.random()*H,r:.6+Math.random()*1.8,v:.08+Math.random()*.25,ph:Math.random()*6.28,dx:(Math.random()-.5)*.15});
 function frame(t){cx.clearRect(0,0,W,H);
  for(const p of P){p.y-=p.v;p.x+=p.dx+Math.sin(t/3000+p.ph)*.12;if(p.y<-10){p.y=H+10;p.x=Math.random()*W}
   const a=.25+.45*(.5+.5*Math.sin(t/900+p.ph));
   cx.beginPath();cx.fillStyle=`rgba(191,150,112,${a})`;cx.arc(p.x,p.y,p.r,0,6.283);cx.fill();
   if(p.r>2){cx.fillStyle=`rgba(255,240,220,${a*.5})`;cx.arc(p.x,p.y,p.r*2.4,0,6.283);cx.fill()}}
  if(!reduce)requestAnimationFrame(frame)}
 requestAnimationFrame(frame);
}

/* screens */
function screen(html,back){app.innerHTML=`<section class="scr${back?' back':''}">${html}</section>`;scrollTo({top:0});prog()}
function lead(back){const p=PATHS[S.path];
 screen(`<div class="lead"><div class="ph"><div><img src="${p.img}" alt=""></div></div><div class="txt"><h1>${p.h}</h1><p>${p.p}</p><div><button class="cta" data-next>خلّنا نبدأ<span class="ar">${arrow}</span></button></div></div></div>`,back)}
const Q=(h,p='')=>`<div class="q"><h2>${h}</h2>${p?`<p>${p}</p>`:''}</div>`;
const opt=(k,v,b,s='',extra='',cls='')=>`<button class="opt ${cls}${S.a[k]==v?' sel':''}" data-k="${k}" data-v="${esc(v)}">${extra}<b>${b}</b>${s?`<small>${s}</small>`:''}</button>`;
const menuCard=m=>`<div class="opt pic${S.a.menu==m.id?' sel':''}" role="button" tabindex="0" data-k="menu" data-v="${m.id}"><div class="im"><img src="${m.img}" alt="" loading="lazy"></div><b style="font-size:26px">${esc(GN[m.g])} · ${esc(m.n)}</b><ul>${m.s.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><span class="peek" data-peek="${m.id}">شوف الأصناف (${m.c})</span></div>`;

function step(back){
 const p=PATHS[S.path];if(S.i==0)return lead(back);
 if(S.i>p.steps.length){if(S.sent)return final(back);S.i=p.steps.length}
 const [t,arg]=p.steps[S.i-1].split(':');let h='';
 if(t=='guests')h=Q('كم ضيف تتوقع؟','تقريبًا يكفي.')+`<div class="in opts">${GUESTS.map(g=>opt('guests',g[0],`<span class="n" dir="ltr">${g[2]}</span>`,g[0]+' · '+g[1])).join('')}</div>`;
 if(t=='people')h=Q('كم شخص بيحضر؟')+`<div class="in opts">${PEOPLE.map(g=>opt('guests',g[0],`<span class="n" dir="ltr">${g[2]}</span>`,g[0]+' · '+g[1])).join('')}</div>`;
 if(t=='hall')h=Q('أي قاعة تعجبك؟','اسحب الصور، واختر.')+`<div class="in opts">${HALLS.map((x,i)=>`<div class="opt pic arch${S.a.hall==x.n?' sel':''}" role="button" tabindex="0" data-k="hall" data-v="${x.n}"><div class="im" style="position:relative"><div class="gal">${x.img.map(m=>`<img src="${esc(m)}" alt="قاعة ${x.n}" loading="lazy">`).join('')}</div><span class="dots">${x.img.map((_,j)=>`<i class="${j?'':'on'}"></i>`).join('')}</span></div><b>قاعة ${x.n}</b></div>`).join('')}${opt('hall','نقترح عليك','اقترحوا لي','حسب العدد والمناسبة','','')}</div>`;
 if(t=='group'&&!MENUS.length){S.i++;return step(back)}
 if(t=='group')h=Q('وش نوع الضيافة؟')+`<div class="in opts g3">${Object.keys(GN).filter(has).map(g=>`<button class="opt pic${S.a.group==g?' sel':''}" data-k="group" data-v="${g}"><div class="im"><img src="${P('cover_'+g)}" alt="" loading="lazy"></div><b style="font-size:26px">${GN[g]}</b><small>${nMenus(MENUS.filter(m=>m.g==g).length)}</small></button>`).join('')}</div>`;
 if(t=='bgroup')h=Q('وش الضيافة اللي تحتاجونها؟')+`<div class="in opts">${['coffee','lunch','breakfast'].filter(has).map(g=>`<button class="opt pic${S.a.group==g?' sel':''}" data-k="group" data-v="${g}"><div class="im"><img src="${P('cover_'+g)}" alt="" loading="lazy"></div><b style="font-size:26px">${GN[g]}</b></button>`).join('')}${opt('group','none','بدون ضيافة','المكان فقط')}</div>`;
 if(t=='menu'){
  const gs=arg?arg.split(','):[S.a.group];
  if(gs[0]=='none'){delete S.a.menu;S.i++;return step(back)}
  const list=MENUS.filter(m=>gs.includes(m.g));
  if(!list.length){delete S.a.menu;S.i++;return step(back)}
  h=Q(arg?'وش يعجبك للعشاء؟':'اختر القائمة','اضغط «شوف الأصناف» لتشوف كل شيء.')+`<div class="in hscroll">${list.map(menuCard).join('')}</div><div style="text-align:center"><button class="link" data-k="menu" data-v="later">نختار لاحقًا مع الفريق</button></div>`;
 }
 if(t=='where')h=Q('وين المناسبة؟')+`<div class="in opts">${opt('where','في المقصورة','في المقصورة','قاعاتنا جاهزة')}${opt('where','في مكاني','في مكاني','نجيك بمطبخنا المتنقل')}</div>`;
 if(t=='kind')h=Q('وش نوع الفعالية؟')+`<div class="in opts">${[['اجتماع','kind_1','هادئ وأنيق'],['دورة أو ورشة','kind_2','قاعات تتقسّم'],['مؤتمر أو ملتقى','kind_3','من التسجيل للختام']].map(([v,img,s])=>`<button class="opt pic arch${S.a.kind==v?' sel':''}" data-k="kind" data-v="${v}"><div class="im"><img src="${P(img)}" alt="" loading="lazy"></div><b>${v}</b><small>${s}</small></button>`).join('')}</div>`;
 if(t=='plan')h=Q('تبون نرتّبها كاملة؟','الفكرة، الإضاءة والصوت، الديكور، وفريق في الموقع.')+`<div class="in opts" style="max-width:720px;margin:0 auto">${opt('plan','نعم','نعم، رتّبوها كاملة','تخطيط وإدارة الفعالية')}${opt('plan','لا','المكان والضيافة فقط','ونحن نرتّب الباقي')}</div>`;
 if(t=='contact')h=Q('كيف تحب نتواصل معك؟','اختر الأسهل لك.')+`<div class="in opts">${Object.entries(CONTACT).map(([k,c])=>opt('contact',k,c.t,c.s,`<span class="ico">${ICO[k]}</span>`)).join('')}</div>`;
 if(t=='form'){const c=CONTACT[S.a.contact]||CONTACT.wa,ph=c.f=='phone';
  h=Q(c.q,'وبس، هذي آخر خطوة.')+`<form class="form" id="cf" novalidate>
  <div class="field"><label for="fn">اسمك</label><input id="fn" name="name" autocomplete="name" maxlength="80" value="${esc(S.a.name||'')}" required><span class="err"></span></div>
  <div class="field"><label for="fv">${ph?'رقم الجوال':'البريد الإلكتروني'}</label><input id="fv" name="${c.f}" dir="ltr" ${ph?'type="tel" inputmode="tel" autocomplete="tel" placeholder="05XXXXXXXX"':'type="email" inputmode="email" autocomplete="email" placeholder="name@example.com"'} value="${esc(S.a.value||'')}" required><span class="err"></span></div>
  <button class="cta" type="submit">أرسل الطلب<span class="ar">${arrow}</span></button>
  <div class="hp" aria-hidden="true"><input name="mq_extra" id="fx" tabindex="-1" autocomplete="off" aria-label="اتركه فارغًا"></div>
  <p class="err fail" id="ff" role="alert"></p></form>`}
 if(t=='when')h=Q('متى تقريبًا؟')+`<div class="in opts">${WHEN.map(w=>opt('when',w[0],w[0],w[1])).join('')}</div><div class="or">أو حدّد اليوم</div><div class="date"><input type="date" id="dt" aria-label="التاريخ"></div>`;
 screen(h,back);
 const cf=$('#cf');if(cf){cf.addEventListener('submit',submitForm);busy()}
 const dt=$('#dt');if(dt){const day=n=>{const d=new Date();d.setDate(d.getDate()+n);return new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10)};dt.addEventListener('focus',()=>{dt.min=day(0);dt.max=day(1825)});
  /* iPhone reports a date as soon as its calendar opens, so there we wait until it closes */
  const ios=/iP(hone|ad|od)/.test(navigator.userAgent)||/Mac/.test(navigator.platform)&&navigator.maxTouchPoints>1;
  dt.addEventListener(ios?'blur':'change',()=>{if(dt.value>=day(0)&&dt.value<=day(1825)&&advance(0))S.a.when=dt.value})}
 document.querySelectorAll('.gal').forEach(g=>g.addEventListener('scroll',()=>{const i=Math.round(Math.abs(g.scrollLeft)/g.clientWidth);g.nextElementSibling.querySelectorAll('i').forEach((d,j)=>d.classList.toggle('on',j==i))},{passive:true}));
}
const toLatin=v=>v.replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d));
function submitForm(e){e.preventDefault();
 const c=CONTACT[S.a.contact]||CONTACT.wa,fn=$('#fn'),fv=$('#fv');let ok=true;
 const bad=(el,m)=>{el.parentNode.classList.toggle('bad',!!m);el.parentNode.querySelector('.err').textContent=m||'';if(m&&ok){el.focus();ok=false}};
 const name=fn.value.trim();bad(fn,name.length<2||/https?:|www\.|[<>]/i.test(name)?'اكتب اسمك':'');
 let v=toLatin(fv.value.trim());
 if(c.f=='phone'){v=v.replace(/[^\d+]/g,'').replace(/^(\+|00)?966/,'').replace(/^0?5/,'05');bad(fv,/^05\d{8}$/.test(v)?'':'اكتب رقم جوال صحيح، مثل 05XXXXXXXX')}
 else bad(fv,v.length<=100&&/^[\w.!#$%&'*+\/=?^`{|}~-]+@([A-Za-z0-9]([A-Za-z0-9-]*[A-Za-z0-9])?\.)+[A-Za-z0-9-]{2,}$/.test(v)?'':'اكتب بريد صحيح');
 if(!ok)return;
 S.a.name=name;S.a.value=v;send()}
/* The server saves the request first. The thank-you screen opens only after it confirms. Nothing is kept in the browser. */
async function send(){
 const s=S,a=S.a;if(s.sending)return;const was=JSON.stringify(a);
 const body=new URLSearchParams({action:'mq_request',key:s.key,path:s.path,elapsed:Date.now()-s.t0,mq_extra:$('#fx').value,name:a.name,contact:a.contact,value:a.value});
 ['guests','hall','group','where','kind','plan','when'].forEach(k=>{if(a[k])body.set(k,a[k])});
 if(a.menu==='later')body.set('menu','later');else if(MENUS[a.menu])body.set('menu',GN[MENUS[a.menu].g]+' · '+MENUS[a.menu].n);
 $('#ff').textContent='';s.sending=true;busy();
 let ok=false;
 for(const url of D.send){
  const stop=new AbortController(),t=setTimeout(()=>stop.abort(),20000);
  try{const r=await(await fetch(url,{method:'POST',body,credentials:'same-origin',cache:'no-store',signal:stop.signal})).json();if(r&&r.mq===1){ok=r.ok===true;break}}catch(_){}
  finally{clearTimeout(t)}
 }
 s.sending=false;
 if(S!==s||!$('#cf'))return;
 busy();
 if(!ok)$('#ff').innerHTML=`ما وصل الطلب. حاول مرة ثانية أو <a href="tel:${TEL}">اتصل بنا</a>.`;
 else if(was===JSON.stringify(a)){s.sent=true;next()}
}
/* the form waits while its request is on the way, also after going back and returning */
function busy(){const f=$('#cf');f.querySelector('.cta').disabled=!!S.sending;f.querySelectorAll('input').forEach(x=>x.readOnly=!!S.sending)}
function next(){hist.push(S.i);S.i++;step(false)}
/* one tap, one step: the second tap of a double tap is ignored */
let until=0;
function advance(ms){if(Date.now()<until)return false;until=Date.now()+ms+400;const s=S,i=S.i;setTimeout(()=>{if(S===s&&S.i===i)next()},ms);return true}
function prev(){if(!hist.length){location.hash='home';return}S.i=hist.pop();step(true)}

/* final */
function summary(){
 const a=S.a,p=PATHS[S.path],r=[['المناسبة',S.path=='business'?(a.kind||'فعالية عمل'):p.t]];
 if(a.guests)r.push(['العدد',a.guests]);
 if(a.hall)r.push(['القاعة',a.hall=='نقترح عليك'?'نقترح عليك':'قاعة '+a.hall]);
 if(a.group&&a.group!='none'&&S.path!='weddings')r.push(['الضيافة',GN[a.group]]);
 if(a.group=='none')r.push(['الضيافة','بدون']);
 if(a.menu!==undefined&&a.menu!=='later'&&MENUS[a.menu])r.push(['القائمة',GN[MENUS[a.menu].g]+' · '+MENUS[a.menu].n]);
 if(a.menu==='later')r.push(['القائمة','نختار مع الفريق']);
 if(a.where)r.push(['المكان',a.where]);
 if(a.plan)r.push(['التنظيم',a.plan=='نعم'?'تخطيط وإدارة كاملة':'المكان والضيافة']);
 if(a.when)r.push(['الموعد',a.when]);
 if(a.name)r.push(['الاسم',a.name]);
 if(a.contact&&a.value)r.push(['التواصل',CONTACT[a.contact].t+' · '+a.value]);
 return r;
}
function final(back){
 const r=summary(),c=CONTACT[S.a.contact]||CONTACT.wa;
 screen(`<div class="final"><svg class="done" viewBox="0 0 84 84"><circle cx="42" cy="42" r="40" pathLength="1"/><path d="M27 43l10 10 20-21" pathLength="1"/></svg>
  <div class="q"><h2>وصل طلبك، شكرًا لك</h2><p>الفريق يتواصل معك عن طريق ${c.t} قريبًا.</p></div>
  <div class="ticket"><h3>طلبك</h3>${r.map(([k,v])=>`<div class="row"><span>${k}</span><b dir="${/^[\d\s–+-]+$/.test(v)||/[@\d]{6}/.test(v)&&!/[\u0600-\u06FF]/.test(v)?'ltr':'auto'}">${esc(v)}</b></div>`).join('')}</div>
  <div class="acts"><a class="link" href="#home">رجوع للرئيسية</a></div></div>`,back);
 $('#prog').style.width='100%';$('#count').textContent='';
}

/* menu sheet */
const sheet=$('#sheet'),scrim=$('#scrim');
function peek(id){const m=MENUS[id];
 $('#shT').textContent=GN[m.g]+' · '+m.n;$('#shS').textContent=`${m.secs.length==1?'قسم واحد':m.secs.length==2?'قسمان':m.secs.length+' أقسام'} · ${m.c} صنف`;
 $('#shB').innerHTML=m.secs.map(([s,it],j)=>`<details ${j<2?'open':''}><summary>${esc(s)}<em>${it.length}</em></summary><ul>${it.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></details>`).join('');
 $('#shF').innerHTML=`<button class="cta" data-pick="${id}">اختر هذه القائمة<span class="ar">${arrow}</span></button>`;
 sheet.classList.add('on');scrim.classList.add('on');$('#shX').focus()}
const close=()=>{sheet.classList.remove('on');scrim.classList.remove('on')};
$('#shX').onclick=close;scrim.onclick=close;

/* events */
function pick(el){
 if(!advance(380))return;
 const k=el.dataset.k,v=el.dataset.v;if(k=='group'&&S.a.group!=v)delete S.a.menu;S.a[k]=k=='menu'&&v!='later'?+v:v;
 el.closest('.in,section')?.querySelectorAll(`[data-k="${k}"]`).forEach(o=>o.classList.toggle('sel',o==el));
}
document.addEventListener('click',e=>{
 const pk=e.target.closest('[data-peek]');if(pk){e.stopPropagation();peek(+pk.dataset.peek);return}
 const pc=e.target.closest('[data-pick]');if(pc){if(advance(250)){close();S.a.menu=+pc.dataset.pick}return}
 if(e.target.closest('[data-next]')){advance(0);return}
 const o=e.target.closest('[data-k]');if(o&&app.contains(o)){pick(o)}
});
document.addEventListener('keydown',e=>{
 if(e.key=='Escape')close();
 if((e.key=='Enter'||e.key==' ')&&e.target.matches('[role=button][data-k]')){e.preventDefault();pick(e.target)}
});
$('#back').onclick=()=>{if(S.i==0||!S.path)location.hash='home';else prev()};

/* router */
function route(){const v=location.hash.slice(1);if(offAbout)offAbout();if(shut)shut();close();
 const at={contact:-1,halls:0,'halls-2':1,'halls-3':2}[v];
 document.body.classList.toggle('is-about',v=='about'||at!==undefined);
 if(at!==undefined){history.replaceState(null,'','#about');about();const h=$('.halls');scrollTo(0,at<0?$('#call').offsetTop:h.offsetTop+(h.offsetHeight-innerHeight)*(at+.35)/3);return}
 if(v=='about'){about();return}
 if(PATHS[v]){if(S.path!=v){S=fresh(v);hist=[]}step(false)}else home()}
addEventListener('hashchange',route);route();
})();
