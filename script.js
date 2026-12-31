const cases = [
  {
    title: "国家治理与总体国家安全观",
    desc: "政治视角理解国家安全体系、法治边界与公共治理的价值方向。",
    subjects: ["政治"]
  },
  {
    title: "数据与算法时代：技术如何既赋能又守界",
    desc: "信息技术视角解析数据链路、算法逻辑与技术风险，理解技术边界。",
    subjects: ["信息技术"]
  },
  {
    title: "资源、空间与区域差异",
    desc: "地理视角分析资源禀赋、空间分布与区域差异，理解因地制宜。",
    subjects: ["地理"]
  },
  {
    title: "公共说理与议题表达",
    desc: "语文视角训练概念界定、论证结构与公共表达，提升复杂议题说理能力。",
    subjects: ["语文"]
  },
  {
    title: "人工智能时代的数据安全与国家安全",
    desc: "信息技术视角解析AI数据采集风险，政治视角理解总体国家安全观，探讨法治与技术治理平衡。",
    subjects: ["政治", "信息技术"]
  },
  {
    title: "光伏治沙：库布齐的“光沙传奇”",
    desc: "地理视角分析荒漠化治理与光伏布局，政治视角理解生态文明建设与区域协调发展。",
    subjects: ["政治", "地理"]
  },
  {
    title: "传统文化创造性转化与创新性发展",
    desc: "语文视角品味文化文本意象，政治视角分析文化自信与辩证否定观。",
    subjects: ["政治", "语文"]
  },
  {
    title: "数据中心选址与区域能源禀赋",
    desc: "地理视角分析气候、能源与土地条件，信息技术视角理解算力基础设施与网络时延。",
    subjects: ["信息技术", "地理"]
  },
  {
    title: "算法推荐与信息茧房",
    desc: "信息技术视角解析推荐算法机制，语文视角分析表达窄化与公共说理困境。",
    subjects: ["信息技术", "语文"]
  },
  {
    title: "一方水土一方言：地域文化的书写与传播",
    desc: "地理视角看地域文化形成的自然与人文条件，语文视角品味方言文学与表达特色。",
    subjects: ["地理", "语文"]
  },
  {
    title: "技术赋能下的区域协调发展",
    desc: "政治视角看区域发展战略，信息技术视角看数字赋能，地理视角看空间差异与资源配置。",
    subjects: ["政治", "信息技术", "地理"]
  },
  {
    title: "AI生成内容的伦理边界与公共说理",
    desc: "信息技术视角理解生成式AI原理，政治视角讨论法治与伦理，语文视角训练论证与表达。",
    subjects: ["政治", "信息技术", "语文"]
  },
  {
    title: "北京中轴线：历史记忆、空间规划与文化表达",
    desc: "政治视角分析文化自信，地理视角解读空间规划，语文视角品味文学意象与表达。",
    subjects: ["政治", "地理", "语文"]
  },
  {
    title: "数字地图与空间叙事",
    desc: "信息技术视角解析地图可视化，地理视角理解空间数据与区域差异，语文视角分析空间叙事。",
    subjects: ["信息技术", "地理", "语文"]
  },
  {
    title: "四科协同：复杂社会议题的全景分析",
    desc: "政治定方向、信息技术析机制、地理看落地、语文促表达，四副眼镜共同审视真实复杂议题。",
    subjects: ["政治", "信息技术", "地理", "语文"]
  }
];

const issueMap = {
  "政治": "国家安全与公共治理，政治视角如何定方向？",
  "信息技术": "数据与算法时代，技术如何既赋能又守界？",
  "地理": "资源、空间与区域差异，地理视角怎么看？",
  "语文": "公共说理与议题表达，语文视角怎么讲清楚？",
  "政治,信息技术": "人工智能时代，如何守护数据安全与国家安全？",
  "政治,地理": "从“沙进人退”到“绿进沙退”，区域治理靠什么？",
  "政治,语文": "传统文化如何实现创造性转化与创新性发展？",
  "信息技术,地理": "数字技术如何改变区域资源配置与空间治理？",
  "信息技术,语文": "AI可以生成答案，但能生成判断力吗？",
  "地理,语文": "一方水土一方言：地域文化如何被书写与传播？",
  "政治,信息技术,地理": "技术赋能下，区域协调发展面临哪些新机遇与新挑战？",
  "政治,信息技术,语文": "AI可以生成答案，但能生成判断力吗？",
  "政治,地理,语文": "一条中轴线，如何串联历史记忆、空间规划与文化表达？",
  "信息技术,地理,语文": "数字地图与空间叙事：技术如何重塑我们对地方的想象？",
  "政治,信息技术,地理,语文": "面对真实复杂的社会议题，四科视角如何协同发力？"
};

const lensHints = {
  "政治": "【政治眼镜·价值红】定方向：国家安全、法治边界、人民立场。",
  "信息技术": "【信息技术眼镜·机制蓝】析机制：数据链路、算法逻辑、技术风险。",
  "地理": "【地理眼镜·空间绿】看落地：区域差异、资源分布、空间治理。",
  "语文": "【语文眼镜·表达金】促表达：概念界定、论证结构、公共说理。"
};

const badges = {
  0: "未佩戴眼镜的旁观者",
  1: "见习观察员",
  2: "跨学科分析员",
  3: "协同研究员",
  4: "全景洞察者"
};

const order = ["政治", "信息技术", "地理", "语文"];

const resourceMap = {
  "政治": { doc: "教案_政治.docx", ppt: "课件_政治.pptx" },
  "信息技术": { doc: "教案_信息技术.docx", ppt: "课件_信息技术.pptx" },
  "地理": { doc: "教案_地理.docx", ppt: "课件_地理.pptx" },
  "语文": { doc: "教案_语文.docx", ppt: "课件_语文.pptx" },
  "政治,信息技术": { doc: "教案_政治_信息技术.docx", ppt: "课件_政治_信息技术.pptx" },
  "政治,地理": { doc: "教案_政治_地理.docx", ppt: "课件_政治_地理.pptx" },
  "政治,语文": { doc: "教案_政治_语文.docx", ppt: "课件_政治_语文.pptx" },
  "信息技术,地理": { doc: "教案_信息技术_地理.docx", ppt: "课件_信息技术_地理.pptx" },
  "信息技术,语文": { doc: "教案_信息技术_语文.docx", ppt: "课件_信息技术_语文.pptx" },
  "地理,语文": { doc: "教案_地理_语文.docx", ppt: "课件_地理_语文.pptx" },
  "政治,信息技术,地理": { doc: "教案_政治_信息技术_地理.docx", ppt: "课件_政治_信息技术_地理.pptx" },
  "政治,信息技术,语文": { doc: "教案_政治_信息技术_语文.docx", ppt: "课件_政治_信息技术_语文.pptx" },
  "政治,地理,语文": { doc: "教案_政治_地理_语文.docx", ppt: "课件_政治_地理_语文.pptx" },
  "信息技术,地理,语文": { doc: "教案_信息技术_地理_语文.docx", ppt: "课件_信息技术_地理_语文.pptx" },
  "政治,信息技术,地理,语文": { doc: "教案_政治_信息技术_地理_语文.docx", ppt: "课件_政治_信息技术_地理_语文.pptx" }
};

function getSelected() {
  return Array.from(document.querySelectorAll('#subjectPills input:checked')).map(i => i.value);
}

function updateCombo() {
  const sel = getSelected();
  const comboText = sel.length ? sel.join(" + ") : "请至少选择一科";
  document.getElementById('comboOutput').textContent = "当前组合：" + comboText;

  const sortedSel = order.filter(s => sel.includes(s));
  const key = sortedSel.join(",");
  const issue = issueMap[key] || "当前组合暂无预设议题，试试增加或减少一个学科。";

  const lensText = sortedSel.length
    ? sortedSel.map(s => `<div class="lens-line">${lensHints[s]}</div>`).join("")
    : "请戴上至少一副眼镜，开始观察。";

  const warning = sortedSel.length === 1
    ? `<div class="warn-line">⚠ 单科视角容易盲人摸象，建议戴上至少 2 副眼镜。</div>`
    : "";

  const badge = badges[sortedSel.length] || badges[0];

  document.getElementById('issueBox').innerHTML = `
    <div class="issue-main"><strong>生成议题：</strong>${issue}</div>
    ${lensText}
    ${warning}
    <div class="badge-line">🎖 当前探索等级：<strong>${badge}</strong>（已选 ${sortedSel.length} 科）</div>
  `;

  // 只显示学科集合与当前所选完全一致的案例
  const filtered = cases.filter(c => {
    if (c.subjects.length !== sortedSel.length) return false;
    return c.subjects.every(s => sortedSel.includes(s));
  });

  const grid = document.getElementById('cardGrid');
  grid.innerHTML = filtered.map(c => `
    <div class="card">
      <h3>${c.title}</h3>
      <p>${c.desc}</p>
      <div class="tags">${c.subjects.map(s => `<span class="tag">${s}</span>`).join("")}</div>
    </div>
  `).join("");

  if (filtered.length === 0) {
    grid.innerHTML = "<p style='color:#888;'>当前组合暂无匹配案例，请调整学科选择。</p>";
  }

  const labelEl = document.getElementById('downloadComboLabel');
  const docBtn = document.getElementById('downloadDocBtn');
  const pptBtn = document.getElementById('downloadPptBtn');

  if (sortedSel.length === 0) {
    labelEl.textContent = "当前组合：请先选择至少一科";
    docBtn.removeAttribute('href');
    pptBtn.removeAttribute('href');
    docBtn.classList.add('disabled');
    pptBtn.classList.add('disabled');
  } else {
    const res = resourceMap[key];
    labelEl.textContent = "当前组合：" + sortedSel.join(" + ");
    if (res) {
      docBtn.href = res.doc;
      pptBtn.href = res.ppt;
    } else {
      docBtn.href = "#";
      pptBtn.href = "#";
    }
    docBtn.classList.remove('disabled');
    pptBtn.classList.remove('disabled');
  }
}

document.querySelectorAll('#subjectPills input').forEach(cb => {
  cb.addEventListener('change', updateCombo);
});

updateCombo();
