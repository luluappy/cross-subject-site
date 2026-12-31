const cases = [
  {
    title: "人工智能时代的数据安全与国家安全",
    desc: "从信息技术视角解析AI数据采集风险，从政治视角理解总体国家安全观，探讨法治与技术治理的平衡。",
    subjects: ["政治", "信息技术"]
  },
  {
    title: "光伏治沙：库布齐的“光沙传奇”",
    desc: "地理视角分析荒漠化治理与光伏产业布局，政治视角理解生态文明建设与区域协调发展。",
    subjects: ["政治", "地理"]
  },
  {
    title: "北京中轴线：传统文化创造性转化的跨学科解读",
    desc: "语文视角品味中轴线文学意象，政治视角分析文化自信与辩证否定观，地理视角解读“左祖右社”规划理念。",
    subjects: ["政治", "语文", "地理"]
  },
  {
    title: "新疆“海鲜陆养”：资源禀赋与产业政策",
    desc: "地理视角分析内陆养殖的条件，政治视角理解党的领导与区域发展战略，信息技术视角追踪产业链数据。",
    subjects: ["政治", "地理", "信息技术"]
  },
  {
    title: "AI生成内容的伦理边界与公共说理",
    desc: "信息技术视角理解生成式AI原理，政治视角讨论法治与伦理，语文视角训练论证与表达。",
    subjects: ["政治", "信息技术", "语文"]
  },
  {
    title: "“秃头悖论”与量变质变：跨学科思维训练",
    desc: "政治（哲学）提供量变质变规律，语文提供悖论叙事分析，信息技术可用AI模拟渐变过程。",
    subjects: ["政治", "语文", "信息技术"]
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

const order = ["政治", "信息技术", "地理", "语文"];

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
  document.getElementById('issueBox').innerHTML = "<strong>生成议题：</strong>" + issue;

  const filtered = cases.filter(c => c.subjects.some(s => sel.includes(s)));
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
}

document.querySelectorAll('#subjectPills input').forEach(cb => {
  cb.addEventListener('change', updateCombo);
});

updateCombo();