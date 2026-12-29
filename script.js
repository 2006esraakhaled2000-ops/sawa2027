// الكلام الرومانسي اللي بيتكتب قدام عينه تحت الشجرة
let text = `عارف يا حبيبي... أنا كل ما بفتكر إننا مع بعض من 2024 بحس إني محظوظة أوي أوي 🥹🤍
من يوم ما دخلت حياتي وكل حاجة بقت أحلى، ضحكتي بقت أحلى، وأيامي بقت ليها طعم، وحتى تعبي بقى بيهون عشان انت جنبي.
إحنا عدينا بحاجات كتير سوا، فرحنا سوا وزعلنا سوا واتخانقنا واتصالحنا، بس في كل مرة كنت بتأكد إنك انت الشخص اللي قلبي عايزه ومش عايز غيره أبدًا.
ودلوقتي إحنا داخلين سوا 2027، وأنا مبسوطة أوي إنك لسه معايا، لسه حبيبي، ولسه أول حد بفكر فيه وآخر حد بدعيله قبل ما أنام.
عايزاك تفضل معايا على طول، تفضل تضحكني وتطمني وتحسسني إني مش لوحدي، وأنا هفضل أحبك وأختارك كل يوم، في كل سنة، وفي كل عمر 🎄🤍✨`;

let i = 0;
function typeWriter(){
  if(i < text.length){
    document.getElementById('typed').innerHTML += text.charAt(i) === '\n' ? '<br><br>' : text.charAt(i);
    i++;
    setTimeout(typeWriter, 45);
  }
}

// الأغنية
function playSong(){
  document.getElementById('song').play();
  boom();
}

// العداد من 7/4/2024
let start = new Date('2024-04-07T00:00:00');
setInterval(()=>{
  let diff = new Date() - start;
  document.getElementById('d').innerText = Math.floor(diff/86400000);
  document.getElementById('h').innerText = Math.floor(diff%86400000/3600000);
  document.getElementById('m').innerText = Math.floor(diff%3600000/60000);
  document.getElementById('s').innerText = Math.floor(diff%60000/1000);
},1000);

// التلج اللي بيطير
for(let i=0;i<70;i++){
  let e = document.createElement('span');
  e.innerText = '❄️';
  e.style.left = Math.random()*100 + '%';
  e.style.fontSize = (10 + Math.random()*16) + 'px';
  e.style.animationDuration = (4 + Math.random()*6) + 's';
  e.style.animationDelay = Math.random()*5 + 's';
  document.getElementById('snow').appendChild(e);
}

// الزينة اللي بتطير
['🎄','🎁','🔔','⭐','❤️','🎀','✨'].forEach(x=>{
  for(let j=0;j<4;j++){
    let e = document.createElement('span');
    e.innerText = x;
    e.style.left = Math.random()*100 + '%';
    e.style.fontSize = (18 + Math.random()*18) + 'px';
    e.style.animationDuration = (6 + Math.random()*6) + 's';
    e.style.animationDelay = Math.random()*6 + 's';
    document.getElementById('decor').appendChild(e);
  }
});

// الفراقيع
function boom(){
  document.getElementById('msg').style.display = 'block';
  for(let i=0;i<90;i++){
    let p = document.createElement('div');
    p.className = 'firework';
    p.style.background = ['#ffd98a','#c9183a','#2ecc71','#ffffff'][i%4];
    p.style.left = '50%';
    p.style.top = '70%';
    document.body.appendChild(p);
    let a = Math.random()*Math.PI*2;
    let v = 80 + Math.random()*220;
    p.animate([
      {transform:'translate(0,0)', opacity:1},
      {transform:`translate(${Math.cos(a)*v}px, ${Math.sin(a)*v-120}px)`, opacity:0}
    ],{duration:1100 + Math.random()*700, easing:'ease-out'}).onfinish = ()=>p.remove();
  }
}

window.onload = ()=>{
  typeWriter();
  setTimeout(boom, 900);
};

// الهدايا
function openGift(btn, msg){
  btn.innerText = '💝';
  document.getElementById('giftMsg').innerText = msg;
  boom();
}

// تزيين الشجرة
let decorCount = 0;
let ornaments = ['⭐','🔴','🟡','🎀','🔔','✨','❤️'];
function decorate(){
  decorCount++;
  let tree = document.getElementById('miniTree');
  tree.innerText += ornaments[decorCount % ornaments.length];
  document.getElementById('treeMsg').innerText =
    decorCount >= 7 ? 'بقت أحلى شجرة عشان انت اللي زينتها 🎄🤍' : 'كمّل تزيين ✨';
  if(decorCount >= 7) boom();
}

// أسباب بحبك
let reasons = [
  'بحبك عشان ضحكتك بتطمني 🤍',
  'بحبك عشان دايمًا جنبي ومش بتسيبني 🥹',
  'بحبك عشان وجودك مخلي أيامي أحلى ✨',
  'بحبك عشان انت حبيبي وسندي وأقرب حد لقلبي',
  'بحبك من 2024، وهفضل أحبك في 2027 وكل السنين 🎄'
];
let r = 0;
function nextReason(){
  document.getElementById('reason').innerText = reasons[r];
  r = (r + 1) % reasons.length;
}

// أمنية 2027
function makeWish(){
  let w = document.getElementById('wish').value.trim();
  if(w === ''){ alert('اكتب أمنيتك الأول ⭐'); return; }
  document.getElementById('wishStar').innerHTML = '⭐<br>' + w + '<br>يا رب تتحقق وإحنا سوا 🤍';
  boom();
}

// الهدية تفرقع حاجات حلوة
function explodeGift(){
  boom();
  let items = ['🤍','❤️','⭐','✨','🎄','🎀','🔔','💖','🎁'];
  for(let i=0;i<45;i++){
    let e = document.createElement('div');
    e.className = 'burst';
    e.innerText = items[Math.floor(Math.random()*items.length)];
    e.style.left = '50%';
    e.style.top = '65%';
    e.style.fontSize = (20 + Math.random()*25) + 'px';
    document.body.appendChild(e);

    let a = Math.random()*Math.PI*2;
    let v = 100 + Math.random()*300;
    e.animate([
      {transform:'translate(0,0) rotate(0deg)', opacity:1},
      {transform:`translate(${Math.cos(a)*v}px, ${Math.sin(a)*v-150}px) rotate(360deg)`, opacity:0}
    ],{duration:1300 + Math.random()*800, easing:'ease-out'}).onfinish = ()=>e.remove();
  }
}