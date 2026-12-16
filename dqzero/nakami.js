// #region main
let mainD = document.getElementById('main');
let mainC = {
    spa: null,
    
    mvlsD: document.getElementById('movlis'),
     mvlsLD: document.querySelector('#movlis .list'),
    mvlsi: 0
}
let mainF = {};
mainF.move = (to) => {
    if(mainC.spa == to) return console.log('どういうわけか もう そこにいる');
	if(!to) return console.error(`せんぱ〜い？${to}ってどこですか〜？笑`);
	
	for(let a of Spaces) document.getElementById(a.name).classList.remove('show');
    document.getElementById(to).classList.add('show');
    mainC.spa = to;
}

mainF.load = () => {
    for(let spa of Spaces){
        let div = document.getElementById(spa.name);
        if(!div) continue;

        div.style.zIndex = spa.rank;
        div.style.background = spa.back;
    }
}

//#region movlis
for(let n of Spaces){
    let li = document.createElement('div');
    li.textContent = n.name;
    li.className = 'item';

    li.addEventListener('click', () => mainF.move(n.name));

    mainC.mvlsLD.appendChild(li);
}
document.addEventListener('keydown', (e) => {
    if(e.key != 'm' || mainC.mvlsi) return;
    mainC.mvlsD.style.left = `${OBS.mx - mainC.mvlsD.offsetWidth/2}px`;
    mainC.mvlsD.style.top = `${OBS.my}px`;
    mainC.mvlsD.classList.add('tog');
    mainC.mvlsi = 1;
})
document.addEventListener('keyup',e => {
    if(e.key != 'm') return;
    mainC.mvlsD.classList.remove('tog');
    mainC.mvlsi = 0;
})
//#endregion

//#endregion main

// #region サーチ系
function findGeneric(list, type, name, extraCheck = null){
    let data;
    if(extraCheck) data = extraCheck(list, name);
     else data = list.find(a => a.name == name || a.jpnm == name);
    if(data) return data;
    
    console.log(`[find] ${type}で、「${name}」っていうものはないらしいです`);
    return 0;
}
const findChara = (name) => findGeneric(Charas, "Chara", name);
const findEnemie = (name) => findGeneric(Enemies, "Enemie", name);
const findActs = (name) => findGeneric(Acts, "Acts", name);
const findMags = (name) => findGeneric(Mags, "Mags", name);
const findTool = (name) => findGeneric(Tools, "Tool", name);
const findBuff = (name) => findGeneric(Buffs, "Buff", name);
function findEquips(name, type = 0){
    let arr;
    if(type) arr = Equips.filter(a => a.type == type);
    else arr = Equips;

    let data = arr.find(a => a.name == name);
     if(data) return data;
    return console.log(`[find] Equipの${type}で、「${name}」っていうものはないらしいです`), 0;
}
// #endregion



// #region rimi
let rimi = 0;
let rimiD = document.querySelector("#rimi .num");
let rimiC = {
    cupD: document.getElementById('cup'),
    cuped: 0
}
let rimiF = {};

rimiF.tekiou = () => {
    rimiD.textContent = `Ɍ${rimi}`;
}
rimiF.inc = (num = 0) => {
    if(typeof num == 'string') return 0;
    rimi += num;
    rimiF.tekiou();

    return num;
}
rimiF.dec = (num = 0) => {
    if(typeof num == "string") return 0;
    if(rimi < num) num = rimi;
    rimi -= num;
    rimiF.tekiou();

    return num;
}
rimiF.set = (num = 0) => {
    if(typeof num == "string") return 0;
    if(num < 0) return 0;
    let diff = rimi - num;
    rimi = num;
    rimiF.tekiou();

    return diff;
}

rimiF.push = () => {
    mainF.move("home");
}
rimiD.addEventListener('click', rimiF.push);

rimiF.cupF = () => {
    rimiC.cuped += 1;
    rimiF.inc(100);
    rimiF.tekiou();

    let arr = [
        "情けなぁ〜く乞食をするのはこの男〜！",
        "プライドを捨てて貰うお金...嬉しい？",
        "だっさぁ〜♡",
        "そんなに必死に頼むよりもぉ、働いた方がいいと思いますよ〜？",
        "よわよわな物乞い、お疲れ様で〜す♡"
    ]
    let text = arraySelect(arr);
    console.log(`[beg](${rimiC.cuped}回目) ${text} `);
}
rimiC.cupD.addEventListener('click', rimiF.cupF);
// #endregion


// #region home
let homD = document.getElementById('home');
let homC = {
    startD: homD.querySelector('.unit1 .venture'),
    gamD: homD.querySelector('.unit2 .gamble'),
    quitD: homD.querySelector('.unit3 .quit'),
    atukD: homD.querySelector('.unit3 .atukie'),

    started: 0,
};
let homF = {};

homF.load = () => {
    for(let chara of Charas){
        let img;
        if(images["charas"] && images["charas"][chara.name]) img = images["charas"][chara.name].cloneNode();
         else img = images["systems"]["error"].cloneNode();

        let name = El("div", "name");
         name.textContent = chara.name;
        let jpnm = El("div", "name");
         jpnm.textContent = chara.jpnm;
        let namae = El("div", "namae", [name, jpnm]);
        
        let desc = El("div", "desc");
         desc.innerText = chara.desc;
        
        let sks = El("div", "skills");
        for(let s of ["ks", "ns", "ps"]){
            let skill =  chara[s];
            if(!skill) continue;
            let nm = El("div", "nm");
             nm.textContent = skill.name ?? "{名称未定}";
            let dc = El("div", "dc");
             dc.textContent = skill.desc ?? "(少女執筆中...)";
            let ss = El("div", s, [nm, dc]);
            sks.appendChild(ss);
        };

        // ステの開示はどうしようね
        let ste = El("div", "stats");

        let div = El("div", "page", [img, namae, desc, sks, ste]);
    }
}

homF.start = async() => {
    if(homC.started) return mainF.move("rpgg");
    homC.started = 1;
    let charas = Charas.map(a => {
        return {
            name: a.name,
            img: `assets/images/charas/${a.img ?? a.name}.png`
        };
    });
    // let charas = Charas.map(a => `${a.jpnm} [${a.name}]`)
    let charaSen = new TakushiSen(charas, 'tate');
    let name = await charaSen.select(homD); //文字列が来るヨ
    console.log(name) //"greenslime"
    console.log(`選ばれたのは、[${name}]でした`); //"選ばれたのは、[undefined]でした"

    makePlayer(name);
    rpgF.hasSet([
        ["tool:アスピリン", 3],
        ["tool:ルル", 1],
        ["tool:投げナイフ", 3],
    ])

    mainF.move('rpgg');

    rpgF.mapmake();
    rpgC.mapD.classList.add("show");

    // encount();
}
homC.startD.addEventListener('click', homF.start);

homF.quit = async() => {
    await logText('え？もう帰っちゃうの？');
    let ls = ['ああ、もちろんさ', 'ゎ、ご、ごめんなさいぃっ'];
    let seen = new TakushiSen(ls, 'tate');
    let ans = await seen.select(homD);
    console.log(ans)
    // if(ans == 0) window.location.href = "https://game.koppepan-orange.com/"
    if(ans == 0){
        window.location.href = "../index.html";
        await logText("みんなも一緒にやってみようよ");
        await logText("いくよ？");
        await logText("ランランr");
        await logText("と思っていたのか");
        await logText("だにぃ？")
    }
    if(ans == 1) await logText("えへへ..よかった")
}
homC.quitD.addEventListener('click', homF.quit);

homF.atukie = () => {
    window.open("assets/txts/atukie.html", "_blank");
}
homC.atukD.addEventListener("click", homF.atukie)

homC.gamD.addEventListener('click', () => mainF.move('gamble'))
// #endregion home


// #region rpgg
let rpgD = document.getElementById('rpgg');
let rpgC = {
    turnD: rpgD.querySelector(".upui .turn .num"),
    killD: rpgD.querySelector(".upui .killen .num"),
    sesD:{
        enemie: rpgD.querySelector(".humans.enemies"),
        player: rpgD.querySelector(".humans.players"),
    },
    bts:[
        rpgD.querySelector(".bts .bt.bt0"),
        rpgD.querySelector(".bts .bt.bt1"),
        rpgD.querySelector(".bts .bt.bt2"),
        rpgD.querySelector(".bts .bt.bt3"),
    ],

    stage: "草原",
    turn: 0, //1巡すると++1
    actbar: [], //行動する順番
    acted: 0, //barの進行度。0からbar.length-1

    kps:{
        "attack_ed": 20,
        "be-attack_ed": 10
    },

    map:[],
    mapD:rpgD.querySelector(".map"),
    mapC:{
        "len": 23,
        "boss": 7,
        now:0,
    },
};
rpgC.shokey = {
    acts: ['斬る', 'つばめ返し', '踏み込み斬り'],
    mags: ['heal', 'power', 'shell'],
    tool: ["アスピリン", "ルル", "投げナイフ"],
    booth: ["act", "mags", "tool", "run"],
}
rpgC.Events = [
    {
        id: 0,
        name:"none",
        jpnm:"none",
        p:0,
        desc:"",
    },
    {
        id: 1,
        name:"enemy",
        jpnm:"敵さん登場",
        p:59,
        desc:"交戦になります",
        func:async()=>{
            encount();
        }
    },
    {
        id: 2,
        name:"enemy_high",
        jpnm:"敵さん登場（強）",
        p:0,
        desc:"強敵の予定..だけどまだ未実装。prefixeは普通に付くしなぁ...",
        func:async()=>{
            encount();
        }
    },
    {
        id: 3,
        name:"boss",
        jpnm:"上のものを呼ぶ",
        p:0,
        desc:"いわゆるボス戦です。なんマスかごとに確定にすっかな",
        func:async()=>{
            encount();
        }
    },
    {
        id: 4,
        name:"station",
        jpnm:"...駅でいいか",
        p:0,
        desc:"別の国に行く、、的な。ワープパッドとかも考えたけど全然駅でいいわ",
        func:async()=>{
            await logText("一旦クリアおめ。");
            await logText("はい、リロードしまーす");
            window.location.reload();
        }
    },
    {
        id: 5,
        name:"shop",
        jpnm:"出店に寄る",
        p:18,
        desc:"アイテムとかを買えます",
        func:async()=>{
            let arr = ["tool", "weapon", "shield"];
            rpgC.shoF.change(arraySelect(arr));
            rpgC.shoF.enter();
        }
    },
    {
        id: 6,
        name:"event",
        jpnm:"突発性出来事",
        p:10,
        desc:"予期せぬ出来事が起こります。いわゆるイベント",
        func:async()=>{
            encount();
            
        }
    },
    {
        id: 7,
        name:"campfire",
        jpnm:"焚火",
        p:8,
        desc:"HPを一定割合回復できたり、運が良ければ旅商人がいたり、Itary。",
        func:async()=>{
            encount();
            
        }
    }
]
let rpgF = {};

let humans = [];
let has = [];
let hasUid = 1;
class Item {
    constructor(key, idios = {}) {
        this.uid = hasUid++;
        this.key = key; // 定義キー "equip:weapon:木の棒" とか
        this.qty = 1; //基本tool専用
        this.forge = {...idios};
    }
    get data() { return Items.find(a => a.key == this.key); }
    get name() { return this.data.name; }
}

rpgF.hasTekiou = () => {
    const order = new Map(Items.map((a, i) => [a.key, i]));
    has.sort((a, b) => order.get(a.key) - order.get(b.key));
}
rpgF.hasAdd = (key, n = 1, idios = {}) => {
    let data = Items.find(a => a.key == key);
    if(!data) return console.error(`[has] ${key} なんてものはないわよ`);

    if(key.startsWith("tool:")){
        let already = has.find(a => a.key == key);
        if(already){
            already.qty += n;
            console.log(`[has] hasに ${key} を${n}個追加しま〜す`);
        }
        else{
            let item = new Item(key, idios);
            item.qty = n;
            has.push(item);
        }
    }
    else for(let i = 0; i < n; i++) has.push(new Item(key, idios));

    
    rpgF.hasTekiou();
}
rpgF.hasDec = (key, n = 1) => {
    let data = Items.find(a => a.key == key);
     if(!data) return console.error(`[has] ${key} なんてものはないわよ`);
     if(key.startsWith("equip:")) return false; //だめ～～～～

    let already = has.find(a => a.key == key);
     if(!already) return false; //呼ばれたらおかしいわね
    
    already.qty -= n;
    //0になっても消さない！uidのためにね

    rpgF.hasTekiou();
}

rpgF.hasSet = (arr) => {
    // [[name, n], [name, n], ...]
    has = [];
    for(let v of arr){
        let [key, n] = v;
        console.log(`[has] ${key} を${n}個セットしま〜す`);
        rpgF.hasAdd(key, n);
    }

    rpgF.hasTekiou();
}


// #region カバン（装備・ステ振り・スロット入れ替え）
rpgC.bagD = rpgD.querySelector(".bag");
rpgC.bagBtD = rpgD.querySelector(".map .bagbt");
rpgC.bagSel = { kind: "acts", i: 0 }; //スロット入れ替えの選択中

rpgC.statLabel = {
    maxhp: "最大HP", atk: "攻撃", def: "防御", matk: "魔攻", mdef: "魔防",
    crla: "会心率", crdm: "会心威力", crrs: "会心耐性", cut: "軽減",
    aim: "命中", dod: "回避", spd: "速度", maxmp: "最大MP", maxkp: "最大KP",
};
rpgC.equipTypes = ["weapon", "shield", "ear", "neck", "tank"];
rpgC.equipLabel = { weapon: "武器", shield: "盾", ear: "耳", neck: "首", tank: "タンク" };

// 装備中uid -> 定義。無ければ「なし」
rpgF.equipData = (who, type) => {
    let uid = who?.equips?.[type];
    let item = has.find(a => a.uid == uid);
    if(item && item.data?.kind == "equip" && item.data.type == type) return item.data;
    return findEquips("なし", type) || { name: "なし", type, tri: "all", atk: 0, def: 0 };
};
rpgF.equipSet = (who, type, uid) => {
    if(!who.equips) who.equips = {};
    if(uid == null){ delete who.equips[type]; return 1; }
    let item = has.find(a => a.uid == uid);
    if(!item || item.data?.kind != "equip" || item.data.type != type) return 0;
    for(let t of rpgC.equipTypes) if(who.equips[t] == uid) delete who.equips[t]; //同じ個体の二重装着防止
    who.equips[type] = uid;
    return 1;
};

rpgF.expNeed = (lv) => 20 * lv; //次のLvまで
rpgF.gainExp = (who, n) => {
    who.exp = (who.exp ?? 0) + n;
    let ups = 0;
    while(rpgF.expNeed(who.lv) <= who.exp){
        who.exp -= rpgF.expNeed(who.lv);
        who.lv += 1;
        who.pts = (who.pts ?? 0) + 3;
        ups += 1;
    }
    return ups;
};

rpgF.statUp = (who, name) => {
    console.log(name)
    let gain = Stats.find(a => a.name == name)?.gain ?? 0;
    if(!gain || typeof who[name] != "number") return 0;
    if((who.pts ?? 0) <= 0) return 0;
    who.pts -= 1;
    who[name] += gain;
    // 最大系を上げても現在HP/MP/KPは据え置き（満タン回復しない）
    return 1;
};

rpgF.bagOpen = () => {
    if(!rpgC.mapD.classList.contains("show")) return 0; //マップ表示中だけ
    let who = cm("player", 0);
    if(!who) return 0;
    rpgF.bagRender(who);
    rpgC.bagD.classList.add("show");
    return 1;
};
rpgF.bagClose = () => {
    rpgC.bagD.classList.remove("show");
    tekiou();
};
rpgC.bagBtD.addEventListener("click", () => rpgF.bagOpen());

rpgF.bagRender = (who) => {
    let body = rpgC.bagD;
    body.innerHTML = "";
    let mk = (cls, text, parent) => {
        let d = El("div", cls);
        if(text != null) d.textContent = text;
        if(parent) parent.appendChild(d);
        return d;
    };
    let again = () => rpgF.bagRender(who);

    // ヘッダー
    let head = mk("head", null, body);
    mk("name", `${who.data.jpnm ?? who.name}`, head);
    mk("lv", `Lv.${who.lv}　exp ${who.exp}/${rpgF.expNeed(who.lv)}　ステ振りポイント: ${who.pts ?? 0}`, head);
    mk("now", `HP ${Math.round(who.hp)}/${who.maxhp}　MP ${Math.round(who.mp)}/${who.maxmp}　KP ${Math.round(who.kp)}/${who.maxkp}`, head);
    let close = mk("bt close", "閉じる", head);
    close.addEventListener("click", () => rpgF.bagClose());

    // ステータス＋ステ振り
    mk("title", "ステータス（+で1ポイント振る）", body);
    let stats = mk("stats", null, body);
    for(let stat of Stats){
        let name = stat.name;
        let row = mk("row", null, stats);
        mk("label", stat.jpnm ?? name, row);
        mk("val", `${who[name]}`, row);
        let gain = stat.gain;
        let bt = mk("bt up", "＋", row);
        if(!gain || typeof who[name] != "number" || (who.pts ?? 0) <= 0) bt.classList.add("off");
        else bt.addEventListener("click", () => { if(rpgF.statUp(who, name)) again(); });
    }

    // 装備5箇所
    mk("title", "装備", body);
    let equips = mk("equips", null, body);
    for(let type of rpgC.equipTypes){
        let row = mk("row", null, equips);
        mk("label", rpgC.equipLabel[type], row);
        let nowUid = who.equips?.[type];
        let nowItem = has.find(a => a.uid == nowUid);
        mk("now", nowItem ? nowItem.name : "なし", row);
        let list = mk("list", null, row);
        let cand = has.filter(a => a.data?.kind == "equip" && a.data.type == type && a.name != "なし");
        if(cand.length == 0) mk("none", "（持ってない）", list);
        for(let item of cand){
            let bt = mk("bt cand" + (item.uid == nowUid ? " on" : ""), `${item.name}（攻${item.data.atk ?? 0}/防${item.data.def ?? 0}）`, list);
            bt.addEventListener("click", () => { rpgF.equipSet(who, type, item.uid); again(); });
        }
        if(nowItem){
            let off = mk("bt offbt", "外す", list);
            off.addEventListener("click", () => { rpgF.equipSet(who, type, null); again(); });
        }
    }

    // acts / mags / tools スロット
    // スロットを選んで、候補プールから「入れる方」を選ぶ（スロット同士の入れ替えではない）
    // acts/mags候補: 要求lv(lv)に達した定義すべて。固有技(whose付き)はそのキャラだけ
    // tool候補: 所持している道具(qty>0)すべて
    let pool = {
        acts: Acts.filter(a => !a.no && (!a.whose || a.whose == who.name))
                  .map(a => ({ name: a.name, lv: a.lv ?? 1, mp: a.mp ?? 0 })),
        mags: Mags.filter(a => !a.no)
                  .map(a => ({ name: a.name, lv: a.lv ?? 1, mp: a.mp ?? 0 })),
        tool: has.filter(a => a.data?.kind == "tool" && 0 < a.qty)
                 .map(a => ({ name: a.name, qty: a.qty })),
    };
    let slotLabel = { acts: "行動スロット", mags: "魔法スロット", tool: "道具スロット" };
    for(let kind of ["acts", "mags", "tool"]){
        mk("title", `${slotLabel[kind]}（スロットを選んで、下から入れる）`, body);
        let slots = mk("slots", null, body);
        for(let i = 0; i < 3; i++){
            let sel = rpgC.bagSel.kind == kind && rpgC.bagSel.i == i;
            let bt = mk("bt slot" + (sel ? " on" : ""), who[kind][i] ?? "（空）", slots);
            bt.addEventListener("click", () => { rpgC.bagSel = { kind, i }; again(); });
        }
        let i = (rpgC.bagSel.kind == kind) ? rpgC.bagSel.i : 0;
        let list = mk("list", null, body);
        if(pool[kind].length == 0) mk("none", "（候補がない）", list);
        for(let cand of pool[kind]){
            let name = cand.name;
            let locked = kind != "tool" && who.lv < cand.lv; //要求lv未達
            let already = who[kind].includes(name); //既にどこかのスロットにある（重複防止で選べない）
            let label = name;
            if(kind == "tool") label += ` x${cand.qty}`;
            else label += `（Lv.${cand.lv}${cand.mp ? ` MP${cand.mp}` : ""}）`;
            let bt = mk("bt cand" + (already ? " on" : "") + (locked ? " off" : ""), label, list);
            if(locked || already) continue;
            bt.addEventListener("click", () => {
                who[kind][i] = name;
                again();
            });
        }
        // 空にする（actsは最後の1つは空にできない。戦闘で詰むため）
        let filled = who[kind].filter(a => a).length;
        if(who[kind][i] && !(kind == "acts" && filled <= 1)){
            let bt = mk("bt cand", "（空にする）", list);
            bt.addEventListener("click", () => { who[kind][i] = null; again(); });
        }
    }

    // 所持道具
    mk("title", "所持道具", body);
    let tools = mk("tools", null, body);
    let have = has.filter(a => a.data?.kind == "tool" && 0 < a.qty);
    if(have.length == 0) mk("none", "（何も持ってない）", tools);
    for(let item of have) mk("row", `${item.name} x${item.qty}`, tools);
};
// #endregion カバン

function tekiou(){
    rpgC.turnD.textContent = rpgC.turn;

    for(let human of humans){
        let cam = human.cam;
        let chokkin = cam.substring(0,1);
        let div0 = rpgC.sesD[cam]
        let div = div0.querySelector(`.${cam}${human.me}`);

        let hd = human.data;
        let srca = null;
        if(cam == 'enemie'){
            srca = `enemies/${rpgC.stage}/${hd.img ?? hd.name}.png`;
        }
        if(cam == 'player'){
            srca = `charas/${hd.img}.png`;
        }

        // console.log(`${cam}${human.me}`)
        // console.log(human)
        // console.log(hd)

        // 小数やら
        let shos = ["hp", "maxhp", "atk", "def", "matk", "mdef"];
        human.hp = Math.round(human.hp);

        div.querySelector('.name').textContent = human.name;
        div.querySelector('.lv').textContent = `Lv.${human.lv}`;
        div.querySelector('.img').src = `assets/images/${srca}`;
        if(human.data.ks){
            div.querySelector('.skill .naka').style.height = `${(human.kp/human.maxkp) *100}%`;
            if(human.maxkp <= human.kp) div.classList.add("charged");
            else div.classList.remove("charged");
        }

        let [half, pinch] = [2, 4]

        let hpZ = div.querySelector('.bar0.hp');
        let [hp, maxhp] = [human.hp, human.maxhp];
        hpZ.querySelector('.text').textContent = `${hp}/${maxhp}`;
        hpZ.querySelector('.bar .inner').style.width = `${hp/maxhp*100}%`;
        if(hp < maxhp/pinch) div.classList.add("h-pinch");
        else div.classList.remove("h-pinch");
        if(hp < maxhp/half) div.classList.add("h-half");
        else div.classList.remove("h-half");

        let mpZ = div.querySelector('.mp');
        let [mp, maxmp] = [human.mp, human.maxmp]
        mpZ.querySelector('.text').textContent = `${mp}/${maxmp}`;
        mpZ.querySelector('.bar .inner').style.width = `${mp/maxmp*100}%`;
        if(mp < maxmp/pinch) div.classList.add("m-pinch");
        else div.classList.remove("m-pinch");
        if(mp < maxmp/half) div.classList.add("m-half");
        else div.classList.remove("m-half");

        // buff
        let buffD = div.querySelector('.buffs');
        buffD.innerHTML = "";
        for(let buff of human.buffs){
            let name = buff.data.img ?? buff.name;
            let buD = El("div", "buff");
             buD.dataset.description = `名前: ${buff.data.name}\n${buff.data.type}: ${buff.time}\n${buff.data.desc ?? "読めばわかるやろ"}`.trim();
            let buID = El("img");
             buID.src = `assets/images/buffs/${name}.png`;
             buD.appendChild(buID);
            
            buffD.appendChild(buD)
        }
    }   
}

rpgF.speciaLoad = () => {
    for(let chara of Charas){
        if(!chara.special) continue;
        
        if(chara.special.acts){
            for(let act of chara.special.acts){
                act.whose = chara.name;
                Acts.push(act);
            }
        }

        if(chara.special.buffs){
            for(let buff of chara.special.buffs){
                buff.whose = chara.name;
                Buffs.push(buff);
            }
        }
    }
}

function calclation(gen, code){
    if(typeof gen == "string") gen = +gen;
    if(typeof gen != "number" || isNaN(gen)) return console.error(`[calclation] ${gen}は数値ではないので計算できません`);
    // let sym = code.slice(0, 1);
    // let num = +code.slice(1);
    let sum = eval(`${gen}${code}`);
    return sum;
}


// #region 人体工場
class Human {
    constructor(cam, name = 0, data = {}) {
        if (!cam) return 0;
        this.cam = cam;
        this.name = name;
        this.id = humans.length;
        this.saved = {};

        // データの取得
        if(cam == 'player'){
            let data0 = Charas;
            this.data = copy(data0.find(a => a.name == this.name));
            if(!this.data) return 0;
        }
        else if(cam == "enemie"){
            if(!this.name){
                let arr = Enemies.filter(a => !a.no);
                let data0 = arraySelect(arr);
                this.name = data0.name;
                this.data = copy(data0);
            }
            else this.data = copy(findEnemie(this.name));
            
            if(!this.data) return 0;
        }

        // ステータスの初期化と計算
        for(let stat of Stats){
            let sName = stat.name;
            if(cam == 'player') this[sName] = this.data.stat?.[sName] ?? stat.bas;
            
            else if(cam == "enemie"){
                let base = stat.bas;
                let v = this.data[sName];
                if(!v || typeof v != 'string') v = "+0";
                
                if(v.startsWith('+') || v.startsWith('-')){
                    let num = +v.slice(1);
                    if(v.startsWith('-')) num *= -1;
                    base += num;
                }
                if (v.startsWith('=')) {
                    base = +v.slice(1);
                }
                this[sName] = base;
            }
            else return "なんで何も重い処理起動してないのにファン回っとんねん殺すぞ";
        }

        // 共通の初期化
        this.hp = this.maxhp;
        this.mp = this.maxmp;
        this.kp = 0;
        this.joutie = 1;
        this.buffs = [];
        this.me =humans.filter(a => a.cam == cam).length;

        // 個別の初期化
        if(cam == 'player'){
            this.lv = 1;
            this.exp = 0;
            this.pts = 3; //ステ振りポイント(初期3、Lvアップで+3)
            this.attr = [];
            this.equips = {};
            
            this.acts = this.data.acts ?? rpgC.shokey.acts;
            this.mags = this.data.mags ?? rpgC.shokey.mags;
            this.tool = this.data.tool ?? rpgC.shokey.tool;

            this.ex = this.data.ex;
            this.ns = this.data.ns;
            this.ps = this.data.ps;
            this.ts = this.data.ts;

            if(this.data.col){
                Style.batSt.bor = this.data.col["bor"];
                Style.batSt.back = this.data.col["back"];
                Style.batSt.aima = irohaMix(this.data.col["bor"], this.data.col["back"]);
                Style.tekiou();
            }
        }
        if(cam == "enemie"){
            this.lv = random(1, 3);
            this.attr = this.data.attr ?? [];
            this.lasts = [];
            this.equips = {};
        }

        this.makeDOM();

        this.tuikker();
    }

    makeDOM = () => {
        let sd = Stages.find(a => a.name == rpgC.stage) || { color: '#ffffff' };

        let nameD = El('div', 'name');
        nameD.style.color = irohaMix('#b2b2b2', sd.color);
        nameD.textContent = this.name;
        
        let imgD = images["systems"].error.cloneNode(true);
        imgD.classList.add("img");
        
        let baa = (code) => {
            return El('div', `${code} bar0`, [
                El('div', 'text'),
                El('div', 'bar', [El('div', 'inner')])
            ]);
        }

        let els = [
            imgD,
            El('div', 'lv'),
            nameD,
            El('div', 'bars', [
                baa('hp'),
                baa('mp')
            ]),
            El('div', 'buffs')
        ];

        if(this.data.ks){
            let backD = El('div', "naka");
             if(this.data.col) this.data.col["back"];
             else backD.style.backgroundColor = irohaMix(Style.batSt["back"], sd.color);
            let skillD = El('div', 'skill', [backD]);
             skillD.style.backgroundColor = irohaMix(Style.ki["back"], sd.color);
             if(this.data.col) skillD.style.borderColor = this.data.col["col"];
             else skillD.style.borderColor = irohaMix(Style.batSt["bor"], sd.color);
            
            skillD.addEventListener('click', async() => {
                if(await Kfire(this)) return 1;
            });
          
            els.push(skillD);
        }

        let div = El('div', `human ${this.cam}${this.me}`, els);

        this.div = div;

        let belong = rpgC.sesD[this.cam];
        if (belong) {
            belong.appendChild(div);
        }
    }

    tuikker = () => {
        humans.push(this);
    }

    death = () => {
        this.hp = 0;
        this.joutie = 0;
    }
}

const makePlayer = (name) => new Human('player', name);
const makeEnemy  = (name = 0) => new Human('enemie', name);

// #endregion

// #region 道との遭遇
rpgF.mapmake = () => {
    /*
    想定:
    [
        [0, 1, 0],
        [1, 1, 2],
        [1, 1, 2],
        [1, 1, 2],
    ]
    の形。簡単に言えばスレスパ。あれの3本線のみverって感じ
    
    ----
    
    数字たちはrpgC.Eventsに記載。a => a.idがそれ

    */

    let chose = (code = null) => {
        if(code == null) return arrayGacha(rpgC.Events, rpgC.Events.map(a => a.p));
        else return rpgC.Events.find(a => a.id == code);
    }

    let map = [];
    // let len = random(Math.max(rpgC.mapC["len"]-2, 1), rpgC.mapC["len"]+2);
    let len = rpgC.mapC["len"];
    for(let i=0; i<len; i++){
        let arr = [];
        // console.log(`[${i}]`, i-1, (i)==(len-1), (i)%rpgC.mapC["boss"]==0);
        if(i == (len-1)){ //駅
            arr.push(chose(0));
            arr.push(chose(4));
            arr.push(chose(0));
        }

        else if(i != 0 && (i) % rpgC.mapC["boss"] == 0){ //上司
            arr.push(chose(0));
            arr.push(chose(3)); //ん不可避
            arr.push(chose(0));
        }

        else{
            for(let i2=0; i2<3; i2++){
                let mono = chose();
                arr.push(mono);
            }
        }
        map.push(arr);
    }
    // console.log(map);

    rpgC.map = map;

    rpgC.mapC.now = 0;
    rpgF.mapUpdate();

}
rpgF.mapUpdate = () => {
    let div0 = rpgC.mapD.querySelector(".body");
     div0.innerHTML = "";
    let len = rpgC.mapC["len"];
    for(let i=0; i<len; i++){
        let ima = 0;
        if(rpgC.mapC.now == i) ima = 1;

        let flex = El("div", "row");
        if(ima) flex.classList.add("high");
        
        for(let i2=0; i2<3; i2++){
            let mas = rpgC.map[i][i2];
            let label = El("div", "label");
            if(mas.jpnm != "none") label.innerText = mas.jpnm;
            
            let img = images["rogues"][mas.name].cloneNode();
            if(!img) img = images["systems"]["error"].cloneNode();
            
            let div = El("div", `card`, [label, img]);
            if(mas.jpnm == "none") div.classList.add("none");
            div.addEventListener("click", async() => {
                if(!ima) return 0;
                if(mas.name == "none") return 0;

                rpgC.mapD.classList.remove("show");
                if(mas.func) await mas.func();
            })

            flex.appendChild(div);
        }
        div0.appendChild(flex);
    }
}
rpgF.mapBack = (code = 0) => {
    // code 1:進まずに戻る
    let pre = rpgC.mapC.now;
    if(code != 1) rpgC.mapC.now += 1;

    console.log(`[map] ${pre}歩 => ${rpgC.mapC.now}歩 | どんどん進みましょう`);
    rpgF.mapUpdate();
    rpgC.mapD.classList.add("show");
}

function encount(){
    // reset
    rpgC.turn = 0;
    rpgC.expPool = 0;

    let enemiesD = rpgC.sesD["enemie"];
     enemiesD.innerHTML = "";
    let playersD = rpgC.sesD["player"];
     playersD.innerHTML = "";

    humans = humans.filter(a => a.cam == "player");
    let max = 1;
    let num = random(1, max);
    for(let i=0; i<num; i++){
        makeEnemy();
    }

    let players = humans.filter(a => a.cam == "player");
    for(let unit of players){
        let div = unit.div;
        playersD.appendChild(div);
    };

    tekiou();

    turnNew()
}
rpgC.turnD.addEventListener('click', encount)
// #endregion

let context = {}; //consoleで変数見る用。正式実装の予定はない

/*
async function 昔のwuzzat(code, when, who = 0, ares = 0, data = {}){
    //code デカ関数名
    //when mae chu ato

    if(!Array.isArray(ares)) ares = [ares];
    if(!code || !when) return 0;
    
    let ske = (who, arr) => {
        if(!Array.isArray(arr)) arr = Object.values(arr ?? {});
        // [{...}, {...}]
        let id;
        if(typeof who == "object") id = who.id;
        else id = who;
        return arr.map(a => {
            a.kariId = id
            return a;
        });
    }
    let pss = Skills.filter(a => a.type == "ps" && (a.when??"chu" == when));
    let eqs0 = [...ske(who, who.equips), ...ares.flatMap(a2 => ske(a2, a2.equips))];
    let eqs = eqs0
        .flatMap(a => ske(a.kariId, findEquips(a.name, a.type)?.funks ?? []))
        .filter(a => a.type == "ps" && (a.when??"chu" == when));

    let cat0 = [...pss, ...eqs];

    let submit = (yorn) => {
        console.log(`=> ${yorn}`);
        return yorn;
    }
    
    //p: 条件。aaa/b,ss/c,a,r,dのような形式。
    // console.log(code);
    let cat = cat0.filter(a => {
        console.error(a.p);
        let res = a.p.split("/").every(li0 => {
            let li = li0.split(",");
            console.log(li);
            
            if(li[0] == "ターン数指定"){
                switch(li[1]){
                    case "<":
                        return submit(rpgC.turn < +li[2]);
                    case "=":
                        return submit(rpgC.turn == +li[2]);
                    case ">":
                        return submit(rpgC.turn > +li[2]);
                    default:
                        return submit(0);
                }
            }

            if(li[0].startsWith("who_")){
                if(!who) return submit(0);
                let part = li[0].slice(3); //who_をなくす算段
                let data = findChara(who.name);
                if(who[part] == li[1] || data[part] == li[1]) return submit(1);
                else return submit(0);
            }

            // areの場合はどうするの？ 解:どうしようね。eqsも同じ理由で詰んでる。このデカfilterをlet are of aresの中に入れる....? いいのかな、だいじょうぶかな.....
            // 一旦kariIdで堪えるわ
            
            //以下あまりもの。"name,SlashofLight"想定
            if(data[li[0]] == li[1]) return submit(1);
            else{
                if(li[0].startsWith("are_")) return submit(1);
                return submit(0);
            }
            
            //これ以下はバグだよ
            console.warn(`${li[0]}（${li.slice(1).join(",")}） 👈これ、未定義みたいですよ〜？ 一旦通しておきますね〜♪`);
            return submit(1);
        });

        return res;
    });
    
    //さあやろうか
    for(let act of cat){
        for(let are of ares){
            // are依存のやつを
            if(act.kariId && act.kariId != are.id) continue;
                
            let res = act.p.split("/").ebery(li0 => {
                let li = li0.split(",");
                if(li[0].startsWith("are_")){
                    if(!are) return submit(0);
                    let part = li[0].slice(4);
                    let data = findChara(are.name);
                    if(are[part] == li[1] || data[part] == li[1]) return submit(1);
                    else return submit(0);
                }

                // 基本は
                return submit(1);
            });
            if(!res){continue};

            console.log(`[wuzzat] ${act.name}、実行`);
            await act.func(who, are, data);
            if(are == 0) continue; //←いらんかも
        }
    }
}
*/

async function wuzzat(code, data = {}, func = 0){
    /*
    ーcode早見表

    -汎用-
    add_ing　何らかの効果を付与する直前に発動
    attack_pre　ダメージ与え準備前
    attack_ing　ダメージ与え直前
    attack_ed　 ダメージ与え後
    ↑be-が付いたら受身側。現段階ではbecodeのあとにcode発動

    -バフ用-
    fanfare　この効果が付与された時に発動
    lastword　この効果が解消された時に発動
    be-add_ed　「この効果以外のバフ」が付与された時に発動

    */
    
    if(typeof code != "string") return console.error("codeが文字じゃないって何？→", code), 0; 
    if(!code) return 0;

    let becode = `be-${code}`;
    let setlist = []; //セトリ

    // console.error(data["who"]);
    // console.error(data["are"]);

    // された人
    if(data["are"]){
        if(data["are"].data?.ps && hask(data["are"].data.ps.efs, becode)){
            let osu = data["are"].data.ps.efs[becode];
            if(!osu.jun) osu.jun = 30;
            setlist.push(osu);
        }
        for(let buff of data["are"].buffs){
            if(code == "turn_end" && buff.data.type == "turn") buff.add(-1, data);

            if(!buff.data.efs) continue;
            
            if(hask(buff.data.efs, becode)){
                let osu = copy(buff.data.efs[becode]);
                if(!osu.jun) osu.jun = 30;
                osu.buff = buff;
                setlist.push(osu);
            }
        }
    }

    // した人
    if(data["who"]){
        if(data["who"].data?.ps && hask(data["who"].data.ps.efs, code)){
            let osu = data["who"].data.ps.efs[code];
            if(!osu.jun) osu.jun = 70;
            setlist.push(osu);
        }
        for(let buff of data["who"].buffs){
            if(code == "turn_end" && buff.data.type == "turn") buff.add(-1, data);

            if(!buff.data.efs) continue;

            if(hask(buff.data.efs, code)){
                let osu = copy(buff.data.efs[code]);
                if(!osu.jun) osu.jun = 70;
                osu.buff = buff;
                setlist.push(osu);
            }
        }
    }

    setlist.sort((a, b) => a.jun - b.jun);

    // ライブ会場
    for(let osu of setlist){
        let res = await osu.func(data["who"], data["are"], data, osu.buff ?? 0);
        if(func(res)) return 1;
    }
}

// #region 攻撃！（自分以外のプレイヤー全員はカードはカードを1枚引く）（無関係）
async function attack(who, ares, voi, tri, aim, data = {}){
    console.log(`[attack] ${who.name}の攻撃！ ${voi}%[${tri}] (命中率:${aim}%)`)
     if((voi != 0 && !voi) || !tri || (aim != 0 && !aim)) return console.error("要素が足りないです");
    if(!Array.isArray(ares)) ares = [ares];

    data["tri"] = tri; //そういえば
    let matchTri = (a, b) => {
        let [arrA, arrB] = [a, b];
        if(!Array.isArray(a)) arrA = [a];
        if(!Array.isArray(b)) arrB = [b];
        
        if(arrA.includes("all") || arrB.includes("all")) return 1;
        
        return arrA.some(element => arrB.includes(element)); //someです！everyの塩基対
    }

    for(let are of ares){
        console.log(`[attack] ${who.name} => ${are.name}`);

        data["are"] = are;
        
        let atker = copy(who); //atk+add * power + wepatk
         atker["pow"] = 0;
        let defer = copy(are); //def * shell + cut + shldef
         defer["she"] = 100;

        // attack_pre
        data["who"] = atker;
        data["are"] = defer;
        if(await wuzzat("attack_pre", data, (res) => {
            tekiou();
            if(res == 1) return 1;
        })) return 1;

        // 攻撃側の aim と 防御側の dod を加味して最終命中率をだす
        let atare = (aim+who.aim) - are.dod;
        if(!hit(atare)){
            console.log(`[attack] ${who.name}の攻撃は外れた！(最終命中率: ${atare}%)`);
            tobiText(are.div, "miss", {back: "#b2b2b2"});
            await delay(500);
            continue;
        }
        else if(atare < 30) console.log(`命中..ぇ？？命中率:${atare}%だかんね？？？？`)
        
        let wepatk = 0, shldef = 0;
        let weaponD = rpgF.equipData(atker, "weapon");
         let shieldD = rpgF.equipData(defer, "shield");
        if(matchTri(tri, weaponD.tri)) wepatk = weaponD.atk;
        if(matchTri(tri, shieldD.tri)) shldef = shieldD.def;
        // console.log(wepatk, shldef)


        //装備品による武器攻撃力・盾守備力の計算、その他効果も
        const nisha = {atker, defer};
        let eqlist = ["ear", "neck", "tank"];
        for(let whi0 of Object.keys(nisha)){
            let whi = nisha[whi0];
            for(let type of eqlist){
                let data = rpgF.equipData(whi, type);
                
                if(matchTri(tri, data.tri)){
                    wepatk += data.atk;
                    if(data.atk != 0) console.log(`${data.atk}増加`);
                }
                if(matchTri(tri, data.tri)){
                    shldef += data.def;
                    if(data.def != 0) console.log(`${data.def}増加`);
                }
            } 
        }

        //enum tri: "ph" | "mg" | "cn"
        let atk0, def0;
        switch(tri){
        case "ph":
            //物理
            atk0 = atker["atk"];
            def0 = defer["def"];
            break;
        case "mg":
            //魔法
            atk0 = atker["matk"];
            def0 = defer["mdef"];
            break;
        case "cn":
            //間接
            atk0 = 0; //...武器依存すぎないか？という理由での0
            def0 = 0;
            break;
        }
        
        //仮攻撃力・仮防御力の計算
        let atk = (atk0 + wepatk);
         if(tri != "cn") atker["pow"] += voi;
         else atk += voi, atker["pow"] = 100; //固定だったのかな？という。
        if(atk < 0) atk = 0; //流石に回復は意味わからん
        
        let def = (def0 + shldef);
         if(def < 0) def = 0; //流石に攻撃力強化は意味わからん
        console.log(`[attack] 仮攻撃力: ${atk}{${wepatk}} | 仮防御力: ${def}{${shldef}}`);
         
        //攻撃倍率の計算
        atk *= (+atker["pow"]/100);
        console.log(`[attack] 攻撃倍率: ${atker["pow"]}% -> ${atk}`);
        def *= (+defer["she"]/100);
        console.log(`[attack] 防御倍率: ${defer["she"]}% -> ${def}`);

        // 会心 | atker.crla -defer.crrs +dataのなんか（会心:）（会心固:） | hitで判定
        let cranus = atker.crla -defer.crrs;
        jump:{
            if(data["会心確定"]){
                console.log(`[attack] 「会心確定」発動！どうあがいても！`);
                cranus = 100;
                break jump;
            }

            if(data["会心固"]){
                let atai = +data["会心固"];
                console.log(`[attack] 「会心固」発動！会心率が強制的に "${atai}" になりました！`);
                cranus = atai;
                break jump;
            }

            if(data["会心"]){
                let atai = +data["会心固"];
                console.log(`[attack] 「会心」発動！会心率に以下の値を追加: ${atai}`);
                cranus += +atai;
                break jump;
            }
        }
        if(hit(cranus)){
            console.log(`[attack] 会心の一撃発生！dmgが${atker.crdm}%になりました！ (最終会心率: ${cranus})`);
            data["会心発生"] = true;
            atk *= (+atker.crdm/100);
            // 防御無視はなくしました。
        }

        // さあ
        let dmg = Math.ceil(Math.max(atk-def , 1));

        data["dmg"] = dmg;
        
        console.log(`[attack] ${who.name}(${atk}) => ${are.name}(${def}) | dmg:${dmg}`);

        // attack_ing
        data["who"] = who;
        data["are"] = are;
        if(await wuzzat("attack_ing", data, (res) => {
            tekiou();
            if(res == 1) return 1;
            if(typeof res == "string" && res.startsWith("dmg変更:")){
                dmg = +res.slice(6);
                data["dmg"] = dmg;
            }
        })) return 1;
        dmg = data["dmg"];
        
        
        if(await damage(who, are, dmg, tri)) return 1;

        let kpadd = rpgC.kps["attack_ed"];
        if(data["基礎kp増加"]) kpadd += data["基礎kp増加"];
        await kpAdd(who, kpadd);
        await kpAdd(are, rpgC.kps["be-attack_ed"]);

        // atatck_ed
        data["who"] = who;
        data["are"] = are;
        if(await wuzzat("attack_ed", data, (res) => {
            tekiou();
            if(res == 1) return 1;
        })) return 1;
        
        // kpの増加
        who.kp += kpadd;

        tekiou();

        // 大丈夫そうなら次の標的へ
    }
}
async function heal(who, ares, val0, data = {}){
    console.log(`[heal] ${who.name}の回復！ | ${val0}`);
    
    if(typeof val0 != "number" && !val0.endsWith("%")) return console.error(`[heal] valに ${val0} という文字列が謎に使われてます`);
    
    if(!Array.isArray(ares)) ares = [];
    for(let are of ares){
        console.log(`[heal] ${who.name} => ${are.name} | val: ${val0}`);
        let val = val0;
        
        if(typeof val == "string" && val.endsWith("%")){
            val = val.slice(0, -1); //最後の1文字を切り取る？
            if(+val){
                val = +val;
                let kiju = "maxhp";
                if(data["%"]) kiju = data["%"].slice(2);
                
                if(kiju == "maxhp") val = are[kiju] * (val/100);
                else val = who[kiju] * (val/100);
            }
            else console.error(`[heal] valに不明な文字列 ${val}% が用いられました。いやどないどない`);
        }
        
        let atker = copy(who);
        let defer = copy(are);
        
        if(data["腐乱"]) val *= -1;

        if(await damage(who, are, -val, "hl", data)) return 1;
    }
}
async function damage(who, are, dmg, tri, data={}){
    let naguru = (dmg) => {
        if(dmg < 0) return dmg; //回復はそのまま返す
        if(0 < are.barrier){
            let bar = are.barrier;
            if(dmg <= bar){
                are.barrier -= dmg;
                return 0;
            }
            else{
                are.barrier = 0;
                return dmg - bar;
            }
        }
        return dmg;
    }
    let back = "#2b2b2b", mode = "kiki";
    jump:{
        switch(tri){
            case "ph": back = "#2b2b2b"; break;
            case "mg": back = "#edb7ff"; break;
            case "cn": back = "#bb5757"; break;
            case "hl": back = "#dfffc4"; mode = "booba"; break;
        }

        if(!data["発生"]) break jump;

        if(data["会心発生"]){
            kirameki(are.div);
            back = "#ffeb86";
        }
    }

    // 一旦雑に
    dmg = Math.ceil(dmg);tobiText(are.div, dmg, {back, mode});
    
    let atae = dmg;
    are.hp -= naguru(atae);
     if(are.hp < 0) are.hp = 0;
    tekiou();

    await delay(500); //死を表してからの
    jump:{
        if(0 < are.hp) break jump;

        if(data["寸々"]){ //最初はedgeにしようとしたけど...日本語で良くね理論を忘れていたのでパペットにしました
            are.hp = 1;
            tekiou();

            // await logText("んっ......♡♡"); // ←確信犯すぎる
            await logText(`${are.name}「あぶね死にかけたわ」`); // ←平和！！
            break jump;
        }

        if(data["復活"]){
            are.hp = are.maxhp*0.5;
            tekiou();

            await logText(`${are.name}「ありがとジャンヌ」`); //ジャンヌ、#コンパスでHSを使うと味方が一回復活できる的なやつ
            break jump;
        }

        // これ以下は"死"です
        if(await dead(who, are, data)) return 1;
        return 0;
    }

    return 0;
}

// リンク
// sm45970682 | sm43363556

async function dead(who, are){
    if(!are.joutie) return 0;
    are.joutie = 0;
    if(are.cam == "enemie") rpgC.expPool = (rpgC.expPool ?? 0) + 8 + are.lv * 4;

    let cam = who.cam;
    if(who == are) cam = fl(cam, ["player", "enemie"]);

    let tcam = are.cam;
    let tes = cm(tcam);
    let res = tes.every(a => !a.joutie); //joutie:: 0:死 1:生 2↑:？？
    if(res) return await win(cam);
    
    // ここは何？

    return 0;
}
async function win(cam){
    await logText(`${cam}陣営の勝ち！`);
    await delay(500);

    if(cam == "enemie"){
        await logText(`こうして ${cm().data.jpnm}たちの ぼうけんは おわった...`);
        await logText("タイトルに もどります。");
        mainF.move("home");

        homC.started = 0;
    }
    if(cam == "player"){
        let pool = rpgC.expPool ?? 0;
        rpgC.expPool = 0;
        if(0 < pool){
            for(let p of cm("player")){
                let ups = rpgF.gainExp(p, pool);
                await logText(`${p.data.jpnm ?? p.name} は ${pool} exp を手に入れた！`);
                if(0 < ups) await logText(`Lv.${p.lv} になった！ ステ振りポイント +${ups * 3}（カバンから振れるよ）`);
            }
        }
        rpgF.mapBack();
    }
    return 1;
}
// #endregion


// #region buffとか

class Buff{
    constructor(name, num){
        if(!name || !num || typeof num != "number") return null;
        
        let data0 = findBuff(name);
        
        this.name = name;
        this.time = num;
        this.data = data0;
        this.saved = {}; //保存エリア
    }
    push = async(who, are) => {
        if(!are) return 0;
        this.who = who.id;
        this.are = are.id ?? who.id;
        are.buffs.push(this);

        if(this.data.efs["fanfare"]){
            if(await this.data.efs["fanfare"].func(who, are, {}, this)) return 1;
        }

        tekiou();
    }
    
    add = async(num = 1, data = {}) => {
        this.time = Math.max(this.time+num, 0);

        // console.log(`[buff] ${cm(0, 0, this.are).name} の ${this.name} を ${num} 減らし、 ${this.time} にしたよ。 this.time <= 0 は ${this.time <= 0} です！`);
        if(this.time <= 0) await this.vanish(data);
        tekiou();
    }
    
    vanish = async(data = {}) => {
        let are = cm(0, 0, this.are);

        let index = are.buffs.indexOf(this);
        if(index != -1){
            are.buffs.splice(index, 1);
        }

        if(this.data.efs["lastword"]){
            if(await this.data.efs["lastword"].func(cm(0, 0, this.who), are, {}, this)) return 1;
        }

        tekiou();
    }
}
function buffHas(who, name){
    let data = findBuff(name);
    let buff = who.buffs.find(a => a.name == name);
    if(!buff) return 0;

    return buff;
}
function buffHeraso(who, name, becauseof){
    let buff = buffHas(who, name);
    if(!buff) return 0;

    let data = findBuff(name);
    if(!data) return 0;

    if(data.stack == becauseof){
        let hera = data.hera; //numberなことが多いが、"=0"なこともある
        if(buffDec(who, name, hera)) return 1;
    }
    
    return 0;
}

async function buffAdd(who, ares, name, num){
    if(!Array.isArray(ares)) ares = [ares];
    for(let are of ares){
        console.log(`[buffAdd] ${who.name ?? "不明"} => ${are.name} | 「${name}」を ${num}`);
        let data = findBuff(name);
        if(!data) return;

        let already = buffHas(are, name);
        if(already && data.type == "stack"){
            already.add(num);
            continue;
        }

        let buff = new Buff(name, num);
        await buff.push(who, are);
    }

    return 0;
}
function buffDec(who, ares, name, num){
    if(!Array.isArray(ares)) ares = [ares];
    for(let are of ares){
        if(num == "=0") return buffRem(who, name); //基本は数字
        if(typeof num == "string") num = +num.slice(1); //先頭の=を消す
        if(!num) return 0;
        console.log(`[buffDec] ${who.name}のbuff[${name}]を${num}stack減らす`);
        
        let buff = buffHas(who, name);
        if(!buff) return 0;
        buff.stack -= num;
        if(buff.stack <= 0) return buffRem(who, name);
        tekiou();
    }
    
    return 1;
}
function buffRem(who, name){
    console.log(`[buffRem] ${who.name}のbuff[${name}]を解消します`);

    return 1;
}
function buffCalc(who, arr){
    for(let buff of who.buffs){
        let data = findBuff(buff.name);
        
        for(let [k, v] of Object.entries(buff.value)){
            if(arr.includes(k)) who[k] += v;
        }
    }
}


// #endregion

// #region ターゲティング

function cm(cam = '指定なし', me = '指定なし', id = "不明"){
    // いのいちに
    if(id != "不明") return humans.find(a => a.id == id);

    if(cam == '指定なし' && me == '指定なし') return humans.find(a => a.cam == 'player' && a.me == 0);
    
    if(me == '指定なし') return humans.filter(a => a.cam == cam);
    
    let who = humans.find(a => a.cam == cam && a.me == me);
    if(!who) return 0;
    
    return who;
}
function selectSyudou(code = 1){
    //1:通常(1人) 2:選んだところと左右 3:選んだところと左右2人ずつ 4:選んだ陣営全員 5:全員
    return new Promise((resolve) => {
        let color = '#fff450';
        let pcolor= '#f7f7f7';

        let arrs = [
            ...humans.filter(a => a.cam == 'player').map(a => `player${a.me}`),
            ...humans.filter(a => a.cam == 'enemie').map(a => `enemie${a.me}`),
        ];

        let target = [];
        function handleClick(event){
            let div = event.target;

            // ↓ 天才です   天 天 天才
            while(!div.classList.contains('human')) div = div.parentElement;
            let lis = div.classList;

            let tcam = lis[1].substring(0, 6); //前半7文字(player / enemies)
            let tme = +lis[1].substring(6); //数字。数字です。
            // console.log(tcam, tme);

            arrs.forEach(a => {
                // console.log(a)
                // let div0 = rpgC[`${a.substring(0, 1)}D`];
                let div0 = rpgC.sesD[a.substring(0, 6)];
                let div = div0.querySelector(`.${a}`);
                
                div.removeEventListener('click', handleClick);
                div.classList.remove('sl')
            });

            target = [
                tme,
                tcam
            ]

            // console.log(target);

            if(code == 2){ //拡散-3
                let zin = humans.filter(a => a.cam == tcam && a.joutie);
                let pnum = (zin[tme-1]?.joutie??0) ? tme - 1 : null;
                let nnum = (zin[tme+1]?.joutie??0) ? tme + 1 : null;
                
                let cn = 1;
                if(pnum) cn += 1;
                if(nnum) cn += 1;
                
                let cams = Array(cn).fill(tcam);
                
                target = [
                    [tme-1,tme,tme+1],
                    cams
                ];
            }
            if(code == 3){// 拡散-5
                let zin = humans.filter(a => a.cam == tcam && a.joutie);
                let p2num = (zin[tme-2]?.joutie??0 == 1) ? tme - 2 : null;
                let pnum = (zin[tme-1]?.joutie??0 == 1) ? tme - 1 : null;
                let nnum = (zin[tme+1]?.joutie??0 == 1) ? tme + 1 : null;
                let n2num = (zin[tme+2]?.joutie??0 == 1) ? tme + 2 : null;
                
                let cn = 1;
                if(pnum) cn += 1;
                if(p2num) cn += 1;
                if(nnum) cn += 1;
                if(n2num) cn += 1;
                
                let cams = Array(cn).fill(tcam);
                
                target = [
                    [tme-2,tme-1,tme,tme+1,tme+2],
                    cams
                ];
            }
            if(code == 4){ //相手陣営全員
                let nums = cm(tcam).filter(a => a.cam == tcam && a.joutie);
                let cams = Array(nums.length).fill(tcam); //fillは全ての値を同じ値にするやつ。同数にするために使用されがち
                target = [
                    nums,
                    cams
                ];
            }
            if(code == 5){ //全員
                let tnums = cm(tcam).filter(a => a.joutie);
                let gyaku = fl(tcam, ['player','enemie']);
                let nums = cm(gyaku).filter(a => a.joutie);

                let awase = [...tnums, ...nums];
                
                // let cn = tnums.length + nums.length;

                let cams = [...Array(tnums.length).fill(tcam), ...Array(nums.length).fill(gyaku)];

                target = [
                    awase,
                    cams
                ];
            }

            // console.log(target);

            let cs = target[1];
             if(typeof cs == 'string') cs = [cs]
            let ns = target[0];
             if(typeof ns == 'string' || typeof ns == 'number') ns = [ns]
            // console.log(cs, ns)
            let whoes = [];
            for(let i = 0; i < cs.length; i++){
                let c = cs[i];
                let n = ns[i];
                console.log(`humans[${c}][${n}]を狙います！`);
                let cn = cm(c, n);
                // console.log(cn);
                whoes.push(cn);
            }

            // console.log(whoes);

            resolve(whoes);
        }

        arrs.forEach(a => {
            let div = document.querySelector(`.${a}`);
            div.addEventListener('click', handleClick);
            div.classList.add('sl')
        });
    });
}
//受動的な選択
function selectJodou(who, tar = "are", stat = "hp", hl = "low", spread = 1, data = {}){
    let cam = who.cam;
    if(tar == "who") tar = cam;
    if(tar == "are") tar = fl(cam, ['player', 'enemie']);

    console.log(`[selectJodou] ${cam}${who.me} => ${tar}の${stat}順で${hl}なやつ！ (spread: ${spread})`)
    if(spread != 0 && spread % 2 == 0) return console.error('エラー発生 エラー発生 rangeに偶数を発見しました rangeに偶数を発見しました');

    /*
    who: それを実行した者
    tar: 標的軍団。基本whoかareで、whoなら自軍、areなら相手軍。players/enemiesも可。allで全体も可。
    stat: どのステータスで選ぶか。hpとかatkとか。
    hl: [high/low/cen/random]のどれかで、statの高い方を選ぶか低い方を選ぶか自分の正面を選ぶかランダムで選ぶか。
    spread: 1ならその一体だけ、3なら両隣も(いるなら)対象にする。5なら両隣2体も(いるなら)対象にする。2,4は存在しないぜ。0は何？全体？

    spreadを0にするならば、stat,hlは0にして省略してもおk
    つまり「敵全体」を表すならば selectJodou(who, 'are', 0, 0, 0); 無駄になげぇ まあいいけれども
    一応0の場合の処理もおいてはおきますけどね 私は優しいので
    */

    let list0 = null;
    if(tar != 'all') list0 = cm(tar);
    else list0 = [...cm('player'), ...cm('enemie')];
    let list = list0.filter(c => c.joutie); //not ソート
     if(list.length == 0) return console.error(`errored! ${tar} is inai desu war!!`);

    if(spread == 0) return list; //0は全体、そう決めたのです

    let listed;
    if(stat != 0) listed = copy(list).sort((a, b) => a[stat] - b[stat]); //ソートされたってことでed。sortは元の子を破壊するらしい
    else listed = copy(list); //statが指定なければそのまま順

    // console.log(list);
    

    let zero;
    if(hl == 'low') zero = listed[0];
    if(hl == 'high') zero = listed[listed.length - 1];
    if(hl == 'random' || hl == 0) zero = arraySelect(listed);
    if(hl == 'cen'){
        let whol = cm(who.cam).filter(c => c.joutie);
        let whoi = whol.findIndex(c => c.me == who.me); //whoiが-1はまずありえん
        zero = list[whoi]; //これは正面に無いと失敗。拡散でも同じく。
    }
    if(!zero) return console.error('errored! な、なんかzeroが無かったッス！これはバグの発生ッス！');

    let tme = zero.me;
    let i = list.findIndex(c => c.me == tme);
    let range = (spread-1)/2;
     if(range < 0) range = 0;
    
    let ares = [];
    for(let i2 = i-range; i2 <= i+range; i2++){
        let are = list[i2];
        if(are) ares.push(are);
    }

    return ares; // [{...},{...},{...}]
}
// #endregion

rpgF.acts = async(who, i) => {
    // who.acts[i]を実行するやつ

    let data = {};

    let name = who.acts[i];
    let act = findActs(name);
     if(!act) return console.error(`${who.name}のacts[${i}]、${name}はガチ・存在しないらしいっす`);

    let needmp = act.mp ?? 0;
    if(who.mp < needmp) return tobiText(who.div, "mp is not enough");

    data["名称_行動"] = "Acts";
    data["名称_技名"] = name;

    selects(0); //y4t4歌うますぎてわろてる 全員なのやばい
    
    who.mp -= needmp;
    if(await act.func(who, data)) return 1;
    
    // なければ
    turnEnd(who);
    return 0;
}
rpgF.mags = async(who, i) => {
    let name = who.mags[i];
    let mag = findMags(name);
     if(!mag) return console.error(`${who.name}のmags[${i}]、${name}はガチ・存在しないらしいっす`);
    
    let needmp = mag.mp ?? 0;
    if(who.mp < needmp) return tobiText(who.div, "しかしmpが足りない！");
    
    selects(0);
    
    who.mp -= needmp;
    tekiou();
    if(await mag.func(who)) return 1;
    
    // なければ
    turnEnd(who);
    return 0;
}
rpgF.tool = async(who, i) => {
    let name = who.tool[i];
    let tool = findTool(name);
     if(!tool) return console.error(`${who.name}のtool[${i}]、${name}はガチ・存在しないらしいっす`);

    // if(!has.some(a => a.key == `tool:${name}`)) //持ってないということはあり得ないんだよな
    let have = has.find(a => a.key == `tool:${name}`);
    if(!have || have.qty <= 0) return tobiText(who.div, `もうないです`);

    selects(0, {tool: 1});
    if(await tool.func(who)) return 1;
    rpgF.hasDec(`tool:${name}`);

    // なければ
    turnEnd(who);
    return 0;
}
async function runaway(){
    // selects(0);

    logText("未実装");
}
// #region Kスキル --のちのちこれより深いものが見つかる可能性があるから（作る予定はない）--
async function kpAdd(who, num){
    if(typeof num == "string") num = +num;
    if(!num) return 0;
    
    who.kp = Math.min(who.kp+num, who.maxkp);
    if(who.kp < 0) who.kp = 0;
    
    tekiou();
}
async function Kfire(who){
    if(!who.data.ks) return console.error(`${who.name}のKスキルは存在しないらしいっす(???????)`);
    if(who.kp < who.maxkp) return tobiText(who.div, "kp is not enough");
    who.kp = 0;
    tekiou();

    if(await who.data.ks.func(who)) return 1;

    return 0;
}
// 一旦割り込みは無し。ターン中に発動して、ターン消費なしっていうふうに。敵はなし
// #endregion
// #region turnとかbarとかactedとか
function selects(arr = [], idios = {}) {
    if(arr == 0){
        selects([
            ["", 0],
            ["", 0],
            ["", 0],
            ["", 0]
        ])
        return;
    }

    let bts = rpgC.bts;
    for(let k=0; k<4; k++) {
        let youso = arr[k];
        bts[k].innerText = youso[0];
        if(idios["tool"]){
            let have = has.find(a => a.key == `tool:${youso[0]}`);
            bts[k].innerText = `${youso[0]}(x${have?.qty??0})`;
        }
         let wid = bts[k].offsetWidth;
         let nag = (wid/youso[0].length) *0.8
         bts[k].style.fontSize = `${Math.min(nag, 23)}px`;
        bts[k].func = youso[1];

        if(!bts[k].seted){
            bts[k].addEventListener("click", (e) => {
                if (typeof e.currentTarget.func == "function") {
                    e.currentTarget.func();
                }
            });
            bts[k].seted = 1;
        }
    }
}

async function turnPlayer(who){
    // console.log(who);
    const makeMenu = (type) => [ //who.acts[0].data.jpnm
        ...[0,1,2].map(i => [who[type][i] ?? "（空）", () => { if(who[type][i]) rpgF[type](who, i); }]),
        ["back", () => turnPlayer(who)]
    ];

    selects([
        ["acts", () => selects(makeMenu("acts"))],
        ["mags", () => selects(makeMenu("mags"))],
        ["tool", () => selects(makeMenu("tool"))],
        ["away", runaway]
    ]);
}


async function turnEnemy(who){
    let data = who.data;

    let are;
    if(data){
        let act = enemySelectAction(who);
		let res = await act.func(who);
        if(res == 1) return 1;
		are = res.are;
    }
	else{
		// ↓基本的なfuncの中身。さて
        await logText(`${who.name}は何かで攻撃した！`)
        are = selectJodou(who);
        if(await attack(who, are, 80, 'ph', 100)) return 1;
    }

    turnEnd(who, are);
}
function enemySelectAction(who){
    let data = Enemies.find(a => a.name == who.name);
    let acts = [];
    let pros = [];

    if(who.lasts.length != 0){
        //直前にreを実行していたならば、対応するabを確定実行するやつ
        who.lasts.forEach(last => {
            data.acts.forEach(a => {
                let props = a.prop ?? [];
                props.filter(b => b.startsWith('ab') && b.endsWith(last)).forEach(b => {
                    console.log(`ノア「re${last}が記録されていますので、ab${last}である${a.name}を実行しますね♪」`)
                    acts.push(a);
                    pros.push(a.p);
                });
            })
        })
        who.lasts = [];
    }
	else{
        data.acts.forEach(a => {
            acts.push(a);
            pros.push(a.p);
        })
    }
    // console.log(acts);
    // console.log(pros);

    //reをするとlastを記録
    let act = arrayGacha(acts, pros);
    // console.log(act);
    console.log(`act: 「${act.name}」(${act.p}%)`);
    let props = act.prop ?? [];
    props.forEach(p => {
        if(p.startsWith('re')){ // reInvisi
            let item = p.slice(2);
            console.log(`ノア「${item}を記録しました」`);
            who.lasts.push(item);
        }
    })

    return act;
}

async function turnNext(who){
    // やりたいこと: dotダメージの処理, その後playerかenemieかでswitchで行動を促す

    who.div.classList.add("showtime");

    let data = {};
    
    // turn_start
    const hanyo = (res) => {
        tekiou();
        if(res == 1) return 1;
        if(res == "行動不可"){
            canceled = 1;
            data["内定:行動不可"] = 1;
        }
    }

    let canceled = 0;
    data["who"] = who;
    if(await wuzzat("turn_start", data, hanyo)) return 1;
    if(who.hp <= 0) return dead(0, who);

    // ns
    if(who.data.ns && who.data.ns.type == "turn"){
        let ns = who.data.ns;
        if(rpgC.turn % ns.time == 0){
            let res = await ns.func(who);
            if(hanyo(res)) return 1;
        }
    }

    if(canceled) return turnBye(who);

    console.log(`(${rpgC.turn}) 現在、[${who.cam}]${who.name}さんのターンです！`);

    switch(who.cam){
        case 'player':
            turnPlayer(who);
            break;
        case 'enemie':
            turnEnemy(who);
            break;
    }
}

async function turnEnd(who, ares, data = {}){
    // やりたいこと: luck系の"再行動"の判定, dotダメージの処理

    // turn_end
    let exTurn = 0;
    data["who"] = who;
    data["are"] = ares;
    if(await wuzzat("turn_end", data, (res) => {
        tekiou();
        if(res == 1) return 1;
        if(res == "もう1度だ"){
            exTurn = 1;
            data["内定:もう1度だ"] = 1;
        }
    })) return 1;

    if(who.hp <= 0) return;
    if(exTurn){
        if(who.cam == "player") turnPlayer(who);
        else turnEnemy(who);
        return;
    }

    turnBye(who);
}

function turnBye(who){
    // やりたいこと: もしbar最後の行動だったならturnNewを実行
    who.div.classList.remove("showtime");
    
    rpgC.acted += 1;

    // console.log(`[turnBye] (len) ${rpgC.actbar.length}  <=  ${rpgC.acted} (acted) | ${rpgC.actbar.length <= rpgC.acted}`)
    if(rpgC.actbar.length <= rpgC.acted){
        turnNew();
    } else {
        // まだ残ってるなら、次の人のターンを開始
        let next = rpgC.actbar[rpgC.acted];
        turnNext(cm(0, 0, next));
    }
}

function turnNew(code = 0){
    // やりたいこと: barを再建, 0番の行動開始
    rpgC.turn += 1;
    tekiou();

    // 前作のソート処理をそのまま持ってきたよ
    let combined = humans.filter(a => a.joutie && a.hp > 0)
    .sort((a, b) => {
        if(b.spd == a.spd){
            if(a.cam == b.cam){
                return a.me - b.me;
            }
            return a.cam == 'player' ? -1 : 1;
        }
        return b.spd - a.spd;
    });

    combined = combined.map(a => a.id);    
    rpgC.actbar = combined;
    rpgC.acted = 0;

    // 新しいターンの、最初の奴の行動を開始
    if(rpgC.actbar.length > 0){
        let who = cm(0, 0, rpgC.actbar[0]);
        turnNext(who);
    }
}

// #endregion

// はい戦闘部分終わり


// #region 以下お店
rpgC.shoD = rpgD.querySelector(".shop");
rpgC.shoC = {
    Ds:{
        seller: rpgC.shoD.querySelector(".seller"),
         stand: rpgC.shoD.querySelector(".seller .stand"),
         dialog: rpgC.shoD.querySelector(".seller .dialog"),
        grid: rpgC.shoD.querySelector(".grid"),
        reload: rpgC.shoD.querySelector(".bt.reload"),
        return: rpgC.shoD.querySelector(".bt.return"),
    },
    num:8,
    need: 10,
     needBy: (a) => a*2, //計算
    items: [],
    genre: "null", //ジャンル

    seller:{
        dias:{}
    }
}
rpgC.shoF = {};

rpgC.shoF.log = (text) => {
    rpgC.shoC.Ds.dialog.innerText = text;
}
rpgC.shoF.serif = (type) => {
    // type: greet / touch / thank / money
    let genre = rpgC.shoC.genre;
    let seller = Shop.sellers.find(a => a.genre == genre) ?? Shop.sellers[0];
    if(!seller) return 0;
    let arr = seller.dialogues[type];
    if(!arr || !arr.length) return 0;
    if(!rpgC.shoC.seller.dias[type]) rpgC.shoC.seller.dias[type] = 0;
    let n = Math.min(rpgC.shoC.seller.dias[type], arr.length - 1);
    rpgC.shoF.log(arr[n]);
    rpgC.shoC.seller.dias[type] += 1;
}

rpgC.shoF.tekiou = () => {
    let rimi = rpgC.shoC.Ds["reload"].querySelector(".num");
    rimi.textContent = `Ɍ${rpgC.shoC.need}`;
}
rpgC.shoF.reload = (code = 0) => {
    if(code == 1){
        // これは「ボタンを押されたとき」のリロード。つまり補充
        if(rimi < rpgC.shoC.need){
            rpgC.shoF.serif("money");
            return 0;
        }
        rimiF.dec(rpgC.shoC.need);

        rpgC.shoC.need = rpgC.shoC.needBy(rpgC.shoC.need); //増やす
        rpgC.shoF.tekiou();
    }

    rpgC.shoC.Ds.grid.innerHTML = "";
    rpgC.shoC.items.length = 0;

    let genre = rpgC.shoC.genre;
    let list0; //非破壊しかしないという誓約をここに
    switch(genre){
        case "weapon":
            list0 = Equips.filter(a => !a.no && a.type == "weapon");
            break;
        case "shield":
            list0 = Equips.filter(a => !a.no && a.type == "shield");
            break;
        case "ear":
            list0 = Equips.filter(a => !a.no && a.type == "ear");
            break;
        case "neck":
            list0 = Equips.filter(a => !a.no && a.type == "neck");
            break;
        case "tank":
            list0 = Equips.filter(a => !a.no && a.type == "tank");
            break;
        
        case "tool":
            list0 = Tools.filter(a => !a.no);
            break;

        case "null":
        default:
            list0 = [...Equips.filter(a => !a.no), ...Tools.filter(a => !a.no)]; //闇鍋すぎる
    }

    let list = arrayShuffle(copy(list0));
    console.log(list.slice(0, rpgC.shoC.num));
    
    for(let i=0; i<rpgC.shoC.num; i++){
        let item;
        if(list[0]) item = list.shift();
        else item = {name: "null", price: 0};
        console.log(item);
        
        let img;
        if(images["icons"] && images["icons"][item.name]) img = images["icons"][item.name].cloneNode(); //←iconを全て作りたくはないので、いずれ炎属性の剣〜とか、そういうアイコンでまとめたいの ...item規格化するか......
        else img = images["systems"]["error"].cloneNode();

        let name = El("div", "name");
         name.textContent = item.name;
        let price = El("div", "price");
         price.textContent = `Ɍ${item.price}`;
        let column = El("div", "column", [name, price]); //column

        let div = El("div", "item", [img, column]); //row
        div.dataset.i = i;
        div.addEventListener("click", () => rpgC.shoF.buy(div, item));
        
        rpgC.shoC.items.push(item);
        rpgC.shoC.Ds.grid.appendChild(div);
    }
    return false;
}
rpgC.shoC.Ds["reload"].addEventListener("click", () => rpgC.shoF.reload(1));

rpgC.shoF.change = (genre) => {
    rpgC.shoC.genre = genre;
    rpgC.shoF.reload();
    return false;
}
rpgC.shoF.buy = (div, item) => {
    if(!item) return 0;
    if(div.classList.contains("bought")) return 0;
    if(item.name == "null") return 0;
    if(rimi < item.price){
        rpgC.shoF.serif("money");
        return 0;
    }

    let genre = rpgC.shoC.genre;
    let key = `${genre}:${item.name}`;
    if(genre != "tool") key = `equip:${genre}:${item.name}`;

    //purchase
    rpgC.shoF.serif("thank");
    rimiF.dec(item.price);
    rpgF.hasAdd(key);
    div.classList.add("bought"); //pp

    return false;
}

rpgC.shoF.enter = () => {
    rpgC.shoD.classList.add("on");
    rpgC.shoF.reload();
    rpgC.shoF.serif("greet");
}
rpgC.shoF.leave = () => {
    if(!rpgC.shoD.classList.contains("on")) return 0;
    rpgC.shoD.classList.remove("on");
    rpgF.mapBack(); // 戦闘勝利時と同じく、1マス進んでマップ表示に戻る
}
rpgC.shoC.Ds["return"].addEventListener("click", rpgC.shoF.leave);
// #endregion


// #region 以下出来事
rpgC.eveD = rpgD.querySelector(".event");
rpgC.eveC = {
    Ds:{
    }
}
// #endregion


// #endregion rpgg


//#region gamble
let gamD = document.getElementById('gamble');
let gamC = {
    open: 0,
    now: 'loby',
    moving: 0,
    togD: gamD.querySelector('.opener'),
    lobyD: gamD.querySelector('.loby'),
    blaD: gamD.querySelector('.blacky'),
    rouD: gamD.querySelector('.roulette'),

}
gamC.bashos = [
    {
        no: 1,
        name: "loby",
        color: "#f0f8ff",
    },
    //BJを先頭に簡単に組み込んだゲームをここに。カードに"追加効果"(このカードが出た時にバーンダメージ、とかのやつ)を付与できたりするゲームにしたい。ミニではないな
    {
        name: "rourou",
        color: "#f0f8ff"
    },
    {
        name: "forage",
        color: "#f0f8ff"
    }
]
let gamF = {};

gamF.load = () => {
    gamC.now = 'loby';

    let arr = gamC.bashos.filter(a => !a.no);
    for(let bas of arr){
        let div = document.createElement('div');
        div.className = `bt ${bas.name}`;
        
        let text = document.createElement('div');
         text.className = 'text';
         text.textContent = bas.name;
         div.appendChild(text);

        let img = document.createElement('img');
        // img.src = `assets/images/systems/${gam.name}.png`;
        img.src = `assets/images/systems/error.png`;
        div.appendChild(img);
        
        div.addEventListener('click', () => {
            gamF.move(bas.name);
        })

        gamC.lobyD.querySelector('.bashos').appendChild(div);
    }
}


gamF.move = (to) => {
    console.log(`[move] ${gamC.now} => ${to}`);
    if(gamC.now == to) return console.log('どういうわけか もう そこにいる');
	if(!to) return console.error(`せんぱ〜い？${to}ってどこですか〜？笑`);

	for(let a of gamC.bashos) gamD.querySelector(`.heya.${a.name}`).classList.remove('show');
    gamD.querySelector(`.heya.${to}`).classList.add('show');
    gamC.now = to;

    if(typeof gamF[to] == "function") gamF[to]();
}

//#region loby
//#endregion

// #region rourou
gamC.rouD = gamD.querySelector('.rourou');
gamC.rouC = {
    ing: 0,
    wait: 0,

    returnD: gamC.rouD.querySelector('.return')
}
gamC.rouF = {};

gamC.rouC.returnD.addEventListener('click', () => {
    if(gamC.rouC.ing || gamC.rouC.wait) return 1;
    gamF.move("loby");
});

// #endregion

// #region forage

/*

先に概要。
「森でキノコを採ろう!!」
*[水上都市]「（名称未定）」の裏の薄暗い店の一角にあるマシン。安っぽいロゴ*
キノコが10個あるので、そこからキノコを採ろうというゲーム。1つ取るたびに倍率が上がる
しかし、触れるだけで毒を出すキノコもある。それに触れたらゲームオーバー、倍率が0になる
（"ハズレキノコ"はそれとしてあるわけではない。最大獲得個数というものが定められていて、それが確率。ゆえに触れるたびに判定ではない）

*/

gamC.forD = gamD.querySelector('.forage');
gamC.forC = {
    gamenD: gamC.forD.querySelector('.gamen'),
    starteD: gamC.forD.querySelector('.gamen .dimee.started'),
    honD: gamC.forD.querySelector('.gamen .dimee.hondie'),
    mushsD: gamC.forD.querySelector('.gamen .dimee.hondie .mushes'),
    daiD: gamC.forD.querySelector('.gamen .dai'),
    irelD: gamC.forD.querySelector('.gamen .dai .irel'),
	 autoD: gamC.forD.querySelector(".gamen .dai .irel .auto"),
    otsuD: gamC.forD.querySelector('.gamen .dai .otsu'),
    dispD: gamC.forD.querySelector('.gamen .dai .disp'),
    btD: gamC.forD.querySelector('.gamen .dai .bottan'),
    getoutD: gamC.forD.querySelector('.gamen .dai .getout'),
    getoutID: gamC.forD.querySelector('.gamen .dai .getout img'),

	autoIrelF: null,
    autoRate: 1000,
    bet: 0,
    getout: 0,
    gamens: ["started", "hondie"],

    ing: 0,
    wait: 0,
    timer: null,
    
    rate: 1.0,
    cantake: 0,
    took: 0,

    returnD: gamC.forD.querySelector('.return')
}
gamC.forF = {};

gamC.forC.returnD.addEventListener('click', () => {
    if(gamC.forC.ing || gamC.forC.wait) return 1;
    gamF.move("loby");
});

gamC.forF.update = () => {
    let bet = gamC.forC.bet;
    let disp = String(bet).padStart(9, "0");

    let dispD = gamC.forC.dispD;
    dispD.innerHTML = disp.split('').map(a => `<div>${a}</div>`).join('');
}

gamC.forF.gamenCH = (name) => {
    for(let ch of gamC.forC.gamens){
        if(ch == name) gamC.forC.gamenD.classList.add(ch);
        else gamC.forC.gamenD.classList.remove(ch);
    }
}
gamF.forage = () => {
    // enter
    gamC.forF.update();
}

gamC.forF.irel = () => {
    // ここでエフェクトを
    if(rimi < 100) return tobiText(gamC.forC.irelD, "金欠乙");

    gamC.forC.bet += 100;
    rimiF.dec(100);
    gamC.forF.update();
}
gamC.forC.irelD.addEventListener('click', gamC.forF.irel);
gamC.forF.irelAuto = () => {
	if(!gamC.forC.autoIrelF){
		gamC.forC.irelD.classList.add("activate");
		gamC.forC.autoIrelF = setInterval(() => {
			gamC.forF.irel();
		}, gamC.forC.autoRate)
	}
	else{
		gamC.forC.irelD.classList.remove("activate");
		clearInterval(gamC.forC.autoIrelF);
		gamC.forC.autoIrelF = null;
	}
}
gamC.forC.autoD.addEventListener("click", gamC.forF.irelAuto);

gamC.forC.otsuD.addEventListener('click', () => {
    let ryou = gamC.forC.bet;
    gamC.forC.bet = 0;
    gamC.forF.update();

    gamC.forF.getout_set(ryou);
})

gamC.forF.bt = () => {
    if(!(gamC.forC.ing || gamC.forC.wait)) gamC.forF.start();
    else gamC.forF.dropout();
    
}
gamC.forC.btD.addEventListener('click', gamC.forF.bt);

gamC.forF.start = async() => {
    if(gamC.forC.ing || gamC.forC.wait) return 1;

    gamC.forC.rate = 0.3;
    gamC.forC.took = 0;
    gamC.forC.timer = new Timer(0, 1, 1);

    let bet = gamC.forC.bet;
    if(bet <= 0) return nicoText("コインを入れてねっ♡")
    
    gamC.forC.ing = 1;
    gamC.forF.mushSet(10);
    gamC.forF.gamenCH('hondie');
    
    gamC.forC.wait = 1;
    await gamC.forF.mushPlace();
    gamC.forC.wait = 0;

    gamC.forC.timer.start();
    return 0;
}


gamC.forF.mushSet = (num = 10) => {
    let cantake = 0;
    let cack = 0.95; //←1個目だけ優しさを
    while(cantake < 10 && Math.random() < cack){
        cantake += 1;
        cack = 0.75;
    }
    // 単純に「0.75**${個数}」で確率
    /*
    現時点:2026/7/21
    0,1,2,3,4,5,6,7,8,9,10
    5.00,23.75,17.81,13.36,10.02,7.51,5.64,4.23,3.17,2.38,7.13
    */
    

    gamC.forC.cantake = cantake;
    
    console.log(`[mushSet] 今回のアカキノコは${cantake}個です`);
    if(cantake == 10) console.warn(`[mushSet] ん、10個？5.63%？？？`), console.warn(`[mushSet] いやまあ...ブルアカの☆3の確率3%よりは良い方か`);

    return 0;
}
gamC.forF.mushPlace = () => {
    let div0 = gamC.forC.mushsD;
    div0.innerHTML = "";

    let placed = [];
    for(let i=0; i<10; i++){
        let div = document.createElement('div');
        div.className = 'mush';
         let img = images.systems["mush"].cloneNode();
         div.appendChild(img);

        
        let bigger = 4;
        let width = (bigger/64)*100;
        div.style.width = `${width}%`;

        let gridX, gridY, ticca;
        let tried = 0;
        do{
            gridX = Math.floor(Math.random() * 50) + 1;
            gridY = Math.floor(Math.random() * 33) + 1;
            
            ticca = placed.some(pos => {
                return Math.abs(pos.x - gridX) < bigger && Math.abs(pos.y - gridY) < bigger;
            });
            tried++;
        } while(ticca && tried<23);

        placed.push({ x: gridX, y: gridY });

        let totalX = 6+gridX;
        let totalY = 6+gridY;

        let left = (totalX / 64) * 100;
        let top = (totalY / 48) * 100;

        div.style.left = `${left}%`;
        div.style.top = `${top}%`;

        div.dataset.index = i;

        div.addEventListener("click", () => {
            gamC.forF.mushGet();
            div.remove();
        });

        let acessment = "assets/images/systems/"
        div.addEventListener("pointerenter", () => img.src = `${acessment}mush_high.png`);
        div.addEventListener("pointerleave", () => img.src = `${acessment}mush.png`);

        div0.appendChild(div);
    }

    console.log(`[mushPlace] 配置完了。ご自由に、どうぞ？`)

    return 0;
}
gamC.forF.mushGet = () => {
    if(gamC.forC.wait) return;

    gamC.forC.took += 1;
    let tim = gamC.forC.timer.time;

    let took = gamC.forC.took;
    let cantake = gamC.forC.cantake;
    console.log(`[mushGet] ${took}/${cantake} (思考時間:${tim/100}s)`);

    if(cantake < took) return gamC.forF.sprayed();

    let up = random(5, 15)*0.1;
    let moto = gamC.forC.rate;
    gamC.forC.rate = Math.ceil((moto + up) *10) /10;


    console.log(`[mushGet] rate上昇↑↑ ${moto} => ${gamC.forC.rate}`);
    let alD = new alertD(`rate上昇↑↑ ${moto} => ${gamC.forC.rate}`);
    alD.appear();
    // ↑一旦の策

    gamC.forC.timer.reset();
}



gamC.forF.sprayed = () => {
    console.log(`[sprayed] 毒、噴射: ${gamC.forC.rate} => 0.0`);
    gamC.forC.rate = 0.0;
    kirameki(gamC.forC.btD);
    gamC.forF.dropout(1);
}
gamC.forF.dropout = (code = 0) => {
    if(!gamC.forC.ing) return 1;

    let rate = gamC.forC.rate;
    let bet = gamC.forC.bet;
    if(code == 0) console.log(`[dropout] 降りました！rateは${rate}, betは${bet}`);

    let get = Math.ceil(bet*rate);
    if(0 < get) gamC.forF.getout_set(get);

    gamC.forF.end();
}
gamC.forF.end = () => {
    gamC.forF.gamenCH("started");
    gamC.forC.ing = 0;
    gamC.forC.bet = 0;
    gamC.forC.timer.share();
     gamC.forC.timer = null;
    gamC.forF.update();
}

gamC.forF.getout_set = (ryou) => {
    // imgをgetout.png→getout_coin.pngにする。そしてdivが押されたら...imgをgetout.ongに戻し、rimiF.inc(ryou)をする

    let img = gamC.forC.getoutID;

    img.src = "assets/images/systems/getout_coin.png";
    gamC.forC.getout += ryou;
}
gamC.forF.getout_get = () => {
    let getout = gamC.forC.getout;
    if(typeof getout == "number" && getout <= 0) return;

    rimiF.inc(getout);
    console.log(`[getout] Ɍ${getout}を受け取りました`)

    let img = gamC.forC.getoutID;
    img.src = "assets/images/systems/getout.png";
    
    gamC.forC.getout = 0;
}
gamC.forC.getoutD.addEventListener('click', gamC.forF.getout_get);


// #endregion

//#endregion　リヴァーサル/syudou

// #region phone
let phoD = document.getElementById("phone");
let phoC = {
    Ds:{
        apps: phoD.querySelector(".apps"),
    },

    tog:0,
    now:0,
}
let phoF = {};
phoC.apps = [
    {name:"error", jpnm:"error"},
    {name:"error", jpnm:"error"},
    {
        name:"uwub",
        jpnm:"暇つぶジャック",
        D: phoD.querySelector(".app.uwub")
    },
    {name:"error", jpnm:"error"},
    {name:"error", jpnm:"error"},
    {name:"error", jpnm:"error"},
    {name:"error", jpnm:"error"},
    {name:"error", jpnm:"error"},
    {name:"error", jpnm:"error"},
    {name:"error", jpnm:"error"},
    {name:"error", jpnm:"error"},
    {name:"error", jpnm:"error"},
    {name:"error", jpnm:"error"},
    {
        name:"err0r",
        jpnm:"error",
        D: phoD.querySelector(".app.debug"),
    },
    {name:"error", jpnm:"error"},
    {name:"error", jpnm:"error"},
    {name:"error", jpnm:"error"},
    {name:"error", jpnm:"error"},
    {name:"error", jpnm:"error"},
];

phoF.tog = (code = "黙れ") => {
    if(!isNaN(+code)) phoC.tog = code;
    else phoC.tog = fl(phoC.tog);

    if(phoC.tog) phoD.classList.add("tog");
    else phoD.classList.remove("tog");
}
phoD.addEventListener("click", (e) => {
    let rect = phoD.getBoundingClientRect();
    let clickY = e.clientY - rect.top;

    if(0 <= clickY && clickY <= 40){
        phoF.tog();
    }
    
    if(rect.height - 40 <= clickY && clickY <= rect.height){
        phoF.home(); // ホームボタンって感じ
    }
});

phoF.load = () => {
    for(let ap of phoC.apps){
        let div = document.createElement("div");
        div.className = `ap ${ap.name}`;

        let img = images["apps"][ap.name].cloneNode();
         div.appendChild(img);

        let label = document.createElement("div");
         label.className = "label";
         label.textContent = ap.jpnm;
         div.appendChild(label);
        
        if(ap.name != "error"){
            div.addEventListener("click", () => {
                phoF.activate(ap.name);
            });
        }

        phoC.Ds["apps"].appendChild(div);
        
        // let wid = label.offsetWidth;
        let wid = 72; //magic
        let siz = (wid)/ ap.jpnm.length;
         label.style.fontSize = `${Math.min(siz, 12)}px`;
    }
}
phoF.activate = (name) => {
    console.log(`[app] ${name} を起動した4`);
    
    let arr = phoC.apps;
     for(let ap of phoC.apps.filter(a => a.name != "error")) ap.D.classList.remove("carryout");
    let tarD = phoC.apps.find(a => a.name == name || a.jpnm == name);
     tarD.D.classList.add("carryout");
    phoC.now = name;
    
    switch(name){
        case "uwub":
            phoC.uwubF.came();
    }
}
phoF.home = () => {
    let name = phoC.now;
    let tarD = phoC.apps.find(a => a.name == name || a.jpnm == name);
     tarD.D.classList.remove("carryout");
}

// #region phone-uwub
phoC.uwubD = phoC.apps.find(a => a.name == "uwub").D;
phoC.uwubC = {
    Ds:{
        dere: phoC.uwubD.querySelector(".area.dealer"),
        pere: phoC.uwubD.querySelector(".area.player"),

        // hit, stand, bag
        btsD: phoC.uwubD.querySelector(".bts"),
        
    },
    
    h:{
        dealer:{
            name:"Dealer",
            cards:[],
            hp: 1,
            maxhp: 1,
            D: phoC.uwubD.querySelector(".area.dealer"),
        },
        player:{
            name:"Player",
            cards:[],
            hp: 3,
            maxhp: 3,
            D: phoC.uwubD.querySelector(".area.player"),
        }
    },

    

    ing:0,
    waiting:0,
}
phoC.uwubF = {};

phoC.uwubF.load = () => {
    for(let cam of ["dealer", "player"]){
        phoC.uwubC.h[cam].Ds = {
            name: phoC.uwubC.h[cam].D.querySelector(".name"),
            hp:   phoC.uwubC.h[cam].D.querySelector(".hp"),
            num:  phoC.uwubC.h[cam].D.querySelector(".num"),
            place:phoC.uwubC.h[cam].D.querySelector(".place"),
        }
    }

    let labelD = El("div", "label")
     labelD.textContent = "";
    for(let i=0; i<4; i++){
        let div = El("div", `bt bt${i}`, [labelD.cloneNode()]);
        div.addEventListener("click", () => {
            let code = div.dataset.code;
            phoC.uwubF.execute(code);
        })
        phoC.uwubC.Ds.btsD.appendChild(div);
    }
    phoC.uwubC.Ds.bts = [
        phoC.uwubD.querySelector(".bts .bt0"),
        phoC.uwubD.querySelector(".bts .bt1"),
        phoC.uwubD.querySelector(".bts .bt2"),
        phoC.uwubD.querySelector(".bts .bt3")
    ]
}
phoC.uwubF.came = () => {
    phoC.uwubF.btSet(0, "start");
    phoC.uwubF.btDel(1);
    phoC.uwubF.btDel(2);
    phoC.uwubF.btDel(3);
}

phoC.uwubF.btSet = (id, name) => {
    if(3 < id) return 0;
    let div = phoC.uwubC.Ds.bts[id];
     div.classList.add("acti");
     div.dataset.code = name;
     
    let labelD = div.querySelector(".label"); 
     labelD.textContent = name;
}
phoC.uwubF.btDel = (id) => {
    if(3 < id) return 0;
    let div = phoC.uwubC.Ds.bts[id];
     div.classList.remove("mars");
     div.dataset.code = "";
}

phoC.uwubF.tekiou = () => {
    for(let h of Object.values(phoC.uwubC.h)){
        // hp
        h.Ds.hp.innerHTML = "";
        for(let i=1; i<h.maxhp+1; i++){
            let src = "heart";
            if(h.hp < i) src += "_blank";
            let img = images["systems"][src].cloneNode();
            h.Ds.hp.appendChild(img);
        }

        let cards = h.cards;
        let sum = cardCalc(cards, "bj");
         h.Ds.num.textContent = sum;
         h.sum = sum;
        if(sum == 21) h.D.classList.add("bj");
        else h.D.classList.remove("bj");
        if(21 < sum) h.D.classList.add("burst");
        else h.D.classList.remove("burst");

    }
}

phoC.uwubF.execute = (code) => {
    switch(code){
        case "start":
            console.log("うおおファンファーレ")
            phoC.uwubF.start();
            break;
        case "hit":
            phoC.uwubF.hit();
            break;
        case "stand":
            phoC.uwubF.stand();
            break;
    }
}

phoC.uwubF.start = () => {
    if(phoC.uwubC.ing) return 1;
    phoC.uwubC.ing = 1;
    console.log(`[暇つぶジャック] ===開始===`);
    
    phoC.uwubF.btSet(0, "hit");
    phoC.uwubF.btSet(1, "stand");

    phoC.uwubF.tekiou();
}
phoC.uwubF.hit = async() => {
    if(phoC.uwubC.waiting) return 0;
    await phoC.uwubF.cardDraw("player")
}
phoC.uwubF.stand = async() => {
    if(phoC.uwubC.waiting) return 0;
    phoC.uwubC.waiting = 1;
    
    // ここからDealer
    let dh = phoC.uwubC.h["dealer"];
    do{
        let card = cardDraw(0, 0, "bj");
        dh.cards.push(card);
        let div = phoC.uwubF.cardMake(card);
        dh.Ds.place.appendChild(div);
         phoC.uwubF.tekiou();
        // phoC.uwubF.cardDrawn(cam);
        await delay(800);
    } while(dh.sum < 17);

    if(21 < dh.sum) return phoC.uwubF.burst("dealer");
    phoC.uwubF.judge();
}

phoC.uwubF.cardMake = (card) => {
    let num = El("div", "suu");
     num.textContent = card.num;
    let sui = El("div", "suit");
     sui.textContent = card.suit;
    let div = El("div", `card ${card.suit}`, [num, sui]);
     if(card.suit == "♤" || card.suit == "♧") div.classList.add("black");
     if(card.suit == "♡" || card.suit == "♢") div.classList.add("red");

    return div;
}
phoC.uwubF.cardDraw = async(cam) => {
    if(!cam) return 0;
    let h = phoC.uwubC.h[cam];
    let card = cardDraw(0, 0, "bj");
    h.cards.push(card);
    let div = phoC.uwubF.cardMake(card);
    h.Ds.place.appendChild(div);
     phoC.uwubF.tekiou();

    await delay(1800);
    phoC.uwubF.cardDrawn(cam);
}
phoC.uwubF.cardDrawn = async(cam) => {
    let sum = cardCalc(phoC.uwubC.h[cam].cards, "bj");
     if(21 < sum) return phoC.uwubF.burst(cam);
    
}

phoC.uwubF.judge = () => {
    let ph = phoC.uwubC.h["player"];
    let dh = phoC.uwubC.h["dealer"];

    console.error(`[暇つぶジャック] p:${ph.sum} d:${dh.sum}`);
    // burstでここにきてたらお菓子
    let num = 1, win;
    if(ph.sum == 21) win = "player", num = 2.0;
    else if(dh.sum == 21) win = "dealer", num = 2.0;
    else if(dh.sum < ph.sum) win = "player";
    else if(ph.sum < dh.sum) win = "dealer";

    let lose = fl(win, ["player", "dealer"]);
    phoC.uwubF.win(win, lose, num);
}
phoC.uwubF.win = async(from, to, vai) => {
    if(!from || !to) return 0;
    console.log(`[暇つぶジャック] ${from}の勝利！ 基礎ダメージx${vai}ダメージ`);
    if(await phoC.uwubF.damage(from, to, 1, "判定", [`倍率_${vai}`])) return 1;
     phoC.uwubF.reset();
}
phoC.uwubF.burst = async(cam) => {
    if(!cam) return 0;
    let h = phoC.uwubC.h[cam];
    nicoText(`${h.name}がバーストした！`);
    if(await phoC.uwubF.damage("player", "player", 1, "バースト")) return 1;
     phoC.uwubF.reset();
}

phoC.uwubF.reset = () => {
    for(let cam of Object.keys(phoC.uwubC.h)){
        phoC.uwubC.h[cam].cards = [];
        phoC.uwubC.h[cam].Ds.place.innerHTML = "";
    }
	phoC.uwubF.tekiou();

	phoC.uwubC.waiting = 0;
}

phoC.uwubF.damage = async(from, to, reason = "reason whyは後ろが完全文の時しか使えないんだぜ") => {
    let who = phoC.uwubC.h[from];
    let are = phoC.uwubC.h[to];
    
    let dmg = 1;
    tobiText(are.Ds.name, dmg, {mode: "kiki"});
    are.hp -= dmg;
    if(are.hp < 0) are.hp = 0;
     phoC.uwubF.tekiou();
    if(are.hp <= 0) if(await phoC.uwubF.dead(to)) return 1;

    //はいっ
    return 0;
}
phoC.uwubF.dead = async(cam) => {
    if(!cam) return 0;
    let h = phoC.uwubC.h[cam];
    nicoText(`${h.name}は死んだ！`);
    
    if(cam == "player")

    phoC.uwubF.encount();
    
    return 1;

    // その後の展開は知りません
}
// #endregion

// #region phone-debug
phoC.debugD = phoC.apps.find(a => a.name == "err0r").D;
phoC.debugC = {
    Ds:{
        targets: phoC.debugD.querySelector(".komock.targets"),
        buffs: phoC.debugD.querySelector(".komock.buffs"),
        eval: phoC.debugD.querySelector(".komock.eval"),
    },

    ids:{},

    evaled:[],
    evalN:0,
}
phoC.debugF = {};

phoC.debugF.load = () => {
    let tarD = phoC.debugC.Ds["targets"];
    
    let buffD = phoC.debugC.Ds["buffs"];
    let bDl = buffD.querySelector(".add .name");
    for(let buff of Buffs){
        let div = El("option");
        div.textContent = buff.name;
        bDl.appendChild(div);
    }

}

phoC.debugF.target = () => {
    let tarD = phoC.debugC.Ds["targets"];
    phoC.debugC.ids = {};
    for(let which of ["who", "are"]){
        let camD = tarD.querySelector(`.${which} .cam`);
        let meD = tarD.querySelector(`.${which} .me`);
        let who = cm(camD.value, meD.value);
        if(!who){
            tarD.querySelector(`.${which}`).classList.add("error");
            nicoText(`[Targets] ${which} に不明な点があります。ご確認ください`);
        }
        else tarD.querySelector(`.${which}`).classList.remove("error");

        tarD.querySelector(`.${which} .now`).textContent = who.name;
        phoC.debugC.ids[which] = who.id;
    }

    console.log(`who:${phoC.debugC.ids["who"]} are:${phoC.debugC.ids["are"]}`);
}
phoC.debugC.Ds["targets"].querySelector(".apply").addEventListener("click", phoC.debugF.target)

phoC.debugF.buffAdd = async() => {
    let bufD = phoC.debugC.Ds["buffs"];
    let who = cm(0, 0, phoC.debugC.ids["who"]);
    let are = cm(0, 0, phoC.debugC.ids["are"]);

    let nameD = bufD.querySelector(".add .name");
    let numD = bufD.querySelector(".add .num");

    if(await buffAdd(who, are, nameD.value, +numD.value)) return 1;
}
phoC.debugC.Ds["buffs"].querySelector(".add .execute").addEventListener("click", phoC.debugF.buffAdd);

phoC.debugF.eval = () => {
    let evaD = phoC.debugC.Ds["eval"];
    let input = evaD.querySelector("input");
     let val = input.value;
    phoC.debugC.evaled.unshift(val);
    input.value = "";

    if(!val) return 0;

    let res = eval(val);
    nicoText(res);
}
phoC.debugC.Ds["eval"].querySelector(".execute").addEventListener("click", phoC.debugF.eval);
phoC.debugF.evalHanyo = () => {
    // if(typeof phoC.debugC.evaled[phoC.debugC.evalN] == "undefined") return 0;
    phoC.debugC.Ds["eval"].querySelector("input").value = phoC.debugC.evaled[phoC.debugC.evalN];
}
phoC.debugC.Ds["eval"].querySelector("input").addEventListener("keyup", (e) => {
    let key = e.key.toLowerCase();
    if(key == "arrowup"){
        phoC.debugF.evalHanyo();
        phoC.debugC.evalN += 1;
    }
    if(key == "arrowdown"){
        if(phoC.debugC.evalN == 0) return 0;
        phoC.debugF.evalHanyo();
        phoC.debugC.evalN = Math.max(phoC.debugC.evalN-1, 0);
    }
    if(key == "enter"){
        phoC.debugF.eval();
        phoC.debugC.evalN = 0;
    }
});
phoC.debugC.Ds["eval"].querySelector(".ue").addEventListener("click", () => {
    phoC.debugF.evalHanyo();
    phoC.debugC.evalN = Math.min(phoC.debugC.evalN+1, phoC.debugC.evaled.length-1);
});
phoC.debugC.Ds["eval"].querySelector(".shita").addEventListener("click", () => {
    if(phoC.debugC.evalN == 0) return 0;
    phoC.debugF.evalHanyo();
    phoC.debugC.evalN = Math.max(phoC.debugC.evalN-1, 0);
});

// #endregion

// #endregion phone



//#region start
function start(){
    Style.tekiou();
    OBS.load();

    Items.push(
        ...Equips.map(a => ({ ...a, kind: "equip", key: `equip:${a.type}:${a.name}` })),
        ...Tools.map(a => ({ ...a, kind: "tool", key: `tool:${a.name}` })),
    );

    mainF.load();
     rpgF.speciaLoad();
    rpgC.shoF.tekiou();
    homF.load();
    gamF.load();
    phoF.load();
     phoC.uwubF.load();
     phoC.debugF.load();

    rimiF.inc(255);


    mainF.move('home');
}
//#endregion

//#region DOM
let LoadOfWait = async() => await loaF.load();
if(document.readyState == "loading"){
    document.addEventListener("DOMContentLoaded", init);
}
else init();

async function init(){
    SpeciusLight(); //とくべちゅ、しよ？
    await LoadOfWait();
}
//#endregion



let lastTouchEnd = 0;
document.addEventListener('touchend', (event) => {
    const now = Date.now();
    if(now - lastTouchEnd <= 300){
        event.preventDefault();
    }
    lastTouchEnd = now;
}, false);