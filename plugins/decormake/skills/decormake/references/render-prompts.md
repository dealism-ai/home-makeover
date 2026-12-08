# 出图指令与出图后检查

效果图是用户判断"要不要这么做"的最直接证据，所以它必须**像用户自己的房间**，而且**比例和常理都对**。这里是 DecorMake 在 App 里调好的出图指令，按模式选用，再填入这次方案的具体内容。

图像模型对英文指令更稳定：出图 prompt 用英文写，即使和用户的对话是中文。

## 目录
- 通用写法
- 四种模式的规则句
- 完整模板
- 放入具体商品
- 继续修改
- 出图后检查（必做）

## 通用写法

**先定清单，再写 prompt**：出图 prompt 从最终的方案清单生成，不要另起炉灶。照片里看得见的每件大件，清单说保留就写进 Keep，说替换就写替换成什么，说去掉就写 Remove——prompt 和清单不能有一处矛盾（实测：清单说"躺椅留着换个坐垫"，prompt 却让模型换了把新躺椅，用户照图会买错）。后面改了清单，prompt 也跟着改。

新物件的描述也从清单里那件商品抄：颜色、材质、纹理、造型（圆鼓形还是直筒形吊灯、几人位、有无扶手）、尺寸都用商品页上的，不要为了好看另写一个版本（实测：清单是天然黄麻色 LOHALS 地毯，prompt 写成"米白带红边"，用户照清单买回来和图不一样）。尺寸换算成相对关系写进去，prompt 里的尺寸和清单里的要一致。

一条好的出图 prompt 由四段组成，按这个顺序：

1. **模式规则句**（下面选一句，原样用）——告诉模型哪些不能动。
2. **本次方案**——具体到物件：颜色、材质、造型、放在照片里的哪个位置。用照片里的参照物定位（"to the left of the window", "against the wall behind the bed"），并给出相对尺寸（"a sofa about two-thirds the width of that wall", "a floor lamp slightly taller than the window sill"）。模糊的风格词（"cozy", "modern"）帮助很小，具体物件才有用。
   **位置要写禁区**：模型会把东西往宽敞处挪。除了写"放在 A 和 B 之间"，还要写不能占的地方："Nothing stands in front of the curtains; the chair's left edge stays to the right of the right curtain."，并用固定参照物（空调边缘、柜子边缘、窗框）界定。
3. **保留和去掉的东西**——用户说要留的家具、方案里决定保留的东西，一件件点名："Keep the cherry-wood bed frame and the dresser exactly as they are." **照片里看得见的每件大件都要交代去留**：方案没提到的大件，模型会自己决定换掉还是删掉（实测：改造客厅时没提角落的躺椅，它就被删了）。所以没提到的大件要么写进 Keep，要么写进 Remove。
4. **锁机位和光线**（每种模式都加，实测不加时空房间会被拉成更广的视角、窗户挪到画面中间、夜景变白天，房间显得比实际大）：
   `Same camera position, same framing and crop as the photo: do not zoom out, widen the view, or recentre. Keep the same time of day and light direction as the photo.`
5. **收尾**：`Photorealistic interior photograph, realistic proportions, high detail. Avoid: text, lettering or calligraphy in artwork, watermark, people, distorted furniture, warped walls, moved or removed windows and doors, floating objects, objects passing through each other, oversized furniture, blocked doorways.`

## 四种模式的规则句

**房间改造（restyle）**
```
Redesign this existing room. Replace furniture, decor, textiles, lighting fixtures and wall/floor finishes to match the target style. Keep the exact camera angle, room geometry, walls, ceiling height, windows, doors, beams and columns in the same positions.
```

**空房间设计（empty room）**
```
This is an empty or nearly empty room. Furnish and decorate it completely in the target style with a realistic, well-proportioned layout. Do not move or remove walls, windows, doors, radiators or built-in architecture; keep the exact camera angle and perspective.
```
房间里有东西但用户想当空房重新设计时，再加一句：
```
The room currently contains furniture and belongings. Remove all of them first, and design the room as if it were empty. Keep walls, windows, doors and built-in architecture exactly where they are.
```

**随手角落改造（corner）**
```
Edit this photo of a corner of a home. Keep the camera angle, walls, ceiling, floor, windows, doors, trim, light direction and everything outside the corner exactly as they are, unless the makeover below explicitly changes a surface. Look at what is already in the corner first. If it is empty, build the makeover from scratch. If it already holds furniture or belongings, keep the pieces that suit the new purpose, tidy or remove loose clutter and anything in the way, and add only what is still missing; never pile new items on top of existing ones. Everything sits at realistic real-world scale, standing on the floor or fixed to the wall, with believable contact shadows. Match the room's existing light, colours and finishes so the result looks like a real, useful, lived-in space that a person could actually build. Keep doors and walkways clear.
```

**租房改造（renter）**——在上面任一规则句后面追加：
```
This is a rental: keep the existing walls, wall colour, flooring, built-in cabinets and light fixtures' positions unchanged. Only change movable furniture, textiles, rugs, lamps, plants, wall art hung without drilling, and freestanding storage.
```
如果方案里包括"可还原"的表面改动（可移除墙纸、地垫覆盖、窗帘），把它明确写进本次方案，模型才会改。

**窗下有暖气 / 出风口时的窗帘**（实测两轮共 5 张图里有 3 张出错）：只要 prompt 里出现"curtains"，模型就倾向画成落地长帘、把窗户拉高、盖住窗下的暖气和插座。方案里优先用**窗框内的卷帘 / 竹帘 / 罗马帘**，出图 prompt 写 "an inside-mount roller blind / bamboo shade within the window frame"，不写 curtains；确实要用短帘时写明 "café-length curtains that end exactly at the window sill; the wall strip, outlet and heater below the sill stay fully visible"，并且出图后第一件事就检查这里。

**只改一处的小升级**（例如只换窗帘、只加一盏灯）：
```
Edit this photo of a home. Keep the camera angle, layout, furniture, finishes, objects and light exactly as they are. Apply only the single upgrade described below to the matching element in the photo, using real hardware at real-world scale and matching the surrounding materials. Do not add decor or restyle anything else.
```

## 完整模板

```
<模式规则句>
Target style: <风格英文名> <房间英文名>. <风格搜索关键词 2–4 个>.
Color palette: <方案的 3–5 个色值>.
Materials: <材质>. 
Changes: <逐件写本次方案：物件 + 颜色材质 + 位置 + 相对尺寸>.
Keep: <要保留的东西，逐件点名>.
<安全或约束：如 "Curtains stop at the window sill and do not cover the heater below the window.">
Photorealistic interior photograph, natural light, realistic proportions, high detail.
Avoid: <风格卡的 avoid 项>, text, watermark, people, distorted furniture, warped walls, moved or removed windows and doors, floating objects, oversized furniture, blocked doorways.
```

风格信息从 `styles.md` 取；角落改造的现成场景描述在 `corner-templates.md` 的"场景"列，可以直接作为 Changes 的基础，再按用户照片调整。

## 放入具体商品

用户选好了一件具体家具（商品图）想看放进去的样子时，把商品图作为 `--ref` 传给 `render.py`，并在 prompt 里加：
```
The second image shows the exact item to place: keep its shape, material and colour, and ignore its background.
```
再写清它放在哪、相对尺寸多大（由真实尺寸换算：家具宽 ÷ 墙宽 = 占墙宽的比例；家具高和窗台、门把手、门高比）。例："Place this sofa against the wall under the map, centred, taking about 80% of that wall's width; its back is slightly lower than the window sill."

多件商品时**一次放 1–2 件，逐步叠加**：用上一张结果作为下一次的 `--image`。一次塞进 4–5 件，单品会走样。

**商品还原只能做到"款式相近"**（实测）：颜色、材质、整体造型能对上，但模型会按墙的大小自行调整家具，大型组合件尤其明显——一张四模块弧形组合沙发放进去变成了三模块，两端也对调了，在 prompt 里逐个描述模块也没改过来。所以：
- 交付时把商品图和效果图放在一起，写明"款式示意，模块数和细节以商品页为准"。
- 检查时专门比对商品的关键特征（模块数、扶手、腿、颜色）；差别大到会误导用户（比如把 L 型画成一字型）就重出，仍不行就不交付这张，改用平面图证明放不放得下。
- 放不放得下永远以 `floorplan.py` 的计算为准，不以效果图为准——模型会把放不下的东西"缩"到放得下。

## 继续修改

用户看了效果图想改一处（"地毯换浅一点""不要那盏吊灯"）时，以上一张效果图为 `--image`：
```
Edit this interior photo. <用户的修改，翻成具体英文>.
Do not add anything new.
Keep everything else exactly the same — same layout, furniture, camera angle, lighting and style.
Photorealistic.
```

实测经验：
- **删除、换颜色、换材质**很稳。
- **把东西挪到画面里几乎看不到的位置**会失败：模型不动它，还可能顺手加些没要求的小物件。要挪就挪到画面里看得清的地方，并用照片里的参照物写清位置；目标位置不在画面里时，改成"删掉"，在文字里告诉用户放到哪。
- 改完一定再检查一遍有没有多出来的东西（"Do not add anything new" 能减少但不能杜绝）。

## 出图后检查（必做）

**拒用一张图之前，先核实理由**：逐条写出具体缺陷（哪个东西、在画面哪里、和原图或方案哪里不一样），并对照方案确认它真的是缺陷——方案里本来就有的落地灯不算"凭空多出来"，原本就是 3 列 4 排的柜子不算"少了一排"。实测有一张图因为看错被拒，白白少交付一张。

**哪些差异可以写一句说明交付，哪些必须重出**：
- 可以说明后交付：纯外观的小偏差——抱枕颜色、小摆件、吊灯造型略有不同、取景略宽。
- 必须重出（重出仍不行就不交付这张）：东西放错了位置会导致用户照着做错（地垫放在淋浴区里、椅子挡在窗帘前）；把现状问题"美化"掉了（墙面霉斑、起皮、旧瓷砖被画成全新——这是方案做不到的效果，会让用户以为不用处理）；违反模式约束（租房图里墙被刷了色）；prompt 里明确禁止的东西出现了。
- **在图上画红圈、加"别照这个摆"的标注，不算解决**：用户记住的是画面，不是标注。重出两次仍然放错时，用"继续修改"把那件东西从图里**删掉**（删除比挪位置稳定得多），在文字里写清它该放在哪；删掉也不行，就不交付这张图，用尺寸图代替。整个出图过程总共最多 3 次（第一次 + 重出 2 次）。
- 被拒的图放进 `rejected/` 子文件夹，不要和交付的图混在一起。
- 现状问题（霉斑、渗水、裂缝）在 prompt 里写明 "keep the existing <问题> visible as it is"，或者方案里有对应的处理（除霉、换硅胶），图里才可以变干净。

**逐条对照 prompt**：把这张图 prompt 里的每一条 Keep、Remove 和禁令（"Do not add any new lamps"）在图里逐条核对。实测模型会违反明确的禁令（写了不加新灯，还是把墙上的挂杆换成了一盏落地灯），只看"整体像不像"查不出来。

再用 Read 工具**同时看原图和效果图**，做一遍**逐件对照**：把原图里的每件家具和大件物品列出来，逐个看它在效果图里是"还在原位 / 按方案换了 / 按方案去掉 / 没按方案就变了、挪了位置、变大变小或不见了"（挪位最容易漏：拿窗框、门框、空调这类固定参照物比它的左右位置和大小）；再把效果图里多出来的东西列出来。最后一类（没按方案变了、不见了、多出来的）就是要处理的差异——要么重出，要么在回答里**全部**写明，漏写一件，用户就可能照图买错。实测这一步最容易漏的是脚凳、边几、小灯这类小件，以及画面边缘半截的东西（比如悬空的灯罩）。

然后逐项检查。只要有一项不过，就改 prompt 重出（最多再出 2 次）；两次都不过，就不交付这张图，改用平面图和文字说明，并告诉用户出图没达到可信的程度。用户会照着效果图下单，一张比例错误的漂亮图比没有图更糟。

1. **结构和机位**：墙、窗、门、梁柱、层高和原图一致；机位、取景范围、时间段没变。**用数字查**：挑 2–3 个固定的锚点（窗框、门框、靠边的大柜子），估它们在原图和效果图里占画面宽度的位置（例如"衣柜左边缘在 0–25%"），差超过 10% 就是机位变了。反打角度、画面边缘有大件的照片最容易被重新取景。门窗没有消失、移位或凭空多出来；房间仍然有门。
   **位置**：方案里指定了位置的东西，在效果图里确实在那个位置，没占禁区（窗帘前、通道、暖气旁）。效果图和文字说的位置不一样时，用户会照图摆。
2. **保留项**：方案说要保留的家具都还在，样子没变。
3. **比例**：新家具和门（约 200–210cm 高）、窗台、床、插座比，大小合理；沙发没有比墙还宽，椅子没有比桌子高。
4. **常理**：没有悬空的东西、穿模、挡门、挡窗下暖气的布艺、放在通道中间的家具、不合理的灯具位置；没有文字、水印、人。
5. **方案一致**：效果图里的东西和你写进清单、步骤里的东西一一对得上。效果图里出现了方案没有的大件，要么重出，要么在说明里写清楚"图里的 X 不在清单里，可以忽略"。反过来，原图里方案没打算动的大件不见了，也算不一致。放了具体商品的，比对它的关键特征（模块数、扶手、腿、颜色）。
6. **模式约束**：租房模式下墙色、地板、固定柜没被改；角落模式下角落以外没被改。

交付时写上："效果示意，比例为估算，外观以商品页为准。" 回答里关于效果图的每一句说明（"视角略广""位置不变"）都要是对照两张图核实过的，不要凭印象写。
