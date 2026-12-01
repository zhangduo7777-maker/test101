const reportSections = [
  {
    name: '方向与起步',
    color: '#a5573c',
    prompt: '回到准备开始的时候，哪一幕最接近？',
    cases: [
      [12, '有想改变的地方，还在找方向', '我还没体验过自己正在考虑的那个方向，手里的印象大多来自别人的介绍。'],
      [3, '有两个真正能选的方案，迟迟没定', '两个方案都能落地。选其中一个，我就得放下一件自己看重的事。'],
      [17, '知道该做什么，第一步迟迟没动', '我已经能说出第一步，也有条件开始，却一直把它推到下一次。'],
    ],
  },
  {
    name: '推进条件',
    color: '#9c7041',
    prompt: '事情往前推时，最近缺过哪一样？',
    cases: [
      [0, '缺一个有权限的人点头', '我手里的材料已经备齐，规定还得由某个负责人批准，我才能继续。'],
      [6, '缺一项能说得出来的帮助', '我知道想请人帮哪一步，但还没把具体请求发给合适的人。'],
      [5, '缺一项总也满足不了的条件', '我还想照现在的目标做，但换过至少两种做法，仍卡在同一道门槛上。'],
    ],
  },
  {
    name: '沟通与边界',
    color: '#86617c',
    prompt: '涉及别人的时候，哪一种分歧最明显？',
    cases: [
      [2, '同一句话或动作，彼此理解不同', '我和对方大致同意事情的经过，却在反复解释某句话或某个动作的用意。'],
      [4, '听到互相矛盾的说法，需要核实', '如果找到一条原始消息、记录或凭证，我就能确定哪个版本更可信。'],
      [13, '已经说过不愿意，仍然被施压', '对方已经知道我能接受的范围，却还在坚持要求，或者替我作决定。'],
    ],
  },
  {
    name: '跟进与协作',
    color: '#527568',
    prompt: '如果已经有了商量或分工，后来卡在哪里？',
    cases: [
      [7, '请求发了，迟迟没回音', '等回复时，我常去看消息，连眼下可以自己推进的事也停着。'],
      [16, '大家都在等人接下一步', '问到具体谁来收、发或接手时，参与的人各有一个答案，或者没人答应过。'],
      [14, '做着做着，完成标准又变了', '我照已经说好的要求做过一轮，后来又有新增项，或者验收时换了标准。'],
    ],
  },
  {
    name: '变故与善后',
    color: '#a05c69',
    prompt: '这件事出现变化时，最接近哪一种？',
    cases: [
      [9, '一段熟悉的安排突然结束', '事情是突然断掉的。我现在先把眼前这几天过稳当，再想后面怎么走。'],
      [1, '出了一个能指出来的疏漏', '我能指出一个具体的疏漏，也看得出它已经影响到谁或哪件事。'],
      [8, '快交付的时候，突然需要返工', '变化发生时已经快做完了。我需要分清哪些成果还能沿用，哪些要重做。'],
    ],
  },
  {
    name: '负荷与换路',
    color: '#58748c',
    prompt: '回头看这件事，眼下最想先松开哪处？',
    cases: [
      [11, '几件事挤在同一段时间', '如果能挪走一件正在催的事，我就能腾出一段时间把要紧的那件做下去。'],
      [10, '最近连平常的小事也吃力', '即使有空，原来顺手就能做完的小事，现在也要费不少劲。'],
      [15, '照旧做的代价太高，想换条路', '我已经有真实的尝试结果，照旧做只会继续耗下去。我在考虑停手或换办法。'],
    ],
  },
];

const reportLevels = ['很符合', '比较符合', '有一点符合', '基本不符合'];
function flattenMap(items, map) {
  return [].concat(...items.map(map));
}
function buildReportQuestions(sections, levels, skip) {
  return flattenMap(sections, (section, group) => [
    { group, prompt: section.prompt, options: [...section.cases.map(([, scene]) => scene), skip], type: 'scene' },
    ...section.cases.map(([, , prompt]) => ({ group, prompt, options: levels, type: 'level' })),
  ]);
}
const reportQuestions = buildReportQuestions(reportSections, reportLevels, '这几种情况都不明显');
const standardReport = { sections: reportSections, questions: reportQuestions, levels: reportLevels, grades: [3, 2, 1, 0], offset: 0 };

function calculateReport(answers, decision = null, form = standardReport) {
  const entries = [];
  const dimensions = form.sections.map((section, group) => {
    const start = form.offset + group * 4;
    let points = 0;
    let answered = 0;
    let hasScene = false;
    section.cases.forEach(([id, scene, statement], index) => {
      const answer = answers[start + index + 1];
      const grade = form.grades[answer];
      const level = grade || 0;
      const sceneHit = answers[start] === index;
      const levelHit = level >= 2;
      if (grade != null) answered++;
      if (sceneHit) hasScene = true;
      points += level;
      entries.push({ id, group, scene, statement, level, levelLabel: form.levels[answer], sceneHit, levelHit, count: Number(sceneHit) + Number(levelHit) });
    });
    return { name: section.name, color: section.color, points, answered, hasScene };
  });
  const rank = entries.filter(entry => entry.count > 0).sort((a, b) =>
    b.count - a.count || b.level - a.level || Number(b.sceneHit) - Number(a.sceneHit));
  const confirmed = rank.filter(entry => entry.count === 2);
  const priority = confirmed.find(entry => entry.group === form.priorityGroup);
  const topLevel = confirmed.length ? confirmed[0].level : 0;
  const leaders = priority ? [priority] : confirmed.filter(entry => entry.level === topLevel);
  const chosen = rank.find(entry => entry.id === decision);
  const defaultMatch = leaders.reduce((best, entry) =>
    !best || dimensions[entry.group].points > dimensions[best.group].points ? entry : best, null);
  const main = chosen || defaultMatch || rank[0] || null;
  let kind = 'open';
  if (main) kind = main.count === 1 ? 'reference' : !chosen && leaders.length > 1 ? 'tied' : 'matched';
  const primary = main ? main.id : null;
  const suggestions = rank.filter(entry => entry.id !== primary);
  return { primary, main, kind, dimensions, suggestions, leaders };
}

