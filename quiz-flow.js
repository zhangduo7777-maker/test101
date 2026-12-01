const guidedStories = [
  {
    number: 9, title: '鹰愁涧换马', label: '鹰愁涧', color: '#476b60', chapters: '第十五回',
    tag: '旧办法已经用不下去，你在想要不要换条路',
    synopsis: '唐僧的马被鹰愁涧里的龙吞了。观音点化那条龙，让它变成白马，驮着唐僧继续西行。',
  },
  {
    number: 22, title: '宝象国捎书', label: '捎家书', color: '#8a6041', chapters: '第二十九回',
    tag: '几个人都在做，但下一步没人接手',
    synopsis: '百花羞想向父王求救，托唐僧带信。唐僧进了宝象国，把家书亲手交给国王。',
  },
  {
    number: 50, title: '三藏夜扫塔', label: '金光寺', color: '#76634d', chapters: '第六十二回',
    tag: '知道该做什么，第一步还是没迈出去',
    synopsis: '唐僧和悟空夜里进金光寺的宝塔，从底层一层层扫起。唐僧扫累了，悟空接着往上扫。',
  },
];

const guidedRoutes = [
  {
    choice: '还没开始，或正在选方向',
    prompt: '说到开始，哪一步最难？',
    hint: '想想你上次真准备动手的时候。',
    options: [
      ['想改变，但还没找到一个想试的方向', 12],
      ['有两个真的能选的方案，舍不得放掉其中一个', 3],
      ['知道该做什么，可一直没开始', 17],
      ['不止这件事，连平时的小事也很吃力', 10],
    ],
  },
  {
    choice: '已经在做，下一步卡住了',
    prompt: '最近一次做不下去，缺的是什么？',
    hint: '如果明天能继续，得先有哪件事发生？',
    options: [
      ['材料已齐，等有权限的人批准', 0],
      ['想请人给一点具体帮助，还没问到', 6],
      ['请求已经发了，现在等对方回话', 7],
      ['换过做法，还是卡在预算、资格或时间上', 5],
      ['做到一半，要求又变了', 14],
    ],
  },
  {
    choice: '和别人打交道时卡住了',
    prompt: '你们最近一次卡住，是怎么回事？',
    hint: '想想当时彼此说了什么，或哪一步没人接。',
    options: [
      ['同一件事，彼此对那句话或那个动作的理解不同', 2],
      ['听到了互相矛盾的说法，得查究竟发生了什么', 4],
      ['我已说过不愿意，对方还在施压或替我决定', 13],
      ['各自以为下一步该对方做，结果没人接手', 16],
    ],
  },
  {
    choice: '出了变故，或原来的办法要换',
    prompt: '那次变化之后，眼下最难面对什么？',
    hint: '就想眼前这一步。',
    options: [
      ['一段本来还会继续的工作、关系或日常突然结束了', 9],
      ['能指出一个具体疏漏，得先处理它造成的影响', 1],
      ['事情快做完了，突然得返工', 8],
      ['已经试了一阵子，在考虑要不要停手或换做法', 15],
    ],
  },
  {
    choice: '几件事挤在一起，或人已经没多少力气',
    prompt: '现在最让你觉得做不动的是什么？',
    hint: '想一件平常做得来的事，看看它今天难在哪里。',
    options: [
      ['几件事同时催，能挪走一件就好做多了', 11],
      ['就算只剩一件，我最近也没什么力气', 10],
      ['事情经常是做到一半才多出新要求', 14],
      ['几个人一起做，但总有一段没人接', 16],
    ],
  },
  {
    choice: '现在说不清',
    prompt: '你希望眼下先松开哪一点？',
    hint: '可以挑一件有可能发生的事。',
    options: [
      ['先缓一缓，最近突然失去了熟悉的安排', 9],
      ['就算腾出时间也很累，想先恢复一点精力', 10],
      ['想先分清几件急事谁排在前面', 11],
      ['想试一个方向，好知道自己适不适合', 12],
      ['想弄清这个局面还值得继续投入吗', 15],
    ],
  },
];

const guidedChecks = [
  {
    prompt: '东西准备好之后，最后一步由谁决定？',
    fit: '有明确的负责人，他点头我才有权限继续',
    alternatives: [['我已经发出请求，主要是被不确定的回音拖住了', 7], ['我缺一个人帮我看、借或介绍一样东西', 6]],
  },
  {
    prompt: '如果今天只能补一件事，你知道该补哪里吗？',
    fit: '知道哪个地方漏了或做错了，也大致知道谁受影响',
    alternatives: [['原来的做法没出错，是临到交付突然改了要求', 8], ['大家一直以为另一方会做这步', 16]],
  },
  {
    prompt: '把最近那场争执倒回去，分歧从哪儿开始？',
    fit: '我们都知道发生了什么，对那句话或动作的用意理解不同',
    alternatives: [['我们连事情到底有没有发生、是谁说过的都说不一致', 4], ['我已经说清不同意，对方还是继续施压', 13]],
  },
  {
    prompt: '假如明天就要答复，你会舍不得什么？',
    fit: '两边都真的能选，选一边就得放下一样看重的东西',
    alternatives: [['有一个方向还只是想象，我想先看看实际怎么样', 12], ['我已经选好了，迟迟没做的是第一步', 17]],
  },
  {
    prompt: '找到一条原始记录，会改变你怎么做吗？',
    fit: '会，有一条关键事实两边说得不同',
    alternatives: [['经过大致一致，主要是彼此理解错了对方的意思', 2], ['想查的是我从来没实际接触过的方向', 12]],
  },
  {
    prompt: '下一次再试，哪种说法更贴近？',
    fit: '目标还值得做，我能指出反复碰到的同一道限制',
    alternatives: [['继续照旧做已经不划算，我想暂停或改走别的路', 15], ['有个人给一项具体帮助，我就能接着做', 6]],
  },
  {
    prompt: '你最近一次开口求助，走到哪一步？',
    fit: '我能说清缺什么，还没把具体请求问出去或问到合适的人',
    alternatives: [['我已经把请求发给了合适的人，正在等回音', 7], ['东西已经备齐，只能等指定负责人放行', 0]],
  },
  {
    prompt: '等回复的这几天，实际发生了什么？',
    fit: '请求已经送出去，我常想起它，其他能做的事也搁着',
    alternatives: [['我在等有权限的人正式批准，少了这一步就不能做', 0], ['我还没把需要哪项帮助说具体、发出去', 6]],
  },
  {
    prompt: '变动发生时，事情做到什么程度？',
    fit: '已经快交了，我现在要分清哪些能保留、哪些确实要重做',
    alternatives: [['有一个具体疏漏或错误，我要先补它带来的影响', 1], ['事情还在进行，但做着做着标准一直在变', 14]],
  },
  {
    prompt: '这次变故之后，你现在更需要什么？',
    fit: '我还没缓过来，今天先处理眼前要紧的事就够了',
    alternatives: [['我已经缓过一些，眼下想决定旧办法要不要停掉', 15], ['这件事仍要继续，我只需要收回已经做好的部分', 8]],
  },
  {
    prompt: '昨天或今天，有一小段能歇下来的时间吗？',
    fit: '有也还是累，连平常做得来的小事都觉得很重',
    alternatives: [['只要能腾走一个催得急的任务，我就能专心做另一件', 11], ['只有那件没开始的事很难动手，其他生活照常', 17]],
  },
  {
    prompt: '假如能推迟一件事，今天会有什么变化？',
    fit: '会空出一段完整时间，剩下那件要紧的事我做得来',
    alternatives: [['即使只剩一件，我也提不起劲来做', 10], ['腾出时间还不够，卡的是另一位参与者迟迟没接手', 16]],
  },
  {
    prompt: '关于想试的方向，你现在手里有什么？',
    fit: '我知道想改变什么，但还缺对一种新方向的真实体验',
    alternatives: [['两个选择都能落地，我在犹豫该放弃哪个', 3], ['方向已经明确，我迟迟没开始做手上的一件事', 17]],
  },
  {
    prompt: '你把能接受的范围说出来之后，对方怎么做？',
    fit: '他已经听到我的意思，还在一再要求或替我决定',
    alternatives: [['我担心那句话被听成了别的用意，想先确认彼此意思', 2], ['我们对要做的内容一直改来改去，没确定哪版算完成', 14]],
  },
  {
    prompt: '翻一眼最早说好的要求，眼下差在哪里？',
    fit: '开工以后不断加条件，原来的标准已经用不上',
    alternatives: [['只在临交付前突然改了一次，我想知道要返工多少', 8], ['做什么已经讲清了，但还没说定谁负责接下一步', 16]],
  },
  {
    prompt: '如果今天还沿用旧办法，你怎么看？',
    fit: '试过的结果已经让我想停一停或换种走法，不想再照旧投入',
    alternatives: [['我还是想在这条路上继续，只是得先解决一道具体限制', 5], ['变化是别人突然决定的，我眼下只想先缓一缓', 9]],
  },
  {
    prompt: '翻回最近一次交接，谁明确说过自己会接下一步？',
    fit: '没人明确答应过，或者各自以为对方会接',
    alternatives: [['负责人清楚，但对方总在改做到什么才算完成', 14], ['接下来由谁做很清楚，眼下只差别人批准放行', 0]],
  },
  {
    prompt: '如果只做十分钟，你大概知道要做什么吗？',
    fit: '知道，也有条件做，只是一想到得做得像样就一直没动',
    alternatives: [['我想做点改变，但还没认准一个真实方向', 12], ['一想就累，平常能做的小事最近也很难动手', 10]],
  },
];

const guidedFirstQuestion = {
  prompt: '最近最让你挂心的那件事，是怎么卡住的？',
  hint: '先想一件具体的事，后面都用它来回答。',
  options: guidedRoutes.map(route => [route.choice, null]),
};
const guidedNoMatch = ['这些都不太像，先不急着下结论', null];

function guidedConfirmation(candidate, final = false) {
  const check = guidedChecks[candidate];
  return {
    prompt: check.prompt,
    hint: final ? '最后核对一下，你也可以保留判断。' : '选符合实际发生过的那一句。',
    options: [[check.fit, candidate], ...(final ? [] : check.alternatives), guidedNoMatch],
  };
}

function guidedPage(path) {
  if (!path.length) return guidedFirstQuestion;
  const route = guidedRoutes[path[0]];
  if (path.length === 1) return { ...route, options: [...route.options, guidedNoMatch] };

  const option = route.options[path[1]];
  const candidate = option ? option[1] : null;
  if (candidate === null) return { primary: null };
  if (path.length === 2) return guidedConfirmation(candidate);

  const [clue, selected] = guidedConfirmation(candidate).options[path[2]];
  if (selected === null || selected === candidate) return { primary: selected, clue };
  if (path.length === 3) return guidedConfirmation(selected, true);

  const [finalClue, confirmed] = guidedConfirmation(selected, true).options[path[3]];
  return { primary: confirmed, clue: finalClue };
}

function restoreGuidedPath(saved) {
  const path = [];
  if (!Array.isArray(saved)) return path;
  for (const value of saved.slice(0, 4)) {
    const options = guidedPage(path).options;
    if (!Number.isInteger(value) || !options || !options[value]) break;
    path.push(value);
  }
  return path;
}

