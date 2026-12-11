/**
 * 注册土木工程师（岩土）专业考试 · 极速通关复习数据库
 * 当前收录学科：土力学（严格按照 Obsidian 知识大纲 10 章划分）
 * 自动构建时间：2026-12-11T04:02:26.718Z
 */
const EXAM_DATA = {
  "subjects": [
    {
      "id": "soil",
      "title": "土力学",
      "shortTitle": "土力学",
      "icon": "🏗️",
      "badge": "10大章节"
    }
  ],
  "modules": [
    {
      "id": "m1",
      "subjectId": "soil",
      "num": "01",
      "title": "第1章 土的物理性质和工程分类",
      "tagline": "三相组成、物理状态指标、土的结构、工程分类与击实压实性",
      "weight": "土力学基石 · 专业高频 ★★★★★",
      "macroSummary": {
        "logic": "土是由固相（骨架）、液相（孔隙水）、气相（孔隙气）组成的三相分散体系。本章沿【土的形成与三相组成】→【颗粒级配与矿物成分】→【三相换算与物理状态指标】→【土的结构】→【工程分类标准】→【压实性与击实曲线】系统展开。",
        "coreFormulas": [
          {
            "name": "级配良好判据",
            "math": "C_u = \\frac{d_{60}}{d_{10}} \\ge 5 \\quad \\& \\quad C_c = \\frac{d_{30}^2}{d_{60} d_{10}} = 1 \\sim 3"
          },
          {
            "name": "孔隙比与孔隙率",
            "math": "e = \\frac{n}{1-n}, \\quad n = \\frac{e}{1+e}"
          },
          {
            "name": "干密度与干重度",
            "math": "\\rho_d = \\frac{\\rho}{1+w}, \\quad \\gamma_d = \\frac{\\gamma}{1+w}"
          },
          {
            "name": "有效重度(浮重度)",
            "math": "\\gamma' = \\gamma_{sat} - \\gamma_w = \\frac{G_s - 1}{1 + e}\\gamma_w"
          },
          {
            "name": "饱和度与饱和土",
            "math": "S_r = \\frac{w \\cdot G_s}{e} \\times 100\\% \\quad (\\text{饱和时 } e = w \\cdot G_s)"
          },
          {
            "name": "塑性指数与液性指数",
            "math": "I_p = w_L - w_p, \\quad I_L = \\frac{w - w_p}{I_p}"
          },
          {
            "name": "相对密实度",
            "math": "D_r = \\frac{e_{max} - e}{e_{max} - e_{min}}"
          }
        ],
        "mindmapTree": [
          {
            "node": "1.1 土的形成",
            "children": [
              "1.1.1 岩石风化的产物",
              "1.1.2 土的堆积和搬运"
            ]
          },
          {
            "node": "1.2 土的三相组成",
            "children": [
              "1.2 土的三相组成",
              "1.2.1 固体颗粒",
              "1.2.2 土中水",
              "1.2.3 土中气体"
            ]
          },
          {
            "node": "1.3 土的物理状态",
            "children": [
              "1.3.1 土的三相组成的比例关系",
              "1.3.2 土的物理状态指标"
            ]
          },
          {
            "node": "1.4 土的结构",
            "children": [
              "1.4 土的结构",
              "1.4.1 粗粒土的结构",
              "1.4.2 细粒土的结构",
              "1.4.3 反映细粒土结构特性的两种性质"
            ]
          },
          {
            "node": "1.5 土的工程分类",
            "children": [
              "1.5.1 土的工程分类依据",
              "1.5.2 《土工试验方法标准》(GB/T 50123—2019)分类法",
              "1.5.3 《建筑地基基础设计规范》(GB 50007—2011)分类法"
            ]
          },
          {
            "node": "1.6 土的压实性",
            "children": [
              "1.6 土的压实性",
              "1.6.1 细粒土的压实性",
              "1.6.2 粗粒土的压实性"
            ]
          }
        ]
      },
      "traps": [
        "【极易错】四个重度大小严格排序：γsat > γ > γd > γ'，浮重度 γ' 最小，饱和重度 γsat 最大！",
        "【极易错】级配良好必须同时满足 Cu ≥ 5 且 Cc = 1~3，缺一不可！",
        "【极易错】塑性指数 Ip = wL - wp 反映黏性土的黏粒含量与亲水性（工程分类依据）；液性指数 IL = (w - wp)/Ip 反映黏性土的软硬稠度状态！"
      ],
      "flashcards": [
        {
          "id": "pro-fc-m1-1",
          "type": "concept",
          "typeLabel": "🧠 知识导图",
          "q": "土的三相状态（饱和土、干土、非饱和土）是如何根据孔隙充填介质定义的？",
          "a": "• 饱和土：孔隙完全被水充满 ($V_a = 0$)\n• 干土：孔隙完全被气体充满 ($V_w = 0$)\n• 非饱和土：孔隙中水分与气体同时并存。",
          "trap": "土体由固相骨架、液相水、气相气体三相组成，固相起决定作用。"
        },
        {
          "id": "pro-fc-m1-3",
          "type": "formula",
          "typeLabel": "📐 必备公式",
          "q": "土的三大基本实测试验指标是什么？标准烘干温度是多少？",
          "a": "1. 室内实测试验指标：\n• 密度 $\\rho$（环刀法）\n• 土粒比重 $G_s$（比重瓶法）\n• 含水量 $w$（烘干法）\n2. 烘干标准温度：$$105 \\sim 110^\\circ\\text{C}$$",
          "trap": "其余所有物理指标（e, n, ρd, γ'等）均由这三项推算换算得出！"
        },
        {
          "id": "pro-fc-m1-4",
          "type": "formula",
          "typeLabel": "📐 必备公式",
          "q": "孔隙比 e 与孔隙率 n 的相互换算公式是什么？",
          "a": "互换公式：\n$$e = \\frac{n}{1 - n}, \\quad n = \\frac{e}{1 + e} \\times 100\\%$$\n• 孔隙比 $e$: 孔隙体积与土粒体积之比 ($V_v / V_s$)\n• 孔隙率 $n$: 孔隙体积与总体积之比 ($V_v / V$)",
          "trap": "分母区别：e 是比土粒体积 Vs，n 是比总体积 V。"
        },
        {
          "id": "pro-fc-m1-5",
          "type": "formula",
          "typeLabel": "📐 必备公式",
          "q": "干密度 ρd 与干重度 γd 的换算公式是什么？",
          "a": "计算公式：\n$$\\rho_d = \\frac{\\rho}{1 + w}, \\quad \\gamma_d = \\frac{\\gamma}{1 + w}$$\n（式中 $w$ 为土的含水量纯数值，如 $w=20\\%$ 代入 $0.20$）。",
          "trap": "分母必须除以 (1 + w)，不是 (1 - w)！"
        },
        {
          "id": "pro-fc-m1-6",
          "type": "formula",
          "typeLabel": "📐 必备公式",
          "q": "有效重度（浮重度 γ'）的计算公式是什么？数值大约是多少？",
          "a": "1. 计算公式：\n$$\\gamma' = \\gamma_{sat} - \\gamma_w = \\frac{G_s - 1}{1 + e}\\gamma_w$$\n2. 常见数值范围：约 $$9 \\sim 11\\text{ kN/m}^3$$。",
          "trap": "地下水位以下计算有效自重应力时严格采用浮重度 γ'！"
        },
        {
          "id": "pro-fc-m1-7",
          "type": "formula",
          "typeLabel": "📐 必备公式",
          "q": "饱和度 Sr 的计算公式是什么？完全饱和土（Sr=100%）满足什么特有等式？",
          "a": "1. 饱和度公式：\n$$S_r = \\frac{V_w}{V_v} = \\frac{w \\cdot G_s}{e} \\times 100\\%$$\n2. 完全饱和土等式：\n$$e = w \\cdot G_s$$",
          "trap": "完全饱和土孔隙全被水充满，因此孔隙比 e 直接等于含水率乘以比重！"
        },
        {
          "id": "pro-fc-m1-8",
          "type": "trap",
          "typeLabel": "⚠️ 易错雷区",
          "q": "【避坑题眼】土的四个重度指标（饱和、天然、干、浮）大小严格排序如何？哪个最小？",
          "a": "严格排序规律：\n$$\\gamma_{sat} > \\gamma > \\gamma_d > \\gamma'$$\n• 饱和重度 $\\gamma_{sat}$ 最大\n• 浮重度 $\\gamma'$ 最小！",
          "trap": "常考选择题把干重度与浮重度顺序颠倒！浮重度最小。"
        },
        {
          "id": "pro-fc-m1-9",
          "type": "trap",
          "typeLabel": "⚠️ 易错雷区",
          "q": "【避坑题眼】稍湿砂土为什么会产生“假黏聚力”？水浸没后为什么会消失？",
          "a": "1. 产生机理：地下水自由面以上的非饱和砂土孔隙中，毛细角边水弯液面表面张力产生【负孔压吸力】，使砂粒相互受压挤密产生假黏聚力。\n2. 消失原因：完全浸水饱和后，弯液面消失，负孔压变为静水压力，假黏聚力瞬间归零坍塌！",
          "trap": "无黏性土的假黏聚力仅在微湿非饱和状态存在，浸水即消失。"
        },
        {
          "id": "pro-fc-m1-10",
          "type": "concept",
          "typeLabel": "🧠 知识导图",
          "q": "细粒土的絮凝结构与分散结构在成因水质与排列形态上有何区别？海水沉积形成哪种？",
          "a": "• 絮凝结构：在【海水等电解质】水中沉积，分子引力占优，呈絮状团聚、边-面联结，孔隙比大、灵敏度高；\n• 分散结构：在【淡水】中沉积，斥力占优，呈定向平行的层状排列。",
          "trap": "海水沉积形成絮凝结构；淡水沉积形成分散结构。"
        },
        {
          "id": "pro-fc-m1-11",
          "type": "formula",
          "typeLabel": "📐 必备公式",
          "q": "灵敏度 St 分级标准中，灵敏土、很灵敏土与流动(极灵敏)的数值分界线是多少？",
          "a": "• 灵敏：$$4 < S_t \\le 8$$\n• 很灵敏：$$8 < S_t \\le 16$$\n• 流动 (极灵敏)：$$S_t > 16$$",
          "trap": "滨海软黏土通常具有极高灵敏度 (St > 8)。"
        },
        {
          "id": "pro-fc-m1-12",
          "type": "trap",
          "typeLabel": "⚠️ 易错雷区",
          "q": "【避坑题眼】什么是土的触变性？触变性发生的前提条件是什么？",
          "a": "1. 触变性定义：黏性土在【含水量和密度保持不变】的条件下，因受振动扰动而强度骤降，静置一段时间后强度自发逐渐恢复的力学性质。\n2. 前提条件：含水量与密度必须严格恒定不变！",
          "trap": "触变性发生的前提必须是“含水量与密度严格恒定”。"
        },
        {
          "id": "pro-fc-m1-13",
          "type": "concept",
          "typeLabel": "🧠 知识导图",
          "q": "黏性土从固态到流动状态经历的三个界限含水量（缩限ws、塑限wp、液限wL）顺序如何？",
          "a": "状态转变链：\n$$\\text{固态} \\xrightarrow{w_s\\text{ (缩限)}} \\text{半固态} \\xrightarrow{w_p\\text{ (塑限)}} \\text{可塑状态} \\xrightarrow{w_L\\text{ (液限)}} \\text{流动状态}$$\n处于可塑状态的含水量区间即为塑性指数 $I_p$。",
          "trap": "缩限ws是体积停止收缩界限；塑限wp是土条滚搓3mm开裂界限。"
        },
        {
          "id": "pro-fc-m1-14",
          "type": "formula",
          "typeLabel": "📐 必备公式",
          "q": "塑性指数 Ip 计算公式是什么？如何按 Ip 定名为黏土与粉质黏土？",
          "a": "1. 计算公式：$$I_p = w_L - w_p$$\n2. 规范定名界限：\n• $I_p > 17$：定名为【黏土】\n• $10 < I_p \\le 17$：定名为【粉质黏土】",
          "trap": "Ip 是纯数值表示（不带百分号）；反映黏粒含量与结合水多少。"
        },
        {
          "id": "pro-fc-m1-15",
          "type": "formula",
          "typeLabel": "📐 必备公式",
          "q": "液性指数 IL 计算公式是什么？坚硬、硬塑、可塑、软塑、流塑的分界界限是多少？",
          "a": "1. 公式：$$I_L = \\frac{w - w_p}{I_p}$$\n2. 稠度状态划分：\n• $I_L \\le 0$：坚硬\n• $0 < I_L \\le 0.25$：硬塑\n• $0.25 < I_L \\le 0.75$：可塑\n• $0.75 < I_L \\le 1.0$：软塑\n• $I_L > 1.0$：流塑",
          "trap": "天然含水量越高 IL 越大，土质越软。"
        },
        {
          "id": "pro-fc-m1-16",
          "type": "trap",
          "typeLabel": "⚠️ 易错雷区",
          "q": "【避坑题眼】标准贯入试验（SPT）的穿心锤质量与落距是多少？孔底预打的 15cm 计入击数吗？",
          "a": "1. 设备规格：穿心锤质量 63.5 kg，自由落距 76 cm。\n2. 关键陷阱：孔底预打 15 cm 消除沉渣扰动【不计入击数】！随后记录连续贯入 30 cm 的锤击数累计为实测击数 N。",
          "trap": "预打 15cm 不计击数，只计随后贯入 30cm 的锤击数！"
        },
        {
          "id": "pro-fc-m1-17",
          "type": "trap",
          "typeLabel": "⚠️ 易错雷区",
          "q": "【避坑题眼】天然砂土按标贯实测击数 N 分类的四档界限分别是多少？",
          "a": "砂土按标贯击数 N 密实度分类：\n• $N \\le 10$：松散\n• $10 < N \\le 15$：稍密\n• $15 < N \\le 30$：中密\n• $N > 30$：密实",
          "trap": "界限数字：10, 15, 30！"
        },
        {
          "id": "pro-fc-m1-18",
          "type": "concept",
          "typeLabel": "🧠 知识导图",
          "q": "压实土的击实曲线呈什么形态？峰值顶点对应哪两个核心力学控制指标？",
          "a": "1. 曲线形态：呈凸起的驼峰形。\n2. 峰顶对应指标：\n• 纵坐标最高点对应：【最大干密度 $\\rho_{dmax}$】\n• 横坐标对应：【最优含水率 $w_{op}$】（最佳含水量）。",
          "trap": "击实功越大，最大干密度越大，最优含水量越小。"
        },
        {
          "id": "pro-fc-m1-19",
          "type": "formula",
          "typeLabel": "📐 必备公式",
          "q": "压实度（压实系数 Dc）的计算公式是什么？填土施工现场含水率应控制在什么范围？",
          "a": "1. 压实度公式：\n$$D_c = \\frac{\\rho_d}{\\rho_{dmax}}$$\n2. 施工含水量控制范围：\n$$w = w_{op} \\pm (2 \\sim 3)\\%$$",
          "trap": "级配良好粗粒土易压实(ρdmax大wop小)；高塑性黏土难压实(ρdmax小wop大)。"
        },
        {
          "id": "pro-fc-m1-20",
          "type": "trap",
          "typeLabel": "⚠️ 易错雷区",
          "q": "【避坑题眼】为什么击实曲线永远位于饱和线（Sr=100%）下方，且在超大击实功下也绝对不能相交？",
          "a": "原因：机械夯打碾压只能排出连通自由气体，【无法完全排出土颗粒结合水膜封闭隔绝的微小封闭气泡】。\n因此土体饱和度永远不可能达到 100%，击实曲线始终位于饱和线下方，两者在力学上绝不能相交！",
          "trap": "常考判断题：击实曲线与饱和线永远不能相交！"
        },
        {
          "id": "pro-fc-m1-21",
          "type": "concept",
          "typeLabel": "🧠 知识导图",
          "q": "碎石土、砂土、粉土与黏性土在颗粒粒径与塑性指数上的划分界线是什么？",
          "a": "• 碎石土：粒径 $> 2\\text{ mm}$ 颗粒超过总质量 $50\\%$\n• 砂土：粒径 $> 2\\text{ mm}$ 不超 $50\\%$ 且 $> 0.075\\text{ mm}$ 超过 $50\\%$\n• 粉土：粒径 $> 0.075\\text{ mm}$ 不超 $50\\%$ 且 $I_p \\le 10$\n• 黏性土：塑性指数 $I_p > 10$",
          "trap": "按粒径 2mm、0.075mm 以及塑性指数 10 阶梯判别！"
        },
        {
          "id": "pro-fc-m1-22",
          "type": "trap",
          "typeLabel": "⚠️ 易错雷区",
          "q": "【避坑题眼】砂土按粒径由粗到细分类时，定名顺序规则是什么？",
          "a": "砂土分类按以下严格顺序逐级判定，【首先满足者即定名】：\n1. 砾砂（>2mm占25~50%）\n2. 粗砂（>0.5mm占>50%）\n3. 中砂（>0.25mm占>50%）\n4. 细砂（>0.075mm占>85%）\n5. 粉砂（>0.075mm占>50%）\n若同时满足细砂和粗砂，因粗砂在先，定名为粗砂！",
          "trap": "从粗到细首先满足者定名！细砂要求>0.075mm占85%以上。"
        },
        {
          "id": "pro-fc-m1-23",
          "type": "formula",
          "typeLabel": "📐 必备公式",
          "q": "不均匀系数 Cu 与曲率系数 Cc 的计算公式是什么？各反映什么级配特征？",
          "a": "1. 不均匀系数：$$C_u = \\frac{d_{60}}{d_{10}}$$\n2. 曲率系数：$$C_c = \\frac{(d_{30})^2}{d_{10} \\cdot d_{60}}$$\n（式中 $d_{10}, d_{30}, d_{60}$ 分别为小于某粒径土重占总土重 $10\\%, 30\\%, 60\\%$ 的特征粒径）。",
          "trap": "Cu 反映土粒粗细粒径范围的宽窄；Cc 反映级配曲线平滑与阶梯缺失情况。"
        },
        {
          "id": "pro-fc-m1-24",
          "type": "concept",
          "typeLabel": "🧠 知识导图",
          "q": "颗粒级配良好与级配不良的判定准则是什么？",
          "a": "【级配良好判定标准】必须同时满足两大充要条件：\n1. $$C_u \\ge 5$$\n2. $$C_c = 1 \\sim 3$$\n【级配不良判定】：缺少上述任一条件（如 $C_u < 5$ 或 $C_c < 1$ 或 $C_c > 3$），均判定为【级配不良】！",
          "trap": "必须“且”同时满足！仅 Cu≥5 若中间粒径缺失（Cc不在1~3）依然是级配不良！"
        },
        {
          "id": "pro-fc-m1-25",
          "type": "formula",
          "typeLabel": "📐 必备公式",
          "q": "砂土相对密实度 Dr 的计算公式与密实度分类界限是什么？",
          "a": "1. 计算公式：$$D_r = \\frac{e_{max} - e}{e_{max} - e_{min}}$$\n（$e_{max}$为最大孔隙比最松状态，$e_{min}$为最密状态）\n2. 密实度划分界限：\n• $$0 < D_r \\le 0.33$$：松散砂土\n• $$0.33 < D_r \\le 0.67$$：中密砂土\n• $$0.67 < D_r \\le 1.0$$：密实砂土",
          "trap": "注意分子是 (emax - e)，不是 (e - emin)！Dr 越接近 1 越密实。"
        },
        {
          "id": "pro-fc-m1-27",
          "type": "formula",
          "typeLabel": "📐 必备公式",
          "q": "基底附加压力 p0 的计算公式是什么？",
          "a": "计算公式：\n$$p_0 = p_k - \\sigma_c = p_k - \\gamma_m d$$\n（$p_k$: 基底平均总压力; $\\gamma_m$: 埋深范围内土的加权平均重度; $d$: 基础埋深）。",
          "trap": "地下水位以下计算自重应力 σc 时用浮重度 γ'！"
        },
        {
          "id": "pro-fc-m1-2",
          "type": "concept",
          "typeLabel": "🧠 知识导图",
          "q": "三大次生黏土矿物（高岭石、伊利石、蒙脱石）的晶层结构及亲水胀缩性排序如何？哪个胀缩最剧烈？",
          "a": "1. 晶层与联结：\n• 高岭石：1:1 型，强氢键联结，最不易膨胀收缩\n• 伊利石：2:1 型，K+ 钾离子联结，胀缩性中等\n• 蒙脱石：2:1 型，分子引力联结极弱，比表面积巨大 (800 m²/g)\n2. 胀缩性排序：蒙脱石 >> 伊利石 > 高岭石。",
          "trap": "蒙脱石吸水膨胀失水干缩最剧烈，是膨胀土主控矿物！"
        },
        {
          "id": "pro-fc-m1-26",
          "type": "concept",
          "typeLabel": "🧠 知识导图",
          "q": "规范土的工程分类中，碎石土、砂土、粉土与黏性土的划分粒径与界限是什么？",
          "a": "1. 碎石土：粒径 $>2\\text{mm}$ 的颗粒含量超过全重 $50\\%$\n2. 砂土：粒径 $>2\\text{mm}$ 含量不超过 $50\\%$，且粒径 $>0.075\\text{mm}$ 含量超过 $50\\%$\n3. 粉土：粒径 $>0.075\\text{mm}$ 含量不超过 $50\\%$，且塑性指数 $I_p \\le 10$\n4. 黏性土：塑性指数 $I_p > 10$",
          "trap": "粉土的充要条件：0.075mm以下超过50% 且 Ip≤10！"
        }
      ],
      "sections": [
        {
          "id": "sec-01-1",
          "title": "1.1 土的形成",
          "topics": [
            {
              "id": "t-01-1-1",
              "title": "1.1.1 岩石风化的产物",
              "importance": 1,
              "contentHtml": "<div class=\"my-2 px-3 py-2 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-dashed border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs flex items-center gap-2\"><span>📌</span><span><strong>待补充笔记（原书 P.4）</strong></span></div>"
            },
            {
              "id": "t-01-1-2",
              "title": "1.1.2 土的堆积和搬运",
              "importance": 1,
              "contentHtml": "<div class=\"my-2 px-3 py-2 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-dashed border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs flex items-center gap-2\"><span>📌</span><span><strong>待补充笔记（原书 P.5）</strong></span></div>"
            }
          ],
          "flashcards": [
            {
              "id": "pro-fc-m1-1",
              "type": "concept",
              "typeLabel": "🧠 知识导图",
              "q": "土的三相状态（饱和土、干土、非饱和土）是如何根据孔隙充填介质定义的？",
              "a": "• 饱和土：孔隙完全被水充满 ($V_a = 0$)\n• 干土：孔隙完全被气体充满 ($V_w = 0$)\n• 非饱和土：孔隙中水分与气体同时并存。",
              "trap": "土体由固相骨架、液相水、气相气体三相组成，固相起决定作用。"
            },
            {
              "id": "pro-fc-m1-3",
              "type": "formula",
              "typeLabel": "📐 必备公式",
              "q": "土的三大基本实测试验指标是什么？标准烘干温度是多少？",
              "a": "1. 室内实测试验指标：\n• 密度 $\\rho$（环刀法）\n• 土粒比重 $G_s$（比重瓶法）\n• 含水量 $w$（烘干法）\n2. 烘干标准温度：$$105 \\sim 110^\\circ\\text{C}$$",
              "trap": "其余所有物理指标（e, n, ρd, γ'等）均由这三项推算换算得出！"
            },
            {
              "id": "pro-fc-m1-4",
              "type": "formula",
              "typeLabel": "📐 必备公式",
              "q": "孔隙比 e 与孔隙率 n 的相互换算公式是什么？",
              "a": "互换公式：\n$$e = \\frac{n}{1 - n}, \\quad n = \\frac{e}{1 + e} \\times 100\\%$$\n• 孔隙比 $e$: 孔隙体积与土粒体积之比 ($V_v / V_s$)\n• 孔隙率 $n$: 孔隙体积与总体积之比 ($V_v / V$)",
              "trap": "分母区别：e 是比土粒体积 Vs，n 是比总体积 V。"
            },
            {
              "id": "pro-fc-m1-5",
              "type": "formula",
              "typeLabel": "📐 必备公式",
              "q": "干密度 ρd 与干重度 γd 的换算公式是什么？",
              "a": "计算公式：\n$$\\rho_d = \\frac{\\rho}{1 + w}, \\quad \\gamma_d = \\frac{\\gamma}{1 + w}$$\n（式中 $w$ 为土的含水量纯数值，如 $w=20\\%$ 代入 $0.20$）。",
              "trap": "分母必须除以 (1 + w)，不是 (1 - w)！"
            },
            {
              "id": "pro-fc-m1-6",
              "type": "formula",
              "typeLabel": "📐 必备公式",
              "q": "有效重度（浮重度 γ'）的计算公式是什么？数值大约是多少？",
              "a": "1. 计算公式：\n$$\\gamma' = \\gamma_{sat} - \\gamma_w = \\frac{G_s - 1}{1 + e}\\gamma_w$$\n2. 常见数值范围：约 $$9 \\sim 11\\text{ kN/m}^3$$。",
              "trap": "地下水位以下计算有效自重应力时严格采用浮重度 γ'！"
            },
            {
              "id": "pro-fc-m1-7",
              "type": "formula",
              "typeLabel": "📐 必备公式",
              "q": "饱和度 Sr 的计算公式是什么？完全饱和土（Sr=100%）满足什么特有等式？",
              "a": "1. 饱和度公式：\n$$S_r = \\frac{V_w}{V_v} = \\frac{w \\cdot G_s}{e} \\times 100\\%$$\n2. 完全饱和土等式：\n$$e = w \\cdot G_s$$",
              "trap": "完全饱和土孔隙全被水充满，因此孔隙比 e 直接等于含水率乘以比重！"
            },
            {
              "id": "pro-fc-m1-8",
              "type": "trap",
              "typeLabel": "⚠️ 易错雷区",
              "q": "【避坑题眼】土的四个重度指标（饱和、天然、干、浮）大小严格排序如何？哪个最小？",
              "a": "严格排序规律：\n$$\\gamma_{sat} > \\gamma > \\gamma_d > \\gamma'$$\n• 饱和重度 $\\gamma_{sat}$ 最大\n• 浮重度 $\\gamma'$ 最小！",
              "trap": "常考选择题把干重度与浮重度顺序颠倒！浮重度最小。"
            },
            {
              "id": "pro-fc-m1-9",
              "type": "trap",
              "typeLabel": "⚠️ 易错雷区",
              "q": "【避坑题眼】稍湿砂土为什么会产生“假黏聚力”？水浸没后为什么会消失？",
              "a": "1. 产生机理：地下水自由面以上的非饱和砂土孔隙中，毛细角边水弯液面表面张力产生【负孔压吸力】，使砂粒相互受压挤密产生假黏聚力。\n2. 消失原因：完全浸水饱和后，弯液面消失，负孔压变为静水压力，假黏聚力瞬间归零坍塌！",
              "trap": "无黏性土的假黏聚力仅在微湿非饱和状态存在，浸水即消失。"
            },
            {
              "id": "pro-fc-m1-10",
              "type": "concept",
              "typeLabel": "🧠 知识导图",
              "q": "细粒土的絮凝结构与分散结构在成因水质与排列形态上有何区别？海水沉积形成哪种？",
              "a": "• 絮凝结构：在【海水等电解质】水中沉积，分子引力占优，呈絮状团聚、边-面联结，孔隙比大、灵敏度高；\n• 分散结构：在【淡水】中沉积，斥力占优，呈定向平行的层状排列。",
              "trap": "海水沉积形成絮凝结构；淡水沉积形成分散结构。"
            },
            {
              "id": "pro-fc-m1-11",
              "type": "formula",
              "typeLabel": "📐 必备公式",
              "q": "灵敏度 St 分级标准中，灵敏土、很灵敏土与流动(极灵敏)的数值分界线是多少？",
              "a": "• 灵敏：$$4 < S_t \\le 8$$\n• 很灵敏：$$8 < S_t \\le 16$$\n• 流动 (极灵敏)：$$S_t > 16$$",
              "trap": "滨海软黏土通常具有极高灵敏度 (St > 8)。"
            },
            {
              "id": "pro-fc-m1-12",
              "type": "trap",
              "typeLabel": "⚠️ 易错雷区",
              "q": "【避坑题眼】什么是土的触变性？触变性发生的前提条件是什么？",
              "a": "1. 触变性定义：黏性土在【含水量和密度保持不变】的条件下，因受振动扰动而强度骤降，静置一段时间后强度自发逐渐恢复的力学性质。\n2. 前提条件：含水量与密度必须严格恒定不变！",
              "trap": "触变性发生的前提必须是“含水量与密度严格恒定”。"
            },
            {
              "id": "pro-fc-m1-13",
              "type": "concept",
              "typeLabel": "🧠 知识导图",
              "q": "黏性土从固态到流动状态经历的三个界限含水量（缩限ws、塑限wp、液限wL）顺序如何？",
              "a": "状态转变链：\n$$\\text{固态} \\xrightarrow{w_s\\text{ (缩限)}} \\text{半固态} \\xrightarrow{w_p\\text{ (塑限)}} \\text{可塑状态} \\xrightarrow{w_L\\text{ (液限)}} \\text{流动状态}$$\n处于可塑状态的含水量区间即为塑性指数 $I_p$。",
              "trap": "缩限ws是体积停止收缩界限；塑限wp是土条滚搓3mm开裂界限。"
            },
            {
              "id": "pro-fc-m1-14",
              "type": "formula",
              "typeLabel": "📐 必备公式",
              "q": "塑性指数 Ip 计算公式是什么？如何按 Ip 定名为黏土与粉质黏土？",
              "a": "1. 计算公式：$$I_p = w_L - w_p$$\n2. 规范定名界限：\n• $I_p > 17$：定名为【黏土】\n• $10 < I_p \\le 17$：定名为【粉质黏土】",
              "trap": "Ip 是纯数值表示（不带百分号）；反映黏粒含量与结合水多少。"
            },
            {
              "id": "pro-fc-m1-15",
              "type": "formula",
              "typeLabel": "📐 必备公式",
              "q": "液性指数 IL 计算公式是什么？坚硬、硬塑、可塑、软塑、流塑的分界界限是多少？",
              "a": "1. 公式：$$I_L = \\frac{w - w_p}{I_p}$$\n2. 稠度状态划分：\n• $I_L \\le 0$：坚硬\n• $0 < I_L \\le 0.25$：硬塑\n• $0.25 < I_L \\le 0.75$：可塑\n• $0.75 < I_L \\le 1.0$：软塑\n• $I_L > 1.0$：流塑",
              "trap": "天然含水量越高 IL 越大，土质越软。"
            },
            {
              "id": "pro-fc-m1-16",
              "type": "trap",
              "typeLabel": "⚠️ 易错雷区",
              "q": "【避坑题眼】标准贯入试验（SPT）的穿心锤质量与落距是多少？孔底预打的 15cm 计入击数吗？",
              "a": "1. 设备规格：穿心锤质量 63.5 kg，自由落距 76 cm。\n2. 关键陷阱：孔底预打 15 cm 消除沉渣扰动【不计入击数】！随后记录连续贯入 30 cm 的锤击数累计为实测击数 N。",
              "trap": "预打 15cm 不计击数，只计随后贯入 30cm 的锤击数！"
            },
            {
              "id": "pro-fc-m1-17",
              "type": "trap",
              "typeLabel": "⚠️ 易错雷区",
              "q": "【避坑题眼】天然砂土按标贯实测击数 N 分类的四档界限分别是多少？",
              "a": "砂土按标贯击数 N 密实度分类：\n• $N \\le 10$：松散\n• $10 < N \\le 15$：稍密\n• $15 < N \\le 30$：中密\n• $N > 30$：密实",
              "trap": "界限数字：10, 15, 30！"
            },
            {
              "id": "pro-fc-m1-18",
              "type": "concept",
              "typeLabel": "🧠 知识导图",
              "q": "压实土的击实曲线呈什么形态？峰值顶点对应哪两个核心力学控制指标？",
              "a": "1. 曲线形态：呈凸起的驼峰形。\n2. 峰顶对应指标：\n• 纵坐标最高点对应：【最大干密度 $\\rho_{dmax}$】\n• 横坐标对应：【最优含水率 $w_{op}$】（最佳含水量）。",
              "trap": "击实功越大，最大干密度越大，最优含水量越小。"
            },
            {
              "id": "pro-fc-m1-19",
              "type": "formula",
              "typeLabel": "📐 必备公式",
              "q": "压实度（压实系数 Dc）的计算公式是什么？填土施工现场含水率应控制在什么范围？",
              "a": "1. 压实度公式：\n$$D_c = \\frac{\\rho_d}{\\rho_{dmax}}$$\n2. 施工含水量控制范围：\n$$w = w_{op} \\pm (2 \\sim 3)\\%$$",
              "trap": "级配良好粗粒土易压实(ρdmax大wop小)；高塑性黏土难压实(ρdmax小wop大)。"
            },
            {
              "id": "pro-fc-m1-20",
              "type": "trap",
              "typeLabel": "⚠️ 易错雷区",
              "q": "【避坑题眼】为什么击实曲线永远位于饱和线（Sr=100%）下方，且在超大击实功下也绝对不能相交？",
              "a": "原因：机械夯打碾压只能排出连通自由气体，【无法完全排出土颗粒结合水膜封闭隔绝的微小封闭气泡】。\n因此土体饱和度永远不可能达到 100%，击实曲线始终位于饱和线下方，两者在力学上绝不能相交！",
              "trap": "常考判断题：击实曲线与饱和线永远不能相交！"
            },
            {
              "id": "pro-fc-m1-21",
              "type": "concept",
              "typeLabel": "🧠 知识导图",
              "q": "碎石土、砂土、粉土与黏性土在颗粒粒径与塑性指数上的划分界线是什么？",
              "a": "• 碎石土：粒径 $> 2\\text{ mm}$ 颗粒超过总质量 $50\\%$\n• 砂土：粒径 $> 2\\text{ mm}$ 不超 $50\\%$ 且 $> 0.075\\text{ mm}$ 超过 $50\\%$\n• 粉土：粒径 $> 0.075\\text{ mm}$ 不超 $50\\%$ 且 $I_p \\le 10$\n• 黏性土：塑性指数 $I_p > 10$",
              "trap": "按粒径 2mm、0.075mm 以及塑性指数 10 阶梯判别！"
            },
            {
              "id": "pro-fc-m1-22",
              "type": "trap",
              "typeLabel": "⚠️ 易错雷区",
              "q": "【避坑题眼】砂土按粒径由粗到细分类时，定名顺序规则是什么？",
              "a": "砂土分类按以下严格顺序逐级判定，【首先满足者即定名】：\n1. 砾砂（>2mm占25~50%）\n2. 粗砂（>0.5mm占>50%）\n3. 中砂（>0.25mm占>50%）\n4. 细砂（>0.075mm占>85%）\n5. 粉砂（>0.075mm占>50%）\n若同时满足细砂和粗砂，因粗砂在先，定名为粗砂！",
              "trap": "从粗到细首先满足者定名！细砂要求>0.075mm占85%以上。"
            },
            {
              "id": "pro-fc-m1-23",
              "type": "formula",
              "typeLabel": "📐 必备公式",
              "q": "不均匀系数 Cu 与曲率系数 Cc 的计算公式是什么？各反映什么级配特征？",
              "a": "1. 不均匀系数：$$C_u = \\frac{d_{60}}{d_{10}}$$\n2. 曲率系数：$$C_c = \\frac{(d_{30})^2}{d_{10} \\cdot d_{60}}$$\n（式中 $d_{10}, d_{30}, d_{60}$ 分别为小于某粒径土重占总土重 $10\\%, 30\\%, 60\\%$ 的特征粒径）。",
              "trap": "Cu 反映土粒粗细粒径范围的宽窄；Cc 反映级配曲线平滑与阶梯缺失情况。"
            },
            {
              "id": "pro-fc-m1-24",
              "type": "concept",
              "typeLabel": "🧠 知识导图",
              "q": "颗粒级配良好与级配不良的判定准则是什么？",
              "a": "【级配良好判定标准】必须同时满足两大充要条件：\n1. $$C_u \\ge 5$$\n2. $$C_c = 1 \\sim 3$$\n【级配不良判定】：缺少上述任一条件（如 $C_u < 5$ 或 $C_c < 1$ 或 $C_c > 3$），均判定为【级配不良】！",
              "trap": "必须“且”同时满足！仅 Cu≥5 若中间粒径缺失（Cc不在1~3）依然是级配不良！"
            },
            {
              "id": "pro-fc-m1-25",
              "type": "formula",
              "typeLabel": "📐 必备公式",
              "q": "砂土相对密实度 Dr 的计算公式与密实度分类界限是什么？",
              "a": "1. 计算公式：$$D_r = \\frac{e_{max} - e}{e_{max} - e_{min}}$$\n（$e_{max}$为最大孔隙比最松状态，$e_{min}$为最密状态）\n2. 密实度划分界限：\n• $$0 < D_r \\le 0.33$$：松散砂土\n• $$0.33 < D_r \\le 0.67$$：中密砂土\n• $$0.67 < D_r \\le 1.0$$：密实砂土",
              "trap": "注意分子是 (emax - e)，不是 (e - emin)！Dr 越接近 1 越密实。"
            },
            {
              "id": "pro-fc-m1-27",
              "type": "formula",
              "typeLabel": "📐 必备公式",
              "q": "基底附加压力 p0 的计算公式是什么？",
              "a": "计算公式：\n$$p_0 = p_k - \\sigma_c = p_k - \\gamma_m d$$\n（$p_k$: 基底平均总压力; $\\gamma_m$: 埋深范围内土的加权平均重度; $d$: 基础埋深）。",
              "trap": "地下水位以下计算自重应力 σc 时用浮重度 γ'！"
            }
          ]
        },
        {
          "id": "sec-01-2",
          "title": "1.2 土的三相组成",
          "topics": [
            {
              "id": "t-01-2-0",
              "title": "1.2 土的三相组成",
              "importance": 2,
              "contentHtml": "<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">土体的三相构成</h4>\n<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\">土体的三相构成含有: 固相、液相、气相</p>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>固相</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">固体颗粒</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">构成土体骨架</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">起决定作用</span></li></ul>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>液相</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">土中水</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">产生重要影响</span></li></ul>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>气相</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">土中气体</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">起次要作用</span></li></ul>\n<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">土的三相状态</h4>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">1.</span></span><span class=\"flex-1 min-w-0\">饱和土: 土体孔隙完全被水充满</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">2.</span></span><span class=\"flex-1 min-w-0\">干土: 土体孔隙完全被气充满</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">3.</span></span><span class=\"flex-1 min-w-0\">非饱和土: 孔隙中水和气均存在</span></li></ul>"
            },
            {
              "id": "t-01-2-1",
              "title": "1.2.1 固体颗粒",
              "importance": 2,
              "contentHtml": "<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">固体颗粒分类与粒径分析</h4>\n<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\">颗粒分类含有: 粗粒土、细粒土</p>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>粒组(zu3)</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">按颗粒粗细进行分组, 将粒径接近的归成一类</span></li></ul>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>界限粒径</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">巨粒: 粒径 $> 60\\text{ mm}$ (漂石/块石 $> 200\\text{ mm}$, 卵石/碎石 $200 \\sim 60\\text{ mm}$)</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">粗粒: 粒径 $60 \\sim 0.075\\text{ mm}$ (圆砾/角砾 $60 \\sim 2\\text{ mm}$, 砾粒, 砂粒 $2 \\sim 0.075\\text{ mm}$)</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">细粒: 粒径 $\\le 0.075\\text{ mm}$ (粉粒 $0.075 \\sim 0.005\\text{ mm}$, 黏粒 $0.005 \\sim 0.002\\text{ mm}$, 胶粒 $< 0.002\\text{ mm}$)</span></li></ul>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>粗粒土与细粒土</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">粗粒土: 以砾石和砂粒为主要组成的土, 也称无黏性土</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">细粒土: 以粉粒、黏粒和胶粒为主要组成的土, 也称黏性土</span></li></ul>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>粒径级配</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">各粒组的相对含量, 用干土总质量百分数来表示</span></li></ul>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>粒径分析方法</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">筛分法: 适用于粗粒土 (孔径大小不同的标准试验筛)</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">水分法: 适用于细粒土 (常采用比重计法或移液管法)</span></li></ul>\n<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">土的粒径级配累积曲线</h4>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">1.</span></span><span class=\"flex-1 min-w-0\">横坐标为粒径 $d$ (对数刻度), 纵坐标为小于某粒径之土质量百分数 $P(\\%)$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">2.</span></span><span class=\"flex-1 min-w-0\">曲线斜率特征:</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">陡: 相应粒组含量多</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">缓: 相应粒组含量少</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">平台: 相应粒组缺乏</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">3.</span></span><span class=\"flex-1 min-w-0\">特征粒径含有:</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">$d_{60}$: 控制粒径(限制粒径), 小于该粒径的土颗粒质量占总质量的 $60\\%$</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">$d_{50}$: 平均粒径, 小于该粒径的土颗粒质量占总质量的 $50\\%$</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">$d_{30}$: 中值粒径, 小于该粒径的土颗粒质量占总质量的 $30\\%$</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">$d_{10}$: 有效粒径, 小于该粒径的土颗粒质量占总质量的 $10\\%$</span></li></ul>\n<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">粒径级配评定指标</h4>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>不均匀系数($C_u$)</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">$C_u = \\frac{d_{60}}{d_{10}}$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">$C_u \\ge 5$, 称为不均匀土</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">$C_u < 5$, 称为均匀土(均粒土)</span></li></ul>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>曲率系数($C_c$)</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">$C_c = \\frac{d_{30}^2}{d_{60} \\cdot d_{10}}$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">$C_c = 1 \\sim 3$ 为连续级配</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">$C_c > 3$ 或 $C_c < 1$ 为不连续级配</span></li></ul>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>级配良好判定标准</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">必须同时满足① $C_u \\ge 5$ 且② $C_c = 1 \\sim 3$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">如果 $C_u < 5$ 或 $C_c > 3$ 或 $C_c < 1$ 为级配不良的土</span></li></ul>\n<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">土颗粒矿物成分</h4>\n<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\">矿物成分含有: 原生矿物、次生矿物</p>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>原生矿物</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">石英、长石、云母等</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">颗粒一般较粗, 呈粒状 (圆状、浑圆状、棱角状)</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">亲水性弱, 化学性质稳定</span></li></ul>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>次生矿物</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\"><strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">黏土矿物</span></strong>、无定形氧化物胶体、可溶盐</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">颗粒较细, 多呈针状、片状、扁平状</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">具有和原生矿物很不相同的特性, 对黏土性质影响极大</span></li></ul>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>黏土矿物晶体结构</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">黏土矿物是由硅片和铝片构成的晶胞所组叠而成的复合<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">铝-硅酸盐晶体</span></strong></span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">硅片: 硅-氧四面体 ($\\text{Si}^{4+} + 4\\text{O}^{2-}$)</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">铝片: 铝-氢氧八面体 ($\\text{Al}^{3+} + 6\\text{OH}^{-}$)</span></li></ul>\n<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">三大次生黏土矿物对比</h4>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>高岭石(gao1 ling3 shi2)</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">1:1 的两层结构 (一层硅片 + 一层铝片)</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">晶层间通过氢键联结, 联结力强</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">比表面积较小 ($10 \\sim 20\\text{ m}^2/\\text{g}$)</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">颗粒较粗, 不容易吸水膨胀和失水收缩, 亲水能力差</span></li></ul>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>伊利石(yi1 li4 shi2)</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">2:1 的三层结构 (两层硅片夹一层铝片)</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">晶层间通过钾离子 ($\\text{K}^+$) 联结, 联结力较强</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">比表面积中等 ($80 \\sim 100\\text{ m}^2/\\text{g}$)</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">亲水能力中等, 膨胀性与收缩性介于高岭石与蒙脱石之间</span></li></ul>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>蒙脱石(meng2 tuo1 shi2)</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">2:1 的三层结构 (两层硅片夹一层铝片)</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">晶层间依靠水分子和阳离子以分子间引力(范德华力)相联结, 联结力极弱</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">比表面积巨大 (高达 $800\\text{ m}^2/\\text{g}$)</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">亲水能力极强, 极易吸水膨胀和失水干缩开裂</span></li></ul>\n<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">黏土颗粒的带电特性</h4>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">黏土颗粒表面通常带有永久性<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">负电荷</span></strong></span></li></ul>"
            },
            {
              "id": "t-01-2-2",
              "title": "1.2.2 土中水",
              "importance": 2,
              "contentHtml": "<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\">土中水类型含有:</p>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">结晶水</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">结合水</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">强结合水</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">弱结合水</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">自由水</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">毛细水</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">重力水</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">土中冰</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">水蒸气</span></li></ul>\n<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">结晶水</h4>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">存在于矿物内部晶格中的水, 需数百摄氏度高温才能析出</span></li></ul>\n<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">结合水</h4>\n<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\">受颗粒表面<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">电场引力</span></strong>吸引包围在颗粒四周</p>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">不传递静水压力</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">不能任意流动</span></li></ul>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>强结合水</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">紧靠土颗粒表面, 水分子排列致密, 密度 $> 1\\text{ g/cm}^3$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">冰点处于零下几十度</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">完全不能移动, 具有固体的力学特性</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">温度略高于 $100^\\circ\\text{C}$ 时方可蒸发</span></li></ul>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>弱结合水</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">强结合水外围, 受电场引力减弱, 为黏滞水膜</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">外力作用下可以发生黏滞移动</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">不因重力作用而自由流动, 具有显著黏滞性</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">弱结合水的含量决定了黏性土的可塑性</span></li></ul>\n<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">自由水（孔隙水）</h4>\n<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\">不受颗粒电场引力作用的孔隙水</p>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">在重力或压力差下可以自由移动</span></li></ul>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>重力水</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\"><strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">自由水面以下</span></strong>的孔隙自由水</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">在重力作用下在土中自由流动</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">能传递静水压力, 符合水动力学规律</span></li></ul>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>毛细水</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">由于土体孔隙毛细作用升至<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">自由水面以上</span></strong>的水</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">承受表面张力和重力的作用</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\"><strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">假凝聚力</span></strong>: 非饱和土孔隙中的毛细角边水弯液面产生负压吸力, 颗粒受正压力, 使稍湿砂土产生假凝聚力==毛细角边水==</span></li></ul>\n<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">土中冰</h4>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">自由水遇冷冻结形成的冰晶体</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">引起土体冻胀融沉破坏</span></li></ul>"
            },
            {
              "id": "t-01-2-3",
              "title": "1.2.3 土中气体",
              "importance": 2,
              "contentHtml": "<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\">土中气类型含有: 自由气体、封闭气体</p>\n<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">自由气体</h4>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">与大气连通的气体</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">施工受压时直接排出土外, 对土的性质影响不大</span></li></ul>\n<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">封闭气体</h4>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">被土颗粒和水封闭的气体, 不与外界相通</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">显著增加土体的<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">弹性</span></strong></span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">阻塞渗流通道, 降低土的渗透性</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">受压时阻碍排水固结, 延缓地基沉降</span></li></ul>"
            }
          ],
          "flashcards": []
        },
        {
          "id": "sec-01-3",
          "title": "1.3 土的物理状态",
          "topics": [
            {
              "id": "t-01-3-1",
              "title": "1.3.1 土的三相组成的比例关系",
              "importance": 2,
              "contentHtml": "<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\">土的物理性质指标反映土的密实程度与干湿程度</p>\n<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">三相草图诸量</h4>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">质量三项(总质量 $m = m_s + m_w$):</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">气体质量 $m_a \\approx 0$</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">水质量 $m_w$</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">土粒质量 $m_s$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">体积三项 (总体积 $V = V_s + V_w + V_a$, 孔隙体积 $V_v = V_w + V_a$):</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">气体体积 $V_a$</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">水体积 $V_w$</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">土粒体积 $V_s$</span></li></ul>\n<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">三大基本物理性质试验指标</h4>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>三个基本物理性质试验</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">土的密度试验</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">土的比重试验</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">土的含水量试验</span></li></ul>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>土的密度 $\\rho$</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">土单位体积的质量: $\\rho = \\frac{m}{V}$ ($\\text{g/cm}^3$ 或 $\\text{kg/m}^3$)</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">工程上相关指标为土的重度(容重): $\\gamma = \\rho \\cdot g$ ($\\text{kN/m}^3$)</span></li></ul>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>土粒比重 $G_s$ (或 $d_s$)</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">土粒的密度与 $4^\\circ\\text{C}$ 时纯蒸馏水密度的比值: $G_s = \\frac{m_s}{V_s \\cdot \\rho_w}$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">无量纲, 数值上等于土粒密度</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">常见范围: 砂土 $2.65$, 黏性土 $2.70 \\sim 2.75$</span></li></ul>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>土的含水量 $w$</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">土中水的质量与土粒干质量的比值: $w = \\frac{m_w}{m_s} \\times 100\\%$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">标准烘干温度为 $105 \\sim 110^\\circ\\text{C}$</span></li></ul>\n<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">六大计算换算指标</h4>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>干密度 $\\rho_d$ 与干重度 $\\gamma_d$</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">$\\rho_d = \\frac{m_s}{V} = \\frac{\\rho}{1 + w}$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">$\\gamma_d = \\frac{\\gamma}{1 + w}$</span></li></ul>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>饱和密度 $\\rho_{sat}$ 与饱和重度 $\\gamma_{sat}$</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">$\\rho_{sat} = \\frac{m_s + V_v \\cdot \\rho_w}{V} = \\frac{G_s + e}{1 + e} \\rho_w$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">$\\gamma_{sat} = \\frac{G_s + e}{1 + e} \\gamma_w$</span></li></ul>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>有效重度 $\\gamma'$ (浮重度)</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">$\\gamma' = \\gamma_{sat} - \\gamma_w = \\frac{G_s - 1}{1 + e} \\gamma_w$</span></li></ul>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>孔隙比 $e$</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">$e = \\frac{V_v}{V_s}$ (孔隙体积与土粒体积之比)</span></li></ul>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>孔隙率 $n$</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">$n = \\frac{V_v}{V} \\times 100\\% = \\frac{e}{1 + e}$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">$e = \\frac{n}{1 - n}$</span></li></ul>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>饱和度 $S_r$</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">$S_r = \\frac{V_w}{V_v} \\times 100\\% = \\frac{w \\cdot G_s}{e}$</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">稍湿: $S_r \\le 50\\%$</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">很湿: $50\\% < S_r \\le 80\\%$</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">饱和: $S_r > 80\\%$</span></li></ul>\n<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">四个重度大小严格关系</h4>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">$\\gamma_{sat} > \\gamma > \\gamma_d > \\gamma'$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">饱和重度最大, 浮重度最小</span></li></ul>\n<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">《脑海中的三相图》极速推导法</h4>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">1.</span></span><span class=\"flex-1 min-w-0\">设固相土粒体积 $V_s = 1$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">2.</span></span><span class=\"flex-1 min-w-0\">则孔隙体积 $V_v = e$, 总体积 $V = 1 + e$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">3.</span></span><span class=\"flex-1 min-w-0\">土粒质量 $m_s = G_s \\cdot \\rho_w$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">4.</span></span><span class=\"flex-1 min-w-0\">水质量 $m_w = w \\cdot m_s = w \\cdot G_s \\cdot \\rho_w$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">5.</span></span><span class=\"flex-1 min-w-0\">水体积 $V_w = \\frac{m_w}{\\rho_w} = w \\cdot G_s$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">6.</span></span><span class=\"flex-1 min-w-0\">气体体积 $V_a = e - w \\cdot G_s$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">7.</span></span><span class=\"flex-1 min-w-0\">饱和土特征: 孔隙被水充满, $V_a = 0$, 即 $e = w \\cdot G_s$</span></li></ul>"
            },
            {
              "id": "t-01-3-2",
              "title": "1.3.2 土的物理状态指标",
              "importance": 2,
              "contentHtml": "<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">粗粒土的密实状态</h4>\n<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\">粗粒土密实度指标含有:</p>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">孔隙比 $e$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">相对密实度 $D_r$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">标准贯入击数 $N$</span></li></ul>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>相对密实度 $D_r$</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">1.</span></span><span class=\"flex-1 min-w-0\">主要应用：人工填土</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">2.</span></span><span class=\"flex-1 min-w-0\">计算公式:</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">$D_r = \\frac{e_{max} - e}{e_{max} - e_{min}} = \\frac{\\rho_d - \\rho_{dmin}}{\\rho_{dmax} - \\rho_{dmin}} \\cdot \\frac{\\rho_{dmax}}{\\rho_d}$</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">$e_{max}$: 最大孔隙比 (最松状态, 通过长颈漏斗倒入)</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">$e_{min}$: 最小孔隙比 (最密状态, 振动与锤击测得)</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">3.</span></span><span class=\"flex-1 min-w-0\">粗粒土密实度标准:</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">$D_r = 0$: 最松状态</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">$D_r \\le \\frac{1}{3}$: 疏松状态</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">$\\frac{1}{3} < D_r \\le \\frac{2}{3}$: 中密状态</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">$D_r > \\frac{2}{3}$: 密实状态</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">$D_r = 1$: 最密状态</span></li></ul>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>标准贯入试验(SPT)</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">1.</span></span><span class=\"flex-1 min-w-0\">主要应用：天然砂土层（因为不容易现场取样）</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">2.</span></span><span class=\"flex-1 min-w-0\">设备技术规格:</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">穿心锤质量: $63.5\\text{ kg}$</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">自由落距: $76\\text{ cm}$</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">贯入器规格: 对开管外径 $51\\text{ mm}$, 内径 $35\\text{ mm}$, 长 $> 500\\text{ mm}$</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">钻杆规格: 直径 $42\\text{ mm}$, 相对弯曲 $< 1/1000$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">3.</span></span><span class=\"flex-1 min-w-0\">操作要求与锤击数 $N$ 确定:</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">自孔底预打 $15\\text{ cm}$ 不计锤击数 (消除孔底沉渣扰动影响)</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">记录随后连续打入 $30\\text{ cm}$ 的锤击数, 累计即为实测击数 $N$</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">遇密实硬层 50 击尚未打入 $30\\text{ cm}$ 时终止试验, 记录 50 击贯入度 $\\Delta S(\\text{cm})$, 按下式换算: $N = 30 \\times \\frac{50}{\\Delta S}$</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">液化判别试验点要求: 试验点竖向间距宜为 $1.0 \\sim 1.5\\text{ m}$, 每层土试验点数不宜少于 6 个</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">4.</span></span><span class=\"flex-1 min-w-0\">砂土按标贯实测击数 $N$ 分类:</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">$N \\le 10$: 松散</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">$10 < N \\le 15$: 稍密</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">$15 < N \\le 30$: 中密</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">$N > 30$: 密实</span></li></ul>\n<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">黏性土的物理状态(稠度)</h4>\n<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\">黏性土最主要的物理状态特征是<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">稠度(软硬程度)</span></strong></p>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>界限含水量</h5>\n<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\">四种状态与三个界限含水量依次为:</p>\n<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\">$\\text{固态} \\xrightarrow{w_s\\text{（缩限）}} \\text{半固态} \\xrightarrow{w_p\\text{（塑限）}} \\text{可塑状态} \\xrightarrow{w_L\\text{（液限）}} \\text{流动状态}$</p>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">液限 $w_L$: 塑态与流态的界限含水量 (圆锥仪沉入深度 $10\\text{ mm}$ 或 $17\\text{ mm}$)</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">塑限 $w_p$: 半固态与塑态的界限含水量 (土条滚搓至 $3\\text{ mm}$ 产生裂纹断裂)</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">缩限 $w_s$: 水分蒸发体积不再收缩的极限含水量</span></li></ul>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>塑性指数 $I_p$</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">1.</span></span><span class=\"flex-1 min-w-0\">定义公式:</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">$I_p = w_L - w_p$ (以纯数值表示)</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">2.</span></span><span class=\"flex-1 min-w-0\">物理意义:</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">表示土处于塑性状态的含水量范围</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">大体上反映土的弱结合水含量</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">颗粒越细、黏粒含量越多、蒙脱石越多, $I_p$ 越大</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">3.</span></span><span class=\"flex-1 min-w-0\">规范定名分类:</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">$I_p > 17$: 黏土</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">$10 < I_p \\le 17$: 粉质黏土</span></li></ul>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>液性指数 $I_L$</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">1.</span></span><span class=\"flex-1 min-w-0\">定义公式:</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">$I_L = \\frac{w - w_p}{w_L - w_p} = \\frac{w - w_p}{I_p}$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">2.</span></span><span class=\"flex-1 min-w-0\">物理意义:</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">表示天然含水量 $w$ 在液限与塑限之间的相对位置</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">直接反映黏性土天然状态下的软硬程度</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">3.</span></span><span class=\"flex-1 min-w-0\">稠度分类标准:</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">$I_L \\le 0$: 坚硬</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">$0 < I_L \\le 0.25$: 硬塑</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">$0.25 < I_L \\le 0.75$: 可塑</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">$0.75 < I_L \\le 1.0$: 软塑</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">$I_L > 1.0$: 流塑</span></li></ul>"
            }
          ],
          "flashcards": []
        },
        {
          "id": "sec-01-4",
          "title": "1.4 土的结构",
          "topics": [
            {
              "id": "t-01-4-0",
              "title": "1.4 土的结构",
              "importance": 2,
              "contentHtml": "<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\">土的结构类型总览:</p>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">单粒结构（粗粒土）</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">蜂窝结构（细粒土）</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">絮凝结构（细粒土）</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">分散结构（细粒土）</span></li></ul>"
            },
            {
              "id": "t-01-4-1",
              "title": "1.4.1 粗粒土的结构",
              "importance": 2,
              "contentHtml": "<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">单粒结构</h4>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\"><strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">粗粒土</span></strong> (砂土、砾石) 的主要结构形式</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">粒间作用力以<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">重力起决定作用</span></strong></span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">分为疏松状态 (孔隙大、承载力低) 和密实状态 (孔隙小、承载力高)</span></li></ul>"
            },
            {
              "id": "t-01-4-2",
              "title": "1.4.2 细粒土的结构",
              "importance": 2,
              "contentHtml": "<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">蜂窝结构</h4>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\"><strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">细粒土</span></strong>，土中的粉粒在静水中沉降形成的结构</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">颗粒微小, 粒间分子引力大于重力, 接触即黏结停顿</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">孔隙较大, 结构不稳定, 遇振动易坍落</span></li></ul>\n<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">絮凝结构</h4>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\"><strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">细粒土</span></strong>，细黏颗粒、胶粒在电解质水中下沉聚结形成的结构</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\"><strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">海水</span></strong>中沉积形成</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">颗粒间引力大于斥力, 相互碰撞聚结呈絮状团聚, <strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">边-面联结</span></strong></span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">孔隙比极大, 含水率高, 具有极高结构性和灵敏度</span></li></ul>\n<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">分散结构</h4>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\"><strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">细粒土</span></strong></span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\"><strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">淡水</span></strong>中沉积形成</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">水介质中斥力占优势, 颗粒互相排斥、定向平行的<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">层状排列结构</span></strong></span></li></ul>"
            },
            {
              "id": "t-01-4-3",
              "title": "1.4.3 反映细粒土结构特性的两种性质",
              "importance": 2,
              "contentHtml": "<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">土的灵敏度($S_t$)</h4>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">1.</span></span><span class=\"flex-1 min-w-0\">灵敏度反映黏性土<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">原状结构强弱</span></strong>的指标（用来衡量<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">黏土天然结构被扰动之后，强度掉得多不多</span></strong>）</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">2.</span></span><span class=\"flex-1 min-w-0\">定义：（无侧限抗压强度）原状土/重塑土 $S_t = \\frac{q_u}{q_{ur}}$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">3.</span></span><span class=\"flex-1 min-w-0\">灵敏度分级:</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">不灵敏: $S_t \\le 1$</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">低灵敏: $1 < S_t \\le 2$</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">中等灵敏: $2 < S_t \\le 4$</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">灵敏: $4 < S_t \\le 8$</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">很灵敏: $8 < S_t \\le 16$</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">流动(极灵敏): $S_t > 16$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">4.</span></span><span class=\"flex-1 min-w-0\">考点准则:</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">灵敏度越大, 表明土的结构性越强</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">土体受外力扰动破坏后, 其抗剪强度丧失和衰减越严重</span></li></ul>\n<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">触变性</h4>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">定义：黏性土在含水量和密度不变条件下, 因重塑扰动而强度骤降, 静置后逐渐恢复强度的性质</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">触变机理: 扰动打破了结合水膜及颗粒排列平衡, 静置后离子与水分子重排, 凝胶联结再度恢复</span></li></ul>"
            }
          ],
          "flashcards": [
            {
              "id": "pro-fc-m1-2",
              "type": "concept",
              "typeLabel": "🧠 知识导图",
              "q": "三大次生黏土矿物（高岭石、伊利石、蒙脱石）的晶层结构及亲水胀缩性排序如何？哪个胀缩最剧烈？",
              "a": "1. 晶层与联结：\n• 高岭石：1:1 型，强氢键联结，最不易膨胀收缩\n• 伊利石：2:1 型，K+ 钾离子联结，胀缩性中等\n• 蒙脱石：2:1 型，分子引力联结极弱，比表面积巨大 (800 m²/g)\n2. 胀缩性排序：蒙脱石 >> 伊利石 > 高岭石。",
              "trap": "蒙脱石吸水膨胀失水干缩最剧烈，是膨胀土主控矿物！"
            }
          ]
        },
        {
          "id": "sec-01-5",
          "title": "1.5 土的工程分类",
          "topics": [
            {
              "id": "t-01-5-1",
              "title": "1.5.1 土的工程分类依据",
              "importance": 1,
              "contentHtml": "<div class=\"my-2 px-3 py-2 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-dashed border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs flex items-center gap-2\"><span>📌</span><span><strong>待补充笔记（原书 P.34）</strong></span></div>"
            },
            {
              "id": "t-01-5-2",
              "title": "1.5.2 《土工试验方法标准》(GB/T 50123—2019)分类法",
              "importance": 2,
              "contentHtml": "<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\">依据《土的工程分类标准》</p>\n<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">STEP 1 粒组划分</h4>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>巨粒组</h5>\n<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\">漂石粒组（d&gt;200）</p>\n<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\">卵石粒组（60&lt;d≤200）</p>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>粗粒组</h5>\n<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\">砾石粒组（2&lt;d≤60）</p>\n<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\">砂石粒组（0.075&lt;d≤2）</p>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>细粒组</h5>\n<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\">细粒组（d≤0.075）</p>\n<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">STEP 2 土类划分</h4>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>巨粒类土</h5>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>定义</h5>\n<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\">巨粒含量＞15%</p>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>子类</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">巨粒土（15~50】</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">漂石（块石）B</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">卵石（碎石）Cb</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">混合巨粒土（50,75】</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">混合土漂石（块石）BSI</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">混合土卵石（碎石）CbSI</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">巨粒混合土（75,100】</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">漂石（块石）混合土 SIB</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">卵石（碎石）混合土 SICb</span></li></ul>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>粗粒类土</h5>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>定义</h5>\n<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\">粗粒含量＞50%</p>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>子类</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">砾类土（砾粒组含量&gt;砂粒组含量的土）</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">砾 --（细粒含量&lt;5%）</span></li><li class=\"pl-12 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">级配良好砾 GW</span></li><li class=\"pl-12 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">级配不良砾 GP</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">含细粒土砾 --（细粒含量【5,15）） GF</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">细粒土质砾 --（细粒含量【15,50））</span></li><li class=\"pl-12 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">黏土质砾 GC</span></li><li class=\"pl-12 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">粉土质砾 GM</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">砂类土（砂粒组含量&gt;砾粒组含量的土）</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">砂 --（细粒含量&lt;5%）</span></li><li class=\"pl-12 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">级配良好砂 SW</span></li><li class=\"pl-12 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">级配不良砂 SP</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">含细粒土砂 --（细粒含量【5,15））SF</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">细粒土质砂 --（细粒含量【15,50））</span></li><li class=\"pl-12 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">黏土质砂 SC</span></li><li class=\"pl-12 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">粉土质砂 SM</span></li></ul>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>细粒类土</h5>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>定义</h5>\n<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\">细粒含量＞50%</p>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>子类</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">粉土</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">高液限粉土</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">低液限粉土</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">黏土</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">高液限黏土</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">低液限黏土</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">有机质土</span></li></ul>"
            },
            {
              "id": "t-01-5-3",
              "title": "1.5.3 《建筑地基基础设计规范》(GB 50007—2011)分类法",
              "importance": 2,
              "contentHtml": "<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\">工程土体分类含有: 碎石土、砂土、粉土、黏性土、人工填土、特殊土</p>\n<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">碎石土</h4>\n<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\">粒径 $> 2\\text{ mm}$ 颗粒质量超过总质量 $50\\%$ 的土</p>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">漂石、块石</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">漂石: 粒径 $> 200\\text{ mm}$ 占 $> 50\\%$, 圆形/微棱</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">块石: 粒径 $> 200\\text{ mm}$ 占 $> 50\\%$, 棱角形</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">卵石、碎石</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">卵石: 粒径 $> 20\\text{ mm}$ 占 $> 50\\%$, 圆形/微棱</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">碎石: 粒径 $> 20\\text{ mm}$ 占 $> 50\\%$, 棱角形</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">砾石</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">圆砾: 粒径 $> 2\\text{ mm}$ 占 $> 50\\%$, 圆形/微棱</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">角砾: 粒径 $> 2\\text{ mm}$ 占 $> 50\\%$, 棱角形</span></li></ul>\n<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">砂土</h4>\n<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\">粒径 $> 2\\text{ mm}$ 不超 $50\\%$, 且 $> 0.075\\text{ mm}$ 颗粒质量超过总质量 $50\\%$ 的土</p>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">1.</span></span><span class=\"flex-1 min-w-0\">砂土分类(从粗到细顺序判断, 首先满足者定名):</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">砾砂: 粒径 $> 2\\text{ mm}$ 颗粒占 $25\\% \\sim 50\\%$</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">粗砂: 粒径 $> 0.5\\text{ mm}$ 颗粒占 $> 50\\%$</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">中砂: 粒径 $> 0.25\\text{ mm}$ 颗粒占 $> 50\\%$</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">细砂: 粒径 $> 0.075\\text{ mm}$ 颗粒占 $> 85\\%$</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">粉砂: 粒径 $> 0.075\\text{ mm}$ 颗粒占 $> 50\\%$</span></li></ul>\n<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">粉土</h4>\n<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\">粒径 $> 0.075\\text{ mm}$ 不超 $50\\%$, 且塑性指数 $I_p \\le 10$ 的土</p>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">1.</span></span><span class=\"flex-1 min-w-0\">密实度按孔隙比 $e$ 分类:</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">密实: $e < 0.75$</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">中密: $0.75 \\le e \\le 0.90$</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">稍密: $e > 0.90$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">2.</span></span><span class=\"flex-1 min-w-0\">湿度按含水比 $w_r$ 分类:</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">稍湿: $w_r \\le 20\\%$</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">湿: $20\\% < w_r \\le 30\\%$</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">很湿: $w_r > 30\\%$</span></li></ul>\n<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">黏性土</h4>\n<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\">塑性指数 $I_p > 10$ 的土</p>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">粉质黏土: $10 < I_p \\le 17$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">黏土: $I_p > 17$</span></li></ul>\n<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">人工填土</h4>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">素填土: 碎石土、砂土、粉土、黏性土组成, 杂质少</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">杂填土: 含大量建筑垃圾、工业废料或生活垃圾</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">冲填土: 水力机械冲填泥沙淤积沉积形成</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">压实填土: 经过人工或机械分层夯实碾压达规定密实度</span></li></ul>"
            }
          ],
          "flashcards": [
            {
              "id": "pro-fc-m1-26",
              "type": "concept",
              "typeLabel": "🧠 知识导图",
              "q": "规范土的工程分类中，碎石土、砂土、粉土与黏性土的划分粒径与界限是什么？",
              "a": "1. 碎石土：粒径 $>2\\text{mm}$ 的颗粒含量超过全重 $50\\%$\n2. 砂土：粒径 $>2\\text{mm}$ 含量不超过 $50\\%$，且粒径 $>0.075\\text{mm}$ 含量超过 $50\\%$\n3. 粉土：粒径 $>0.075\\text{mm}$ 含量不超过 $50\\%$，且塑性指数 $I_p \\le 10$\n4. 黏性土：塑性指数 $I_p > 10$",
              "trap": "粉土的充要条件：0.075mm以下超过50% 且 Ip≤10！"
            }
          ]
        },
        {
          "id": "sec-01-6",
          "title": "1.6 土的压实性",
          "topics": [
            {
              "id": "t-01-6-0",
              "title": "1.6 土的压实性",
              "importance": 2,
              "contentHtml": "<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">土的压实机理</h4>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">通过夯打、振动、碾压等外力使颗粒重新排列紧密, 排除气体</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">压实效果: 提高抗剪强度, 减小土的压缩性和渗透性</span></li></ul>\n<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">击实曲线特征</h4>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">1.</span></span><span class=\"flex-1 min-w-0\">击实曲线呈凸起的驼峰形</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">2.</span></span><span class=\"flex-1 min-w-0\">峰值顶点对应:</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">最大干密度 $\\rho_{dmax}$</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">最优含水量 $w_{op}$ (最佳含水量)</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">3.</span></span><span class=\"flex-1 min-w-0\">饱和线 ($S_r = 100\\%$):</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">击实曲线始终位于饱和线下方</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">击实曲线与饱和线永远不能相交 (机械压实无法完全排出所有封闭气泡)</span></li></ul>\n<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">压实机理与含水率关系</h4>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">含水量过低（$< w_{op}$）: 颗粒表面结合水膜薄, 引力与摩擦力阻力大, 不易压密, 干密度小</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">最优含水量附近（$= w_{op}$）: 水分起润滑作用, 摩擦阻力减小, 颗粒易挤密, 获得最大干密度</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">含水量过高（$> w_{op}$）: 水和封闭气体占满孔隙, 水不可压缩, 反抗击实功, 干密度反而下降</span></li></ul>\n<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">影响压实效果的因素</h4>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">1.</span></span><span class=\"flex-1 min-w-0\">击实功:</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">击实功增大, 最大干密度增大, 最优含水率减小</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">击实功过大时效果递减, 甚至打碎颗粒破坏结构</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">2.</span></span><span class=\"flex-1 min-w-0\">土质与级配:</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">级配良好的粗砂、砾石土更容易压密, 最大干密度大, 最优含水量低</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">黏粒多、塑性指数高的黏土, 难于压实, 最大干密度小, 最优含水量高</span></li></ul>\n<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">压实施工控制指标</h4>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">1.</span></span><span class=\"flex-1 min-w-0\">压实度 $D_c$ (压实系数 $\\lambda_c$):</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">$D_c = \\frac{\\rho_d}{\\rho_{dmax}}$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">2.</span></span><span class=\"flex-1 min-w-0\">施工含水量控制:</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">填土施工时填料含水量应控制在最优含水量 $w_{op} \\pm 2\\sim 3\\%$ 左右</span></li></ul>"
            },
            {
              "id": "t-01-6-1",
              "title": "1.6.1 细粒土的压实性",
              "importance": 2,
              "contentHtml": "<div class=\"my-2.5 p-3 rounded-xl bg-indigo-50/60 dark:bg-indigo-950/30 border-l-4 border-indigo-500 text-xs sm:text-sm text-slate-700 dark:text-slate-200\"><div class=\"font-bold text-indigo-700 dark:text-indigo-300 mb-1\">💡 详见上文「击实曲线特征」「压实机理与含水率关系」（原书 P.40）</div></div>"
            },
            {
              "id": "t-01-6-2",
              "title": "1.6.2 粗粒土的压实性",
              "importance": 1,
              "contentHtml": "<div class=\"my-2 px-3 py-2 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-dashed border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs flex items-center gap-2\"><span>📌</span><span><strong>待补充教材细化内容（原书 P.43）</strong></span></div>"
            }
          ],
          "flashcards": []
        }
      ]
    },
    {
      "id": "m2",
      "subjectId": "soil",
      "num": "02",
      "title": "第2章 土的渗透性和渗流问题",
      "tagline": "达西定律、渗透试验、层状土等效渗透系数、流网与渗透变形",
      "weight": "渗流与基坑核心 · 专业高频 ★★★★★",
      "macroSummary": {
        "logic": "地下水渗流直接控制基坑降水、坝体渗漏与渗透稳定。本章沿【总水头与水力坡降】→【达西定律与适用条件】→【常/变水头试验】→【成层土等效 kh 与 kv】→【二维渗流流网】→【渗透力与流土/管涌判别】展开。",
        "coreFormulas": [
          {
            "name": "达西渗流定律",
            "math": "v = k \\cdot i, \\quad Q = k \\cdot i \\cdot A = k \\frac{\\Delta h}{L} A"
          },
          {
            "name": "临界水力坡降",
            "math": "i_{cr} = \\frac{\\gamma'}{\\gamma_w} = \\frac{G_s - 1}{1 + e} = (G_s - 1)(1 - n)"
          },
          {
            "name": "成层土等效渗透系数",
            "math": "k_h = \\frac{\\sum k_i H_i}{\\sum H_i} \\text{ (加权)}, \\quad k_v = \\frac{\\sum H_i}{\\sum \\frac{H_i}{k_i}} \\text{ (调和)}, \\quad k_h > k_v"
          },
          {
            "name": "达西定律",
            "math": "v = k \\cdot i, \\quad Q = k \\cdot i \\cdot A"
          },
          {
            "name": "水平等效渗透系数",
            "math": "k_h = \\frac{\\sum k_i H_i}{\\sum H_i}"
          },
          {
            "name": "竖向等效渗透系数",
            "math": "k_v = \\frac{\\sum H_i}{\\sum (H_i / k_i)}"
          }
        ],
        "mindmapTree": [
          {
            "node": "2.1 概述",
            "children": [
              "渗流基本概念（水头组成与水力坡降）"
            ]
          },
          {
            "node": "2.2 土体的渗透性",
            "children": [
              "2.2.1 土体的渗透定律——达西定律",
              "2.2.2 渗透系数的测定和影响因素",
              "2.2.3 层状地基的等效渗透系数"
            ]
          },
          {
            "node": "2.3 二维渗流与流网",
            "children": [
              "2.3.1 平面渗流的控制方程",
              "2.3.2 流网的绘制及应用"
            ]
          },
          {
            "node": "2.4 渗透力和渗透变形",
            "children": [
              "2.4.1 渗透力和临界水力坡降",
              "2.4.2 土的渗透变形(或称渗透稳定)"
            ]
          }
        ]
      },
      "traps": [
        "【极易错】成层土水平等效渗透系数 kh 取加权平均（受粗粒高透水层主导），竖向 kv 取调和平均（受细粒弱透水层主导），恒有 kh > kv！",
        "【极易错】流土发生在黏性土或均匀无黏性土（单粒结构整体浮动），管涌发生在级配不连续的粗细混合无黏性土（细粒被带走）！"
      ],
      "flashcards": [
        {
          "id": "pro-fc-m2-1",
          "type": "concept",
          "typeLabel": "🧠 知识导图",
          "q": "达西渗流定律适用于什么水流状态？粗砂在什么情况下不再适用？",
          "a": "1. 适用状态：仅适用于稳定【层流状态】（中砂、细砂、粉土、黏土）。\n2. 不适用情况：粗砂、砾石在大水力坡降下流速极大，水流转为【紊流】，达西定律不再适用。",
          "trap": "达西定律 v = k·i 仅适用于层流！粗砂及以上大坡降紊流不适用。"
        },
        {
          "id": "pro-fc-m2-2",
          "type": "formula",
          "typeLabel": "📐 必备公式",
          "q": "达西定律的计算公式是什么？常水头试验与变水头试验分别适用于什么土质？",
          "a": "1. 达西公式：$$v = k \\cdot i, \\quad Q = k \\cdot i \\cdot A = k \\frac{\\Delta h}{L} A$$\n2. 渗透试验选用：\n• 常水头法：适用于透水性好的【粗粒土】（砂土、砾石）\n• 变水头法：适用于透水性弱的【细粒土】（粉土、黏性土）",
          "trap": "常水头测粗砂砾石，变水头测粉黏土。"
        },
        {
          "id": "pro-fc-m2-3",
          "type": "formula",
          "typeLabel": "📐 必备公式",
          "q": "临界水力坡降 icr 的计算公式是什么？它由哪些土的指标决定？",
          "a": "临界水力坡降公式：\n$$i_{cr} = \\frac{\\gamma'}{\\gamma_w} = \\frac{G_s - 1}{1 + e} = (G_s - 1)(1 - n)$$\n仅取决于土粒比重 $G_s$ 与孔隙比 $e$（或有效重度 $\\gamma'$），与水头高度无关！",
          "trap": "向上渗透力刚好抵消土体浮重度时的水力坡降！"
        },
        {
          "id": "pro-fc-m2-4",
          "type": "formula",
          "typeLabel": "📐 必备公式",
          "q": "成层土水平向等效渗透系数 kh 与竖向 kv 哪个更大？分别受什么土层主导？",
          "a": "1. 大小关系：必然满足 $$k_h > k_v$$\n2. 主导机制：\n• 水平向 $k_h$: 加权平均，受【高透水粗粒层】主导\n• 竖向 $k_v$: 调和平均，受【低透水阻水层】主导。",
          "trap": "天然沉积成层土水平向渗透能力普遍远大于竖直向！"
        },
        {
          "id": "pro-fc-m2-5",
          "type": "trap",
          "typeLabel": "⚠️ 易错雷区",
          "q": "【避坑题眼】流土破坏与管涌破坏的破坏机理有何本质不同？哪个只发生在级配不良无黏性土？",
          "a": "• 流土：向上的渗透水流将局部表层土体群【同时顶起悬浮破坏】（任何土水力坡降达 icr 都会发生）；\n• 管涌：水流将【细小颗粒穿过粗颗粒孔隙带走形成管孔】（【级配不良无黏性土特有】）。",
          "trap": "流土是群体颗粒悬浮破坏；管涌是细粒在粗粒孔隙中单独流失。"
        }
      ],
      "sections": [
        {
          "id": "sec-02-1",
          "title": "2.1 概述",
          "topics": [
            {
              "id": "t-02-1-1",
              "title": "渗流基本概念（水头组成与水力坡降）",
              "importance": 2,
              "contentHtml": "<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">1.</span></span><span class=\"flex-1 min-w-0\">总水头 $h = z + \\frac{u}{\\gamma_w}$ (位置水头 + 压力水头)</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">2.</span></span><span class=\"flex-1 min-w-0\">水力坡降 $i$:</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">水流沿渗流路径单位长度的水头损失</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">$i = \\frac{\\Delta h}{L}$</span></li></ul>"
            }
          ],
          "flashcards": [
            {
              "id": "pro-fc-m2-1",
              "type": "concept",
              "typeLabel": "🧠 知识导图",
              "q": "达西渗流定律适用于什么水流状态？粗砂在什么情况下不再适用？",
              "a": "1. 适用状态：仅适用于稳定【层流状态】（中砂、细砂、粉土、黏土）。\n2. 不适用情况：粗砂、砾石在大水力坡降下流速极大，水流转为【紊流】，达西定律不再适用。",
              "trap": "达西定律 v = k·i 仅适用于层流！粗砂及以上大坡降紊流不适用。"
            },
            {
              "id": "pro-fc-m2-2",
              "type": "formula",
              "typeLabel": "📐 必备公式",
              "q": "达西定律的计算公式是什么？常水头试验与变水头试验分别适用于什么土质？",
              "a": "1. 达西公式：$$v = k \\cdot i, \\quad Q = k \\cdot i \\cdot A = k \\frac{\\Delta h}{L} A$$\n2. 渗透试验选用：\n• 常水头法：适用于透水性好的【粗粒土】（砂土、砾石）\n• 变水头法：适用于透水性弱的【细粒土】（粉土、黏性土）",
              "trap": "常水头测粗砂砾石，变水头测粉黏土。"
            },
            {
              "id": "pro-fc-m2-3",
              "type": "formula",
              "typeLabel": "📐 必备公式",
              "q": "临界水力坡降 icr 的计算公式是什么？它由哪些土的指标决定？",
              "a": "临界水力坡降公式：\n$$i_{cr} = \\frac{\\gamma'}{\\gamma_w} = \\frac{G_s - 1}{1 + e} = (G_s - 1)(1 - n)$$\n仅取决于土粒比重 $G_s$ 与孔隙比 $e$（或有效重度 $\\gamma'$），与水头高度无关！",
              "trap": "向上渗透力刚好抵消土体浮重度时的水力坡降！"
            },
            {
              "id": "pro-fc-m2-4",
              "type": "formula",
              "typeLabel": "📐 必备公式",
              "q": "成层土水平向等效渗透系数 kh 与竖向 kv 哪个更大？分别受什么土层主导？",
              "a": "1. 大小关系：必然满足 $$k_h > k_v$$\n2. 主导机制：\n• 水平向 $k_h$: 加权平均，受【高透水粗粒层】主导\n• 竖向 $k_v$: 调和平均，受【低透水阻水层】主导。",
              "trap": "天然沉积成层土水平向渗透能力普遍远大于竖直向！"
            }
          ]
        },
        {
          "id": "sec-02-2",
          "title": "2.2 土体的渗透性",
          "topics": [
            {
              "id": "t-02-2-1",
              "title": "2.2.1 土体的渗透定律——达西定律",
              "importance": 2,
              "contentHtml": "<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">达西定律(Darcy's Law)</h4>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">1.</span></span><span class=\"flex-1 min-w-0\">表达式:</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">$v = k \\cdot i$</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">$Q = v \\cdot A = k \\cdot i \\cdot A = k \\cdot \\frac{\\Delta h}{L} \\cdot A$</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">$v$: 渗透流速; $k$: 渗透系数; $i$: 水力坡降; $A$: 过水断面积; $Q$: 渗出水量</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">2.</span></span><span class=\"flex-1 min-w-0\">达西定律适用条件:</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">仅适用于稳定层流状态</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">适用于中砂、细砂、粉砂、黏土（中砂及以内）</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">砾石、卵石或粗砂（粗砂及以上）在大水力坡降下转为紊流, 达西定律不再适用</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">3.</span></span><span class=\"flex-1 min-w-0\">常见土渗透性大小排序:</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">纯砾 $>$ 优质砂砾混合料 $>$ 细砂 $>$ 黏土</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">4.</span></span><span class=\"flex-1 min-w-0\">渗透流速影响因素:</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">与水头差、渗透系数、水力坡降成正比</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">与渗流路径长度成反比</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">与土的重度无关</span></li></ul>\n<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">集水廊道渗流量</h4>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">1.</span></span><span class=\"flex-1 min-w-0\">单宽渗流量: $q = \\frac{k(H^2 - h^2)}{2L}$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">2.</span></span><span class=\"flex-1 min-w-0\">两侧总渗流量: $Q = 2 q L_0$&lt;br&gt;($H$ 为含水层厚度, $h$ 为廊道内水深, $L$ 为廊道影响长度, $L_0$ 为纵向长度)</span></li></ul>"
            },
            {
              "id": "t-02-2-2",
              "title": "2.2.2 渗透系数的测定和影响因素",
              "importance": 2,
              "contentHtml": "<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">渗透试验</h4>\n<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\">测定渗透系数 $k$ 的方法含有: 常水头法、变水头法</p>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>常水头试验法</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">适用于粗粒土 (砂土、砾石)</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">试验全程水头保持不变</span></li></ul>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>变水头试验法</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">适用于细粒土 (粉土、黏性土)</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">水头随时间变化下降</span></li></ul>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>试验温度修正</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">标准水温为 $20^\\circ\\text{C}$，否则需要修正为 $20^\\circ\\text{C}$ 的渗透系数: $k_{20} = k_T \\frac{\\eta_T}{\\eta_{20}}$</span></li></ul>"
            },
            {
              "id": "t-02-2-3",
              "title": "2.2.3 层状地基的等效渗透系数",
              "importance": 2,
              "contentHtml": "<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\">成层土等效渗透系数含有: 水平向渗透系数 $k_h$、竖向渗透系数 $k_v$</p>\n<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">水平向等效渗透系数 $k_h$</h4>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">各土层水力坡降相等: $i_1 = i_2 = \\cdots = i$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">总渗流量等于各层渗流量之和: $q = q_1 + q_2 + \\cdots$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">计算公式 (加权平均): $k_h = \\frac{\\sum k_i H_i}{\\sum H_i}$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">受高透水性粗粒层主导</span></li></ul>\n<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">竖向等效渗透系数 $k_v$</h4>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">连续流速各层相等: $v_1 = v_2 = \\cdots = v$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">总水头损失等于各层水头损失之和: $\\Delta h = \\Delta h_1 + \\Delta h_2 + \\cdots$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">计算公式 (调和平均): $k_v = \\frac{\\sum H_i}{\\sum \\frac{H_i}{k_i}}$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">受低透水性弱透水阻水层主导</span></li></ul>\n<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">两者关系</h4>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">$k_h > k_v$ (天然沉积成层土水平向透水能力大于竖直向)</span></li></ul>"
            }
          ],
          "flashcards": [
            {
              "id": "pro-fc-m2-5",
              "type": "trap",
              "typeLabel": "⚠️ 易错雷区",
              "q": "【避坑题眼】流土破坏与管涌破坏的破坏机理有何本质不同？哪个只发生在级配不良无黏性土？",
              "a": "• 流土：向上的渗透水流将局部表层土体群【同时顶起悬浮破坏】（任何土水力坡降达 icr 都会发生）；\n• 管涌：水流将【细小颗粒穿过粗颗粒孔隙带走形成管孔】（【级配不良无黏性土特有】）。",
              "trap": "流土是群体颗粒悬浮破坏；管涌是细粒在粗粒孔隙中单独流失。"
            }
          ]
        },
        {
          "id": "sec-02-3",
          "title": "2.3 二维渗流与流网",
          "topics": [
            {
              "id": "t-02-3-1",
              "title": "2.3.1 平面渗流的控制方程",
              "importance": 1,
              "contentHtml": "<div class=\"my-2 px-3 py-2 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-dashed border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs flex items-center gap-2\"><span>📌</span><span><strong>待补充笔记（原书 P.63）</strong></span></div>"
            },
            {
              "id": "t-02-3-2",
              "title": "2.3.2 流网的绘制及应用",
              "importance": 1,
              "contentHtml": "<div class=\"my-2 px-3 py-2 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-dashed border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs flex items-center gap-2\"><span>📌</span><span><strong>待补充笔记（原书 P.66）</strong></span></div>"
            }
          ],
          "flashcards": []
        },
        {
          "id": "sec-02-4",
          "title": "2.4 渗透力和渗透变形",
          "topics": [
            {
              "id": "t-02-4-1",
              "title": "2.4.1 渗透力和临界水力坡降",
              "importance": 2,
              "contentHtml": "<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">渗透力 $j$ (动水力)</h4>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">水流对单位体积土骨架产生的拖拽阻力</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">属于体积力, 量纲与水重度一致 ($\\text{kN/m}^3$)</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">数值与水力梯度成正比: $j = \\gamma_w \\cdot i$, 总渗透力 $J = j \\cdot V$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">方向与水流渗流方向严格一致</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">向上渗流引起土体浮动软化, 向下渗流促进土体受压压密</span></li></ul>\n<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">临界水力坡降 $i_{cr}$</h4>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">当向上的渗透力刚好等于土颗粒的有效重度时, 土颗粒处于悬浮状态</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">计算公式: $i_{cr} = \\frac{\\gamma'}{\\gamma_w} = \\frac{G_s - 1}{1 + e} = (G_s - 1)(1 - n)$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">仅与土粒比重 $G_s$ 和孔隙比 $e$ (或有效重度 $\\gamma'$) 有关</span></li></ul>"
            },
            {
              "id": "t-02-4-2",
              "title": "2.4.2 土的渗透变形(或称渗透稳定)",
              "importance": 2,
              "contentHtml": "<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">渗透变形破坏类型</h4>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">破坏类型含有: 流土、管涌、接触冲刷、接触流失</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\"><strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">流土</span></strong>: 在向上的渗透水流作用下, 表层局部土体或颗粒群同时发生悬浮、隆起移动 (流砂现象); 任何土层只要水力坡降达到 $i_{cr}$ 都会发生</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\"><strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">管涌</span></strong>: 在渗流作用下, 级配不良的无黏性土中细小颗粒穿过粗颗粒孔隙移动流失, 逐步形成贯通管道</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\"><strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">接触冲刷</span></strong>: 渗流沿两种不同渗透性土层的接触界面流动, 将细颗粒冲刷带走</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\"><strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">接触流失</span></strong>: 垂直于接触面的渗流将细粒土颗粒带入粗粒土孔隙中</span></li></ul>"
            }
          ],
          "flashcards": []
        }
      ]
    },
    {
      "id": "m3",
      "subjectId": "soil",
      "num": "03",
      "title": "第3章 土体中的应力计算",
      "tagline": "有效应力原理、自重应力、基底压力、附加应力分布与孔压系数",
      "weight": "沉降与强度前提 · 专业必考 ★★★★★",
      "macroSummary": {
        "logic": "土的变形与强度均由有效应力控制。本章沿【有效应力原理】→【成层土与地下水升降时的自重应力】→【中心/偏心荷载基底压力与基底附加压力】→【布辛涅斯克解与角点法附加应力】→【超静孔压与斯肯普顿 A、B 系数】层层推进。",
        "coreFormulas": [
          {
            "name": "竖向有效自重应力",
            "math": "\\sigma'_{cz} = \\sum \\gamma'_i h_i \\quad (\\text{水位以下取 } \\gamma', \\text{海底表面为 0})"
          },
          {
            "name": "轴心受压基底压力",
            "math": "p = \\frac{F_k + G_k}{A} = \\frac{F_k}{A} + \\gamma_G d \\quad (\\gamma_G \\approx 20\\text{ kN/m}^3)"
          },
          {
            "name": "小偏心受压 (e ≤ b/6)",
            "math": "p_{max, min} = \\frac{F_k + G_k}{A} \\left(1 \\pm \\frac{6e}{b}\\right)"
          },
          {
            "name": "大偏心受压 (e > b/6)",
            "math": "p_{max} = \\frac{2(F_k + G_k)}{3 l (b/2 - e)} \\quad (\\text{土不承受拉力产生应力重分布})"
          },
          {
            "name": "基底附加压力",
            "math": "p_0 = p_k - \\sigma_c = p_k - \\gamma_m d"
          },
          {
            "name": "矩形角点法附加应力",
            "math": "\\sigma_z = K_c \\cdot p_0 \\quad (\\text{中心点附加应力是单一角点的 4 倍})"
          },
          {
            "name": "有效应力原理",
            "math": "\\sigma = \\sigma' + u, \\quad \\sigma' = \\sigma - u \\quad (u \\text{ 为中性应力})"
          }
        ],
        "mindmapTree": [
          {
            "node": "3.1 概述",
            "children": [
              "3.1 概述"
            ]
          },
          {
            "node": "3.2 有效应力原理",
            "children": [
              "3.2.1 饱和土中的应力",
              "3.2.2 有效应力原理要点"
            ]
          },
          {
            "node": "3.3 地基的自重应力计算",
            "children": [
              "3.3.1 地基中自重应力计算的基本方法",
              "3.3.2 静水下土的自重应力计算",
              "3.3.3 竖直稳定渗透下自重应力计算"
            ]
          },
          {
            "node": "3.4 基底压力计算",
            "children": [
              "3.4.1 基底压力的分布规律",
              "3.4.2 基底压力的简化计算"
            ]
          },
          {
            "node": "3.5 地基中的附加应力计算",
            "children": [
              "3.5 地基中的附加应力计算",
              "3.5.1 集中荷载作用下的附加应力计算",
              "3.5.2 矩形面积上各种分布荷载作用下的附加应力计算",
              "3.5.3 条形面积上各种分布荷载作用下的附加应力计算",
              "3.5.4 圆形面积竖直均布荷载作用时中心点下的附加应力计算",
              "3.5.5 影响土中附加应力分布的因素"
            ]
          },
          {
            "node": "3.6 超静孔隙水压力与孔隙水压力系数",
            "children": [
              "3.6.1 侧限应力状态下的超静孔隙水压力与渗流固结的概念",
              "3.6.2 三轴应力状态下的孔隙水压力系数",
              "3.6.3 孔隙水压力系数的讨论"
            ]
          }
        ]
      },
      "traps": [
        "【极易错】计算地基沉降用的是【基底附加压力 p0 = p - γm·d】，而非基底总压力 p！",
        "【极易错】地下水位下降时，水位以下原有效自重应力增大（浮重度变为天然重度），极易引起大面积地面沉降！"
      ],
      "flashcards": [
        {
          "id": "pro-fc-m3-1",
          "type": "formula",
          "typeLabel": "📐 必备公式",
          "q": "达西渗流定律表达式是什么？临界水力坡降 icr 计算公式如何推导？",
          "a": "1. 达西定律：$$v = k i = k \\frac{\\Delta h}{L}$$\n（$v$为名义渗流速度，$k$为渗透系数，$i$为水力坡降）\n2. 临界水力坡降推导：有效应力归零（渗流力等于有效重度）时：\n$$j = \\gamma_w i_{cr} = \\gamma' \\implies i_{cr} = \\frac{\\gamma'}{\\gamma_w} = \\frac{G_s - 1}{1 + e}$$",
          "trap": "icr 必须采用浮重度 γ' 除以水的重度 γw！"
        },
        {
          "id": "pro-fc-m3-4",
          "type": "trap",
          "typeLabel": "⚠️ 易错雷区",
          "q": "【避坑题眼】地下水位以上的毛细饱和区，有效自重应力会增大还是减小？为什么？",
          "a": "有效自重应力【反而增大】！\n原因：毛细水受表面张力在水位以上产生负孔压吸力（$u = -\\gamma_w h_c < 0$）。由 $\\sigma' = \\sigma - u = \\sigma + \\gamma_w h_c$，负压吸力转化为土骨架正压力。",
          "trap": "负孔压产生吸力，毛细饱和区土体有效自重应力反而增加！"
        },
        {
          "id": "pro-fc-m3-5",
          "type": "trap",
          "typeLabel": "⚠️ 易错雷区",
          "q": "【避坑题眼】海洋土在海底表面处的有效接触自重应力是多少？海水算不算土自重？",
          "a": "海底表面处的土颗粒接触有效自重应力为【0】！\n上覆数十米海水仅产生各向均等的静水压力，不属于土颗粒自重。海底以下自重仅按海底面以下土层的浮重度与埋深计算。",
          "trap": "海底表面的土颗粒有效自重应力为 0，上覆水不产生土颗粒自重。"
        },
        {
          "id": "pro-fc-m3-6",
          "type": "formula",
          "typeLabel": "📐 必备公式",
          "q": "基础受偏心荷载时，小偏心（e ≤ b/6）最大与最小基底压力公式是什么？",
          "a": "公式：\n$$p_{max, min} = \\frac{F_k + G_k}{A} \\left(1 \\pm \\frac{6e}{b}\\right)$$\n全截面受压，呈梯形分布，边缘 $p_{min} > 0$。",
          "trap": "核心截面界限为 e ≤ b/6！"
        },
        {
          "id": "pro-fc-m3-7",
          "type": "formula",
          "typeLabel": "📐 必备公式",
          "q": "当偏心矩 e > b/6（大偏心）时，基底压力为什么不能用小偏心公式？重分布最大压力公式是什么？",
          "a": "1. 原因：土体不能承受拉应力，小偏心公式计算出的 $p_{min} < 0$（拉力）在实际中表现为基底与土体脱开产生应力重分布。\n2. 重分布公式：\n$$p_{max} = \\frac{2(F_k + G_k)}{3 l (b/2 - e)}$$",
          "trap": "土不能受拉！大偏心 e > b/6 必须按重分布公式计算。"
        },
        {
          "id": "pro-fc-m3-8",
          "type": "trap",
          "typeLabel": "⚠️ 易错雷区",
          "q": "【避坑题眼】基础底面压力验算规范控制准则是什么？偏心时平均应力与最大边缘应力分别不能超过多少？",
          "a": "规范双控准则：\n1. 轴心受压：$$p_k \\le f_a$$\n2. 偏心受压必须【同时满足】：\n• 基底平均压力：$$p_k \\le f_a$$\n• 基底边缘最大压力：$$p_{kmax} \\le 1.2 f_a$$",
          "trap": "偏心时平均值不能超 fa，边缘最大值不能超 1.2fa！"
        },
        {
          "id": "pro-fc-m3-9",
          "type": "concept",
          "typeLabel": "🧠 知识导图",
          "q": "什么是基底附加压力 p0？为什么增加基础埋深能减小附加压力？",
          "a": "1. 概念：基底附加压力是基底总压力减去基础底面标高处原状土的有效自重应力。\n2. 减小机理：基础埋深越深，开挖卸去的土体自重越多（补偿效应），基底净增加的附加荷载相应减小。",
          "trap": "附加压力是引起地基剪切破坏与沉降变形的根本外因！"
        },
        {
          "id": "pro-fc-m3-10",
          "type": "formula",
          "typeLabel": "📐 必备公式",
          "q": "矩形均布荷载角点法计算附加应力时，矩形中心点下的附加应力系数是单只角点的几倍？",
          "a": "【4 倍】！\n因为矩形中心点等同于 4 个尺寸为 $b/2 \\times l/2$ 的子矩形公共角点之和，故相同深度处中心点附加应力系数是单一角点的整整 4 倍。",
          "trap": "中心点系数必乘 4，查表参数取 b/2 与 l/2！"
        },
        {
          "id": "pro-fc-m3-11",
          "type": "trap",
          "typeLabel": "⚠️ 易错雷区",
          "q": "【避坑题眼】矩形三角形分布荷载查表计算附加应力时，边长 b 的选取有何强制规定？",
          "a": "【规范特殊规定】：\n在三角形分布荷载应力系数查表公式中，自变量参数 $b$，【严格规定指三角形分布荷载沿荷载变化方向的基础边长】！\n即使该边长数值大于另一边长，也必须严格将其取为计算基准 $b$。",
          "trap": "三角形荷载的 b 必须是沿荷载变化斜率方向的边长！"
        },
        {
          "id": "pro-fc-m3-12",
          "type": "trap",
          "typeLabel": "⚠️ 易错雷区",
          "q": "【避坑题眼】土体中微观传递的有效应力能否通过测试仪器在现场直接测量？",
          "a": "【不能直接测量】！\n有效应力是假想的通过土颗粒接触面传递的宏观统计应力，工程仪器只能实测【总应力 $\\sigma$】和【孔隙水压力 $u$】，有效应力必须由公式 $\\sigma' = \\sigma - u$ 间接计算得出。",
          "trap": "有效应力是间接算出来的，仪器直接测出的是总应力和孔压。"
        },
        {
          "id": "pro-fc-m3-13",
          "type": "formula",
          "typeLabel": "📐 必备公式",
          "q": "斯肯普顿公式表达式是什么？当埋深 d=0 时条形基础承载力系数 Nc 是多少？",
          "a": "1. 公式：$$P_u = c_u N_c + \\gamma_m d$$\n2. 承载力系数 $N_c$：\n• 当埋深 $d = 0$ 时：$$N_c = 5.14$$\n• 随埋深比增大，条形基础饱和上限为 $N_c = 7.5$。",
          "trap": "埋深为 0 时 Nc = 5.14！"
        },
        {
          "id": "pro-fc-m3-2",
          "type": "concept",
          "typeLabel": "🧠 知识导图",
          "q": "计算地基土中有效自重应力时，起算基准面是哪个标高？",
          "a": "原始自重应力严格从【天然地面】开始起算！\n与基坑开挖深度、室内地面标高、室外设计地坪标高完全无关。",
          "trap": "天然地面起算！即使建筑物地下室挖深 5m，自重应力依然从原天然地面起算。"
        },
        {
          "id": "pro-fc-m3-3",
          "type": "formula",
          "typeLabel": "📐 必备公式",
          "q": "成层土地基竖直向有效自重应力计算公式是什么？地下水以下用什么重度？",
          "a": "公式：$$\\sigma'_{cz} = \\sum_{i=1}^n \\gamma'_i h_i$$\n• 地下水位以上：采用天然重度 $\\gamma$\n• 地下水位以下：严格采用有效浮重度 $\\gamma'$。",
          "trap": "水下计算有效自重应力必须扣除静水压力 u，采用浮重度 γ'！"
        }
      ],
      "sections": [
        {
          "id": "sec-03-1",
          "title": "3.1 概述",
          "topics": [
            {
              "id": "t-03-1-0",
              "title": "3.1 概述",
              "importance": 2,
              "contentHtml": "<div class=\"my-2 px-3 py-2 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-dashed border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs flex items-center gap-2\"><span>📌</span><span><strong>待补充笔记（原书 P.86）</strong></span></div>"
            }
          ],
          "flashcards": [
            {
              "id": "pro-fc-m3-1",
              "type": "formula",
              "typeLabel": "📐 必备公式",
              "q": "达西渗流定律表达式是什么？临界水力坡降 icr 计算公式如何推导？",
              "a": "1. 达西定律：$$v = k i = k \\frac{\\Delta h}{L}$$\n（$v$为名义渗流速度，$k$为渗透系数，$i$为水力坡降）\n2. 临界水力坡降推导：有效应力归零（渗流力等于有效重度）时：\n$$j = \\gamma_w i_{cr} = \\gamma' \\implies i_{cr} = \\frac{\\gamma'}{\\gamma_w} = \\frac{G_s - 1}{1 + e}$$",
              "trap": "icr 必须采用浮重度 γ' 除以水的重度 γw！"
            },
            {
              "id": "pro-fc-m3-4",
              "type": "trap",
              "typeLabel": "⚠️ 易错雷区",
              "q": "【避坑题眼】地下水位以上的毛细饱和区，有效自重应力会增大还是减小？为什么？",
              "a": "有效自重应力【反而增大】！\n原因：毛细水受表面张力在水位以上产生负孔压吸力（$u = -\\gamma_w h_c < 0$）。由 $\\sigma' = \\sigma - u = \\sigma + \\gamma_w h_c$，负压吸力转化为土骨架正压力。",
              "trap": "负孔压产生吸力，毛细饱和区土体有效自重应力反而增加！"
            },
            {
              "id": "pro-fc-m3-5",
              "type": "trap",
              "typeLabel": "⚠️ 易错雷区",
              "q": "【避坑题眼】海洋土在海底表面处的有效接触自重应力是多少？海水算不算土自重？",
              "a": "海底表面处的土颗粒接触有效自重应力为【0】！\n上覆数十米海水仅产生各向均等的静水压力，不属于土颗粒自重。海底以下自重仅按海底面以下土层的浮重度与埋深计算。",
              "trap": "海底表面的土颗粒有效自重应力为 0，上覆水不产生土颗粒自重。"
            },
            {
              "id": "pro-fc-m3-6",
              "type": "formula",
              "typeLabel": "📐 必备公式",
              "q": "基础受偏心荷载时，小偏心（e ≤ b/6）最大与最小基底压力公式是什么？",
              "a": "公式：\n$$p_{max, min} = \\frac{F_k + G_k}{A} \\left(1 \\pm \\frac{6e}{b}\\right)$$\n全截面受压，呈梯形分布，边缘 $p_{min} > 0$。",
              "trap": "核心截面界限为 e ≤ b/6！"
            },
            {
              "id": "pro-fc-m3-7",
              "type": "formula",
              "typeLabel": "📐 必备公式",
              "q": "当偏心矩 e > b/6（大偏心）时，基底压力为什么不能用小偏心公式？重分布最大压力公式是什么？",
              "a": "1. 原因：土体不能承受拉应力，小偏心公式计算出的 $p_{min} < 0$（拉力）在实际中表现为基底与土体脱开产生应力重分布。\n2. 重分布公式：\n$$p_{max} = \\frac{2(F_k + G_k)}{3 l (b/2 - e)}$$",
              "trap": "土不能受拉！大偏心 e > b/6 必须按重分布公式计算。"
            },
            {
              "id": "pro-fc-m3-8",
              "type": "trap",
              "typeLabel": "⚠️ 易错雷区",
              "q": "【避坑题眼】基础底面压力验算规范控制准则是什么？偏心时平均应力与最大边缘应力分别不能超过多少？",
              "a": "规范双控准则：\n1. 轴心受压：$$p_k \\le f_a$$\n2. 偏心受压必须【同时满足】：\n• 基底平均压力：$$p_k \\le f_a$$\n• 基底边缘最大压力：$$p_{kmax} \\le 1.2 f_a$$",
              "trap": "偏心时平均值不能超 fa，边缘最大值不能超 1.2fa！"
            },
            {
              "id": "pro-fc-m3-9",
              "type": "concept",
              "typeLabel": "🧠 知识导图",
              "q": "什么是基底附加压力 p0？为什么增加基础埋深能减小附加压力？",
              "a": "1. 概念：基底附加压力是基底总压力减去基础底面标高处原状土的有效自重应力。\n2. 减小机理：基础埋深越深，开挖卸去的土体自重越多（补偿效应），基底净增加的附加荷载相应减小。",
              "trap": "附加压力是引起地基剪切破坏与沉降变形的根本外因！"
            },
            {
              "id": "pro-fc-m3-10",
              "type": "formula",
              "typeLabel": "📐 必备公式",
              "q": "矩形均布荷载角点法计算附加应力时，矩形中心点下的附加应力系数是单只角点的几倍？",
              "a": "【4 倍】！\n因为矩形中心点等同于 4 个尺寸为 $b/2 \\times l/2$ 的子矩形公共角点之和，故相同深度处中心点附加应力系数是单一角点的整整 4 倍。",
              "trap": "中心点系数必乘 4，查表参数取 b/2 与 l/2！"
            },
            {
              "id": "pro-fc-m3-11",
              "type": "trap",
              "typeLabel": "⚠️ 易错雷区",
              "q": "【避坑题眼】矩形三角形分布荷载查表计算附加应力时，边长 b 的选取有何强制规定？",
              "a": "【规范特殊规定】：\n在三角形分布荷载应力系数查表公式中，自变量参数 $b$，【严格规定指三角形分布荷载沿荷载变化方向的基础边长】！\n即使该边长数值大于另一边长，也必须严格将其取为计算基准 $b$。",
              "trap": "三角形荷载的 b 必须是沿荷载变化斜率方向的边长！"
            },
            {
              "id": "pro-fc-m3-12",
              "type": "trap",
              "typeLabel": "⚠️ 易错雷区",
              "q": "【避坑题眼】土体中微观传递的有效应力能否通过测试仪器在现场直接测量？",
              "a": "【不能直接测量】！\n有效应力是假想的通过土颗粒接触面传递的宏观统计应力，工程仪器只能实测【总应力 $\\sigma$】和【孔隙水压力 $u$】，有效应力必须由公式 $\\sigma' = \\sigma - u$ 间接计算得出。",
              "trap": "有效应力是间接算出来的，仪器直接测出的是总应力和孔压。"
            },
            {
              "id": "pro-fc-m3-13",
              "type": "formula",
              "typeLabel": "📐 必备公式",
              "q": "斯肯普顿公式表达式是什么？当埋深 d=0 时条形基础承载力系数 Nc 是多少？",
              "a": "1. 公式：$$P_u = c_u N_c + \\gamma_m d$$\n2. 承载力系数 $N_c$：\n• 当埋深 $d = 0$ 时：$$N_c = 5.14$$\n• 随埋深比增大，条形基础饱和上限为 $N_c = 7.5$。",
              "trap": "埋深为 0 时 Nc = 5.14！"
            }
          ]
        },
        {
          "id": "sec-03-2",
          "title": "3.2 有效应力原理",
          "topics": [
            {
              "id": "t-03-2-1",
              "title": "3.2.1 饱和土中的应力",
              "importance": 2,
              "contentHtml": "<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">有效应力原理的提出与核心公式</h4>\n<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\">太沙基(K. Terzaghi)在 1925 年确立了现代土力学的基石——有效应力原理</p>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>有效应力核心平衡方程</h5>\n<div class=\"my-2.5 px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800/60 overflow-x-auto text-center text-sm\">$$\\sigma = \\sigma' + u$$</div>\n<div class=\"my-2.5 px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800/60 overflow-x-auto text-center text-sm\">$$\\sigma' = \\sigma - u$$</div>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">$\\sigma$: 作用在土单元平面上的<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">总正应力</span></strong></span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">$\\sigma'$: 经颗粒骨架接触点传递的<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">有效应力</span></strong></span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">$u$: 孔隙中水和气体传递的<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">孔隙流体压力</span></strong>(在饱和土中即为孔隙水压力)</span></li></ul>"
            },
            {
              "id": "t-03-2-2",
              "title": "3.2.2 有效应力原理要点",
              "importance": 2,
              "contentHtml": "<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">有效应力原理两大核心定律</h4>\n<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\">只需要知道定律的名字即可，不需要了解详细内容</p>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>变形与强度决定律</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">土的<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">变形</span></strong>与<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">强度</span></strong>, 完全且唯一取决于<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">土骨架</span></strong>所承担的<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">有效应力</span></strong> $\\sigma'$</span></li></ul>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>孔隙水压力的各向同性受力特性</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">孔隙水是流体, 不承受剪应力, 孔隙水压力在空间各个方向上数值均相等</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">孔隙水压力只能使固体土颗粒本身承受各向均等的流体静压, 由于土颗粒微观矿物本身的压缩刚度极高, 均匀静水压力不会引起土骨架产生任何剪切滑移或宏观压缩变形</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">因此<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">孔隙水压力</span></strong>对变形和强度没有直接影响，称为==中性应力==</span></li></ul>"
            }
          ],
          "flashcards": []
        },
        {
          "id": "sec-03-3",
          "title": "3.3 地基的自重应力计算",
          "topics": [
            {
              "id": "t-03-3-1",
              "title": "3.3.1 地基中自重应力计算的基本方法",
              "importance": 2,
              "contentHtml": "<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">自重应力的基本概念</h4>\n<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\">自重应力是指在修建建筑物以前, 地基中由土体本身的<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">有效重量</span></strong>产生的应力</p>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>自重应力要素</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">目的: 确定地基土体的初始应力状态</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">假定条件: 表面水平的半无限弹性体, 侧向无位移(有侧限应变条件, 一维变形问题)</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">起算点: 原始自重应力严格从<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">天然地面</span></strong>开始起算(与室内外设计标高无关)</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">重度取值规则:</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">地下水位以上采用天然重度 $\\gamma$</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">地下水位以下(无渗流静水条件)采用浮重度 $\\gamma'$</span></li></ul>\n<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">竖直向自重应力($\\sigma_{cz}$)</h4>\n<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\">由于水平地基中各点对称, 竖直面上无剪应力存在, 深度 $z$ 处的竖向自重应力等于单位面积上的土柱重量</p>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>均质地基</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">计算公式: $\\sigma_{cz} = \\gamma z$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">分布规律: 随深度呈直线线性增大, 直线斜率即为土的天然重度 $\\gamma$</span></li></ul>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>成层地基</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">计算公式: $\\sigma_{cz} = \\sum_{i=1}^n \\gamma_i h_i$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">分布规律: 呈折线折返式增大, 在土层分界面和地下水位处发生斜率转折突变</span></li></ul>\n<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">水平向自重应力($\\sigma_{cx}, \\sigma_{cy}$)</h4>\n<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\">由于侧向应变受到完全约束, 水平向自重应力与竖向自重应力存在正比对应关系</p>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>水平应力计算</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">计算公式: $\\sigma_{cx} = \\sigma_{cy} = K_0 \\sigma_{cz}$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">$K_0$: 静止土压力系数(侧压力系数), 无量纲</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">砂土一般取 $0.3 \\sim 0.4$</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">正常固结黏土一般为 $1 - \\sin\\varphi$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">考点准则: 地基土中不仅存在竖向自重应力, 水平向同样存在自重应力</span></li></ul>"
            },
            {
              "id": "t-03-3-2",
              "title": "3.3.2 静水下土的自重应力计算",
              "importance": 2,
              "contentHtml": "<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">地下水与特殊静水条件下的自重应力</h4>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">1.</span></span><span class=\"flex-1 min-w-0\">潜水地下水位以下:</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">土体处于完全浸润受浮力状态, 计算<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">有效自重应力</span></strong>时必须扣除<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">静水压力</span></strong></span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">有效应力公式: $\\sigma'_{cz} = \\sigma_{cz} - u = \\gamma_1 h_1 + (\\gamma_{sat} - \\gamma_w) h_2 = \\gamma_1 h_1 + \\gamma' h_2$</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">潜水水位以下的土中自重应力属于有效应力, 但数值不等于总应力</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">2.</span></span><span class=\"flex-1 min-w-0\">毛细水饱和区(水位以上):</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">毛细水受表面张力作用在水位以上形成负孔隙水压力($u = -\\gamma_w h_c < 0$)</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">有效自重应力计算: $\\sigma'_{cz} = \\sigma_{cz} - u = \\gamma_{sat} z - (-\\gamma_w h_c) = \\gamma_{sat} z + \\gamma_w h_c$</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">负孔压产生吸力, 使毛细饱和区土体的有效自重应力反而增加</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">3.</span></span><span class=\"flex-1 min-w-0\">海洋土与水下地表:</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\"><strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">海底表面</span></strong>处的土颗粒间有效接触应力为 0, 上覆海水仅产生静水压力, 不属于土颗粒的自重应力</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\"><strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">海底以下</span></strong>土层的有效自重应力仅按海底面以下土层的浮重度 $\\gamma'$ 与埋深计算</span></li></ul>\n<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">地下水位变动对自重应力的影响规律</h4>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">1.</span></span><span class=\"flex-1 min-w-0\">地下水位下降:</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">变动前原水位以上的土体: 有效应力保持不变</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">降落区间及以下土体: 原本在水下受浮力作用的土粒转变为受天然重力(浮重度 $\\gamma'$ 变为天然重度 $\\gamma$ 或饱和重度 $\\gamma_{sat}$), 孔隙水压减小, 土的有效应力<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">增大</span></strong></span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">工程效应: 城市过量抽取地下水导致有效应力增大, 是诱发区域地面沉降的主要诱因</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">2.</span></span><span class=\"flex-1 min-w-0\">地下水位上升:</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">水位上升范围内的土体由天然重度转变为受浮力浮重度, 浮力增大, 有效自重应力<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">减小</span></strong></span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">工程效应: 可能引起浅层地基回弹或地基承载力衰减</span></li></ul>"
            },
            {
              "id": "t-03-3-3",
              "title": "3.3.3 竖直稳定渗透下自重应力计算",
              "importance": 1,
              "contentHtml": "<div class=\"my-2 px-3 py-2 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-dashed border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs flex items-center gap-2\"><span>📌</span><span><strong>待补充笔记（原书 P.93）</strong></span></div>"
            }
          ],
          "flashcards": [
            {
              "id": "pro-fc-m3-2",
              "type": "concept",
              "typeLabel": "🧠 知识导图",
              "q": "计算地基土中有效自重应力时，起算基准面是哪个标高？",
              "a": "原始自重应力严格从【天然地面】开始起算！\n与基坑开挖深度、室内地面标高、室外设计地坪标高完全无关。",
              "trap": "天然地面起算！即使建筑物地下室挖深 5m，自重应力依然从原天然地面起算。"
            },
            {
              "id": "pro-fc-m3-3",
              "type": "formula",
              "typeLabel": "📐 必备公式",
              "q": "成层土地基竖直向有效自重应力计算公式是什么？地下水以下用什么重度？",
              "a": "公式：$$\\sigma'_{cz} = \\sum_{i=1}^n \\gamma'_i h_i$$\n• 地下水位以上：采用天然重度 $\\gamma$\n• 地下水位以下：严格采用有效浮重度 $\\gamma'$。",
              "trap": "水下计算有效自重应力必须扣除静水压力 u，采用浮重度 γ'！"
            }
          ]
        },
        {
          "id": "sec-03-4",
          "title": "3.4 基底压力计算",
          "topics": [
            {
              "id": "t-03-4-1",
              "title": "3.4.1 基底压力的分布规律",
              "importance": 2,
              "contentHtml": "<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">基底压力的基本概念</h4>\n<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\">基底压力是指建筑物上部结构自重、基础自重与外荷载共同通过基础传递给地基接触表面的压力(亦称基底接触反力)</p>\n<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">基础刚度对基底压力分布的影响</h4>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>完全柔性基础(如土石坝、大型油罐底板)</h5>\n<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\">基础抗弯刚度趋于零, 能完全随地基变形协调, 基底压力分布形状与作用在其上的上部荷载完全一致</p>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>有限刚度基础(如常规钢筋混凝土柱下独立基础、条形基础、筏板)</h5>\n<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\">介于柔性与刚性之间, 边缘产生局部应力集中</p>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>完全刚性基础(如厚大混凝土深基础、刚性沉井)</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">基础刚度极大不发生弯曲, 弹性地基上呈现“中间小、两端翘起无限大”的<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">马鞍</span></strong>形分布</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">考虑弹塑性屈服后边缘塑性流动转化为边缘有限值的<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">马鞍</span></strong>形分布</span></li></ul>"
            },
            {
              "id": "t-03-4-2",
              "title": "3.4.2 基底压力的简化计算",
              "importance": 2,
              "contentHtml": "<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">==圣维南原理==与基底压力简化假定</h4>\n<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\">圣维南原理表明基础底面<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">应力集中影响</span></strong>随深度衰减极快, 在实际工程设计中通常假定基底压力呈<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">直线分布</span></strong>(平面分布)</p>\n<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">轴心受压基础底面压力</h4>\n<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\">当上部荷载合力通过基础底面形心轴线时, 基底压力呈均匀矩形分布</p>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>轴心受压公式</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">计算公式: $p = \\frac{F_k + G_k}{A}$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">$F_k$: 相应于荷载效应标准组合时, 上部结构传至基础顶面的竖向力值($\\text{kN}$)</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">$G_k$: 基础自重与基础上覆土的总重量($\\text{kN}$), 通常估算为 $G_k = A \\cdot d \\cdot \\gamma_G$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">$\\gamma_G$: 基础及上覆土的加权平均重度, 地下水位以上一般取 $20\\text{ kN/m}^3$, 地下水位以下浮重度取 $10\\text{ kN/m}^3$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">$A$: 基础底面积($\\text{m}^2$)</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">$d$: 基础平均埋置深度($\\text{m}$)</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">条形基础: 沿轴向取 $1\\text{ m}$ 延米计算, 底面积 $A$ 在数值上等于基础宽度 $b$</span></li></ul>\n<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">偏心受压基础底面压力</h4>\n<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\">当外荷载作用线偏离基础底面形心轴线时, 基础产生倾覆弯矩 $M_k$, 基底压力呈非均匀线性分布</p>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>偏心矩计算</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">偏心矩公式: $e = \\frac{M_k}{F_k + G_k}$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">$b$: 沿力矩弯矩作用方向的基础边长; $l$: 垂直于力矩作用方向的基础边长</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">基础底面抵抗矩: 矩形基础 $W = \\frac{l b^2}{6}$; 条形基础(每延米) $W = \\frac{b^2}{6}$; 圆形基础 $W = \\frac{\\pi d^3}{32}$</span></li></ul>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>三种偏心受压状态与计算公式</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\"><strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">小偏心受压($e < \\frac{b}{6}$)</span></strong></span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">基底合力落在基础核心截面以内, 基底压力全截面受压, 呈梯形分布</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">最大与最小压力计算公式:&lt;br&gt;$$p_{max, min} = \\frac{F_k + G_k}{A} \\pm \\frac{M_k}{W} = \\frac{F_k + G_k}{A} \\left(1 \\pm \\frac{6e}{b}\\right)$$</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">条件特征: $p_{min} > 0$, 全截面与地基紧密贴合接触</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\"><strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">临界偏心受压($e = \\frac{b}{6}$)</span></strong></span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">偏心荷载刚好作用在截面核心边缘</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">边缘压力特征: $p_{min} = 0$, $p_{max} = \\frac{2(F_k + G_k)}{A}$, 基底压力呈直角三角形分布</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\"><strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">大偏心受压($e > \\frac{b}{6}$)</span></strong></span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">受压区有效宽度: $a = \\left(\\frac{b}{2} - e\\right)$</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">重分布最大压力计算公式:&lt;br&gt;$$p_{max} = \\frac{2(F_k + G_k)}{3 l a} = \\frac{2(F_k + G_k)}{3 l \\left(\\frac{b}{2} - e\\right)}$$</span></li></ul>\n<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">基底压力验算准则(结合规范要求)</h4>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">1.</span></span><span class=\"flex-1 min-w-0\">轴心荷载作用:</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">验算要求: $p_k \\le f_a$ ($f_a$ 为修正后的地基承载力特征值)</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">2.</span></span><span class=\"flex-1 min-w-0\">偏心荷载作用:</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">验算要求: 必须同时满足① $p_k \\le f_a$ 且② $p_{kmax} \\le 1.2 f_a$</span></li></ul>"
            }
          ],
          "flashcards": []
        },
        {
          "id": "sec-03-5",
          "title": "3.5 地基中的附加应力计算",
          "topics": [
            {
              "id": "t-03-5-0",
              "title": "3.5 地基中的附加应力计算",
              "importance": 2,
              "contentHtml": "<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">附加应力的基本概念</h4>\n<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\">附加应力是指修建建筑物之后, 由外荷载在地基内部各点所诱发引起的应力增量</p>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>附加应力基本属性</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">物理意义: 附加应力是引起地基发生剪切变形、沉降变形乃至失稳破坏的<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">根本外因</span></strong></span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">衰减规律: 地基附加应力随深度 $z$ 的增加而不断向四周扩散, 数值随深度逐渐减小, 呈<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">非线性</span></strong>曲线变化</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">分布方向: 附加应力在竖直方向为主, 但在水平向及剪切向同样存在附加应力分量</span></li></ul>\n<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">基底附加压力($p_0$)</h4>\n<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\">基底附加压力是基底接触总压力与基底处土的有效自重应力之差</p>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>基底附加压力计算公式</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">计算公式: $p_0 = p_k - \\sigma_{c} = p_k - \\gamma_m d$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">$p_k$: 荷载效应标准组合下的基底平均总压力($\\text{kPa}$)</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">$\\sigma_{c}$: 基础底面标高处的土中有效自重应力($\\text{kPa}$)</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">$\\gamma_m$: 基础埋深 $d$ 范围内土的加权平均重度(地下水位以下取浮重度 $\\gamma'$)</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">考点准则: 若基础埋深 $d$ 越大, 卸去的土自重越多, 基底附加压力 $p_0$ 相应减小</span></li></ul>"
            },
            {
              "id": "t-03-5-1",
              "title": "3.5.1 集中荷载作用下的附加应力计算",
              "importance": 2,
              "contentHtml": "<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">竖向集中力作用下的附加应力(布辛内斯克课题)</h4>\n<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\">法国数学家布辛内斯克(J. Boussinesq, 1885)基于半无限弹性半空间各向同性弹性体理论, 推导出了集中力作用下的空间封闭解析解</p>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>布辛内斯克解核心公式（非考点）</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">竖向应力分量公式（不用记忆，这个公式的意义在于说明只需要知道 $R, r, z$ 就能计算<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">集中力</span></strong>作用下的附加应力）:&lt;br&gt;$$\\sigma_z = \\frac{3P}{2\\pi} \\frac{z^3}{R^5} = \\frac{3P}{2\\pi z^2 \\left[1 + \\left(\\frac{r}{z}\\right)^2\\right]^{5/2}} = K \\frac{P}{z^2}$$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">$P$: 作用在地表面的竖直集中荷载($\\text{kN}$)</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">$z$: 计算点距地表的竖直深度($\\text{m}$)</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">$r$: 计算点距集中荷载作用线的水平辐射距离, $r = \\sqrt{x^2 + y^2}$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">$R$: 计算点至集中荷载作用点的空间直线距离, $R = \\sqrt{r^2 + z^2} = \\sqrt{x^2 + y^2 + z^2}$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">$K$: 集中力作用下的竖向应力分布系数, 仅与比值 $r/z$ 有关, 可查表确定</span></li></ul>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>空间附加应力分布规律与应力泡</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">1.</span></span><span class=\"flex-1 min-w-0\">集中力作用线($r = 0$)上:</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">轴对称线上竖向应力最大, $\\sigma_z = \\frac{3P}{2\\pi z^2}$</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">沿深度 $z$ 随深度平方反比递减</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">2.</span></span><span class=\"flex-1 min-w-0\">$r > 0$ 的竖直线上:</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">先增大后减小</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">3.</span></span><span class=\"flex-1 min-w-0\">水平截面($z = \\text{常数}$)上:</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">中间大两边小</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">4.</span></span><span class=\"flex-1 min-w-0\">空间应力泡（$\\sigma_z$ 等值线）:</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">将空间中竖向附加应力值相同的点连接而成的封闭曲面, 形成呈<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">洋葱状</span></strong>向下扩展扩散的等应力球泡</span></li></ul>"
            },
            {
              "id": "t-03-5-2",
              "title": "3.5.2 矩形面积上各种分布荷载作用下的附加应力计算",
              "importance": 2,
              "contentHtml": "<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">矩形面积竖向均布荷载下的附加应力（角点法）</h4>\n<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\">基于布辛内斯克点荷载基本解, 运用微积分沿矩形荷载分布面积积分导出</p>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>角点法与应力分布系数</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">矩形荷载角点底下的竖向附加应力公式:&lt;br&gt;$$\\sigma_z = K_c \\cdot p$$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">$K_c$: 矩形均布荷载角点下的<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">竖向附加应力分布系数</span></strong>, 它是长宽比 $m = l/b$ 和深度宽比 $n = z/b$ 的无量纲函数</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">考点对称关系:</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">矩形中心点下某深度 $z$ 处的附加应力, 等同于将其划分为 4 个边长为 $b/2 \\times l/2$ 的子矩形角点附加应力之和</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">均布荷载下, 相同深度处矩形<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">中心点</span></strong>下的附加应力系数是<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">单一角点</span></strong>下的 <strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">4 倍</span></strong></span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">矩形角点下深度 $z$ 处的附加应力, 是深度 $z/2$ 处中心点附加应力的 1/4</span></li></ul>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>基础宽度对附加应力扩散深度的控制</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">基础宽度 $b$ 对附加应力向深部的扩散具有主导控制作用</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">当基底附加压力 $p_0$ 相同、埋深相同时, 基础宽度 $b$ 越大的基础, 其附加应力在地基中向深处影响的有效深度范围越大, 产生的压缩地基层厚度也越大（易错）</span></li></ul>\n<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">矩形面积竖向三角形分布荷载</h4>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">适用于承受偏心荷载或倾覆力矩的矩形基础</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">应力分布系数查表自变量: 取决于长宽比 $l/b$ 与深宽比 $z/b$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">考点细节: 公式与表格中的自变量参数 $b$, <strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">严格规定指三角形分布荷载沿荷载变化方向的基础边长</span></strong>(即使该边大于另一边长, 亦必须取为计算基准 $b$)</span></li></ul>"
            },
            {
              "id": "t-03-5-3",
              "title": "3.5.3 条形面积上各种分布荷载作用下的附加应力计算",
              "importance": 1,
              "contentHtml": "<div class=\"my-2 px-3 py-2 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-dashed border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs flex items-center gap-2\"><span>📌</span><span><strong>待补充笔记（原书 P.112）</strong></span></div>"
            },
            {
              "id": "t-03-5-4",
              "title": "3.5.4 圆形面积竖直均布荷载作用时中心点下的附加应力计算",
              "importance": 1,
              "contentHtml": "<div class=\"my-2 px-3 py-2 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-dashed border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs flex items-center gap-2\"><span>📌</span><span><strong>待补充笔记（原书 P.119）</strong></span></div>"
            },
            {
              "id": "t-03-5-5",
              "title": "3.5.5 影响土中附加应力分布的因素",
              "importance": 1,
              "contentHtml": "<div class=\"my-2 px-3 py-2 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-dashed border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs flex items-center gap-2\"><span>📌</span><span><strong>待补充笔记（原书 P.120；基础宽度对扩散深度的影响亦可参见 3.5.2）</strong></span></div>"
            }
          ],
          "flashcards": []
        },
        {
          "id": "sec-03-6",
          "title": "3.6 超静孔隙水压力与孔隙水压力系数",
          "topics": [
            {
              "id": "t-03-6-1",
              "title": "3.6.1 侧限应力状态下的超静孔隙水压力与渗流固结的概念",
              "importance": 2,
              "contentHtml": "<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">饱和土地基加荷过程中的超孔压消散机理</h4>\n<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\">在饱和黏性土地基上<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">快速</span></strong>施加外部荷载时, 土体经历初始加荷到完全排水固结的时间演化历程</p>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>固结时程三阶段</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">1.</span></span><span class=\"flex-1 min-w-0\">初始加荷瞬间($t = 0$):</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">饱和黏性土渗透性极弱, 孔隙水来不及排出</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">外加荷载全部由不可压缩的孔隙水承担, 转化为==超静孔隙水压力==($\\Delta u = \\Delta \\sigma$)</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">土体骨架有效应力尚未增加($\\Delta \\sigma' = 0$), 地基瞬时沉降很小, 抗剪强度不发生增长</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">2.</span></span><span class=\"flex-1 min-w-0\">固结进行阶段($0 < t < \\infty$):</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">在水力梯度驱动下, 孔隙水通过渗流路径向外逐步排出</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">超静孔隙水压力逐渐消散下降($\\Delta u \\downarrow$)</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">外部荷载连续不断地向土骨架转移, 有效应力逐步增长($\\Delta \\sigma' \\uparrow$)</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">土体孔隙体积持续压缩变密, 地基固结沉降持续发生, 土的抗剪强度随有效应力增加而不断提高</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">3.</span></span><span class=\"flex-1 min-w-0\">固结完成终点($t \\to \\infty$):</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">超静孔隙水压力完全消散为零($\\Delta u = 0$)</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">外荷载引起的应力增量全部转化为土骨架的有效应力增量($\\Delta \\sigma' = \\Delta \\sigma$)</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">土体主固结变形完全终结, 抗剪强度达到该应力水平下的最终极限值</span></li></ul>"
            },
            {
              "id": "t-03-6-2",
              "title": "3.6.2 三轴应力状态下的孔隙水压力系数",
              "importance": 1,
              "contentHtml": "<div class=\"my-2 px-3 py-2 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-dashed border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs flex items-center gap-2\"><span>📌</span><span><strong>待补充笔记（原书 P.125）</strong></span></div>"
            },
            {
              "id": "t-03-6-3",
              "title": "3.6.3 孔隙水压力系数的讨论",
              "importance": 1,
              "contentHtml": "<div class=\"my-2 px-3 py-2 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-dashed border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs flex items-center gap-2\"><span>📌</span><span><strong>待补充笔记（原书 P.127）</strong></span></div>"
            }
          ],
          "flashcards": []
        }
      ]
    },
    {
      "id": "m4",
      "subjectId": "soil",
      "num": "04",
      "title": "第4章 土的变形特性和地基沉降计算",
      "tagline": "侧限压缩试验、压缩指标、分层总和法、规范法与太沙基一维固结理论",
      "weight": "案例计算重头戏 · 专业必考 ★★★★★",
      "macroSummary": {
        "logic": "地基沉降控制是岩土专业核心计算板块。本章沿【室内压缩试验与 e-p / e-lgp 曲线】→【av、Es、Cc、Cs 与超固结比 OCR】→【分层总和法与《地基规范》应力面积法】→【太沙基一维渗流固结理论与固结度 Ut】构建完整计算体系。",
        "coreFormulas": [
          {
            "name": "压缩系数 a1-2",
            "math": "a = -\\frac{\\Delta e}{\\Delta p} = \\frac{e_1 - e_2}{p_2 - p_1} \\quad (<0.1 \\text{ 低}, 0.1\\sim 0.5 \\text{ 中}, \\ge 0.5 \\text{ 高})"
          },
          {
            "name": "压缩模量 Es",
            "math": "E_s = \\frac{1 + e_0}{a} = \\frac{1}{m_v} \\quad (>15\\text{MPa} \\text{ 低}, 4\\sim 15 \\text{ 中}, \\le 4 \\text{ 高})"
          },
          {
            "name": "超固结比 OCR",
            "math": "OCR = \\frac{\\sigma_c}{\\sigma_s} \\quad (OCR=1 \\text{ 正常}, >1 \\text{ 超固结}, <1 \\text{ 欠固结})"
          },
          {
            "name": "单一土层一维沉降",
            "math": "s = \\frac{e_1 - e_2}{1 + e_1} H = \\frac{p H}{E_s} = m_v p H"
          },
          {
            "name": "规范分层总和法",
            "math": "s = \\psi_s \\sum_{i=1}^n \\frac{p_0}{E_{si}} (z_i \\bar{\\alpha}_i - z_{i-1} \\bar{\\alpha}_{i-1})"
          },
          {
            "name": "时间因数 Tv",
            "math": "T_v = \\frac{C_v t}{H^2} \\quad (\\text{双面 } H=H_0/2, \\text{ 单面 } H=H_0)"
          },
          {
            "name": "单双面排水时间比",
            "math": "\\frac{t_{\\text{单面}}}{t_{\\text{双面}}} = \\frac{H_0^2}{(H_0/2)^2} = 4"
          }
        ],
        "mindmapTree": [
          {
            "node": "4.1 土的变形特性试验方法",
            "children": [
              "4.1 土的变形特性试验方法",
              "4.1.1 侧限压缩试验",
              "4.1.2 常规三轴压缩试验",
              "4.1.3 土的变形特点和本构模型",
              "补充：原位载荷试验(PLT)与变形模量($E_0$)"
            ]
          },
          {
            "node": "4.2 土的一维压缩性指标",
            "children": [
              "4.2.1 压缩曲线及压缩性指标",
              "4.2.2 先期固结应(压)力与地基土的应力历史",
              "4.2.3 原位压缩曲线和原位再压缩曲线"
            ]
          },
          {
            "node": "4.3 地基沉降量计算",
            "children": [
              "4.3 地基沉降量计算",
              "4.3.1 一维压缩基本课题",
              "4.3.2 沉降计算分层总和法",
              "4.3.3 关于地基沉降计算的讨论"
            ]
          },
          {
            "node": "4.4 饱和土体渗流固结理论",
            "children": [
              "4.4.1 太沙基一维渗流固结理论",
              "4.4.2 关于渗流固结理论的研究进展"
            ]
          }
        ]
      },
      "traps": [
        "【极易错】压缩系数 av 越大，压缩性越高；压缩模量 Es 越大，压缩性越低！且无侧向变形条件下的 Es > 有侧向变形的变形模量 E0！",
        "【极易错】单面排水最大排水距离 H = 土层全厚，双面排水 H = 土层厚度的 1/2；达到相同固结度所需时间与 H² 成正比（双面排水快 4 倍）！"
      ],
      "flashcards": [
        {
          "id": "pro-fc-m4-1",
          "type": "trap",
          "typeLabel": "⚠️ 易错雷区",
          "q": "【避坑题眼】地下水位持续下降后，土中有效自重应力如何变化？对工程有什么危害？",
          "a": "有效自重应力【显著增大】！\n因为水下土体原本受浮力（$\\gamma'$），水位下降后变为天然重度 $\\gamma$，孔压减小，土骨架压力骤增，诱发大面积地面沉降！",
          "trap": "城市超量开采地下水导致有效应力增加，是地面沉降的主因！"
        },
        {
          "id": "pro-fc-m4-2",
          "type": "concept",
          "typeLabel": "🧠 知识导图",
          "q": "完全柔性基础在均布荷载作用下，基底反力与沉降分布形状分别呈什么形状？",
          "a": "• 基底反力分布：与上部荷载形状完全一致（均布荷载下反力各处均布）；\n• 地基沉降变形：呈现中间大、边缘小的【碟形（凹曲形）】。",
          "trap": "柔性基础反力同荷载分布，但变形呈碟形。"
        },
        {
          "id": "pro-fc-m4-3",
          "type": "trap",
          "typeLabel": "⚠️ 易错雷区",
          "q": "【避坑题眼】基础底面宽度 b 对附加应力在地基中的扩散深度有何控制影响？",
          "a": "【主控控制影响】：\n在基底附加压力 $p_0$ 相同、埋深相同时，【基础底面宽度 b 越大的基础，其附加应力在地基中向深处扩散的有效深度范围越大】，产生的沉降压缩层厚度也越深！",
          "trap": "宽度 b 越大，附加应力影响深度越深、沉降范围越大！"
        },
        {
          "id": "pro-fc-m4-4",
          "type": "concept",
          "typeLabel": "🧠 知识导图",
          "q": "为什么孔隙水压力被称为“中性应力”？它能否引起土体的剪切变形或固结压缩？",
          "a": "原因：孔隙水是流体不承受剪应力，水压在空间各向均等，只能使坚硬土颗粒微观受等静水压，不会引起土骨架产生任何相对滑移或宏观体积压缩，因此称为【中性应力】。孔压对强度和变形没有直接贡献。",
          "trap": "孔隙水压力称为中性应力，不产生剪切变形。"
        },
        {
          "id": "pro-fc-m4-5",
          "type": "formula",
          "typeLabel": "📐 必备公式",
          "q": "饱和土地基在快速加荷瞬间（t=0）和固结完成终点（t→∞），外载应力增量分别由谁承担？",
          "a": "• 加荷瞬间 ($t = 0$)：孔隙水来不及排出，外载全部转化为超静孔隙水压（$\\Delta u = \\Delta \\sigma$），有效应力增量 $\\Delta \\sigma' = 0$；\n• 固结终点 ($t \\to \\infty$)：超孔压完全消散为零（$\\Delta u = 0$），外载全部转化为有效应力（$\\Delta \\sigma' = \\Delta \\sigma$）。",
          "trap": "初始瞬间有效应力增量为零，强度不增长。"
        },
        {
          "id": "pro-fc-m4-6",
          "type": "concept",
          "typeLabel": "🧠 知识导图",
          "q": "土体受荷发生压缩变形的根本力学原因是什么？土粒本身和水能被压缩吗？",
          "a": "1. 根本原因：土中孔隙水的排出与孔隙体积的压缩减小，是【土体变形沉降的根本原因】！\n2. 颗粒与水：固体土颗粒自身压缩量极微（忽略不计），孔隙水本身不可压缩。",
          "trap": "沉降的本质是孔隙体积变小和孔隙水被挤出，土粒自身几乎不可压缩。"
        },
        {
          "id": "pro-fc-m4-7",
          "type": "formula",
          "typeLabel": "📐 必备公式",
          "q": "压缩系数 a1-2 的定义公式是什么？低、中、高压缩性土的界限值分别是多少？",
          "a": "1. 公式：$$a = -\\frac{\\Delta e}{\\Delta p} = \\frac{e_1 - e_2}{p_2 - p_1}$$\n2. 评价标准（压力 100~200 kPa 范围）：\n• 低压缩性土：$$a_{1-2} < 0.1\\text{ MPa}^{-1}$$\n• 中压缩性土：$$0.1 \\le a_{1-2} < 0.5\\text{ MPa}^{-1}$$\n• 高压缩性土：$$a_{1-2} \\ge 0.5\\text{ MPa}^{-1}$$",
          "trap": "压缩系数 a1-2 越大，土的压缩性越高！"
        },
        {
          "id": "pro-fc-m4-8",
          "type": "formula",
          "typeLabel": "📐 必备公式",
          "q": "侧限压缩模量 Es 与压缩系数 a 的换算公式是什么？单位是什么？",
          "a": "换算公式：\n$$E_s = \\frac{1 + e_0}{a} = \\frac{1}{m_v}$$\n• $e_0$: 初始孔隙比\n• $m_v$: 体积压缩系数\n• 单位为 $\\text{MPa}$（$E_s$ 越大，土抗压缩刚度越高，压缩性越小）。",
          "trap": "Es 越大压缩性越低；低压缩性土 Es > 15 MPa，高压缩性土 Es ≤ 4 MPa。"
        },
        {
          "id": "pro-fc-m4-9",
          "type": "trap",
          "typeLabel": "⚠️ 易错雷区",
          "q": "【避坑题眼】原位载荷试验变形模量 E0 与室内压缩模量 Es 的大小关系是什么？哪个通常更大？",
          "a": "【核心大小关系】：\n$$E_0 = \\beta E_s \\quad (\\beta < 1)$$\n原位变形模量 $E_0$ 通常【小于】室内压缩模量 $E_s$！\n原因：现场三维受荷允许土体产生横向剪切膨胀侧移，变形量更大，故刚度模量相对偏小。",
          "trap": "常考判断题：原位变形模量 E0 通常小于室内压缩模量 Es！"
        },
        {
          "id": "pro-fc-m4-10",
          "type": "trap",
          "typeLabel": "⚠️ 易错雷区",
          "q": "【避坑题眼】原位浅层平板载荷试验终止加载的判据有哪些？沉降比 s/b 达到多少终止？",
          "a": "四大终止判据：\n1. 承压板周围土体明显隆起或挤出\n2. 24h 沉降不稳定下来\n3. 某级荷载沉降量急剧陡增（$> $ 前一级的 5 倍）\n4. 总沉降与承压板边长（或直径）之比：$$s / b \\ge 0.06$$！",
          "trap": "相对沉降终止判据是 s/b ≥ 0.06！"
        },
        {
          "id": "pro-fc-m4-11",
          "type": "formula",
          "typeLabel": "📐 必备公式",
          "q": "土的压缩模量 Es 与变形模量 E0 的区别是什么？两者换算关系及大小如何？",
          "a": "1. 试验条件区别：\n• 压缩模量 $E_s$：室内【侧限】压缩试验测得（侧向应变 $\\varepsilon_x = \\varepsilon_y = 0$）\n• 变形模量 $E_0$：现场载荷板【无侧限约束】试验测得\n2. 理论换算：$$E_s = \\beta E_0$$\n（$\\beta = 1 - \\frac{2\\mu^2}{1 - \\mu} > 1$）\n3. 大小关系：$$E_s > E_0$$（侧限约束使抗压刚度明显增加）。",
          "trap": "Es 必然大于 E0！因为侧向受限变形更小、刚度更大。"
        },
        {
          "id": "pro-fc-m4-12",
          "type": "concept",
          "typeLabel": "🧠 知识导图",
          "q": "先期固结压力 σc 的地质含义是什么？室内用什么作图法确定？",
          "a": "1. 地质含义：土层在地质历史上曾经承受过的【最大有效自重压力】。\n2. 作图法：在室内高质量原状土的高压 $e - \\lg p$ 曲线上，采用【卡萨格兰德（Casagrande）法】作图确定。",
          "trap": "卡萨格兰德法在 e-lgp 曲线上找曲率最大（半径最小）点作图！"
        },
        {
          "id": "pro-fc-m4-13",
          "type": "formula",
          "typeLabel": "📐 必备公式",
          "q": "超固结比 OCR 的定义公式是什么？正常固结土与超固结土的 OCR 值分别是多少？",
          "a": "1. 公式：$$OCR = \\frac{\\sigma_c}{\\sigma_s} = \\frac{\\text{先期固结压力}}{\\text{当前天然有效自重应力}}$$\n2. 判据界限：\n• 正常固结土 (NC)：$$OCR = 1$$\n• 超固结土 (OC)：$$OCR > 1$$（历史上受过更大压，密实，沉降极小）",
          "trap": "OCR = 1 为正常固结，OCR > 1 为超固结！"
        },
        {
          "id": "pro-fc-m4-14",
          "type": "trap",
          "typeLabel": "⚠️ 易错雷区",
          "q": "【避坑题眼】超固结土的回弹再压缩指数 Cs 与压缩指数 Cc 的大小关系如何？",
          "a": "【高频考点】：\n超固结土在荷载未超过先期固结压力时（$p \\le \\sigma_c$），其回弹再压缩指数 $C_s$ 远小于正常压缩指数 $C_c$：\n$$C_s \\approx \\left(\\frac{1}{10} \\sim \\frac{1}{5}\\right) C_c$$\n因此超固结土在荷载不超过 $\\sigma_c$ 时沉降非常微小！",
          "trap": "Cs 只有 Cc 的 1/10 ~ 1/5，超固结土初期变形极小！"
        },
        {
          "id": "pro-fc-m4-15",
          "type": "concept",
          "typeLabel": "🧠 知识导图",
          "q": "黏性土地基总沉降包含哪三大力学组分？哪一组分占绝大部分？",
          "a": "总沉降三组分体系：\n$$s = s_d + s_c + s_s$$\n• 瞬时沉降 $s_d$: 剪切畸变引起\n• 主固结沉降 $s_c$: 超孔压消散孔隙压缩引起，【占总沉降绝大部分】\n• 次固结沉降 $s_s$: 骨架恒压下蠕变流变引起。",
          "trap": "主固结沉降 sc 占黏性土总沉降的绝对大头。"
        },
        {
          "id": "pro-fc-m4-16",
          "type": "formula",
          "typeLabel": "📐 必备公式",
          "q": "单一受压土层基于孔隙比变化的沉降量基本公式是什么？",
          "a": "计算公式：\n$$s = \\frac{e_1 - e_2}{1 + e_1} H = \\frac{a}{1 + e_1} p \\cdot H = \\frac{p \\cdot H}{E_s}$$\n（$H$: 土层总厚度; $e_1$: 受压前初始孔隙比; $e_2$: 受压稳定后孔隙比）。",
          "trap": "分母必须是 (1 + e1)，即变形前的初始孔隙比！"
        },
        {
          "id": "pro-fc-m4-17",
          "type": "formula",
          "typeLabel": "📐 必备公式",
          "q": "规范改进分层总和法的计算公式是什么？经验系数 ψs 查什么确定？",
          "a": "1. 计算公式：\n$$s = \\psi_s \\sum_{i=1}^n \\frac{p_0}{E_{si}} (z_i \\bar{\\alpha}_i - z_{i-1} \\bar{\\alpha}_{i-1})$$\n2. 经验系数 $\\psi_s$：根据基底附加压力 $p_0$ 与计算深度范围内压缩模量当量值 $\\bar{E}_s$ 查规范表选取。",
          "trap": "采用基底附加压力 p0 计算，分层厚度一般 ≤ 0.6b 且 ≤ 2m。"
        },
        {
          "id": "pro-fc-m4-18",
          "type": "trap",
          "typeLabel": "⚠️ 易错雷区",
          "q": "【避坑题眼】规范分层总和法中，地基变形计算深度 zn（压缩层下限）的判据是什么？软弱黏土收严为多少？",
          "a": "【规范硬性控制判据】：\n计算深度 $z_n$ 处计算厚度范围内的附加应力与自重应力比值满足：\n$$\\Delta \\sigma_z \\le 0.2 \\sigma_{cz}$$\n【关键陷阱】：若该深度处为【软弱黏性土层】，判据收严为：\n$$\\Delta \\sigma_z \\le 0.1 \\sigma_{cz}$$！",
          "trap": "一般土层比值为 0.2；软弱黏性土层比值收严为 0.1！"
        },
        {
          "id": "pro-fc-m4-19",
          "type": "formula",
          "typeLabel": "📐 必备公式",
          "q": "规范分层总和法中，地基沉降计算深度（压缩层下限）zn 的具体判定准则是什么？",
          "a": "【计算深度 $z_n$ 判定标准】：\n最后一层计算厚度 $\\Delta z$ 的计算沉降量 $\\Delta s'_n$ 满足：\n$$\\Delta s'_n \\le 0.025 \\sum_{i=1}^n \\Delta s'_i$$\n（即该层沉降量不大于上面总沉降量的 $2.5\\%$）。若遇基岩，则取至基岩表面。",
          "trap": "判据界限是 2.5%（0.025），不是 5% 或 1%！"
        },
        {
          "id": "pro-fc-m4-20",
          "type": "formula",
          "typeLabel": "📐 必备公式",
          "q": "土的固结系数 Cv 计算公式是什么？渗透性 k 越大对固结速度有何影响？",
          "a": "1. 固结系数公式：\n$$C_v = \\frac{k (1 + e)}{a \\gamma_w} = \\frac{k E_s}{\\gamma_w}$$\n2. 规律：渗透系数 $k$ 越大、压缩模量 $E_s$ 越高（压缩系数 $a$ 越小），固结系数 $C_v$ 越大，地基排水固结和沉降完成越快！",
          "trap": "Cv 正比于渗透系数 k 和压缩模量 Es！"
        },
        {
          "id": "pro-fc-m4-21",
          "type": "formula",
          "typeLabel": "📐 必备公式",
          "q": "时间因数 Tv 计算公式是什么？单面排水与双面排水的最大排水距离 H 分别取多少？",
          "a": "1. 时间因数公式：$$T_v = \\frac{C_v t}{H^2}$$\n2. 排水距离 $H$：\n• 双面排水：土层上下两面均透水，$$H = H_0 / 2$$\n• 单面排水：仅一面透水另一面不透水，$$H = H_0$$",
          "trap": "双面排水 H 是半厚度 H0/2；单面排水 H 是全厚度 H0！"
        },
        {
          "id": "pro-fc-m4-22",
          "type": "trap",
          "typeLabel": "⚠️ 易错雷区",
          "q": "【避坑题眼】在土层厚度与固结系数相同时，达到相同固结度时单面排水所需时间是双面排水的几倍？为什么？",
          "a": "【整整 4 倍】！\n因为 $t = \\frac{T_v H^2}{C_v}$，固结时间与排水距离的平方成正比：\n$$\\frac{t_{\\text{单面}}}{t_{\\text{双面}}} = \\frac{H_0^2}{(H_0/2)^2} = 4$$",
          "trap": "单面排水时间是双面排水的整整 4 倍（平方反比关系）！"
        },
        {
          "id": "pro-fc-m4-23",
          "type": "trap",
          "typeLabel": "⚠️ 易错雷区",
          "q": "【避坑题眼】为什么单纯加大上部预压荷载不能缩短土层固结所需的时间？缩短固结周期的唯一有效手段是什么？",
          "a": "1. 原因：由 $t = T_v H^2 / C_v$ 可知，达到规定固结度所需时间只与排水距离 $H$ 和固结系数 $C_v$ 有关，与荷载大小无关！加荷载只能增大总沉降量。\n2. 缩短周期唯一手段：【减小排水距离 H】（如打入塑料排水带、缩短砂井间距）。",
          "trap": "加大荷载无法缩短固结时间！缩短工期唯有缩短排水距离 H。"
        }
      ],
      "sections": [
        {
          "id": "sec-04-1",
          "title": "4.1 土的变形特性试验方法",
          "topics": [
            {
              "id": "t-04-1-0",
              "title": "4.1 土的变形特性试验方法",
              "importance": 2,
              "contentHtml": "<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">土的压缩性基本特征</h4>\n<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\">土的压缩是指在外部荷载作用下, 土体孔隙体积减小、土颗粒重新排列致密的物理过程</p>\n<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">试验方法分类</h4>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\"><strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">室内试验</span></strong></span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">侧限压缩试验</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">三轴压缩试验</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">其他特殊试验</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\"><strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">现场试验</span></strong></span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">荷载试验</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">旁压试验</span></li></ul>\n<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">土体压缩三大本质</h4>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">固体颗粒压缩量极微(土粒自身压缩可完全忽略不计)</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">孔隙水和气体压缩量微小(封闭气泡微量压缩, 孔隙水本身不可压缩)</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">土中孔隙水的排出与孔隙体积的压缩减小, 是<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">土体变形沉降的根本原因</span></strong></span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">变形组成:</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">弹性变形（接触点处弹性变形、弹性挠曲变形、封闭气泡受压、颗粒可逆翻转）</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">塑性变形（大孔隙消失、接触点颗粒破碎、颗粒相对滑移、扁平颗粒断裂）</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">应变区分:</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">体应变：孔隙体积变化引起</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">剪应变：土颗粒的大小和排列形态发生变化引起</span></li></ul>"
            },
            {
              "id": "t-04-1-1",
              "title": "4.1.1 侧限压缩试验",
              "importance": 2,
              "contentHtml": "<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">室内侧限压缩试验(固结试验)</h4>\n<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\">利用金属刚性护环限制试样的侧向变形, 模拟土层在地基深处的一维受压状态</p>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>试验基本条件</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">一维侧限状态: 护环刚度极大, 试样水平侧向应变为零($\\varepsilon_x = \\varepsilon_y = 0$, $\\Delta V / V = \\Delta h / h_0$)</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">排水条件: 试样上下两端放置透水石, 水分沿竖向单向或双向排出</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">测试记录: 各级竖向压力 $p$ 作用下试样的最终稳定竖向沉降变形 $\\Delta h_i$</span></li></ul>"
            },
            {
              "id": "t-04-1-2",
              "title": "4.1.2 常规三轴压缩试验",
              "importance": 1,
              "contentHtml": "<div class=\"my-2 px-3 py-2 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-dashed border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs flex items-center gap-2\"><span>📌</span><span><strong>待补充笔记（原书 P.135）</strong></span></div>"
            },
            {
              "id": "t-04-1-3",
              "title": "4.1.3 土的变形特点和本构模型",
              "importance": 1,
              "contentHtml": "<div class=\"my-2 px-3 py-2 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-dashed border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs flex items-center gap-2\"><span>📌</span><span><strong>待补充笔记（原书 P.139）</strong></span></div>"
            },
            {
              "id": "t-04-1-4",
              "title": "补充：原位载荷试验(PLT)与变形模量($E_0$)",
              "importance": 2,
              "contentHtml": "<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\">现场通过一定刚性面积的承压板逐级施加垂直荷载, 实测地基土沉降的现场原位试验</p>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">优点：对地基土不产生扰动，确定地基承载力最可靠</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">分类:</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">浅层平板载荷试验</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">深层平板载荷试验</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">螺旋板载荷试验</span></li></ul>\n<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">载荷试验核心规定</h4>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">试验状态: 现场天然三维无侧限受力状态(土体既有竖向压缩, 亦可产生横向挤出变形)</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">承压板规格: 浅层载荷试验通常采用面积 $0.25\\text{ m}^2$ 或 $0.5\\text{ m}^2$ 的方形或圆形刚性钢板</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">加荷方式: ①慢速维持法（最常用）②等沉降速率法（有地方经验时采用）</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">试验终止条件: ①承压板周围土体明显隆起或挤出; ②24h沉降不稳定下来; ③总沉降急剧陡增（$> $ 前一级 5 倍）; ④总沉降量与承压板边长(直径)之比 $s/b \\ge 0.06$</span></li></ul>\n<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">荷载-沉降($p-s$)曲线三阶段</h4>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">1.</span></span><span class=\"flex-1 min-w-0\">直线变形阶段: $p - s$ 曲线呈线性关系, 地基处于完全弹性平衡状态, 对应界限为比例界限 $p_0$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">2.</span></span><span class=\"flex-1 min-w-0\">局部剪切阶段: 塑性区自承压板边缘产生并向深处扩展, $p - s$ 曲线发生下弯</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">3.</span></span><span class=\"flex-1 min-w-0\">极限破坏阶段: 地基发生整体滑移剪切破坏, 达到极限荷载 $p_u$</span></li></ul>\n<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">地基土变形模量($E_0$)公式（考点）</h4>\n<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\">基于半无限各向同性弹性介质理论公式推导确定:</p>\n<div class=\"my-2.5 px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800/60 overflow-x-auto text-center text-sm\">$$E_0 = I_0 (1 - \\mu^2) \\frac{p \\cdot b}{s}$$</div>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">$p$: $p - s$ 曲线直线段的末端比例界限压力($\\text{kPa}$)</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">$s$: 对应压力 $p$ 下的承压板稳定沉降量($\\text{mm}$)</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">$b$: 刚性承压板边长或直径($\\text{m}$)</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">$\\mu$: 地基土的泊松比</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">$I_0$: 刚性承压板形状系数(圆形板取 $0.785$, 方形板取 $0.886$)</span></li></ul>\n<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">变形模量($E_0$)与压缩模量($E_s$)的关系</h4>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">本质区别: $E_s$ 为室内<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">有侧限</span></strong>压缩试验指标; $E_0$ 为原位<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">无侧限三维变形</span></strong>测试指标</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">数值关系: $E_0 = \\beta E_s$ (其中结构修正系数 $\\beta < 1$, 即在相同竖向荷载下, 允许横向位移膨胀的变形模量 $E_0$ 通常小于完全侧限约束的压缩模量 $E_s$)</span></li></ul>"
            }
          ],
          "flashcards": [
            {
              "id": "pro-fc-m4-1",
              "type": "trap",
              "typeLabel": "⚠️ 易错雷区",
              "q": "【避坑题眼】地下水位持续下降后，土中有效自重应力如何变化？对工程有什么危害？",
              "a": "有效自重应力【显著增大】！\n因为水下土体原本受浮力（$\\gamma'$），水位下降后变为天然重度 $\\gamma$，孔压减小，土骨架压力骤增，诱发大面积地面沉降！",
              "trap": "城市超量开采地下水导致有效应力增加，是地面沉降的主因！"
            },
            {
              "id": "pro-fc-m4-2",
              "type": "concept",
              "typeLabel": "🧠 知识导图",
              "q": "完全柔性基础在均布荷载作用下，基底反力与沉降分布形状分别呈什么形状？",
              "a": "• 基底反力分布：与上部荷载形状完全一致（均布荷载下反力各处均布）；\n• 地基沉降变形：呈现中间大、边缘小的【碟形（凹曲形）】。",
              "trap": "柔性基础反力同荷载分布，但变形呈碟形。"
            },
            {
              "id": "pro-fc-m4-3",
              "type": "trap",
              "typeLabel": "⚠️ 易错雷区",
              "q": "【避坑题眼】基础底面宽度 b 对附加应力在地基中的扩散深度有何控制影响？",
              "a": "【主控控制影响】：\n在基底附加压力 $p_0$ 相同、埋深相同时，【基础底面宽度 b 越大的基础，其附加应力在地基中向深处扩散的有效深度范围越大】，产生的沉降压缩层厚度也越深！",
              "trap": "宽度 b 越大，附加应力影响深度越深、沉降范围越大！"
            },
            {
              "id": "pro-fc-m4-4",
              "type": "concept",
              "typeLabel": "🧠 知识导图",
              "q": "为什么孔隙水压力被称为“中性应力”？它能否引起土体的剪切变形或固结压缩？",
              "a": "原因：孔隙水是流体不承受剪应力，水压在空间各向均等，只能使坚硬土颗粒微观受等静水压，不会引起土骨架产生任何相对滑移或宏观体积压缩，因此称为【中性应力】。孔压对强度和变形没有直接贡献。",
              "trap": "孔隙水压力称为中性应力，不产生剪切变形。"
            },
            {
              "id": "pro-fc-m4-5",
              "type": "formula",
              "typeLabel": "📐 必备公式",
              "q": "饱和土地基在快速加荷瞬间（t=0）和固结完成终点（t→∞），外载应力增量分别由谁承担？",
              "a": "• 加荷瞬间 ($t = 0$)：孔隙水来不及排出，外载全部转化为超静孔隙水压（$\\Delta u = \\Delta \\sigma$），有效应力增量 $\\Delta \\sigma' = 0$；\n• 固结终点 ($t \\to \\infty$)：超孔压完全消散为零（$\\Delta u = 0$），外载全部转化为有效应力（$\\Delta \\sigma' = \\Delta \\sigma$）。",
              "trap": "初始瞬间有效应力增量为零，强度不增长。"
            },
            {
              "id": "pro-fc-m4-6",
              "type": "concept",
              "typeLabel": "🧠 知识导图",
              "q": "土体受荷发生压缩变形的根本力学原因是什么？土粒本身和水能被压缩吗？",
              "a": "1. 根本原因：土中孔隙水的排出与孔隙体积的压缩减小，是【土体变形沉降的根本原因】！\n2. 颗粒与水：固体土颗粒自身压缩量极微（忽略不计），孔隙水本身不可压缩。",
              "trap": "沉降的本质是孔隙体积变小和孔隙水被挤出，土粒自身几乎不可压缩。"
            },
            {
              "id": "pro-fc-m4-7",
              "type": "formula",
              "typeLabel": "📐 必备公式",
              "q": "压缩系数 a1-2 的定义公式是什么？低、中、高压缩性土的界限值分别是多少？",
              "a": "1. 公式：$$a = -\\frac{\\Delta e}{\\Delta p} = \\frac{e_1 - e_2}{p_2 - p_1}$$\n2. 评价标准（压力 100~200 kPa 范围）：\n• 低压缩性土：$$a_{1-2} < 0.1\\text{ MPa}^{-1}$$\n• 中压缩性土：$$0.1 \\le a_{1-2} < 0.5\\text{ MPa}^{-1}$$\n• 高压缩性土：$$a_{1-2} \\ge 0.5\\text{ MPa}^{-1}$$",
              "trap": "压缩系数 a1-2 越大，土的压缩性越高！"
            },
            {
              "id": "pro-fc-m4-8",
              "type": "formula",
              "typeLabel": "📐 必备公式",
              "q": "侧限压缩模量 Es 与压缩系数 a 的换算公式是什么？单位是什么？",
              "a": "换算公式：\n$$E_s = \\frac{1 + e_0}{a} = \\frac{1}{m_v}$$\n• $e_0$: 初始孔隙比\n• $m_v$: 体积压缩系数\n• 单位为 $\\text{MPa}$（$E_s$ 越大，土抗压缩刚度越高，压缩性越小）。",
              "trap": "Es 越大压缩性越低；低压缩性土 Es > 15 MPa，高压缩性土 Es ≤ 4 MPa。"
            },
            {
              "id": "pro-fc-m4-9",
              "type": "trap",
              "typeLabel": "⚠️ 易错雷区",
              "q": "【避坑题眼】原位载荷试验变形模量 E0 与室内压缩模量 Es 的大小关系是什么？哪个通常更大？",
              "a": "【核心大小关系】：\n$$E_0 = \\beta E_s \\quad (\\beta < 1)$$\n原位变形模量 $E_0$ 通常【小于】室内压缩模量 $E_s$！\n原因：现场三维受荷允许土体产生横向剪切膨胀侧移，变形量更大，故刚度模量相对偏小。",
              "trap": "常考判断题：原位变形模量 E0 通常小于室内压缩模量 Es！"
            },
            {
              "id": "pro-fc-m4-10",
              "type": "trap",
              "typeLabel": "⚠️ 易错雷区",
              "q": "【避坑题眼】原位浅层平板载荷试验终止加载的判据有哪些？沉降比 s/b 达到多少终止？",
              "a": "四大终止判据：\n1. 承压板周围土体明显隆起或挤出\n2. 24h 沉降不稳定下来\n3. 某级荷载沉降量急剧陡增（$> $ 前一级的 5 倍）\n4. 总沉降与承压板边长（或直径）之比：$$s / b \\ge 0.06$$！",
              "trap": "相对沉降终止判据是 s/b ≥ 0.06！"
            },
            {
              "id": "pro-fc-m4-11",
              "type": "formula",
              "typeLabel": "📐 必备公式",
              "q": "土的压缩模量 Es 与变形模量 E0 的区别是什么？两者换算关系及大小如何？",
              "a": "1. 试验条件区别：\n• 压缩模量 $E_s$：室内【侧限】压缩试验测得（侧向应变 $\\varepsilon_x = \\varepsilon_y = 0$）\n• 变形模量 $E_0$：现场载荷板【无侧限约束】试验测得\n2. 理论换算：$$E_s = \\beta E_0$$\n（$\\beta = 1 - \\frac{2\\mu^2}{1 - \\mu} > 1$）\n3. 大小关系：$$E_s > E_0$$（侧限约束使抗压刚度明显增加）。",
              "trap": "Es 必然大于 E0！因为侧向受限变形更小、刚度更大。"
            },
            {
              "id": "pro-fc-m4-12",
              "type": "concept",
              "typeLabel": "🧠 知识导图",
              "q": "先期固结压力 σc 的地质含义是什么？室内用什么作图法确定？",
              "a": "1. 地质含义：土层在地质历史上曾经承受过的【最大有效自重压力】。\n2. 作图法：在室内高质量原状土的高压 $e - \\lg p$ 曲线上，采用【卡萨格兰德（Casagrande）法】作图确定。",
              "trap": "卡萨格兰德法在 e-lgp 曲线上找曲率最大（半径最小）点作图！"
            },
            {
              "id": "pro-fc-m4-13",
              "type": "formula",
              "typeLabel": "📐 必备公式",
              "q": "超固结比 OCR 的定义公式是什么？正常固结土与超固结土的 OCR 值分别是多少？",
              "a": "1. 公式：$$OCR = \\frac{\\sigma_c}{\\sigma_s} = \\frac{\\text{先期固结压力}}{\\text{当前天然有效自重应力}}$$\n2. 判据界限：\n• 正常固结土 (NC)：$$OCR = 1$$\n• 超固结土 (OC)：$$OCR > 1$$（历史上受过更大压，密实，沉降极小）",
              "trap": "OCR = 1 为正常固结，OCR > 1 为超固结！"
            },
            {
              "id": "pro-fc-m4-14",
              "type": "trap",
              "typeLabel": "⚠️ 易错雷区",
              "q": "【避坑题眼】超固结土的回弹再压缩指数 Cs 与压缩指数 Cc 的大小关系如何？",
              "a": "【高频考点】：\n超固结土在荷载未超过先期固结压力时（$p \\le \\sigma_c$），其回弹再压缩指数 $C_s$ 远小于正常压缩指数 $C_c$：\n$$C_s \\approx \\left(\\frac{1}{10} \\sim \\frac{1}{5}\\right) C_c$$\n因此超固结土在荷载不超过 $\\sigma_c$ 时沉降非常微小！",
              "trap": "Cs 只有 Cc 的 1/10 ~ 1/5，超固结土初期变形极小！"
            },
            {
              "id": "pro-fc-m4-15",
              "type": "concept",
              "typeLabel": "🧠 知识导图",
              "q": "黏性土地基总沉降包含哪三大力学组分？哪一组分占绝大部分？",
              "a": "总沉降三组分体系：\n$$s = s_d + s_c + s_s$$\n• 瞬时沉降 $s_d$: 剪切畸变引起\n• 主固结沉降 $s_c$: 超孔压消散孔隙压缩引起，【占总沉降绝大部分】\n• 次固结沉降 $s_s$: 骨架恒压下蠕变流变引起。",
              "trap": "主固结沉降 sc 占黏性土总沉降的绝对大头。"
            },
            {
              "id": "pro-fc-m4-16",
              "type": "formula",
              "typeLabel": "📐 必备公式",
              "q": "单一受压土层基于孔隙比变化的沉降量基本公式是什么？",
              "a": "计算公式：\n$$s = \\frac{e_1 - e_2}{1 + e_1} H = \\frac{a}{1 + e_1} p \\cdot H = \\frac{p \\cdot H}{E_s}$$\n（$H$: 土层总厚度; $e_1$: 受压前初始孔隙比; $e_2$: 受压稳定后孔隙比）。",
              "trap": "分母必须是 (1 + e1)，即变形前的初始孔隙比！"
            },
            {
              "id": "pro-fc-m4-17",
              "type": "formula",
              "typeLabel": "📐 必备公式",
              "q": "规范改进分层总和法的计算公式是什么？经验系数 ψs 查什么确定？",
              "a": "1. 计算公式：\n$$s = \\psi_s \\sum_{i=1}^n \\frac{p_0}{E_{si}} (z_i \\bar{\\alpha}_i - z_{i-1} \\bar{\\alpha}_{i-1})$$\n2. 经验系数 $\\psi_s$：根据基底附加压力 $p_0$ 与计算深度范围内压缩模量当量值 $\\bar{E}_s$ 查规范表选取。",
              "trap": "采用基底附加压力 p0 计算，分层厚度一般 ≤ 0.6b 且 ≤ 2m。"
            },
            {
              "id": "pro-fc-m4-18",
              "type": "trap",
              "typeLabel": "⚠️ 易错雷区",
              "q": "【避坑题眼】规范分层总和法中，地基变形计算深度 zn（压缩层下限）的判据是什么？软弱黏土收严为多少？",
              "a": "【规范硬性控制判据】：\n计算深度 $z_n$ 处计算厚度范围内的附加应力与自重应力比值满足：\n$$\\Delta \\sigma_z \\le 0.2 \\sigma_{cz}$$\n【关键陷阱】：若该深度处为【软弱黏性土层】，判据收严为：\n$$\\Delta \\sigma_z \\le 0.1 \\sigma_{cz}$$！",
              "trap": "一般土层比值为 0.2；软弱黏性土层比值收严为 0.1！"
            },
            {
              "id": "pro-fc-m4-19",
              "type": "formula",
              "typeLabel": "📐 必备公式",
              "q": "规范分层总和法中，地基沉降计算深度（压缩层下限）zn 的具体判定准则是什么？",
              "a": "【计算深度 $z_n$ 判定标准】：\n最后一层计算厚度 $\\Delta z$ 的计算沉降量 $\\Delta s'_n$ 满足：\n$$\\Delta s'_n \\le 0.025 \\sum_{i=1}^n \\Delta s'_i$$\n（即该层沉降量不大于上面总沉降量的 $2.5\\%$）。若遇基岩，则取至基岩表面。",
              "trap": "判据界限是 2.5%（0.025），不是 5% 或 1%！"
            },
            {
              "id": "pro-fc-m4-20",
              "type": "formula",
              "typeLabel": "📐 必备公式",
              "q": "土的固结系数 Cv 计算公式是什么？渗透性 k 越大对固结速度有何影响？",
              "a": "1. 固结系数公式：\n$$C_v = \\frac{k (1 + e)}{a \\gamma_w} = \\frac{k E_s}{\\gamma_w}$$\n2. 规律：渗透系数 $k$ 越大、压缩模量 $E_s$ 越高（压缩系数 $a$ 越小），固结系数 $C_v$ 越大，地基排水固结和沉降完成越快！",
              "trap": "Cv 正比于渗透系数 k 和压缩模量 Es！"
            },
            {
              "id": "pro-fc-m4-21",
              "type": "formula",
              "typeLabel": "📐 必备公式",
              "q": "时间因数 Tv 计算公式是什么？单面排水与双面排水的最大排水距离 H 分别取多少？",
              "a": "1. 时间因数公式：$$T_v = \\frac{C_v t}{H^2}$$\n2. 排水距离 $H$：\n• 双面排水：土层上下两面均透水，$$H = H_0 / 2$$\n• 单面排水：仅一面透水另一面不透水，$$H = H_0$$",
              "trap": "双面排水 H 是半厚度 H0/2；单面排水 H 是全厚度 H0！"
            },
            {
              "id": "pro-fc-m4-22",
              "type": "trap",
              "typeLabel": "⚠️ 易错雷区",
              "q": "【避坑题眼】在土层厚度与固结系数相同时，达到相同固结度时单面排水所需时间是双面排水的几倍？为什么？",
              "a": "【整整 4 倍】！\n因为 $t = \\frac{T_v H^2}{C_v}$，固结时间与排水距离的平方成正比：\n$$\\frac{t_{\\text{单面}}}{t_{\\text{双面}}} = \\frac{H_0^2}{(H_0/2)^2} = 4$$",
              "trap": "单面排水时间是双面排水的整整 4 倍（平方反比关系）！"
            },
            {
              "id": "pro-fc-m4-23",
              "type": "trap",
              "typeLabel": "⚠️ 易错雷区",
              "q": "【避坑题眼】为什么单纯加大上部预压荷载不能缩短土层固结所需的时间？缩短固结周期的唯一有效手段是什么？",
              "a": "1. 原因：由 $t = T_v H^2 / C_v$ 可知，达到规定固结度所需时间只与排水距离 $H$ 和固结系数 $C_v$ 有关，与荷载大小无关！加荷载只能增大总沉降量。\n2. 缩短周期唯一手段：【减小排水距离 H】（如打入塑料排水带、缩短砂井间距）。",
              "trap": "加大荷载无法缩短固结时间！缩短工期唯有缩短排水距离 H。"
            }
          ]
        },
        {
          "id": "sec-04-2",
          "title": "4.2 土的一维压缩性指标",
          "topics": [
            {
              "id": "t-04-2-1",
              "title": "4.2.1 压缩曲线及压缩性指标",
              "importance": 2,
              "contentHtml": "<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">压缩曲线($e-p$ 曲线与 $e-\\lg p$ 曲线)</h4>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>压缩试验曲线形态</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">原始加载曲线呈向下凹的渐屈曲线, 压力越大, 曲线越平缓</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">卸载回弹曲线: 卸荷时由于土骨架弹性恢复, 土样体积膨胀产生微小回弹, 但无法恢复至初始孔隙比, 留有大量塑性变形</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">再加载曲线: 重新施加压力时, 曲线在前期最大压力之前非常平缓, 超过前期压力后重新沿原始加载曲线延伸</span></li></ul>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>孔隙比与变形换算关系</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">试样初始高度 $h_0$, 初始孔隙比 $e_0$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">压力 $p$ 作用下孔隙比推导公式:&lt;br&gt;$$e_i = e_0 - \\frac{1 + e_0}{h_0} s$$</span></li></ul>\n<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">压缩性指标与计算公式</h4>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>压缩系数($a$)</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">定义: 压力增量由 $p_1$ 增加到 $p_2$ 时, 孔隙比的减少量与压力增量的比值(割线斜率的<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">负值</span></strong>)</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">计算公式:&lt;br&gt;$$a = -\\frac{\\Delta e}{\\Delta p} = \\frac{e_1 - e_2}{p_2 - p_1}$$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">单位: $\\text{MPa}^{-1}$ 或 $\\text{kPa}^{-1}$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">评价标准: 工程上广泛采用压力 $p_1 = 100\\text{ kPa}$ 至 $p_2 = 200\\text{ kPa}$ 范围内的压缩系数 $a_{1-2}$ 评价<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">土的压缩性</span></strong>:</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">低压缩性土: $a_{1-2} < 0.1\\text{ MPa}^{-1}$</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">中压缩性土: $0.1\\text{ MPa}^{-1} \\le a_{1-2} < 0.5\\text{ MPa}^{-1}$</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">高压缩性土: $a_{1-2} \\ge 0.5\\text{ MPa}^{-1}$</span></li></ul>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>侧限压缩模量($E_s$, 又称压缩模量)</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">定义: 在完全无侧向变形条件下, 竖向应力增量与竖向应变增量的比值</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">计算公式:&lt;br&gt;$$E_s = \\frac{\\Delta p}{\\Delta \\varepsilon} = \\frac{1 + e_0}{a}$$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">单位: $\\text{MPa}$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">物理意义: $E_s$ 越大, 表明土的抗压缩刚度越高, 土的压缩性越小; $E_s$ 越小, 土的压缩性越大</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">低压缩性土：$E_s > 15 \\text{ MPa}$</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">中压缩性土：$4 \\text{ MPa} < E_s \\le 15 \\text{ MPa}$</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">高压缩性土：$E_s \\le 4 \\text{ MPa}$</span></li></ul>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>体积压缩系数($m_v$)</h5>\n<div class=\"my-2.5 px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800/60 overflow-x-auto text-center text-sm\">$$m_v = \\frac{1}{E_s}$$</div>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>压缩指数($C_c$)与回弹指数($C_s$)</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\"><strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">压缩指数 $C_c$</span></strong></span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">定义: 在半对数坐标 $e - \\lg p$ 曲线上, 压力较高区段正常固结直线的斜率</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">公式:&lt;br&gt;$$C_c = -\\frac{\\Delta e}{\\Delta \\lg p} = \\frac{e_1 - e_2}{\\lg p_2 - \\lg p_1} = \\frac{e_1 - e_2}{\\lg(p_2 / p_1)}$$</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">考点准则: $C_c$ 为无量纲指标, 采用常用对数 $\\lg$ 计算; 若改用自然对数 $\\ln$ 计算, 则 $C_{c(\\ln)} = \\frac{C_c}{\\ln 10} \\approx \\frac{C_c}{2.303}$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\"><strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">回弹指数 $C_s$</span></strong></span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">定义: <strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">滞回圈斜率</span></strong>, 其值远小于压缩指数, 通常为 $C_s \\approx \\left(\\frac{1}{10} \\sim \\frac{1}{5}\\right) C_c$</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">公式：同压缩指数</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\"><strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">$e - \\lg p$ 曲线的作用：反映土的应力历史</span></strong></span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">完全没有应力历史的线：直线（斜率为负）</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">之前受过压的线：一开始是上凸下降曲线（受压历史），再变成直线</span></li></ul>"
            },
            {
              "id": "t-04-2-2",
              "title": "4.2.2 先期固结应(压)力与地基土的应力历史",
              "importance": 2,
              "contentHtml": "<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">先期固结压力与超固结比</h4>\n<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\">土层在地质历史发展演化长河中所经受过的最大有效自重压力, 称为<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">先期固结压力</span></strong>(前期固结压力 $\\sigma_c$ 或 $p_c$)</p>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>卡萨格兰德(Casagrande)作图法</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">确定方法: 在室内高质量原状土样的高压 $e - \\lg p$ 曲线上, 寻找曲率最大点(曲率半径最小点), 经水平线、切线、角平分线作图与直线段反向延长线交点确定先期固结压力 $\\sigma_c$</span></li></ul>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>超固结比($OCR$)</h5>\n<div class=\"my-2.5 px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800/60 overflow-x-auto text-center text-sm\">$$OCR = \\frac{\\sigma_c}{\\sigma_{s}}$$</div>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">$\\sigma_c$: 土层在历史上曾经承受过的最大有效固结压力</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">$\\sigma_{s}$: 土层当前所处的天然有效土柱自重应力</span></li></ul>\n<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">三大固结状态土体的划分与工程特性</h4>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>正常固结土(NC土, Normal Consolidation)</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">条件特征: $OCR = 1$ ($\\sigma_c = \\sigma_{s}$)</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">形成背景: 土层自沉积以来, 当前所受的自重有效应力即为其历史上经历过的最大压力</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">压缩特性: 施加外荷载后立刻沿正常压缩线压缩, 压缩性较大</span></li></ul>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>超固结土(OC土, Over Consolidation)</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">条件特征: $OCR > 1$ ($\\sigma_c > \\sigma_{s}$)</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">形成背景: 历史上曾经覆盖过很厚土层(经地质构造抬升剥蚀)、冰川覆盖消融、或地下水位大幅变动上升</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">压缩特性: 当外加荷载在先期固结压力以内时($p \\le \\sigma_c$), 沿极其平缓的回弹再压缩线($C_s$)变形, 结构密实致密, 沉降极小; 只有当外荷载超过先期压力($p > \\sigma_c$)时, 变形才显著增大</span></li></ul>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>欠固结土(UC土, Under Consolidation)</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">条件特征: $OCR < 1$ ($\\sigma_c < \\sigma_{s}$)</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">形成背景: 近代地质时期新沉积的三角洲黏土层、河流冲填土、人工大面积水力吹填土等, 自身自重作用下的孔隙水尚未完全排出固结</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">压缩特性: 即使地表面不施加任何外来建筑荷载, 土体在自身未完成的自重作用下仍会发生持续长期的<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">自重欠固结沉降</span></strong></span></li></ul>"
            },
            {
              "id": "t-04-2-3",
              "title": "4.2.3 原位压缩曲线和原位再压缩曲线",
              "importance": 1,
              "contentHtml": "<div class=\"my-2 px-3 py-2 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-dashed border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs flex items-center gap-2\"><span>📌</span><span><strong>待补充笔记（原书 P.146）</strong></span></div>"
            }
          ],
          "flashcards": []
        },
        {
          "id": "sec-04-3",
          "title": "4.3 地基沉降量计算",
          "topics": [
            {
              "id": "t-04-3-0",
              "title": "4.3 地基沉降量计算",
              "importance": 2,
              "contentHtml": "<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">地基沉降三组分体系</h4>\n<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\">黏性土地基在荷载作用下的总沉降量由三大力学机理组成:</p>\n<div class=\"my-2.5 px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800/60 overflow-x-auto text-center text-sm\">$$s = s_d + s_c + s_s$$</div>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\"><strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">瞬时沉降($s_d$, 初始剪切变形)</span></strong>: 荷载施加瞬间发生, 土中<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">不排水</span></strong>, 体积不变条件下<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">土骨架发生剪切畸变</span></strong>引起</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\"><strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">主固结沉降($s_c$)</span></strong>: 超静孔隙水压力随时间向外渗流排出, 有效应力增长, <strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">土骨架孔隙体积压缩</span></strong>减小引起, <strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">占总沉降绝大部分</span></strong></span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\"><strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">次固结沉降($s_s$)</span></strong>: 主固结超孔压消散完毕后, 土骨架在恒定有效应力作用下发生极其缓慢的固结流变与颗粒<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">蠕变变形</span></strong>引起</span></li></ul>\n<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">沉降计算的弹性理论法</h4>\n<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\">基于弹性力学半无限空间理论求解地基表面在竖向荷载作用下的沉降量，适用于初步估算瞬时沉降或地基均匀弹性变形。</p>\n<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\">沉降影响系数统一计算公式与数值规律（考点）：</p>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">统一公式：&lt;br&gt;$$s = \\omega \\frac{1 - \\mu^2}{E_0} b \\cdot p$$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">$\\omega$ 的取值，按不同求解要求取如下值:</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">$\\omega_c$：柔性角点沉降系数（最小）</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">$\\omega_m$：柔性平均沉降系数</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">$\\omega_0$：柔性中心点沉降系数（最大）</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">$\\omega_r$：刚性基础沉降系数</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">$b$：矩形荷载的宽度或圆形荷载的直径</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">$E_0$：地基土变形模量($\\text{MPa}$)</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">$p$：地基表面均布荷载，常取基底平均附加压力 $p_0$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">$\\mu$：泊松比</span></li></ul>"
            },
            {
              "id": "t-04-3-1",
              "title": "4.3.1 一维压缩基本课题",
              "importance": 2,
              "contentHtml": "<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\">针对<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">侧限条件</span></strong>下均质<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">单一土层</span></strong>在竖向荷载作用下沿深度方向压缩沉降的解析求解，是分层总和法的力学基石。</p>\n<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">1. 基本物理模型与体积变形准则</h4>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\"><strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">侧限应变假定</span></strong>：</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">土层水平方向完全受限（$\\varepsilon_x = \\varepsilon_y = 0$），侧向无位移，仅发生竖向压缩变形（$\\varepsilon_z \\neq 0$）；</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">土层体积变化率完全等于竖向线应变。</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\"><strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">基于孔隙比变化的沉降量基本公式（考点）</span></strong>：</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">土颗粒骨架体积在受压过程中保持绝对恒定，土层压缩完全由孔隙体积减小引起：&lt;br&gt;$$s = \\varepsilon_z H = \\frac{\\Delta e}{1 + e_1} H = \\frac{e_1 - e_2}{1 + e_1} H$$</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">式中：</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">$H$：受压均质土层的总厚度（$\\text{m}$）；</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">$e_1$：压缩前土层的初始孔隙比（对应平均自重应力状态）；</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">$e_2$：荷载作用压缩稳定后的孔隙比（对应自重加附加应力的总应力状态）；</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">$\\Delta e = e_1 - e_2$：孔隙比减少量。</span></li></ul>\n<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">2. 方法一：基于 $e - p$ 压缩曲线的计算（割线模量法）</h4>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\"><strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">压缩系数法公式</span></strong>：</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">由压缩系数定义：$e_1 - e_2 = a (p_2 - p_1) = a \\cdot p$（其中 $p = \\sigma_z$ 为土层平均附加应力）：&lt;br&gt;$$s = \\frac{a}{1 + e_1} p \\cdot H$$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\"><strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">体积压缩系数与压缩模量法公式</span></strong>：</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">引入体积压缩系数 $m_v = \\frac{a}{1 + e_1} = \\frac{1}{E_s}$：&lt;br&gt;$$s = m_v \\cdot p \\cdot H = \\frac{p \\cdot H}{E_s}$$</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">式中：$E_s = \\frac{1 + e_1}{a}$ 为土的侧限压缩模量（$\\text{MPa}$）；$m_v$ 为体积压缩系数（$\\text{MPa}^{-1}$）。</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\"><strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">考虑侧向变形影响的修正（三维向一维修正）</span></strong>：</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">当地基土允许微量侧向变形时，沉降量乘上修正系数 $\\beta$：&lt;br&gt;$$s = \\beta \\frac{p \\cdot H}{E_s}, \\quad \\beta = 1 - \\frac{2\\nu^2}{1 - \\nu}$$&lt;br&gt;式中 $\\nu$ 为土的侧压系数或泊松比。</span></li></ul>\n<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">3. 方法二：基于 $e - \\lg p$ 曲线与应力历史的计算（超固结土与正常固结土）（仅作了解，非考点）</h4>\n<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\">采用推定的原位压缩曲线（斜率 $C_c$）与再压缩曲线（斜率 $C_s$ 或 $C_e$），能够严格考虑土体历史上所经历的最大前期固结压力 $\\sigma_c$。</p>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">1.</span></span><span class=\"flex-1 min-w-0\">正常固结土（NC 土，$\\sigma_c = p_1$）：</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">土层受荷全过程均处于原位正常压缩线上，受压变形公式：&lt;br&gt;$$s = \\frac{C_c}{1 + e_1} H \\lg\\left(\\frac{p_2}{p_1}\\right) = \\frac{C_c}{1 + e_1} H \\lg\\left(\\frac{p_1 + \\sigma_z}{p_1}\\right)$$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">2.</span></span><span class=\"flex-1 min-w-0\">超固结土（OC 土，$\\sigma_c > p_1$）：</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">① <strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">工况一：最终总应力未超过前期固结压力（$p_2 \\le \\sigma_c$）</span></strong>：</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">土体一直在回弹再压缩曲线上受荷，压缩量较小，受再压缩指数 $C_s$ 控制：&lt;br&gt;$$s = \\frac{C_s}{1 + e_1} H \\lg\\left(\\frac{p_2}{p_1}\\right)$$</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">② <strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">工况二：最终总应力超过前期固结压力（$p_2 > \\sigma_c$）</span></strong>：</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">变形过程分为两个阶段：第一阶段由 $p_1$ 加载至 $\\sigma_c$，沿再压缩曲线变形；第二阶段由 $\\sigma_c$ 继续加载至 $p_2$，沿原位正常压缩曲线变形：&lt;br&gt;$$s = \\frac{C_s}{1 + e_1} H \\lg\\left(\\frac{\\sigma_c}{p_1}\\right) + \\frac{C_c}{1 + e_1} H \\lg\\left(\\frac{p_2}{\\sigma_c}\\right)$$</span></li></ul>\n<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">4. 单一土层一维压缩沉降计算标准四步法（考点）</h4>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">1.</span></span><span class=\"flex-1 min-w-0\">确定计算厚度：</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">确定受压均质土层总厚度 $H$；</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">2.</span></span><span class=\"flex-1 min-w-0\">计算初始自重应力 $p_1$：</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">取土层中点截面（$z = H/2$），计算平均竖向有效自重应力 $p_1 = \\sigma_{cz} = \\frac{1}{2} \\gamma' H$，查室内压缩试验曲线确定初始孔隙比 $e_1$；</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">3.</span></span><span class=\"flex-1 min-w-0\">计算最终总应力 $p_2$：</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">计算土层中点处的平均竖向附加应力 $\\sigma_z = p$，总压力 $p_2 = p_1 + \\sigma_z$，查压缩试验曲线确定最终孔隙比 $e_2$；</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">4.</span></span><span class=\"flex-1 min-w-0\">代入公式求解：</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">代入公式 $s = \\frac{e_1 - e_2}{1 + e_1} H$ 或相应模量公式计算最终沉降量。</span></li></ul>"
            },
            {
              "id": "t-04-3-2",
              "title": "4.3.2 沉降计算分层总和法",
              "importance": 2,
              "contentHtml": "<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">规范推荐建筑地基沉降计算方法(改进分层总和法)</h4>\n<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\">我国现行《建筑地基基础设计规范》(GB 50007)基于弹性半空间应力分布与单向压缩沉降修正的<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">分层总和法</span></strong></p>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>计算公式</h5>\n<div class=\"my-2.5 px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800/60 overflow-x-auto text-center text-sm\">$$s = \\psi_s s' = \\psi_s \\sum_{i=1}^n \\Delta s'_i = \\psi_s \\sum_{i=1}^n \\frac{p_0}{E_{si}} (z_i \\bar{\\alpha}_i - z_{i-1} \\bar{\\alpha}_{i-1})$$</div>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">$s$: 地基最终计算变形量($\\text{mm}$)</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">$s'$: 按弹性理论应力面积计算的分层总和沉降计算值</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">$\\psi_s$: 沉降计算经验系数, 根据<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">基底附加压力</span></strong> $p_0$ 与基底下计算深度范围内<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">压缩模量当量值</span></strong> $\\bar{E}_s$ 查规范表选取</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">$p_0$: 准永久组合下的基底平均附加压力($p_0 = p_k - \\gamma_m d$)</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">$E_{si}$: 第 $i$ 层土的<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">侧限压缩模量</span></strong>, 取土层自重应力至自重应力加附加应力应力段内的指标</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">$z_i, z_{i-1}$: 基础底面至第 $i$ 层土底面、顶面的距离</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">$\\bar{\\alpha}_i, \\bar{\\alpha}_{i-1}$: 基础底面至第 $i$ 层土底面、顶面范围内的<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">平均附加应力系数</span></strong></span></li></ul>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>土层分层厚度($h_i$)划分原则</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">沿土层天然分界面、<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">地下水位线处必须设置分层界面</span></strong></span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">同一均质土层内部的分层厚度宜取 $h_i \\le (0.3 \\sim 0.6) b$, 且不宜大于 $2.0\\text{ m}$</span></li></ul>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>地基变形计算深度($z_n$, 压缩层下限深度)确定原则</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">1.</span></span><span class=\"flex-1 min-w-0\">向上计算附加应力法:</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">计算深度 $z_n$ 处的向上土层计算厚度 $\\Delta z$ 范围内的附加应力值, 满足与土的自重应力比值:&lt;br&gt;$$\\Delta \\sigma_z \\le 0.2 \\sigma_{cz}$$</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">若 $z_n$ 处土层为软弱黏性土层时, 控制比值标准收严为:&lt;br&gt;$$\\Delta \\sigma_z \\le 0.1 \\sigma_{cz}$$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">2.</span></span><span class=\"flex-1 min-w-0\">基础沉降反向验算标准:</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">当计算至某深度时, 该层土计算压缩量 $\\Delta s'_i \\le 0.025 \\sum \\Delta s'_i$ 时即可终止计算深度</span></li></ul>"
            },
            {
              "id": "t-04-3-3",
              "title": "4.3.3 关于地基沉降计算的讨论",
              "importance": 1,
              "contentHtml": "<div class=\"my-2 px-3 py-2 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-dashed border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs flex items-center gap-2\"><span>📌</span><span><strong>待补充笔记（原书 P.159）</strong></span></div>"
            }
          ],
          "flashcards": []
        },
        {
          "id": "sec-04-4",
          "title": "4.4 饱和土体渗流固结理论",
          "topics": [
            {
              "id": "t-04-4-1",
              "title": "4.4.1 太沙基一维渗流固结理论",
              "importance": 2,
              "contentHtml": "<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">一维渗透固结基本物理模型</h4>\n<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\">大面积均布荷载作用于侧限地基表面, 土层中的孔隙水仅沿<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">竖向渗流</span></strong>排出的简化数学力学模型</p>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>太沙基一维固结六大基本假定</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">1.</span></span><span class=\"flex-1 min-w-0\">土层均质、各向同性且处于<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">完全饱和</span></strong>状态</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">2.</span></span><span class=\"flex-1 min-w-0\">土颗粒与孔隙水本身绝对<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">不可压缩</span></strong></span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">3.</span></span><span class=\"flex-1 min-w-0\">水的渗流与土骨架压缩仅在<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">竖直方向</span></strong>发生(一维单向流动与一维侧限应变)</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">4.</span></span><span class=\"flex-1 min-w-0\">水在土中的渗透流动严格符合<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">达西层流渗透定律</span></strong>, 且渗透系数 $k$ 在固结全过程中保持常数</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">5.</span></span><span class=\"flex-1 min-w-0\">土骨架的应力-应变关系符合线性弹性规律, <strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">压缩系数</span></strong> $a$ <strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">保持常数</span></strong></span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">6.</span></span><span class=\"flex-1 min-w-0\">外部荷载是一次<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">瞬时施加</span></strong>的均布外荷载, 在固结全过程中<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">总应力恒定不变</span></strong></span></li></ul>\n<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">一维渗透固结基本微分方程</h4>\n<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\">反映了超静孔压的<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">消散速度</span></strong>与孔压沿<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">竖向的分布</span></strong>有关:</p>\n<div class=\"my-2.5 px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800/60 overflow-x-auto text-center text-sm\">$$\\frac{\\partial u}{\\partial t} = C_v \\frac{\\partial^2 u}{\\partial z^2}$$</div>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">$u$: 深度 $z$ 处、时刻 $t$ 的<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">超静孔隙水压力</span></strong></span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">$t$: 固结经历的时间</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">$z$: 土层深度坐标</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">$C_v$: 土的<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">固结系数</span></strong>(Consolidation Coefficient)</span></li></ul>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>固结系数($C_v$)物理意义与公式（考点）</h5>\n<div class=\"my-2.5 px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800/60 overflow-x-auto text-center text-sm\">$$C_v = \\frac{k (1 + e)}{a \\gamma_w} = \\frac{k E_s}{\\gamma_w}$$</div>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">单位: $\\text{cm}^2/\\text{s}$ 或 $\\text{m}^2/\\text{年}$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">物理意义: 综合反映<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">土层渗透快慢</span></strong>与<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">压缩性高低</span></strong>的综合力学参数</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">规律: 渗透系数 $k$ 越大、压缩模量 $E_s$ 越高(压缩系数 $a$ 越小), 固结系数 $C_v$ 越大, 超孔压消散与地基排水固结速率越快</span></li></ul>\n<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">时间因数($T_v$)与排水距离($H$)（考点）</h4>\n<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\">时间因数是无量纲的时间物理量, 反映超静孔压消散的程度，也即<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">固结程度</span></strong>:</p>\n<div class=\"my-2.5 px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800/60 overflow-x-auto text-center text-sm\">$$T_v = \\frac{C_v t}{H^2}$$</div>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">$t$: 荷载施加后的持续时间</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">$H$: 土层中水分子排出的<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">最大渗流路径长度(排水距离)</span></strong></span></li></ul>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>单面排水 vs 双面排水核心准则</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">1.</span></span><span class=\"flex-1 min-w-0\">双面排水:</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">土层上下两面均有透水砂层</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">排水距离为土层总厚度的一半: $H = \\frac{H_0}{2}$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">2.</span></span><span class=\"flex-1 min-w-0\">单面排水:</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">土层一面为透水层, 另一面为不透水基岩</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">排水距离等于土层的全厚度: $H = H_0$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">3.</span></span><span class=\"flex-1 min-w-0\">考点高频命题结论:</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">在土层厚度相同、固结系数相同、达到相同固结度 $U_t$ 条件下:&lt;br&gt;$$\\frac{t_{\\text{单面}}}{t_{\\text{双面}}} = \\frac{H_{\\text{单面}}^2}{H_{\\text{双面}}^2} = \\frac{H_0^2}{(H_0/2)^2} = 4$$</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\"><strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">单面排水所需的时间是双面排水的整整 4 倍</span></strong></span></li></ul>\n<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">土层固结度指标与时程计算</h4>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>某点 $M$ 处的固结度($U_{z,t}$)</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">反映土层深处某单一点上有效应力发挥的比例:&lt;br&gt;$$U_z = \\frac{\\sigma'_{z,t}}{\\sigma_z} = 1 - \\frac{u_{z,t}}{\\sigma_z}$$</span></li></ul>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>地基平均固结度($U_t$)</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">反映整个土层在时刻 $t$ 完成的主<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">固结程度</span></strong>与<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">沉降</span></strong>完成比例:&lt;br&gt;$$U_t = \\frac{\\text{有效应力分布面积}}{\\text{总应力分布面积}} = \\frac{S_t}{S_\\infty}$$</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">$S_t$: 时刻 $t$ 时的地基实测沉降量</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">$S_\\infty$: 地基最终主固结稳定总沉降量</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">结论:</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">确定 $S_t$ 的关键是确定 $U_t$</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">确定 $U_t$ 的关键是确定 $U_{z,t}$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\"><strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">均布荷载单向排水求解</span></strong>：&lt;br&gt;$$U_t = 1 - \\frac{\\int_0^H u_{z,t} \\, dz}{\\int_0^H \\sigma_z \\, dz}$$</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\"><strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">一般解</span></strong>：&lt;br&gt;$$U_t = 1 - \\frac{8}{\\pi^2} \\sum_{m=1}^{\\infty} \\frac{1}{m^2} e^{-m^2 \\left(\\frac{\\pi^2}{4}\\right) T_v}$$</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\"><strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">图表解</span></strong>：P147，图4-29，曲线 ①</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\"><strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">近似解</span></strong>：&lt;br&gt;$$U_t = 1 - \\frac{8}{\\pi^2} e^{-\\frac{\\pi^2}{4} T_v}$$</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\"><strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">简化解</span></strong>：&lt;br&gt;$$<br>\\begin{cases}<br>T_v = \\frac{\\pi}{4} U_t^2 & (U_t \\le 0.6) \\\\[1ex]<br>T_v = -0.933 \\lg(1 - U_t) - 0.085 & (U_t > 0.6) \\\\[1ex]<br>T_v \\approx 3 U_t & (U_t = 1)<br>\\end{cases}<br>$$</span></li></ul>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>工程实践双向求解问题</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\"><strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">求已知运行时间 $t$ 时的地基沉降量</span></strong>：</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">STEP 1 确定参数 $C_v = \\frac{k (1 + e)}{a \\gamma_w} = \\frac{k E_s}{\\gamma_w}$，$t$，排水距离 $H$</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">STEP 2 $T_v = \\frac{C_v t}{H^2}$</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">STEP 3 求 $U_t$（查表法 / 读曲线法 / 公式法）</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">STEP 4 $s_t = U_t \\cdot s_\\infty$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\"><strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">求达到规定沉降量或固结度(如 $U_t = 0.8$)所需的时间</span></strong>：</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">STEP 1 确定 $U_t$</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">STEP 2 求 $T_v$（查表法 / 读曲线法 / 公式法）</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">STEP 3 $t = \\frac{T_v H^2}{C_v}$</span></li></ul>"
            },
            {
              "id": "t-04-4-2",
              "title": "4.4.2 关于渗流固结理论的研究进展",
              "importance": 1,
              "contentHtml": "<div class=\"my-2 px-3 py-2 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-dashed border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs flex items-center gap-2\"><span>📌</span><span><strong>待补充笔记（原书 P.171）</strong></span></div>"
            }
          ],
          "flashcards": []
        }
      ]
    },
    {
      "id": "m5",
      "subjectId": "soil",
      "num": "05",
      "title": "第5章 土的抗剪强度",
      "tagline": "莫尔-库仑强度理论、极限平衡条件、直剪/三轴试验、应力路径与强度指标选用",
      "weight": "强度与稳定核心 · 专业高频 ★★★★★",
      "macroSummary": {
        "logic": "土体破坏本质上是剪切破坏。本章沿【莫尔-库仑定律与极限平衡方程】→【破裂面夹角 45°+φ/2】→【直剪与三轴 UU/CU/CD 试验对比】→【应力路径与破坏主应力线】→【工程实际中总应力/有效应力强度指标选用】展开。",
        "coreFormulas": [
          {
            "name": "大主应力极限平衡方程",
            "math": "\\sigma_{1f} = \\sigma_3 \\tan^2\\left(45^\\circ + \\frac{\\varphi}{2}\\right) + 2c \\tan\\left(45^\\circ + \\frac{\\varphi}{2}\\right)"
          },
          {
            "name": "小主应力极限平衡方程",
            "math": "\\sigma_{3f} = \\sigma_1 \\tan^2\\left(45^\\circ - \\frac{\\varphi}{2}\\right) - 2c \\tan\\left(45^\\circ - \\frac{\\varphi}{2}\\right)"
          },
          {
            "name": "破坏面方位角",
            "math": "\\alpha_f = 45^\\circ + \\frac{\\varphi}{2} \\quad (\\text{与大主应力 } \\sigma_1 \\text{ 作用面夹角})"
          },
          {
            "name": "黏性土临界拉裂深度",
            "math": "z_0 = \\frac{2c}{\\gamma \\sqrt{K_a}}, \\quad h_{cr} = 2 z_0 = \\frac{4c}{\\gamma \\sqrt{K_a}}"
          }
        ],
        "mindmapTree": [
          {
            "node": "5.1 概述",
            "children": [
              "5.1 概述"
            ]
          },
          {
            "node": "5.2 土的抗剪强度理论",
            "children": [
              "5.2.1 直剪试验与库仑公式",
              "5.2.2 土的抗剪强度机理",
              "5.2.3 莫尔-库仑强度理论"
            ]
          },
          {
            "node": "5.3 土的抗剪强度的测定试验",
            "children": [
              "5.3.1 直剪试验",
              "5.3.2 三轴压缩试验",
              "5.3.3 无侧限压缩试验",
              "5.3.4 十字板剪切试验"
            ]
          },
          {
            "node": "5.4 应力路径和破坏主应力线",
            "children": [
              "5.4.1 应力路径及表示方法",
              "5.4.2 强度包线与破坏主应力线",
              "5.4.3 总应力路径与有效应力路径"
            ]
          },
          {
            "node": "5.5 土的抗剪强度指标",
            "children": [
              "5.5.1 总应力强度指标和有效应力强度指标",
              "5.5.2 三轴试验强度指标",
              "5.5.3 直剪试验强度指标",
              "5.5.4 残余抗剪强度指标",
              "5.5.5 土的强度指标的工程应用"
            ]
          }
        ]
      },
      "traps": [
        "【极易错】土体破坏面不是最大剪应力面（45°），而是与大主应力作用面成 45° + φ/2 的平面！",
        "【极易错】饱和黏性土快剪/不固结不排水剪（UU）所得内摩擦角 φu ≈ 0，强度包线近似水平！"
      ],
      "flashcards": [
        {
          "id": "pro-fc-m5-6",
          "type": "trap",
          "typeLabel": "⚠️ 易错雷区",
          "q": "【避坑题眼】剪切破坏面与小主应力 σ3 作用面的夹角是多少？",
          "a": "与小主应力 $\\sigma_3$ 作用面的夹角为：\n$$90^\\circ - \\left(45^\\circ + \\frac{\\varphi}{2}\\right) = 45^\\circ - \\frac{\\varphi}{2}$$",
          "trap": "与 σ1 作用面夹角为 45°+φ/2；与 σ3 作用面夹角为 45°-φ/2！"
        },
        {
          "id": "pro-fc-m5-7",
          "type": "concept",
          "typeLabel": "🧠 知识导图",
          "q": "直剪快剪(Q)、固结快剪(CQ)、慢剪(S) 分别对应三轴试验的哪种试验方法？",
          "a": "对应关系：\n• 直剪快剪 (Q) $\\Leftrightarrow$ 三轴不固结不排水剪 (UU 试验)\n• 直剪固结快剪 (CQ) $\\Leftrightarrow$ 三轴固结不排水剪 (CU 试验)\n• 直剪慢剪 (S) $\\Leftrightarrow$ 三轴固结排水剪 (CD 试验)",
          "trap": "UU对应快剪，CU对应固结快剪，CD对应慢剪。"
        },
        {
          "id": "pro-fc-m5-1",
          "type": "formula",
          "typeLabel": "📐 必备公式",
          "q": "土的灵敏度 St 的定义公式是什么？反映土体的什么力学特性？",
          "a": "1. 定义公式：\n$$S_t = \\frac{q_u}{q_{ur}}$$\n（$q_u$: 原状土无侧限抗压强度; $q_{ur}$: 重塑土无侧限抗压强度）\n2. 物理意义：反映黏性土原状结构强弱，以及天然结构受扰动破坏后抗剪强度的衰减程度。",
          "trap": "灵敏度越大，受施工扰动后承载力跌落越剧烈！"
        },
        {
          "id": "pro-fc-m5-2",
          "type": "concept",
          "typeLabel": "🧠 知识导图",
          "q": "绝对刚性基础在弹性黏性土地基与无黏性砂土地基上，基底反力分别呈什么形状？",
          "a": "• 黏性土与弹性地基：边缘受侧向剪切约束变形小，反力呈中间小、边缘极大的【马鞍形】；\n• 砂土地基：边缘无侧限抗剪强度趋于零，反力呈中间大、两端小的【倒抛物线形 / 钟形】。",
          "trap": "刚性基础黏性土反力为马鞍形，砂土为倒抛物线形！"
        },
        {
          "id": "pro-fc-m5-3",
          "type": "concept",
          "typeLabel": "🧠 知识导图",
          "q": "太沙基有效应力原理的核心平衡公式是什么？土的变形和强度取决于什么应力？",
          "a": "1. 核心平衡公式：\n$$\\sigma = \\sigma' + u \\iff \\sigma' = \\sigma - u$$\n2. 决定律：土体的体积变形与抗剪强度，【完全且唯一取决于土骨架所承担的有效应力 $\\sigma'$】！",
          "trap": "总应力增加如果不转化为有效应力，土的抗剪强度就不会增长！"
        },
        {
          "id": "pro-fc-m5-4",
          "type": "concept",
          "typeLabel": "🧠 知识导图",
          "q": "斯肯普顿（Skempton）极限承载力公式适用于什么土质？抗剪强度假定是什么？",
          "a": "适用于饱和软黏土地基在【不排水快剪条件（$\\varphi_u = 0$）】下的承载力计算，内摩擦角为零，完全依靠不排水黏聚力 $c_u$ 承担荷载。",
          "trap": "斯肯普顿公式专为饱和软黏土 φu=0 设计！"
        },
        {
          "id": "pro-fc-m5-5",
          "type": "trap",
          "typeLabel": "⚠️ 易错雷区",
          "q": "【避坑题眼】土体发生剪切滑移破坏的面，与大主应力 σ1 作用面的夹角是多少？是45°平面吗？为什么？",
          "a": "【经典命题陷阱】：\n夹角为：$$\\alpha_f = 45^\\circ + \\frac{\\varphi}{2}$$\n【绝不是剪应力最大的 45° 平面】！\n因为虽然 45° 面上剪应力最大，但该面上法向压应力也大导致抗剪强度也大。在 $45^\\circ + \\varphi/2$ 斜截面上，【剪应力与抗剪强度的比值】率先达到极值极限，故率先破坏！",
          "trap": "剪切破坏面方位角是 45° + φ/2，绝对不是 45°！"
        },
        {
          "id": "pro-fc-m5-8",
          "type": "formula",
          "typeLabel": "📐 必备公式",
          "q": "现场十字板剪切试验（VST）测得的是土体的什么抗剪强度指标？适用于什么土层？",
          "a": "1. 测得指标：实测得到的是土体的【不排水抗剪强度 $c_u$】！\n2. 适用土质：适用于原状取土极其困难的深厚【饱和软黏土、淤泥及淤泥质土】。",
          "trap": "十字板剪切试验实测的是不排水抗剪强度 cu，不是有效强度指标。"
        },
        {
          "id": "pro-fc-m5-9",
          "type": "trap",
          "typeLabel": "⚠️ 易错雷区",
          "q": "【避坑题眼】古滑坡治理与滑坡体稳定性验算时，为什么严禁采用初始峰值强度指标？必须采用什么指标？",
          "a": "【致命雷区】：\n滑坡历史上已经滑动破坏过，滑动面土体结构被完全破坏搓碎，抗剪强度已由初始峰值跌落至残余极限。\n因此计算滑坡治理与复核时，【必须严格采用滑裂面上的残余抗剪强度指标（Residual Strength）】，严禁采用初始峰值指标！",
          "trap": "滑坡治理计算严禁采用峰值强度，必须采用残余抗剪强度指标！"
        }
      ],
      "sections": [
        {
          "id": "sec-05-1",
          "title": "5.1 概述",
          "topics": [
            {
              "id": "t-05-1-0",
              "title": "5.1 概述",
              "importance": 2,
              "contentHtml": "<div class=\"my-2 px-3 py-2 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-dashed border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs flex items-center gap-2\"><span>📌</span><span><strong>待补充笔记（原书 P.177）</strong></span></div>"
            }
          ],
          "flashcards": [
            {
              "id": "pro-fc-m5-6",
              "type": "trap",
              "typeLabel": "⚠️ 易错雷区",
              "q": "【避坑题眼】剪切破坏面与小主应力 σ3 作用面的夹角是多少？",
              "a": "与小主应力 $\\sigma_3$ 作用面的夹角为：\n$$90^\\circ - \\left(45^\\circ + \\frac{\\varphi}{2}\\right) = 45^\\circ - \\frac{\\varphi}{2}$$",
              "trap": "与 σ1 作用面夹角为 45°+φ/2；与 σ3 作用面夹角为 45°-φ/2！"
            },
            {
              "id": "pro-fc-m5-7",
              "type": "concept",
              "typeLabel": "🧠 知识导图",
              "q": "直剪快剪(Q)、固结快剪(CQ)、慢剪(S) 分别对应三轴试验的哪种试验方法？",
              "a": "对应关系：\n• 直剪快剪 (Q) $\\Leftrightarrow$ 三轴不固结不排水剪 (UU 试验)\n• 直剪固结快剪 (CQ) $\\Leftrightarrow$ 三轴固结不排水剪 (CU 试验)\n• 直剪慢剪 (S) $\\Leftrightarrow$ 三轴固结排水剪 (CD 试验)",
              "trap": "UU对应快剪，CU对应固结快剪，CD对应慢剪。"
            }
          ]
        },
        {
          "id": "sec-05-2",
          "title": "5.2 土的抗剪强度理论",
          "topics": [
            {
              "id": "t-05-2-1",
              "title": "5.2.1 直剪试验与库仑公式",
              "importance": 2,
              "contentHtml": "<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">库仑定律(Coulomb's Law)</h4>\n<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\">法国学者库仑于 1776 年根据砂石和黏土的剪切试验提出, 土的抗剪强度是剪切滑动面上法向正应力的单值线性函数</p>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>库仑强度公式</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">总应力强度公式:&lt;br&gt;$$\\tau_f = c + \\sigma \\tan\\varphi$$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">有效应力强度公式:&lt;br&gt;$$\\tau_f = c' + \\sigma' \\tan\\varphi' = c' + (\\sigma - u) \\tan\\varphi'$$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">$\\tau_f$: 土的抗剪强度($\\text{kPa}$)</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">$\\sigma, \\sigma'$: 剪切滑动面上的总法向正应力与有效法向正应力($\\text{kPa}$)</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">$c, c'$: 土的黏聚力(内聚力)与有效黏聚力($\\text{kPa}$)</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">$\\varphi, \\varphi'$: 土的内摩擦角与有效内摩擦角($^\\circ$)</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">$\\tan\\varphi$: 土的内摩擦系数</span></li></ul>"
            },
            {
              "id": "t-05-2-2",
              "title": "5.2.2 土的抗剪强度机理",
              "importance": 2,
              "contentHtml": "<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">抗剪强度两大组成要素</h4>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">1.</span></span><span class=\"flex-1 min-w-0\"><strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">摩擦强度($\\sigma \\tan\\varphi$)</span></strong>:</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">产生机理:</span></li><li class=\"pl-12 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">剪切面上土颗粒相互接触产生的<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">滑动摩擦</span></strong></span></li><li class=\"pl-12 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">颗粒间相互咬合互锁跨越爬坡克服的<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">咬合摩擦</span></strong></span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">规律特征:</span></li><li class=\"pl-12 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">与剪切滑动面上的法向正应力 $\\sigma$ 成正比</span></li><li class=\"pl-12 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">无黏性砂土仅靠摩擦强度抵抗剪切($c = 0$)</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">2.</span></span><span class=\"flex-1 min-w-0\"><strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">黏聚强度($c$)</span></strong>:</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">细粒土:</span></li><li class=\"pl-12 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">产生机理:</span></li><li class=\"pl-12 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">细粒土胶结物质的化学<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">胶结力</span></strong></span></li><li class=\"pl-12 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">黏粒表面结合水膜产生的<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">毛细水负压假吸力</span></strong></span></li><li class=\"pl-12 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">黏土矿物双电层分子间<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">静电引力（库仑力）</span></strong></span></li><li class=\"pl-12 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">范德华力（萍水相逢的中性电子互相吸引力）</span></li><li class=\"pl-12 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">规律特征: 与法向正应力大小无关, 反映土颗粒之间的固有空间微观结合强度</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">粗粒土:</span></li><li class=\"pl-12 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">一般是无黏性土，不具有黏聚强度（$c = 0$）</span></li><li class=\"pl-12 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">非饱和砂土，粒间受毛细压力，具有<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">假黏聚力</span></strong></span></li></ul>"
            },
            {
              "id": "t-05-2-3",
              "title": "5.2.3 莫尔-库仑强度理论",
              "importance": 2,
              "contentHtml": "<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">土中一点的应力状态与莫尔应力圆</h4>\n<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\">通过土体单元体某微元上的大主应力 $\\sigma_1$ 和小主应力 $\\sigma_3$, 确定任意斜截面方位上的正应力 $\\sigma_\\alpha$ 和剪应力 $\\tau_\\alpha$</p>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>摩尔圆绘制步骤与参数计算</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">1.</span></span><span class=\"flex-1 min-w-0\"><strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">核心已知量</span></strong>：</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">已知正应力：$\\sigma_x$, $\\sigma_y$</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">已知剪应力：$\\tau_{xy}$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">2.</span></span><span class=\"flex-1 min-w-0\"><strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">摩尔圆参数计算</span></strong>：</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">圆心位置：$p = (\\sigma_x + \\sigma_y) / 2$</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">半径计算：$r = \\sqrt{((\\sigma_x - \\sigma_y) / 2)^2 + \\tau_{xy}^2}$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">3.</span></span><span class=\"flex-1 min-w-0\"><strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">主应力求解</span></strong>：</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">最大主应力：$\\sigma_1 = p + r$</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">最小主应力：$\\sigma_3 = p - r$</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">最大剪应力：$\\tau_{\\max} = r$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">4.</span></span><span class=\"flex-1 min-w-0\"><strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">摩尔圆绘制步骤</span></strong>：</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">在坐标系中标出圆心 $p$ 位于 $\\sigma$ 轴上的位置：$(p, 0)$</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">标出初始应力点 $A(\\sigma_x, \\tau_{xy})$ 与点 $B(\\sigma_y, -\\tau_{xy})$</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">连接 $A$、$B$ 两点，线段 $AB$ 必过圆心 $p$，且长度为直径 $2r$</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">以 $p$ 为圆心、$r$ 为半径画圆，与横轴相交的两点即为 $\\sigma_1$ 和 $\\sigma_3$</span></li></ul>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>用主应力表示莫尔圆</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">圆心位于横坐标轴上 $\\left(\\frac{\\sigma_1 + \\sigma_3}{2}, 0\\right)$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">半径为最大剪应力值 $R = \\frac{\\sigma_1 - \\sigma_3}{2}$</span></li></ul>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>与主应力作用面成 $\\alpha$ 夹角的截面上的应力</h5>\n<div class=\"my-2.5 px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800/60 overflow-x-auto text-center text-sm\">$$\\sigma_\\alpha = \\frac{\\sigma_1 + \\sigma_3}{2} + \\frac{\\sigma_1 - \\sigma_3}{2} \\cos 2\\alpha$$</div>\n<div class=\"my-2.5 px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800/60 overflow-x-auto text-center text-sm\">$$\\tau_\\alpha = \\frac{\\sigma_1 - \\sigma_3}{2} \\sin 2\\alpha$$</div>\n<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">莫尔-库仑极限平衡破坏准则</h4>\n<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\">将库仑强度包线与微元土体莫尔应力圆相结合, 判定土体中某点是否处于极限剪切破坏状态</p>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>三种应力状态判别</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\"><strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">弹性安全状态</span></strong>:</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">莫尔应力圆全部位于库仑强度包线下方, 两者无交点</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">土体中任何平面上的剪应力均小于该面抗剪强度($\\tau < \\tau_f$), 土体未破坏</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\"><strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">极限平衡状态</span></strong>:</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">莫尔应力圆与库仑强度包线刚好<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">相切</span></strong>于一点</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">仅在切点所对应的剪切面上剪应力达到抗剪极限($\\tau = \\tau_f$), 土体处于即将剪切滑动的临界极限状态</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\"><strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">不可能存在的虚构应力状态</span></strong>:</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">莫尔应力圆割穿库仑强度包线, 表明剪应力已超越抗剪极限, 在实际土体中早在相切时刻已发生破坏</span></li></ul>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>土的极限平衡状态核心公式</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\"><strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">大主应力表达的极限平衡方程</span></strong>:&lt;br&gt;$$\\sigma_{1f} = \\sigma_3 \\tan^2\\left(45^\\circ + \\frac{\\varphi}{2}\\right) + 2c \\tan\\left(45^\\circ + \\frac{\\varphi}{2}\\right)$$&lt;br&gt;$\\sigma_{1f}$ 表示在 $\\sigma_{3}$ 作用下，土处于极限平衡状态时的 $\\sigma_{1}$ 值；实际 $\\sigma_{1} < \\sigma_{1f}$，土未发生破坏</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\"><strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">小主应力表达的极限平衡方程</span></strong>:&lt;br&gt;$$\\sigma_{3f} = \\sigma_1 \\tan^2\\left(45^\\circ - \\frac{\\varphi}{2}\\right) - 2c \\tan\\left(45^\\circ - \\frac{\\varphi}{2}\\right)$$&lt;br&gt;$\\sigma_{3f}$ 表示在 $\\sigma_{1}$ 作用下，土处于极限平衡状态时的 $\\sigma_{3}$ 值；实际 $\\sigma_{3} > \\sigma_{3f}$，土未发生破坏</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\"><strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">主应力差与平均主应力极限平衡方程（非考点）</span></strong>:&lt;br&gt;$$\\frac{\\sigma_1 - \\sigma_3}{2} = \\left(\\frac{\\sigma_1 + \\sigma_3}{2} + \\frac{c}{\\tan\\varphi}\\right) \\sin\\varphi$$</span></li></ul>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>剪切破坏面方位角核心规律</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">剪切破坏面与大主应力 $\\sigma_1$ 作用面的夹角:&lt;br&gt;$$\\alpha_f = 45^\\circ + \\frac{\\varphi}{2}$$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">剪切破坏面与小主应力 $\\sigma_3$ 作用面的夹角为 $45^\\circ - \\frac{\\varphi}{2}$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">考点核心陷阱: 土体发生剪切滑移破坏的面, <strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">绝不是剪应力最大的 $\\alpha = 45^\\circ$ 平面</span></strong>, 而是由【剪应力】与【该面抗剪强度】<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">比值</span></strong>率先达到极值的 $\\alpha_f = 45^\\circ + \\frac{\\varphi}{2}$ 破坏斜截面</span></li></ul>"
            }
          ],
          "flashcards": []
        },
        {
          "id": "sec-05-3",
          "title": "5.3 土的抗剪强度的测定试验",
          "topics": [
            {
              "id": "t-05-3-1",
              "title": "5.3.1 直剪试验",
              "importance": 2,
              "contentHtml": "<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\">将土样装入带有固定水平缝隙的上下剪切盒中, 施加垂直法向荷载 $P$ 后推动下盒使试样沿水平缝剪切破坏</p>\n<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">直剪试验三种剪切方法</h4>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\"><strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">快剪试验(Q)</span></strong>:</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">施加垂直压力后不待固结沉降稳定即刻施加水平剪力, 快速在 $3 \\sim 5\\text{ min}$ 内将试样剪破</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">适用条件: 模拟渗透性极差的<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">饱和软黏土</span></strong>在<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">快速施工</span></strong>、来不及排水固结下的受剪状态</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\"><strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">固结快剪试验(CQ)</span></strong>:</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">试样在垂直法向压力下充分排水固结沉降完全稳定后, 快速在数分钟内施加剪应力快速剪破</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">适用条件: 模拟<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">天然土体</span></strong>在现有自重下固结完成后, 遭受突加外来快速活荷载剪切</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\"><strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">（固结）慢剪试验(S)</span></strong>:</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">施加垂直压力充分排水固结后, 以极慢速率($\\le 0.02\\text{ mm/min}$)施加剪切力, 确保剪切过程中孔隙水充分自由排出不产生超静孔压</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">适用条件: 模拟施工缓慢、工期漫长、排水条件极好的黏土地基</span></li></ul>\n<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">直剪试验优缺点</h4>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\"><strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">优点</span></strong>: 设备简单、操作便捷、测试周期短</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\"><strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">缺点</span></strong>:</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">剪切滑动面被机械构造强制固定在上下盒接缝水平面上, <strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">该面并非土样实际最薄弱的剪切破坏面</span></strong></span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">剪切面上正应力与剪应力分布极不均匀, 边缘产生应力集中先行破坏</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">剪切过程中试样有效剪切受剪面积随位移逐渐减小</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">排水条件无法严格定量控制与密封测量孔隙水压力</span></li></ul>"
            },
            {
              "id": "t-05-3-2",
              "title": "5.3.2 三轴压缩试验",
              "importance": 2,
              "contentHtml": "<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\">将圆柱形土样置于压力室内密封乳胶膜内, 分别施加周围等压流体压力 $\\sigma_3$ 与轴向主应力差 $(\\sigma_1 - \\sigma_3)$ 的精密试验</p>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">固结：试样施加围压力 $\\sigma_1 = \\sigma_2 = \\sigma_3$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">剪切：试样施加应力差 $\\Delta \\sigma_1 = \\sigma_1 - \\sigma_3$</span></li></ul>\n<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">三轴试验三大排水试验类型</h4>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\"><strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">不固结不排水剪(UU 试验, 快剪)</span></strong>:</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">在施加围压 $\\sigma_3$ 和垂直轴向偏差应力 $(\\sigma_1 - \\sigma_3)$ 全过程中, 排水阀门全程关闭, 严禁排水</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">测得<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">总应力强度指标</span></strong> $c_u, \\varphi_u$</span></li><li class=\"pl-12 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">对于饱和黏性土, 总应力内摩擦角 $\\varphi_u = 0$, 强度即为不排水抗剪强度 $c_u$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\"><strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">固结不排水剪(CU 试验, 固结快剪)</span></strong>:</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">在周围压力 $\\sigma_3$ 作用下完全开启排水阀使土样充分排水固结稳定</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">施加轴向偏差应力时关闭排水阀, 在不排水条件下快速剪切, 期间连续测定孔隙水压力消散值 $u$</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">可同时获取<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">总应力强度指标</span></strong> $c_{cu}, \\varphi_{cu}$ 与<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">有效应力强度指标</span></strong> $c', \\varphi'$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\"><strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">固结排水剪(CD 试验, 慢剪)</span></strong>:</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">在围压固结及轴向加压剪切全过程中, 排水阀门始终开启, 剪切极其缓慢使孔隙水充分排出, 超静孔压 $u \\approx 0$</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">测得<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">有效抗剪强度指标</span></strong> $c_d, \\varphi_d$ (数值等同于有效应力指标 $c', \\varphi'$)</span></li></ul>"
            },
            {
              "id": "t-05-3-3",
              "title": "5.3.3 无侧限压缩试验",
              "importance": 1,
              "contentHtml": "<div class=\"my-2 px-3 py-2 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-dashed border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs flex items-center gap-2\"><span>📌</span><span><strong>待补充笔记（原书 P.196）</strong></span></div>"
            },
            {
              "id": "t-05-3-4",
              "title": "5.3.4 十字板剪切试验",
              "importance": 2,
              "contentHtml": "<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">现场十字板剪切试验(VST)</h4>\n<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\">将带有十字形金属薄钢板的钻杆压入未受扰动的<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">饱和软黏土</span></strong>地基深处, 匀速旋转扭转钻杆, 测定扭剪破坏时的最大扭矩 $M_{max}$</p>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">适用土质: 原状取样极其困难的深厚<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">饱和软黏土、淤泥及淤泥质土</span></strong></span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">计算公式:&lt;br&gt;$$c_u = \\frac{2 M_{max}}{\\pi D^2 \\left(H + \\frac{D}{3}\\right)}$$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">考点准则: 十字板剪切试验实测求得的是土体的<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">不排水抗剪强度 $c_u$</span></strong></span></li></ul>"
            }
          ],
          "flashcards": [
            {
              "id": "pro-fc-m5-1",
              "type": "formula",
              "typeLabel": "📐 必备公式",
              "q": "土的灵敏度 St 的定义公式是什么？反映土体的什么力学特性？",
              "a": "1. 定义公式：\n$$S_t = \\frac{q_u}{q_{ur}}$$\n（$q_u$: 原状土无侧限抗压强度; $q_{ur}$: 重塑土无侧限抗压强度）\n2. 物理意义：反映黏性土原状结构强弱，以及天然结构受扰动破坏后抗剪强度的衰减程度。",
              "trap": "灵敏度越大，受施工扰动后承载力跌落越剧烈！"
            },
            {
              "id": "pro-fc-m5-2",
              "type": "concept",
              "typeLabel": "🧠 知识导图",
              "q": "绝对刚性基础在弹性黏性土地基与无黏性砂土地基上，基底反力分别呈什么形状？",
              "a": "• 黏性土与弹性地基：边缘受侧向剪切约束变形小，反力呈中间小、边缘极大的【马鞍形】；\n• 砂土地基：边缘无侧限抗剪强度趋于零，反力呈中间大、两端小的【倒抛物线形 / 钟形】。",
              "trap": "刚性基础黏性土反力为马鞍形，砂土为倒抛物线形！"
            },
            {
              "id": "pro-fc-m5-3",
              "type": "concept",
              "typeLabel": "🧠 知识导图",
              "q": "太沙基有效应力原理的核心平衡公式是什么？土的变形和强度取决于什么应力？",
              "a": "1. 核心平衡公式：\n$$\\sigma = \\sigma' + u \\iff \\sigma' = \\sigma - u$$\n2. 决定律：土体的体积变形与抗剪强度，【完全且唯一取决于土骨架所承担的有效应力 $\\sigma'$】！",
              "trap": "总应力增加如果不转化为有效应力，土的抗剪强度就不会增长！"
            },
            {
              "id": "pro-fc-m5-4",
              "type": "concept",
              "typeLabel": "🧠 知识导图",
              "q": "斯肯普顿（Skempton）极限承载力公式适用于什么土质？抗剪强度假定是什么？",
              "a": "适用于饱和软黏土地基在【不排水快剪条件（$\\varphi_u = 0$）】下的承载力计算，内摩擦角为零，完全依靠不排水黏聚力 $c_u$ 承担荷载。",
              "trap": "斯肯普顿公式专为饱和软黏土 φu=0 设计！"
            },
            {
              "id": "pro-fc-m5-5",
              "type": "trap",
              "typeLabel": "⚠️ 易错雷区",
              "q": "【避坑题眼】土体发生剪切滑移破坏的面，与大主应力 σ1 作用面的夹角是多少？是45°平面吗？为什么？",
              "a": "【经典命题陷阱】：\n夹角为：$$\\alpha_f = 45^\\circ + \\frac{\\varphi}{2}$$\n【绝不是剪应力最大的 45° 平面】！\n因为虽然 45° 面上剪应力最大，但该面上法向压应力也大导致抗剪强度也大。在 $45^\\circ + \\varphi/2$ 斜截面上，【剪应力与抗剪强度的比值】率先达到极值极限，故率先破坏！",
              "trap": "剪切破坏面方位角是 45° + φ/2，绝对不是 45°！"
            },
            {
              "id": "pro-fc-m5-8",
              "type": "formula",
              "typeLabel": "📐 必备公式",
              "q": "现场十字板剪切试验（VST）测得的是土体的什么抗剪强度指标？适用于什么土层？",
              "a": "1. 测得指标：实测得到的是土体的【不排水抗剪强度 $c_u$】！\n2. 适用土质：适用于原状取土极其困难的深厚【饱和软黏土、淤泥及淤泥质土】。",
              "trap": "十字板剪切试验实测的是不排水抗剪强度 cu，不是有效强度指标。"
            },
            {
              "id": "pro-fc-m5-9",
              "type": "trap",
              "typeLabel": "⚠️ 易错雷区",
              "q": "【避坑题眼】古滑坡治理与滑坡体稳定性验算时，为什么严禁采用初始峰值强度指标？必须采用什么指标？",
              "a": "【致命雷区】：\n滑坡历史上已经滑动破坏过，滑动面土体结构被完全破坏搓碎，抗剪强度已由初始峰值跌落至残余极限。\n因此计算滑坡治理与复核时，【必须严格采用滑裂面上的残余抗剪强度指标（Residual Strength）】，严禁采用初始峰值指标！",
              "trap": "滑坡治理计算严禁采用峰值强度，必须采用残余抗剪强度指标！"
            }
          ]
        },
        {
          "id": "sec-05-4",
          "title": "5.4 应力路径和破坏主应力线",
          "topics": [
            {
              "id": "t-05-4-1",
              "title": "5.4.1 应力路径及表示方法",
              "importance": 1,
              "contentHtml": "<div class=\"my-2 px-3 py-2 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-dashed border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs flex items-center gap-2\"><span>📌</span><span><strong>待补充笔记（原书 P.199）</strong></span></div>"
            },
            {
              "id": "t-05-4-2",
              "title": "5.4.2 强度包线与破坏主应力线",
              "importance": 1,
              "contentHtml": "<div class=\"my-2 px-3 py-2 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-dashed border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs flex items-center gap-2\"><span>📌</span><span><strong>待补充笔记（原书 P.200）</strong></span></div>"
            },
            {
              "id": "t-05-4-3",
              "title": "5.4.3 总应力路径与有效应力路径",
              "importance": 1,
              "contentHtml": "<div class=\"my-2 px-3 py-2 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-dashed border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs flex items-center gap-2\"><span>📌</span><span><strong>待补充笔记（原书 P.201）</strong></span></div>"
            }
          ],
          "flashcards": []
        },
        {
          "id": "sec-05-5",
          "title": "5.5 土的抗剪强度指标",
          "topics": [
            {
              "id": "t-05-5-1",
              "title": "5.5.1 总应力强度指标和有效应力强度指标",
              "importance": 1,
              "contentHtml": "<div class=\"my-2 px-3 py-2 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-dashed border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs flex items-center gap-2\"><span>📌</span><span><strong>待补充笔记（原书 P.207）</strong></span></div>"
            },
            {
              "id": "t-05-5-2",
              "title": "5.5.2 三轴试验强度指标",
              "importance": 1,
              "contentHtml": "<div class=\"my-2 px-3 py-2 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-dashed border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs flex items-center gap-2\"><span>📌</span><span><strong>待补充笔记（原书 P.209）</strong></span></div>"
            },
            {
              "id": "t-05-5-3",
              "title": "5.5.3 直剪试验强度指标",
              "importance": 1,
              "contentHtml": "<div class=\"my-2 px-3 py-2 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-dashed border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs flex items-center gap-2\"><span>📌</span><span><strong>待补充笔记（原书 P.216）</strong></span></div>"
            },
            {
              "id": "t-05-5-4",
              "title": "5.5.4 残余抗剪强度指标",
              "importance": 2,
              "contentHtml": "<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">滑坡治理与古滑坡稳定性计算</h4>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">因为之前已经破坏过了，所以现在计算就必须采用剪切面上的<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">残余抗剪强度指标</span></strong>(Residual Strength), 严禁采用初始<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">峰值强度</span></strong>指标</span></li></ul>"
            },
            {
              "id": "t-05-5-5",
              "title": "5.5.5 土的强度指标的工程应用",
              "importance": 2,
              "contentHtml": "<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">直剪指标 vs 三轴指标</h4>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">砂土：三个指标都接近有效应力指标 $c', \\varphi'$（原注 $\\sigma', \\varphi'$）</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">黏性土：</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">慢剪：$c_s \\approx c', \\varphi_s \\approx \\varphi'$，强度指标一般偏大，常乘系数 $0.9$</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">固结快剪：$c_{cq} \\approx c_{cu}, \\varphi_{cq} \\approx \\varphi_{cu}$</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">快剪：对于 $k < 10^{-7}\\text{ cm/s}$ 的黏土，$c_q \\approx c_u, \\varphi_q \\approx \\varphi_u$</span></li></ul>\n<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">边坡稳定与地基承载力计算（不同指标的工程适应）</h4>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\"><strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">快剪指标</span></strong>(UU 试验 $c_u, \\varphi_u$、直剪快剪 $c_q, \\varphi_q$)</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">快速施工期、排水受阻、高灵敏度饱和软土地基</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\"><strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">固结快剪指标</span></strong>(CU 试验 $c_{cu}, \\varphi_{cu}$、固结快剪 $c_{cq}, \\varphi_{cq}$)</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">施工期充分预压固结、后续突加载荷</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\"><strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">慢剪指标</span></strong>(CD 试验 $c_d, \\varphi_d$、慢剪指标 $c_s, \\varphi_s$)</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">地基透水性强，施工较慢或正常运行期</span></li></ul>\n<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">不同土体的指标选择</h4>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">砂土：</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">有效应力指标：三轴 CD、直剪慢剪（偏大）</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">黏性土：</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">有效应力指标：三轴 CD 或 CU</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">总应力指标：</span></li><li class=\"pl-12 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">三轴 CU、UU</span></li><li class=\"pl-12 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">直剪 CQ、Q</span></li></ul>"
            }
          ],
          "flashcards": []
        }
      ]
    },
    {
      "id": "m6",
      "subjectId": "soil",
      "num": "06",
      "title": "第6章 挡土结构物上的土压力",
      "tagline": "静止/主动/被动土压力、朗肯理论、库仑理论及成层土/地下水/超载计算",
      "weight": "支护与挡墙必考 · 专业高频 ★★★★★",
      "macroSummary": {
        "logic": "挡土墙与基坑支护设计的核心荷载来源。本章沿【三种土压力位移条件与大小关系 Ea < E0 < Ep】→【静止土压力 K0】→【朗肯土压力（墙背垂直光滑、填土水平）】→【库仑土压力（滑动土楔极限平衡）】→【成层土、地下水、均布超载与黏性土临界深度 z0】展开。",
        "coreFormulas": [
          {
            "name": "库仑强度定律",
            "math": "\\tau_f = c + \\sigma \\tan\\varphi, \\quad \\tau_f = c' + (\\sigma - u) \\tan\\varphi'"
          },
          {
            "name": "三大土压力大小排序",
            "math": "E_a < E_0 < E_p \\quad (\\text{位移需求: } \\Delta_p \\gg \\Delta_a, 10\\sim 30 \\text{ 倍})"
          },
          {
            "name": "朗肯主动土压力系数",
            "math": "K_a = \\tan^2\\left(45^\\circ - \\frac{\\varphi}{2}\\right) = \\frac{1-\\sin\\varphi}{1+\\sin\\varphi}"
          },
          {
            "name": "朗肯被动土压力系数",
            "math": "K_p = \\tan^2\\left(45^\\circ + \\frac{\\varphi}{2}\\right) = \\frac{1+\\sin\\varphi}{1-\\sin\\varphi} = \\frac{1}{K_a}"
          }
        ],
        "mindmapTree": [
          {
            "node": "6.1 概述",
            "children": [
              "6.1.1 挡土结构的类型",
              "6.1.2 墙体位移与土压力类型"
            ]
          },
          {
            "node": "6.2 静止土压力计算",
            "children": [
              "6.2.1 静止土压力 $p_0$",
              "6.2.2 静止土压力分布及总土压力",
              "6.2.3 关于静止土压力系数 $K_0$"
            ]
          },
          {
            "node": "6.3 朗肯土压力理论",
            "children": [
              "6.3 朗肯土压力理论",
              "6.3.1 基本原理",
              "6.3.2 朗肯土压力计算"
            ]
          },
          {
            "node": "6.4 库仑土压力理论",
            "children": [
              "6.4 库仑土压力理论",
              "6.4.1 方法要点",
              "6.4.2 计算主动土压力的数解法",
              "6.4.3 计算主动土压力的图解法"
            ]
          },
          {
            "node": "6.5 朗肯理论与库仑理论的比较",
            "children": [
              "6.5.1 分析方法的异同",
              "6.5.2 适用范围",
              "6.5.3 计算误差"
            ]
          },
          {
            "node": "6.6 几种常见情况的主动土压力计算",
            "children": [
              "6.6.1 成层土的土压力",
              "6.6.2 墙后填土中有地下水",
              "6.6.3 填土表面有荷载作用",
              "6.6.4 墙背形状有变化的情况",
              "6.6.5 墙后滑动面受限",
              "6.6.6 加筋挡土墙"
            ]
          }
        ]
      },
      "traps": [
        "【极易错】土压力大小排序恒为：Ea < E0 < Ep；产生被动土压力 Ep 所需的墙体位移远大于产生主动土压力 Ea 的位移！",
        "【极易错】存在地下水时，砂土（透水性好）采用【水土分算】（有效重度 γ' + 静水压力），黏性土（透水性差）多采用【水土合算】！"
      ],
      "flashcards": [
        {
          "id": "pro-fc-m6-1",
          "type": "trap",
          "typeLabel": "⚠️ 易错雷区",
          "q": "【避坑题眼】普朗特极限平衡理论的滑裂面分为哪三大区域？",
          "a": "普朗特滑裂面三大分区：\n1. I 区 (主动朗肯区)：基底下等腰三角形，底角 $45^\\circ + \\varphi/2$\n2. II 区 (普朗特过渡区)：对数螺线辐射剪切区\n3. III 区 (被动朗肯区)：延伸至地面，滑裂面与水平面夹角 $45^\\circ - \\varphi/2$。",
          "trap": "I区底角 45°+φ/2；III区滑面角 45°-φ/2。"
        },
        {
          "id": "pro-fc-m6-2",
          "type": "trap",
          "typeLabel": "⚠️ 易错雷区",
          "q": "【避坑题眼】当基底承受倾斜偏心荷载时，水平推力对地基垂直极限承载力有何影响？",
          "a": "【致命削弱影响】：\n外荷载倾斜角越大、水平推力越大，倾斜系数 $i$ 越小（远小于 1.0），导致垂直极限承载力出现【大幅度断崖式折减】！挡土墙、水闸必须严格验算抗滑移。",
          "trap": "水平推力极大削弱地基极限承载力！"
        },
        {
          "id": "pro-fc-m6-3",
          "type": "concept",
          "typeLabel": "🧠 知识导图",
          "q": "库仑定律公式是什么？无黏性土与细粒黏性土的抗剪强度机理有何本质不同？",
          "a": "1. 库仑公式：$$\\tau_f = c + \\sigma \\tan\\varphi$$\n2. 机理差异：\n• 无黏性砂土：$c = 0$，仅依靠颗粒间滑动摩擦和咬合摩擦承担剪力；\n• 细粒黏性土：同时具有黏聚力 $c$（胶结力、分子引力）和内摩擦力。",
          "trap": "无黏性土 c=0；抗剪强度随法向有效应力线性增大。"
        },
        {
          "id": "pro-fc-m6-4",
          "type": "formula",
          "typeLabel": "📐 必备公式",
          "q": "大主应力 σ1 与小主应力 σ3 表达的莫尔-库仑极限平衡破坏方程分别是什么？",
          "a": "相切临界极限平衡方程：\n• 大主应力：$$\\sigma_{1f} = \\sigma_3 \\tan^2\\left(45^\\circ + \\frac{\\varphi}{2}\\right) + 2c \\tan\\left(45^\\circ + \\frac{\\varphi}{2}\\right)$$\n• 小主应力：$$\\sigma_{3f} = \\sigma_1 \\tan^2\\left(45^\\circ - \\frac{\\varphi}{2}\\right) - 2c \\tan\\left(45^\\circ - \\frac{\\varphi}{2}\\right)$$",
          "trap": "极限平衡时莫尔应力圆刚好与库仑强度包线相切！"
        },
        {
          "id": "pro-fc-m6-5",
          "type": "concept",
          "typeLabel": "🧠 知识导图",
          "q": "主动土压力 Ea、静止土压力 E0、被动土压力 Ep 的墙体位移方向分别是什么？",
          "a": "• 主动土压力 $E_a$: 墙体背离填土【向外移动】($\\Delta > 0$)\n• 静止土压力 $E_0$: 墙体刚性固定【完全无位移】($\\Delta = 0$)\n• 被动土压力 $E_p$: 外力推墙【向填土方向挤压】($\\Delta < 0$)。",
          "trap": "主动是墙外移松弛，被动是外力推墙挤密土体。"
        },
        {
          "id": "pro-fc-m6-6",
          "type": "concept",
          "typeLabel": "🧠 知识导图",
          "q": "产生被动土压力所需的挤压位移量是产生主动土压力位移量的多少倍？",
          "a": "【10 ~ 30 倍】！\n主动土压力所需墙顶外移量极小（砂土仅需 $0.001\\sim 0.002 H$）；而被动土压力需要极大的挤压位移量（砂土需 $0.02\\sim 0.05 H$）。",
          "trap": "被动土压力发生所需位移量远大于主动土压力（10~30倍）！"
        },
        {
          "id": "pro-fc-m6-7",
          "type": "formula",
          "typeLabel": "📐 必备公式",
          "q": "三大土压力数值大小严格排序是什么？",
          "a": "严格排序规律：\n$$E_a < E_0 < E_p$$\n主动土压力数值最小，被动土压力数值最大！",
          "trap": "三大土压力大小：Ea < E0 < Ep！"
        },
        {
          "id": "pro-fc-m6-8",
          "type": "formula",
          "typeLabel": "📐 必备公式",
          "q": "朗肯主动土压力系数 Ka 与被动土压力系数 Kp 的公式分别是什么？两者有何倒数关系？",
          "a": "1. 公式：\n$$K_a = \\tan^2\\left(45^\\circ - \\frac{\\varphi}{2}\\right) = \\frac{1 - \\sin\\varphi}{1 + \\sin\\varphi}$$\n$$K_p = \\tan^2\\left(45^\\circ + \\frac{\\varphi}{2}\\right) = \\frac{1 + \\sin\\varphi}{1 - \\sin\\varphi}$$\n2. 倒数关系：$$K_p = \\frac{1}{K_a}$$",
          "trap": "Ka 用减号 45°-φ/2；Kp 用加号 45°+φ/2，互为倒数！"
        },
        {
          "id": "pro-fc-m6-9",
          "type": "formula",
          "typeLabel": "📐 必备公式",
          "q": "黏性土填土计算朗肯主动土压力时，墙顶临界拉裂深度 z0 公式是什么？极限无支护垂直挖深 hcr 是多少？",
          "a": "1. 临界拉裂深度：$$z_0 = \\frac{2c}{\\gamma \\sqrt{K_a}}$$\n2. 极限无支护垂直开挖临界高度：$$h_{cr} = 2 z_0 = \\frac{4c}{\\gamma \\sqrt{K_a}}$$",
          "trap": "临界挖深是拉裂深度的整整 2 倍！"
        },
        {
          "id": "pro-fc-m6-10",
          "type": "trap",
          "typeLabel": "⚠️ 易错雷区",
          "q": "【避坑题眼】黏性土计算总主动土压力合力时，深度 z0 范围内的负拉应力区能不能用来抵扣正压力？",
          "a": "【严禁抵扣扣减】！\n因为土体抗拉强度极低，受拉区域早已经开裂脱开，拉应力不能真实传递，因此计算总主动土压力合力时，负拉力区【不计入】，合力仅计算正压力三角形：$$E_a = \\frac{1}{2}\\gamma(H - z_0)^2 K_a$$。",
          "trap": "土不能受拉，负应力绝不能用来扣减下部正应力！"
        },
        {
          "id": "pro-fc-m6-11",
          "type": "trap",
          "typeLabel": "⚠️ 易错雷区",
          "q": "【避坑题眼】为什么工程设计中严禁直接使用库仑平滑面被动土压力公式？",
          "a": "【严重偏于危险】：\n实际被动滑裂面是下部对数螺线曲面。库仑假定滑裂面为平直面，导致算出的被动土压力【严重偏大 30% ~ 50%】！过高估计抗推抗力会导致工程失稳倾覆，规范严禁直接采用！",
          "trap": "库仑被动公式过高估计抗力 30%~50%，严重偏于危险，严禁直接使用！"
        },
        {
          "id": "pro-fc-m6-12",
          "type": "formula",
          "typeLabel": "📐 必备公式",
          "q": "黏性土朗肯主动土压力开裂深度 z0 计算公式是什么？拉力区对总主动土压力合力 Ea 如何处理？",
          "a": "1. 开裂深度公式：主动土压力为零处深度：\n$$z_0 = \\frac{2c}{\\gamma \\sqrt{K_a}} = \\frac{2c}{\\gamma} \\tan\\left(45^\\circ + \\frac{\\varphi}{2}\\right)$$\n2. 拉力区工程处理：土体不能承受拉力，深度 $z_0$ 范围内土体开裂，计算总主动土压力合力 $E_a$ 时，**负拉应力必须忽略不计**！仅从 $z_0$ 到墙底积分三角形正压应力区。",
          "trap": "合力 Ea 积分区间必须从 z0 到 H，绝不能从 0 扣减拉力！否则偏于不安全。"
        }
      ],
      "sections": [
        {
          "id": "sec-06-1",
          "title": "6.1 概述",
          "topics": [
            {
              "id": "t-06-1-1",
              "title": "6.1.1 挡土结构的类型",
              "importance": 1,
              "contentHtml": "<div class=\"my-2 px-3 py-2 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-dashed border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs flex items-center gap-2\"><span>📌</span><span><strong>待补充笔记（原书 P.228）</strong></span></div>"
            },
            {
              "id": "t-06-1-2",
              "title": "6.1.2 墙体位移与土压力类型",
              "importance": 2,
              "contentHtml": "<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\">挡土墙后填土作用在挡土墙背上的侧向土压力, 严格取决于挡土墙的移动位移方向和位移量大小</p>\n<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">三大土压力类型对比</h4>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">1.</span></span><span class=\"flex-1 min-w-0\"><strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">静止土压力($E_0$)</span></strong>:</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">位移条件: 挡土墙在侧向绝对刚性固定, 不发生任何向外倾覆或向内挤压的水平位移($\\Delta = 0$)</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">计算公式: $p_0 = K_0 \\sigma_{cz} = K_0 \\gamma z$</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">$K_0$: 静止土压力系数</span></li><li class=\"pl-12 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">砂土、正常固结黏土取 $K_0 = 1 - \\sin\\varphi'$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">2.</span></span><span class=\"flex-1 min-w-0\"><strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">主动土压力($E_a$)</span></strong>:</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">位移条件: 挡土墙在墙后填土压力推动下, <strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">背离填土方向向外移动或倾转</span></strong>($\\Delta > 0$)</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">力学状态: 墙后填土在向外移动松弛过程中土体向下滑移, 剪应力发挥阻抗填土下坠, 土压力持续下降达到最低极限值</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">位移需求: 产生主动土压力所需的墙顶外移量极小, 砂土约为墙高的 $(0.001 \\sim 0.002) H$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">3.</span></span><span class=\"flex-1 min-w-0\"><strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">被动土压力($E_p$)</span></strong>:</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">位移条件: 挡土墙在外力推力(如拱桥推力)作用下, <strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">推向填土方向向内挤压挤密填土</span></strong>($\\Delta < 0$)</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">力学状态: 墙后填土被强制向上推挤隆起, 阻抗外力, 侧向土压力持续剧烈升高直至上限破坏极限</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">位移需求: 产生被动土压力所需的挤压位移量极大, 约为主动位移量的 $10 \\sim 30$ 倍, 砂土约为 $(0.02 \\sim 0.05) H$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">4.</span></span><span class=\"flex-1 min-w-0\"><strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">三大土压力数值大小严格排序规律</span></strong>:&lt;br&gt;$$E_a < E_0 < E_p$$</span></li></ul>"
            }
          ],
          "flashcards": [
            {
              "id": "pro-fc-m6-1",
              "type": "trap",
              "typeLabel": "⚠️ 易错雷区",
              "q": "【避坑题眼】普朗特极限平衡理论的滑裂面分为哪三大区域？",
              "a": "普朗特滑裂面三大分区：\n1. I 区 (主动朗肯区)：基底下等腰三角形，底角 $45^\\circ + \\varphi/2$\n2. II 区 (普朗特过渡区)：对数螺线辐射剪切区\n3. III 区 (被动朗肯区)：延伸至地面，滑裂面与水平面夹角 $45^\\circ - \\varphi/2$。",
              "trap": "I区底角 45°+φ/2；III区滑面角 45°-φ/2。"
            },
            {
              "id": "pro-fc-m6-2",
              "type": "trap",
              "typeLabel": "⚠️ 易错雷区",
              "q": "【避坑题眼】当基底承受倾斜偏心荷载时，水平推力对地基垂直极限承载力有何影响？",
              "a": "【致命削弱影响】：\n外荷载倾斜角越大、水平推力越大，倾斜系数 $i$ 越小（远小于 1.0），导致垂直极限承载力出现【大幅度断崖式折减】！挡土墙、水闸必须严格验算抗滑移。",
              "trap": "水平推力极大削弱地基极限承载力！"
            },
            {
              "id": "pro-fc-m6-3",
              "type": "concept",
              "typeLabel": "🧠 知识导图",
              "q": "库仑定律公式是什么？无黏性土与细粒黏性土的抗剪强度机理有何本质不同？",
              "a": "1. 库仑公式：$$\\tau_f = c + \\sigma \\tan\\varphi$$\n2. 机理差异：\n• 无黏性砂土：$c = 0$，仅依靠颗粒间滑动摩擦和咬合摩擦承担剪力；\n• 细粒黏性土：同时具有黏聚力 $c$（胶结力、分子引力）和内摩擦力。",
              "trap": "无黏性土 c=0；抗剪强度随法向有效应力线性增大。"
            },
            {
              "id": "pro-fc-m6-4",
              "type": "formula",
              "typeLabel": "📐 必备公式",
              "q": "大主应力 σ1 与小主应力 σ3 表达的莫尔-库仑极限平衡破坏方程分别是什么？",
              "a": "相切临界极限平衡方程：\n• 大主应力：$$\\sigma_{1f} = \\sigma_3 \\tan^2\\left(45^\\circ + \\frac{\\varphi}{2}\\right) + 2c \\tan\\left(45^\\circ + \\frac{\\varphi}{2}\\right)$$\n• 小主应力：$$\\sigma_{3f} = \\sigma_1 \\tan^2\\left(45^\\circ - \\frac{\\varphi}{2}\\right) - 2c \\tan\\left(45^\\circ - \\frac{\\varphi}{2}\\right)$$",
              "trap": "极限平衡时莫尔应力圆刚好与库仑强度包线相切！"
            },
            {
              "id": "pro-fc-m6-5",
              "type": "concept",
              "typeLabel": "🧠 知识导图",
              "q": "主动土压力 Ea、静止土压力 E0、被动土压力 Ep 的墙体位移方向分别是什么？",
              "a": "• 主动土压力 $E_a$: 墙体背离填土【向外移动】($\\Delta > 0$)\n• 静止土压力 $E_0$: 墙体刚性固定【完全无位移】($\\Delta = 0$)\n• 被动土压力 $E_p$: 外力推墙【向填土方向挤压】($\\Delta < 0$)。",
              "trap": "主动是墙外移松弛，被动是外力推墙挤密土体。"
            },
            {
              "id": "pro-fc-m6-6",
              "type": "concept",
              "typeLabel": "🧠 知识导图",
              "q": "产生被动土压力所需的挤压位移量是产生主动土压力位移量的多少倍？",
              "a": "【10 ~ 30 倍】！\n主动土压力所需墙顶外移量极小（砂土仅需 $0.001\\sim 0.002 H$）；而被动土压力需要极大的挤压位移量（砂土需 $0.02\\sim 0.05 H$）。",
              "trap": "被动土压力发生所需位移量远大于主动土压力（10~30倍）！"
            },
            {
              "id": "pro-fc-m6-7",
              "type": "formula",
              "typeLabel": "📐 必备公式",
              "q": "三大土压力数值大小严格排序是什么？",
              "a": "严格排序规律：\n$$E_a < E_0 < E_p$$\n主动土压力数值最小，被动土压力数值最大！",
              "trap": "三大土压力大小：Ea < E0 < Ep！"
            },
            {
              "id": "pro-fc-m6-8",
              "type": "formula",
              "typeLabel": "📐 必备公式",
              "q": "朗肯主动土压力系数 Ka 与被动土压力系数 Kp 的公式分别是什么？两者有何倒数关系？",
              "a": "1. 公式：\n$$K_a = \\tan^2\\left(45^\\circ - \\frac{\\varphi}{2}\\right) = \\frac{1 - \\sin\\varphi}{1 + \\sin\\varphi}$$\n$$K_p = \\tan^2\\left(45^\\circ + \\frac{\\varphi}{2}\\right) = \\frac{1 + \\sin\\varphi}{1 - \\sin\\varphi}$$\n2. 倒数关系：$$K_p = \\frac{1}{K_a}$$",
              "trap": "Ka 用减号 45°-φ/2；Kp 用加号 45°+φ/2，互为倒数！"
            },
            {
              "id": "pro-fc-m6-9",
              "type": "formula",
              "typeLabel": "📐 必备公式",
              "q": "黏性土填土计算朗肯主动土压力时，墙顶临界拉裂深度 z0 公式是什么？极限无支护垂直挖深 hcr 是多少？",
              "a": "1. 临界拉裂深度：$$z_0 = \\frac{2c}{\\gamma \\sqrt{K_a}}$$\n2. 极限无支护垂直开挖临界高度：$$h_{cr} = 2 z_0 = \\frac{4c}{\\gamma \\sqrt{K_a}}$$",
              "trap": "临界挖深是拉裂深度的整整 2 倍！"
            },
            {
              "id": "pro-fc-m6-10",
              "type": "trap",
              "typeLabel": "⚠️ 易错雷区",
              "q": "【避坑题眼】黏性土计算总主动土压力合力时，深度 z0 范围内的负拉应力区能不能用来抵扣正压力？",
              "a": "【严禁抵扣扣减】！\n因为土体抗拉强度极低，受拉区域早已经开裂脱开，拉应力不能真实传递，因此计算总主动土压力合力时，负拉力区【不计入】，合力仅计算正压力三角形：$$E_a = \\frac{1}{2}\\gamma(H - z_0)^2 K_a$$。",
              "trap": "土不能受拉，负应力绝不能用来扣减下部正应力！"
            },
            {
              "id": "pro-fc-m6-11",
              "type": "trap",
              "typeLabel": "⚠️ 易错雷区",
              "q": "【避坑题眼】为什么工程设计中严禁直接使用库仑平滑面被动土压力公式？",
              "a": "【严重偏于危险】：\n实际被动滑裂面是下部对数螺线曲面。库仑假定滑裂面为平直面，导致算出的被动土压力【严重偏大 30% ~ 50%】！过高估计抗推抗力会导致工程失稳倾覆，规范严禁直接采用！",
              "trap": "库仑被动公式过高估计抗力 30%~50%，严重偏于危险，严禁直接使用！"
            },
            {
              "id": "pro-fc-m6-12",
              "type": "formula",
              "typeLabel": "📐 必备公式",
              "q": "黏性土朗肯主动土压力开裂深度 z0 计算公式是什么？拉力区对总主动土压力合力 Ea 如何处理？",
              "a": "1. 开裂深度公式：主动土压力为零处深度：\n$$z_0 = \\frac{2c}{\\gamma \\sqrt{K_a}} = \\frac{2c}{\\gamma} \\tan\\left(45^\\circ + \\frac{\\varphi}{2}\\right)$$\n2. 拉力区工程处理：土体不能承受拉力，深度 $z_0$ 范围内土体开裂，计算总主动土压力合力 $E_a$ 时，**负拉应力必须忽略不计**！仅从 $z_0$ 到墙底积分三角形正压应力区。",
              "trap": "合力 Ea 积分区间必须从 z0 到 H，绝不能从 0 扣减拉力！否则偏于不安全。"
            }
          ]
        },
        {
          "id": "sec-06-2",
          "title": "6.2 静止土压力计算",
          "topics": [
            {
              "id": "t-06-2-1",
              "title": "6.2.1 静止土压力 $p_0$",
              "importance": 2,
              "contentHtml": "<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">$p_0 = K_0 \\sigma_{cz} = K_0 \\gamma z$（详见 6.1.2）</span></li></ul>"
            },
            {
              "id": "t-06-2-2",
              "title": "6.2.2 静止土压力分布及总土压力",
              "importance": 1,
              "contentHtml": "<div class=\"my-2 px-3 py-2 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-dashed border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs flex items-center gap-2\"><span>📌</span><span><strong>待补充笔记（原书 P.233）</strong></span></div>"
            },
            {
              "id": "t-06-2-3",
              "title": "6.2.3 关于静止土压力系数 $K_0$",
              "importance": 2,
              "contentHtml": "<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">砂土、正常固结黏土取 $K_0 = 1 - \\sin\\varphi'$（参见 <span class=\"inline-flex items-center px-1.5 py-0.5 rounded bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 text-xs font-semibold\">📎 第3章 土体中的应力计算 · 3.3.1 地基中自重应力计算的基本方法</span>）</span></li></ul>"
            }
          ],
          "flashcards": []
        },
        {
          "id": "sec-06-3",
          "title": "6.3 朗肯土压力理论",
          "topics": [
            {
              "id": "t-06-3-0",
              "title": "6.3 朗肯土压力理论",
              "importance": 2,
              "contentHtml": "<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\">英国学者朗肯于 1857 年应用半无限均质土体极限平衡应力场理论导出的土压力计算方法</p>"
            },
            {
              "id": "t-06-3-1",
              "title": "6.3.1 基本原理",
              "importance": 2,
              "contentHtml": "<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">朗肯理论三大基本假定</h4>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">1.</span></span><span class=\"flex-1 min-w-0\">挡土墙墙背绝对垂直直立</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">2.</span></span><span class=\"flex-1 min-w-0\">挡土墙墙背表面绝对光滑, 墙背与填土间无任何剪切摩擦力($\\delta = 0$)</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">3.</span></span><span class=\"flex-1 min-w-0\">墙后填土表面水平且无限延伸</span></li></ul>\n<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">朗肯破裂滑动面方位角</h4>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">主动破坏时滑裂面与水平面夹角: $45^\\circ + \\frac{\\varphi}{2}$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">被动破坏时滑裂面与水平面夹角: $45^\\circ - \\frac{\\varphi}{2}$</span></li></ul>"
            },
            {
              "id": "t-06-3-2",
              "title": "6.3.2 朗肯土压力计算",
              "importance": 2,
              "contentHtml": "<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">朗肯主动土压力计算公式</h4>\n<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\">与极限平衡理论的关系：主动平衡状态下，土中竖向应力 $= \\sigma_1$，墙背水平应力 $= \\sigma_3$</p>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>无黏性土填土($c = 0$)</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">主动土压力强度: $$e_a = \\gamma z K_a$$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">主动土压力系数: $$K_a = \\tan^2\\left(45^\\circ - \\frac{\\varphi}{2}\\right) = \\frac{1 - \\sin\\varphi}{1 + \\sin\\varphi}$$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">主动土压力合力(三角形分布): $$E_a = \\frac{1}{2} \\gamma H^2 K_a$$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">合力作用点: 位于距墙底 $\\frac{1}{3} H$ 处</span></li></ul>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>黏性土填土($c > 0$)</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">主动土压力强度:&lt;br&gt;$$e_a = \\gamma z K_a - 2c \\sqrt{K_a}$$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">临界拉裂深度($z_0$): 墙顶处产生理论拉应力, 随深度增大拉应力减小, 强度为零处的深度:&lt;br&gt;$$z_0 = \\frac{2c}{\\gamma \\sqrt{K_a}}$$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">考虑开裂不计拉力的总主动土压力合力:&lt;br&gt;$$E_a = \\frac{1}{2} \\gamma (H - z_0)^2 K_a$$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">极限无支护临界直立开挖高度($h_{cr}$): 当墙高基坑开挖深度达到 $h_{cr}$ 时, 负拉应力区合力刚好抵消正压力合力:&lt;br&gt;$$h_{cr} = 2 z_0 = \\frac{4c}{\\gamma \\sqrt{K_a}}$$</span></li></ul>\n<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">朗肯被动土压力计算公式</h4>\n<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\">与极限平衡理论的关系：被动平衡状态下，墙背水平应力 $= \\sigma_1$，土中竖向应力 $= \\sigma_3$</p>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>无黏性土填土</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">被动土压力系数:&lt;br&gt;$$K_p = \\tan^2\\left(45^\\circ + \\frac{\\varphi}{2}\\right) = \\frac{1 + \\sin\\varphi}{1 - \\sin\\varphi} = \\frac{1}{K_a}$$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">被动土压力强度:&lt;br&gt;$$e_p = \\gamma z K_p$$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">被动土压力合力:&lt;br&gt;$$E_p = \\frac{1}{2} \\gamma H^2 K_p$$</span></li></ul>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>黏性土填土</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">被动土压力强度:&lt;br&gt;$$e_p = \\gamma z K_p + 2c \\sqrt{K_p}$$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">被动土压力合力:&lt;br&gt;$$E_p = \\frac{1}{2} \\gamma H^2 K_p + 2c H \\sqrt{K_p}$$</span></li></ul>"
            }
          ],
          "flashcards": []
        },
        {
          "id": "sec-06-4",
          "title": "6.4 库仑土压力理论",
          "topics": [
            {
              "id": "t-06-4-0",
              "title": "6.4 库仑土压力理论",
              "importance": 2,
              "contentHtml": "<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\">库仑于 1776 年根据刚性滑动楔块整体静力极限平衡条件建立的经验图解与解析公式</p>"
            },
            {
              "id": "t-06-4-1",
              "title": "6.4.1 方法要点",
              "importance": 2,
              "contentHtml": "<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">库仑理论四大基本假定</h4>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">1.</span></span><span class=\"flex-1 min-w-0\">墙后填土为均质无黏性的<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">理想散粒体材料</span></strong>($c = 0$)</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">2.</span></span><span class=\"flex-1 min-w-0\">滑裂面为通过挡土墙墙踵的外倾<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">平面</span></strong></span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">3.</span></span><span class=\"flex-1 min-w-0\">破坏时滑动土楔为完全不可变形的<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">刚性体</span></strong></span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">4.</span></span><span class=\"flex-1 min-w-0\">计入各种【角】:</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">挡土墙墙背倾角 $\\alpha$</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">填土表面坡角 $\\beta$</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\"><strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">墙背与填土间的摩擦角 $\\delta$</span></strong></span></li></ul>"
            },
            {
              "id": "t-06-4-2",
              "title": "6.4.2 计算主动土压力的数解法",
              "importance": 1,
              "contentHtml": "<div class=\"my-2 px-3 py-2 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-dashed border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs flex items-center gap-2\"><span>📌</span><span><strong>待补充笔记（原书 P.242）</strong></span></div>"
            },
            {
              "id": "t-06-4-3",
              "title": "6.4.3 计算主动土压力的图解法",
              "importance": 1,
              "contentHtml": "<div class=\"my-2 px-3 py-2 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-dashed border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs flex items-center gap-2\"><span>📌</span><span><strong>待补充笔记（原书 P.244）</strong></span></div>"
            }
          ],
          "flashcards": []
        },
        {
          "id": "sec-06-5",
          "title": "6.5 朗肯理论与库仑理论的比较",
          "topics": [
            {
              "id": "t-06-5-1",
              "title": "6.5.1 分析方法的异同",
              "importance": 2,
              "contentHtml": "<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">朗肯理论严格基于土中微元应力极限平衡推导</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">库仑理论基于刚体滑动楔块宏观受力平衡建立</span></li></ul>"
            },
            {
              "id": "t-06-5-2",
              "title": "6.5.2 适用范围",
              "importance": 2,
              "contentHtml": "<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">朗肯理论适用范围偏窄(要求墙背垂直光滑、填土面水平)</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">库仑理论适用范围极广(可计算仰斜、俯斜、倾斜填土面以及考虑墙背摩擦)</span></li></ul>"
            },
            {
              "id": "t-06-5-3",
              "title": "6.5.3 计算误差",
              "importance": 2,
              "contentHtml": "<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\"><strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">主动土压力</span></strong>:</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">朗肯理论忽略墙背摩擦力 $\\delta$, 计算出的主动土压力值<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">偏大</span></strong>, 工程设计<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">偏于安全</span></strong></span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">库仑主动土压力公式与实测极其吻合, 精度极高</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\"><strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">被动土压力</span></strong>:</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">库仑理论假定被动滑裂面为平面(实际近似对数螺旋线), 导致计算得出的被动土压力<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">过高偏大</span></strong>(高估地基抗力达 $30\\% \\sim 50\\%$, <strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">偏于危险</span></strong>), 实际工程中<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">严禁直接</span></strong>使用库仑平滑面被动公式</span></li></ul>"
            }
          ],
          "flashcards": []
        },
        {
          "id": "sec-06-6",
          "title": "6.6 几种常见情况的主动土压力计算",
          "topics": [
            {
              "id": "t-06-6-1",
              "title": "6.6.1 成层土的土压力",
              "importance": 2,
              "contentHtml": "<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">成层填土在土层分界面处由于 $\\gamma, \\varphi, c$ 突变, 土压力分布强度发生<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">台阶式</span></strong>突变折断</span></li></ul>"
            },
            {
              "id": "t-06-6-2",
              "title": "6.6.2 墙后填土中有地下水",
              "importance": 1,
              "contentHtml": "<div class=\"my-2 px-3 py-2 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-dashed border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs flex items-center gap-2\"><span>📌</span><span><strong>待补充笔记（原书 P.255）</strong></span></div>"
            },
            {
              "id": "t-06-6-3",
              "title": "6.6.3 填土表面有荷载作用",
              "importance": 2,
              "contentHtml": "<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">表面均布荷载 $q$ 转化为等效土柱高: $h_{\\text{等效}} = \\frac{q}{\\gamma}$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">沿墙高土压力基准线整体平移叠加: $e_a = (\\gamma z + q) K_a - 2c \\sqrt{K_a}$</span></li></ul>"
            },
            {
              "id": "t-06-6-4",
              "title": "6.6.4 墙背形状有变化的情况",
              "importance": 1,
              "contentHtml": "<div class=\"my-2 px-3 py-2 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-dashed border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs flex items-center gap-2\"><span>📌</span><span><strong>待补充笔记（原书 P.259）</strong></span></div>"
            },
            {
              "id": "t-06-6-5",
              "title": "6.6.5 墙后滑动面受限",
              "importance": 1,
              "contentHtml": "<div class=\"my-2 px-3 py-2 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-dashed border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs flex items-center gap-2\"><span>📌</span><span><strong>待补充笔记（原书 P.260）</strong></span></div>"
            },
            {
              "id": "t-06-6-6",
              "title": "6.6.6 加筋挡土墙",
              "importance": 1,
              "contentHtml": "<div class=\"my-2 px-3 py-2 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-dashed border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs flex items-center gap-2\"><span>📌</span><span><strong>待补充笔记（原书 P.261）</strong></span></div>"
            },
            {
              "id": "t-06-6-7",
              "title": "6.6.7 填土的性质指标与填土材料的选择",
              "importance": 1,
              "contentHtml": "<div class=\"my-2 px-3 py-2 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-dashed border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs flex items-center gap-2\"><span>📌</span><span><strong>待补充笔记（原书 P.262）</strong></span></div>"
            }
          ],
          "flashcards": []
        }
      ]
    },
    {
      "id": "m7",
      "subjectId": "soil",
      "num": "07",
      "title": "第7章 土坡稳定分析",
      "tagline": "无黏性土坡、黏性土坡瑞典条分法/毕肖普法、总应力法与有效应力法",
      "weight": "边坡工程核心 · 专业高频 ★★★★☆",
      "macroSummary": {
        "logic": "边坡稳定性分析是岩土专业案例高频考点。本章沿【无黏性土坡极限平衡 Fs = tanφ/tanβ（与坡高无关）】→【浸水/顺坡渗流对无黏性土坡的折减】→【黏性土坡整体圆弧法、瑞典条分法与简化毕肖普法】→【总应力法与有效应力法适用工况】展开。",
        "coreFormulas": [
          {
            "name": "无黏性土坡稳定系数",
            "math": "K = \\frac{\\tan\\varphi}{\\tan\\beta} \\quad (\\text{顺坡渗流时折减一半: } K \\approx \\frac{1}{2}\\frac{\\tan\\varphi}{\\tan\\beta})"
          },
          {
            "name": "无黏性土干坡安全系数",
            "math": "F_s = \\frac{\\tan \\varphi}{\\tan \\beta}"
          },
          {
            "name": "无黏性土顺坡渗流安全系数",
            "math": "F_s = \\frac{\\gamma'}{\\gamma_{sat}} \\cdot \\frac{\\tan \\varphi}{\\tan \\beta}"
          },
          {
            "name": "瑞典条分法安全系数",
            "math": "F_s = \\frac{\\sum (c_i l_i + W_i \\cos\\alpha_i \\tan\\varphi_i)}{\\sum W_i \\sin\\alpha_i}"
          }
        ],
        "mindmapTree": [
          {
            "node": "7.1 概述",
            "children": [
              "滑坡类型",
              "土坡滑动失稳破坏机理"
            ]
          },
          {
            "node": "7.2 无黏性土坡的稳定分析",
            "children": [
              "7.2 无黏性土坡的稳定分析",
              "7.2.1 均匀的无黏性土坡",
              "7.2.3 无限坡长的无黏性土坡"
            ]
          },
          {
            "node": "7.3 黏性土坡的稳定分析",
            "children": [
              "7.3 黏性土坡的稳定分析",
              "7.3.1 整体圆弧滑动法",
              "7.3.2 条分法的基本概念",
              "7.3.3 瑞典条分法",
              "7.3.4 毕肖甫法",
              "7.3.5 简布法"
            ]
          },
          {
            "node": "7.4 边坡稳定分析的总应力法和有效应力法",
            "children": [
              "7.4.1 基本概念",
              "7.4.2 稳定渗流期土坡稳定分析",
              "7.4.3 施工期的填方边坡稳定分析"
            ]
          },
          {
            "node": "7.5 天然土体的边坡稳定问题",
            "children": [
              "7.5.1 裂隙硬黏土的边坡稳定",
              "7.5.2 软土地基上土坡的稳定分析"
            ]
          }
        ]
      },
      "traps": [
        "【极易错】干坡或静水淹没的无黏性土坡安全系数 Fs = tanφ/tanβ，与坡高 H 无关；但存在顺坡渗流时安全系数约减半！",
        "【极易错】瑞典条分法忽略条间力，计算结果偏保守（偏小）；简化毕肖普法考虑水平条间力，精度更高！"
      ],
      "flashcards": [
        {
          "id": "pro-fc-m7-1",
          "type": "concept",
          "typeLabel": "🧠 知识导图",
          "q": "均质无黏性砂土坡与黏性土边坡在滑动破坏形态上有何区别？",
          "a": "• 无黏性砂土坡：$c=0$，表现为沿坡面的【表面浅层滑移坍落】；\n• 黏性土边坡：具备黏聚力 $c$，危险滑动面深入土体内部，表现为【深层圆弧滑动】。",
          "trap": "砂土是表面浅层滑动；黏土是深层圆弧滑动。"
        },
        {
          "id": "pro-fc-m7-4",
          "type": "trap",
          "typeLabel": "⚠️ 易错雷区",
          "q": "【避坑题眼】瑞典圆弧条分法的基本力学假定是什么？忽略条间力使得计算出的安全系数偏大还是偏小？",
          "a": "1. 假定：【忽略土条两侧侧面之间的所有切向力和法向力】（条间力合力为零）。\n2. 安全度影响：忽略条间有利约束使计算出的安全系数偏小【偏于安全 10% ~ 15%】！",
          "trap": "瑞典法忽略所有条间力，算出的安全系数偏小偏安全。"
        },
        {
          "id": "pro-fc-m7-5",
          "type": "trap",
          "typeLabel": "⚠️ 易错雷区",
          "q": "【避坑题眼】简化毕肖普（Bishop）法相比瑞典条分法考虑了什么力？",
          "a": "简化 Bishop 法【考虑了土条侧面的法向作用力】，仅忽略切向剪切力。计算精度显著提高，安全系数更贴合实际。",
          "trap": "简化 Bishop 法考虑了条间法向力，精度高于瑞典法！"
        },
        {
          "id": "pro-fc-m7-2",
          "type": "formula",
          "typeLabel": "📐 必备公式",
          "q": "无渗流时无黏性土坡稳定安全系数公式是什么？极限稳定坡角等于多少？",
          "a": "1. 安全系数：$$K = \\frac{\\tan\\varphi}{\\tan\\beta}$$\n2. 极限稳定状态：当坡角 $$\\beta \\le \\varphi$$ 时，边坡永久保持稳定。",
          "trap": "天然休止角等于内摩擦角 φ！"
        },
        {
          "id": "pro-fc-m7-3",
          "type": "formula",
          "typeLabel": "📐 必备公式",
          "q": "有顺坡稳定渗流时，无黏性土坡抗滑安全系数折减约多少？",
          "a": "安全系数折减约【一半】！\n$$K = \\frac{\\gamma'}{\\gamma_{sat}} \\frac{\\tan\\varphi}{\\tan\\beta} \\approx \\frac{1}{2} \\frac{\\tan\\varphi}{\\tan\\beta}$$\n（水流出逸浮力大幅削弱抗滑摩擦阻力）。",
          "trap": "顺坡稳定渗流使安全系数直接砍半（折减约 50%）！"
        }
      ],
      "sections": [
        {
          "id": "sec-07-1",
          "title": "7.1 概述",
          "topics": [
            {
              "id": "t-07-1-1",
              "title": "滑坡类型",
              "importance": 2,
              "contentHtml": "<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">无黏性土边坡：表面浅层滑动</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">黏性土边坡：深层圆弧滑动</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">岩石边坡：深层折线滑动</span></li></ul>"
            },
            {
              "id": "t-07-1-2",
              "title": "土坡滑动失稳破坏机理",
              "importance": 2,
              "contentHtml": "<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\">边坡在自重荷载、渗流水流推力及外载作用下, 坡体内剪应力超过抗剪强度, 沿某弱面产生整体向下滑动失稳</p>"
            }
          ],
          "flashcards": [
            {
              "id": "pro-fc-m7-1",
              "type": "concept",
              "typeLabel": "🧠 知识导图",
              "q": "均质无黏性砂土坡与黏性土边坡在滑动破坏形态上有何区别？",
              "a": "• 无黏性砂土坡：$c=0$，表现为沿坡面的【表面浅层滑移坍落】；\n• 黏性土边坡：具备黏聚力 $c$，危险滑动面深入土体内部，表现为【深层圆弧滑动】。",
              "trap": "砂土是表面浅层滑动；黏土是深层圆弧滑动。"
            },
            {
              "id": "pro-fc-m7-4",
              "type": "trap",
              "typeLabel": "⚠️ 易错雷区",
              "q": "【避坑题眼】瑞典圆弧条分法的基本力学假定是什么？忽略条间力使得计算出的安全系数偏大还是偏小？",
              "a": "1. 假定：【忽略土条两侧侧面之间的所有切向力和法向力】（条间力合力为零）。\n2. 安全度影响：忽略条间有利约束使计算出的安全系数偏小【偏于安全 10% ~ 15%】！",
              "trap": "瑞典法忽略所有条间力，算出的安全系数偏小偏安全。"
            },
            {
              "id": "pro-fc-m7-5",
              "type": "trap",
              "typeLabel": "⚠️ 易错雷区",
              "q": "【避坑题眼】简化毕肖普（Bishop）法相比瑞典条分法考虑了什么力？",
              "a": "简化 Bishop 法【考虑了土条侧面的法向作用力】，仅忽略切向剪切力。计算精度显著提高，安全系数更贴合实际。",
              "trap": "简化 Bishop 法考虑了条间法向力，精度高于瑞典法！"
            }
          ]
        },
        {
          "id": "sec-07-2",
          "title": "7.2 无黏性土坡的稳定分析",
          "topics": [
            {
              "id": "t-07-2-0",
              "title": "7.2 无黏性土坡的稳定分析",
              "importance": 2,
              "contentHtml": "<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\">无黏性砂石土坡没有黏聚力($c = 0$), 坡体稳定仅依靠颗粒间重力与摩擦阻力维持平衡</p>"
            },
            {
              "id": "t-07-2-1",
              "title": "7.2.1 均匀的无黏性土坡",
              "importance": 2,
              "contentHtml": "<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">稳定性安全系数公式</h4>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>无渗透水流</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">抗滑安全系数:&lt;br&gt;$$K = \\frac{\\tan\\varphi}{\\tan\\beta}$$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">$\\beta$: 土坡自身天然坡角(天然休止角)</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">$\\varphi$: 无黏性土的内摩擦角</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">临界稳定极限坡角: 当坡角 $\\beta \\le \\varphi$ 时, 边坡处于永久稳定状态</span></li></ul>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>有顺坡稳定渗流</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">渗流出逸水力坡降导致土粒受动水浮力, 抗滑安全系数折减约一半:&lt;br&gt;$$K = \\frac{\\gamma'}{\\gamma_{sat}} \\frac{\\tan\\varphi}{\\tan\\beta} \\approx \\frac{1}{2} \\frac{\\tan\\varphi}{\\tan\\beta}$$</span></li></ul>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>安全系数 $K$ 的大小排序</h5>\n<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\">潮湿状态（假黏聚力） $>$ 干燥状态 $=$ 静水浸没 $>$ 顺坡渗流（降低一半）</p>"
            },
            {
              "id": "t-07-2-2",
              "title": "7.2.3 无限坡长的无黏性土坡",
              "importance": 1,
              "contentHtml": "<div class=\"my-2 px-3 py-2 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-dashed border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs flex items-center gap-2\"><span>📌</span><span><strong>待补充笔记（原书 P.272；注：原书目录即由 7.2.1 直接编号至 7.2.3）</strong></span></div>"
            }
          ],
          "flashcards": [
            {
              "id": "pro-fc-m7-2",
              "type": "formula",
              "typeLabel": "📐 必备公式",
              "q": "无渗流时无黏性土坡稳定安全系数公式是什么？极限稳定坡角等于多少？",
              "a": "1. 安全系数：$$K = \\frac{\\tan\\varphi}{\\tan\\beta}$$\n2. 极限稳定状态：当坡角 $$\\beta \\le \\varphi$$ 时，边坡永久保持稳定。",
              "trap": "天然休止角等于内摩擦角 φ！"
            },
            {
              "id": "pro-fc-m7-3",
              "type": "formula",
              "typeLabel": "📐 必备公式",
              "q": "有顺坡稳定渗流时，无黏性土坡抗滑安全系数折减约多少？",
              "a": "安全系数折减约【一半】！\n$$K = \\frac{\\gamma'}{\\gamma_{sat}} \\frac{\\tan\\varphi}{\\tan\\beta} \\approx \\frac{1}{2} \\frac{\\tan\\varphi}{\\tan\\beta}$$\n（水流出逸浮力大幅削弱抗滑摩擦阻力）。",
              "trap": "顺坡稳定渗流使安全系数直接砍半（折减约 50%）！"
            }
          ]
        },
        {
          "id": "sec-07-3",
          "title": "7.3 黏性土坡的稳定分析",
          "topics": [
            {
              "id": "t-07-3-0",
              "title": "7.3 黏性土坡的稳定分析",
              "importance": 2,
              "contentHtml": "<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\">由于黏性土具备黏聚力 $c$, 危险滑动面必定深入坡体内部, 现场实测与理论分析表明其滑动面大多接近于<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">圆弧曲面</span></strong></p>"
            },
            {
              "id": "t-07-3-1",
              "title": "7.3.1 整体圆弧滑动法",
              "importance": 2,
              "contentHtml": "<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">瑞典圆弧法（简单圆弧法）</h4>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">将圆弧滑弧以上的土体垂直切分成若干个竖向土条, 对圆心取力矩平衡计算</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">仅适用<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">饱和软黏土（$\\varphi_u = 0^\\circ$）</span></strong></span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">安全系数偏小，偏安全</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">基本假定: <strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">忽略土条两侧侧面之间的所有法向力与切向作用力</span></strong>(假定条间作用力合力大小相等、方向相反并在同一直线上相抵消)</span></li></ul>"
            },
            {
              "id": "t-07-3-2",
              "title": "7.3.2 条分法的基本概念",
              "importance": 1,
              "contentHtml": "<div class=\"my-2 px-3 py-2 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-dashed border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs flex items-center gap-2\"><span>📌</span><span><strong>待补充笔记（原书 P.275）</strong></span></div>"
            },
            {
              "id": "t-07-3-3",
              "title": "7.3.3 瑞典条分法",
              "importance": 2,
              "contentHtml": "<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">同瑞典圆弧法，除了不假定 $\\varphi_u = 0^\\circ$</span></li></ul>"
            },
            {
              "id": "t-07-3-4",
              "title": "7.3.4 毕肖甫法",
              "importance": 2,
              "contentHtml": "<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\"><strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">毕肖普法（Bishop 法）</span></strong>：考虑条间法向力与切向力</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\"><strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">简化毕肖甫法（Simplified Bishop 法）</span></strong>：只考虑条间法向力</span></li></ul>"
            },
            {
              "id": "t-07-3-5",
              "title": "7.3.5 简布法",
              "importance": 1,
              "contentHtml": "<div class=\"my-2 px-3 py-2 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-dashed border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs flex items-center gap-2\"><span>📌</span><span><strong>待补充笔记（原书 P.279）</strong></span></div>"
            },
            {
              "id": "t-07-3-6",
              "title": "7.3.6 有限元法",
              "importance": 1,
              "contentHtml": "<div class=\"my-2 px-3 py-2 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-dashed border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs flex items-center gap-2\"><span>📌</span><span><strong>待补充笔记（原书 P.282）</strong></span></div>"
            },
            {
              "id": "t-07-3-7",
              "title": "7.3.7 最危险滑动面的确定方法和容许安全系数",
              "importance": 1,
              "contentHtml": "<div class=\"my-2 px-3 py-2 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-dashed border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs flex items-center gap-2\"><span>📌</span><span><strong>待补充笔记（原书 P.285）</strong></span></div>"
            },
            {
              "id": "t-07-3-8",
              "title": "7.3.8 边坡稳定分析图解法",
              "importance": 2,
              "contentHtml": "<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">泰勒(Taylor)稳定数图解法</h4>\n<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\">适用于均质、坡面平整的<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">简单土坡</span></strong>, 尤其适用于<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">饱和软黏土</span></strong>在<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">快剪</span></strong>条件($\\varphi_u = 0$)下的极限高度与安全度快速评估</p>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">稳定数公式:&lt;br&gt;$$N_s = \\frac{\\gamma h_{cr}}{c}$$&lt;br&gt;(通过查取泰勒图表获取无量纲稳定数 $N_s$, 快速反算允许极限坡高 $H_{cr}$ 或安全系数 $K$)</span></li></ul>"
            }
          ],
          "flashcards": []
        },
        {
          "id": "sec-07-4",
          "title": "7.4 边坡稳定分析的总应力法和有效应力法",
          "topics": [
            {
              "id": "t-07-4-1",
              "title": "7.4.1 基本概念",
              "importance": 1,
              "contentHtml": "<div class=\"my-2 px-3 py-2 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-dashed border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs flex items-center gap-2\"><span>📌</span><span><strong>待补充笔记（原书 P.289）</strong></span></div>"
            },
            {
              "id": "t-07-4-2",
              "title": "7.4.2 稳定渗流期土坡稳定分析",
              "importance": 1,
              "contentHtml": "<div class=\"my-2 px-3 py-2 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-dashed border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs flex items-center gap-2\"><span>📌</span><span><strong>待补充笔记（原书 P.291）</strong></span></div>"
            },
            {
              "id": "t-07-4-3",
              "title": "7.4.3 施工期的填方边坡稳定分析",
              "importance": 1,
              "contentHtml": "<div class=\"my-2 px-3 py-2 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-dashed border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs flex items-center gap-2\"><span>📌</span><span><strong>待补充笔记（原书 P.296）</strong></span></div>"
            }
          ],
          "flashcards": []
        },
        {
          "id": "sec-07-5",
          "title": "7.5 天然土体的边坡稳定问题",
          "topics": [
            {
              "id": "t-07-5-1",
              "title": "7.5.1 裂隙硬黏土的边坡稳定",
              "importance": 1,
              "contentHtml": "<div class=\"my-2 px-3 py-2 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-dashed border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs flex items-center gap-2\"><span>📌</span><span><strong>待补充笔记（原书 P.298）</strong></span></div>"
            },
            {
              "id": "t-07-5-2",
              "title": "7.5.2 软土地基上土坡的稳定分析",
              "importance": 1,
              "contentHtml": "<div class=\"my-2 px-3 py-2 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-dashed border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs flex items-center gap-2\"><span>📌</span><span><strong>待补充笔记（原书 P.299）</strong></span></div>"
            }
          ],
          "flashcards": []
        }
      ]
    },
    {
      "id": "m8",
      "subjectId": "soil",
      "num": "08",
      "title": "第8章 地基承载力",
      "tagline": "地基三种剪切破坏模式、临塑/临界荷载、太沙基/汉森/魏锡克公式与规范容许承载力",
      "weight": "地基基础核心 · 专业必考 ★★★★★",
      "macroSummary": {
        "logic": "地基承载力是浅基础与地基处理设计的控制依据。本章沿【整体剪切/局部剪切/冲剪三种破坏模式】→【临塑荷载 pcr 与临界荷载 p1/4、p1/3】→【太沙基/普朗特/迈耶霍夫/汉森极限承载力公式】→【《地基规范》宽深修正与容许承载力】系统展开。",
        "coreFormulas": [
          {
            "name": "地基承载力四大荷载",
            "math": "P_{cr} < P_{1/4} < P_{1/3} < P_u \\quad (\\text{规范特征值基于 } P_{1/4})"
          },
          {
            "name": "太沙基极限承载力公式",
            "math": "p_u = \\frac{1}{2} \\gamma b N_\\gamma + c N_c + q N_q \\quad (q = \\gamma_m d)"
          },
          {
            "name": "太沙基固结微分方程",
            "math": "\\frac{\\partial u}{\\partial t} = C_v \\frac{\\partial^2 u}{\\partial z^2}, \\quad C_v = \\frac{k(1+e)}{a \\gamma_w} = \\frac{k E_s}{\\gamma_w}"
          }
        ],
        "mindmapTree": [
          {
            "node": "8.1 概述",
            "children": [
              "8.1 概述"
            ]
          },
          {
            "node": "8.2 地基的失稳形式和过程",
            "children": [
              "8.2.1 临塑荷载 $p_{cr}$ 和极限承载力 $p_u$",
              "8.2.2 竖直荷载下地基的破坏形式"
            ]
          },
          {
            "node": "8.3 地基的极限承载力",
            "children": [
              "8.3.1 无重介质地基的极限承载力——普朗德尔-瑞斯纳公式",
              "8.3.2 基础下形成刚性核时地基的极限承载力——太沙基公式",
              "8.3.3 考虑基底以上土体抗剪强度时地基的极限承载力——梅耶霍夫公式",
              "8.3.4 汉森极限承载力公式",
              "8.3.5 地基承载力机理和公式的普遍形式"
            ]
          },
          {
            "node": "8.4 地基的容许承载力",
            "children": [
              "8.4.1 地基容许承载力的概念",
              "8.4.2 按控制地基中极限平衡区(塑性区)发展范围的方法确定地基的容许承载力",
              "8.4.3 按《建筑地基基础设计规范》(GB 50007—2011)确定地基承载力"
            ]
          }
        ]
      },
      "traps": [
        "【极易错】太沙基极限承载力公式中的三个承载力系数 Nγ、Nq、Nc 仅取决于土的内摩擦角 φ，与黏聚力 c 和基础尺寸无关！",
        "【极易错】局部剪切破坏时，太沙基理论将强度指标折减为 c' = 2/3·c，tanφ' = 2/3·tanφ！"
      ],
      "flashcards": [
        {
          "id": "pro-fc-m8-2",
          "type": "concept",
          "typeLabel": "🧠 知识导图",
          "q": "冲剪破坏（刺入破坏）发生时，基底周围地面会不会发生隆起？P-s曲线有无峰值？",
          "a": "• 地面表现：基础如同冲头直接垂直刺入土中下切下陷，周围地面【完全不发生隆起】！\n• 曲线特征：$P-s$ 曲线呈平缓连续无拐点的下倾渐近线，【不存在明显的峰值极限荷载】。",
          "trap": "冲剪刺入破坏地面完全不隆起，无拐点峰值！"
        },
        {
          "id": "pro-fc-m8-10",
          "type": "trap",
          "typeLabel": "⚠️ 易错雷区",
          "q": "【避坑题眼】方形基础和圆形基础采用太沙基公式时，自重项和黏聚力项分别如何进行形状修正？",
          "a": "形状修正公式：\n• 方形基础：$$p_u = 0.4 \\gamma b N_\\gamma + 1.2 c N_c + q N_q$$\n• 圆形基础：$$p_u = 0.3 \\gamma b N_\\gamma + 1.2 c N_c + q N_q$$\n注意：自重项系数由 0.5 分别降为 0.4 和 0.3；黏聚力项均增加到 1.2 倍！超载项 $q N_q$ 保持不变！",
          "trap": "自重项系数折减为 0.4(方)或 0.3(圆)，黏聚力项增至 1.2 倍！"
        },
        {
          "id": "pro-fc-m8-14",
          "type": "concept",
          "typeLabel": "🧠 知识导图",
          "q": "太沙基一维渗流固结理论的基本微分方程是什么？方程反映了什么物理关系？",
          "a": "1. 基本微分方程：\n$$\\frac{\\partial u}{\\partial t} = C_v \\frac{\\partial^2 u}{\\partial z^2}$$\n2. 物理关系：反映超静孔隙水压力的消散速率，正比于固结系数 $C_v$ 及孔压沿深度的分布曲率。",
          "trap": "微分方程中系数是固结系数 Cv！"
        },
        {
          "id": "pro-fc-m8-1",
          "type": "concept",
          "typeLabel": "🧠 知识导图",
          "q": "坚硬密实土浅埋基础与松软高压缩性土极深埋基础，地基剪切破坏形式分别是什么？",
          "a": "• 坚硬密实土、浅埋基础：发生【整体剪切破坏】（滑裂面贯通地表，地面剧烈隆起倒塌）；\n• 松软高压缩性土、极深埋基础：发生【冲剪破坏（刺入剪切破坏）】（垂直切入，地面无隆起）。",
          "trap": "密实浅埋是整体剪切；松软深埋是冲剪刺入。"
        },
        {
          "id": "pro-fc-m8-4",
          "type": "trap",
          "typeLabel": "⚠️ 易错雷区",
          "q": "【避坑题眼】我国《建筑地基基础设计规范》确定地基承载力特征值 fa 的理论依据是四大荷载中的哪一个？",
          "a": "【规范理论依据】：\n我国地基规范确定承载力特征值 $f_a$ 的理论基础严格基于控制塑性区开展深度 $z_{max} = b/4$ 的【$P_{1/4}$ 临界荷载】！",
          "trap": "规范承载力特征值严格基于 P1/4，不是 Pcr 也不是 Pu！"
        },
        {
          "id": "pro-fc-m8-5",
          "type": "trap",
          "typeLabel": "⚠️ 易错雷区",
          "q": "【避坑题眼】提高天然地基承载力的有效途径有哪些？增加基础自身刚度能否提高地基承载力？",
          "a": "1. 有效途径：增大基础底面宽度 $b$、加大基础埋置深度 $d$、降低地下水位（使 $\\gamma'$ 变为 $\\gamma$）。\n2. 刚度影响陷阱：增加基础材料本身的抗弯刚度或混凝土强度，对地基土承载力【毫无提高作用】！",
          "trap": "提高地基承载力靠增宽、加大埋深、降水；增加基础刚度毫无用处！"
        },
        {
          "id": "pro-fc-m8-7",
          "type": "concept",
          "typeLabel": "🧠 知识导图",
          "q": "太沙基理论中紧贴基底下方的“刚性核”处于什么受力状态？",
          "a": "紧贴基底下方的等腰三角形土体楔块随基础一同下沉，该区域土体处于【固结弹性状态，内部不发生剪切破坏】（如同基础的一部分），向两侧挤压地基。",
          "trap": "刚性核随基础一同下沉，内部不发生剪切滑移。"
        },
        {
          "id": "pro-fc-m8-13",
          "type": "formula",
          "typeLabel": "📐 必备公式",
          "q": "地基临塑荷载 Pcr 与界限荷载 P1/4 公式中的承载力系数 Mb、Md、Mc 与什么因素有关？",
          "a": "1. 通式：$$P_{z_{max}} = M_b \\gamma b + M_d \\gamma_m d + M_c c$$\n2. 影响因素：承载力系数 $M_b, M_d, M_c$ **仅是土的内摩擦角 $\\varphi$ 的单值函数**！与黏聚力 $c$、重度 $\\gamma$、基础尺寸完全无关！",
          "trap": "常考判断题：Mb, Md, Mc 仅取决于内摩擦角 φ，不随 c 和基础埋深变化！"
        },
        {
          "id": "pro-fc-m8-3",
          "type": "formula",
          "typeLabel": "📐 必备公式",
          "q": "地基承载力四大荷载（Pcr, P1/4, P1/3, Pu）数值大小严格排序是什么？",
          "a": "大小严格排序：\n$$P_{cr} < P_{1/4} < P_{1/3} < P_u$$\n• $P_{cr}$: 临塑荷载（塑性区深度 $z_{max} = 0$）\n• $P_{1/4}$: 临界荷载（塑性区深度 $z_{max} = b/4$）\n• $P_{1/3}$: 临界荷载（塑性区深度 $z_{max} = b/3$）\n• $P_u$: 整体破坏极限承载力。",
          "trap": "四大荷载大小严格排序：Pcr < P1/4 < P1/3 < Pu！"
        },
        {
          "id": "pro-fc-m8-6",
          "type": "concept",
          "typeLabel": "🧠 知识导图",
          "q": "太沙基极限承载力理论相比普朗特理论，克服了哪两项基本假定的局限？",
          "a": "太沙基克服的两大局限：\n1. 考虑了基础底面的粗糙剪切摩擦阻力（克服普朗特光滑底面假定）；\n2. 考虑了滑裂面内土体自身的有效重力 $\\gamma$ 对承载力的有利贡献（克服普朗特土体无重假定）。",
          "trap": "太沙基考虑了基底粗糙摩擦与土体自重！"
        },
        {
          "id": "pro-fc-m8-8",
          "type": "formula",
          "typeLabel": "📐 必备公式",
          "q": "太沙基条形浅基础极限承载力公式 pu 的三项表达式是什么？各项分别由什么贡献？",
          "a": "1. 公式：$$p_u = \\frac{1}{2} \\gamma b N_\\gamma + c N_c + q N_q \\quad (q = \\gamma_m d)$$\n2. 三项贡献来源：\n• $\\frac{1}{2}\\gamma b N_\\gamma$: 持力层土体【自身重度】贡献（与宽度 $b$ 成正比）\n• $c N_c$: 土体【黏聚力】贡献\n• $q N_q$: 两侧上覆埋深【超载】贡献。",
          "trap": "第一项正比于宽度 b；第二项是黏聚力；第三项是埋深超载。"
        },
        {
          "id": "pro-fc-m8-9",
          "type": "formula",
          "typeLabel": "📐 必备公式",
          "q": "太沙基极限承载力公式计算安全系数通常取多少？当内摩擦角 φ=0 时承载力系数 Nγ 是多少？",
          "a": "• 安全系数：通常取 $$K = 3.0$$\n• 当 $\\varphi = 0$ 时：承载力系数 $$N_\\gamma = 0, \\quad N_c = 5.71, \\quad N_q = 1.0$$",
          "trap": "φ=0 时第一项重度贡献 Nγ=0！安全系数取 3。"
        },
        {
          "id": "pro-fc-m8-11",
          "type": "concept",
          "typeLabel": "🧠 知识导图",
          "q": "汉森（Hansen）通用极限承载力公式引入了哪三大修正系数族？",
          "a": "汉森公式三大修正系数族：\n1. 荷载倾斜系数 $i$（考虑水平推力减损垂直承载力）\n2. 基础平面形状系数 $s$（考虑三维空间约束）\n3. 基础埋置深度系数 $d$（考虑深埋两侧土剪切摩阻）。",
          "trap": "汉森公式通用考虑了倾斜力 i、基础形状 s 与埋深 d！"
        },
        {
          "id": "pro-fc-m8-12",
          "type": "concept",
          "typeLabel": "🧠 知识导图",
          "q": "地基临塑荷载 Pcr 与界限荷载 P1/4 的塑性区发展深度有何本质区别？",
          "a": "• 临塑荷载 $P_{cr}$：地基边缘塑性区开始出现，塑性展开最大深度 $$z_{max} = 0$$\n• 界限荷载 $P_{1/4}$：地基塑性展开最大深度达到基础宽度的四分之一，即 $$z_{max} = \\frac{b}{4}$$\n• 规范容许承载力通常以 $P_{1/4}$ 作为理论上限，具备充足安全储备。",
          "trap": "Pcr 对应 zmax=0；P1/4 对应 zmax=b/4，不能记混！"
        }
      ],
      "sections": [
        {
          "id": "sec-08-1",
          "title": "8.1 概述",
          "topics": [
            {
              "id": "t-08-1-0",
              "title": "8.1 概述",
              "importance": 2,
              "contentHtml": "<div class=\"my-2 px-3 py-2 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-dashed border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs flex items-center gap-2\"><span>📌</span><span><strong>待补充笔记（原书 P.306）</strong></span></div>"
            }
          ],
          "flashcards": [
            {
              "id": "pro-fc-m8-2",
              "type": "concept",
              "typeLabel": "🧠 知识导图",
              "q": "冲剪破坏（刺入破坏）发生时，基底周围地面会不会发生隆起？P-s曲线有无峰值？",
              "a": "• 地面表现：基础如同冲头直接垂直刺入土中下切下陷，周围地面【完全不发生隆起】！\n• 曲线特征：$P-s$ 曲线呈平缓连续无拐点的下倾渐近线，【不存在明显的峰值极限荷载】。",
              "trap": "冲剪刺入破坏地面完全不隆起，无拐点峰值！"
            },
            {
              "id": "pro-fc-m8-10",
              "type": "trap",
              "typeLabel": "⚠️ 易错雷区",
              "q": "【避坑题眼】方形基础和圆形基础采用太沙基公式时，自重项和黏聚力项分别如何进行形状修正？",
              "a": "形状修正公式：\n• 方形基础：$$p_u = 0.4 \\gamma b N_\\gamma + 1.2 c N_c + q N_q$$\n• 圆形基础：$$p_u = 0.3 \\gamma b N_\\gamma + 1.2 c N_c + q N_q$$\n注意：自重项系数由 0.5 分别降为 0.4 和 0.3；黏聚力项均增加到 1.2 倍！超载项 $q N_q$ 保持不变！",
              "trap": "自重项系数折减为 0.4(方)或 0.3(圆)，黏聚力项增至 1.2 倍！"
            },
            {
              "id": "pro-fc-m8-14",
              "type": "concept",
              "typeLabel": "🧠 知识导图",
              "q": "太沙基一维渗流固结理论的基本微分方程是什么？方程反映了什么物理关系？",
              "a": "1. 基本微分方程：\n$$\\frac{\\partial u}{\\partial t} = C_v \\frac{\\partial^2 u}{\\partial z^2}$$\n2. 物理关系：反映超静孔隙水压力的消散速率，正比于固结系数 $C_v$ 及孔压沿深度的分布曲率。",
              "trap": "微分方程中系数是固结系数 Cv！"
            }
          ]
        },
        {
          "id": "sec-08-2",
          "title": "8.2 地基的失稳形式和过程",
          "topics": [
            {
              "id": "t-08-2-1",
              "title": "8.2.1 临塑荷载 $p_{cr}$ 和极限承载力 $p_u$",
              "importance": 2,
              "contentHtml": "<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">地基承受荷载的发展阶段($P-s$ 曲线全过程)</h4>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>弹性阶段(直线压密变形阶段)</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">荷载范围: $0 \\le P \\le P_{cr}$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">变形特征: 土中各点剪应力均小于抗剪强度, 地基处于完全弹性平衡状态, $P-s$ 关系呈直线规律</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">终点标志: 达到<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">临塑荷载 $P_{cr}$</span></strong>, 基础边缘底角处个别点首先达到剪切极限平衡状态</span></li></ul>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>剪切阶段(塑性区展开阶段)</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">荷载范围: $P_{cr} < P \\le P_u$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">变形特征: 塑性变形区自基础两端底边缘开始逐步向深处和两侧扩展扩大, 变形增速快于加荷速度, $P-s$ 曲线弯曲向下</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">终点标志: 塑性变形区在地基内部完全贯通并延伸至地表面（<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">连续滑动面</span></strong>）, 达到<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">地基极限承载力 $P_u$</span></strong></span></li></ul>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>破坏阶段(整体滑移失稳阶段)</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">荷载范围: $P > P_u$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">变形特征: 滑裂面完全贯通, 地基丧失抗剪承载能力, 即使荷载不再增加, 基础沉降亦无限制急剧发展</span></li></ul>"
            },
            {
              "id": "t-08-2-2",
              "title": "8.2.2 竖直荷载下地基的破坏形式",
              "importance": 2,
              "contentHtml": "<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">竖向荷载作用下地基的三大破坏形式（重点）</h4>\n<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\">地基在垂直荷载作用下破坏时, 其破坏形态取决于土体的密实度、压缩性以及基础的相对埋置深度</p>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>1. 整体剪切破坏</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">适用土质: 土质坚实、压缩性较低的地基(如密实砂土、硬塑至坚硬黏土), 且基础埋深较浅($d/b \\le 1$)</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">荷载-沉降($P-s$)曲线: 初始呈线性, 达到极限荷载 $P_u$ 时曲线出现显著转折突变, 沉降骤增并发生断崖式陡降</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">破坏滑动面: 形成贯通地基内部并对称延伸至两侧地表面的<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">完整连续滑动面</span></strong></span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">地表与基础宏观表现: 基础四周两侧地表面产生剧烈隆起抬高, 基础自身发生严重不对称偏斜或倒塌失稳</span></li></ul>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>2. 局部剪切破坏</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">适用土质: 中等密实度、中等压缩性的土层（较松软地基）, 基础埋深较大</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">荷载-沉降($P-s$)曲线: 从较小荷载起即呈现非线性连续过渡, 没有明确的骤降拐点</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">破坏滑动面: 基底下开始形成剪切塑性区, 剪切裂面逐步向外扩展, 但<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">破坏滑动面局限在地基内部某一深度, 始终不贯通至地表面</span></strong></span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">地表与基础宏观表现: 基础两侧地表面仅有轻微隆起或不发生隆起, 基础随荷载增大产生较大塑性沉降</span></li></ul>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>3. 冲剪破坏(刺入剪切破坏)</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">适用土质: 软弱松散、高压缩性土层(如软土、松散粉细砂), 或基础埋置深度极深的地基</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">荷载-沉降($P-s$)曲线: 呈平缓连续无拐点的下倾曲线, 荷载随沉降增加几乎呈渐近线变化, 不存在峰值极限荷载</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">破坏滑动面: 仅在基底四周边缘发生竖向剪切破坏, 地基内部<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">完全不产生侧向滑动裂面</span></strong></span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">地表与基础宏观表现: 基础如同冲头一般直接垂直向下刺入土体下切下陷, 基础周围两侧地面<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">完全不隆起</span></strong>, 地表无明显变形迹象</span></li></ul>\n<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">竖向荷载与水平荷载共同作用下的地基破坏</h4>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>表面滑动破坏</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">工况条件: 水闸、薄壁挡土墙等构筑物, 作用水平推力极大而垂直自重较轻</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">破坏机理: 基础沿基底与地基土接触面整体产生<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">水平剪切滑移</span></strong></span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">抗滑稳定安全系数: $K = \\frac{P_v \\cdot f + c \\cdot A}{P_h}$</span></li></ul>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>深层滑动破坏</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">工况条件: 高土石坝、重力坝或高边坡地基, 承受巨大的竖向重力荷载与水压推力</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">破坏机理: 剪切破坏面深入地基深部软弱土层, 沿<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">圆弧或折线滑动面整体滑移失稳</span></strong></span></li></ul>"
            }
          ],
          "flashcards": [
            {
              "id": "pro-fc-m8-1",
              "type": "concept",
              "typeLabel": "🧠 知识导图",
              "q": "坚硬密实土浅埋基础与松软高压缩性土极深埋基础，地基剪切破坏形式分别是什么？",
              "a": "• 坚硬密实土、浅埋基础：发生【整体剪切破坏】（滑裂面贯通地表，地面剧烈隆起倒塌）；\n• 松软高压缩性土、极深埋基础：发生【冲剪破坏（刺入剪切破坏）】（垂直切入，地面无隆起）。",
              "trap": "密实浅埋是整体剪切；松软深埋是冲剪刺入。"
            },
            {
              "id": "pro-fc-m8-4",
              "type": "trap",
              "typeLabel": "⚠️ 易错雷区",
              "q": "【避坑题眼】我国《建筑地基基础设计规范》确定地基承载力特征值 fa 的理论依据是四大荷载中的哪一个？",
              "a": "【规范理论依据】：\n我国地基规范确定承载力特征值 $f_a$ 的理论基础严格基于控制塑性区开展深度 $z_{max} = b/4$ 的【$P_{1/4}$ 临界荷载】！",
              "trap": "规范承载力特征值严格基于 P1/4，不是 Pcr 也不是 Pu！"
            },
            {
              "id": "pro-fc-m8-5",
              "type": "trap",
              "typeLabel": "⚠️ 易错雷区",
              "q": "【避坑题眼】提高天然地基承载力的有效途径有哪些？增加基础自身刚度能否提高地基承载力？",
              "a": "1. 有效途径：增大基础底面宽度 $b$、加大基础埋置深度 $d$、降低地下水位（使 $\\gamma'$ 变为 $\\gamma$）。\n2. 刚度影响陷阱：增加基础材料本身的抗弯刚度或混凝土强度，对地基土承载力【毫无提高作用】！",
              "trap": "提高地基承载力靠增宽、加大埋深、降水；增加基础刚度毫无用处！"
            },
            {
              "id": "pro-fc-m8-7",
              "type": "concept",
              "typeLabel": "🧠 知识导图",
              "q": "太沙基理论中紧贴基底下方的“刚性核”处于什么受力状态？",
              "a": "紧贴基底下方的等腰三角形土体楔块随基础一同下沉，该区域土体处于【固结弹性状态，内部不发生剪切破坏】（如同基础的一部分），向两侧挤压地基。",
              "trap": "刚性核随基础一同下沉，内部不发生剪切滑移。"
            },
            {
              "id": "pro-fc-m8-13",
              "type": "formula",
              "typeLabel": "📐 必备公式",
              "q": "地基临塑荷载 Pcr 与界限荷载 P1/4 公式中的承载力系数 Mb、Md、Mc 与什么因素有关？",
              "a": "1. 通式：$$P_{z_{max}} = M_b \\gamma b + M_d \\gamma_m d + M_c c$$\n2. 影响因素：承载力系数 $M_b, M_d, M_c$ **仅是土的内摩擦角 $\\varphi$ 的单值函数**！与黏聚力 $c$、重度 $\\gamma$、基础尺寸完全无关！",
              "trap": "常考判断题：Mb, Md, Mc 仅取决于内摩擦角 φ，不随 c 和基础埋深变化！"
            }
          ]
        },
        {
          "id": "sec-08-3",
          "title": "8.3 地基的极限承载力",
          "topics": [
            {
              "id": "t-08-3-1",
              "title": "8.3.1 无重介质地基的极限承载力——普朗德尔-瑞斯纳公式",
              "importance": 2,
              "contentHtml": "<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">普朗特-瑞斯纳(Prandtl-Reissner)极限平衡理论（非考点，不用记）</h4>\n<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\">普朗特(1920)与瑞斯纳(1924)建立了平面应变条件下地基极限承载力的经典塑性滑移线场严格解析解</p>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>普朗特理论基本假定</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">1.</span></span><span class=\"flex-1 min-w-0\">基底无摩擦：基础底面绝对光滑, 基底与土之间无任何剪切摩擦阻力($\\tau = 0$)</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">2.</span></span><span class=\"flex-1 min-w-0\">基底即地表：基础底面为地表面，用 $q = \\gamma_m d$, 作为均布荷载代替基础底面以上的土体</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">3.</span></span><span class=\"flex-1 min-w-0\">基底土无重：忽略滑裂面内土体自身重力的有利影响(即假定滑动区内土体重度 $\\gamma = 0$)</span></li></ul>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>地基滑裂面三大分区</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\"><strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">I 区(主动朗肯区)</span></strong>:</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">位于基底正下方, 呈等腰直角三角形</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">底角夹角为 $45^\\circ + \\frac{\\varphi}{2}$, 处于单轴被动受压主动侧推状态</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\"><strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">II 区(普朗特过渡区 / 辐射剪切区)</span></strong>:</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">位于主动区两侧, 滑裂面曲线方程为对数螺旋线</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">对数螺线极点位于基础底面外角点, 极径方程 $r = r_0 e^{\\theta \\tan\\varphi}$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\"><strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">III 区(被动朗肯区)</span></strong>:</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">位于辐射过渡区外侧延伸至地表面, 呈等腰直角三角形</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">滑裂面与水平地面夹角为 $45^\\circ - \\frac{\\varphi}{2}$, 处于被动侧压受推隆起状态</span></li></ul>"
            },
            {
              "id": "t-08-3-2",
              "title": "8.3.2 基础下形成刚性核时地基的极限承载力——太沙基公式",
              "importance": 2,
              "contentHtml": "<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">太沙基理论的基本假定与突破</h4>\n<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\">太沙基(K. Terzaghi, 1943)克服了普朗特假定的局限性，与普朗特假定相比：</p>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\"><strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">异</span></strong>:</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">考虑基础底面的粗糙摩擦</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">考虑持力层土体自重的影响</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\"><strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">同</span></strong>:</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">基础底面为地表面，用 $q = \\gamma_m d$, 作为均布荷载代替基础底面以上的土体</span></li></ul>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>太沙基四大假定</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">1.</span></span><span class=\"flex-1 min-w-0\">浅基底即地表：基础底面为地表面，用 $q = \\gamma_m d$, 作为均布荷载代替基础底面以上的土体</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">2.</span></span><span class=\"flex-1 min-w-0\">基底粗糙: 基础底面与地基土之间存在极大的黏结与摩擦阻力, 阻止基底下土体产生侧向挤出移动</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">3.</span></span><span class=\"flex-1 min-w-0\"><strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">刚性核(弹性核)</span></strong>: 在基底正下方形成一个随基础一同下沉的等腰三角形死土楔块, 称为“刚性核”, 该区域土体处于固结弹性状态不发生剪切破坏</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">4.</span></span><span class=\"flex-1 min-w-0\">平面应变: ①适用于长宽比 $l/b \\ge 5$ 的条形浅基础；②基础的埋深 $d \\le b$</span></li></ul>\n<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">太沙基滑裂面三大受力分区</h4>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">1.</span></span><span class=\"flex-1 min-w-0\"><strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">I 区(刚性核区)</span></strong>:</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">紧贴基底下方的三角形楔块, 底边角为内摩擦角 $\\varphi$</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">随基础向下运动挤压两侧土体</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">2.</span></span><span class=\"flex-1 min-w-0\"><strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">II 区(对数螺旋线过渡区)</span></strong>:</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">滑动边界是以基础边缘底角为极点的对数螺旋线</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">3.</span></span><span class=\"flex-1 min-w-0\"><strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">III 区(朗肯被动极限平衡区)</span></strong>:</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">滑裂线与水平地面呈 $45^\\circ - \\frac{\\varphi}{2}$ 夹角, 向上推挤隆起</span></li></ul>\n<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">太沙基极限承载力公式(条形浅基础)（重点）</h4>\n<div class=\"my-2.5 px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800/60 overflow-x-auto text-center text-sm\">$$p_u = \\frac{1}{2} \\gamma b N_\\gamma + c N_c + q N_q$$</div>\n<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\">（式中 $q = \\gamma_m d$ 为基底标高处两侧等效超载）</p>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>公式三项物理意义解析</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">1.</span></span><span class=\"flex-1 min-w-0\">第一项 $\\frac{1}{2} \\gamma b N_\\gamma$:</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">表征<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">基底下持力层土体自身有效重力</span></strong>对极限承载力的贡献</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">与基础宽度 $b$ 成正比; 承载力系数 $N_\\gamma$ 仅与土体内摩擦角 $\\varphi$ 有关; 当 $\\varphi = 0$ 时 $N_\\gamma = 0$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">2.</span></span><span class=\"flex-1 min-w-0\">第二项 $c N_c$:</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">表征<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">基底下土体黏聚力 $c$</span></strong> 对极限承载力的贡献</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">承载力系数 $N_c$ 仅是内摩擦角 $\\varphi$ 的函数; 当 $\\varphi = 0$ 时 $N_c = 5.71$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">3.</span></span><span class=\"flex-1 min-w-0\">第三项 $q N_q$:</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">表征<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">基底两侧上覆土埋深荷载 $q$</span></strong> 对极限承载力的约束贡献</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">承载力系数 $N_q$ 仅是内摩擦角 $\\varphi$ 的函数; 当 $\\varphi = 0$ 时 $N_q = 1.0$</span></li></ul>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>安全系数</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">用太沙基极限承载力公式计算地基承载力，安全系数一般取 $3$</span></li></ul>\n<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">基础形状修正公式(经验公式)</h4>\n<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\">由于三维边界约束效应, 方形和圆形基础的滑裂面与条形基础存在差异, 太沙基给出了实用修正公式:</p>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">1.</span></span><span class=\"flex-1 min-w-0\">方形基础(边长为 $b$):&lt;br&gt;$$p_u = 0.4 \\gamma b N_\\gamma + 1.2 c N_c + q N_q$$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">2.</span></span><span class=\"flex-1 min-w-0\">圆形基础(半径为 $R$, 直径 $b = 2R$):&lt;br&gt;$$p_u = 0.6 \\gamma R N_\\gamma + 1.2 c N_c + q N_q = 0.3 \\gamma b N_\\gamma + 1.2 c N_c + q N_q$$</span></li></ul>\n<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">局部剪切破坏时的参数折减计算（非考点）</h4>\n<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\">太沙基指出: 上述标准公式仅适用于密实土整体剪切破坏工况; 当地基为软弱松散土发生局部剪切破坏时, 必须先将土的抗剪强度指标进行折减后再查表代入公式计算:</p>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">内摩擦角折减: $\\tan\\varphi' = \\frac{2}{3} \\tan\\varphi$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">黏聚力折减: $c' = \\frac{2}{3} c$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">计算方法: 依据折减后的 $\\varphi'$ 重新查取承载力系数 $N'_\\gamma, N'_c, N'_q$, 连同 $c'$ 代入公式求得局部剪切破坏时的极限承载力</span></li></ul>"
            },
            {
              "id": "t-08-3-3",
              "title": "8.3.3 考虑基底以上土体抗剪强度时地基的极限承载力——梅耶霍夫公式",
              "importance": 1,
              "contentHtml": "<div class=\"my-2 px-3 py-2 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-dashed border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs flex items-center gap-2\"><span>📌</span><span><strong>待补充笔记（原书 P.317）</strong></span></div>"
            },
            {
              "id": "t-08-3-4",
              "title": "8.3.4 汉森极限承载力公式",
              "importance": 2,
              "contentHtml": "<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">汉森(Hansen)通用极限承载力公式简介（非考点）</h4>\n<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\">丹麦学者汉森(J. Brinch Hansen, 1970)在普朗特和太沙基理论的基础上进一步推广, 建立了能够综合考虑倾斜荷载、深基础效应及地面倾斜的通用极限承载力公式</p>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>汉森公式通用结构表达式</h5>\n<div class=\"my-2.5 px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800/60 overflow-x-auto text-center text-sm\">$$p_u = \\frac{1}{2} \\gamma b N_\\gamma \\cdot i_\\gamma s_\\gamma d_\\gamma + q N_q \\cdot i_q s_q d_q + c N_c \\cdot i_c s_c d_c$$</div>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>修正系数物理涵义</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">$N_\\gamma, N_q, N_c$: 标准地基承载力系数, 仅与土体内摩擦角 $\\varphi$ 有关</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">$i_\\gamma, i_q, i_c$: 荷载倾斜系数, 考虑偏心斜向荷载产生的水平推力减损承载力</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">$s_\\gamma, s_q, s_c$: 基础平面形状系数, 考虑条形、矩形、方形、圆形基础的立体空间约束效应</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">$d_\\gamma, d_q, d_c$: 基础埋置深度系数, 考虑深埋基础两侧土体提供的侧向抗剪阻力</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">考点准则: 汉森公式是公路桥涵、港口工程及铁路地基规范中复杂浅基础承载力计算的重要理论源泉</span></li></ul>"
            },
            {
              "id": "t-08-3-5",
              "title": "8.3.5 地基承载力机理和公式的普遍形式",
              "importance": 2,
              "contentHtml": "<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">补充：斯肯普顿(Skempton)极限承载力公式</h4>\n<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\">英国学者斯肯普顿针对饱和软黏土地基在<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">不排水快剪条件</span></strong>($\\varphi_u = 0$)下提出的半经验极限承载力公式</p>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>斯肯普顿公式适用条件与表达</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">适用土质: 饱和软黏土、超软弱土层, 内摩擦角 $\\varphi = 0$, 依靠不排水抗剪强度 $c_u$ 承担荷载</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">条形基础公式: $P_u = c_u N_c + q = c_u N_c + \\gamma_m d$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">承载力系数 $N_c$ 的经验取值:</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">当埋深 $d = 0$ 时, $N_c = 5.14$</span></li><li class=\"pl-5 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">◦</span></span><span class=\"flex-1 min-w-0\">随基础埋深比 $d/b$ 增大而提高, 当 $d/b > 4.0$ 时达到上限饱和极限值 $N_c = 7.5$(条形) 或 $N_c = 9.0$(方/圆形)</span></li></ul>"
            }
          ],
          "flashcards": [
            {
              "id": "pro-fc-m8-3",
              "type": "formula",
              "typeLabel": "📐 必备公式",
              "q": "地基承载力四大荷载（Pcr, P1/4, P1/3, Pu）数值大小严格排序是什么？",
              "a": "大小严格排序：\n$$P_{cr} < P_{1/4} < P_{1/3} < P_u$$\n• $P_{cr}$: 临塑荷载（塑性区深度 $z_{max} = 0$）\n• $P_{1/4}$: 临界荷载（塑性区深度 $z_{max} = b/4$）\n• $P_{1/3}$: 临界荷载（塑性区深度 $z_{max} = b/3$）\n• $P_u$: 整体破坏极限承载力。",
              "trap": "四大荷载大小严格排序：Pcr < P1/4 < P1/3 < Pu！"
            },
            {
              "id": "pro-fc-m8-6",
              "type": "concept",
              "typeLabel": "🧠 知识导图",
              "q": "太沙基极限承载力理论相比普朗特理论，克服了哪两项基本假定的局限？",
              "a": "太沙基克服的两大局限：\n1. 考虑了基础底面的粗糙剪切摩擦阻力（克服普朗特光滑底面假定）；\n2. 考虑了滑裂面内土体自身的有效重力 $\\gamma$ 对承载力的有利贡献（克服普朗特土体无重假定）。",
              "trap": "太沙基考虑了基底粗糙摩擦与土体自重！"
            },
            {
              "id": "pro-fc-m8-8",
              "type": "formula",
              "typeLabel": "📐 必备公式",
              "q": "太沙基条形浅基础极限承载力公式 pu 的三项表达式是什么？各项分别由什么贡献？",
              "a": "1. 公式：$$p_u = \\frac{1}{2} \\gamma b N_\\gamma + c N_c + q N_q \\quad (q = \\gamma_m d)$$\n2. 三项贡献来源：\n• $\\frac{1}{2}\\gamma b N_\\gamma$: 持力层土体【自身重度】贡献（与宽度 $b$ 成正比）\n• $c N_c$: 土体【黏聚力】贡献\n• $q N_q$: 两侧上覆埋深【超载】贡献。",
              "trap": "第一项正比于宽度 b；第二项是黏聚力；第三项是埋深超载。"
            },
            {
              "id": "pro-fc-m8-9",
              "type": "formula",
              "typeLabel": "📐 必备公式",
              "q": "太沙基极限承载力公式计算安全系数通常取多少？当内摩擦角 φ=0 时承载力系数 Nγ 是多少？",
              "a": "• 安全系数：通常取 $$K = 3.0$$\n• 当 $\\varphi = 0$ 时：承载力系数 $$N_\\gamma = 0, \\quad N_c = 5.71, \\quad N_q = 1.0$$",
              "trap": "φ=0 时第一项重度贡献 Nγ=0！安全系数取 3。"
            },
            {
              "id": "pro-fc-m8-11",
              "type": "concept",
              "typeLabel": "🧠 知识导图",
              "q": "汉森（Hansen）通用极限承载力公式引入了哪三大修正系数族？",
              "a": "汉森公式三大修正系数族：\n1. 荷载倾斜系数 $i$（考虑水平推力减损垂直承载力）\n2. 基础平面形状系数 $s$（考虑三维空间约束）\n3. 基础埋置深度系数 $d$（考虑深埋两侧土剪切摩阻）。",
              "trap": "汉森公式通用考虑了倾斜力 i、基础形状 s 与埋深 d！"
            }
          ]
        },
        {
          "id": "sec-08-4",
          "title": "8.4 地基的容许承载力",
          "topics": [
            {
              "id": "t-08-4-1",
              "title": "8.4.1 地基容许承载力的概念",
              "importance": 1,
              "contentHtml": "<div class=\"my-2 px-3 py-2 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-dashed border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs flex items-center gap-2\"><span>📌</span><span><strong>待补充笔记（原书 P.323）</strong></span></div>"
            },
            {
              "id": "t-08-4-2",
              "title": "8.4.2 按控制地基中极限平衡区(塑性区)发展范围的方法确定地基的容许承载力",
              "importance": 2,
              "contentHtml": "<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">临塑荷载、临界荷载与极限荷载的对比与应用</h4>\n<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\">地基承载力设计值可以通过以下几种不同的荷载值来确定：</p>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>临塑荷载($P_{cr}$)</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">定义: 地基中塑性变形区最大开展深度 $z_{max} = 0$ 时的基底压力, 即塑性区<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">即将出现而尚未出现</span></strong>的临界极限状态</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">应用: ①要求极高、绝不允许地基出现任何塑性变形的精密工程设计；②一般现场载荷试验也用这个</span></li></ul>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>临界荷载($P_{1/4}$ 与 $P_{1/3}$)</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">定义: 允许地基内部塑性变形区开展达到某一<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">安全限制深度</span></strong>时的基底压力</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">$P_{1/4}$: 塑性区最大开展深度控制在 $z_{max} = \\frac{b}{4}$ 时的荷载</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">$P_{1/3}$: 塑性区最大开展深度控制在 $z_{max} = \\frac{b}{3}$ 时的荷载</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">应用: 我国现行《建筑地基基础设计规范》确定地基承载力特征值 $f_a$ 的理论基础严格基于 <strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">$P_{1/4}$ 临界荷载</span></strong></span></li></ul>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>极限荷载($P_u$)</h5>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">定义: 地基达到整体剪切完全破坏、滑动面完全贯通时的最大承载极限压力</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">与承载力特征值的关系: $f = \\frac{P_u}{F_s}$ ($F_s$ 为抗力安全系数, 常规工程一般取 $2 \\sim 3$)</span></li></ul>\n<h5 class=\"text-sm font-extrabold text-indigo-700 dark:text-indigo-300 mt-3 mb-1.5 flex items-center gap-1.5\"><span class=\"w-1.5 h-1.5 rounded-full bg-indigo-500\"></span>四大荷载数值大小严格排序规律</h5>\n<div class=\"my-2.5 px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800/60 overflow-x-auto text-center text-sm\">$$P_{cr} < P_{1/4} < P_{1/3} < P_u$$</div>\n<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">塑性区开展深度公式</h4>\n<div class=\"my-2.5 px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800/60 overflow-x-auto text-center text-sm\">$$P = \\frac{1}{2} \\gamma b N_\\gamma + \\gamma_m d N_q + c N_c$$</div>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">$N_\\gamma, N_q, N_c$ 对于 $P_{cr}, P_{1/4}, P_{1/3}$ 查表取不同的值</span></li></ul>"
            },
            {
              "id": "t-08-4-3",
              "title": "8.4.3 按《建筑地基基础设计规范》(GB 50007—2011)确定地基承载力",
              "importance": 2,
              "contentHtml": "<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\">我国规范基于塑性区最大深度 $z_{max} = \\frac{b}{4}$ 推导出的地基承载力特征值公式:</p>\n<div class=\"my-2.5 px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800/60 overflow-x-auto text-center text-sm\">$$f_a = M_b \\gamma b + M_d \\gamma_m d + M_c c_k$$</div>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">$M_b, M_d, M_c$: 承载力抗力系数, <strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">仅且唯一是土的标准内摩擦角 $\\varphi_k$ 的无量纲函数</span></strong></span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">$\\gamma$: 基础底面以下地基持力层土的重度(水位以下取浮重度 $\\gamma'$)</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">$\\gamma_m$: 基础底面以上填土的加权平均重度</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">$b$: 基础底面宽度(大于 $6\\text{ m}$ 按 $6\\text{ m}$ 计算, 小于 $3\\text{ m}$ 按 $3\\text{ m}$ 计算)</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">$d$: 基础埋置深度</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">$c_k$: 基底以下持力层土的黏聚力标准值</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">考点准则: 提高地基承载力的有效途径是<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">增大基础宽度 $b$、加大埋置深度 $d$、降低地下水位</span></strong>(使 $\\gamma'$ 变为 $\\gamma$), 增加基础材料本身的刚度或强度对地基土承载力没有任何提高作用</span></li></ul>"
            }
          ],
          "flashcards": [
            {
              "id": "pro-fc-m8-12",
              "type": "concept",
              "typeLabel": "🧠 知识导图",
              "q": "地基临塑荷载 Pcr 与界限荷载 P1/4 的塑性区发展深度有何本质区别？",
              "a": "• 临塑荷载 $P_{cr}$：地基边缘塑性区开始出现，塑性展开最大深度 $$z_{max} = 0$$\n• 界限荷载 $P_{1/4}$：地基塑性展开最大深度达到基础宽度的四分之一，即 $$z_{max} = \\frac{b}{4}$$\n• 规范容许承载力通常以 $P_{1/4}$ 作为理论上限，具备充足安全储备。",
              "trap": "Pcr 对应 zmax=0；P1/4 对应 zmax=b/4，不能记混！"
            }
          ]
        }
      ]
    },
    {
      "id": "m9",
      "subjectId": "soil",
      "num": "09",
      "title": "第9章 土的动力特性",
      "tagline": "动荷载、动强度、饱和砂土与粉土振动液化机理及动应力-应变与阻尼特性",
      "weight": "抗震与液化专题 · 专业高频 ★★★★☆",
      "macroSummary": {
        "logic": "地震与动力荷载作用下土体呈现与静载截然不同的响应。本章沿【动荷载类型】→【冲击/周期/不规则荷载动强度】→【饱和松砂/粉土振动液化机理与判别】→【动模量与阻尼比】梳理框架（原书待补充章节已标注页码便于对照精读）。",
        "coreFormulas": [
          {
            "name": "振动液化有效应力条件",
            "math": "\\sigma' = \\sigma - u = 0 \\quad (u = u_0 + \\Delta u \\ge \\sigma)"
          }
        ],
        "mindmapTree": [
          {
            "node": "9.1 动荷载",
            "children": [
              "9.1 动荷载"
            ]
          },
          {
            "node": "9.2 土的动强度",
            "children": [
              "9.2.1 冲击荷载作用下土的动强度",
              "9.2.2 周期荷载作用下土的动强度",
              "9.2.3 不规则荷载作用下土的动强度"
            ]
          },
          {
            "node": "9.3 土的振动液化",
            "children": [
              "9.3.1 液化的基本概念",
              "9.3.2 振动孔隙水压力的发展",
              "9.3.3 影响土液化的主要因素",
              "9.3.4 土体单元的液化可能性判别"
            ]
          },
          {
            "node": "9.4 土的动应力-应变关系和阻尼特性",
            "children": [
              "9.4.1 土的动应力-应变关系",
              "9.4.2 土的阻尼特性"
            ]
          }
        ]
      },
      "traps": [
        "【极易错】振动液化的本质是地震/循环荷载下超静孔隙水压力急剧上升，导致有效应力 σ' = σ - u 降为 0，土体丧失抗剪强度！"
      ],
      "flashcards": [
        {
          "id": "pro-fc-m9-1",
          "type": "concept",
          "typeLabel": "🧠 核心机理",
          "q": "【振动液化】饱和松砂与粉土在地震作用下发生液化的核心物理机理是什么？",
          "a": "在地震等循环动荷载作用下，饱和松砂或粉土来不及排水，土中超静孔隙水压力急剧上升；当孔隙水压力等于总应力时，有效应力 σ' = σ - u 降为 0，土体抗剪强度完全丧失，呈现液态流动状态。",
          "trap": "黏性土因颗粒间有黏聚力且孔压增长机制不同，一般不发生砂土型液化；最易液化的是饱和松散细砂与粉土。"
        }
      ],
      "sections": [
        {
          "id": "sec-09-1",
          "title": "9.1 动荷载",
          "topics": [
            {
              "id": "t-09-1-0",
              "title": "9.1 动荷载",
              "importance": 2,
              "contentHtml": "<div class=\"my-2 px-3 py-2 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-dashed border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs flex items-center gap-2\"><span>📌</span><span><strong>待补充笔记（原书 P.333）</strong></span></div>"
            }
          ],
          "flashcards": [
            {
              "id": "pro-fc-m9-1",
              "type": "concept",
              "typeLabel": "🧠 核心机理",
              "q": "【振动液化】饱和松砂与粉土在地震作用下发生液化的核心物理机理是什么？",
              "a": "在地震等循环动荷载作用下，饱和松砂或粉土来不及排水，土中超静孔隙水压力急剧上升；当孔隙水压力等于总应力时，有效应力 σ' = σ - u 降为 0，土体抗剪强度完全丧失，呈现液态流动状态。",
              "trap": "黏性土因颗粒间有黏聚力且孔压增长机制不同，一般不发生砂土型液化；最易液化的是饱和松散细砂与粉土。"
            }
          ]
        },
        {
          "id": "sec-09-2",
          "title": "9.2 土的动强度",
          "topics": [
            {
              "id": "t-09-2-1",
              "title": "9.2.1 冲击荷载作用下土的动强度",
              "importance": 1,
              "contentHtml": "<div class=\"my-2 px-3 py-2 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-dashed border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs flex items-center gap-2\"><span>📌</span><span><strong>待补充笔记（原书 P.336）</strong></span></div>"
            },
            {
              "id": "t-09-2-2",
              "title": "9.2.2 周期荷载作用下土的动强度",
              "importance": 1,
              "contentHtml": "<div class=\"my-2 px-3 py-2 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-dashed border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs flex items-center gap-2\"><span>📌</span><span><strong>待补充笔记（原书 P.338）</strong></span></div>"
            },
            {
              "id": "t-09-2-3",
              "title": "9.2.3 不规则荷载作用下土的动强度",
              "importance": 1,
              "contentHtml": "<div class=\"my-2 px-3 py-2 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-dashed border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs flex items-center gap-2\"><span>📌</span><span><strong>待补充笔记（原书 P.343）</strong></span></div>"
            }
          ],
          "flashcards": []
        },
        {
          "id": "sec-09-3",
          "title": "9.3 土的振动液化",
          "topics": [
            {
              "id": "t-09-3-1",
              "title": "9.3.1 液化的基本概念",
              "importance": 2,
              "contentHtml": "<h4 class=\"text-base font-bold text-slate-800 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2 border-l-3 border-indigo-500 pl-2.5\">可液化土</h4>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">饱和松砂与粉土，在地震作用下，土中超静孔隙水压力急剧上升，土中有效应力变为 $0$，土体丧失抗剪强度呈现液态流动状态（参见 <span class=\"inline-flex items-center px-1.5 py-0.5 rounded bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 text-xs font-semibold\">📎 第1章 土的物理性质和工程分类 · 可液化土</span>）</span></li></ul>"
            },
            {
              "id": "t-09-3-2",
              "title": "9.3.2 振动孔隙水压力的发展",
              "importance": 1,
              "contentHtml": "<div class=\"my-2 px-3 py-2 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-dashed border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs flex items-center gap-2\"><span>📌</span><span><strong>待补充笔记（原书 P.346）</strong></span></div>"
            },
            {
              "id": "t-09-3-3",
              "title": "9.3.3 影响土液化的主要因素",
              "importance": 1,
              "contentHtml": "<div class=\"my-2 px-3 py-2 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-dashed border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs flex items-center gap-2\"><span>📌</span><span><strong>待补充笔记（原书 P.347）</strong></span></div>"
            },
            {
              "id": "t-09-3-4",
              "title": "9.3.4 土体单元的液化可能性判别",
              "importance": 1,
              "contentHtml": "<div class=\"my-2 px-3 py-2 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-dashed border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs flex items-center gap-2\"><span>📌</span><span><strong>待补充笔记（原书 P.348）</strong></span></div>"
            }
          ],
          "flashcards": []
        },
        {
          "id": "sec-09-4",
          "title": "9.4 土的动应力-应变关系和阻尼特性",
          "topics": [
            {
              "id": "t-09-4-1",
              "title": "9.4.1 土的动应力-应变关系",
              "importance": 1,
              "contentHtml": "<div class=\"my-2 px-3 py-2 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-dashed border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs flex items-center gap-2\"><span>📌</span><span><strong>待补充笔记（原书 P.349）</strong></span></div>"
            },
            {
              "id": "t-09-4-2",
              "title": "9.4.2 土的阻尼特性",
              "importance": 1,
              "contentHtml": "<div class=\"my-2 px-3 py-2 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-dashed border-amber-300 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs flex items-center gap-2\"><span>📌</span><span><strong>待补充笔记（原书 P.352）</strong></span></div>"
            }
          ],
          "flashcards": []
        }
      ]
    },
    {
      "id": "m10",
      "subjectId": "soil",
      "num": "10",
      "title": "第10章 特殊土（特殊性岩土工程特性）",
      "tagline": "软土、湿陷性黄土、膨胀土、红黏土、盐渍土、冻土与可液化土全解析",
      "weight": "专业知识高频 · 必背专题 ★★★★★",
      "macroSummary": {
        "logic": "我国地域广袤，特殊性岩土在注册岩土专业知识与案例题中占比极高。本章系统归纳【软土】【湿陷性黄土】【膨胀土】【红黏土】【盐渍土与冻土】【可液化土】的成因判别指标、核心工程病害与地基处理对策。",
        "coreFormulas": [
          {
            "name": "黄土湿陷系数判据",
            "math": "\\delta_s = \\frac{h_p - h'_p}{h_0} \\ge 0.015 \\quad (\\ge 0.015 \\text{ 属于湿陷性黄土})"
          },
          {
            "name": "黄土湿陷系数判别",
            "math": "\\delta_s = \\frac{h_p - h'_p}{h_0} \\ge 0.015"
          },
          {
            "name": "冻土冻胀率",
            "math": "\\eta = \\frac{h_2 - h_1}{h_1} \\times 100\\%"
          }
        ],
        "mindmapTree": [
          {
            "node": "10.1 软土",
            "children": [
              "软土"
            ]
          },
          {
            "node": "10.2 湿陷性黄土",
            "children": [
              "湿陷性黄土"
            ]
          },
          {
            "node": "10.3 膨胀土",
            "children": [
              "膨胀土"
            ]
          },
          {
            "node": "10.4 红黏土",
            "children": [
              "红黏土"
            ]
          },
          {
            "node": "10.5 盐渍土与冻土",
            "children": [
              "盐渍土与冻土"
            ]
          },
          {
            "node": "10.6 可液化土",
            "children": [
              "可液化土"
            ]
          }
        ]
      },
      "traps": [
        "【极易错】湿陷性黄土判别标准：湿陷系数 δs ≥ 0.015；膨胀土判别标准：自由膨胀率 δef ≥ 40%；软土判别：e ≥ 1.0 且 w > wL！",
        "【极易错】盐渍土的盐胀主要由硫酸盐（如硫酸钠 Na2SO4 吸水结晶成芒硝）引起；红黏土呈“上硬下软”且失水收缩显著！"
      ],
      "flashcards": [
        {
          "id": "pro-fc-m10-1",
          "type": "formula",
          "typeLabel": "📐 必备公式",
          "q": "软土（淤泥与淤泥质土）的工程判定标准是什么？淤泥与淤泥质土如何区分？",
          "a": "1. 软土两项同时满足判据：\n• 天然孔隙比 $$e \\ge 1.0$$\n• 天然含水量 $$w > w_L$$ (大于液限)\n2. 亚类划分：\n• 淤泥：$$e \\ge 1.5$$\n• 淤泥质土：$$1.0 \\le e < 1.5$$",
          "trap": "必须同时满足 e≥1.0 且 w>wL！"
        },
        {
          "id": "pro-fc-m10-2",
          "type": "formula",
          "typeLabel": "📐 必备公式",
          "q": "欠固结土（UC土）的 OCR 是多少？在工程受力上有何严重危害？",
          "a": "1. 判据：$$OCR < 1$$\n2. 工程危害：近期沉积的冲填土或欠固结软土，自重下孔隙水尚未完全排出，【即使地表面不加任何建筑物荷载，土体在自重下仍会发生持续长期的地面沉降】！",
          "trap": "欠固结土 OCR < 1 即使不建房也会持续自重下沉！"
        },
        {
          "id": "pro-fc-m10-3",
          "type": "concept",
          "typeLabel": "🧠 知识导图",
          "q": "快速施工饱和软土地基与长期运行透水砂土地基，分别应选用哪种剪切试验指标？",
          "a": "• 快速施工、渗透差饱和软土地基：选用【快剪 (Q) 或 UU 试验指标】（总应力内摩擦角 $\\varphi_u \\approx 0$）；\n• 正常运行期、透水良好地基：选用【慢剪 (S) 或 CD 试验指标】（有效应力指标 $c', \\varphi'$）。",
          "trap": "快施工选 UU/快剪；长期运行选 CD/慢剪。"
        },
        {
          "id": "pro-fc-m10-4",
          "type": "concept",
          "typeLabel": "🧠 知识导图",
          "q": "湿陷性黄土在未浸水干燥状态下具高强度的原因是什么？浸水后为什么瞬间坍塌？",
          "a": "• 未浸水时：大孔隙间含有可溶盐和碳酸钙胶结物，具备较高的刚性“假强度”；\n• 浸水受潮后：水分快速溶解盐类胶结、软化结合水膜，骨架失去黏结支撑，在外力或自重下瞬间坍塌崩解！",
          "trap": "湿陷的本质是水溶解盐类胶结物破坏大孔隙结构！"
        },
        {
          "id": "pro-fc-m10-5",
          "type": "formula",
          "typeLabel": "📐 必备公式",
          "q": "黄土湿陷系数 δs 的计算公式是什么？湿陷性黄土的判别临界值是多少？",
          "a": "1. 公式：$$\\delta_s = \\frac{h_p - h'_p}{h_0}$$\n2. 判别临界值：\n• $\\delta_s \\ge 0.015$：定名为【湿陷性黄土】\n• $\\delta_s < 0.015$：定名为非湿陷性黄土。",
          "trap": "湿陷系数临界判定值是 0.015！"
        },
        {
          "id": "pro-fc-m10-6",
          "type": "formula",
          "typeLabel": "📐 必备公式",
          "q": "膨胀土富含什么黏土矿物？判定膨胀土的自由膨胀率 δef 指标是多少？",
          "a": "• 核心黏土矿物：富含【蒙脱石】强亲水矿物；\n• 判别指标：自由膨胀率 $$\\delta_{ef} \\ge 40\\%$$。",
          "trap": "自由膨胀率 ≥ 40% 是判定膨胀土的关键界限。"
        },
        {
          "id": "pro-fc-m10-7",
          "type": "trap",
          "typeLabel": "⚠️ 易错雷区",
          "q": "【避坑题眼】红黏土具有怎样的特殊物理力学状态？是上硬下软还是上软下硬？",
          "a": "【反常物理特性】：\n红黏土具有高孔隙比、高含水量、高塑性（$I_p > 20$），但天然强度极高、压缩性极低；\n剖面上表现为独特的【上硬下软】特征（表层裂隙发育坚硬，下部接近基岩处含水量极高呈软塑可塑）。",
          "trap": "红黏土是上硬下软，且高含水量却具高强度低压缩性！"
        },
        {
          "id": "pro-fc-m10-8",
          "type": "trap",
          "typeLabel": "⚠️ 易错雷区",
          "q": "【避坑题眼】盐渍土产生强烈盐胀是因为什么化学盐在低温下结晶？强夯法为什么严禁用于饱和软黏土？",
          "a": "1. 盐胀原因：【硫酸盐】在低温环境下与水结合结晶析出（芒硝），体积急剧膨胀破坏路基。\n2. 强夯法禁忌：高地下水位饱和软黏土透水差，强夯巨大冲击能无法排水，会震碎骨架使强度尽失，夯成弹簧状【橡皮土】！",
          "trap": "硫酸盐低温结晶盐胀；饱和软黏土强夯会变成橡皮土。"
        }
      ],
      "sections": [
        {
          "id": "sec-10-1",
          "title": "10.1 软土",
          "topics": [
            {
              "id": "t-10-1-1",
              "title": "软土",
              "importance": 3,
              "contentHtml": "<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\">在静水或微弱水流环境中沉积形成的滨海相、泻湖相、三角洲相软弱细粒土</p>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">物理判定指标: 天然孔隙比 $e \\ge 1.0$, 且天然含水率 $w > w_L$(大于液限)</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">细分亚类: 淤泥($e \\ge 1.5$), 淤泥质土($1.0 \\le e < 1.5$)</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">六大不良工程特性:</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">高含水量</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">高压缩性</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">承载力低</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">透水性小</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">具有触变性和流变性（高灵敏度、显著流变性、地震下易震陷）</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">抗剪强度低</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">地基设计措施:</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">轻基浅埋</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">减小地基压力</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">侧向约束地基土（在四周打板桩基础）</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">设置反压护道</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">如软土层 $< 2\\text{ m}$，换土法</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">地基处理方案:</span></li><li class=\"pl-12 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">排水固结法(堆载预压、塑料排水带、真空预压)</span></li><li class=\"pl-12 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">深层水泥搅拌桩复合地基</span></li><li class=\"pl-12 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">强夯置换法</span></li></ul>"
            }
          ],
          "flashcards": [
            {
              "id": "pro-fc-m10-1",
              "type": "formula",
              "typeLabel": "📐 必备公式",
              "q": "软土（淤泥与淤泥质土）的工程判定标准是什么？淤泥与淤泥质土如何区分？",
              "a": "1. 软土两项同时满足判据：\n• 天然孔隙比 $$e \\ge 1.0$$\n• 天然含水量 $$w > w_L$$ (大于液限)\n2. 亚类划分：\n• 淤泥：$$e \\ge 1.5$$\n• 淤泥质土：$$1.0 \\le e < 1.5$$",
              "trap": "必须同时满足 e≥1.0 且 w>wL！"
            },
            {
              "id": "pro-fc-m10-2",
              "type": "formula",
              "typeLabel": "📐 必备公式",
              "q": "欠固结土（UC土）的 OCR 是多少？在工程受力上有何严重危害？",
              "a": "1. 判据：$$OCR < 1$$\n2. 工程危害：近期沉积的冲填土或欠固结软土，自重下孔隙水尚未完全排出，【即使地表面不加任何建筑物荷载，土体在自重下仍会发生持续长期的地面沉降】！",
              "trap": "欠固结土 OCR < 1 即使不建房也会持续自重下沉！"
            },
            {
              "id": "pro-fc-m10-3",
              "type": "concept",
              "typeLabel": "🧠 知识导图",
              "q": "快速施工饱和软土地基与长期运行透水砂土地基，分别应选用哪种剪切试验指标？",
              "a": "• 快速施工、渗透差饱和软土地基：选用【快剪 (Q) 或 UU 试验指标】（总应力内摩擦角 $\\varphi_u \\approx 0$）；\n• 正常运行期、透水良好地基：选用【慢剪 (S) 或 CD 试验指标】（有效应力指标 $c', \\varphi'$）。",
              "trap": "快施工选 UU/快剪；长期运行选 CD/慢剪。"
            }
          ]
        },
        {
          "id": "sec-10-2",
          "title": "10.2 湿陷性黄土",
          "topics": [
            {
              "id": "t-10-2-1",
              "title": "湿陷性黄土",
              "importance": 3,
              "contentHtml": "<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\">干旱或半干旱气候环境下第四纪沉积形成的大孔隙、弱胶结的特殊黄色粉质土</p>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">确定方法:</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">现场浸水载荷试验</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">室内压缩试验</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">湿陷性机理与判别标准:</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">粒度成分:</span></li><li class=\"pl-12 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">以<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">粉粒</span></strong>(粒径 $0.075 \\sim 0.005\\text{ mm}$)为主, 占总质量 $55\\%$ 以上</span></li><li class=\"pl-12 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">其次为砂粒、黏粒</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">结构特征: 肉眼可见大孔隙, 竖向节理发育, 含有可溶盐与碳酸钙胶结物</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">湿陷机理: 在未浸水干燥状态下由于盐类胶结具较高假强度; 一旦浸水受潮, 水分子溶解盐类胶结、软化结合水膜, 骨架瞬间失稳坍塌崩解</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">湿陷系数($\\delta_s$):&lt;br&gt;$$\\delta_s = \\frac{h_p - h'_{p}}{h_0}$$</span></li><li class=\"pl-12 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">$\\delta_s \\ge 0.015$: 定名为<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">湿陷性黄土</span></strong></span></li><li class=\"pl-12 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">$\\delta_s < 0.015$: 定名为非湿陷性黄土</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">处理方法:</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">物理、化学方法，提高强度，降低孔隙度，加强内部联结</span></li><li class=\"pl-12 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">强夯法、挤密法</span></li><li class=\"pl-12 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">防排水（排除地表水和地下水）</span></li><li class=\"pl-12 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">换填（厚度不大，1~3米）</span></li><li class=\"pl-12 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">预浸水</span></li><li class=\"pl-12 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">深层浸水</span></li><li class=\"pl-12 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">注浆</span></li></ul>"
            }
          ],
          "flashcards": [
            {
              "id": "pro-fc-m10-4",
              "type": "concept",
              "typeLabel": "🧠 知识导图",
              "q": "湿陷性黄土在未浸水干燥状态下具高强度的原因是什么？浸水后为什么瞬间坍塌？",
              "a": "• 未浸水时：大孔隙间含有可溶盐和碳酸钙胶结物，具备较高的刚性“假强度”；\n• 浸水受潮后：水分快速溶解盐类胶结、软化结合水膜，骨架失去黏结支撑，在外力或自重下瞬间坍塌崩解！",
              "trap": "湿陷的本质是水溶解盐类胶结物破坏大孔隙结构！"
            },
            {
              "id": "pro-fc-m10-5",
              "type": "formula",
              "typeLabel": "📐 必备公式",
              "q": "黄土湿陷系数 δs 的计算公式是什么？湿陷性黄土的判别临界值是多少？",
              "a": "1. 公式：$$\\delta_s = \\frac{h_p - h'_p}{h_0}$$\n2. 判别临界值：\n• $\\delta_s \\ge 0.015$：定名为【湿陷性黄土】\n• $\\delta_s < 0.015$：定名为非湿陷性黄土。",
              "trap": "湿陷系数临界判定值是 0.015！"
            }
          ]
        },
        {
          "id": "sec-10-3",
          "title": "10.3 膨胀土",
          "topics": [
            {
              "id": "t-10-3-1",
              "title": "膨胀土",
              "importance": 3,
              "contentHtml": "<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\">富含强亲水性黏土矿物晶体, 具有显著<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">吸水膨胀</span></strong>和<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">失水干缩</span></strong>变形特性的高塑性黏土</p>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">矿物成分: 富含<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">蒙脱石</span></strong>等膨胀性黏土矿物</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">判别指标:</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">自由膨胀率 $\\delta_{ef} \\ge 40\\%$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">治理准则:</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">地表防渗、排水</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">适当加大基础荷载与地基深度</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">提高建筑物的刚度并设置沉降缝</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">换填</span></li></ul>"
            }
          ],
          "flashcards": [
            {
              "id": "pro-fc-m10-6",
              "type": "formula",
              "typeLabel": "📐 必备公式",
              "q": "膨胀土富含什么黏土矿物？判定膨胀土的自由膨胀率 δef 指标是多少？",
              "a": "• 核心黏土矿物：富含【蒙脱石】强亲水矿物；\n• 判别指标：自由膨胀率 $$\\delta_{ef} \\ge 40\\%$$。",
              "trap": "自由膨胀率 ≥ 40% 是判定膨胀土的关键界限。"
            }
          ]
        },
        {
          "id": "sec-10-4",
          "title": "10.4 红黏土",
          "topics": [
            {
              "id": "t-10-4-1",
              "title": "红黏土",
              "importance": 3,
              "contentHtml": "<p class=\"my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">碳酸盐岩系</span></strong>(石灰岩、白云岩)在上覆高温湿润气候下经<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">红土化</span></strong>作用形成的高塑性黏土</p>\n<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">原生红黏土：液限大于 $50\\%$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">次生红黏土：液限大于 $45\\%$</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">物理力学特征:</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">低密度，高天然孔隙比</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">高天然含水率</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">高塑性指数($I_p > 20$)</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">强度高，压缩性低（上硬下软）</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">一般处于坚硬或硬可塑状态（表层）</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">湿陷性弱</span></li><li class=\"pl-12 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">浸水膨胀量很小</span></li><li class=\"pl-12 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">失水收缩很大</span></li></ul>"
            }
          ],
          "flashcards": [
            {
              "id": "pro-fc-m10-7",
              "type": "trap",
              "typeLabel": "⚠️ 易错雷区",
              "q": "【避坑题眼】红黏土具有怎样的特殊物理力学状态？是上硬下软还是上软下硬？",
              "a": "【反常物理特性】：\n红黏土具有高孔隙比、高含水量、高塑性（$I_p > 20$），但天然强度极高、压缩性极低；\n剖面上表现为独特的【上硬下软】特征（表层裂隙发育坚硬，下部接近基岩处含水量极高呈软塑可塑）。",
              "trap": "红黏土是上硬下软，且高含水量却具高强度低压缩性！"
            }
          ]
        },
        {
          "id": "sec-10-5",
          "title": "10.5 盐渍土与冻土",
          "topics": [
            {
              "id": "t-10-5-1",
              "title": "盐渍土与冻土",
              "importance": 3,
              "contentHtml": "<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">1.</span></span><span class=\"flex-1 min-w-0\">盐渍土:</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">易溶盐含量大于 $0.3\\%$ 的土</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">工程病害:</span></li><li class=\"pl-12 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">溶陷性(遇水盐分溶解下沉)</span></li><li class=\"pl-12 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">盐胀性(<strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">硫酸盐</span></strong>低温结晶膨胀，$\\text{Na}_2\\text{SO}_4 + \\text{H}_2\\text{O} \\to$ 芒硝)</span></li><li class=\"pl-12 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">强化学腐蚀性</span></li><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"font-mono font-bold text-indigo-600 dark:text-indigo-400 mr-1.5\">2.</span></span><span class=\"flex-1 min-w-0\">冻土:</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">含有冰晶的土体</span></li><li class=\"pl-12 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\"><strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">多年冻土</span></strong>：冻结时间 $\\ge 3$ 年</span></li><li class=\"pl-12 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">连续多年冻土：多年冻土层上下限之间没有局部融区</span></li><li class=\"pl-12 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">不连续多年冻土：多年冻土层上下限之间有局部融区</span></li><li class=\"pl-12 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\"><strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">季节性冻土</span></strong>：冻结时间 $\\ge 1$ 个月</span></li><li class=\"pl-9 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">工程病害:</span></li><li class=\"pl-12 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\"><strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">冻胀</span></strong>：冬季水分向上迁移冻结引起土体膨胀</span></li><li class=\"pl-12 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">冻胀率 $\\eta = \\frac{h_2-h_1}{h_1} \\times 100\\%$</span></li><li class=\"pl-12 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">强冻胀土: $\\eta > 6\\%$</span></li><li class=\"pl-12 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">冻胀土: $3.5\\% < \\eta \\le 6\\%$</span></li><li class=\"pl-12 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">弱冻胀土: $2\\% < \\eta \\le 3.5\\%$</span></li><li class=\"pl-12 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">不冻胀土: $\\eta \\le 2\\%$</span></li><li class=\"pl-12 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\"><strong class=\"font-bold text-slate-900 dark:text-white\"><span class=\"cloze-target\">融沉</span></strong>：春季解冻地基融化承载力丧失引起</span></li><li class=\"pl-12 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">强度大为降低</span></li><li class=\"pl-12 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">压缩性急剧增大</span></li><li class=\"pl-12 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">▪</span></span><span class=\"flex-1 min-w-0\">分五档（I 不融沉 $\\to$ V 融陷）</span></li></ul>"
            }
          ],
          "flashcards": [
            {
              "id": "pro-fc-m10-8",
              "type": "trap",
              "typeLabel": "⚠️ 易错雷区",
              "q": "【避坑题眼】盐渍土产生强烈盐胀是因为什么化学盐在低温下结晶？强夯法为什么严禁用于饱和软黏土？",
              "a": "1. 盐胀原因：【硫酸盐】在低温环境下与水结合结晶析出（芒硝），体积急剧膨胀破坏路基。\n2. 强夯法禁忌：高地下水位饱和软黏土透水差，强夯巨大冲击能无法排水，会震碎骨架使强度尽失，夯成弹簧状【橡皮土】！",
              "trap": "硫酸盐低温结晶盐胀；饱和软黏土强夯会变成橡皮土。"
            }
          ]
        },
        {
          "id": "sec-10-6",
          "title": "10.6 可液化土",
          "topics": [
            {
              "id": "t-10-6-1",
              "title": "可液化土",
              "importance": 3,
              "contentHtml": "<ul class=\"space-y-1.5 my-2 text-slate-700 dark:text-slate-300 text-sm leading-relaxed\"><li class=\"pl-1 flex items-start\"><span class=\"shrink-0\"><span class=\"text-indigo-400 mr-1.5\">•</span></span><span class=\"flex-1 min-w-0\">饱和松砂与粉土，地震作用下土中有效应力变为 0（详见 <span class=\"inline-flex items-center px-1.5 py-0.5 rounded bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 text-xs font-semibold\">📎 第9章 土的动力特性 · 9.3.1 液化的基本概念</span>）</span></li></ul>"
            }
          ],
          "flashcards": []
        }
      ]
    }
  ],
  "comparisons": [
    {
      "id": "cmp-minerals",
      "title": "三大次生黏土矿物特性对比矩阵",
      "module": "m1",
      "badge": "必考对比 ★★★",
      "headers": [
        "矿物名称",
        "晶体晶层结构",
        "晶层间联结力",
        "比表面积",
        "亲水与胀缩性",
        "工程影响"
      ],
      "rows": [
        [
          "高岭石",
          "1:1 型 (一层硅片 + 一层铝片)",
          "强氢键联结，联结力极强",
          "较小 (10 ~ 20 m²/g)",
          "最弱，不易吸水膨胀或干缩",
          "性质稳定，抗剪强度相对较高"
        ],
        [
          "伊利石",
          "2:1 型 (两层硅片夹一层铝片)",
          "钾离子 (K+) 联结，联结力较强",
          "中等 (80 ~ 100 m²/g)",
          "中等，膨胀与收缩性介于两者之间",
          "在我国北方与沉积土中分布极广"
        ],
        [
          "蒙脱石",
          "2:1 型 (两层硅片夹一层铝片)",
          "水分子与阳离子分子引力，联结力极弱",
          "巨大 (高达 800 m²/g)",
          "极强！极易吸水剧烈膨胀、失水开裂",
          "膨胀土主控矿物，危害极大"
        ]
      ],
      "subjectId": "soil"
    },
    {
      "id": "cmp-density",
      "title": "土的四大重度指标大小与物理意义",
      "module": "m1",
      "badge": "高频公式 ★★★",
      "headers": [
        "重度类型",
        "符号与计算公式",
        "物理状态与含水情况",
        "相对大小排序"
      ],
      "rows": [
        [
          "饱和重度",
          "γsat = (Gs + e)/(1 + e) · γw",
          "孔隙完全被水充满时的单位体积重量",
          "最大：γsat > γ > γd > γ'"
        ],
        [
          "天然重度",
          "γ = ρ · g",
          "自然天然状态下的单位体积重度",
          "第二：仅次于饱和重度"
        ],
        [
          "干重度",
          "γd = γ / (1 + w) = Gs/(1+e) · γw",
          "土颗粒骨架烘干后的单位体积重量",
          "第三：干重度大于浮重度"
        ],
        [
          "有效重度 (浮重度)",
          "γ' = γsat - γw = (Gs - 1)/(1+e) · γw",
          "地下水位以下土体扣除静水浮力后的有效重度",
          "最小：数值约为 9 ~ 11 kN/m³"
        ]
      ],
      "subjectId": "soil"
    },
    {
      "id": "cmp-failure-modes",
      "title": "竖向荷载下地基三大剪切破坏模式深度对比",
      "module": "m8",
      "badge": "必考题眼 ★★★",
      "headers": [
        "破坏模式",
        "适用土质与埋深条件",
        "P-s 荷载-沉降曲线形态",
        "滑裂面特征",
        "地面宏观表现"
      ],
      "rows": [
        [
          "整体剪切破坏",
          "密实硬土（密实砂土、硬塑坚硬黏土），浅埋基础（d/b ≤ 1）",
          "初始线性，达到 Pu 出现断崖式突变陡降",
          "形成连续贯通至地表的完整滑动面",
          "基础周围两侧地表面剧烈隆起抬高，基础严重倾斜倒塌"
        ],
        [
          "局部剪切破坏",
          "中等密实度、中等压缩性土（较松软地基），埋深较大",
          "从小荷载起即呈现非线性连续过渡，无明确骤降拐点",
          "剪切塑性区局限在地基内部，始终不贯通至地表",
          "两侧地面轻微隆起或不隆起，产生较大塑性沉降"
        ],
        [
          "冲剪破坏 (刺入)",
          "软弱松散、高压缩性土（软土、松散粉砂），或极深基础",
          "平缓连续无拐点，荷载随沉降呈渐近线变化，无峰值",
          "仅在基底四周边缘竖向剪裂，完全无侧向滑动裂面",
          "基础如同冲头直接垂直刺入土体下陷，周围地面完全不隆起"
        ]
      ],
      "subjectId": "soil"
    },
    {
      "id": "cmp-bearing-loads",
      "title": "地基承载力四大极限荷载对比与工程定位",
      "module": "m8",
      "badge": "理论基石 ★★★",
      "headers": [
        "荷载代号",
        "名称与定义界限",
        "塑性区展开深度 zmax",
        "工程设计与规范应用"
      ],
      "rows": [
        [
          "Pcr",
          "临塑荷载：塑性区即将产生尚未产生的临界状态",
          "zmax = 0",
          "要求极高、严禁任何塑性变形的精密工程，现场载荷试验比例界限"
        ],
        [
          "P1/4",
          "临界荷载：塑性变形区最大深度控制在宽度的 1/4",
          "zmax = b / 4",
          "我国《建筑地基基础设计规范》确定地基承载力特征值 fa 的理论基础！"
        ],
        [
          "P1/3",
          "临界荷载：塑性变形区最大深度控制在宽度的 1/3",
          "zmax = b / 3",
          "允许更大塑性区开展的次要设计验算条件"
        ],
        [
          "Pu",
          "极限荷载：地基发生整体剪切完全破坏、滑裂面贯通",
          "滑裂面完全贯通地表",
          "地基能承受的最大承载极限压力，除以安全系数 K=2~3 得特征值"
        ]
      ],
      "subjectId": "soil"
    },
    {
      "id": "cmp-shear-tests",
      "title": "直剪试验与三轴剪切试验方法对应与选用",
      "module": "m5",
      "badge": "高频难点 ★★★",
      "headers": [
        "试验方法类型",
        "直剪试验代号",
        "三轴试验代号",
        "排水控制与孔隙水压",
        "强度指标获得",
        "主要工程适用情景"
      ],
      "rows": [
        [
          "快剪 / 不排水剪",
          "快剪 (Q) 3~5min",
          "不固结不排水 (UU)",
          "剪切全过程严禁排水，孔压不消散",
          "总应力指标 (饱和黏土 φu=0, 只有 cu)",
          "饱和软土快速施工、工期紧迫、来不及排水固结的工况"
        ],
        [
          "固结快剪 / 固结不排水剪",
          "固结快剪 (CQ)",
          "固结不排水 (CU)",
          "围压下充分固结，剪切时关闭排水测超孔压",
          "可同时测得总应力指标与有效应力指标 (c', φ')",
          "土体在自重下已预先固结，后续突加外来快速活载"
        ],
        [
          "慢剪 / 固结排水剪",
          "慢剪 (S) ≤0.02mm/min",
          "固结排水 (CD)",
          "加压与剪切全程开启排水阀，超静孔压 u≈0",
          "有效应力抗剪强度指标 (cd, φd ≡ c', φ')",
          "地基透水性极强、施工缓慢或工程竣工长期运行阶段"
        ]
      ],
      "subjectId": "soil"
    },
    {
      "id": "cmp-earth-pressures",
      "title": "三大土压力性质、位移需求与数值排序",
      "module": "m6",
      "badge": "必考重点 ★★★",
      "headers": [
        "土压力类型",
        "代号",
        "挡土墙位移方向",
        "产生该压力所需位移量",
        "土体内力学状态",
        "合力大小排序"
      ],
      "rows": [
        [
          "主动土压力",
          "Ea",
          "背离填土方向向外移动或倾转",
          "极小！砂土仅需 (0.001 ~ 0.002) H",
          "填土向下滑移松弛，剪应力阻抗下滑，压力降至最低极限",
          "最小：Ea < E0 < Ep"
        ],
        [
          "静止土压力",
          "E0",
          "挡土墙绝对固定，无任何位移 (Δ=0)",
          "零位移 (完全无位移)",
          "填土处于天然半无限弹性自重应力平衡状态",
          "居中：Ea < E0 < Ep"
        ],
        [
          "被动土压力",
          "Ep",
          "外力推动挡土墙向填土方向挤压",
          "极大！砂土需 (0.02 ~ 0.05) H (为主动的 10~30 倍)",
          "填土被强制向上推挤隆起，抗力持续上升达到上限破坏",
          "最大：Ea < E0 < Ep"
        ]
      ],
      "subjectId": "soil"
    },
    {
      "id": "cmp-rankine-coulomb",
      "title": "朗肯土压力理论 vs 库仑土压力理论深度对比",
      "module": "m6",
      "badge": "理论辨析 ★★★",
      "headers": [
        "对比项目",
        "朗肯理论 (Rankine, 1857)",
        "库仑理论 (Coulomb, 1776)"
      ],
      "rows": [
        [
          "基本出发点",
          "半无限弹性土体内微元应力极限平衡应力场",
          "滑动土楔作为刚性体整体静力极限平衡条件"
        ],
        [
          "墙背与填土假定",
          "墙背必须垂直、光滑 (δ=0)，填土面水平",
          "适用于倾斜墙背 (α)、考虑墙背摩擦角 (δ) 与填土坡角 (β)"
        ],
        [
          "填土土质假定",
          "可适用于无黏性土 (c=0) 与黏性土 (c>0)",
          "经典理论严格假定为均质无黏性散粒体 (c=0)"
        ],
        [
          "滑裂面几何形态",
          "平面应力场下的直线滑裂面 (与水平面夹角 45°±φ/2)",
          "假定通过墙踵的平直滑动面"
        ],
        [
          "主动土压力计算精度",
          "因忽略墙背摩擦力，计算主动土压力偏大，工程偏于安全",
          "与实际试验极度吻合，精度极高，工程广泛应用"
        ],
        [
          "被动土压力计算误差",
          "假定较合理，误差在正常工程范围内",
          "因假定平面滑裂面，算得被动土压力过高偏大30%~50%，严重偏于危险，严禁直接使用！"
        ]
      ],
      "subjectId": "soil"
    },
    {
      "id": "cmp-settlement-controls",
      "title": "上部结构类型与地基变形控制指标对应准则",
      "module": "m4",
      "badge": "规范死规定 ★★★",
      "headers": [
        "上部结构形式",
        "控制破坏机制",
        "规范强制控制变形指标",
        "允许变形限值特点"
      ],
      "rows": [
        [
          "砌体承重结构 (砖混、砌体墙)",
          "受剪切开裂破坏支配，抵抗剪切变形能力弱",
          "局部倾斜 (纵墙 6 ~ 10 m 范围内基底高差比)",
          "严控局部突变，防止墙体呈“八”字或倒“八”字开裂"
        ],
        [
          "框架结构、单层排架结构",
          "受柱间相对不均匀位移诱发的次生附加弯矩支配",
          "相邻柱基的沉降差 (Δs = s1 - s2)",
          "控制跨中柱与边柱间不均匀沉降"
        ],
        [
          "多层与高层建筑、高耸构筑物 (烟囱/水塔)",
          "受整体失稳、倾覆安全性与垂直度观感支配",
          "基础的倾斜值 (α = Δs / L)",
          "高耸结构对垂直度极其敏感，严防倾覆"
        ],
        [
          "体型简单的软弱地基高层建筑",
          "受管道接头断裂及地下室上浮沉降极限支配",
          "基础的平均沉降量 (一般不得超过 200 mm)",
          "控制整体绝对下沉总量"
        ]
      ],
      "subjectId": "soil"
    }
  ],
  "atomicPoints": [
    {
      "id": "pro-fc-m1-1",
      "subjectId": "soil",
      "shortName": "土的三相状态（饱和土、干土、非饱和土",
      "fullTitle": "土的三相状态（饱和土、干土、非饱和土）是如何根据孔隙充填介质定义的？",
      "answer": "• 饱和土：孔隙完全被水充满 ($V_a = 0$)\n• 干土：孔隙完全被气体充满 ($V_w = 0$)\n• 非饱和土：孔隙中水分与气体同时并存。",
      "trap": "土体由固相骨架、液相水、气相气体三相组成，固相起决定作用。",
      "moduleId": "m1",
      "moduleNum": "01",
      "moduleTitle": "第1章 土的物理性质和工程分类",
      "sectionId": "sec-01-1",
      "sectionTitle": "1.1 土的形成",
      "type": "concept",
      "typeLabel": "🧠 知识导图"
    },
    {
      "id": "pro-fc-m1-2",
      "subjectId": "soil",
      "shortName": "三大次生黏土矿物（高岭石、伊利石、蒙",
      "fullTitle": "三大次生黏土矿物（高岭石、伊利石、蒙脱石）的晶层结构及亲水胀缩性排序如何？哪个胀缩最剧烈？",
      "answer": "1. 晶层与联结：\n• 高岭石：1:1 型，强氢键联结，最不易膨胀收缩\n• 伊利石：2:1 型，K+ 钾离子联结，胀缩性中等\n• 蒙脱石：2:1 型，分子引力联结极弱，比表面积巨大 (800 m²/g)\n2. 胀缩性排序：蒙脱石 >> 伊利石 > 高岭石。",
      "trap": "蒙脱石吸水膨胀失水干缩最剧烈，是膨胀土主控矿物！",
      "moduleId": "m1",
      "moduleNum": "01",
      "moduleTitle": "第1章 土的物理性质和工程分类",
      "sectionId": "sec-01-4",
      "sectionTitle": "1.4 土的结构",
      "type": "concept",
      "typeLabel": "🧠 知识导图"
    },
    {
      "id": "pro-fc-m1-3",
      "subjectId": "soil",
      "shortName": "土的三大基本实测试验指标是什么？标准",
      "fullTitle": "土的三大基本实测试验指标是什么？标准烘干温度是多少？",
      "answer": "1. 室内实测试验指标：\n• 密度 $\\rho$（环刀法）\n• 土粒比重 $G_s$（比重瓶法）\n• 含水量 $w$（烘干法）\n2. 烘干标准温度：$$105 \\sim 110^\\circ\\text{C}$$",
      "trap": "其余所有物理指标（e, n, ρd, γ'等）均由这三项推算换算得出！",
      "moduleId": "m1",
      "moduleNum": "01",
      "moduleTitle": "第1章 土的物理性质和工程分类",
      "sectionId": "sec-01-1",
      "sectionTitle": "1.1 土的形成",
      "type": "formula",
      "typeLabel": "📐 必备公式"
    },
    {
      "id": "pro-fc-m1-4",
      "subjectId": "soil",
      "shortName": "孔隙比 e 与孔隙率 n 的相互换算",
      "fullTitle": "孔隙比 e 与孔隙率 n 的相互换算公式是什么？",
      "answer": "互换公式：\n$$e = \\frac{n}{1 - n}, \\quad n = \\frac{e}{1 + e} \\times 100\\%$$\n• 孔隙比 $e$: 孔隙体积与土粒体积之比 ($V_v / V_s$)\n• 孔隙率 $n$: 孔隙体积与总体积之比 ($V_v / V$)",
      "trap": "分母区别：e 是比土粒体积 Vs，n 是比总体积 V。",
      "moduleId": "m1",
      "moduleNum": "01",
      "moduleTitle": "第1章 土的物理性质和工程分类",
      "sectionId": "sec-01-1",
      "sectionTitle": "1.1 土的形成",
      "type": "formula",
      "typeLabel": "📐 必备公式"
    },
    {
      "id": "pro-fc-m1-5",
      "subjectId": "soil",
      "shortName": "干密度 ρd 与干重度 γd 的换算",
      "fullTitle": "干密度 ρd 与干重度 γd 的换算公式是什么？",
      "answer": "计算公式：\n$$\\rho_d = \\frac{\\rho}{1 + w}, \\quad \\gamma_d = \\frac{\\gamma}{1 + w}$$\n（式中 $w$ 为土的含水量纯数值，如 $w=20\\%$ 代入 $0.20$）。",
      "trap": "分母必须除以 (1 + w)，不是 (1 - w)！",
      "moduleId": "m1",
      "moduleNum": "01",
      "moduleTitle": "第1章 土的物理性质和工程分类",
      "sectionId": "sec-01-1",
      "sectionTitle": "1.1 土的形成",
      "type": "formula",
      "typeLabel": "📐 必备公式"
    },
    {
      "id": "pro-fc-m1-6",
      "subjectId": "soil",
      "shortName": "有效重度（浮重度 γ'）的计算公式是",
      "fullTitle": "有效重度（浮重度 γ'）的计算公式是什么？数值大约是多少？",
      "answer": "1. 计算公式：\n$$\\gamma' = \\gamma_{sat} - \\gamma_w = \\frac{G_s - 1}{1 + e}\\gamma_w$$\n2. 常见数值范围：约 $$9 \\sim 11\\text{ kN/m}^3$$。",
      "trap": "地下水位以下计算有效自重应力时严格采用浮重度 γ'！",
      "moduleId": "m1",
      "moduleNum": "01",
      "moduleTitle": "第1章 土的物理性质和工程分类",
      "sectionId": "sec-01-1",
      "sectionTitle": "1.1 土的形成",
      "type": "formula",
      "typeLabel": "📐 必备公式"
    },
    {
      "id": "pro-fc-m1-7",
      "subjectId": "soil",
      "shortName": "饱和度 Sr 的计算公式是什么？完全",
      "fullTitle": "饱和度 Sr 的计算公式是什么？完全饱和土（Sr=100%）满足什么特有等式？",
      "answer": "1. 饱和度公式：\n$$S_r = \\frac{V_w}{V_v} = \\frac{w \\cdot G_s}{e} \\times 100\\%$$\n2. 完全饱和土等式：\n$$e = w \\cdot G_s$$",
      "trap": "完全饱和土孔隙全被水充满，因此孔隙比 e 直接等于含水率乘以比重！",
      "moduleId": "m1",
      "moduleNum": "01",
      "moduleTitle": "第1章 土的物理性质和工程分类",
      "sectionId": "sec-01-1",
      "sectionTitle": "1.1 土的形成",
      "type": "formula",
      "typeLabel": "📐 必备公式"
    },
    {
      "id": "pro-fc-m1-8",
      "subjectId": "soil",
      "shortName": "避坑题眼",
      "fullTitle": "【避坑题眼】土的四个重度指标（饱和、天然、干、浮）大小严格排序如何？哪个最小？",
      "answer": "严格排序规律：\n$$\\gamma_{sat} > \\gamma > \\gamma_d > \\gamma'$$\n• 饱和重度 $\\gamma_{sat}$ 最大\n• 浮重度 $\\gamma'$ 最小！",
      "trap": "常考选择题把干重度与浮重度顺序颠倒！浮重度最小。",
      "moduleId": "m1",
      "moduleNum": "01",
      "moduleTitle": "第1章 土的物理性质和工程分类",
      "sectionId": "sec-01-1",
      "sectionTitle": "1.1 土的形成",
      "type": "trap",
      "typeLabel": "⚠️ 易错雷区"
    },
    {
      "id": "pro-fc-m1-9",
      "subjectId": "soil",
      "shortName": "避坑题眼",
      "fullTitle": "【避坑题眼】稍湿砂土为什么会产生“假黏聚力”？水浸没后为什么会消失？",
      "answer": "1. 产生机理：地下水自由面以上的非饱和砂土孔隙中，毛细角边水弯液面表面张力产生【负孔压吸力】，使砂粒相互受压挤密产生假黏聚力。\n2. 消失原因：完全浸水饱和后，弯液面消失，负孔压变为静水压力，假黏聚力瞬间归零坍塌！",
      "trap": "无黏性土的假黏聚力仅在微湿非饱和状态存在，浸水即消失。",
      "moduleId": "m1",
      "moduleNum": "01",
      "moduleTitle": "第1章 土的物理性质和工程分类",
      "sectionId": "sec-01-1",
      "sectionTitle": "1.1 土的形成",
      "type": "trap",
      "typeLabel": "⚠️ 易错雷区"
    },
    {
      "id": "pro-fc-m1-10",
      "subjectId": "soil",
      "shortName": "细粒土的絮凝结构与分散结构在成因水质",
      "fullTitle": "细粒土的絮凝结构与分散结构在成因水质与排列形态上有何区别？海水沉积形成哪种？",
      "answer": "• 絮凝结构：在【海水等电解质】水中沉积，分子引力占优，呈絮状团聚、边-面联结，孔隙比大、灵敏度高；\n• 分散结构：在【淡水】中沉积，斥力占优，呈定向平行的层状排列。",
      "trap": "海水沉积形成絮凝结构；淡水沉积形成分散结构。",
      "moduleId": "m1",
      "moduleNum": "01",
      "moduleTitle": "第1章 土的物理性质和工程分类",
      "sectionId": "sec-01-1",
      "sectionTitle": "1.1 土的形成",
      "type": "concept",
      "typeLabel": "🧠 知识导图"
    },
    {
      "id": "pro-fc-m1-11",
      "subjectId": "soil",
      "shortName": "灵敏度 St 分级标准中，灵敏土、很",
      "fullTitle": "灵敏度 St 分级标准中，灵敏土、很灵敏土与流动(极灵敏)的数值分界线是多少？",
      "answer": "• 灵敏：$$4 < S_t \\le 8$$\n• 很灵敏：$$8 < S_t \\le 16$$\n• 流动 (极灵敏)：$$S_t > 16$$",
      "trap": "滨海软黏土通常具有极高灵敏度 (St > 8)。",
      "moduleId": "m1",
      "moduleNum": "01",
      "moduleTitle": "第1章 土的物理性质和工程分类",
      "sectionId": "sec-01-1",
      "sectionTitle": "1.1 土的形成",
      "type": "formula",
      "typeLabel": "📐 必备公式"
    },
    {
      "id": "pro-fc-m1-12",
      "subjectId": "soil",
      "shortName": "避坑题眼",
      "fullTitle": "【避坑题眼】什么是土的触变性？触变性发生的前提条件是什么？",
      "answer": "1. 触变性定义：黏性土在【含水量和密度保持不变】的条件下，因受振动扰动而强度骤降，静置一段时间后强度自发逐渐恢复的力学性质。\n2. 前提条件：含水量与密度必须严格恒定不变！",
      "trap": "触变性发生的前提必须是“含水量与密度严格恒定”。",
      "moduleId": "m1",
      "moduleNum": "01",
      "moduleTitle": "第1章 土的物理性质和工程分类",
      "sectionId": "sec-01-1",
      "sectionTitle": "1.1 土的形成",
      "type": "trap",
      "typeLabel": "⚠️ 易错雷区"
    },
    {
      "id": "pro-fc-m1-13",
      "subjectId": "soil",
      "shortName": "黏性土从固态到流动状态经历的三个界限",
      "fullTitle": "黏性土从固态到流动状态经历的三个界限含水量（缩限ws、塑限wp、液限wL）顺序如何？",
      "answer": "状态转变链：\n$$\\text{固态} \\xrightarrow{w_s\\text{ (缩限)}} \\text{半固态} \\xrightarrow{w_p\\text{ (塑限)}} \\text{可塑状态} \\xrightarrow{w_L\\text{ (液限)}} \\text{流动状态}$$\n处于可塑状态的含水量区间即为塑性指数 $I_p$。",
      "trap": "缩限ws是体积停止收缩界限；塑限wp是土条滚搓3mm开裂界限。",
      "moduleId": "m1",
      "moduleNum": "01",
      "moduleTitle": "第1章 土的物理性质和工程分类",
      "sectionId": "sec-01-1",
      "sectionTitle": "1.1 土的形成",
      "type": "concept",
      "typeLabel": "🧠 知识导图"
    },
    {
      "id": "pro-fc-m1-14",
      "subjectId": "soil",
      "shortName": "塑性指数 Ip 计算公式是什么？如何",
      "fullTitle": "塑性指数 Ip 计算公式是什么？如何按 Ip 定名为黏土与粉质黏土？",
      "answer": "1. 计算公式：$$I_p = w_L - w_p$$\n2. 规范定名界限：\n• $I_p > 17$：定名为【黏土】\n• $10 < I_p \\le 17$：定名为【粉质黏土】",
      "trap": "Ip 是纯数值表示（不带百分号）；反映黏粒含量与结合水多少。",
      "moduleId": "m1",
      "moduleNum": "01",
      "moduleTitle": "第1章 土的物理性质和工程分类",
      "sectionId": "sec-01-1",
      "sectionTitle": "1.1 土的形成",
      "type": "formula",
      "typeLabel": "📐 必备公式"
    },
    {
      "id": "pro-fc-m1-15",
      "subjectId": "soil",
      "shortName": "液性指数 IL 计算公式是什么？坚硬",
      "fullTitle": "液性指数 IL 计算公式是什么？坚硬、硬塑、可塑、软塑、流塑的分界界限是多少？",
      "answer": "1. 公式：$$I_L = \\frac{w - w_p}{I_p}$$\n2. 稠度状态划分：\n• $I_L \\le 0$：坚硬\n• $0 < I_L \\le 0.25$：硬塑\n• $0.25 < I_L \\le 0.75$：可塑\n• $0.75 < I_L \\le 1.0$：软塑\n• $I_L > 1.0$：流塑",
      "trap": "天然含水量越高 IL 越大，土质越软。",
      "moduleId": "m1",
      "moduleNum": "01",
      "moduleTitle": "第1章 土的物理性质和工程分类",
      "sectionId": "sec-01-1",
      "sectionTitle": "1.1 土的形成",
      "type": "formula",
      "typeLabel": "📐 必备公式"
    },
    {
      "id": "pro-fc-m1-16",
      "subjectId": "soil",
      "shortName": "避坑题眼",
      "fullTitle": "【避坑题眼】标准贯入试验（SPT）的穿心锤质量与落距是多少？孔底预打的 15cm 计入击数吗？",
      "answer": "1. 设备规格：穿心锤质量 63.5 kg，自由落距 76 cm。\n2. 关键陷阱：孔底预打 15 cm 消除沉渣扰动【不计入击数】！随后记录连续贯入 30 cm 的锤击数累计为实测击数 N。",
      "trap": "预打 15cm 不计击数，只计随后贯入 30cm 的锤击数！",
      "moduleId": "m1",
      "moduleNum": "01",
      "moduleTitle": "第1章 土的物理性质和工程分类",
      "sectionId": "sec-01-1",
      "sectionTitle": "1.1 土的形成",
      "type": "trap",
      "typeLabel": "⚠️ 易错雷区"
    },
    {
      "id": "pro-fc-m1-17",
      "subjectId": "soil",
      "shortName": "避坑题眼",
      "fullTitle": "【避坑题眼】天然砂土按标贯实测击数 N 分类的四档界限分别是多少？",
      "answer": "砂土按标贯击数 N 密实度分类：\n• $N \\le 10$：松散\n• $10 < N \\le 15$：稍密\n• $15 < N \\le 30$：中密\n• $N > 30$：密实",
      "trap": "界限数字：10, 15, 30！",
      "moduleId": "m1",
      "moduleNum": "01",
      "moduleTitle": "第1章 土的物理性质和工程分类",
      "sectionId": "sec-01-1",
      "sectionTitle": "1.1 土的形成",
      "type": "trap",
      "typeLabel": "⚠️ 易错雷区"
    },
    {
      "id": "pro-fc-m1-18",
      "subjectId": "soil",
      "shortName": "压实土的击实曲线呈什么形态？峰值顶点",
      "fullTitle": "压实土的击实曲线呈什么形态？峰值顶点对应哪两个核心力学控制指标？",
      "answer": "1. 曲线形态：呈凸起的驼峰形。\n2. 峰顶对应指标：\n• 纵坐标最高点对应：【最大干密度 $\\rho_{dmax}$】\n• 横坐标对应：【最优含水率 $w_{op}$】（最佳含水量）。",
      "trap": "击实功越大，最大干密度越大，最优含水量越小。",
      "moduleId": "m1",
      "moduleNum": "01",
      "moduleTitle": "第1章 土的物理性质和工程分类",
      "sectionId": "sec-01-1",
      "sectionTitle": "1.1 土的形成",
      "type": "concept",
      "typeLabel": "🧠 知识导图"
    },
    {
      "id": "pro-fc-m1-19",
      "subjectId": "soil",
      "shortName": "压实度（压实系数 Dc）的计算公式是",
      "fullTitle": "压实度（压实系数 Dc）的计算公式是什么？填土施工现场含水率应控制在什么范围？",
      "answer": "1. 压实度公式：\n$$D_c = \\frac{\\rho_d}{\\rho_{dmax}}$$\n2. 施工含水量控制范围：\n$$w = w_{op} \\pm (2 \\sim 3)\\%$$",
      "trap": "级配良好粗粒土易压实(ρdmax大wop小)；高塑性黏土难压实(ρdmax小wop大)。",
      "moduleId": "m1",
      "moduleNum": "01",
      "moduleTitle": "第1章 土的物理性质和工程分类",
      "sectionId": "sec-01-1",
      "sectionTitle": "1.1 土的形成",
      "type": "formula",
      "typeLabel": "📐 必备公式"
    },
    {
      "id": "pro-fc-m1-20",
      "subjectId": "soil",
      "shortName": "避坑题眼",
      "fullTitle": "【避坑题眼】为什么击实曲线永远位于饱和线（Sr=100%）下方，且在超大击实功下也绝对不能相交？",
      "answer": "原因：机械夯打碾压只能排出连通自由气体，【无法完全排出土颗粒结合水膜封闭隔绝的微小封闭气泡】。\n因此土体饱和度永远不可能达到 100%，击实曲线始终位于饱和线下方，两者在力学上绝不能相交！",
      "trap": "常考判断题：击实曲线与饱和线永远不能相交！",
      "moduleId": "m1",
      "moduleNum": "01",
      "moduleTitle": "第1章 土的物理性质和工程分类",
      "sectionId": "sec-01-1",
      "sectionTitle": "1.1 土的形成",
      "type": "trap",
      "typeLabel": "⚠️ 易错雷区"
    },
    {
      "id": "pro-fc-m1-21",
      "subjectId": "soil",
      "shortName": "碎石土、砂土、粉土与黏性土在颗粒粒径",
      "fullTitle": "碎石土、砂土、粉土与黏性土在颗粒粒径与塑性指数上的划分界线是什么？",
      "answer": "• 碎石土：粒径 $> 2\\text{ mm}$ 颗粒超过总质量 $50\\%$\n• 砂土：粒径 $> 2\\text{ mm}$ 不超 $50\\%$ 且 $> 0.075\\text{ mm}$ 超过 $50\\%$\n• 粉土：粒径 $> 0.075\\text{ mm}$ 不超 $50\\%$ 且 $I_p \\le 10$\n• 黏性土：塑性指数 $I_p > 10$",
      "trap": "按粒径 2mm、0.075mm 以及塑性指数 10 阶梯判别！",
      "moduleId": "m1",
      "moduleNum": "01",
      "moduleTitle": "第1章 土的物理性质和工程分类",
      "sectionId": "sec-01-1",
      "sectionTitle": "1.1 土的形成",
      "type": "concept",
      "typeLabel": "🧠 知识导图"
    },
    {
      "id": "pro-fc-m1-22",
      "subjectId": "soil",
      "shortName": "避坑题眼",
      "fullTitle": "【避坑题眼】砂土按粒径由粗到细分类时，定名顺序规则是什么？",
      "answer": "砂土分类按以下严格顺序逐级判定，【首先满足者即定名】：\n1. 砾砂（>2mm占25~50%）\n2. 粗砂（>0.5mm占>50%）\n3. 中砂（>0.25mm占>50%）\n4. 细砂（>0.075mm占>85%）\n5. 粉砂（>0.075mm占>50%）\n若同时满足细砂和粗砂，因粗砂在先，定名为粗砂！",
      "trap": "从粗到细首先满足者定名！细砂要求>0.075mm占85%以上。",
      "moduleId": "m1",
      "moduleNum": "01",
      "moduleTitle": "第1章 土的物理性质和工程分类",
      "sectionId": "sec-01-1",
      "sectionTitle": "1.1 土的形成",
      "type": "trap",
      "typeLabel": "⚠️ 易错雷区"
    },
    {
      "id": "pro-fc-m1-23",
      "subjectId": "soil",
      "shortName": "不均匀系数 Cu 与曲率系数 Cc ",
      "fullTitle": "不均匀系数 Cu 与曲率系数 Cc 的计算公式是什么？各反映什么级配特征？",
      "answer": "1. 不均匀系数：$$C_u = \\frac{d_{60}}{d_{10}}$$\n2. 曲率系数：$$C_c = \\frac{(d_{30})^2}{d_{10} \\cdot d_{60}}$$\n（式中 $d_{10}, d_{30}, d_{60}$ 分别为小于某粒径土重占总土重 $10\\%, 30\\%, 60\\%$ 的特征粒径）。",
      "trap": "Cu 反映土粒粗细粒径范围的宽窄；Cc 反映级配曲线平滑与阶梯缺失情况。",
      "moduleId": "m1",
      "moduleNum": "01",
      "moduleTitle": "第1章 土的物理性质和工程分类",
      "sectionId": "sec-01-1",
      "sectionTitle": "1.1 土的形成",
      "type": "formula",
      "typeLabel": "📐 必备公式"
    },
    {
      "id": "pro-fc-m1-24",
      "subjectId": "soil",
      "shortName": "颗粒级配良好与级配不良的判定准则是什",
      "fullTitle": "颗粒级配良好与级配不良的判定准则是什么？",
      "answer": "【级配良好判定标准】必须同时满足两大充要条件：\n1. $$C_u \\ge 5$$\n2. $$C_c = 1 \\sim 3$$\n【级配不良判定】：缺少上述任一条件（如 $C_u < 5$ 或 $C_c < 1$ 或 $C_c > 3$），均判定为【级配不良】！",
      "trap": "必须“且”同时满足！仅 Cu≥5 若中间粒径缺失（Cc不在1~3）依然是级配不良！",
      "moduleId": "m1",
      "moduleNum": "01",
      "moduleTitle": "第1章 土的物理性质和工程分类",
      "sectionId": "sec-01-1",
      "sectionTitle": "1.1 土的形成",
      "type": "concept",
      "typeLabel": "🧠 知识导图"
    },
    {
      "id": "pro-fc-m1-25",
      "subjectId": "soil",
      "shortName": "砂土相对密实度 Dr 的计算公式与密",
      "fullTitle": "砂土相对密实度 Dr 的计算公式与密实度分类界限是什么？",
      "answer": "1. 计算公式：$$D_r = \\frac{e_{max} - e}{e_{max} - e_{min}}$$\n（$e_{max}$为最大孔隙比最松状态，$e_{min}$为最密状态）\n2. 密实度划分界限：\n• $$0 < D_r \\le 0.33$$：松散砂土\n• $$0.33 < D_r \\le 0.67$$：中密砂土\n• $$0.67 < D_r \\le 1.0$$：密实砂土",
      "trap": "注意分子是 (emax - e)，不是 (e - emin)！Dr 越接近 1 越密实。",
      "moduleId": "m1",
      "moduleNum": "01",
      "moduleTitle": "第1章 土的物理性质和工程分类",
      "sectionId": "sec-01-1",
      "sectionTitle": "1.1 土的形成",
      "type": "formula",
      "typeLabel": "📐 必备公式"
    },
    {
      "id": "pro-fc-m1-26",
      "subjectId": "soil",
      "shortName": "规范土的工程分类中，碎石土、砂土、粉",
      "fullTitle": "规范土的工程分类中，碎石土、砂土、粉土与黏性土的划分粒径与界限是什么？",
      "answer": "1. 碎石土：粒径 $>2\\text{mm}$ 的颗粒含量超过全重 $50\\%$\n2. 砂土：粒径 $>2\\text{mm}$ 含量不超过 $50\\%$，且粒径 $>0.075\\text{mm}$ 含量超过 $50\\%$\n3. 粉土：粒径 $>0.075\\text{mm}$ 含量不超过 $50\\%$，且塑性指数 $I_p \\le 10$\n4. 黏性土：塑性指数 $I_p > 10$",
      "trap": "粉土的充要条件：0.075mm以下超过50% 且 Ip≤10！",
      "moduleId": "m1",
      "moduleNum": "01",
      "moduleTitle": "第1章 土的物理性质和工程分类",
      "sectionId": "sec-01-5",
      "sectionTitle": "1.5 土的工程分类",
      "type": "concept",
      "typeLabel": "🧠 知识导图"
    },
    {
      "id": "pro-fc-m1-27",
      "subjectId": "soil",
      "shortName": "基底附加压力 p0 的计算公式是什么",
      "fullTitle": "基底附加压力 p0 的计算公式是什么？",
      "answer": "计算公式：\n$$p_0 = p_k - \\sigma_c = p_k - \\gamma_m d$$\n（$p_k$: 基底平均总压力; $\\gamma_m$: 埋深范围内土的加权平均重度; $d$: 基础埋深）。",
      "trap": "地下水位以下计算自重应力 σc 时用浮重度 γ'！",
      "moduleId": "m1",
      "moduleNum": "01",
      "moduleTitle": "第1章 土的物理性质和工程分类",
      "sectionId": "sec-01-1",
      "sectionTitle": "1.1 土的形成",
      "type": "formula",
      "typeLabel": "📐 必备公式"
    },
    {
      "id": "pro-fc-m2-1",
      "subjectId": "soil",
      "shortName": "达西渗流定律适用于什么水流状态？粗砂",
      "fullTitle": "达西渗流定律适用于什么水流状态？粗砂在什么情况下不再适用？",
      "answer": "1. 适用状态：仅适用于稳定【层流状态】（中砂、细砂、粉土、黏土）。\n2. 不适用情况：粗砂、砾石在大水力坡降下流速极大，水流转为【紊流】，达西定律不再适用。",
      "trap": "达西定律 v = k·i 仅适用于层流！粗砂及以上大坡降紊流不适用。",
      "moduleId": "m2",
      "moduleNum": "02",
      "moduleTitle": "第2章 土的渗透性和渗流问题",
      "sectionId": "sec-02-1",
      "sectionTitle": "2.1 概述",
      "type": "concept",
      "typeLabel": "🧠 知识导图"
    },
    {
      "id": "pro-fc-m2-2",
      "subjectId": "soil",
      "shortName": "达西定律的计算公式是什么？常水头试验",
      "fullTitle": "达西定律的计算公式是什么？常水头试验与变水头试验分别适用于什么土质？",
      "answer": "1. 达西公式：$$v = k \\cdot i, \\quad Q = k \\cdot i \\cdot A = k \\frac{\\Delta h}{L} A$$\n2. 渗透试验选用：\n• 常水头法：适用于透水性好的【粗粒土】（砂土、砾石）\n• 变水头法：适用于透水性弱的【细粒土】（粉土、黏性土）",
      "trap": "常水头测粗砂砾石，变水头测粉黏土。",
      "moduleId": "m2",
      "moduleNum": "02",
      "moduleTitle": "第2章 土的渗透性和渗流问题",
      "sectionId": "sec-02-1",
      "sectionTitle": "2.1 概述",
      "type": "formula",
      "typeLabel": "📐 必备公式"
    },
    {
      "id": "pro-fc-m2-3",
      "subjectId": "soil",
      "shortName": "临界水力坡降 icr 的计算公式是什",
      "fullTitle": "临界水力坡降 icr 的计算公式是什么？它由哪些土的指标决定？",
      "answer": "临界水力坡降公式：\n$$i_{cr} = \\frac{\\gamma'}{\\gamma_w} = \\frac{G_s - 1}{1 + e} = (G_s - 1)(1 - n)$$\n仅取决于土粒比重 $G_s$ 与孔隙比 $e$（或有效重度 $\\gamma'$），与水头高度无关！",
      "trap": "向上渗透力刚好抵消土体浮重度时的水力坡降！",
      "moduleId": "m2",
      "moduleNum": "02",
      "moduleTitle": "第2章 土的渗透性和渗流问题",
      "sectionId": "sec-02-1",
      "sectionTitle": "2.1 概述",
      "type": "formula",
      "typeLabel": "📐 必备公式"
    },
    {
      "id": "pro-fc-m2-4",
      "subjectId": "soil",
      "shortName": "成层土水平向等效渗透系数 kh 与竖",
      "fullTitle": "成层土水平向等效渗透系数 kh 与竖向 kv 哪个更大？分别受什么土层主导？",
      "answer": "1. 大小关系：必然满足 $$k_h > k_v$$\n2. 主导机制：\n• 水平向 $k_h$: 加权平均，受【高透水粗粒层】主导\n• 竖向 $k_v$: 调和平均，受【低透水阻水层】主导。",
      "trap": "天然沉积成层土水平向渗透能力普遍远大于竖直向！",
      "moduleId": "m2",
      "moduleNum": "02",
      "moduleTitle": "第2章 土的渗透性和渗流问题",
      "sectionId": "sec-02-1",
      "sectionTitle": "2.1 概述",
      "type": "formula",
      "typeLabel": "📐 必备公式"
    },
    {
      "id": "pro-fc-m2-5",
      "subjectId": "soil",
      "shortName": "避坑题眼",
      "fullTitle": "【避坑题眼】流土破坏与管涌破坏的破坏机理有何本质不同？哪个只发生在级配不良无黏性土？",
      "answer": "• 流土：向上的渗透水流将局部表层土体群【同时顶起悬浮破坏】（任何土水力坡降达 icr 都会发生）；\n• 管涌：水流将【细小颗粒穿过粗颗粒孔隙带走形成管孔】（【级配不良无黏性土特有】）。",
      "trap": "流土是群体颗粒悬浮破坏；管涌是细粒在粗粒孔隙中单独流失。",
      "moduleId": "m2",
      "moduleNum": "02",
      "moduleTitle": "第2章 土的渗透性和渗流问题",
      "sectionId": "sec-02-2",
      "sectionTitle": "2.2 土体的渗透性",
      "type": "trap",
      "typeLabel": "⚠️ 易错雷区"
    },
    {
      "id": "pro-fc-m3-1",
      "subjectId": "soil",
      "shortName": "达西渗流定律表达式是什么？临界水力坡",
      "fullTitle": "达西渗流定律表达式是什么？临界水力坡降 icr 计算公式如何推导？",
      "answer": "1. 达西定律：$$v = k i = k \\frac{\\Delta h}{L}$$\n（$v$为名义渗流速度，$k$为渗透系数，$i$为水力坡降）\n2. 临界水力坡降推导：有效应力归零（渗流力等于有效重度）时：\n$$j = \\gamma_w i_{cr} = \\gamma' \\implies i_{cr} = \\frac{\\gamma'}{\\gamma_w} = \\frac{G_s - 1}{1 + e}$$",
      "trap": "icr 必须采用浮重度 γ' 除以水的重度 γw！",
      "moduleId": "m3",
      "moduleNum": "03",
      "moduleTitle": "第3章 土体中的应力计算",
      "sectionId": "sec-03-1",
      "sectionTitle": "3.1 概述",
      "type": "formula",
      "typeLabel": "📐 必备公式"
    },
    {
      "id": "pro-fc-m3-2",
      "subjectId": "soil",
      "shortName": "计算地基土中有效自重应力时，起算基准",
      "fullTitle": "计算地基土中有效自重应力时，起算基准面是哪个标高？",
      "answer": "原始自重应力严格从【天然地面】开始起算！\n与基坑开挖深度、室内地面标高、室外设计地坪标高完全无关。",
      "trap": "天然地面起算！即使建筑物地下室挖深 5m，自重应力依然从原天然地面起算。",
      "moduleId": "m3",
      "moduleNum": "03",
      "moduleTitle": "第3章 土体中的应力计算",
      "sectionId": "sec-03-3",
      "sectionTitle": "3.3 地基的自重应力计算",
      "type": "concept",
      "typeLabel": "🧠 知识导图"
    },
    {
      "id": "pro-fc-m3-3",
      "subjectId": "soil",
      "shortName": "成层土地基竖直向有效自重应力计算公式",
      "fullTitle": "成层土地基竖直向有效自重应力计算公式是什么？地下水以下用什么重度？",
      "answer": "公式：$$\\sigma'_{cz} = \\sum_{i=1}^n \\gamma'_i h_i$$\n• 地下水位以上：采用天然重度 $\\gamma$\n• 地下水位以下：严格采用有效浮重度 $\\gamma'$。",
      "trap": "水下计算有效自重应力必须扣除静水压力 u，采用浮重度 γ'！",
      "moduleId": "m3",
      "moduleNum": "03",
      "moduleTitle": "第3章 土体中的应力计算",
      "sectionId": "sec-03-3",
      "sectionTitle": "3.3 地基的自重应力计算",
      "type": "formula",
      "typeLabel": "📐 必备公式"
    },
    {
      "id": "pro-fc-m3-4",
      "subjectId": "soil",
      "shortName": "避坑题眼",
      "fullTitle": "【避坑题眼】地下水位以上的毛细饱和区，有效自重应力会增大还是减小？为什么？",
      "answer": "有效自重应力【反而增大】！\n原因：毛细水受表面张力在水位以上产生负孔压吸力（$u = -\\gamma_w h_c < 0$）。由 $\\sigma' = \\sigma - u = \\sigma + \\gamma_w h_c$，负压吸力转化为土骨架正压力。",
      "trap": "负孔压产生吸力，毛细饱和区土体有效自重应力反而增加！",
      "moduleId": "m3",
      "moduleNum": "03",
      "moduleTitle": "第3章 土体中的应力计算",
      "sectionId": "sec-03-1",
      "sectionTitle": "3.1 概述",
      "type": "trap",
      "typeLabel": "⚠️ 易错雷区"
    },
    {
      "id": "pro-fc-m3-5",
      "subjectId": "soil",
      "shortName": "避坑题眼",
      "fullTitle": "【避坑题眼】海洋土在海底表面处的有效接触自重应力是多少？海水算不算土自重？",
      "answer": "海底表面处的土颗粒接触有效自重应力为【0】！\n上覆数十米海水仅产生各向均等的静水压力，不属于土颗粒自重。海底以下自重仅按海底面以下土层的浮重度与埋深计算。",
      "trap": "海底表面的土颗粒有效自重应力为 0，上覆水不产生土颗粒自重。",
      "moduleId": "m3",
      "moduleNum": "03",
      "moduleTitle": "第3章 土体中的应力计算",
      "sectionId": "sec-03-1",
      "sectionTitle": "3.1 概述",
      "type": "trap",
      "typeLabel": "⚠️ 易错雷区"
    },
    {
      "id": "pro-fc-m3-6",
      "subjectId": "soil",
      "shortName": "基础受偏心荷载时，小偏心（e ≤ b",
      "fullTitle": "基础受偏心荷载时，小偏心（e ≤ b/6）最大与最小基底压力公式是什么？",
      "answer": "公式：\n$$p_{max, min} = \\frac{F_k + G_k}{A} \\left(1 \\pm \\frac{6e}{b}\\right)$$\n全截面受压，呈梯形分布，边缘 $p_{min} > 0$。",
      "trap": "核心截面界限为 e ≤ b/6！",
      "moduleId": "m3",
      "moduleNum": "03",
      "moduleTitle": "第3章 土体中的应力计算",
      "sectionId": "sec-03-1",
      "sectionTitle": "3.1 概述",
      "type": "formula",
      "typeLabel": "📐 必备公式"
    },
    {
      "id": "pro-fc-m3-7",
      "subjectId": "soil",
      "shortName": "当偏心矩 e > b/6（大偏心）时",
      "fullTitle": "当偏心矩 e > b/6（大偏心）时，基底压力为什么不能用小偏心公式？重分布最大压力公式是什么？",
      "answer": "1. 原因：土体不能承受拉应力，小偏心公式计算出的 $p_{min} < 0$（拉力）在实际中表现为基底与土体脱开产生应力重分布。\n2. 重分布公式：\n$$p_{max} = \\frac{2(F_k + G_k)}{3 l (b/2 - e)}$$",
      "trap": "土不能受拉！大偏心 e > b/6 必须按重分布公式计算。",
      "moduleId": "m3",
      "moduleNum": "03",
      "moduleTitle": "第3章 土体中的应力计算",
      "sectionId": "sec-03-1",
      "sectionTitle": "3.1 概述",
      "type": "formula",
      "typeLabel": "📐 必备公式"
    },
    {
      "id": "pro-fc-m3-8",
      "subjectId": "soil",
      "shortName": "避坑题眼",
      "fullTitle": "【避坑题眼】基础底面压力验算规范控制准则是什么？偏心时平均应力与最大边缘应力分别不能超过多少？",
      "answer": "规范双控准则：\n1. 轴心受压：$$p_k \\le f_a$$\n2. 偏心受压必须【同时满足】：\n• 基底平均压力：$$p_k \\le f_a$$\n• 基底边缘最大压力：$$p_{kmax} \\le 1.2 f_a$$",
      "trap": "偏心时平均值不能超 fa，边缘最大值不能超 1.2fa！",
      "moduleId": "m3",
      "moduleNum": "03",
      "moduleTitle": "第3章 土体中的应力计算",
      "sectionId": "sec-03-1",
      "sectionTitle": "3.1 概述",
      "type": "trap",
      "typeLabel": "⚠️ 易错雷区"
    },
    {
      "id": "pro-fc-m3-9",
      "subjectId": "soil",
      "shortName": "什么是基底附加压力 p0？为什么增加",
      "fullTitle": "什么是基底附加压力 p0？为什么增加基础埋深能减小附加压力？",
      "answer": "1. 概念：基底附加压力是基底总压力减去基础底面标高处原状土的有效自重应力。\n2. 减小机理：基础埋深越深，开挖卸去的土体自重越多（补偿效应），基底净增加的附加荷载相应减小。",
      "trap": "附加压力是引起地基剪切破坏与沉降变形的根本外因！",
      "moduleId": "m3",
      "moduleNum": "03",
      "moduleTitle": "第3章 土体中的应力计算",
      "sectionId": "sec-03-1",
      "sectionTitle": "3.1 概述",
      "type": "concept",
      "typeLabel": "🧠 知识导图"
    },
    {
      "id": "pro-fc-m3-10",
      "subjectId": "soil",
      "shortName": "矩形均布荷载角点法计算附加应力时，矩",
      "fullTitle": "矩形均布荷载角点法计算附加应力时，矩形中心点下的附加应力系数是单只角点的几倍？",
      "answer": "【4 倍】！\n因为矩形中心点等同于 4 个尺寸为 $b/2 \\times l/2$ 的子矩形公共角点之和，故相同深度处中心点附加应力系数是单一角点的整整 4 倍。",
      "trap": "中心点系数必乘 4，查表参数取 b/2 与 l/2！",
      "moduleId": "m3",
      "moduleNum": "03",
      "moduleTitle": "第3章 土体中的应力计算",
      "sectionId": "sec-03-1",
      "sectionTitle": "3.1 概述",
      "type": "formula",
      "typeLabel": "📐 必备公式"
    },
    {
      "id": "pro-fc-m3-11",
      "subjectId": "soil",
      "shortName": "避坑题眼",
      "fullTitle": "【避坑题眼】矩形三角形分布荷载查表计算附加应力时，边长 b 的选取有何强制规定？",
      "answer": "【规范特殊规定】：\n在三角形分布荷载应力系数查表公式中，自变量参数 $b$，【严格规定指三角形分布荷载沿荷载变化方向的基础边长】！\n即使该边长数值大于另一边长，也必须严格将其取为计算基准 $b$。",
      "trap": "三角形荷载的 b 必须是沿荷载变化斜率方向的边长！",
      "moduleId": "m3",
      "moduleNum": "03",
      "moduleTitle": "第3章 土体中的应力计算",
      "sectionId": "sec-03-1",
      "sectionTitle": "3.1 概述",
      "type": "trap",
      "typeLabel": "⚠️ 易错雷区"
    },
    {
      "id": "pro-fc-m3-12",
      "subjectId": "soil",
      "shortName": "避坑题眼",
      "fullTitle": "【避坑题眼】土体中微观传递的有效应力能否通过测试仪器在现场直接测量？",
      "answer": "【不能直接测量】！\n有效应力是假想的通过土颗粒接触面传递的宏观统计应力，工程仪器只能实测【总应力 $\\sigma$】和【孔隙水压力 $u$】，有效应力必须由公式 $\\sigma' = \\sigma - u$ 间接计算得出。",
      "trap": "有效应力是间接算出来的，仪器直接测出的是总应力和孔压。",
      "moduleId": "m3",
      "moduleNum": "03",
      "moduleTitle": "第3章 土体中的应力计算",
      "sectionId": "sec-03-1",
      "sectionTitle": "3.1 概述",
      "type": "trap",
      "typeLabel": "⚠️ 易错雷区"
    },
    {
      "id": "pro-fc-m3-13",
      "subjectId": "soil",
      "shortName": "斯肯普顿公式表达式是什么？当埋深 d",
      "fullTitle": "斯肯普顿公式表达式是什么？当埋深 d=0 时条形基础承载力系数 Nc 是多少？",
      "answer": "1. 公式：$$P_u = c_u N_c + \\gamma_m d$$\n2. 承载力系数 $N_c$：\n• 当埋深 $d = 0$ 时：$$N_c = 5.14$$\n• 随埋深比增大，条形基础饱和上限为 $N_c = 7.5$。",
      "trap": "埋深为 0 时 Nc = 5.14！",
      "moduleId": "m3",
      "moduleNum": "03",
      "moduleTitle": "第3章 土体中的应力计算",
      "sectionId": "sec-03-1",
      "sectionTitle": "3.1 概述",
      "type": "formula",
      "typeLabel": "📐 必备公式"
    },
    {
      "id": "pro-fc-m4-1",
      "subjectId": "soil",
      "shortName": "避坑题眼",
      "fullTitle": "【避坑题眼】地下水位持续下降后，土中有效自重应力如何变化？对工程有什么危害？",
      "answer": "有效自重应力【显著增大】！\n因为水下土体原本受浮力（$\\gamma'$），水位下降后变为天然重度 $\\gamma$，孔压减小，土骨架压力骤增，诱发大面积地面沉降！",
      "trap": "城市超量开采地下水导致有效应力增加，是地面沉降的主因！",
      "moduleId": "m4",
      "moduleNum": "04",
      "moduleTitle": "第4章 土的变形特性和地基沉降计算",
      "sectionId": "sec-04-1",
      "sectionTitle": "4.1 土的变形特性试验方法",
      "type": "trap",
      "typeLabel": "⚠️ 易错雷区"
    },
    {
      "id": "pro-fc-m4-2",
      "subjectId": "soil",
      "shortName": "完全柔性基础在均布荷载作用下，基底反",
      "fullTitle": "完全柔性基础在均布荷载作用下，基底反力与沉降分布形状分别呈什么形状？",
      "answer": "• 基底反力分布：与上部荷载形状完全一致（均布荷载下反力各处均布）；\n• 地基沉降变形：呈现中间大、边缘小的【碟形（凹曲形）】。",
      "trap": "柔性基础反力同荷载分布，但变形呈碟形。",
      "moduleId": "m4",
      "moduleNum": "04",
      "moduleTitle": "第4章 土的变形特性和地基沉降计算",
      "sectionId": "sec-04-1",
      "sectionTitle": "4.1 土的变形特性试验方法",
      "type": "concept",
      "typeLabel": "🧠 知识导图"
    },
    {
      "id": "pro-fc-m4-3",
      "subjectId": "soil",
      "shortName": "避坑题眼",
      "fullTitle": "【避坑题眼】基础底面宽度 b 对附加应力在地基中的扩散深度有何控制影响？",
      "answer": "【主控控制影响】：\n在基底附加压力 $p_0$ 相同、埋深相同时，【基础底面宽度 b 越大的基础，其附加应力在地基中向深处扩散的有效深度范围越大】，产生的沉降压缩层厚度也越深！",
      "trap": "宽度 b 越大，附加应力影响深度越深、沉降范围越大！",
      "moduleId": "m4",
      "moduleNum": "04",
      "moduleTitle": "第4章 土的变形特性和地基沉降计算",
      "sectionId": "sec-04-1",
      "sectionTitle": "4.1 土的变形特性试验方法",
      "type": "trap",
      "typeLabel": "⚠️ 易错雷区"
    },
    {
      "id": "pro-fc-m4-4",
      "subjectId": "soil",
      "shortName": "为什么孔隙水压力被称为“中性应力”？",
      "fullTitle": "为什么孔隙水压力被称为“中性应力”？它能否引起土体的剪切变形或固结压缩？",
      "answer": "原因：孔隙水是流体不承受剪应力，水压在空间各向均等，只能使坚硬土颗粒微观受等静水压，不会引起土骨架产生任何相对滑移或宏观体积压缩，因此称为【中性应力】。孔压对强度和变形没有直接贡献。",
      "trap": "孔隙水压力称为中性应力，不产生剪切变形。",
      "moduleId": "m4",
      "moduleNum": "04",
      "moduleTitle": "第4章 土的变形特性和地基沉降计算",
      "sectionId": "sec-04-1",
      "sectionTitle": "4.1 土的变形特性试验方法",
      "type": "concept",
      "typeLabel": "🧠 知识导图"
    },
    {
      "id": "pro-fc-m4-5",
      "subjectId": "soil",
      "shortName": "饱和土地基在快速加荷瞬间（t=0）和",
      "fullTitle": "饱和土地基在快速加荷瞬间（t=0）和固结完成终点（t→∞），外载应力增量分别由谁承担？",
      "answer": "• 加荷瞬间 ($t = 0$)：孔隙水来不及排出，外载全部转化为超静孔隙水压（$\\Delta u = \\Delta \\sigma$），有效应力增量 $\\Delta \\sigma' = 0$；\n• 固结终点 ($t \\to \\infty$)：超孔压完全消散为零（$\\Delta u = 0$），外载全部转化为有效应力（$\\Delta \\sigma' = \\Delta \\sigma$）。",
      "trap": "初始瞬间有效应力增量为零，强度不增长。",
      "moduleId": "m4",
      "moduleNum": "04",
      "moduleTitle": "第4章 土的变形特性和地基沉降计算",
      "sectionId": "sec-04-1",
      "sectionTitle": "4.1 土的变形特性试验方法",
      "type": "formula",
      "typeLabel": "📐 必备公式"
    },
    {
      "id": "pro-fc-m4-6",
      "subjectId": "soil",
      "shortName": "土体受荷发生压缩变形的根本力学原因是",
      "fullTitle": "土体受荷发生压缩变形的根本力学原因是什么？土粒本身和水能被压缩吗？",
      "answer": "1. 根本原因：土中孔隙水的排出与孔隙体积的压缩减小，是【土体变形沉降的根本原因】！\n2. 颗粒与水：固体土颗粒自身压缩量极微（忽略不计），孔隙水本身不可压缩。",
      "trap": "沉降的本质是孔隙体积变小和孔隙水被挤出，土粒自身几乎不可压缩。",
      "moduleId": "m4",
      "moduleNum": "04",
      "moduleTitle": "第4章 土的变形特性和地基沉降计算",
      "sectionId": "sec-04-1",
      "sectionTitle": "4.1 土的变形特性试验方法",
      "type": "concept",
      "typeLabel": "🧠 知识导图"
    },
    {
      "id": "pro-fc-m4-7",
      "subjectId": "soil",
      "shortName": "压缩系数 a1-2 的定义公式是什么",
      "fullTitle": "压缩系数 a1-2 的定义公式是什么？低、中、高压缩性土的界限值分别是多少？",
      "answer": "1. 公式：$$a = -\\frac{\\Delta e}{\\Delta p} = \\frac{e_1 - e_2}{p_2 - p_1}$$\n2. 评价标准（压力 100~200 kPa 范围）：\n• 低压缩性土：$$a_{1-2} < 0.1\\text{ MPa}^{-1}$$\n• 中压缩性土：$$0.1 \\le a_{1-2} < 0.5\\text{ MPa}^{-1}$$\n• 高压缩性土：$$a_{1-2} \\ge 0.5\\text{ MPa}^{-1}$$",
      "trap": "压缩系数 a1-2 越大，土的压缩性越高！",
      "moduleId": "m4",
      "moduleNum": "04",
      "moduleTitle": "第4章 土的变形特性和地基沉降计算",
      "sectionId": "sec-04-1",
      "sectionTitle": "4.1 土的变形特性试验方法",
      "type": "formula",
      "typeLabel": "📐 必备公式"
    },
    {
      "id": "pro-fc-m4-8",
      "subjectId": "soil",
      "shortName": "侧限压缩模量 Es 与压缩系数 a ",
      "fullTitle": "侧限压缩模量 Es 与压缩系数 a 的换算公式是什么？单位是什么？",
      "answer": "换算公式：\n$$E_s = \\frac{1 + e_0}{a} = \\frac{1}{m_v}$$\n• $e_0$: 初始孔隙比\n• $m_v$: 体积压缩系数\n• 单位为 $\\text{MPa}$（$E_s$ 越大，土抗压缩刚度越高，压缩性越小）。",
      "trap": "Es 越大压缩性越低；低压缩性土 Es > 15 MPa，高压缩性土 Es ≤ 4 MPa。",
      "moduleId": "m4",
      "moduleNum": "04",
      "moduleTitle": "第4章 土的变形特性和地基沉降计算",
      "sectionId": "sec-04-1",
      "sectionTitle": "4.1 土的变形特性试验方法",
      "type": "formula",
      "typeLabel": "📐 必备公式"
    },
    {
      "id": "pro-fc-m4-9",
      "subjectId": "soil",
      "shortName": "避坑题眼",
      "fullTitle": "【避坑题眼】原位载荷试验变形模量 E0 与室内压缩模量 Es 的大小关系是什么？哪个通常更大？",
      "answer": "【核心大小关系】：\n$$E_0 = \\beta E_s \\quad (\\beta < 1)$$\n原位变形模量 $E_0$ 通常【小于】室内压缩模量 $E_s$！\n原因：现场三维受荷允许土体产生横向剪切膨胀侧移，变形量更大，故刚度模量相对偏小。",
      "trap": "常考判断题：原位变形模量 E0 通常小于室内压缩模量 Es！",
      "moduleId": "m4",
      "moduleNum": "04",
      "moduleTitle": "第4章 土的变形特性和地基沉降计算",
      "sectionId": "sec-04-1",
      "sectionTitle": "4.1 土的变形特性试验方法",
      "type": "trap",
      "typeLabel": "⚠️ 易错雷区"
    },
    {
      "id": "pro-fc-m4-10",
      "subjectId": "soil",
      "shortName": "避坑题眼",
      "fullTitle": "【避坑题眼】原位浅层平板载荷试验终止加载的判据有哪些？沉降比 s/b 达到多少终止？",
      "answer": "四大终止判据：\n1. 承压板周围土体明显隆起或挤出\n2. 24h 沉降不稳定下来\n3. 某级荷载沉降量急剧陡增（$> $ 前一级的 5 倍）\n4. 总沉降与承压板边长（或直径）之比：$$s / b \\ge 0.06$$！",
      "trap": "相对沉降终止判据是 s/b ≥ 0.06！",
      "moduleId": "m4",
      "moduleNum": "04",
      "moduleTitle": "第4章 土的变形特性和地基沉降计算",
      "sectionId": "sec-04-1",
      "sectionTitle": "4.1 土的变形特性试验方法",
      "type": "trap",
      "typeLabel": "⚠️ 易错雷区"
    },
    {
      "id": "pro-fc-m4-11",
      "subjectId": "soil",
      "shortName": "土的压缩模量 Es 与变形模量 E0",
      "fullTitle": "土的压缩模量 Es 与变形模量 E0 的区别是什么？两者换算关系及大小如何？",
      "answer": "1. 试验条件区别：\n• 压缩模量 $E_s$：室内【侧限】压缩试验测得（侧向应变 $\\varepsilon_x = \\varepsilon_y = 0$）\n• 变形模量 $E_0$：现场载荷板【无侧限约束】试验测得\n2. 理论换算：$$E_s = \\beta E_0$$\n（$\\beta = 1 - \\frac{2\\mu^2}{1 - \\mu} > 1$）\n3. 大小关系：$$E_s > E_0$$（侧限约束使抗压刚度明显增加）。",
      "trap": "Es 必然大于 E0！因为侧向受限变形更小、刚度更大。",
      "moduleId": "m4",
      "moduleNum": "04",
      "moduleTitle": "第4章 土的变形特性和地基沉降计算",
      "sectionId": "sec-04-1",
      "sectionTitle": "4.1 土的变形特性试验方法",
      "type": "formula",
      "typeLabel": "📐 必备公式"
    },
    {
      "id": "pro-fc-m4-12",
      "subjectId": "soil",
      "shortName": "先期固结压力 σc 的地质含义是什么",
      "fullTitle": "先期固结压力 σc 的地质含义是什么？室内用什么作图法确定？",
      "answer": "1. 地质含义：土层在地质历史上曾经承受过的【最大有效自重压力】。\n2. 作图法：在室内高质量原状土的高压 $e - \\lg p$ 曲线上，采用【卡萨格兰德（Casagrande）法】作图确定。",
      "trap": "卡萨格兰德法在 e-lgp 曲线上找曲率最大（半径最小）点作图！",
      "moduleId": "m4",
      "moduleNum": "04",
      "moduleTitle": "第4章 土的变形特性和地基沉降计算",
      "sectionId": "sec-04-1",
      "sectionTitle": "4.1 土的变形特性试验方法",
      "type": "concept",
      "typeLabel": "🧠 知识导图"
    },
    {
      "id": "pro-fc-m4-13",
      "subjectId": "soil",
      "shortName": "超固结比 OCR 的定义公式是什么？",
      "fullTitle": "超固结比 OCR 的定义公式是什么？正常固结土与超固结土的 OCR 值分别是多少？",
      "answer": "1. 公式：$$OCR = \\frac{\\sigma_c}{\\sigma_s} = \\frac{\\text{先期固结压力}}{\\text{当前天然有效自重应力}}$$\n2. 判据界限：\n• 正常固结土 (NC)：$$OCR = 1$$\n• 超固结土 (OC)：$$OCR > 1$$（历史上受过更大压，密实，沉降极小）",
      "trap": "OCR = 1 为正常固结，OCR > 1 为超固结！",
      "moduleId": "m4",
      "moduleNum": "04",
      "moduleTitle": "第4章 土的变形特性和地基沉降计算",
      "sectionId": "sec-04-1",
      "sectionTitle": "4.1 土的变形特性试验方法",
      "type": "formula",
      "typeLabel": "📐 必备公式"
    },
    {
      "id": "pro-fc-m4-14",
      "subjectId": "soil",
      "shortName": "避坑题眼",
      "fullTitle": "【避坑题眼】超固结土的回弹再压缩指数 Cs 与压缩指数 Cc 的大小关系如何？",
      "answer": "【高频考点】：\n超固结土在荷载未超过先期固结压力时（$p \\le \\sigma_c$），其回弹再压缩指数 $C_s$ 远小于正常压缩指数 $C_c$：\n$$C_s \\approx \\left(\\frac{1}{10} \\sim \\frac{1}{5}\\right) C_c$$\n因此超固结土在荷载不超过 $\\sigma_c$ 时沉降非常微小！",
      "trap": "Cs 只有 Cc 的 1/10 ~ 1/5，超固结土初期变形极小！",
      "moduleId": "m4",
      "moduleNum": "04",
      "moduleTitle": "第4章 土的变形特性和地基沉降计算",
      "sectionId": "sec-04-1",
      "sectionTitle": "4.1 土的变形特性试验方法",
      "type": "trap",
      "typeLabel": "⚠️ 易错雷区"
    },
    {
      "id": "pro-fc-m4-15",
      "subjectId": "soil",
      "shortName": "黏性土地基总沉降包含哪三大力学组分？",
      "fullTitle": "黏性土地基总沉降包含哪三大力学组分？哪一组分占绝大部分？",
      "answer": "总沉降三组分体系：\n$$s = s_d + s_c + s_s$$\n• 瞬时沉降 $s_d$: 剪切畸变引起\n• 主固结沉降 $s_c$: 超孔压消散孔隙压缩引起，【占总沉降绝大部分】\n• 次固结沉降 $s_s$: 骨架恒压下蠕变流变引起。",
      "trap": "主固结沉降 sc 占黏性土总沉降的绝对大头。",
      "moduleId": "m4",
      "moduleNum": "04",
      "moduleTitle": "第4章 土的变形特性和地基沉降计算",
      "sectionId": "sec-04-1",
      "sectionTitle": "4.1 土的变形特性试验方法",
      "type": "concept",
      "typeLabel": "🧠 知识导图"
    },
    {
      "id": "pro-fc-m4-16",
      "subjectId": "soil",
      "shortName": "单一受压土层基于孔隙比变化的沉降量基",
      "fullTitle": "单一受压土层基于孔隙比变化的沉降量基本公式是什么？",
      "answer": "计算公式：\n$$s = \\frac{e_1 - e_2}{1 + e_1} H = \\frac{a}{1 + e_1} p \\cdot H = \\frac{p \\cdot H}{E_s}$$\n（$H$: 土层总厚度; $e_1$: 受压前初始孔隙比; $e_2$: 受压稳定后孔隙比）。",
      "trap": "分母必须是 (1 + e1)，即变形前的初始孔隙比！",
      "moduleId": "m4",
      "moduleNum": "04",
      "moduleTitle": "第4章 土的变形特性和地基沉降计算",
      "sectionId": "sec-04-1",
      "sectionTitle": "4.1 土的变形特性试验方法",
      "type": "formula",
      "typeLabel": "📐 必备公式"
    },
    {
      "id": "pro-fc-m4-17",
      "subjectId": "soil",
      "shortName": "规范改进分层总和法的计算公式是什么？",
      "fullTitle": "规范改进分层总和法的计算公式是什么？经验系数 ψs 查什么确定？",
      "answer": "1. 计算公式：\n$$s = \\psi_s \\sum_{i=1}^n \\frac{p_0}{E_{si}} (z_i \\bar{\\alpha}_i - z_{i-1} \\bar{\\alpha}_{i-1})$$\n2. 经验系数 $\\psi_s$：根据基底附加压力 $p_0$ 与计算深度范围内压缩模量当量值 $\\bar{E}_s$ 查规范表选取。",
      "trap": "采用基底附加压力 p0 计算，分层厚度一般 ≤ 0.6b 且 ≤ 2m。",
      "moduleId": "m4",
      "moduleNum": "04",
      "moduleTitle": "第4章 土的变形特性和地基沉降计算",
      "sectionId": "sec-04-1",
      "sectionTitle": "4.1 土的变形特性试验方法",
      "type": "formula",
      "typeLabel": "📐 必备公式"
    },
    {
      "id": "pro-fc-m4-18",
      "subjectId": "soil",
      "shortName": "避坑题眼",
      "fullTitle": "【避坑题眼】规范分层总和法中，地基变形计算深度 zn（压缩层下限）的判据是什么？软弱黏土收严为多少？",
      "answer": "【规范硬性控制判据】：\n计算深度 $z_n$ 处计算厚度范围内的附加应力与自重应力比值满足：\n$$\\Delta \\sigma_z \\le 0.2 \\sigma_{cz}$$\n【关键陷阱】：若该深度处为【软弱黏性土层】，判据收严为：\n$$\\Delta \\sigma_z \\le 0.1 \\sigma_{cz}$$！",
      "trap": "一般土层比值为 0.2；软弱黏性土层比值收严为 0.1！",
      "moduleId": "m4",
      "moduleNum": "04",
      "moduleTitle": "第4章 土的变形特性和地基沉降计算",
      "sectionId": "sec-04-1",
      "sectionTitle": "4.1 土的变形特性试验方法",
      "type": "trap",
      "typeLabel": "⚠️ 易错雷区"
    },
    {
      "id": "pro-fc-m4-19",
      "subjectId": "soil",
      "shortName": "规范分层总和法中，地基沉降计算深度（",
      "fullTitle": "规范分层总和法中，地基沉降计算深度（压缩层下限）zn 的具体判定准则是什么？",
      "answer": "【计算深度 $z_n$ 判定标准】：\n最后一层计算厚度 $\\Delta z$ 的计算沉降量 $\\Delta s'_n$ 满足：\n$$\\Delta s'_n \\le 0.025 \\sum_{i=1}^n \\Delta s'_i$$\n（即该层沉降量不大于上面总沉降量的 $2.5\\%$）。若遇基岩，则取至基岩表面。",
      "trap": "判据界限是 2.5%（0.025），不是 5% 或 1%！",
      "moduleId": "m4",
      "moduleNum": "04",
      "moduleTitle": "第4章 土的变形特性和地基沉降计算",
      "sectionId": "sec-04-1",
      "sectionTitle": "4.1 土的变形特性试验方法",
      "type": "formula",
      "typeLabel": "📐 必备公式"
    },
    {
      "id": "pro-fc-m4-20",
      "subjectId": "soil",
      "shortName": "土的固结系数 Cv 计算公式是什么？",
      "fullTitle": "土的固结系数 Cv 计算公式是什么？渗透性 k 越大对固结速度有何影响？",
      "answer": "1. 固结系数公式：\n$$C_v = \\frac{k (1 + e)}{a \\gamma_w} = \\frac{k E_s}{\\gamma_w}$$\n2. 规律：渗透系数 $k$ 越大、压缩模量 $E_s$ 越高（压缩系数 $a$ 越小），固结系数 $C_v$ 越大，地基排水固结和沉降完成越快！",
      "trap": "Cv 正比于渗透系数 k 和压缩模量 Es！",
      "moduleId": "m4",
      "moduleNum": "04",
      "moduleTitle": "第4章 土的变形特性和地基沉降计算",
      "sectionId": "sec-04-1",
      "sectionTitle": "4.1 土的变形特性试验方法",
      "type": "formula",
      "typeLabel": "📐 必备公式"
    },
    {
      "id": "pro-fc-m4-21",
      "subjectId": "soil",
      "shortName": "时间因数 Tv 计算公式是什么？单面",
      "fullTitle": "时间因数 Tv 计算公式是什么？单面排水与双面排水的最大排水距离 H 分别取多少？",
      "answer": "1. 时间因数公式：$$T_v = \\frac{C_v t}{H^2}$$\n2. 排水距离 $H$：\n• 双面排水：土层上下两面均透水，$$H = H_0 / 2$$\n• 单面排水：仅一面透水另一面不透水，$$H = H_0$$",
      "trap": "双面排水 H 是半厚度 H0/2；单面排水 H 是全厚度 H0！",
      "moduleId": "m4",
      "moduleNum": "04",
      "moduleTitle": "第4章 土的变形特性和地基沉降计算",
      "sectionId": "sec-04-1",
      "sectionTitle": "4.1 土的变形特性试验方法",
      "type": "formula",
      "typeLabel": "📐 必备公式"
    },
    {
      "id": "pro-fc-m4-22",
      "subjectId": "soil",
      "shortName": "避坑题眼",
      "fullTitle": "【避坑题眼】在土层厚度与固结系数相同时，达到相同固结度时单面排水所需时间是双面排水的几倍？为什么？",
      "answer": "【整整 4 倍】！\n因为 $t = \\frac{T_v H^2}{C_v}$，固结时间与排水距离的平方成正比：\n$$\\frac{t_{\\text{单面}}}{t_{\\text{双面}}} = \\frac{H_0^2}{(H_0/2)^2} = 4$$",
      "trap": "单面排水时间是双面排水的整整 4 倍（平方反比关系）！",
      "moduleId": "m4",
      "moduleNum": "04",
      "moduleTitle": "第4章 土的变形特性和地基沉降计算",
      "sectionId": "sec-04-1",
      "sectionTitle": "4.1 土的变形特性试验方法",
      "type": "trap",
      "typeLabel": "⚠️ 易错雷区"
    },
    {
      "id": "pro-fc-m4-23",
      "subjectId": "soil",
      "shortName": "避坑题眼",
      "fullTitle": "【避坑题眼】为什么单纯加大上部预压荷载不能缩短土层固结所需的时间？缩短固结周期的唯一有效手段是什么？",
      "answer": "1. 原因：由 $t = T_v H^2 / C_v$ 可知，达到规定固结度所需时间只与排水距离 $H$ 和固结系数 $C_v$ 有关，与荷载大小无关！加荷载只能增大总沉降量。\n2. 缩短周期唯一手段：【减小排水距离 H】（如打入塑料排水带、缩短砂井间距）。",
      "trap": "加大荷载无法缩短固结时间！缩短工期唯有缩短排水距离 H。",
      "moduleId": "m4",
      "moduleNum": "04",
      "moduleTitle": "第4章 土的变形特性和地基沉降计算",
      "sectionId": "sec-04-1",
      "sectionTitle": "4.1 土的变形特性试验方法",
      "type": "trap",
      "typeLabel": "⚠️ 易错雷区"
    },
    {
      "id": "pro-fc-m5-1",
      "subjectId": "soil",
      "shortName": "土的灵敏度 St 的定义公式是什么？",
      "fullTitle": "土的灵敏度 St 的定义公式是什么？反映土体的什么力学特性？",
      "answer": "1. 定义公式：\n$$S_t = \\frac{q_u}{q_{ur}}$$\n（$q_u$: 原状土无侧限抗压强度; $q_{ur}$: 重塑土无侧限抗压强度）\n2. 物理意义：反映黏性土原状结构强弱，以及天然结构受扰动破坏后抗剪强度的衰减程度。",
      "trap": "灵敏度越大，受施工扰动后承载力跌落越剧烈！",
      "moduleId": "m5",
      "moduleNum": "05",
      "moduleTitle": "第5章 土的抗剪强度",
      "sectionId": "sec-05-3",
      "sectionTitle": "5.3 土的抗剪强度的测定试验",
      "type": "formula",
      "typeLabel": "📐 必备公式"
    },
    {
      "id": "pro-fc-m5-2",
      "subjectId": "soil",
      "shortName": "绝对刚性基础在弹性黏性土地基与无黏性",
      "fullTitle": "绝对刚性基础在弹性黏性土地基与无黏性砂土地基上，基底反力分别呈什么形状？",
      "answer": "• 黏性土与弹性地基：边缘受侧向剪切约束变形小，反力呈中间小、边缘极大的【马鞍形】；\n• 砂土地基：边缘无侧限抗剪强度趋于零，反力呈中间大、两端小的【倒抛物线形 / 钟形】。",
      "trap": "刚性基础黏性土反力为马鞍形，砂土为倒抛物线形！",
      "moduleId": "m5",
      "moduleNum": "05",
      "moduleTitle": "第5章 土的抗剪强度",
      "sectionId": "sec-05-3",
      "sectionTitle": "5.3 土的抗剪强度的测定试验",
      "type": "concept",
      "typeLabel": "🧠 知识导图"
    },
    {
      "id": "pro-fc-m5-3",
      "subjectId": "soil",
      "shortName": "太沙基有效应力原理的核心平衡公式是什",
      "fullTitle": "太沙基有效应力原理的核心平衡公式是什么？土的变形和强度取决于什么应力？",
      "answer": "1. 核心平衡公式：\n$$\\sigma = \\sigma' + u \\iff \\sigma' = \\sigma - u$$\n2. 决定律：土体的体积变形与抗剪强度，【完全且唯一取决于土骨架所承担的有效应力 $\\sigma'$】！",
      "trap": "总应力增加如果不转化为有效应力，土的抗剪强度就不会增长！",
      "moduleId": "m5",
      "moduleNum": "05",
      "moduleTitle": "第5章 土的抗剪强度",
      "sectionId": "sec-05-3",
      "sectionTitle": "5.3 土的抗剪强度的测定试验",
      "type": "concept",
      "typeLabel": "🧠 知识导图"
    },
    {
      "id": "pro-fc-m5-4",
      "subjectId": "soil",
      "shortName": "斯肯普顿（Skempton）极限承载",
      "fullTitle": "斯肯普顿（Skempton）极限承载力公式适用于什么土质？抗剪强度假定是什么？",
      "answer": "适用于饱和软黏土地基在【不排水快剪条件（$\\varphi_u = 0$）】下的承载力计算，内摩擦角为零，完全依靠不排水黏聚力 $c_u$ 承担荷载。",
      "trap": "斯肯普顿公式专为饱和软黏土 φu=0 设计！",
      "moduleId": "m5",
      "moduleNum": "05",
      "moduleTitle": "第5章 土的抗剪强度",
      "sectionId": "sec-05-3",
      "sectionTitle": "5.3 土的抗剪强度的测定试验",
      "type": "concept",
      "typeLabel": "🧠 知识导图"
    },
    {
      "id": "pro-fc-m5-5",
      "subjectId": "soil",
      "shortName": "避坑题眼",
      "fullTitle": "【避坑题眼】土体发生剪切滑移破坏的面，与大主应力 σ1 作用面的夹角是多少？是45°平面吗？为什么？",
      "answer": "【经典命题陷阱】：\n夹角为：$$\\alpha_f = 45^\\circ + \\frac{\\varphi}{2}$$\n【绝不是剪应力最大的 45° 平面】！\n因为虽然 45° 面上剪应力最大，但该面上法向压应力也大导致抗剪强度也大。在 $45^\\circ + \\varphi/2$ 斜截面上，【剪应力与抗剪强度的比值】率先达到极值极限，故率先破坏！",
      "trap": "剪切破坏面方位角是 45° + φ/2，绝对不是 45°！",
      "moduleId": "m5",
      "moduleNum": "05",
      "moduleTitle": "第5章 土的抗剪强度",
      "sectionId": "sec-05-3",
      "sectionTitle": "5.3 土的抗剪强度的测定试验",
      "type": "trap",
      "typeLabel": "⚠️ 易错雷区"
    },
    {
      "id": "pro-fc-m5-6",
      "subjectId": "soil",
      "shortName": "避坑题眼",
      "fullTitle": "【避坑题眼】剪切破坏面与小主应力 σ3 作用面的夹角是多少？",
      "answer": "与小主应力 $\\sigma_3$ 作用面的夹角为：\n$$90^\\circ - \\left(45^\\circ + \\frac{\\varphi}{2}\\right) = 45^\\circ - \\frac{\\varphi}{2}$$",
      "trap": "与 σ1 作用面夹角为 45°+φ/2；与 σ3 作用面夹角为 45°-φ/2！",
      "moduleId": "m5",
      "moduleNum": "05",
      "moduleTitle": "第5章 土的抗剪强度",
      "sectionId": "sec-05-1",
      "sectionTitle": "5.1 概述",
      "type": "trap",
      "typeLabel": "⚠️ 易错雷区"
    },
    {
      "id": "pro-fc-m5-7",
      "subjectId": "soil",
      "shortName": "直剪快剪(Q)、固结快剪(CQ)、慢",
      "fullTitle": "直剪快剪(Q)、固结快剪(CQ)、慢剪(S) 分别对应三轴试验的哪种试验方法？",
      "answer": "对应关系：\n• 直剪快剪 (Q) $\\Leftrightarrow$ 三轴不固结不排水剪 (UU 试验)\n• 直剪固结快剪 (CQ) $\\Leftrightarrow$ 三轴固结不排水剪 (CU 试验)\n• 直剪慢剪 (S) $\\Leftrightarrow$ 三轴固结排水剪 (CD 试验)",
      "trap": "UU对应快剪，CU对应固结快剪，CD对应慢剪。",
      "moduleId": "m5",
      "moduleNum": "05",
      "moduleTitle": "第5章 土的抗剪强度",
      "sectionId": "sec-05-1",
      "sectionTitle": "5.1 概述",
      "type": "concept",
      "typeLabel": "🧠 知识导图"
    },
    {
      "id": "pro-fc-m5-8",
      "subjectId": "soil",
      "shortName": "现场十字板剪切试验（VST）测得的是",
      "fullTitle": "现场十字板剪切试验（VST）测得的是土体的什么抗剪强度指标？适用于什么土层？",
      "answer": "1. 测得指标：实测得到的是土体的【不排水抗剪强度 $c_u$】！\n2. 适用土质：适用于原状取土极其困难的深厚【饱和软黏土、淤泥及淤泥质土】。",
      "trap": "十字板剪切试验实测的是不排水抗剪强度 cu，不是有效强度指标。",
      "moduleId": "m5",
      "moduleNum": "05",
      "moduleTitle": "第5章 土的抗剪强度",
      "sectionId": "sec-05-3",
      "sectionTitle": "5.3 土的抗剪强度的测定试验",
      "type": "formula",
      "typeLabel": "📐 必备公式"
    },
    {
      "id": "pro-fc-m5-9",
      "subjectId": "soil",
      "shortName": "避坑题眼",
      "fullTitle": "【避坑题眼】古滑坡治理与滑坡体稳定性验算时，为什么严禁采用初始峰值强度指标？必须采用什么指标？",
      "answer": "【致命雷区】：\n滑坡历史上已经滑动破坏过，滑动面土体结构被完全破坏搓碎，抗剪强度已由初始峰值跌落至残余极限。\n因此计算滑坡治理与复核时，【必须严格采用滑裂面上的残余抗剪强度指标（Residual Strength）】，严禁采用初始峰值指标！",
      "trap": "滑坡治理计算严禁采用峰值强度，必须采用残余抗剪强度指标！",
      "moduleId": "m5",
      "moduleNum": "05",
      "moduleTitle": "第5章 土的抗剪强度",
      "sectionId": "sec-05-3",
      "sectionTitle": "5.3 土的抗剪强度的测定试验",
      "type": "trap",
      "typeLabel": "⚠️ 易错雷区"
    },
    {
      "id": "pro-fc-m6-1",
      "subjectId": "soil",
      "shortName": "避坑题眼",
      "fullTitle": "【避坑题眼】普朗特极限平衡理论的滑裂面分为哪三大区域？",
      "answer": "普朗特滑裂面三大分区：\n1. I 区 (主动朗肯区)：基底下等腰三角形，底角 $45^\\circ + \\varphi/2$\n2. II 区 (普朗特过渡区)：对数螺线辐射剪切区\n3. III 区 (被动朗肯区)：延伸至地面，滑裂面与水平面夹角 $45^\\circ - \\varphi/2$。",
      "trap": "I区底角 45°+φ/2；III区滑面角 45°-φ/2。",
      "moduleId": "m6",
      "moduleNum": "06",
      "moduleTitle": "第6章 挡土结构物上的土压力",
      "sectionId": "sec-06-1",
      "sectionTitle": "6.1 概述",
      "type": "trap",
      "typeLabel": "⚠️ 易错雷区"
    },
    {
      "id": "pro-fc-m6-2",
      "subjectId": "soil",
      "shortName": "避坑题眼",
      "fullTitle": "【避坑题眼】当基底承受倾斜偏心荷载时，水平推力对地基垂直极限承载力有何影响？",
      "answer": "【致命削弱影响】：\n外荷载倾斜角越大、水平推力越大，倾斜系数 $i$ 越小（远小于 1.0），导致垂直极限承载力出现【大幅度断崖式折减】！挡土墙、水闸必须严格验算抗滑移。",
      "trap": "水平推力极大削弱地基极限承载力！",
      "moduleId": "m6",
      "moduleNum": "06",
      "moduleTitle": "第6章 挡土结构物上的土压力",
      "sectionId": "sec-06-1",
      "sectionTitle": "6.1 概述",
      "type": "trap",
      "typeLabel": "⚠️ 易错雷区"
    },
    {
      "id": "pro-fc-m6-3",
      "subjectId": "soil",
      "shortName": "库仑定律公式是什么？无黏性土与细粒黏",
      "fullTitle": "库仑定律公式是什么？无黏性土与细粒黏性土的抗剪强度机理有何本质不同？",
      "answer": "1. 库仑公式：$$\\tau_f = c + \\sigma \\tan\\varphi$$\n2. 机理差异：\n• 无黏性砂土：$c = 0$，仅依靠颗粒间滑动摩擦和咬合摩擦承担剪力；\n• 细粒黏性土：同时具有黏聚力 $c$（胶结力、分子引力）和内摩擦力。",
      "trap": "无黏性土 c=0；抗剪强度随法向有效应力线性增大。",
      "moduleId": "m6",
      "moduleNum": "06",
      "moduleTitle": "第6章 挡土结构物上的土压力",
      "sectionId": "sec-06-1",
      "sectionTitle": "6.1 概述",
      "type": "concept",
      "typeLabel": "🧠 知识导图"
    },
    {
      "id": "pro-fc-m6-4",
      "subjectId": "soil",
      "shortName": "大主应力 σ1 与小主应力 σ3 表",
      "fullTitle": "大主应力 σ1 与小主应力 σ3 表达的莫尔-库仑极限平衡破坏方程分别是什么？",
      "answer": "相切临界极限平衡方程：\n• 大主应力：$$\\sigma_{1f} = \\sigma_3 \\tan^2\\left(45^\\circ + \\frac{\\varphi}{2}\\right) + 2c \\tan\\left(45^\\circ + \\frac{\\varphi}{2}\\right)$$\n• 小主应力：$$\\sigma_{3f} = \\sigma_1 \\tan^2\\left(45^\\circ - \\frac{\\varphi}{2}\\right) - 2c \\tan\\left(45^\\circ - \\frac{\\varphi}{2}\\right)$$",
      "trap": "极限平衡时莫尔应力圆刚好与库仑强度包线相切！",
      "moduleId": "m6",
      "moduleNum": "06",
      "moduleTitle": "第6章 挡土结构物上的土压力",
      "sectionId": "sec-06-1",
      "sectionTitle": "6.1 概述",
      "type": "formula",
      "typeLabel": "📐 必备公式"
    },
    {
      "id": "pro-fc-m6-5",
      "subjectId": "soil",
      "shortName": "主动土压力 Ea、静止土压力 E0、",
      "fullTitle": "主动土压力 Ea、静止土压力 E0、被动土压力 Ep 的墙体位移方向分别是什么？",
      "answer": "• 主动土压力 $E_a$: 墙体背离填土【向外移动】($\\Delta > 0$)\n• 静止土压力 $E_0$: 墙体刚性固定【完全无位移】($\\Delta = 0$)\n• 被动土压力 $E_p$: 外力推墙【向填土方向挤压】($\\Delta < 0$)。",
      "trap": "主动是墙外移松弛，被动是外力推墙挤密土体。",
      "moduleId": "m6",
      "moduleNum": "06",
      "moduleTitle": "第6章 挡土结构物上的土压力",
      "sectionId": "sec-06-1",
      "sectionTitle": "6.1 概述",
      "type": "concept",
      "typeLabel": "🧠 知识导图"
    },
    {
      "id": "pro-fc-m6-6",
      "subjectId": "soil",
      "shortName": "产生被动土压力所需的挤压位移量是产生",
      "fullTitle": "产生被动土压力所需的挤压位移量是产生主动土压力位移量的多少倍？",
      "answer": "【10 ~ 30 倍】！\n主动土压力所需墙顶外移量极小（砂土仅需 $0.001\\sim 0.002 H$）；而被动土压力需要极大的挤压位移量（砂土需 $0.02\\sim 0.05 H$）。",
      "trap": "被动土压力发生所需位移量远大于主动土压力（10~30倍）！",
      "moduleId": "m6",
      "moduleNum": "06",
      "moduleTitle": "第6章 挡土结构物上的土压力",
      "sectionId": "sec-06-1",
      "sectionTitle": "6.1 概述",
      "type": "concept",
      "typeLabel": "🧠 知识导图"
    },
    {
      "id": "pro-fc-m6-7",
      "subjectId": "soil",
      "shortName": "三大土压力数值大小严格排序是什么？",
      "fullTitle": "三大土压力数值大小严格排序是什么？",
      "answer": "严格排序规律：\n$$E_a < E_0 < E_p$$\n主动土压力数值最小，被动土压力数值最大！",
      "trap": "三大土压力大小：Ea < E0 < Ep！",
      "moduleId": "m6",
      "moduleNum": "06",
      "moduleTitle": "第6章 挡土结构物上的土压力",
      "sectionId": "sec-06-1",
      "sectionTitle": "6.1 概述",
      "type": "formula",
      "typeLabel": "📐 必备公式"
    },
    {
      "id": "pro-fc-m6-8",
      "subjectId": "soil",
      "shortName": "朗肯主动土压力系数 Ka 与被动土压",
      "fullTitle": "朗肯主动土压力系数 Ka 与被动土压力系数 Kp 的公式分别是什么？两者有何倒数关系？",
      "answer": "1. 公式：\n$$K_a = \\tan^2\\left(45^\\circ - \\frac{\\varphi}{2}\\right) = \\frac{1 - \\sin\\varphi}{1 + \\sin\\varphi}$$\n$$K_p = \\tan^2\\left(45^\\circ + \\frac{\\varphi}{2}\\right) = \\frac{1 + \\sin\\varphi}{1 - \\sin\\varphi}$$\n2. 倒数关系：$$K_p = \\frac{1}{K_a}$$",
      "trap": "Ka 用减号 45°-φ/2；Kp 用加号 45°+φ/2，互为倒数！",
      "moduleId": "m6",
      "moduleNum": "06",
      "moduleTitle": "第6章 挡土结构物上的土压力",
      "sectionId": "sec-06-1",
      "sectionTitle": "6.1 概述",
      "type": "formula",
      "typeLabel": "📐 必备公式"
    },
    {
      "id": "pro-fc-m6-9",
      "subjectId": "soil",
      "shortName": "黏性土填土计算朗肯主动土压力时，墙顶",
      "fullTitle": "黏性土填土计算朗肯主动土压力时，墙顶临界拉裂深度 z0 公式是什么？极限无支护垂直挖深 hcr 是多少？",
      "answer": "1. 临界拉裂深度：$$z_0 = \\frac{2c}{\\gamma \\sqrt{K_a}}$$\n2. 极限无支护垂直开挖临界高度：$$h_{cr} = 2 z_0 = \\frac{4c}{\\gamma \\sqrt{K_a}}$$",
      "trap": "临界挖深是拉裂深度的整整 2 倍！",
      "moduleId": "m6",
      "moduleNum": "06",
      "moduleTitle": "第6章 挡土结构物上的土压力",
      "sectionId": "sec-06-1",
      "sectionTitle": "6.1 概述",
      "type": "formula",
      "typeLabel": "📐 必备公式"
    },
    {
      "id": "pro-fc-m6-10",
      "subjectId": "soil",
      "shortName": "避坑题眼",
      "fullTitle": "【避坑题眼】黏性土计算总主动土压力合力时，深度 z0 范围内的负拉应力区能不能用来抵扣正压力？",
      "answer": "【严禁抵扣扣减】！\n因为土体抗拉强度极低，受拉区域早已经开裂脱开，拉应力不能真实传递，因此计算总主动土压力合力时，负拉力区【不计入】，合力仅计算正压力三角形：$$E_a = \\frac{1}{2}\\gamma(H - z_0)^2 K_a$$。",
      "trap": "土不能受拉，负应力绝不能用来扣减下部正应力！",
      "moduleId": "m6",
      "moduleNum": "06",
      "moduleTitle": "第6章 挡土结构物上的土压力",
      "sectionId": "sec-06-1",
      "sectionTitle": "6.1 概述",
      "type": "trap",
      "typeLabel": "⚠️ 易错雷区"
    },
    {
      "id": "pro-fc-m6-11",
      "subjectId": "soil",
      "shortName": "避坑题眼",
      "fullTitle": "【避坑题眼】为什么工程设计中严禁直接使用库仑平滑面被动土压力公式？",
      "answer": "【严重偏于危险】：\n实际被动滑裂面是下部对数螺线曲面。库仑假定滑裂面为平直面，导致算出的被动土压力【严重偏大 30% ~ 50%】！过高估计抗推抗力会导致工程失稳倾覆，规范严禁直接采用！",
      "trap": "库仑被动公式过高估计抗力 30%~50%，严重偏于危险，严禁直接使用！",
      "moduleId": "m6",
      "moduleNum": "06",
      "moduleTitle": "第6章 挡土结构物上的土压力",
      "sectionId": "sec-06-1",
      "sectionTitle": "6.1 概述",
      "type": "trap",
      "typeLabel": "⚠️ 易错雷区"
    },
    {
      "id": "pro-fc-m6-12",
      "subjectId": "soil",
      "shortName": "黏性土朗肯主动土压力开裂深度 z0 ",
      "fullTitle": "黏性土朗肯主动土压力开裂深度 z0 计算公式是什么？拉力区对总主动土压力合力 Ea 如何处理？",
      "answer": "1. 开裂深度公式：主动土压力为零处深度：\n$$z_0 = \\frac{2c}{\\gamma \\sqrt{K_a}} = \\frac{2c}{\\gamma} \\tan\\left(45^\\circ + \\frac{\\varphi}{2}\\right)$$\n2. 拉力区工程处理：土体不能承受拉力，深度 $z_0$ 范围内土体开裂，计算总主动土压力合力 $E_a$ 时，**负拉应力必须忽略不计**！仅从 $z_0$ 到墙底积分三角形正压应力区。",
      "trap": "合力 Ea 积分区间必须从 z0 到 H，绝不能从 0 扣减拉力！否则偏于不安全。",
      "moduleId": "m6",
      "moduleNum": "06",
      "moduleTitle": "第6章 挡土结构物上的土压力",
      "sectionId": "sec-06-1",
      "sectionTitle": "6.1 概述",
      "type": "formula",
      "typeLabel": "📐 必备公式"
    },
    {
      "id": "pro-fc-m7-1",
      "subjectId": "soil",
      "shortName": "均质无黏性砂土坡与黏性土边坡在滑动破",
      "fullTitle": "均质无黏性砂土坡与黏性土边坡在滑动破坏形态上有何区别？",
      "answer": "• 无黏性砂土坡：$c=0$，表现为沿坡面的【表面浅层滑移坍落】；\n• 黏性土边坡：具备黏聚力 $c$，危险滑动面深入土体内部，表现为【深层圆弧滑动】。",
      "trap": "砂土是表面浅层滑动；黏土是深层圆弧滑动。",
      "moduleId": "m7",
      "moduleNum": "07",
      "moduleTitle": "第7章 土坡稳定分析",
      "sectionId": "sec-07-1",
      "sectionTitle": "7.1 概述",
      "type": "concept",
      "typeLabel": "🧠 知识导图"
    },
    {
      "id": "pro-fc-m7-2",
      "subjectId": "soil",
      "shortName": "无渗流时无黏性土坡稳定安全系数公式是",
      "fullTitle": "无渗流时无黏性土坡稳定安全系数公式是什么？极限稳定坡角等于多少？",
      "answer": "1. 安全系数：$$K = \\frac{\\tan\\varphi}{\\tan\\beta}$$\n2. 极限稳定状态：当坡角 $$\\beta \\le \\varphi$$ 时，边坡永久保持稳定。",
      "trap": "天然休止角等于内摩擦角 φ！",
      "moduleId": "m7",
      "moduleNum": "07",
      "moduleTitle": "第7章 土坡稳定分析",
      "sectionId": "sec-07-2",
      "sectionTitle": "7.2 无黏性土坡的稳定分析",
      "type": "formula",
      "typeLabel": "📐 必备公式"
    },
    {
      "id": "pro-fc-m7-3",
      "subjectId": "soil",
      "shortName": "有顺坡稳定渗流时，无黏性土坡抗滑安全",
      "fullTitle": "有顺坡稳定渗流时，无黏性土坡抗滑安全系数折减约多少？",
      "answer": "安全系数折减约【一半】！\n$$K = \\frac{\\gamma'}{\\gamma_{sat}} \\frac{\\tan\\varphi}{\\tan\\beta} \\approx \\frac{1}{2} \\frac{\\tan\\varphi}{\\tan\\beta}$$\n（水流出逸浮力大幅削弱抗滑摩擦阻力）。",
      "trap": "顺坡稳定渗流使安全系数直接砍半（折减约 50%）！",
      "moduleId": "m7",
      "moduleNum": "07",
      "moduleTitle": "第7章 土坡稳定分析",
      "sectionId": "sec-07-2",
      "sectionTitle": "7.2 无黏性土坡的稳定分析",
      "type": "formula",
      "typeLabel": "📐 必备公式"
    },
    {
      "id": "pro-fc-m7-4",
      "subjectId": "soil",
      "shortName": "避坑题眼",
      "fullTitle": "【避坑题眼】瑞典圆弧条分法的基本力学假定是什么？忽略条间力使得计算出的安全系数偏大还是偏小？",
      "answer": "1. 假定：【忽略土条两侧侧面之间的所有切向力和法向力】（条间力合力为零）。\n2. 安全度影响：忽略条间有利约束使计算出的安全系数偏小【偏于安全 10% ~ 15%】！",
      "trap": "瑞典法忽略所有条间力，算出的安全系数偏小偏安全。",
      "moduleId": "m7",
      "moduleNum": "07",
      "moduleTitle": "第7章 土坡稳定分析",
      "sectionId": "sec-07-1",
      "sectionTitle": "7.1 概述",
      "type": "trap",
      "typeLabel": "⚠️ 易错雷区"
    },
    {
      "id": "pro-fc-m7-5",
      "subjectId": "soil",
      "shortName": "避坑题眼",
      "fullTitle": "【避坑题眼】简化毕肖普（Bishop）法相比瑞典条分法考虑了什么力？",
      "answer": "简化 Bishop 法【考虑了土条侧面的法向作用力】，仅忽略切向剪切力。计算精度显著提高，安全系数更贴合实际。",
      "trap": "简化 Bishop 法考虑了条间法向力，精度高于瑞典法！",
      "moduleId": "m7",
      "moduleNum": "07",
      "moduleTitle": "第7章 土坡稳定分析",
      "sectionId": "sec-07-1",
      "sectionTitle": "7.1 概述",
      "type": "trap",
      "typeLabel": "⚠️ 易错雷区"
    },
    {
      "id": "pro-fc-m8-1",
      "subjectId": "soil",
      "shortName": "坚硬密实土浅埋基础与松软高压缩性土极",
      "fullTitle": "坚硬密实土浅埋基础与松软高压缩性土极深埋基础，地基剪切破坏形式分别是什么？",
      "answer": "• 坚硬密实土、浅埋基础：发生【整体剪切破坏】（滑裂面贯通地表，地面剧烈隆起倒塌）；\n• 松软高压缩性土、极深埋基础：发生【冲剪破坏（刺入剪切破坏）】（垂直切入，地面无隆起）。",
      "trap": "密实浅埋是整体剪切；松软深埋是冲剪刺入。",
      "moduleId": "m8",
      "moduleNum": "08",
      "moduleTitle": "第8章 地基承载力",
      "sectionId": "sec-08-2",
      "sectionTitle": "8.2 地基的失稳形式和过程",
      "type": "concept",
      "typeLabel": "🧠 知识导图"
    },
    {
      "id": "pro-fc-m8-2",
      "subjectId": "soil",
      "shortName": "冲剪破坏（刺入破坏）发生时，基底周围",
      "fullTitle": "冲剪破坏（刺入破坏）发生时，基底周围地面会不会发生隆起？P-s曲线有无峰值？",
      "answer": "• 地面表现：基础如同冲头直接垂直刺入土中下切下陷，周围地面【完全不发生隆起】！\n• 曲线特征：$P-s$ 曲线呈平缓连续无拐点的下倾渐近线，【不存在明显的峰值极限荷载】。",
      "trap": "冲剪刺入破坏地面完全不隆起，无拐点峰值！",
      "moduleId": "m8",
      "moduleNum": "08",
      "moduleTitle": "第8章 地基承载力",
      "sectionId": "sec-08-1",
      "sectionTitle": "8.1 概述",
      "type": "concept",
      "typeLabel": "🧠 知识导图"
    },
    {
      "id": "pro-fc-m8-3",
      "subjectId": "soil",
      "shortName": "地基承载力四大荷载（Pcr, P1/",
      "fullTitle": "地基承载力四大荷载（Pcr, P1/4, P1/3, Pu）数值大小严格排序是什么？",
      "answer": "大小严格排序：\n$$P_{cr} < P_{1/4} < P_{1/3} < P_u$$\n• $P_{cr}$: 临塑荷载（塑性区深度 $z_{max} = 0$）\n• $P_{1/4}$: 临界荷载（塑性区深度 $z_{max} = b/4$）\n• $P_{1/3}$: 临界荷载（塑性区深度 $z_{max} = b/3$）\n• $P_u$: 整体破坏极限承载力。",
      "trap": "四大荷载大小严格排序：Pcr < P1/4 < P1/3 < Pu！",
      "moduleId": "m8",
      "moduleNum": "08",
      "moduleTitle": "第8章 地基承载力",
      "sectionId": "sec-08-3",
      "sectionTitle": "8.3 地基的极限承载力",
      "type": "formula",
      "typeLabel": "📐 必备公式"
    },
    {
      "id": "pro-fc-m8-4",
      "subjectId": "soil",
      "shortName": "避坑题眼",
      "fullTitle": "【避坑题眼】我国《建筑地基基础设计规范》确定地基承载力特征值 fa 的理论依据是四大荷载中的哪一个？",
      "answer": "【规范理论依据】：\n我国地基规范确定承载力特征值 $f_a$ 的理论基础严格基于控制塑性区开展深度 $z_{max} = b/4$ 的【$P_{1/4}$ 临界荷载】！",
      "trap": "规范承载力特征值严格基于 P1/4，不是 Pcr 也不是 Pu！",
      "moduleId": "m8",
      "moduleNum": "08",
      "moduleTitle": "第8章 地基承载力",
      "sectionId": "sec-08-2",
      "sectionTitle": "8.2 地基的失稳形式和过程",
      "type": "trap",
      "typeLabel": "⚠️ 易错雷区"
    },
    {
      "id": "pro-fc-m8-5",
      "subjectId": "soil",
      "shortName": "避坑题眼",
      "fullTitle": "【避坑题眼】提高天然地基承载力的有效途径有哪些？增加基础自身刚度能否提高地基承载力？",
      "answer": "1. 有效途径：增大基础底面宽度 $b$、加大基础埋置深度 $d$、降低地下水位（使 $\\gamma'$ 变为 $\\gamma$）。\n2. 刚度影响陷阱：增加基础材料本身的抗弯刚度或混凝土强度，对地基土承载力【毫无提高作用】！",
      "trap": "提高地基承载力靠增宽、加大埋深、降水；增加基础刚度毫无用处！",
      "moduleId": "m8",
      "moduleNum": "08",
      "moduleTitle": "第8章 地基承载力",
      "sectionId": "sec-08-2",
      "sectionTitle": "8.2 地基的失稳形式和过程",
      "type": "trap",
      "typeLabel": "⚠️ 易错雷区"
    },
    {
      "id": "pro-fc-m8-6",
      "subjectId": "soil",
      "shortName": "太沙基极限承载力理论相比普朗特理论，",
      "fullTitle": "太沙基极限承载力理论相比普朗特理论，克服了哪两项基本假定的局限？",
      "answer": "太沙基克服的两大局限：\n1. 考虑了基础底面的粗糙剪切摩擦阻力（克服普朗特光滑底面假定）；\n2. 考虑了滑裂面内土体自身的有效重力 $\\gamma$ 对承载力的有利贡献（克服普朗特土体无重假定）。",
      "trap": "太沙基考虑了基底粗糙摩擦与土体自重！",
      "moduleId": "m8",
      "moduleNum": "08",
      "moduleTitle": "第8章 地基承载力",
      "sectionId": "sec-08-3",
      "sectionTitle": "8.3 地基的极限承载力",
      "type": "concept",
      "typeLabel": "🧠 知识导图"
    },
    {
      "id": "pro-fc-m8-7",
      "subjectId": "soil",
      "shortName": "太沙基理论中紧贴基底下方的“刚性核”",
      "fullTitle": "太沙基理论中紧贴基底下方的“刚性核”处于什么受力状态？",
      "answer": "紧贴基底下方的等腰三角形土体楔块随基础一同下沉，该区域土体处于【固结弹性状态，内部不发生剪切破坏】（如同基础的一部分），向两侧挤压地基。",
      "trap": "刚性核随基础一同下沉，内部不发生剪切滑移。",
      "moduleId": "m8",
      "moduleNum": "08",
      "moduleTitle": "第8章 地基承载力",
      "sectionId": "sec-08-2",
      "sectionTitle": "8.2 地基的失稳形式和过程",
      "type": "concept",
      "typeLabel": "🧠 知识导图"
    },
    {
      "id": "pro-fc-m8-8",
      "subjectId": "soil",
      "shortName": "太沙基条形浅基础极限承载力公式 pu",
      "fullTitle": "太沙基条形浅基础极限承载力公式 pu 的三项表达式是什么？各项分别由什么贡献？",
      "answer": "1. 公式：$$p_u = \\frac{1}{2} \\gamma b N_\\gamma + c N_c + q N_q \\quad (q = \\gamma_m d)$$\n2. 三项贡献来源：\n• $\\frac{1}{2}\\gamma b N_\\gamma$: 持力层土体【自身重度】贡献（与宽度 $b$ 成正比）\n• $c N_c$: 土体【黏聚力】贡献\n• $q N_q$: 两侧上覆埋深【超载】贡献。",
      "trap": "第一项正比于宽度 b；第二项是黏聚力；第三项是埋深超载。",
      "moduleId": "m8",
      "moduleNum": "08",
      "moduleTitle": "第8章 地基承载力",
      "sectionId": "sec-08-3",
      "sectionTitle": "8.3 地基的极限承载力",
      "type": "formula",
      "typeLabel": "📐 必备公式"
    },
    {
      "id": "pro-fc-m8-9",
      "subjectId": "soil",
      "shortName": "太沙基极限承载力公式计算安全系数通常",
      "fullTitle": "太沙基极限承载力公式计算安全系数通常取多少？当内摩擦角 φ=0 时承载力系数 Nγ 是多少？",
      "answer": "• 安全系数：通常取 $$K = 3.0$$\n• 当 $\\varphi = 0$ 时：承载力系数 $$N_\\gamma = 0, \\quad N_c = 5.71, \\quad N_q = 1.0$$",
      "trap": "φ=0 时第一项重度贡献 Nγ=0！安全系数取 3。",
      "moduleId": "m8",
      "moduleNum": "08",
      "moduleTitle": "第8章 地基承载力",
      "sectionId": "sec-08-3",
      "sectionTitle": "8.3 地基的极限承载力",
      "type": "formula",
      "typeLabel": "📐 必备公式"
    },
    {
      "id": "pro-fc-m8-10",
      "subjectId": "soil",
      "shortName": "避坑题眼",
      "fullTitle": "【避坑题眼】方形基础和圆形基础采用太沙基公式时，自重项和黏聚力项分别如何进行形状修正？",
      "answer": "形状修正公式：\n• 方形基础：$$p_u = 0.4 \\gamma b N_\\gamma + 1.2 c N_c + q N_q$$\n• 圆形基础：$$p_u = 0.3 \\gamma b N_\\gamma + 1.2 c N_c + q N_q$$\n注意：自重项系数由 0.5 分别降为 0.4 和 0.3；黏聚力项均增加到 1.2 倍！超载项 $q N_q$ 保持不变！",
      "trap": "自重项系数折减为 0.4(方)或 0.3(圆)，黏聚力项增至 1.2 倍！",
      "moduleId": "m8",
      "moduleNum": "08",
      "moduleTitle": "第8章 地基承载力",
      "sectionId": "sec-08-1",
      "sectionTitle": "8.1 概述",
      "type": "trap",
      "typeLabel": "⚠️ 易错雷区"
    },
    {
      "id": "pro-fc-m8-11",
      "subjectId": "soil",
      "shortName": "汉森（Hansen）通用极限承载力公",
      "fullTitle": "汉森（Hansen）通用极限承载力公式引入了哪三大修正系数族？",
      "answer": "汉森公式三大修正系数族：\n1. 荷载倾斜系数 $i$（考虑水平推力减损垂直承载力）\n2. 基础平面形状系数 $s$（考虑三维空间约束）\n3. 基础埋置深度系数 $d$（考虑深埋两侧土剪切摩阻）。",
      "trap": "汉森公式通用考虑了倾斜力 i、基础形状 s 与埋深 d！",
      "moduleId": "m8",
      "moduleNum": "08",
      "moduleTitle": "第8章 地基承载力",
      "sectionId": "sec-08-3",
      "sectionTitle": "8.3 地基的极限承载力",
      "type": "concept",
      "typeLabel": "🧠 知识导图"
    },
    {
      "id": "pro-fc-m8-12",
      "subjectId": "soil",
      "shortName": "地基临塑荷载 Pcr 与界限荷载 P",
      "fullTitle": "地基临塑荷载 Pcr 与界限荷载 P1/4 的塑性区发展深度有何本质区别？",
      "answer": "• 临塑荷载 $P_{cr}$：地基边缘塑性区开始出现，塑性展开最大深度 $$z_{max} = 0$$\n• 界限荷载 $P_{1/4}$：地基塑性展开最大深度达到基础宽度的四分之一，即 $$z_{max} = \\frac{b}{4}$$\n• 规范容许承载力通常以 $P_{1/4}$ 作为理论上限，具备充足安全储备。",
      "trap": "Pcr 对应 zmax=0；P1/4 对应 zmax=b/4，不能记混！",
      "moduleId": "m8",
      "moduleNum": "08",
      "moduleTitle": "第8章 地基承载力",
      "sectionId": "sec-08-4",
      "sectionTitle": "8.4 地基的容许承载力",
      "type": "concept",
      "typeLabel": "🧠 知识导图"
    },
    {
      "id": "pro-fc-m8-13",
      "subjectId": "soil",
      "shortName": "地基临塑荷载 Pcr 与界限荷载 P",
      "fullTitle": "地基临塑荷载 Pcr 与界限荷载 P1/4 公式中的承载力系数 Mb、Md、Mc 与什么因素有关？",
      "answer": "1. 通式：$$P_{z_{max}} = M_b \\gamma b + M_d \\gamma_m d + M_c c$$\n2. 影响因素：承载力系数 $M_b, M_d, M_c$ **仅是土的内摩擦角 $\\varphi$ 的单值函数**！与黏聚力 $c$、重度 $\\gamma$、基础尺寸完全无关！",
      "trap": "常考判断题：Mb, Md, Mc 仅取决于内摩擦角 φ，不随 c 和基础埋深变化！",
      "moduleId": "m8",
      "moduleNum": "08",
      "moduleTitle": "第8章 地基承载力",
      "sectionId": "sec-08-2",
      "sectionTitle": "8.2 地基的失稳形式和过程",
      "type": "formula",
      "typeLabel": "📐 必备公式"
    },
    {
      "id": "pro-fc-m8-14",
      "subjectId": "soil",
      "shortName": "太沙基一维渗流固结理论的基本微分方程",
      "fullTitle": "太沙基一维渗流固结理论的基本微分方程是什么？方程反映了什么物理关系？",
      "answer": "1. 基本微分方程：\n$$\\frac{\\partial u}{\\partial t} = C_v \\frac{\\partial^2 u}{\\partial z^2}$$\n2. 物理关系：反映超静孔隙水压力的消散速率，正比于固结系数 $C_v$ 及孔压沿深度的分布曲率。",
      "trap": "微分方程中系数是固结系数 Cv！",
      "moduleId": "m8",
      "moduleNum": "08",
      "moduleTitle": "第8章 地基承载力",
      "sectionId": "sec-08-1",
      "sectionTitle": "8.1 概述",
      "type": "concept",
      "typeLabel": "🧠 知识导图"
    },
    {
      "id": "pro-fc-m9-1",
      "subjectId": "soil",
      "shortName": "振动液化",
      "fullTitle": "【振动液化】饱和松砂与粉土在地震作用下发生液化的核心物理机理是什么？",
      "answer": "在地震等循环动荷载作用下，饱和松砂或粉土来不及排水，土中超静孔隙水压力急剧上升；当孔隙水压力等于总应力时，有效应力 σ' = σ - u 降为 0，土体抗剪强度完全丧失，呈现液态流动状态。",
      "trap": "黏性土因颗粒间有黏聚力且孔压增长机制不同，一般不发生砂土型液化；最易液化的是饱和松散细砂与粉土。",
      "moduleId": "m9",
      "moduleNum": "09",
      "moduleTitle": "第9章 土的动力特性",
      "sectionId": "sec-09-1",
      "sectionTitle": "9.1 动荷载",
      "type": "concept",
      "typeLabel": "🧠 核心机理"
    },
    {
      "id": "pro-fc-m10-1",
      "subjectId": "soil",
      "shortName": "软土（淤泥与淤泥质土）的工程判定标准",
      "fullTitle": "软土（淤泥与淤泥质土）的工程判定标准是什么？淤泥与淤泥质土如何区分？",
      "answer": "1. 软土两项同时满足判据：\n• 天然孔隙比 $$e \\ge 1.0$$\n• 天然含水量 $$w > w_L$$ (大于液限)\n2. 亚类划分：\n• 淤泥：$$e \\ge 1.5$$\n• 淤泥质土：$$1.0 \\le e < 1.5$$",
      "trap": "必须同时满足 e≥1.0 且 w>wL！",
      "moduleId": "m10",
      "moduleNum": "10",
      "moduleTitle": "第10章 特殊土（特殊性岩土工程特性）",
      "sectionId": "sec-10-1",
      "sectionTitle": "10.1 软土",
      "type": "formula",
      "typeLabel": "📐 必备公式"
    },
    {
      "id": "pro-fc-m10-2",
      "subjectId": "soil",
      "shortName": "欠固结土（UC土）的 OCR 是多少",
      "fullTitle": "欠固结土（UC土）的 OCR 是多少？在工程受力上有何严重危害？",
      "answer": "1. 判据：$$OCR < 1$$\n2. 工程危害：近期沉积的冲填土或欠固结软土，自重下孔隙水尚未完全排出，【即使地表面不加任何建筑物荷载，土体在自重下仍会发生持续长期的地面沉降】！",
      "trap": "欠固结土 OCR < 1 即使不建房也会持续自重下沉！",
      "moduleId": "m10",
      "moduleNum": "10",
      "moduleTitle": "第10章 特殊土（特殊性岩土工程特性）",
      "sectionId": "sec-10-1",
      "sectionTitle": "10.1 软土",
      "type": "formula",
      "typeLabel": "📐 必备公式"
    },
    {
      "id": "pro-fc-m10-3",
      "subjectId": "soil",
      "shortName": "快速施工饱和软土地基与长期运行透水砂",
      "fullTitle": "快速施工饱和软土地基与长期运行透水砂土地基，分别应选用哪种剪切试验指标？",
      "answer": "• 快速施工、渗透差饱和软土地基：选用【快剪 (Q) 或 UU 试验指标】（总应力内摩擦角 $\\varphi_u \\approx 0$）；\n• 正常运行期、透水良好地基：选用【慢剪 (S) 或 CD 试验指标】（有效应力指标 $c', \\varphi'$）。",
      "trap": "快施工选 UU/快剪；长期运行选 CD/慢剪。",
      "moduleId": "m10",
      "moduleNum": "10",
      "moduleTitle": "第10章 特殊土（特殊性岩土工程特性）",
      "sectionId": "sec-10-1",
      "sectionTitle": "10.1 软土",
      "type": "concept",
      "typeLabel": "🧠 知识导图"
    },
    {
      "id": "pro-fc-m10-4",
      "subjectId": "soil",
      "shortName": "湿陷性黄土在未浸水干燥状态下具高强度",
      "fullTitle": "湿陷性黄土在未浸水干燥状态下具高强度的原因是什么？浸水后为什么瞬间坍塌？",
      "answer": "• 未浸水时：大孔隙间含有可溶盐和碳酸钙胶结物，具备较高的刚性“假强度”；\n• 浸水受潮后：水分快速溶解盐类胶结、软化结合水膜，骨架失去黏结支撑，在外力或自重下瞬间坍塌崩解！",
      "trap": "湿陷的本质是水溶解盐类胶结物破坏大孔隙结构！",
      "moduleId": "m10",
      "moduleNum": "10",
      "moduleTitle": "第10章 特殊土（特殊性岩土工程特性）",
      "sectionId": "sec-10-2",
      "sectionTitle": "10.2 湿陷性黄土",
      "type": "concept",
      "typeLabel": "🧠 知识导图"
    },
    {
      "id": "pro-fc-m10-5",
      "subjectId": "soil",
      "shortName": "黄土湿陷系数 δs 的计算公式是什么",
      "fullTitle": "黄土湿陷系数 δs 的计算公式是什么？湿陷性黄土的判别临界值是多少？",
      "answer": "1. 公式：$$\\delta_s = \\frac{h_p - h'_p}{h_0}$$\n2. 判别临界值：\n• $\\delta_s \\ge 0.015$：定名为【湿陷性黄土】\n• $\\delta_s < 0.015$：定名为非湿陷性黄土。",
      "trap": "湿陷系数临界判定值是 0.015！",
      "moduleId": "m10",
      "moduleNum": "10",
      "moduleTitle": "第10章 特殊土（特殊性岩土工程特性）",
      "sectionId": "sec-10-2",
      "sectionTitle": "10.2 湿陷性黄土",
      "type": "formula",
      "typeLabel": "📐 必备公式"
    },
    {
      "id": "pro-fc-m10-6",
      "subjectId": "soil",
      "shortName": "膨胀土富含什么黏土矿物？判定膨胀土的",
      "fullTitle": "膨胀土富含什么黏土矿物？判定膨胀土的自由膨胀率 δef 指标是多少？",
      "answer": "• 核心黏土矿物：富含【蒙脱石】强亲水矿物；\n• 判别指标：自由膨胀率 $$\\delta_{ef} \\ge 40\\%$$。",
      "trap": "自由膨胀率 ≥ 40% 是判定膨胀土的关键界限。",
      "moduleId": "m10",
      "moduleNum": "10",
      "moduleTitle": "第10章 特殊土（特殊性岩土工程特性）",
      "sectionId": "sec-10-3",
      "sectionTitle": "10.3 膨胀土",
      "type": "formula",
      "typeLabel": "📐 必备公式"
    },
    {
      "id": "pro-fc-m10-7",
      "subjectId": "soil",
      "shortName": "避坑题眼",
      "fullTitle": "【避坑题眼】红黏土具有怎样的特殊物理力学状态？是上硬下软还是上软下硬？",
      "answer": "【反常物理特性】：\n红黏土具有高孔隙比、高含水量、高塑性（$I_p > 20$），但天然强度极高、压缩性极低；\n剖面上表现为独特的【上硬下软】特征（表层裂隙发育坚硬，下部接近基岩处含水量极高呈软塑可塑）。",
      "trap": "红黏土是上硬下软，且高含水量却具高强度低压缩性！",
      "moduleId": "m10",
      "moduleNum": "10",
      "moduleTitle": "第10章 特殊土（特殊性岩土工程特性）",
      "sectionId": "sec-10-4",
      "sectionTitle": "10.4 红黏土",
      "type": "trap",
      "typeLabel": "⚠️ 易错雷区"
    },
    {
      "id": "pro-fc-m10-8",
      "subjectId": "soil",
      "shortName": "避坑题眼",
      "fullTitle": "【避坑题眼】盐渍土产生强烈盐胀是因为什么化学盐在低温下结晶？强夯法为什么严禁用于饱和软黏土？",
      "answer": "1. 盐胀原因：【硫酸盐】在低温环境下与水结合结晶析出（芒硝），体积急剧膨胀破坏路基。\n2. 强夯法禁忌：高地下水位饱和软黏土透水差，强夯巨大冲击能无法排水，会震碎骨架使强度尽失，夯成弹簧状【橡皮土】！",
      "trap": "硫酸盐低温结晶盐胀；饱和软黏土强夯会变成橡皮土。",
      "moduleId": "m10",
      "moduleNum": "10",
      "moduleTitle": "第10章 特殊土（特殊性岩土工程特性）",
      "sectionId": "sec-10-5",
      "sectionTitle": "10.5 盐渍土与冻土",
      "type": "trap",
      "typeLabel": "⚠️ 易错雷区"
    }
  ]
};

if (typeof window !== 'undefined') {
  window.EXAM_DATA = EXAM_DATA;
}
