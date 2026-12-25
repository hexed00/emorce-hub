// Emorce Hub · catalog only after key · no public place list
const VALID_KEY = "demorce22";

function readBody(req) {
  return new Promise((resolve) => {
    if (req.body && typeof req.body === "object") return resolve(req.body);
    if (typeof req.body === "string") {
      try { return resolve(JSON.parse(req.body)); } catch (e) { return resolve({}); }
    }
    let data = "";
    req.on("data", (c) => { data += c; });
    req.on("end", () => {
      try { resolve(JSON.parse(data || "{}")); } catch (e) { resolve({}); }
    });
  });
}

function normalizeKey(k) {
  return String(k || "").replace(/\s+/g, "").toUpperCase();
}

function loadGames() {
  return [{"id":"142823291","name":"Murder Mystery 2","tag":"MM2","features":["Silent aim","ESP","Auto farm","Kill aura","Speed / jump"],"img":"/api/icon?id=142823291"},{"id":"155615604","name":"Prison Life","tag":"Prison","features":["Arrest / jail tools","Gun mods","Noclip","Teleport","ESP"],"img":"/api/icon?id=155615604"},{"id":"286090429","name":"Arsenal","tag":"FPS","features":["Silent aim","ESP","Triggerbot","Hitbox","FOV circle"],"img":"/api/icon?id=286090429"},{"id":"443406476","name":"Project Lazarus","tag":"Zombie","features":["Auto farm","Gun mods","Max kills","Fire rate","No fall"],"img":"/api/icon?id=443406476"},{"id":"3039388345","name":"Shinjuku 2006","tag":"Combat","features":["Anti lock","No mercy","Inf stamina","Anims","Player lock"],"img":"/api/icon?id=3039388345"},{"id":"4581966615","name":"Anomic","tag":"Crime","features":["Combat tools","ESP","Vehicle","Utility","Emorce UI"],"img":"/api/icon?id=4581966615"},{"id":"6961824067","name":"Fling Things and People","tag":"Fling","features":["Fling tools","Orbit","Prop control","UI shell"],"img":"/api/icon?id=6961824067"},{"id":"8908228901","name":"SharkBite 2","tag":"Shark","features":["Auto farm","Boat tools","ESP","Utility"],"img":"/api/icon?id=8908228901"},{"id":"9872472334","name":"Evade","tag":"Escape","features":["ESP","Speed","Noclip","Utility"],"img":"/api/icon?id=9872472334"},{"id":"16116270224","name":"Dandy's World","tag":"Horror","features":["ESP","Auto tasks","Utility"],"img":"/api/icon?id=16116270224"},{"id":"17625359962","name":"Rivals","tag":"PvP","features":["Aim","ESP","Combat","Session key"],"img":"/api/icon?id=17625359962"},{"id":"18687417158","name":"Forsaken","tag":"Survival","features":["ESP","Generators","Stamina","Utility"],"img":"/api/icon?id=18687417158"},{"id":"2474168535","name":"Westbound","tag":"Western","features":["Aim lock","Shootbot","ESP","Br3ak3r","Fullbright"],"img":"/api/icon?id=2474168535"},{"id":"4924922222","name":"Brookhaven","tag":"RP","features":["Avatar","House RGB","Vehicles","Tools","Teleports"],"img":"/api/icon?id=4924922222"},{"id":"72169370437173","name":"Tribes 3v3","tag":"PvP","features":["Combat","ESP","Utility"],"img":"/api/icon?id=72169370437173"},{"id":"78515283254292","name":"Animal Hospital","tag":"Sim","features":["ESP","Auto tasks","Inf sanity","Utility"],"img":"/api/icon?id=78515283254292"},{"id":"79546208627805","name":"99 Nights in the Forest","tag":"Horror","features":["ESP","Utility","Survival tools"],"img":"/api/icon?id=79546208627805"},{"id":"93978595733734","name":"Violence District","tag":"Crime","features":["Combat","ESP","Utility"],"img":"/api/icon?id=93978595733734"},{"id":"94217045453265","name":"Dueling Grounds","tag":"PvP","features":["Aim","Combat","ESP"],"img":"/api/icon?id=94217045453265"},{"id":"99409088950210","name":"Survive a Million Monkeys","tag":"Survival","features":["ESP","Auto farm","Utility"],"img":"/api/icon?id=99409088950210"},{"id":"107535308163741","name":"Hush Valley","tag":"Horror","features":["ESP","Utility"],"img":"/api/icon?id=107535308163741"},{"id":"107778070777162","name":"Steal An Egg","tag":"Steal","features":["Auto steal","ESP","Speed"],"img":"/api/icon?id=107778070777162"},{"id":"111600158364583","name":"One Shot","tag":"FPS","features":["Silent aim","ESP","Fly / noclip","Config"],"img":"/api/icon?id=111600158364583"},{"id":"114574503491412","name":"Anime Zero","tag":"Anime","features":["Combat","ESP","Farm"],"img":"/api/icon?id=114574503491412"},{"id":"118418618261207","name":"Runaways","tag":"Adventure","features":["ESP","Utility"],"img":"/api/icon?id=118418618261207"},{"id":"121165298854655","name":"Don't Let Him In","tag":"Horror","features":["ESP","Utility"],"img":"/api/icon?id=121165298854655"},{"id":"126987974021910","name":"Illegal Soccer","tag":"Sports","features":["Ball tools","ESP","Utility"],"img":"/api/icon?id=126987974021910"},{"id":"128541381932893","name":"Kabuki","tag":"Combat","features":["Combat","ESP","Emorce UI"],"img":"/api/icon?id=128541381932893"},{"id":"134728380684025","name":"Aisle of the Locust","tag":"Horror","features":["ESP","Utility"],"img":"/api/icon?id=134728380684025"},{"id":"3351674303","name":"Driving Empire","tag":"Driving","features":["Auto drive","Auto farm","Car mods","ESP","Teleports","Jobs"],"img":"/api/icon?id=3351674303"},{"id":"3678761576","name":"Entrenched","tag":"WW1","features":["Aimbot","ESP pack","Hitbox","Fly / noclip","No recoil","Inf ammo"],"img":"/api/icon?id=3678761576"},{"id":"88933961678687","name":"Hyper Speed Runner","tag":"Farm","features":["Auto step XP","Auto win pad","Auto rebirth","Intervals","Configs"],"img":"/api/icon?id=88933961678687"},{"id":"78884249003161","name":"Voxel Wars","tag":"War","features":["Silent aim","ESP","Hitbox","Vehicles"],"img":"/api/icon?id=78884249003161"},{"id":"7633926880","name":"BloxStrike","tag":"CB","features":["Silent aim","ESP","Skins","Combat","Movement"],"img":"/api/icon?id=7633926880"},{"id":"4580204640","name":"Survive the Killer","tag":"Horror","features":["Auto revive","Killer alert","ESP","Tracers","Speed","Noclip","XRay"],"img":"/api/icon?id=4580204640"},{"id":"83569851223739","name":"+1 Speed Evolve","tag":"Farm","features":["Auto step","Auto win","Auto rebirth","Auto evo","Shop","Worlds"],"img":"/api/icon?id=83569851223739"},{"id":"109368660016870","name":"Risky Heist","tag":"Heist","features":["Auto farm stages","Loot","Bank","Sell","Arms","Plot","Rebirth"],"img":"/api/icon?id=109368660016870"},{"id":"101075984196907","name":"+1 Baseball Hit","tag":"Farm","features":["Auto train","Auto throw","Auto rebirth","Plane","Trail","World TP"],"img":"/api/icon?id=101075984196907"},{"id":"205224386","name":"Hide & Seek Extreme","tag":"H&S","features":["Auto credits","Rings","Capture","Evade","Auto-win","Shop","ESP"],"img":"/api/icon?id=205224386"},{"id":"116779912472448","name":"Do Not Stop","tag":"Drive","features":["Car tune","Auto win glide","Monster guard","Ghost","Z mouse"],"img":"/api/icon?id=116779912472448"},{"id":"2788229376","name":"Zee Hood / Da Hood","tag":"Hood","features":["Rage orbit","Silent","Bullet TP","Stand","Whitelist","ESP"],"img":"/api/icon?id=2788229376"},{"id":"12077443856","name":"Cali Shootout","tag":"Street","features":["ESP","Aimbot","Silent","Hitbox","Farm","Cop arrest","Teleports"],"img":"/api/icon?id=12077443856"},{"id":"84448037861644","name":"Urban Reload","tag":"PvP","features":["Aimbot","Silent","Triggerbot","ESP","Weather","No recoil","Noclip"],"img":"/api/icon?id=84448037861644"},{"id":"893973440","name":"Flee the Facility","tag":"Horror","features":["ESP","Auto interact","Beast tools","Computers","Movement"],"img":"/api/icon?id=893973440"},{"id":"113290951185459","name":"Anime Dice","tag":"Sim","features":["Auto roll","Auto place","Auto sell","ESP","Farm"],"img":"/api/icon?id=113290951185459"},{"id":"13379208636","name":"Attack on Titan Revolution","tag":"AOT","features":["Auto farm ODM","Missions","Waves","ESP","Refill"],"img":"/api/icon?id=13379208636"},{"id":"96510596525082","name":"Ball VS Ball","tag":"Party","features":["ESP","Auto pick","Combat","Collection"],"img":"/api/icon?id=96510596525082"},{"id":"135856908115931","name":"Murderers VS Sheriffs","tag":"PvP","features":["Silent aim","ESP","Team tools","Duels"],"img":"/api/icon?id=135856908115931"},{"id":"3101667897","name":"Legends of Speed","tag":"Speed","features":["Auto hoops","Auto orbs","Auto rebirth","Teleports","Anti AFK"],"img":"/api/icon?id=3101667897"},{"id":"8260276694","name":"Ability Wars","tag":"PvP","features":["Kill aura","Hitbox","Combat bot","Pathfinding","ESP","Anti ragdoll"],"img":"/api/icon?id=8260276694"},{"id":"134649509355224","name":"Sniper for Animals","tag":"Hunt","features":["Animal ESP","Silent aim","Aimbot","Triggerbot","FOV","Movement"],"img":"/api/icon?id=134649509355224"},{"id":"72858262610964","name":"Tap Simulator Reborn","tag":"Sim","features":["Auto tap","Auto hatch","Pets","Travel","Events","Minigames","Craft"],"img":"/api/icon?id=72858262610964"},{"id":"76406337917543","name":"Ride for an Egg","tag":"Egg","features":["Autofarm eggs","Plot hatch/place","Sell","Shop","Trails/bikes","Teleports"],"img":"/api/icon?id=76406337917543"},{"id":"120076752101491","name":"+1 Samurai Adventure","tag":"Samurai","features":["Auto click","Technique","Claim gifts","Rebirth","Hatch 1x/3x","Anti AFK"],"img":"/api/icon?id=120076752101491"},{"id":"132364744970372","name":"Base Hype / Build A Rich Empire","tag":"Tycoon","features":["Auto pump","Upgrade","Buy buttons","Rebirth","Minigames","Weather","WalkSpeed","Anti AFK","Knit scanner"],"img":"/api/icon?id=132364744970372"},{"id":"137925884276740","name":"Build A Plane","tag":"Plane","features":["Auto launch","TP distance","Auto return","Cash farm","Anti AFK"],"img":"/api/icon?id=137925884276740"},{"id":"12533625712","name":"Motorcycle Mayhem","tag":"Bike","features":["Bike boost","Bike fly","Anti crash","Auto farm road","Fling","Traffic clear"],"img":"/api/icon?id=12533625712"},{"id":"120219252362013","name":"Throw Food For Animals","tag":"Animals","features":["Auto train","Auto throw","Buy/equip food","Upgrade bar","Sell","Index claim","ESP","Anti AFK"],"img":"/api/icon?id=120219252362013"},{"id":"83784149502814","name":"BloxNG","tag":"Crash","features":["Auto crush","Ground crush","Vehicle height tween","Anti AFK"],"img":"/api/icon?id=83784149502814"},{"id":"79796059986653","name":"Run For PS5 Games","tag":"Tycoon","features":["Auto collect by rarity","Auto rebirth","Speed upgrade","Floor unlock","Sell all","Anti AFK"],"img":"/api/icon?id=79796059986653"},{"id":"119427438574114","name":"Save Your Cat","tag":"Sim","features":["Auto seed TP","Auto tycoon buttons","Anti AFK"],"img":"/api/icon?id=119427438574114"},{"id":"109509029034984","name":"+1 Aura Per Click","tag":"Aura","features":["Auto click","Auto rebirth","Wins TP","Dash","Full bright","Anti AFK"],"img":"/api/icon?id=109509029034984"}];
}

module.exports = async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, X-Emorce-Key");
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("Content-Type", "application/json; charset=utf-8");

  if (req.method === "OPTIONS") {
    res.statusCode = 204;
    return res.end();
  }
  if (req.method !== "POST") {
    res.statusCode = 405;
    return res.end(JSON.stringify({ ok: false, error: "method" }));
  }

  const body = await readBody(req);
  const key = normalizeKey(body.key || body.password || req.headers["x-emorce-key"]);
  if (key !== normalizeKey(VALID_KEY)) {
    res.statusCode = 403;
    return res.end(JSON.stringify({ ok: false, error: "denied" }));
  }

  const games = loadGames();
  const out = games.map((g, i) => ({
    t: "g" + (i + 1).toString(36),
    name: g.name,
    tag: g.tag,
    features: g.features || [],
    img: "/api/icon?id=" + g.id,
  }));
  res.statusCode = 200;
  return res.end(JSON.stringify({ ok: true, games: out }));
};
