import { bootPatterns } from './case.mjs';

export const editions = {
  en: {
    lang: 'en',
    ui: {
      brand: 'Starlight Detectives',
      sceneHeading: 'Search the scene',
      witnessHeading: 'Hear the witnesses',
      reportHeading: 'Solve the case',
      progress: 'read',
      steps: 'Investigation steps',
      language: 'Game language',
      skip: 'Skip to the case',
      caseLabel: 'Case 01',
      museum: 'Starlight Museum',
      titleStart: 'The Missing',
      titleEnd: 'Moon Badge',
      intro: 'The museum is about to open for its evening show, but the Moon Badge has vanished from its display. Only three young helpers have been in the exhibit room.',
      questions: 'Who moved the badge? Where is it now?',
      start: 'Start investigating',
      duration: 'About 10 minutes · Ages 8+',
      art: 'The Starlight Museum at dusk. A telescope points at the crescent moon. A cushion sits empty inside the glass display case.',
      sceneHelp: 'Tap a numbered spot on the map to find a clue.',
      hintButton: 'Get a hint',
      map: 'Museum map',
      notebook: 'Clue notebook',
      notebookHelp: 'Come back to read any clue again.',
      witnessHelp: 'Ask the three young helpers what they saw.',
      reportHelp: 'Choose a person, a place and two clues that support your answer.',
      personQuestion: 'Who moved the badge?',
      placeQuestion: 'Where did they take it?',
      evidenceQuestion: 'Which two clues tell you who moved it?',
      evidenceHelp: 'Open a clue before choosing it here.',
      check: 'Check my answer',
      solved: 'Case solved!',
      restart: 'Play again',
      back: 'Back to the case',
      source: 'Source code',
      close: 'Close',
      again: 'Read again',
      open: 'Open',
      clue: 'Clue',
      witness: 'Witness statement',
      hint: 'Hint',
      hintLabel: 'Detective hint',
      continue: 'Keep investigating',
      hintDone: 'I’ll take a look',
      listen: 'Read aloud',
      stop: 'Stop reading',
      audioError: 'The audio didn’t start. Tap Read aloud to try again.',
      trailStart: 'Display',
      trailLabel: 'Star-shaped footprints lead from the display to the storeroom.'
    },
    rooms: { exhibit: 'Exhibit room', theater: 'Screening room', hall: 'Hallway', storage: 'Storeroom', desk: 'Front desk' },
    shapes: { wave: 'Wave', star: 'Star', moon: 'Crescent moon' },
    clues: {
      drip: { title: 'The empty display', text: 'There are drops of water on the glass cover. The cushion inside is empty. You look up and see water dripping from the ceiling.' },
      tracks: { title: 'The wet footprints', text: 'You crouch down and see a trail of wet footprints. Every print has a star on it. The trail starts beside the empty display and leads into the storeroom.' },
      register: { title: 'The boot list', text: 'The three young helpers got rain boots when they arrived. Alex drew the boot pattern for each helper on this list.' }
    },
    witnesses: {
      milo: { title: 'Leo', job: 'Runs the projector', text: '“I was testing the film when I heard drip, drip, drip outside. My boots with the wave pattern got wet on the way out, but I did not go near the display.”' },
      rain: { title: 'Ruby', job: 'Cleans the display', text: '“When I was cleaning the display, some water dripped onto my arm. As soon as the opening bell rang, I went to the entrance to hand out programmes.”' },
      lin: { title: 'Finn', job: 'Hands out stickers', text: '“I was helping Alex hand out stickers. Alex said the floor was slippery and told us to keep our own rain boots on. Nobody swapped their boots.”' }
    },
    hints: [
      'Look in the hallway first. Where do the wet footprints start? Where do they stop?',
      'Look closely at the shape in the footprints. Something at the front desk can tell you who wore those boots.'
    ],
    feedback: {
      incomplete: 'Choose one person, one place and two clues.',
      recheck: 'Follow the wet footprints to see where they end. Can you match the shape in the prints to someone’s boots?',
      evidence: 'You found the right person and place! Pick the clue that shows the shape of the footprints, then the one that tells you whose boots made them.'
    },
    solution: [
      'Ruby moved the badge to the storeroom. Her star-patterned boots left a trail from the display to the storeroom.',
      'The badge was safe on a dry towel in the cupboard. Ruby saw water dripping onto the display and moved the badge to keep it dry.'
    ]
  },
  zh: {
    lang: 'zh-CN',
    ui: {
      brand: '星光侦探社',
      sceneHeading: '调查现场',
      witnessHeading: '翻看证词',
      reportHeading: '提交推理',
      progress: '已查看',
      steps: '探案步骤',
      language: '游戏语言',
      skip: '跳到案件',
      caseLabel: '案件 01',
      museum: '星光博物馆',
      titleStart: '消失的',
      titleEnd: '月亮徽章',
      intro: '夜间展览马上就要开始了，展柜里的月亮徽章却不见了。刚才，只有三位小志愿者进过展厅。',
      questions: '谁拿走了徽章？它现在在哪儿？',
      start: '开始调查',
      duration: '约 10 分钟 · 8 岁以上',
      art: '暮色里的星光博物馆，望远镜对着弯月，展柜里的圆垫空空的。',
      sceneHelp: '点一点地图上的标记，把发现记进线索本。',
      hintButton: '要个提示',
      map: '场馆平面图',
      notebook: '线索本',
      notebookHelp: '随时回来翻一翻。',
      witnessHelp: '听听三个人在徽章消失前看到了什么。',
      reportHelp: '选出你的结论，再用两条线索说出理由。',
      personQuestion: '谁搬走了徽章？',
      placeQuestion: '徽章被搬到了哪里？',
      evidenceQuestion: '哪两条线索能帮你找出是谁搬的？',
      evidenceHelp: '先打开线索，读完后就能在这里选它。',
      check: '检查推理',
      solved: '破案啦！',
      restart: '重新探案',
      back: '回到案件开头',
      source: '开源代码',
      close: '关上',
      again: '再看看',
      open: '翻开',
      clue: '现场线索',
      witness: '证词',
      hint: '提示',
      hintLabel: '侦探提示',
      continue: '继续调查',
      hintDone: '我去看看',
      listen: '朗读',
      stop: '停止朗读',
      audioError: '语音没有播放，请再点一次朗读。',
      trailStart: '展台',
      trailLabel: '星星脚印从展台一直通到储物间。'
    },
    rooms: { exhibit: '展厅', theater: '放映室', hall: '走廊', storage: '储物间', desk: '服务台' },
    shapes: { wave: '波浪', star: '星星', moon: '月牙' },
    clues: {
      drip: { title: '空展台', text: '玻璃罩上有几滴水珠，里面的圆垫空空的。你抬头一看，天花板还在往下滴水。' },
      tracks: { title: '走廊的脚印', text: '你蹲下来，看见一串湿脚印。每个脚印的鞋底都有一颗星星。这串脚印从空展台旁边出发，一直走进储物间。' },
      register: { title: '雨靴登记表', text: '三位小志愿者一进门就领了雨靴。管理员阿岚把每个人的鞋底图案画在了登记表上。' }
    },
    witnesses: {
      milo: { title: '阿乐', job: '管放映机', text: '「我在放映室试影片，听见外面滴答滴答的。出来的时候，我的波浪雨靴已经沾上水了，不过我没去展台。」' },
      rain: { title: '小雨', job: '擦展柜', text: '「我最后一次擦展柜时，有水滴到了我的胳膊上。开馆的铃一响，我就去门口帮忙发节目单了。」' },
      lin: { title: '小林', job: '发星星贴纸', text: '「我在服务台帮阿岚发贴纸。她说地上有点滑，让我们一直穿着自己的雨靴。大家都没换过。」' }
    },
    hints: [
      '先看看走廊。湿脚印从哪里出发，最后停在哪儿？',
      '仔细看鞋底的图案。服务台上有一样东西，能告诉你那是谁的雨靴。'
    ],
    feedback: {
      incomplete: '先选一个人、一个地点，再选两条线索。',
      recheck: '再看看湿脚印通到哪里，然后对一对雨靴的鞋底图案。',
      evidence: '方向对了！试试选出一条能看见鞋底图案的线索，再找一条能把图案和人对上的线索。'
    },
    solution: [
      '小雨把徽章搬到了储物间。她穿的星星雨靴在地上留下了脚印，脚印从展台一直通到储物间。',
      '大家打开储物柜，徽章果然躺在一块干毛巾上。原来展台上方漏雨，小雨怕徽章被淋湿，先把它搬到了干燥的地方。'
    ]
  }
};

export function narrationFor(edition) {
  const { ui, clues, witnesses, hints, solution, shapes } = edition;
  const transcripts = {
    briefing: `${ui.titleStart} ${ui.titleEnd}. ${ui.intro} ${ui.questions}`,
    'hint-1': hints[0],
    'hint-2': hints[1],
    solution: [ui.solved, ...solution].join(' ')
  };
  for (const [id, record] of Object.entries({ ...clues, ...witnesses })) {
    transcripts[id] = `${record.title}. ${record.text}`;
  }
  const bootList = bootPatterns.map(({ person, shape }) => {
    const { title } = witnesses[person];
    return edition.lang === 'zh-CN'
      ? `${title}的雨靴是${shapes[shape]}图案。`
      : `${title} wore boots with a ${shapes[shape].toLowerCase()} pattern.`;
  });
  transcripts.register += ' ' + bootList.join(' ');
  return transcripts;
}
