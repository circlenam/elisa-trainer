// ══ ELISA 트레이너 단계 데이터 ══
// PPT 자료: ELISA 기초이론 및 실습프로토콜 (Indirect ELISA)

const STEPS = [

  // ─── Phase 1: ELISA 이론 ───
  {
    id: 1,
    phase: 'Phase 1 · ELISA 이론',
    name: 'ELISA란 무엇인가?',
    action: 'ELISA의 정의와 원리를 확인합니다.',
    reason: '실험 전 분석 원리를 이해해야 실수를 줄일 수 있습니다.',
    warning: null,
    ref: 'ELISA = Enzyme Linked Immuno Sorbent Assay\n항체에 결합된 효소를 통해 액체 샘플 속 특정 항원을 정량하는 방법',
    quiz: {
      type: 'choice',
      question: 'ELISA에서 항원(Antigen)이란 무엇인가요?',
      options: [
        '항체와 결합하는 단백질',
        '효소를 포함하는 완충액',
        '세척에 사용되는 계면활성제',
        'OD값을 측정하는 장비',
      ],
      answer: 0,
      explanation: '항원(Antigen)은 항체와 결합하는 단백질입니다. 항체(Antibody)는 항원과 결합하는 면역반응 산물입니다.',
    },
    visual: 'theory',
  },

  {
    id: 2,
    phase: 'Phase 1 · ELISA 이론',
    name: 'ELISA 종류 선택',
    action: '이번 실습에서 사용할 ELISA 방법을 선택합니다.',
    reason: '각 ELISA 종류마다 수행과정과 용도가 다릅니다. 올바른 방법을 선택해야 합니다.',
    warning: null,
    ref: '• Direct: 항체 1종, 항원 농도 분석\n• Indirect: 항체 2종, 항원/항체 농도 측정\n• Sandwich: 2개 항체쌍, 항원 농도 측정 (가장 일반적)\n• Competitive: 호르몬·독소 등 소분자 측정',
    quiz: {
      type: 'choice',
      question: '이번 실습에서 진행하는 ELISA 방법은?',
      options: [
        'Direct ELISA',
        'Indirect ELISA',
        'Sandwich ELISA',
        'Competitive ELISA',
      ],
      answer: 1,
      explanation: '이번 실습은 Indirect ELISA입니다. 1차 항체(primary Ab)와 효소가 결합된 2차 항체(secondary Ab) 2종을 사용합니다.',
    },
    visual: 'elisa-types',
  },

  {
    id: 3,
    phase: 'Phase 1 · ELISA 이론',
    name: 'Indirect ELISA 수행 순서',
    action: 'Indirect ELISA의 전체 수행 단계 순서를 확인합니다.',
    reason: '전체 흐름을 파악해야 각 단계의 목적을 이해할 수 있습니다.',
    warning: null,
    ref: '① Coating → ② Blocking → ③ 1차 항체 결합 → ④ Washing → ⑤ 2차 항체 결합 → ⑥ Washing → ⑦ Substrate → ⑧ Detection',
    quiz: {
      type: 'choice',
      question: 'Indirect ELISA에서 Blocking의 목적은?',
      options: [
        '항원을 플레이트에 고정시키기 위해',
        '비특이적 결합(non-specific binding)을 방지하기 위해',
        '효소-기질 반응을 정지시키기 위해',
        '2차 항체를 희석하기 위해',
      ],
      answer: 1,
      explanation: 'Blocking은 플레이트의 남은 표면에 단백질이 비특이적으로 결합하는 것을 막아 배경 신호(background)를 줄입니다.',
    },
    visual: 'protocol-flow',
  },

  // ─── Phase 2: 실험 전 주의사항 ───
  {
    id: 4,
    phase: 'Phase 2 · 실험 전 준비',
    name: '실험 전 주의사항 확인',
    action: '실험 시작 전 주요 주의사항을 숙지합니다.',
    reason: '피펫팅 오류, 버블 발생, 오염은 ELISA 결과의 정확도에 직접 영향을 미칩니다.',
    warning: '시약은 충분히 mixing 하되, 거품은 피할 것. 플레이트 바닥면 오염 금지.',
    ref: '• 모든 시약 warm up (냉장 시약 제외)\n• 라벨링 철저히\n• Incubation time ±5분 이내 준수\n• 플레이트 쌓지 말 것\n• Substrate는 혼합 후 15분 이내 사용',
    quiz: {
      type: 'choice',
      question: 'ELISA 실험 중 버블(bubble)이 웰에 생기면 어떤 문제가 발생하나요?',
      options: [
        '항체 농도가 변한다',
        '웰 바닥면을 막아 항원-항체 반응, 세척, 기질반응이 불균일해진다',
        'Stop solution이 중화된다',
        '흡광도 파장이 바뀐다',
      ],
      answer: 1,
      explanation: '버블이 웰 바닥면을 막으면 항원-항체 반응, 세척, 효소-기질 반응이 균일하게 일어나지 않아 정량 정확도가 저하됩니다.',
    },
    visual: 'precautions',
  },

  {
    id: 5,
    phase: 'Phase 2 · 실험 전 준비',
    name: '피펫 선택',
    action: '시약 부피에 맞는 올바른 마이크로피펫을 선택합니다.',
    reason: '피펫 선택 오류는 부피 오차를 유발하여 희석 배수를 틀리게 만듭니다.',
    warning: '점성이 강한 시료일수록 배출 시간이 오래 걸리므로 서두르지 말 것.',
    ref: '• 파란색(1000 μL): 200~1000 μL\n• 노란색(200 μL): 20~200 μL\n• 회색(10 μL): 0.5~10 μL\n• 멀티피펫(회색): 다채널, 200 μL\n• 파이펫 에이드(파랑): 5~50 mL',
    quiz: {
      type: 'choice',
      question: '50 μL 시약을 각 웰에 분주할 때 사용할 적절한 피펫은?',
      options: [
        '파란색 피펫 (200~1000 μL)',
        '노란색 피펫 (20~200 μL)',
        '회색 피펫 (0.5~10 μL)',
        '파이펫 에이드',
      ],
      answer: 1,
      explanation: '50 μL는 노란색 피펫(20~200 μL)의 범위에 해당합니다. 50 μL로 설정하여 사용합니다.',
    },
    visual: 'pipette-select',
  },

  // ─── Phase 3: 시약 준비 ───
  {
    id: 6,
    phase: 'Phase 3 · 시약 준비',
    name: '1x PBS 용액 제조',
    action: '10x PBS를 증류수로 희석하여 1x PBS 1,500 μL를 제조합니다.',
    reason: '1x PBS는 항원 희석 및 코팅에 사용됩니다. 정확한 희석 비율이 중요합니다.',
    warning: 'Tween20이 들어간 용액은 볼텍서 대신 손으로 가볍게 섞을 것.',
    ref: '1x PBS (1,500 μL)\n= DW (1,350 μL) + 10x PBS (150 μL)',
    quiz: {
      type: 'choice',
      question: '1x PBS 1,500 μL 제조 시 10x PBS는 몇 μL 필요한가요?',
      options: [
        '15 μL',
        '50 μL',
        '150 μL',
        '300 μL',
      ],
      answer: 2,
      explanation: '1x PBS = 10x PBS를 10배 희석. 1,500 ÷ 10 = 150 μL의 10x PBS + 1,350 μL DW',
    },
    visual: 'reagent-prep',
  },

  {
    id: 7,
    phase: 'Phase 3 · 시약 준비',
    name: 'Wash Buffer 제조',
    action: '1x PBS + 0.05% Tween20이 되도록 Wash buffer 40 mL를 제조합니다.',
    reason: 'Wash buffer의 계면활성제(Tween20)가 비특이적 결합을 제거하는 데 도움을 줍니다.',
    warning: 'Tween20 함유 용액은 볼텍서 사용 시 거품 발생. 손으로 가볍게 흔들어 혼합.',
    ref: 'Wash buffer (40,000 μL)\n= DW (35,800 μL)\n+ 10x PBS (4,000 μL)\n+ 10% Tween20 (200 μL)',
    quiz: {
      type: 'choice',
      question: 'Wash buffer 40 mL 제조 시 10% Tween20은 몇 μL 필요한가요?',
      options: [
        '20 μL',
        '100 μL',
        '200 μL',
        '400 μL',
      ],
      answer: 2,
      explanation: '0.05% Tween20이 되려면: 40,000 × 0.0005 = 20 μL의 순수 Tween20 필요. 10% 용액이므로 20 ÷ 0.1 = 200 μL',
    },
    visual: 'reagent-prep',
  },

  {
    id: 8,
    phase: 'Phase 3 · 시약 준비',
    name: '항원·항체 용액 희석',
    action: '1x Antigen, 1x Primary Ab, 1x Secondary Ab 용액을 각각 제조합니다.',
    reason: '모든 시약은 사용 전 정확한 희석이 필요합니다. 50x 원액을 각 희석액으로 희석합니다.',
    warning: '사용 파이펫: 0.5~10 μL 회색 피펫으로 소량 원액을 정확히 취합니다.',
    ref: '• 1x Antigen (250 μL) = 1x PBS (245 μL) + 50x Ag (5 μL)\n• 1x 1st Ab (1,250 μL) = Wash buffer (1,225 μL) + 50x 1st Ab (25 μL)\n• 1x 2nd Ab (1,250 μL) = Wash buffer (1,225 μL) + 50x 2nd Ab (25 μL)',
    quiz: {
      type: 'choice',
      question: '1x Primary Antibody 용액 제조 시 50x 원액은 몇 μL 넣나요?',
      options: [
        '5 μL',
        '25 μL',
        '50 μL',
        '125 μL',
      ],
      answer: 1,
      explanation: '1x 1st Ab (1,250 μL) = Wash buffer (1,225 μL) + 50x 1st Ab (25 μL). 1,250 ÷ 50 = 25 μL',
    },
    visual: 'reagent-prep',
  },

  // ─── Phase 4: Protein Coating ───
  {
    id: 9,
    phase: 'Phase 4 · Protein Coating',
    name: '플레이트 라벨링 및 준비',
    action: '96-well 플레이트와 각 시약 튜브에 라벨을 표기하고 사용하지 않는 웰은 밀봉합니다.',
    reason: '라벨링은 시약 혼동을 방지하고, 밀봉은 시약 증발과 오염을 막습니다.',
    warning: '플레이트 바닥면이 오염되지 않도록 접촉을 피할 것.',
    ref: '• 튜브 뚜껑과 옆면에 시약 이름 표기\n• 사용할 웰만 개방\n• 나머지 웰은 필름으로 완전 밀봉\n• Wash buffer는 reagent reservoir에 미리 준비',
    quiz: {
      type: 'choice',
      question: '플레이트 바닥면 오염 시 어떤 문제가 발생하나요?',
      options: [
        '항체가 변성된다',
        '흡광도 측정값에 오류가 발생한다',
        'TMB 색이 바뀐다',
        '세척이 안 된다',
      ],
      answer: 1,
      explanation: 'ELISA reader는 웰 바닥면의 흡광도를 측정하므로 바닥면 손상/오염 시 데이터 오류가 발생합니다.',
    },
    visual: 'plate-96',
  },

  {
    id: 10,
    phase: 'Phase 4 · Protein Coating',
    name: '항원 로딩 — Well 1 (1000 ng/mL)',
    action: '1x PBS 50 μL를 well 2~12에 넣고, 1x Antigen(1,000 ng/mL) 100 μL를 well 1에 넣습니다.',
    reason: 'Well 1에 최고 농도 항원을 로딩한 뒤 순차 희석하여 검량선을 만들기 위함입니다.',
    warning: '노란색 피펫 100 μL 설정. 피펫팁이 웰 바닥에 닿지 않도록 웰 벽면에 붙여서 로딩.',
    ref: 'Serial dilution (1:2)\nWell 1: 1,000 ng/mL → Well 2: 500 → Well 3: 250 ...\nWell 11: ~2 ng/mL, Well 12: Blank',
    quiz: {
      type: 'choice',
      question: 'Well 2~12에는 먼저 무엇을 넣어야 하나요?',
      options: [
        '항원 용액 100 μL',
        '1x PBS 50 μL',
        'Wash buffer 200 μL',
        '1차 항체 50 μL',
      ],
      answer: 1,
      explanation: 'Serial dilution을 위해 well 2~12에 먼저 1x PBS 50 μL를 넣어 희석 기반을 만들어야 합니다.',
    },
    visual: 'plate-loading',
  },

  {
    id: 11,
    phase: 'Phase 4 · Protein Coating',
    name: 'Serial Dilution (순차 희석)',
    action: 'Well 1 → 2 → ... → 11까지 순차적으로 50 μL씩 옮기며 1:2 희석을 진행합니다.',
    reason: '각 웰의 항원 농도를 정확히 반으로 줄여 검량선 표준물질을 만들기 위함입니다.',
    warning: '각 웰마다 피펫팁을 교체하고, 피펫팅을 약 15회 반복하여 충분히 혼합합니다.',
    ref: 'Well 1: 1,000 ng/mL\nWell 2: 500 ng/mL\nWell 3: 250 ng/mL\nWell 4: 125 ng/mL\n...\nWell 11: ~2 ng/mL\nWell 12: Blank (PBS만)',
    quiz: {
      type: 'choice',
      question: 'Well 11에서 50 μL를 취한 후 그 용액을 어떻게 처리하나요?',
      options: [
        'Well 12에 넣는다',
        '버린다',
        '1차 항체에 섞는다',
        '보관해 둔다',
      ],
      answer: 1,
      explanation: 'Well 11의 50 μL는 버려서 모든 웰의 최종 부피를 50 μL로 동일하게 맞춥니다. Well 12는 Blank(PBS만).',
    },
    visual: 'serial-dilution',
  },

  {
    id: 12,
    phase: 'Phase 4 · Protein Coating',
    name: '항원 흡착 대기',
    action: '항원이 플라스틱 웰 바닥에 흡착될 수 있도록 5분 대기합니다.',
    reason: '항원이 충분히 흡착되어야 이후 세척 과정에서 손실 없이 고정됩니다.',
    warning: 'Incubation time ±5분 이내 준수.',
    ref: '• 실온(RT) 5분 대기\n• 플레이트를 흔들거나 쌓지 말 것\n• 긴 배양이 필요한 경우 4℃ overnight 또는 37℃ 2h 가능',
    quiz: {
      type: 'choice',
      question: '항원 흡착 시 일반적인 코팅 완충액(pH 범위)은?',
      options: [
        'pH 4.0 (산성 완충액)',
        'pH 7.4 PBS 또는 pH 9.6 sodium carbonate',
        'pH 11.0 (강알칼리)',
        'pH 2.0 (강산)',
      ],
      answer: 1,
      explanation: 'Protein coating에는 일반적으로 PBS (pH 7.4) 또는 sodium carbonate 완충용액 (pH 9.6)을 사용합니다.',
    },
    visual: 'plate-incubate',
  },

  // ─── Phase 5: Wash ───
  {
    id: 13,
    phase: 'Phase 5 · Wash (세척)',
    name: '1차 세척 — 항원 코팅 후',
    action: '웰 입구를 아래로 향하게 하여 용액을 제거하고, 종이타월에 가볍게 두드립니다. Wash buffer 200 μL를 넣고 즉시 제거. 총 2회 반복.',
    reason: '결합하지 않은 항원을 제거하여 배경 신호를 낮춥니다.',
    warning: '세척 후 Wash buffer를 최대한 제거. 웰이 마르지 않도록 신속히 다음 단계 진행.',
    ref: '세척 방법:\n① 웰 입구 아래로 → 용액 제거\n② 종이타월에 두드려 잔여 제거\n③ Wash buffer 200 μL 넣기\n④ 즉시 제거 (30초~1분 대기 없음)\n⑤ 2회 반복',
    quiz: {
      type: 'choice',
      question: '항원 코팅 후 세척(Wash) 횟수는?',
      options: [
        '1회',
        '2회',
        '3회',
        '5회',
      ],
      answer: 1,
      explanation: '항원 코팅 후 세척은 총 2회 실시합니다. (2차 항체 결합 후에는 3회)',
    },
    visual: 'wash',
  },

  // ─── Phase 6: 1차 항체 ───
  {
    id: 14,
    phase: 'Phase 6 · 1차 항체 결합',
    name: '1차 항체(Primary Ab) 결합',
    action: '1x Primary antibody 용액 50 μL를 각 웰에 넣고 5분 대기합니다.',
    reason: '1차 항체가 코팅된 항원과 특이적으로 결합합니다.',
    warning: '노란색 피펫 50 μL 설정. 각 웰마다 동일 횟수로 피펫팅하여 일관성 유지.',
    ref: '최적 항체 농도 기준:\n• 가장 높은 농도의 OD값: 1.5~1.7\n• Blank OD값: 이 값의 10% 미만',
    quiz: {
      type: 'choice',
      question: '1차 항체 처리 후 최적 결과의 최고 OD값 범위는?',
      options: [
        '0.1~0.3',
        '0.5~0.8',
        '1.5~1.7',
        '2.5~3.0',
      ],
      answer: 2,
      explanation: '가장 높은 농도의 OD값이 1.5~1.7이고, blank OD값이 이 값의 10% 미만이어야 적합한 항체 농도입니다.',
    },
    visual: 'antibody-binding',
  },

  {
    id: 15,
    phase: 'Phase 6 · 1차 항체 결합',
    name: '2차 세척 — 1차 항체 후',
    action: '결합하지 않은 1차 항체를 제거합니다. Wash buffer 200 μL로 2회 세척합니다.',
    reason: '미결합 1차 항체가 남아있으면 2차 항체가 비특이적으로 결합하여 배경 신호가 높아집니다.',
    warning: '각 세척 사이 기다리는 시간 없이 빠르게 처리합니다.',
    ref: '세척 순서:\n① 웰 용액 제거\n② Wash buffer 200 μL 추가 → 제거\n③ 총 2회',
    quiz: {
      type: 'choice',
      question: '1차 항체 결합 후 세척의 목적은?',
      options: [
        '2차 항체를 희석하기 위해',
        '항원과 결합하지 않은 1차 항체를 제거하기 위해',
        '플레이트를 건조시키기 위해',
        'TMB 기질을 활성화하기 위해',
      ],
      answer: 1,
      explanation: '세척은 항원과 결합하지 않은 미결합 1차 항체를 제거하여 비특이적 신호를 줄이는 것이 목적입니다.',
    },
    visual: 'wash',
  },

  // ─── Phase 7: 2차 항체 ───
  {
    id: 16,
    phase: 'Phase 7 · 2차 항체 결합',
    name: '2차 항체(Secondary Ab) 결합',
    action: '1x Secondary antibody 용액 50 μL를 각 웰에 넣고 5분 대기합니다.',
    reason: '효소(HRP)가 결합된 2차 항체가 1차 항체에 결합하여 신호를 증폭시킵니다.',
    warning: '2차 항체 결합 후 세척은 3회로, 1차 항체 후 세척(2회)보다 한 번 더 실시합니다.',
    ref: '2차 항체 역할:\n• 1차 항체에 결합\n• HRP(Horseradish Peroxidase) 효소 부착\n• TMB 기질과 반응하여 색 발현',
    quiz: {
      type: 'choice',
      question: '2차 항체에 결합되어 있는 효소는?',
      options: [
        'TMB (Tetramethylbenzidine)',
        'HRP (Horseradish Peroxidase)',
        'PBS (Phosphate Buffered Saline)',
        'Avidin',
      ],
      answer: 1,
      explanation: '2차 항체에는 HRP(Horseradish Peroxidase) 효소가 결합되어 있으며, TMB 기질과 반응하여 청색을 나타냅니다.',
    },
    visual: 'antibody-binding',
  },

  {
    id: 17,
    phase: 'Phase 7 · 2차 항체 결합',
    name: '3차 세척 — 2차 항체 후',
    action: '결합하지 않은 2차 항체를 제거합니다. Wash buffer 200 μL로 3회 세척합니다.',
    reason: '미결합 2차 항체가 남으면 TMB 기질과 반응하여 배경 신호가 크게 높아집니다.',
    warning: '2차 항체 후 세척은 1차 항체 후보다 1회 더 많은 3회!',
    ref: '세척 횟수 비교:\n• 항원 코팅 후: 2회\n• 1차 항체 후: 2회\n• 2차 항체 후: 3회 ← 가장 중요',
    quiz: {
      type: 'choice',
      question: '2차 항체 결합 후 세척은 몇 회 실시하나요?',
      options: [
        '1회',
        '2회',
        '3회',
        '5회',
      ],
      answer: 2,
      explanation: '2차 항체 결합 후에는 primary Ab와 결합하지 않은 secondary Ab를 충분히 제거하기 위해 총 3회 세척합니다.',
    },
    visual: 'wash',
  },

  // ─── Phase 8: Substrate ───
  {
    id: 18,
    phase: 'Phase 8 · Substrate & Detection',
    name: 'TMB Substrate 처리',
    action: 'TMB 용액 50 μL를 각 웰에 넣고 호일로 감싼 채 5분 대기합니다.',
    reason: 'TMB는 HRP 효소와 반응하여 청색을 나타냅니다. 빛에 민감하므로 호일로 차광해야 합니다.',
    warning: 'Substrate는 혼합 후 15분 이내 사용. 버블 발생하지 않도록 주의.',
    ref: 'TMB (3,3\',5,5\'-Tetramethylbenzidine)\n• HRP와 반응 → 청색 발색\n• Stop solution (H₂SO₄) 처리 후 → 황색으로 변함\n• 반응 시간: 5분 (호일 차광)',
    quiz: {
      type: 'choice',
      question: 'TMB 기질 처리 중 호일로 감싸는 이유는?',
      options: [
        '온도를 높이기 위해',
        '빛에 의한 기질 분해를 막기 위해',
        '세균 오염을 막기 위해',
        '건조를 막기 위해',
      ],
      answer: 1,
      explanation: 'TMB는 빛에 민감하여 광분해될 수 있으므로, 반응 중 호일로 플레이트를 감싸 차광해야 합니다.',
    },
    visual: 'substrate',
  },

  {
    id: 19,
    phase: 'Phase 8 · Substrate & Detection',
    name: 'Stop Solution 처리',
    action: 'Stop solution (1M H₂SO₄) 50 μL를 각 웰에 넣어 반응을 정지시킵니다.',
    reason: 'H₂SO₄는 TMB-HRP 반응을 중단시키고 색을 청색에서 황색으로 전환시킵니다.',
    warning: '황산(H₂SO₄)은 강산입니다. 피부 접촉 주의, 장갑 착용 필수.',
    ref: 'Stop solution 처리 후:\n• 색상 변화: 청색 → 황색\n• 측정 파장: 450 nm\n\nStop solution 미처리 시:\n• 측정 파장: 655 nm',
    quiz: {
      type: 'choice',
      question: 'Stop solution(H₂SO₄) 처리 후 측정 파장은?',
      options: [
        '280 nm',
        '450 nm',
        '655 nm',
        '750 nm',
      ],
      answer: 1,
      explanation: 'Stop solution(H₂SO₄) 처리 후에는 450 nm에서 측정합니다. 미처리 시에는 655 nm에서 측정합니다.',
    },
    visual: 'substrate',
  },

  // ─── Phase 9: SkanIt 소프트웨어 ───
  {
    id: 20,
    phase: 'Phase 9 · SkanIt 소프트웨어',
    name: 'ELISA Reader 전원 및 소프트웨어 실행',
    action: 'ELISA reader 전원을 켜고 PC에 케이블을 연결한 뒤 SkanIt 소프트웨어를 실행합니다.',
    reason: '측정 전 기기와 소프트웨어가 정상 연결되어야 데이터 취득이 가능합니다.',
    warning: '소프트웨어 실행 후 New session을 클릭해야 새 측정을 시작할 수 있습니다.',
    ref: '실행 순서:\n① ELISA reader 전원 ON\n② PC에 케이블 연결\n③ SkanIt 소프트웨어 실행\n④ New session 클릭',
    quiz: {
      type: 'choice',
      question: 'SkanIt 소프트웨어에서 새 측정을 시작하려면 어느 버튼을 클릭해야 하나요?',
      options: [
        'Open session',
        'New session',
        'Export to Excel',
        'Standard curve',
      ],
      answer: 1,
      explanation: 'SkanIt 소프트웨어에서 새로운 측정을 시작하려면 "New session" 버튼을 클릭합니다.',
    },
    visual: 'software',
  },

  {
    id: 21,
    phase: 'Phase 9 · SkanIt 소프트웨어',
    name: '플레이트 레이아웃 설정',
    action: '플레이트 종류, Well type 지정, Standard 농도 입력, Blank 웰(12번) 지정을 설정합니다.',
    reason: '올바른 레이아웃 설정이 있어야 소프트웨어가 각 웰을 정확히 인식하고 검량선을 계산합니다.',
    warning: 'Standard 설정: Well 복제 후 Serial dilution 농도값(1000, 500, 250...) 순서대로 입력. Well 12는 반드시 Blank로 지정.',
    ref: '설정 항목:\n• Well type: Standard / Blank\n• Standard: Concentrations-Values\n• 농도: 1000→500→250→...ng/mL\n• Well 12: Blank type',
    quiz: {
      type: 'choice',
      question: 'Well 12번을 어떤 타입으로 지정해야 하나요?',
      options: [
        'Standard',
        'Unknown',
        'Blank',
        'Control',
      ],
      answer: 2,
      explanation: 'Well 12는 항원 없이 PBS만 들어있는 Blank 웰입니다. Blank type으로 지정하여 배경 흡광도를 보정합니다.',
    },
    visual: 'software',
  },

  {
    id: 22,
    phase: 'Phase 9 · SkanIt 소프트웨어',
    name: '측정 파장 및 4PL 커브 설정',
    action: 'Protocol Absorbance에서 파장을 설정하고, Result에서 Standard curve Fit type을 4PL로 지정합니다.',
    reason: '4PL(4-Parameter Logistic) 커브는 ELISA 검량선의 S자형 곡선에 가장 적합한 모델입니다.',
    warning: 'Stop solution 사용 여부에 따라 파장이 다릅니다: 450 nm vs 655 nm.',
    ref: '파장 설정:\n• Stop solution 사용: 450 nm\n• Stop solution 미사용: 655 nm\n\n검량선: 4PL (4-Parameter Logistic)\nR² 기준: 0.99~1.0',
    quiz: {
      type: 'choice',
      question: 'ELISA 검량선에 적합한 Fit type은?',
      options: [
        '선형(Linear)',
        '2PL',
        '4PL (4-Parameter Logistic)',
        '지수형(Exponential)',
      ],
      answer: 2,
      explanation: 'ELISA 검량선은 S자형 곡선이므로 4PL(4-Parameter Logistic) 커브 피팅이 가장 적합합니다. R² = 0.99~1.0이어야 합니다.',
    },
    visual: 'software',
  },

  {
    id: 23,
    phase: 'Phase 9 · SkanIt 소프트웨어',
    name: '플레이트 삽입 및 Start 측정',
    action: '플레이트를 ELISA reader에 삽입하고 Start 버튼을 눌러 측정을 시작합니다.',
    reason: '측정 후 각 웰의 OD값으로 4PL 곡선이 자동 생성되고 농도가 계산됩니다.',
    warning: '플레이트 삽입 방향 확인. 측정 중 기기 흔들지 말 것.',
    ref: '삽입 방법:\n• 전원 버튼 또는 ▲▼ 버튼으로 삽입구 개방\n• 플레이트 A1 위치 맞춰 삽입\n• Start 클릭\n• 측정 완료 후 자동으로 삽입구 열림\n\n결과 추출: Export to Excel 버튼',
    quiz: {
      type: 'choice',
      question: '측정 결과 데이터를 Excel로 추출하는 버튼은?',
      options: [
        'Start',
        'New session',
        'Export to Excel',
        'Standard curve',
      ],
      answer: 2,
      explanation: '"Export to Excel" 버튼을 클릭하면 생성된 4PL 곡선과 농도 데이터를 엑셀 파일로 바로 추출할 수 있습니다.',
    },
    visual: 'software',
  },

  // ─── Phase 10: 마무리 ───
  {
    id: 24,
    phase: 'Phase 10 · 실험 마무리',
    name: '플레이트 세척 및 정리',
    action: '측정 완료 후 플레이트 내 용액을 모두 제거하고, 증류수(DW)로 웰을 세척 후 건조 보관합니다.',
    reason: '측정 후 잔류 시약이 굳어 다음 실험에 영향을 줄 수 있으므로 즉시 정리합니다.',
    warning: '결과 데이터 저장 및 출력 확인 후 마무리. CV < 10%, R² = 0.99~1.0 확인.',
    ref: '결과 판정 기준:\n• CV (변동계수) < 10%\n• Blank OD < 0.1\n• R² = 0.99~1.0\n\n마무리:\n① 용액 전량 제거\n② DW 세척 후 건조 보관',
    quiz: {
      type: 'choice',
      question: 'ELISA 결과의 재현성 기준으로 올바른 것은?',
      options: [
        'CV > 50%, R² > 0.5',
        'CV < 10%, R² = 0.99~1.0',
        'CV < 30%, R² > 0.8',
        'CV < 5%, R² > 0.95',
      ],
      answer: 1,
      explanation: 'ELISA 결과 재현성 기준: CV < 10%, Blank OD < 0.1, R² = 0.99~1.0이어야 신뢰할 수 있는 결과입니다.',
    },
    visual: 'finish',
  },
];

// 자유탐색 섹션 데이터
const FREE_SECTIONS = [
  {
    title: '🔬 ELISA란?',
    tags: ['green'],
    tagLabels: ['기초이론'],
    content: `ELISA(Enzyme Linked Immuno Sorbent Assay)는 항체에 결합된 효소를 통해 검체 내 특정 항원을 분석하는 방법입니다. 액체 샘플 속 특정 물질이 있는지, 얼마나 들어있는지 정량이 가능합니다.

<b>항체(Antibody)</b>: 항원과 결합하는 단백질. 외부 침입자로부터 생체를 보호하기 위해 만들어지는 면역반응 산물.
<b>항원(Antigen)</b>: 항체와 결합하는 단백질.`,
  },
  {
    title: '📊 ELISA 종류 비교',
    tags: ['blue','green','amber','red'],
    tagLabels: ['Direct','Indirect','Sandwich','Competitive'],
    content: `<b>Direct ELISA</b>: 항체 1종. 항원을 플레이트에 코팅하여 샘플 내 항원 농도 분석.

<b>Indirect ELISA</b>: 항체 2종(1차·2차). 항원/항체 농도 측정. 바이러스 항체 생성 확인, 항체 신약 개발.

<b>Sandwich ELISA</b> ⭐(가장 일반적): 2개 항체쌍(Capture Ab + Detection Ab). 복잡한 샘플 분석에 특히 적합. 항원 정제 불필요.

<b>Competitive ELISA</b>: 샘플 항원/항체와 플레이트 항체/항원이 결합을 경쟁. 신호 세기가 농도에 반비례. 펩타이드·호르몬 등 소분자 측정.`,
  },
  {
    title: '⚗️ 시약 제조 레시피',
    tags: ['teal'],
    tagLabels: ['시약 준비'],
    content: `<b>1x PBS (1,500 μL)</b>
= DW 1,350 μL + 10x PBS 150 μL

<b>Wash buffer (40 mL)</b>
= DW 35,800 μL + 10x PBS 4,000 μL + 10% Tween20 200 μL
⚠️ Tween20 함유 → 손으로 가볍게 혼합

<b>1x Antigen (250 μL)</b>
= 1x PBS 245 μL + 50x Ag 5 μL

<b>1x Primary Ab (1,250 μL)</b>
= Wash buffer 1,225 μL + 50x 1st Ab 25 μL

<b>1x Secondary Ab (1,250 μL)</b>
= Wash buffer 1,225 μL + 50x 2nd Ab 25 μL`,
  },
  {
    title: '🔢 Serial Dilution (순차 희석)',
    tags: ['amber'],
    tagLabels: ['실험 프로토콜'],
    content: `Well 1~12 (1:2 희석 계열):
Well 1: 1,000 ng/mL
Well 2: 500 ng/mL
Well 3: 250 ng/mL
Well 4: 125 ng/mL
Well 5: 62.5 ng/mL
Well 6: 31.25 ng/mL
Well 7: 15.6 ng/mL
Well 8: 7.8 ng/mL
Well 9: 3.9 ng/mL
Well 10: ~2 ng/mL
Well 11: ~1 ng/mL (50 μL 버림)
Well 12: Blank (PBS만)

피펫팅: 약 15회 반복 혼합 / 각 웰마다 팁 교체`,
  },
  {
    title: '🧫 실험 단계별 세척 횟수',
    tags: ['blue'],
    tagLabels: ['세척 프로토콜'],
    content: `<b>Wash 공통 방법</b>:
① 웰 입구 아래로 → 용액 제거
② 종이타월에 가볍게 두드려 잔여 제거
③ Wash buffer 200 μL 넣기
④ 즉시 제거 (대기 없음)
⑤ 횟수만큼 반복

<b>세척 횟수</b>:
• 항원 코팅 후 → 2회
• 1차 항체(Primary Ab) 후 → 2회
• 2차 항체(Secondary Ab) 후 → <b style="color:#60a5fa">3회 (가장 중요)</b>

⚠️ 버블 발생 주의. Wash buffer 최대한 제거.`,
  },
  {
    title: '📡 SkanIt 소프트웨어 설정',
    tags: ['teal'],
    tagLabels: ['소프트웨어'],
    content: `<b>실행 순서</b>:
① ELISA reader 전원 ON
② PC 케이블 연결
③ SkanIt 실행 → New session
④ Plate layout: 플레이트 종류 선택
⑤ Well type: Standard(Well 1~11) / Blank(Well 12)
⑥ Standard 농도 입력 (1000~1 ng/mL, Serial dilution)
⑦ Protocol Absorbance 파장 설정:
   - Stop solution 사용: <b>450 nm</b>
   - Stop solution 미사용: <b>655 nm</b>
⑧ Result → Standard curve → Fit type: <b>4PL</b>
⑨ Start → 측정
⑩ Export to Excel로 데이터 추출`,
  },
  {
    title: '✅ 결과 판정 기준',
    tags: ['green'],
    tagLabels: ['데이터 해석'],
    content: `<b>재현성 평가 기준</b>:
• CV (변동계수) < 10%
• Blank OD < 0.1
• R² value: 0.99~1.0

<b>항체 농도 적정 기준</b>:
• 최고 농도 OD값: 1.5~1.7
• Blank OD값: 최고 OD의 10% 미만

<b>TMB 기질 색 변화</b>:
• HRP 반응: 청색
• Stop solution(H₂SO₄) 처리 후: 황색 → 450 nm 측정`,
  },
  {
    title: '⚠️ 피펫팅 주의사항',
    tags: ['red'],
    tagLabels: ['주의사항'],
    content: `• 시료 흡입 시 푸쉬버튼을 천천히 놓을 것 (빠르게 놓으면 부피 오차 발생)
• 팁이 웰 바닥에 닿지 않도록 주의 (흡광도 측정값 오류 원인)
• 각 웰마다 동일 횟수 피펫팅으로 일관성 유지
• Pre-rinse pipetting 권장
• 버블 발생 주의 (세척/반응 불균일 원인)
• 점성 시료: 2step까지 눌러 완전 배출
• 웰 벽면에 팁을 붙여서 로딩할 것`,
  },
];
