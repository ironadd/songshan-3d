import { workshop } from './geometry.js';
import { finishes } from './finishes.js';
import { pines } from './pines.js';
import {
  main,
  branch,
  palace,
  climb,
  marks,
  trace,
  walkwayHeight,
  offset,
  bookFace,
} from './path.js';
import { architecture } from './architecture.js';
import { buildRoad, vegetation } from './stoneWay.js';
import { shaolin } from './shaolin.js';
import { pagodas } from './pagodas.js';
import { bookCliff } from './bookCliff.js';
import { ridge } from './ridge.js';

function routes() {
  const point = (lane, t) => offset(lane.data[Math.round(t * (lane.data.length - 1))]);
  const stops = [
    ['三皇寨南门', 0],
    ['好汉坡', point(main[0], 0.381)],
    ['石阶尽头', marks.slope],
    ['山腰折道', point(main[1], 0.473)],
    ['南天门', marks.pass],
    ['三皇寨禅院', marks.cloister],
    ['连天峡谷', point(main[3], 0.351)],
    ['石门', offset(main[3].data.at(-127))],
    ['连天吊桥', marks.gorge],
    ['桥北', marks.bridge],
    ['书册崖', marks.book],
    ['绝壁栈道', marks.ledge],
    ['西侧山脊', marks.turn],
    ['少林索道上站', marks.lift],
    ['梯子沟', point(main[9], 0.467)],
    ['谷口', marks.stream],
    ['溪谷石径', point(main[10], 0.46)],
    ['少林索道下站', marks.station],
    ['塔林西口', marks.forest],
    ['古柏道', marks.approach],
    ['少林寺前', 1],
  ];
  const trail = (name, lanes, stops) => ({
    name,
    walk: trace(lanes),
    stops,
    start: stops[0][0],
    end: stops.at(-1)[0],
  });
  return [
    trail('少室山 · 三皇寨至少林寺', main, stops),
    trail('少林寺 · 入山门过天王殿', palace, [
      ['山门广场', 0],
      ['石狮', [-4190, -116, -2252]],
      ['山门', marks.gate],
      ['碑廊', [-4190, -114.32, -2284]],
      ['天王殿', marks.kings],
      ['钟鼓楼', [-4190, -111.97, -2342]],
      ['大雄宝殿', 1],
    ]),
    trail('塔林 · 古塔与柏影', branch, [
      ['塔林西口', 0],
      ['方塔', point(branch[1], 0.101)],
      ['密檐砖塔', point(branch[1], 0.47)],
      ['古柏', point(branch[1], 0.74)],
      ['塔林东侧', 1],
    ]),
    trail('三皇寨 · 吊桥与书册崖', main.slice(3, 9), stops.slice(5, 14)),
    trail('梯子沟 · 下山访少林', main.slice(9), stops.slice(13)),
    trail('太室山 · 峻极峰', climb, [
      ['太室山岭', 0],
      ['石级', point(climb[0], 0.311)],
      ['林间转折', point(climb[0], 0.643)],
      ['山脊亭', marks.ridge],
      ['仰望石峰', point(climb[1], 0.452)],
      ['登顶段', point(climb[1], 0.76)],
      ['峻极峰', 1],
    ]),
  ];
}
function cameras() {
  const views = [];
  const v = (id, name, desc, eye, target, trail = 0) =>
    views.push({ id, name, desc, eye, target, trail });
  v(
    'shaolin',
    '少林寺山门',
    '五乳峰下，朱墙灰瓦隐在古木间。两扇圆窗拱卫着从右向左读的少林寺匾。',
    [-4193.1, -111.9, -2240.6],
    [-4190, -111.42, -2263],
    1,
  );
  v(
    'axis',
    '常住院',
    '从山门向北望，天王殿、大雄宝殿、藏经阁和千佛殿沿山势展开。',
    [-4118, -34, -2160],
    [-4191, -104, -2357],
    1,
  );
  v(
    'lion',
    '石狮与御匾',
    '看台基上的双狮、须弥座和圆窗木格，近看黑底金字的门额。',
    [-4197.88, -113.12, -2248.73],
    [-4192.66, -112.47, -2261.8],
    1,
  );
  v(
    'portal',
    '山门内',
    '木门上的铜钉与朱漆门框近在眼前。顺中轴线入寺，两侧是成列的石碑。',
    [-4190, -112.42, -2264.61],
    [-4190, -111.3, -2287],
    1,
  );
  v(
    'kings',
    '天王殿',
    '出碑廊登丹陛，站在两列红柱之外，看叠檐下的蓝绿色彩画。',
    [-4190, -110.1, -2309.31],
    [-4190, -107.62, -2327],
    1,
  );
  v(
    'xiang',
    '大雄宝殿',
    '跨过钟鼓楼之间的庭院。大殿前一对铜炉分列石阶左右。',
    [-4193.68, -107.12, -2360.94],
    [-4190, -104.29, -2385],
    1,
  );
  v(
    'bell',
    '钟楼',
    '越过院内古柏，俯瞰东侧钟楼和石阶。',
    [-4187, -96.3, -2325],
    [-4167, -106, -2342],
    1,
  );
  v(
    'pagodas',
    '少林塔林',
    '古柏、方塔、六角密檐塔与覆钵塔错落相间，沿弯曲小径看砖檐层层收分。',
    [-4622, -70, -2072],
    [-4565, -82, -2137],
    2,
  );
  v(
    'stupa',
    '密檐砖塔',
    '循塔林间的小路近看塔铭、出檐和塔刹，脚下的路绕开每座塔的基座。',
    [-4621, -83.22, -2110],
    [-4596, -81.95, -2112],
    2,
  );
  v(
    'start',
    '三皇寨南门',
    '从少室山南侧踏上石阶，在好汉坡前仰望山脊。',
    [-4886, -9.12, 3224],
    [-4880, -10.6, 3198],
  );
  v(
    'steps',
    '好汉坡',
    '沿直上的长阶拾级攀升，连过四百八十六级台阶。',
    [-4880, -1.63, 3170],
    [-4880, 13.2, 3136],
  );
  v(
    'south',
    '南天门',
    '石柱和横梁嵌在山壁旁，越过垭口，石道折向禅院。',
    [-4720, 269.1, 2593],
    [-4720, 269.55, 2580],
  );
  v(
    'temple',
    '三皇寨禅院',
    '从院外山道看灰瓦双阁、圆拱石窗和悬在山脊上的石塔。',
    [-4732, 464.4, 2181],
    [-4670, 451, 2161],
    3,
  );
  v(
    'pavilion',
    '嵩山禅院',
    '石阶伸向临崖禅院的外门，步行路线沿门前山道继续向北。',
    [-4696, 443.38, 2165],
    [-4670, 448.84, 2165],
    3,
  );
  v(
    'rock',
    '石门',
    '从分裂的岩块间穿行，石壁转角可见朱红题字。',
    [-4906.3, 494.55, 1772],
    [-4905.8, 496.84, 1759],
    3,
  );
  v(
    'cables',
    '连天吊桥',
    '蓝色钢缆悬在峡谷上空，桥面在跨中轻轻下垂。',
    [-4959, 532, 1557],
    [-4900, 512, 1541],
    3,
  );
  v(
    'bridge',
    '桥上北望',
    '越过两座石门架，穿过吊索间的空隙观察峡谷。',
    [-4900, 514.7, 1566],
    [-4900, 513.4, 1510],
    3,
  );
  v(
    'book',
    '书册崖',
    '层层倾立的浅色石英岩如同书册，步道架在裂隙纵横的绝壁腰间。',
    [-4972, 549, 1146],
    [-4871, 528, 1228],
    3,
  );
  v(
    'plank',
    '悬空栈道',
    '木色栏杆下，混凝土斜撑伸入岩层。扶栏转过眼前的石脊。',
    [-4885.11, 538.91, 1297.36],
    [-4876.82, 535.52, 1274.21],
    3,
  );
  v(
    'panel',
    '崖壁题刻',
    '俯仰之间，石英岩上的题刻与山石间的树丛一同入画。',
    [-4873.378, 538.93, 1360.22],
    [-4869.971, 539.45, 1358],
    3,
  );
  v(
    'lift',
    '少林索道上站',
    '走出石英岩壁，选择从梯子沟步行下山。',
    [-4672, 471, 506],
    [-4649, 466, 480],
    4,
  );
  v(
    'valley',
    '梯子沟',
    '从近在脚下的石道远眺少室山北麓的山谷和林海。',
    [-4989, 283, 31],
    [-5092, 165, -283],
    4,
  );
  v(
    'taishi',
    '太室山',
    '换到东侧太室山，沿山脊远望从林中拔起的白色岩峰。',
    [5152, 884, -1914],
    [5479, 725, -2491],
    5,
  );
  v(
    'summit',
    '峻极峰',
    '在赭色山石间寻到标高 1491.73 米的峻极峰碑，登临太室最高处。',
    [5477.73, 794.51, -2675.84],
    [5480, 792.98, -2684.58],
    5,
  );
  return views;
}
export function buildLandmarks({ scene, height, random, season }) {
  const g = workshop(scene),
    m = finishes(),
    trails = routes();
  const site = {
    trails,
    walk: trails[0].walk,
    views: cameras(),
    obstacles: [],
    airObstacles: [],
    walkwayHeight,
  };
  const a = architecture(g, m, site, random);
  site.steps = buildRoad(g, m, random);
  const trees = vegetation(g, m, random, height);
  shaolin(g, m, a, random);
  site.pagodas = pagodas(g, m, a, random);
  ridge(g, m, a, random, trees, height);
  bookCliff(g, m, a, random, trees);
  g.flush('嵩山');
  const update = pines(scene, g, m, random, season, trees);
  m.light.emissive.setHex(0xe88620);
  m.light.emissiveIntensity = 0.346;
  site.update = (seconds, camera, mode) => {
    update();
    m.light.emissiveIntensity = mode === 'night' ? 3.18 + 0.126 * Math.sin(seconds * 4.11) : 0.346;
    m.glass.emissive.setHex(mode === 'night' ? 0xb14b18 : 0);
    m.glass.emissiveIntensity = 0.58;
  };
  return site;
}
