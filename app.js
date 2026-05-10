document.addEventListener("DOMContentLoaded",()=>{
const themes={
fire:{title:"Lính cứu hỏa",character:"assets/firefighter/character.svg",items:[
["helmet","Mũ bảo hộ","assets/firefighter/helmet.svg"],["extinguisher","Bình chữa cháy","assets/firefighter/extinguisher.svg"],["mask","Mặt nạ","assets/firefighter/mask.svg"],["hose","Cuộn vòi","assets/firefighter/hose.svg"],["axe","Rìu","assets/firefighter/axe.svg"],["bucket","Xô nước","assets/firefighter/bucket.svg"],["truck","Xe cứu hỏa","assets/firefighter/truck.svg"],["hydrant","Trụ nước","assets/firefighter/hydrant.svg"]]},
doctor:{title:"Bác sĩ",character:"assets/doctor/character.svg",items:[
["stethoscope","Ống nghe","assets/doctor/stethoscope.svg"],["pill","Viên thuốc","assets/doctor/pill.svg"],["syringe","Ống tiêm","assets/doctor/syringe.svg"],["bandage","Băng cá nhân","assets/doctor/bandage.svg"],["thermometer","Nhiệt kế","assets/doctor/thermometer.svg"],["ambulance","Xe cứu thương","assets/doctor/ambulance.svg"],["heart","Trái tim","assets/doctor/heart.svg"],["gloves","Găng tay","assets/doctor/gloves.svg"]]},
farm:{title:"Nông trại",character:"assets/farm/character.svg",items:[
["tractor","Máy kéo","assets/farm/tractor.svg"],["cow","Bò sữa","assets/farm/cow.svg"],["chicken","Gà","assets/farm/chicken.svg"],["corn","Bắp","assets/farm/corn.svg"],["carrot","Cà rốt","assets/farm/carrot.svg"],["apple","Táo","assets/farm/apple.svg"],["barn","Nhà kho","assets/farm/barn.svg"],["shovel","Dụng cụ","assets/farm/shovel.svg"]]}
};

const $=id=>document.getElementById(id);
const themeSelect=$("themeSelect"),modeSelect=$("modeSelect"),newBtn=$("newBtn"),checkBtn=$("checkBtn"),answerBtn=$("answerBtn"),printBtn=$("printBtn"),sheetTitle=$("sheetTitle"),sheetSubtitle=$("sheetSubtitle"),characterImg=$("characterImg"),characterLabel=$("characterLabel"),dropGrid=$("dropGrid"),itemTray=$("itemTray"),scoreText=$("scoreText"),hintText=$("hintText"),stars=$("stars"),celebration=$("celebration"),closeCelebration=$("closeCelebration");

let themeKey="fire";
let selectedItem=null;
let pointerDrag=null;

Object.entries(themes).forEach(([k,t])=>{
  const o=document.createElement("option");
  o.value=k;
  o.textContent=t.title;
  themeSelect.appendChild(o);
});

function shuffle(a){return [...a].sort(()=>Math.random()-0.5)}

function makeItem([id,label,src]){
  const d=document.createElement("div");
  d.className="dragItem";
  d.draggable=true; // desktop fallback
  d.dataset.id=id;
  d.dataset.label=label;
  d.dataset.src=src;
  d.innerHTML=`<img src="${src}" alt="${label}" loading="lazy" draggable="false"><div class="label">${label}</div>`;

  // Desktop HTML5 drag/drop fallback
  d.addEventListener("dragstart",e=>{
    e.dataTransfer.setData("text/plain",id);
    e.dataTransfer.effectAllowed="move";
    d.classList.add("dragging");
  });
  d.addEventListener("dragend",()=>d.classList.remove("dragging"));

  // Mobile/iPad pointer drag
  d.addEventListener("pointerdown", startPointerDrag, {passive:false});

  // Tap-to-select fallback for very small screens / accessibility
  d.addEventListener("click", e=>{
    if(pointerDrag && pointerDrag.moved) return;
    selectItem(d);
  });

  return d;
}

function selectItem(item){
  if(document.body.classList.contains("blankMode")) return;
  document.querySelectorAll(".dragItem.selected").forEach(x=>x.classList.remove("selected"));
  if(selectedItem === item){
    selectedItem=null;
    hintText.textContent="Kéo hình vào ô, hoặc chạm hình rồi chạm ô.";
    return;
  }
  selectedItem=item;
  item.classList.add("selected");
  hintText.textContent="Đã chọn: "+(item.dataset.label||"hình")+". Chạm vào ô muốn đặt.";
  tap();
}

function render(mode=modeSelect.value){
  document.body.classList.toggle("blankMode",mode==="blank");
  document.body.classList.toggle("answerMode",mode==="answer");
  selectedItem=null;

  const t=themes[themeKey];
  sheetTitle.textContent="Chủ đề: "+t.title;
  sheetSubtitle.textContent=mode==="blank"?"Bản trắng: in ra rồi cắt các hình để bé dán vào ô.":"Nhìn hình lớn và ghép đúng các đồ vật liên quan.";
  characterImg.src=t.character;
  characterLabel.textContent=t.title;
  dropGrid.innerHTML="";
  itemTray.innerHTML="";
  scoreText.textContent="Sẵn sàng chơi!";
  hintText.textContent="Kéo hình vào ô, hoặc chạm hình rồi chạm ô.";
  stars.textContent="☆☆☆";

  t.items.forEach(item=>{
    const s=document.createElement("div");
    s.className="dropSlot";
    s.dataset.answer=item[0];
    s.innerHTML=`<div class="slotName">${item[1]}</div>`;

    // Desktop drop support
    s.addEventListener("dragover",e=>{e.preventDefault();s.classList.add("over")});
    s.addEventListener("dragleave",()=>s.classList.remove("over"));
    s.addEventListener("drop",htmlDrop);

    // Tap-to-place support
    s.addEventListener("click",e=>{
      if(selectedItem){
        placeItem(selectedItem,s,e.clientX||innerWidth/2,e.clientY||innerHeight/2);
        selectedItem=null;
        document.querySelectorAll(".dragItem.selected").forEach(x=>x.classList.remove("selected"));
      }
    });

    dropGrid.appendChild(s);
    if(mode==="answer"){
      s.appendChild(makeItem(item));
      s.classList.add("filled","correct");
    }
  });

  if(mode!=="answer"){
    shuffle(t.items).forEach(i=>itemTray.appendChild(makeItem(i)));
  }
}

function htmlDrop(e){
  e.preventDefault();
  const s=e.currentTarget;
  s.classList.remove("over","correct","wrong");
  const id=e.dataTransfer.getData("text/plain");
  const item=document.querySelector(`.dragItem[data-id="${id}"]`);
  if(!item) return;
  placeItem(item,s,e.clientX||innerWidth/2,e.clientY||innerHeight/2);
}

function placeItem(item,slot,x=innerWidth/2,y=innerHeight/2){
  if(!item || !slot) return;
  slot.classList.remove("over","correct","wrong");
  const old=slot.querySelector(".dragItem");
  if(old && old !== item) itemTray.appendChild(old);

  // If item comes from another filled slot, clean that old slot
  const oldParent=item.parentElement;
  if(oldParent && oldParent.classList && oldParent.classList.contains("dropSlot")){
    oldParent.classList.remove("filled","correct","wrong","over");
  }

  slot.appendChild(item);
  item.classList.remove("selected","dragging","isPointerDragging");
  item.style.transform="";
  item.style.opacity="";
  slot.classList.add("filled");
  pop(slot);
  spark(x,y);
  tap();
}

function startPointerDrag(e){
  if(document.body.classList.contains("blankMode")) return;
  if(e.button !== undefined && e.button !== 0) return;

  const item=e.currentTarget;
  const rect=item.getBoundingClientRect();
  const originParent=item.parentElement;
  const originNext=item.nextSibling;

  pointerDrag={
    item,
    originParent,
    originNext,
    pointerId:e.pointerId,
    startX:e.clientX,
    startY:e.clientY,
    offsetX:e.clientX-rect.left,
    offsetY:e.clientY-rect.top,
    moved:false,
    ghost:null,
    overSlot:null
  };

  item.setPointerCapture?.(e.pointerId);
  e.preventDefault();

  window.addEventListener("pointermove", movePointerDrag, {passive:false});
  window.addEventListener("pointerup", endPointerDrag, {passive:false});
  window.addEventListener("pointercancel", cancelPointerDrag, {passive:false});
}

function movePointerDrag(e){
  if(!pointerDrag || e.pointerId!==pointerDrag.pointerId) return;
  e.preventDefault();

  const dx=e.clientX-pointerDrag.startX;
  const dy=e.clientY-pointerDrag.startY;
  if(!pointerDrag.moved && Math.hypot(dx,dy)>8){
    pointerDrag.moved=true;
    createGhost(e);
    pointerDrag.item.classList.add("isPointerDragging");
    pointerDrag.item.style.opacity=".35";
    tap();
  }
  if(!pointerDrag.moved) return;

  moveGhost(e.clientX,e.clientY);
  const slot=findSlotUnder(e.clientX,e.clientY);
  setOverSlot(slot);
}

function createGhost(e){
  const item=pointerDrag.item;
  const rect=item.getBoundingClientRect();
  const ghost=item.cloneNode(true);
  ghost.classList.add("dragGhost");
  ghost.style.width=rect.width+"px";
  ghost.style.height=rect.height+"px";
  ghost.style.left=(e.clientX-pointerDrag.offsetX)+"px";
  ghost.style.top=(e.clientY-pointerDrag.offsetY)+"px";
  document.body.appendChild(ghost);
  pointerDrag.ghost=ghost;
}

function moveGhost(x,y){
  if(!pointerDrag?.ghost) return;
  pointerDrag.ghost.style.left=(x-pointerDrag.offsetX)+"px";
  pointerDrag.ghost.style.top=(y-pointerDrag.offsetY)+"px";
}

function findSlotUnder(x,y){
  // Hide ghost briefly so elementFromPoint sees the real target below.
  const ghost=pointerDrag?.ghost;
  if(ghost) ghost.style.pointerEvents="none";
  let el=document.elementFromPoint(x,y);
  const slot=el ? el.closest(".dropSlot") : null;
  return slot;
}

function setOverSlot(slot){
  if(pointerDrag.overSlot && pointerDrag.overSlot!==slot){
    pointerDrag.overSlot.classList.remove("over");
  }
  pointerDrag.overSlot=slot;
  if(slot) slot.classList.add("over");
}

function endPointerDrag(e){
  if(!pointerDrag || e.pointerId!==pointerDrag.pointerId) return;
  e.preventDefault();

  const {item,moved,overSlot,ghost}=pointerDrag;
  if(overSlot) overSlot.classList.remove("over");

  if(ghost) ghost.remove();

  item.classList.remove("isPointerDragging");
  item.style.opacity="";

  if(moved && overSlot){
    placeItem(item,overSlot,e.clientX,e.clientY);
  } else if(moved) {
    item.classList.remove("dragging");
    hintText.textContent="Thả vào đúng ô trống nhé.";
  }

  cleanupPointerDrag();
}

function cancelPointerDrag(e){
  if(pointerDrag?.ghost) pointerDrag.ghost.remove();
  if(pointerDrag?.overSlot) pointerDrag.overSlot.classList.remove("over");
  if(pointerDrag?.item){
    pointerDrag.item.classList.remove("isPointerDragging");
    pointerDrag.item.style.opacity="";
  }
  cleanupPointerDrag();
}

function cleanupPointerDrag(){
  window.removeEventListener("pointermove", movePointerDrag);
  window.removeEventListener("pointerup", endPointerDrag);
  window.removeEventListener("pointercancel", cancelPointerDrag);
  setTimeout(()=>{pointerDrag=null},0);
}

function check(){
  const slots=[...document.querySelectorAll(".dropSlot")];
  let ok=0;
  slots.forEach(s=>{
    const it=s.querySelector(".dragItem");
    s.classList.remove("correct","wrong");
    if(it&&it.dataset.id===s.dataset.answer){
      ok++;
      s.classList.add("correct");
    }else if(it){
      s.classList.add("wrong");
    }
  });
  scoreText.textContent=`Kết quả: ${ok}/${slots.length} đúng`;
  stars.textContent=ok===slots.length?"★★★":ok>=5?"★★☆":ok>=2?"★☆☆":"☆☆☆";
  hintText.textContent=ok===slots.length?"Xuất sắc! Bé nhận 3 sao.":"Ô màu đỏ chưa đúng, bé thử lại nhé.";
  if(ok===slots.length){
    success();
    celebration.classList.remove("hidden");
    for(let i=0;i<36;i++)setTimeout(()=>spark(Math.random()*innerWidth,100+Math.random()*260),i*22);
  }else tap();
}

function showAnswer(){
  modeSelect.value="answer";
  render("answer");
  scoreText.textContent="Đã hiện đáp án";
  stars.textContent="★★★";
  spark(innerWidth/2,180);
}

function pop(el){
  el.animate([{transform:"scale(.96)"},{transform:"scale(1.05)"},{transform:"scale(1)"}],{duration:260,easing:"cubic-bezier(.2,1.4,.4,1)"});
}
function spark(x,y){
  const el=document.createElement("div");
  el.className="sparkle";
  el.textContent=["✨","⭐","🌟","💫"][Math.floor(Math.random()*4)];
  el.style.left=x-12+"px";
  el.style.top=y-12+"px";
  document.body.appendChild(el);
  setTimeout(()=>el.remove(),850);
}
function beep(f=420,d=.05,type="triangle"){
  try{
    const c=new(window.AudioContext||window.webkitAudioContext)(),o=c.createOscillator(),g=c.createGain();
    o.type=type;o.frequency.value=f;
    g.gain.setValueAtTime(.055,c.currentTime);
    g.gain.exponentialRampToValueAtTime(.001,c.currentTime+d);
    o.connect(g);g.connect(c.destination);o.start();o.stop(c.currentTime+d);
  }catch(e){}
}
function tap(){beep()}
function success(){beep(523,.08,"sine");setTimeout(()=>beep(659,.08,"sine"),90);setTimeout(()=>beep(784,.13,"sine"),180)}

themeSelect.onchange=e=>{themeKey=e.target.value;render()};
modeSelect.onchange=()=>render();
newBtn.onclick=()=>{tap();render()};
checkBtn.onclick=check;
answerBtn.onclick=showAnswer;
printBtn.onclick=()=>window.print();
closeCelebration.onclick=()=>celebration.classList.add("hidden");

render();
});
