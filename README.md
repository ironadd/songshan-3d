# 嵩山 · 少林寺与书册崖 ｜ Mount Song

**[在线游览 · Live tour ↗](https://ironadd.github.io/songshan-3d/)**　·　[模型下载 · Blender + GLB](https://github.com/ironadd/songshan-3d/releases/latest/download/songshan-3d-models.zip)　·　[山河入境 · Explore China in 3D](https://ironadd.github.io/)

从少林寺看塔林，沿三皇寨山脊走过连天吊桥，在书册崖看岩层。<br>
[Thread your way through the Pagoda Forest](https://ironadd.github.io/songshan-3d/#pagodas/walk/3/0) near Shaolin Temple. On the ridge trail, cross the suspension bridge and look for the book-like layers of Shuce Cliff.

[![少林寺山门 · Blender 实际模型渲染](docs/preview.jpg)](https://ironadd.github.io/songshan-3d/)

[发行记录](https://github.com/ironadd/songshan-3d/releases)

站在少林寺前，看朱墙上的两扇圆窗和横匾，穿过山门、碑廊和天王殿，一路走到大雄宝殿前。也可以从三皇寨南门出发，登好汉坡，到禅院外远看石峰。穿过石门，沿连天吊桥进入峡谷北侧，走完书册崖腰间的悬空栈道，沿梯子沟下山，经过古柏和塔林回到少林寺。

**1.0.0** 提供 24 个机位和 6 条步行线路。西侧少室山的主线、寺院与塔林支线在山脚相接。东侧太室山另设一段登临峻极峰的山脊路，两个山群之间通过切换机位游览。

## 选择线路

| 路线 | 模型长度 | 沿途看点 |
| --- | ---: | --- |
| [少室山全程](https://ironadd.github.io/songshan-3d/#start/walk/1/0) | 7,016 m | 三皇寨、好汉坡、南天门、禅院外、石门、吊桥、书册崖、梯子沟、塔林西口和少林寺 |
| [少林寺](https://ironadd.github.io/songshan-3d/#shaolin/walk/2/0) | 145 m | 石狮、山门、石碑、天王殿、钟鼓楼和大雄宝殿 |
| [塔林](https://ironadd.github.io/songshan-3d/#pagodas/walk/3/0) | 176 m | 方塔、六角密檐塔、覆钵塔和古柏 |
| [三皇寨山脊](https://ironadd.github.io/songshan-3d/#temple/walk/4/0) | 1,914 m | 从禅院外越过峡谷和临崖栈道，走至少林索道上站 |
| [梯子沟](https://ironadd.github.io/songshan-3d/#lift/walk/5/0) | 3,720 m | 从上站沿山路步行下山，经溪谷和塔林前往寺院 |
| [太室山](https://ironadd.github.io/songshan-3d/#taishi/walk/6/0) | 1,360 m | 山岭石阶、山脊亭、白色岩峰和海拔 1,491.73 米的峻极峰碑 |

- 观景时鼠标或单指拖动旋转，滚轮或双指缩放。点击底栏地名切换景点，也可用左右方向键切换，H 隐藏界面。
- 步行时使用屏幕箭头或 W / S 前后移动，A / D 小幅横移，Shift 加速，拖动环顾，Esc 回到观景。可自动行走、拖动高程剖面或点选地名跳转。展开路线图能看到当前位置，暂停后复制地址可从当前里程继续。
- 切换日出、晴昼、晚霞或月夜，调整云量和山地积雪。合成山风、脚步声默认关闭。推荐使用支持 WebGL 2 的桌面或手机浏览器。

## 地形、建筑和步道

模型采用局部米制坐标，原点北纬 34.4869°、东经 112.981°，基准海拔 700 m。X 向东，Y 向上，Z 向南。[少林寺坐标](https://en.wikipedia.org/wiki/Shaolin_Monastery)、[少室山地形位置](https://mapcarta.com/zt/15933666)和[峻极峰路点](https://www.peakwiki.org/peak.php?pid=735)用于校核两山相对位置。Copernicus DEM GLO-30 高程经投影、插值后形成 1,537 × 1,537 网格，点距 24 m，覆盖约 36.9 km 见方。GLB 保留约 12.3 km 见方的精细山地，Blender 脚本利用同一高程场补足远山。院落、栈道、山顶和峡谷局部另作塑形。

- 常住院按[七进院落的顺序与山门形制](https://zh.wikipedia.org/wiki/少林寺)组织。山门的圆窗木格、门钉、石狮和黑底金字匾额均为独立制作。匾额依传统从右向左阅读，字形来自运行或导出环境中的中文字体。常住院可以穿行到大雄宝殿前，后方建筑主要供远观。
- 塔林参考[现场说明牌与塔身细节](https://gs.ctrip.com/html5/you/travels/100058/4122448.html)，以牌上所列的 248 座为建模数量。程序在游步道之外逐座安排塔位、层数、砖檐、铭牌和塔刹，塔的实际位置和样式未经逐座测量。
- [三皇寨的地貌与好汉坡](https://wap.zhengguannews.cn/html/zgh/403325.html)、[徒步路线](https://www.youxiake.com/gonglue/view?id=3996)和[连天吊桥、南天门、禅院与峰碑实景](https://gs.ctrip.com/html5/you/travels/1445019/4150482.html)用于安排游览顺序和局部比例。好汉坡设 486 级，吊桥模型水平跨度 60 m。为方便横向移动，桥面和部分山路经过加宽。少林索道以站房标示，步行线路沿山道下山。
- [书册崖近景](https://gs.ctrip.com/html5/you/travels/100058/4122448.html)和[太室山岩峰照片](https://commons.wikimedia.org/wiki/File:20240525_Junji_Peak_of_Taishi_Mountain_02.jpg)用于观察石英岩层理。模型按步道弯折生成倾斜岩片、裂缝、风化色差、栏杆和斜撑。景区照片仅用于参考，未当作纹理嵌入项目。

本项目采用 AI 辅助编程和程序化建模，适合交互游览与美术参考。线路长度均按模型三维折线计算，未使用逐点 GPS 轨迹。沿途建筑尺寸、院落陈设、树种、步道接点、崖壁和局部坡度与现场有差异，不能用于户外导航、勘测或文物修复。网页保留实时天气、灯光和声音，导出模型包含实体步道、近景植被、材质与相机，远处树木会适当抽稀。

## 本地运行与导出

建议使用 Node.js 22 和具备中文字体的桌面环境。

```sh
npm ci
npm run dev
npm test
npm run build
npm run export
npm run check:export
blender -b --factory-startup -P tools/blender_scene.py -- --glb exports/songshan-3d.glb
```

生产网页输出到 `dist/`，模型、Blender 工程和主图输出到 `exports/`。Blender 命令可附加 `--samples 8 --width 960 --preview-only` 预览。测试检查高程、塔数、路径衔接、路线净空、人体周围几何、横竖屏转场、树根贴地和网格属性。导出校验另行检查 GLB 内嵌图像、相机、顶点数据和山体接缝。

已附派生高程和程序纹理。如需重新生成，依次执行以下命令，首个脚本需要联网下载公开 DEM 瓦片。

```sh
python -m pip install numpy Pillow scipy
python tools/terrain.py
python tools/shade.py
python tools/stone.py
```

## 许可

原创代码、模型和自制纹理采用 [MIT](LICENSE)。Three.js 见[随附许可](public/THREE-LICENSE.txt)。高程及模型中的派生地形另按 [Copernicus DEM 许可与来源说明](public/DATA.txt)分发，请保留以下声明。

produced using Copernicus WorldDEM-30 © DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights reserved.

The organisations in charge of the Copernicus programme by law or by delegation do not incur any liability for any use of the Copernicus WorldDEM-30.

## 下一站 · Where to next?

<table>
<tr>
<td align="center" width="33%"><a href="https://ironadd.github.io/taishan-3d/"><img width="235" src="https://raw.githubusercontent.com/ironadd/ironadd.github.io/main/assets/taishan.webp" alt="泰山 · Mount Tai"><br><strong>泰山</strong><br><sub>Mount Tai</sub></a><br><a href="https://github.com/ironadd/taishan-3d">源码 · Code</a></td>
<td align="center" width="33%"><a href="https://ironadd.github.io/wudangshan-3d/"><img width="235" src="https://raw.githubusercontent.com/ironadd/ironadd.github.io/main/assets/wudangshan.webp" alt="武当山 · Wudang Mountains"><br><strong>武当山</strong><br><sub>Wudang Mountains</sub></a><br><a href="https://github.com/ironadd/wudangshan-3d">源码 · Code</a></td>
<td align="center" width="33%"><a href="https://ironadd.github.io/huashan-3d/"><img width="235" src="https://raw.githubusercontent.com/ironadd/ironadd.github.io/main/assets/huashan.webp" alt="华山 · Mount Hua"><br><strong>华山</strong><br><sub>Mount Hua</sub></a><br><a href="https://github.com/ironadd/huashan-3d">源码 · Code</a></td>
</tr>
</table>

**[山河入境 · 数字中国 3D 山河](https://ironadd.github.io/)**　·　[查找游线 · Find a route](https://ironadd.github.io/#routes)　·　[系列索引 · All 35 projects](https://github.com/ironadd/ironadd.github.io)

---

**[访问统计说明 · Privacy](https://ironadd.github.io/privacy.html)**　官方演示页只按日期和项目汇总浏览次数，不设置统计 Cookie。自行部署的副本不会上报。

The official demo counts page views by day and project. No analytics cookies. Self-hosted copies do not report.
