let splash;
let foodImages = [];
let imgChoux, imgFrigo, imgBread, imgTomate, imgChoc, imgFrom, imgPoulet, imgFluff;
let imgPlat1, imgPlat2, imgPlat3, imgPlat4, imgPlat5, imgPlat6, imgPlat7, imgPlat8, imgPlat9, imgPlat10, imgPlat11, imgPlat12, imgPlat13, imgPlat14, imgPlat15, imgPlat16, imgPlat17, imgPlat18, imgHand, imgAssiette;
let imgPlat19, imgPlat20, imgPlat21, imgPlat22, imgPlat23, imgPlat24, imgPlat25, imgPlat26, imgPlat27, imgPlat28, imgPlat29, imgPlat30, imgPlat31, imgPlat32, imgPlat33, imgPlat34, imgPlat35, imgPlat36, imgPlat37;
let imgBttn, imgBttnGreen;
let imgGagne, imgPerdu, imgGagne2, imgPerdu2;
let take, boo, clap, buzz, winSound, mouche, meh;
let frigoMusic, betonSound;
let imgFond, imgTitre;
let gameState = 'menu'; // 'menu', 'playing'

let imgLife;
let myFont;
let slotIngredientImages = [];
let shapeImages = [];

let health     = 20;
let MAX_HEALTH = 100;
let healthDelta = 0;

let showWin    = false;
let showLose   = false;
let endTimer   = 0;
let END_DURATION = 4000;

let ingredientNames = [
  'choux', 'bread', 'pate', 'sardine', 'concombre',
  'chocolat', 'fromage', 'poulet', 'fluff', 'oeuf',
  'pizza', 'riz', 'banane', 'tomate'
];

let ingredientCategory = {
  'banane':    'sucre',
  'fluff':     'sucre',
  'chocolat':  'sucre',
  'choux':     'sale',
  'pate':      'sale',
  'oeuf':      'sale',
  'sardine':   'sale',
  'concombre': 'sale',
  'poulet':    'sale',
  'riz':       'sale',
  'tomate':    'sale',
  'pizza':     'sale',
  'fromage':   'sale',
  'bread':     'neutre',
};

function isSucreeSalee(ings) {
  let hasSucre = ings.some(i => ingredientCategory[i] === 'sucre');
  let hasSale  = ings.some(i => ingredientCategory[i] === 'sale');
  return hasSucre && hasSale;
}

function preload() {
  myFont      = loadFont('nokiafc22.ttf');
  splash      = loadSound('splash.mp3');
  mouche      = loadSound('mouche.mp3');
  take        = loadSound('take.mp3');
  boo         = loadSound('boo.mp3');
  meh         = loadSound('meh.mp3');
  clap        = loadSound('clap.mp3');
  buzz        = loadSound('buzz.mp3');
  winSound    = loadSound('win.mp3');
  frigoMusic  = loadSound('frigo.mp3');
  betonSound  = loadSound('beton.mp3');
  imgLife     = loadImage('life.png');
  imgChoux    = loadImage('choux.png');
  imgHand     = loadImage('handopen.png');
  imgFrigo    = loadImage('frigo2.png');
  imgBread    = loadImage('bread.png');
  imgTomate   = loadImage('tomate.png');
  imgChoc     = loadImage('chocolat.png');
  imgFrom     = loadImage('fromage.png');
  imgPoulet   = loadImage('poulet.png');
  imgFluff    = loadImage('fluff.png');
  imgPate     = loadImage('pate.png');
  imgBanane   = loadImage('banane.png');
  imgCom      = loadImage('concombre.png');
  imgOeuf     = loadImage('oeuf.png');
  imgPizza    = loadImage('pizza.png');
  imgRiz      = loadImage('riz.png');
  imgSardine  = loadImage('sardine.png');
  imgPlat1    = loadImage('toast.png');
  imgPlat2    = loadImage('tartine.png');
  imgPlat3    = loadImage('plat3.png');
  imgPlat4    = loadImage('pizzacheese.png');
  imgPlat5    = loadImage('riz sardine concombre.png');
  imgPlat6    = loadImage('rizpoulettomate.png');
  imgPlat7    = loadImage('saladepoulet.png');
  imgPlat8    = loadImage('sardineconcombretomate.png');
  imgPlat9    = loadImage('salde riz.png');
  imgPlat10   = loadImage('saladepate.png');
  imgPlat11   = loadImage('chocfluff.png');
  imgPlat12   = loadImage('chocbanane.png');
  imgPlat13   = loadImage('bolo.png');
  imgPlat14   = loadImage('chocfluff.png');
  imgPlat15   = loadImage('frompatepoulet.png');
  imgPlat16   = loadImage('tartchoc.png');
  imgPlat17   = loadImage('tomatcom.png');
  imgPlat18   = loadImage('patfro.png');
  imgPlat19   = loadImage('pizzachocban.png');
  imgPlat20   = loadImage('oeuftom.png');
  imgPlat21   = loadImage('patfl.png');
  imgPlat22   = loadImage('paterizpain.png');
  imgPlat23   = loadImage('banache.png');
  imgPlat24   = loadImage('patchoc.png');
  imgPlat25   = loadImage('bananecom.png');
  imgPlat26   = loadImage('blanc.png');
  imgPlat27   = loadImage('oeufchoc.png');
  imgPlat28   = loadImage('comtomfrom.png');
  imgPlat29   = loadImage('oeufpoul.png');
  imgPlat30   = loadImage('pizzfluff.png');
  imgPlat31   = loadImage('banariz.png');
  imgPlat32   = loadImage('fishchoc.png');
  imgPlat33   = loadImage('choufl.png');
  imgPlat34   = loadImage('rizpain.png');
  imgPlat35   = loadImage('panco.png');
  imgPlat36   = loadImage('tastycrousty.png');
  imgPlat37   = loadImage('banafl.png');
  imgAssiette = loadImage('assiette.png');
  imgBttn      = loadImage('bttn.png');
  imgBttnGreen = loadImage('bttngreen.png');
  imgGagne    = loadImage('winner.png');
  imgGagne2   = loadImage('star.png');
  imgPerdu    = loadImage('loose.png');
  imgPerdu2   = loadImage('texte emoji.png');
  imgFond     = loadImage('menu.png');
  imgTitre    = loadImage('titre1.png');
}

let zoneW = 90, zoneH = 90;

let slots = [
  { x: 65,  y: 480 },
  { x: 220, y: 480 },
  { x: 370, y: 480 },
];

let homes = [
  { x: 220, y: 70  },
  { x: 340, y: 70  },
  { x: 460, y: 70  },
  { x: 220, y: 200 },
  { x: 340, y: 200 },
  { x: 460, y: 200 },
  { x: 230, y: 320 },
  { x: 340, y: 320 },
  { x: 450, y: 320 },
];

let shapes = [
  { loc: { type:'home', index:0 }, type:'square',   col:[255,100,150,0], ingredient:'choux'    },
  { loc: { type:'home', index:1 }, type:'circle',   col:[100,200,255,0], ingredient:'bread'    },
  { loc: { type:'home', index:2 }, type:'triangle', col:[255,200, 80,0], ingredient:'chocolat' },
  { loc: { type:'home', index:3 }, type:'diamond',  col:[120,230,140,0], ingredient:'riz'      },
  { loc: { type:'home', index:4 }, type:'star',     col:[255,140, 60,0], ingredient:'poulet'   },
  { loc: { type:'home', index:5 }, type:'pentagon', col:[200,120,255,0], ingredient:'tomate'   },
  { loc: { type:'home', index:6 }, type:'cross',    col:[255, 80, 80,0], ingredient:'fluff'    },
  { loc: { type:'home', index:7 }, type:'bite',     col:[255, 80, 80,0], ingredient:'oeuf'     },
  { loc: { type:'home', index:8 }, type:'bad',      col:[255, 80, 80,0], ingredient:'pizza'    },
];

// IMPORTANT : recettes à 3 ingrédients AVANT celles à 2
let recipes = [
  // ── 3 ingrédients ──────────────────────────────────────────────────────────
  { ingredients: ['riz', 'sardine', 'concombre'],        imgKey: 'plat5',  sound: 'clap',   label: 'Salade de riz sardine' },
  { ingredients: ['riz', 'poulet', 'tomate'],            imgKey: 'plat6',  sound: 'clap',   label: 'Riz au poulet sauce tomate' },
  { ingredients: ['sardine', 'concombre', 'tomate'],     imgKey: 'plat8',  sound: 'clap',   label: 'Salade fraîcheur' },
  { ingredients: ['banane', 'chocolat', 'fluff'],        imgKey: 'plat14', sound: 'clap',   label: 'Très sucré et très bon !' },
  { ingredients: ['fromage', 'pate', 'poulet'],          imgKey: 'plat15', sound: 'clap',   label: 'Un classique !' },
  { ingredients: ['concombre', 'tomate', 'choux'],       imgKey: 'plat17', sound: 'clap',   label: 'Team healthy !' },
  { ingredients: ['pizza', 'chocolat', 'banane'],        imgKey: 'plat19', sound: 'mouche', label: 'Combo doûteux...' },
  { ingredients: ['pate', 'riz', 'bread'],               imgKey: 'plat22', sound: 'meh',    label: 'Glucides maximum !' },
  { ingredients: ['concombre', 'tomate', 'fromage'],     imgKey: 'plat28', sound: 'clap',   label: 'Salade fraîcheur fromage !' },
  { ingredients: ['poulet', 'riz', 'fromage'],           imgKey: 'plat36', sound: 'clap',   label: 'Tasty crousty !' },
  // ── 2 ingrédients ──────────────────────────────────────────────────────────
  { ingredients: ['chocolat', 'riz'],                    imgKey: 'plat3',  sound: 'mouche', label: 'Ça dégoute...' },
  { ingredients: ['pate', 'riz'],                        imgKey: 'plat22', sound: 'meh',    label: 'Glucides maximum !' },
  { ingredients: ['poulet', 'riz'],                      imgKey: 'plat26', sound: 'mouche', label: 'Attention au palais' },
  { ingredients: ['bread', 'oeuf'],                      imgKey: 'plat1',  sound: 'meh',    label: 'Sans effort...' },
  { ingredients: ['poulet', 'fromage'],                  imgKey: 'plat15', sound: 'clap',   label: 'Délicieux' },
  { ingredients: ['fromage', 'pizza'],                   imgKey: 'plat4',  sound: 'clap',   label: 'Ça dégouline partout !' },
  { ingredients: ['poulet', 'concombre'],                imgKey: 'plat7',  sound: 'clap',   label: 'Salade gourmande !' },
  { ingredients: ['riz', 'concombre'],                   imgKey: 'plat9',  sound: 'clap',   label: 'Très healthy' },
  { ingredients: ['pate', 'tomate'],                     imgKey: 'plat10', sound: 'clap',   label: 'Très basique' },
  { ingredients: ['chocolat', 'fluff'],                  imgKey: 'plat11', sound: 'clap',   label: 'Il y a un gourmand ici !' },
  { ingredients: ['bread', 'fluff'],                     imgKey: 'plat2',  sound: 'meh',    label: 'Ah ouais ...' },
  { ingredients: ['chocolat', 'banane'],                 imgKey: 'plat12', sound: 'clap',   label: 'Il fallait que tu aies cette idée' },
  { ingredients: ['pate', 'sardine'],                    imgKey: 'plat13', sound: 'clap',   label: 'Goûtu...' },
  { ingredients: ['riz', 'tomate'],                      imgKey: 'plat6',  sound: 'clap',   label: 'Riz a la tomate' },
  { ingredients: ['bread', 'chocolat'],                  imgKey: 'plat16', sound: 'clap',   label: 'Banger !' },
  { ingredients: ['pate', 'fromage'],                    imgKey: 'plat18', sound: 'clap',   label: 'mac n cheeeese' },
  { ingredients: ['oeuf', 'tomate'],                     imgKey: 'plat20', sound: 'clap',   label: 'Œufs tomate, un classique !' },
  { ingredients: ['pate', 'fluff'],                      imgKey: 'plat21', sound: 'mouche', label: 'Étrange association...' },
  { ingredients: ['banane', 'fromage'],                  imgKey: 'plat23', sound: 'meh',    label: 'On dirait pas ça...' },
  { ingredients: ['pate', 'chocolat'],                   imgKey: 'plat24', sound: 'mouche', label: 'Non. Juste non.' },
  { ingredients: ['banane', 'concombre'],                imgKey: 'plat25', sound: 'meh',    label: 'Combo bizarre...' },
  { ingredients: ['oeuf', 'chocolat'],                   imgKey: 'plat27', sound: 'clap',   label: 'Surprise !' },
  { ingredients: ['oeuf', 'poulet'],                     imgKey: 'plat29', sound: 'clap',   label: 'Qui est arrivé en premier ?' },
  { ingredients: ['pizza', 'fluff'],                     imgKey: 'plat30', sound: 'mouche', label: 'Pizza sucrée... mouais' },
  { ingredients: ['banane', 'riz'],                      imgKey: 'plat31', sound: 'meh',    label: 'Riz au lait de banane ?' },
  { ingredients: ['sardine', 'chocolat'],                imgKey: 'plat32', sound: 'mouche', label: 'euh....' },
  { ingredients: ['choux', 'fluff'],                     imgKey: 'plat33', sound: 'mouche', label: 'Le pire combo du frigo' },
  { ingredients: ['riz', 'bread'],                       imgKey: 'plat34', sound: 'meh',    label: 'Double glucides...' },
  { ingredients: ['bread', 'tomate'],                    imgKey: 'plat35', sound: 'clap',   label: 'Pan con tomato !' },
  { ingredients: ['banane', 'fluff'],                    imgKey: 'plat37', sound: 'clap',   label: 'En mode gourmande !' },
];

let dragging    = null;
let dragX       = 0, dragY = 0;
let dragOffX    = 0, dragOffY = 0;
let dragFromLoc = null;

let btnX = 550, btnY = 470, btnW = 160, btnH = 160;

// ── Bouton menu : centre et dimensions partagés entre draw() et mousePressed()
let menuBtnCX = 535, menuBtnCY = 402, menuBtnW = 160, menuBtnH = 80;

let showPlat         = false;
let useAssiette      = false;
let platTimer        = 0;
let PLAT_DURATION    = 1500;
let currentPlatImg   = null;
let currentPlatLabel = '';

function setup() {
  createCanvas(800, 600);
  noCursor();
  textFont(myFont);
  frigoMusic.loop();
  resize();
}

function initGame() {
  health      = 20;
  showWin     = false;
  showLose    = false;
  showPlat    = false;
  healthDelta = 0;

  foodImages = [
    imgChoux, imgBread, imgPate, imgSardine, imgCom,
    imgChoc, imgFrom, imgPoulet, imgFluff, imgOeuf,
    imgPizza, imgRiz, imgBanane, imgTomate
  ];

  for (let i = 0; i < shapes.length; i++) {
    shapes[i].loc    = { type: 'home', index: i };
    shapes[i].active = false;
  }
  shapeImages = new Array(shapes.length).fill(null);

  let pairs = foodImages.map((img, i) => ({ img: img, ingredient: ingredientNames[i] }));
  for (let i = pairs.length - 1; i > 0; i--) {
    let j = floor(random(i + 1));
    [pairs[i], pairs[j]] = [pairs[j], pairs[i]];
  }

  let activeCount = floor(random(3, shapes.length + 1));
  let indices = [...Array(shapes.length).keys()];
  for (let i = indices.length - 1; i > 0; i--) {
    let j = floor(random(i + 1));
    [indices[i], indices[j]] = [indices[j], indices[i]];
  }

  for (let i = 0; i < shapes.length; i++) {
    let si = indices[i];
    if (i < activeCount) {
      shapes[si].active = true;
      let pair = pairs[i % pairs.length];
      shapeImages[si] = pair.img;
      shapes[si].ingredient = pair.ingredient;
    }
  }
}

function imgByKey(key) {
  const map = {
    plat1:  imgPlat1,  plat2:  imgPlat2,  plat3:  imgPlat3,
    plat4:  imgPlat4,  plat5:  imgPlat5,  plat6:  imgPlat6,
    plat7:  imgPlat7,  plat8:  imgPlat8,  plat9:  imgPlat9,
    plat10: imgPlat10, plat11: imgPlat11, plat12: imgPlat12,
    plat13: imgPlat13, plat14: imgPlat14, plat15: imgPlat15,
    plat16: imgPlat16, plat17: imgPlat17, plat18: imgPlat18,
    plat19: imgPlat19, plat20: imgPlat20, plat21: imgPlat21,
    plat22: imgPlat22, plat23: imgPlat23, plat24: imgPlat24,
    plat25: imgPlat25, plat26: imgPlat26, plat27: imgPlat27,
    plat28: imgPlat28, plat29: imgPlat29, plat30: imgPlat30,
    plat31: imgPlat31, plat32: imgPlat32, plat33: imgPlat33,
    plat34: imgPlat34, plat35: imgPlat35, plat36: imgPlat36,
    plat37: imgPlat37,
  };
  return map[key] || imgPlat1;
}

function healthColor(h) {
  if (h >= 70) return color(80, 210, 80);
  if (h >= 40) return color(255, 200, 0);
  return color(220, 60, 60);
}

function draw() {

  // ── PAGE D'ACCUEIL ────────────────────────────────────────────────────────
  if (gameState === 'menu') {
    imageMode(CORNER);
    image(imgFond, 0, 0, width, height);

    imageMode(CENTER);
    image(imgTitre, 400, 300, width, height);

    // Bouton dessiné en imageMode(CENTER) — même coordonnées que la détection clic
    image(imgBttnGreen, menuBtnCX, menuBtnCY, menuBtnW, menuBtnH);
    imageMode(CORNER);
    fill(255);
    noStroke();
    textFont(myFont);
    textAlign(CENTER, CENTER);
    textSize(20);
    text('JOUER', menuBtnCX, menuBtnCY);

    noStroke();
    imageMode(CORNER);
    image(imgHand, mouseX - 18, mouseY - 18, 70, 70);
    return;
  }

  // ── JEU PRINCIPAL ─────────────────────────────────────────────────────────
  image(imgFrigo, 0, 0, width, height);

  let barX = 45;
  let barY = 200;
  let barW = 70;
  let barH = 190;

  let filledH = map(constrain(health, 0, MAX_HEALTH), 0, MAX_HEALTH, 0, barH);

  noStroke();
  fill(40, 40, 40, 200);
  rect(barX, barY, barW, barH, 8);

  fill(healthColor(health));
  rect(barX, barY + barH - filledH, barW, filledH, 8);

  noFill();
  stroke(255, 255, 255, 100);
  strokeWeight(1.5);
  rect(barX, barY, barW, barH, 8);

  noStroke();
  fill(255);
  textFont(myFont);
  textAlign(CENTER, BOTTOM);
  textSize(12);
  text(constrain(health, 0, MAX_HEALTH), barX + barW / 2, barY - 4);

  imageMode(CENTER);
  image(imgLife, 82, 292, 250, 250);
  imageMode(CORNER);

  for (let s of slots) {
    fill(0, 0, 0, 0);
    stroke(80, 120, 220, 0);
    strokeWeight(0);
    rect(s.x, s.y, zoneW, zoneH, 10);
  }

  for (let h of homes) {
    fill(205, 205, 205, 10);
    stroke(170);
    strokeWeight(0);
    rect(h.x, h.y, zoneW, zoneH, 0);
  }

  for (let i = 0; i < shapes.length; i++) {
    if (i === dragging) continue;
    if (!shapes[i].active) continue;
    let c = getCenter(shapes[i].loc);
    drawShape(shapes[i], c.x, c.y, false, shapeImages[i]);
  }

  if (dragging !== null) {
    drawShape(shapes[dragging], dragX, dragY, true, shapeImages[dragging]);
  }

  let filled  = countFilledSlots();
  let canCook = filled >= 2 && !showPlat && !showWin && !showLose;
  let btnImg  = canCook ? imgBttnGreen : imgBttn;
  image(btnImg, btnX, btnY, btnW, btnH);

  // ── Affichage plat cuisiné ────────────────────────────────────────────────
  if (showPlat) {
    if (millis() - platTimer < PLAT_DURATION) {
      fill(0, 0, 0, 170);
      noStroke();
      rect(0, 0, width, height);
      imageMode(CENTER);

      if (useAssiette) {
        image(imgAssiette, width / 2, height / 2, 570, 570);
        let nb = slotIngredientImages.length;
        for (let k = 0; k < nb; k++) {
          if (!slotIngredientImages[k]) continue;
          let angle  = (TWO_PI / nb) * k - HALF_PI;
          let radius = nb === 1 ? 0 : 80;
          let ix = width / 2 + cos(angle) * radius;
          let iy = height / 2 + sin(angle) * radius;
          image(slotIngredientImages[k], ix, iy, 200, 200);
        }
      } else {
        image(currentPlatImg, width / 2, height / 2, 400, 400);
      }

      imageMode(CORNER);
      textFont(myFont);
      fill(255);
      textAlign(CENTER, CENTER);
      textSize(22);
      text(currentPlatLabel, width / 2, height / 2 + 220);

      textFont(myFont);
      if (healthDelta > 0) {
        fill(80, 220, 80);
        textSize(26);
        text('+' + healthDelta + ' pts', width / 2, height / 2 + 258);
      } else if (healthDelta < 0) {
        fill(220, 80, 80);
        textSize(26);
        text(healthDelta + ' pts', width / 2, height / 2 + 258);
      } else {
        fill(200, 200, 200);
        textSize(26);
        text('0 pts', width / 2, height / 2 + 258);
      }

    } else {
      showPlat = false;
      if (health >= MAX_HEALTH) {
        showWin  = true;
        endTimer = millis();
        winSound.play();
      } else if (health <= 0) {
        showLose = true;
        endTimer = millis();
        boo.play();
      } else {
        resetAfterCooking();
      }
    }
  }

  // ── Écran VICTOIRE ────────────────────────────────────────────────────────
  if (showWin) {
    imageMode(CORNER);
    image(imgGagne, 0, 0, width, height);

    let pulse = sin(millis() * 0.002) * 0.08;
    let s = 1 + pulse;
    imageMode(CENTER);
    image(imgGagne2, width / 2, height / 2, width * s, height * s);
    imageMode(CORNER);

    if (millis() - endTimer > END_DURATION) {
      showWin   = false;
      gameState = 'menu';
    }
  }

  // ── Écran DÉFAITE ─────────────────────────────────────────────────────────
  if (showLose) {
    imageMode(CORNER);
    image(imgPerdu, 0, 0, width, height);

    let trembleX = random(-4, 4);
    let trembleY = random(-4, 4);
    image(imgPerdu2, trembleX, trembleY, width, height);

    if (millis() - endTimer > END_DURATION) {
      showLose  = false;
      gameState = 'menu';
    }
  }

  // Curseur
  noStroke();
  imageMode(CORNER);
  image(imgHand, mouseX - 18, mouseY - 18, 70, 70);
}

function getSlotIngredients() {
  let result = [];
  for (let sh of shapes) {
    if (sh.loc.type === 'slot' && sh.active) result.push(sh.ingredient);
  }
  return result;
}

function findRecipe(slotIngs) {
  for (let r of recipes) {
    if (r.ingredients.every(ing => slotIngs.includes(ing))) return r;
  }
  return null;
}

function countFilledSlots() {
  let count = 0;
  for (let i = 0; i < slots.length; i++) {
    for (let sh of shapes) {
      if (sh.active && sh.loc.type === 'slot' && sh.loc.index === i) { count++; break; }
    }
  }
  return count;
}

function getCenter(loc) {
  let z = loc.type === 'slot' ? slots[loc.index] : homes[loc.index];
  return { x: z.x + zoneW / 2, y: z.y + zoneH / 2 };
}

function zoneUnder(cx, cy) {
  for (let i = 0; i < slots.length; i++) {
    let s = slots[i];
    if (cx > s.x && cx < s.x + zoneW && cy > s.y && cy < s.y + zoneH)
      return { type:'slot', index:i };
  }
  for (let i = 0; i < homes.length; i++) {
    let h = homes[i];
    if (cx > h.x && cx < h.x + zoneW && cy > h.y && cy < h.y + zoneH)
      return { type:'home', index:i };
  }
  return null;
}

function occupantOf(zone) {
  for (let i = 0; i < shapes.length; i++) {
    if (i === dragging) continue;
    let l = shapes[i].loc;
    if (l.type === zone.type && l.index === zone.index) return i;
  }
  return null;
}

function locEq(a, b) {
  return a.type === b.type && a.index === b.index;
}

function resetAfterCooking() {
  for (let i = 0; i < shapes.length; i++) {
    if (shapes[i].loc.type === 'slot') {
      shapes[i].active = false;
      shapes[i].loc = { type: 'home', index: i };
      shapeImages[i] = null;
    }
  }

  let inactiveIndices = [];
  for (let i = 0; i < shapes.length; i++) {
    if (!shapes[i].active) inactiveIndices.push(i);
  }

  if (inactiveIndices.length > 0) {
    for (let i = inactiveIndices.length - 1; i > 0; i--) {
      let j = floor(random(i + 1));
      [inactiveIndices[i], inactiveIndices[j]] = [inactiveIndices[j], inactiveIndices[i]];
    }

    let toActivate = floor(random(1, inactiveIndices.length + 1));
    let usedImgs   = shapeImages.filter(img => img !== null);
    let allPairs   = foodImages.map((img, i) => ({ img: img, ingredient: ingredientNames[i] }));
    let freshPairs = allPairs.filter(p => !usedImgs.includes(p.img));
    if (freshPairs.length === 0) freshPairs = [...allPairs];

    for (let i = freshPairs.length - 1; i > 0; i--) {
      let j = floor(random(i + 1));
      [freshPairs[i], freshPairs[j]] = [freshPairs[j], freshPairs[i]];
    }

    let occupiedHomeIndices = new Set();
    for (let sh of shapes) {
      if (sh.active && sh.loc.type === 'home') occupiedHomeIndices.add(sh.loc.index);
    }
    let freeHomeSlots = [];
    for (let h = 0; h < homes.length; h++) {
      if (!occupiedHomeIndices.has(h)) freeHomeSlots.push(h);
    }

    for (let k = 0; k < toActivate && k < freeHomeSlots.length; k++) {
      let si   = inactiveIndices[k];
      let pair = freshPairs[k % freshPairs.length];
      shapes[si].active = true;
      shapes[si].loc    = { type: 'home', index: freeHomeSlots[k] };
      shapeImages[si]   = pair.img;
      shapes[si].ingredient = pair.ingredient;
    }
  }
}

function mousePressed() {
  // ── Clic sur le menu ──────────────────────────────────────────────────────
  if (gameState === 'menu') {
    // Zone calculée depuis le centre du bouton (cohérent avec imageMode CENTER dans draw)
    let bLeft   = menuBtnCX - menuBtnW / 2;
    let bRight  = menuBtnCX + menuBtnW / 2;
    let bTop    = menuBtnCY - menuBtnH / 2;
    let bBottom = menuBtnCY + menuBtnH / 2;

    if (mouseX > bLeft && mouseX < bRight && mouseY > bTop && mouseY < bBottom) {
      initGame();
      gameState = 'playing';
    }
    return;
  }

  // ── Clic pendant le jeu ───────────────────────────────────────────────────
  if (showPlat || showWin || showLose) return;

  if (
    mouseX > btnX && mouseX < btnX + btnW &&
    mouseY > btnY && mouseY < btnY + btnH
  ) {
    let filled = countFilledSlots();
    if (filled >= 2) {
      let slotIngs = getSlotIngredients();

      let recipe = findRecipe(slotIngs);

      if (recipe) {
        currentPlatImg   = imgByKey(recipe.imgKey);
        currentPlatLabel = recipe.label;
        useAssiette      = false;
        if (recipe.sound === 'clap') {
          clap.play();
          healthDelta = 20;
        } else if (recipe.sound === 'meh') {
          meh.play();
          healthDelta = -10;
        } else {
          mouche.play();
          healthDelta = -10;
        }

      } else if (isSucreeSalee(slotIngs)) {
        useAssiette = true;
        slotIngredientImages = [];
        for (let i = 0; i < shapes.length; i++) {
          if (shapes[i].loc.type === 'slot' && shapes[i].active) {
            slotIngredientImages.push(shapeImages[i]);
          }
        }
        currentPlatLabel = 'Melange sucre sale BEURK';
        mouche.play();
        healthDelta = -10;

      } else {
        useAssiette = true;
        slotIngredientImages = [];
        for (let i = 0; i < shapes.length; i++) {
          if (shapes[i].loc.type === 'slot' && shapes[i].active) {
            slotIngredientImages.push(shapeImages[i]);
          }
        }
        currentPlatLabel = 'Ca se mange oui...';
        meh.play();
        healthDelta = 0;
      }

      health = constrain(health + healthDelta, 0, MAX_HEALTH);
      showPlat  = true;
      platTimer = millis();
    } else {
      buzz.play();
    }
    return;
  }

  for (let i = shapes.length - 1; i >= 0; i--) {
    if (!shapes[i].active) continue;
    let c = getCenter(shapes[i].loc);
    if (dist(mouseX, mouseY, c.x, c.y) < 44) {
      dragging    = i;
      dragX       = c.x;
      dragY       = c.y;
      dragOffX    = mouseX - c.x;
      dragOffY    = mouseY - c.y;
      dragFromLoc = { ...shapes[i].loc };
      take.play();
      return;
    }
  }
}

function mouseDragged() {
  if (dragging === null) return;
  dragX = mouseX - dragOffX;
  dragY = mouseY - dragOffY;
  if (!betonSound.isPlaying()) betonSound.play();
}

function mouseReleased() {
  if (dragging === null) return;

  let target = zoneUnder(dragX, dragY);

  if (target !== null && !locEq(target, dragFromLoc)) {
    let occupant = occupantOf(target);
    if (occupant !== null) {
      shapes[occupant].loc = { ...dragFromLoc };
    }
    shapes[dragging].loc = { ...target };
    splash.play();
  } else {
    shapes[dragging].loc = { ...dragFromLoc };
  }
  betonSound.stop();
  dragging = null;
}

function drawShape(sh, cx, cy, lifted, foodImg) {
  push();
  translate(cx, cy);
  if (lifted) {
    drawingContext.shadowBlur  = 22;
    drawingContext.shadowColor = 'rgba(0,0,0,0.22)';
    scale(1.07);
  }
  fill(...sh.col);
  stroke(0, 0, 0, 0);
  strokeWeight(1.5);
  let r = 32;

  imageMode(CENTER);
  if (foodImg) {
    image(foodImg, 0, 0, r * 3.5, r * 3.5);
  }
  pop();
}

function resize() {
  let windowW = parseInt(window.innerWidth * 1);
  let windowH = parseInt(window.innerHeight * 1);

  var rapport1 = windowW / 800;
  var rapport2 = windowH / 600;
  rapportW = Math.min(rapport1, rapport2);

  document.getElementById("defaultCanvas0").style.transform = "scale(" + rapportW + ")";
  let canvasW = 800 * rapportW;
  document.getElementById("defaultCanvas0").style.left = parseInt((windowW - canvasW) / 2) + "px";

  console.log(rapportW);
}