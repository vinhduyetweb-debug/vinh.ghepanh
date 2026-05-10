document.addEventListener("DOMContentLoaded", () => {
  const themeSelect = document.getElementById("themeSelect");
  const ageSelect = document.getElementById("ageSelect");
  const newBtn = document.getElementById("newBtn");
  const checkBtn = document.getElementById("checkBtn");
  const answerBtn = document.getElementById("answerBtn");
  const printBtn = document.getElementById("printBtn");
  const worksheetTitle = document.getElementById("worksheetTitle");
  const worksheetSubtitle = document.getElementById("worksheetSubtitle");
  const characterArt = document.getElementById("characterArt");
  const characterLabel = document.getElementById("characterLabel");
  const dropGrid = document.getElementById("dropGrid");
  const itemTray = document.getElementById("itemTray");
  const scoreText = document.getElementById("scoreText");
  const hintText = document.getElementById("hintText");
  const stars = document.getElementById("stars");
  const celebration = document.getElementById("celebration");
  const celebrationTitle = document.getElementById("celebrationTitle");
  const celebrationText = document.getElementById("celebrationText");
  const closeCelebration = document.getElementById("closeCelebration");

  const svg = {
    firefighter: `<svg viewBox="0 0 220 360" xmlns="http://www.w3.org/2000/svg"><g stroke="#2b2b2b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path fill="#e53935" d="M61 137h98l15 91-22 2 0 105H68V230l-22-2z"/><path fill="#ffeb3b" d="M60 158h101v16H60zM68 240h84v14H68zM71 296h31v17H71zM119 296h31v17h-31z"/><path fill="#ffd9a6" d="M76 71c2-31 20-51 45-51s43 20 45 51c1 33-18 58-45 58S75 104 76 71z"/><path fill="#d32f2f" d="M55 73c13-41 34-56 66-56s53 15 66 56H55z"/><path fill="#ffeb3b" d="M100 24h42v35h-42z"/><path fill="#111" d="M67 229c-17 13-22 32-4 39 15 6 24-7 32-28zM155 229c17 13 22 32 4 39-15 6-24-7-32-28z"/><path fill="#111" d="M75 334h38v16H75zM127 334h38v16h-38z"/><circle cx="103" cy="78" r="4" fill="#111"/><circle cx="137" cy="78" r="4" fill="#111"/><path fill="none" d="M102 100c12 10 26 10 38 0M121 84v9"/></g></svg>`,
    doctor: `<svg viewBox="0 0 220 360" xmlns="http://www.w3.org/2000/svg"><g stroke="#2b2b2b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path fill="#ffd9a6" d="M75 70c2-31 20-51 45-51s43 20 45 51c1 33-18 58-45 58S74 103 75 70z"/><path fill="#8d5524" d="M73 66c11-39 33-52 52-52 26 0 47 19 46 59-22-22-66-24-98-7z"/><path fill="#fff" d="M54 137h132l-13 202H67z"/><path fill="#8FF3D4" d="M91 139h58v200H91z"/><path fill="#ff6b9a" d="M107 169h27v26h26v27h-26v27h-27v-27H81v-27h26z"/><circle cx="103" cy="78" r="4" fill="#111"/><circle cx="137" cy="78" r="4" fill="#111"/><path fill="none" d="M103 101c13 9 25 9 37 0"/></g></svg>`,
    farm: `<svg viewBox="0 0 220 360" xmlns="http://www.w3.org/2000/svg"><g stroke="#2b2b2b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path fill="#ffd9a6" d="M75 76c2-31 20-51 45-51s43 20 45 51c1 33-18 58-45 58S74 109 75 76z"/><path fill="#ffb703" d="M51 61c34-40 100-40 138 0l-13 16H64z"/><path fill="#4d96ff" d="M67 148h106v190H67z"/><path fill="#fff" d="M84 148h20v190H84zM136 148h20v190h-20z"/><path fill="#34c759" d="M55 137h130l-13 43H68z"/><circle cx="103" cy="83" r="4" fill="#111"/><circle cx="137" cy="83" r="4" fill="#111"/><path fill="none" d="M104 105c12 8 24 8 36 0"/></g></svg>`,
    animal: `<svg viewBox="0 0 260 320" xmlns="http://www.w3.org/2000/svg"><g stroke="#222" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="130" cy="152" rx="82" ry="68" fill="#ffcc80"/><circle cx="70" cy="80" r="34" fill="#ffcc80"/><circle cx="190" cy="80" r="34" fill="#ffcc80"/><circle cx="70" cy="80" r="17" fill="#ffd9a6"/><circle cx="190" cy="80" r="17" fill="#ffd9a6"/><circle cx="100" cy="142" r="8" fill="#111"/><circle cx="160" cy="142" r="8" fill="#111"/><ellipse cx="130" cy="172" rx="34" ry="26" fill="#fff3dc"/><circle cx="130" cy="164" r="7" fill="#111"/><path d="M130 171c-10 13-25 13-34 3M130 171c10 13 25 13 34 3" fill="none"/><path d="M74 217c29 47 83 47 112 0" fill="#ffcc80"/><path d="M79 242c-24 25-33 47-11 55 20 7 31-14 37-44M181 242c24 25 33 47 11 55-20 7-31-14-37-44" fill="#ffcc80"/></g></svg>`
  };

  const itemArt = {
    helmet: icon("🪖"), extinguisher: icon("🧯"), mask: icon("😷"), hose: icon("🧵"), axe: icon("🪓"), bucket: icon("🪣"), truck: icon("🚒"), hydrant: icon("🚰"),
    stethoscope: icon("🩺"), pill: icon("💊"), syringe: icon("💉"), bandage: icon("🩹"), thermometer: icon("🌡️"), ambulance: icon("🚑"), heart: icon("❤️"), gloves: icon("🧤"),
    apple: icon("🍎"), tractor: icon("🚜"), carrot: icon("🥕"), cow: icon("🐄"), chicken: icon("🐔"), corn: icon("🌽"), barn: icon("🏠"), shovel: icon("🧰"),
    banana: icon("🍌"), fish: icon("🐟"), ball: icon("⚽"), bone: icon("🦴"), honey: icon("🍯"), leaf: icon("🍃"), flower: icon("🌸"), butterfly: icon("🦋")
  };

  function icon(emoji){
    return `<svg viewBox="0 0 90 90" xmlns="http://www.w3.org/2000/svg"><rect x="5" y="5" width="80" height="80" rx="22" fill="#fff9e8" stroke="#5B3700" stroke-width="3"/><text x="45" y="58" text-anchor="middle" font-size="42">${emoji}</text></svg>`;
  }

  const themes = {
    fire: {
      title: "Lính cứu hỏa",
      subtitle: "Ghép đúng các dụng cụ của chú lính cứu hỏa.",
      character: "firefighter",
      items: [
        ["helmet","Mũ bảo hộ"],["extinguisher","Bình chữa cháy"],["mask","Mặt nạ"],["hose","Cuộn vòi"],
        ["axe","Rìu"],["bucket","Xô nước"],["truck","Xe cứu hỏa"],["hydrant","Trụ nước"]
      ]
    },
    doctor: {
      title: "Bác sĩ",
      subtitle: "Ghép các vật dụng thường thấy trong phòng khám.",
      character: "doctor",
      items: [
        ["stethoscope","Ống nghe"],["pill","Thuốc"],["syringe","Ống tiêm"],["bandage","Băng cá nhân"],
        ["thermometer","Nhiệt kế"],["ambulance","Xe cứu thương"],["heart","Trái tim"],["gloves","Găng tay"]
      ]
    },
    farm: {
      title: "Nông trại",
      subtitle: "Ghép các đồ vật và con vật ở nông trại.",
      character: "farm",
      items: [
        ["tractor","Máy kéo"],["cow","Bò sữa"],["chicken","Gà"],["corn","Bắp"],
        ["carrot","Cà rốt"],["apple","Táo"],["barn","Nhà kho"],["shovel","Dụng cụ"]
      ]
    },
    animals: {
      title: "Thế giới động vật",
      subtitle: "Ghép các món đồ liên quan đến những người bạn nhỏ.",
      character: "animal",
      items: [
        ["fish","Cá"],["banana","Chuối"],["ball","Bóng"],["bone","Xương"],
        ["honey","Mật ong"],["leaf","Lá cây"],["flower","Hoa"],["butterfly","Bướm"]
      ]
    }
  };

  let currentThemeKey = "fire";
  let answerMode = false;

  Object.entries(themes).forEach(([key, t]) => {
    const opt = document.createElement("option");
    opt.value = key;
    opt.textContent = t.title;
    themeSelect.appendChild(opt);
  });

  function shuffle(arr){
    return [...arr].sort(() => Math.random() - 0.5);
  }

  function render(){
    answerMode = false;
    const theme = themes[currentThemeKey];
    const age = ageSelect.value;
    worksheetTitle.textContent = "Chủ đề: " + theme.title;
    worksheetSubtitle.textContent = theme.subtitle + " Độ tuổi: " + age + ".";
    characterArt.innerHTML = svg[theme.character];
    characterLabel.textContent = theme.title;
    scoreText.textContent = "Sẵn sàng chơi!";
    hintText.textContent = "Kéo các hình bên dưới vào đúng ô.";
    stars.textContent = "☆☆☆";

    dropGrid.innerHTML = "";
    itemTray.innerHTML = "";

    theme.items.forEach(([id, label]) => {
      const slot = document.createElement("div");
      slot.className = "dropSlot";
      slot.dataset.answer = id;
      slot.innerHTML = `<div class="slotName">${label}</div>`;
      slot.addEventListener("dragover", onDragOver);
      slot.addEventListener("dragenter", () => slot.classList.add("over"));
      slot.addEventListener("dragleave", () => slot.classList.remove("over"));
      slot.addEventListener("drop", onDrop);
      dropGrid.appendChild(slot);
    });

    shuffle(theme.items).forEach(([id, label]) => {
      itemTray.appendChild(createItem(id, label));
    });
  }

  function createItem(id, label){
    const item = document.createElement("div");
    item.className = "dragItem";
    item.draggable = true;
    item.dataset.id = id;
    item.innerHTML = `${itemArt[id]}<div class="label">${label}</div>`;
    item.addEventListener("dragstart", e => {
      e.dataTransfer.setData("text/plain", id);
      e.dataTransfer.effectAllowed = "move";
      setTimeout(() => item.classList.add("dragging"), 0);
    });
    item.addEventListener("dragend", () => item.classList.remove("dragging"));
    item.addEventListener("touchstart", tapSound, {passive:true});
    return item;
  }

  function onDragOver(e){
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  }

  function onDrop(e){
    e.preventDefault();
    const slot = e.currentTarget;
    slot.classList.remove("over","correct","wrong");
    const id = e.dataTransfer.getData("text/plain");
    const item = document.querySelector(`.dragItem[data-id="${id}"]`);
    if(!item) return;

    const existing = slot.querySelector(".dragItem");
    if(existing) itemTray.appendChild(existing);

    slot.appendChild(item);
    slot.classList.add("filled");
    pop(slot);
    sparkleAt(e.clientX || window.innerWidth/2, e.clientY || window.innerHeight/2);
    tapSound();
  }

  function check(){
    const slots = [...document.querySelectorAll(".dropSlot")];
    let correct = 0;
    slots.forEach(slot => {
      const item = slot.querySelector(".dragItem");
      slot.classList.remove("correct","wrong");
      if(item && item.dataset.id === slot.dataset.answer){
        correct++;
        slot.classList.add("correct");
      } else if(item) {
        slot.classList.add("wrong");
      }
    });

    const total = slots.length;
    const pct = correct / total;
    scoreText.textContent = `Kết quả: ${correct}/${total} đúng`;
    hintText.textContent = pct === 1 ? "Xuất sắc! Bé nhận 3 sao." : "Thử đổi các hình màu đỏ nhé.";
    stars.textContent = pct === 1 ? "★★★" : pct >= .65 ? "★★☆" : pct >= .35 ? "★☆☆" : "☆☆☆";

    if(pct === 1){
      successSound();
      showCelebration("Tuyệt vời!", "Bé đã ghép đúng tất cả hình. Nhận 3 sao vàng!");
      confetti();
    } else {
      tapSound();
    }
  }

  function showAnswers(){
    const theme = themes[currentThemeKey];
    document.querySelectorAll(".dropSlot").forEach(slot => {
      const answer = slot.dataset.answer;
      const current = slot.querySelector(".dragItem");
      if(current) itemTray.appendChild(current);
      const found = theme.items.find(x => x[0] === answer);
      slot.appendChild(createItem(found[0], found[1]));
      slot.classList.add("filled","correct");
    });
    scoreText.textContent = "Đã hiện đáp án";
    hintText.textContent = "Có thể in/PDF bản đáp án hoặc tạo bài mới.";
    stars.textContent = "★★★";
    sparkleAt(window.innerWidth/2, 200);
  }

  function pop(el){
    el.animate([
      {transform:"scale(.96)"},
      {transform:"scale(1.05)"},
      {transform:"scale(1)"}
    ], {duration:260, easing:"cubic-bezier(.2,1.4,.4,1)"});
  }

  function sparkleAt(x,y){
    const s = document.createElement("div");
    s.className = "sparkle";
    s.textContent = ["✨","⭐","🌟","💫"][Math.floor(Math.random()*4)];
    s.style.left = (x - 12) + "px";
    s.style.top = (y - 12) + "px";
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 900);
  }

  function confetti(){
    for(let i=0;i<36;i++){
      setTimeout(() => sparkleAt(Math.random()*window.innerWidth, 120 + Math.random()*240), i*24);
    }
  }

  function showCelebration(title, text){
    celebrationTitle.textContent = title;
    celebrationText.textContent = text;
    celebration.classList.remove("hidden");
  }

  function beep(freq=520, duration=0.05, type="sine"){
    try{
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(.05, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(.001, ctx.currentTime + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + duration);
    }catch(e){}
  }
  function tapSound(){ beep(420,.04,"triangle"); }
  function successSound(){ beep(523,.08,"sine"); setTimeout(()=>beep(659,.08,"sine"),90); setTimeout(()=>beep(784,.12,"sine"),180); }

  themeSelect.addEventListener("change", e => { currentThemeKey = e.target.value; render(); });
  ageSelect.addEventListener("change", render);
  newBtn.addEventListener("click", () => { tapSound(); render(); });
  checkBtn.addEventListener("click", check);
  answerBtn.addEventListener("click", showAnswers);
  printBtn.addEventListener("click", () => window.print());
  closeCelebration.addEventListener("click", () => celebration.classList.add("hidden"));

  render();
});
