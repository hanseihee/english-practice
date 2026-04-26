export interface Response {
  english: string;
  korean: string;
}

export interface Example {
  english: string;
  korean: string;
  response?: Response;
}

export interface Pattern {
  id: number;
  pattern: string;
  meaning: string;
  description: string;
  category: "intent" | "request" | "opinion" | "feeling" | "explanation";
  examples: Example[];
}

export const patterns: Pattern[] = [
  {
    id: 1,
    pattern: "I'm trying to",
    meaning: "~하려고 노력 중이야",
    description: "지금 이 순간 무언가를 해보려고 애쓰고 있는 상태를 표현해요.",
    category: "intent",
    examples: [
      {
        english: "I'm trying to sleep.",
        korean: "자려고 노력 중이야.",
        response: { english: "Sorry, I'll keep it down.", korean: "미안, 조용히 할게." },
      },
      {
        english: "I'm trying to lose weight.",
        korean: "살을 빼려고 노력 중이야.",
        response: { english: "Good for you! Keep it up.", korean: "잘하고 있네! 계속 화이팅." },
      },
      {
        english: "I'm trying to focus.",
        korean: "집중하려고 노력 중이야.",
        response: { english: "I'll leave you alone, then.", korean: "그럼 방해 안 할게." },
      },
      {
        english: "I'm trying to learn Spanish.",
        korean: "스페인어를 배우려고 노력 중이야.",
        response: { english: "That's awesome. ¿Cómo va?", korean: "멋지다. 잘되고 있어?" },
      },
    ],
  },
  {
    id: 2,
    pattern: "I'm supposed to",
    meaning: "~하기로 되어 있어",
    description: "약속, 의무, 또는 규칙상 해야 하는 일을 말할 때 써요.",
    category: "explanation",
    examples: [
      {
        english: "I'm supposed to be there now.",
        korean: "지금 거기 있어야 해.",
        response: { english: "You'd better hurry up!", korean: "서두르는 게 좋겠다!" },
      },
      {
        english: "I'm supposed to meet him at three.",
        korean: "3시에 그를 만나기로 했어.",
        response: { english: "Don't be late then.", korean: "그럼 늦지 마." },
      },
      {
        english: "I'm supposed to finish this today.",
        korean: "오늘 이걸 끝내야 해.",
        response: { english: "Need a hand with anything?", korean: "도와줄 거 있어?" },
      },
      {
        english: "I'm supposed to call my mom back.",
        korean: "엄마한테 다시 전화하기로 했어.",
        response: { english: "Then go ahead, I'll wait.", korean: "그럼 어서 해, 기다릴게." },
      },
    ],
  },
  {
    id: 3,
    pattern: "I was about to",
    meaning: "막 ~하려던 참이었어",
    description: "방금 무언가를 하기 직전이었음을 강조하는 표현이에요.",
    category: "explanation",
    examples: [
      {
        english: "I was about to call you.",
        korean: "막 너한테 전화하려던 참이었어.",
        response: { english: "Really? Great timing!", korean: "정말? 타이밍 좋네!" },
      },
      {
        english: "I was about to leave.",
        korean: "막 나가려던 참이었어.",
        response: { english: "Wait, give me a minute.", korean: "잠깐, 1분만 줘." },
      },
      {
        english: "I was about to ask the same thing.",
        korean: "막 같은 걸 물어보려던 참이었어.",
        response: { english: "Great minds think alike.", korean: "역시 통하네." },
      },
      {
        english: "I was about to go to bed.",
        korean: "막 자려던 참이었어.",
        response: { english: "Sorry, I'll let you go.", korean: "미안, 그만 끊을게." },
      },
    ],
  },
  {
    id: 4,
    pattern: "I'm here to",
    meaning: "~하러 왔어",
    description: "방문 목적이나 본인이 온 이유를 분명히 밝힐 때 써요.",
    category: "intent",
    examples: [
      {
        english: "I'm here to help you.",
        korean: "도와주러 왔어.",
        response: { english: "Thank you so much.", korean: "정말 고마워." },
      },
      {
        english: "I'm here to see Mr. Kim.",
        korean: "김 선생님 뵈러 왔어요.",
        response: { english: "He's in his office.", korean: "사무실에 계세요." },
      },
      {
        english: "I'm here to pick up my order.",
        korean: "주문한 거 받으러 왔어요.",
        response: { english: "Can I see your receipt?", korean: "영수증 좀 보여주시겠어요?" },
      },
      {
        english: "I'm here to apologize.",
        korean: "사과하러 왔어.",
        response: { english: "I appreciate that.", korean: "그렇게 말해줘서 고마워." },
      },
    ],
  },
  {
    id: 5,
    pattern: "I've been ~ing",
    meaning: "그동안 쭉 ~해 왔어",
    description: "과거부터 지금까지 계속 이어지고 있는 행동을 표현해요.",
    category: "explanation",
    examples: [
      {
        english: "I've been waiting for you.",
        korean: "계속 너 기다리고 있었어.",
        response: { english: "Sorry I'm late.", korean: "늦어서 미안." },
      },
      {
        english: "I've been working out lately.",
        korean: "요즘 운동하고 있어.",
        response: { english: "I can tell — looking good!", korean: "티 나! 좋아 보여." },
      },
      {
        english: "I've been thinking about it.",
        korean: "그것에 대해 계속 생각하고 있어.",
        response: { english: "And what did you decide?", korean: "그래서 뭘 결정했어?" },
      },
      {
        english: "I've been studying English every day.",
        korean: "매일 영어 공부하고 있어.",
        response: { english: "It really shows!", korean: "정말 티 나!" },
      },
    ],
  },
  {
    id: 6,
    pattern: "Let me",
    meaning: "내가 ~할게",
    description: "본인이 직접 행동하겠다고 자발적으로 제안할 때 써요.",
    category: "intent",
    examples: [
      {
        english: "Let me check.",
        korean: "내가 확인해 볼게.",
        response: { english: "Take your time.", korean: "천천히 해." },
      },
      {
        english: "Let me think about it.",
        korean: "생각 좀 해볼게.",
        response: { english: "Sure, no rush.", korean: "그래, 서두르지 마." },
      },
      {
        english: "Let me get the door.",
        korean: "내가 문 열어줄게.",
        response: { english: "Thanks, that's kind of you.", korean: "고마워, 친절하네." },
      },
      {
        english: "Let me know what you think.",
        korean: "어떻게 생각하는지 알려줘.",
        response: { english: "I'll text you later.", korean: "나중에 문자할게." },
      },
    ],
  },
  {
    id: 7,
    pattern: "Can I get",
    meaning: "~ 주시겠어요?",
    description: "주문이나 부탁을 부드럽게 할 때 자주 쓰는 표현이에요.",
    category: "request",
    examples: [
      {
        english: "Can I get a coffee?",
        korean: "커피 한 잔 주시겠어요?",
        response: { english: "Sure, what size?", korean: "네, 사이즈는요?" },
      },
      {
        english: "Can I get the bill, please?",
        korean: "계산서 주시겠어요?",
        response: { english: "Right away.", korean: "바로 가져다 드릴게요." },
      },
      {
        english: "Can I get a refill?",
        korean: "리필 좀 주시겠어요?",
        response: { english: "Of course, one moment.", korean: "물론이죠, 잠시만요." },
      },
      {
        english: "Can I get your number?",
        korean: "연락처 좀 주시겠어요?",
        response: { english: "Sure, here it is.", korean: "그럼요, 여기요." },
      },
    ],
  },
  {
    id: 8,
    pattern: "Can you",
    meaning: "~해 줄 수 있어?",
    description: "친구나 동료에게 부탁하거나 부탁할 때 써요.",
    category: "request",
    examples: [
      {
        english: "Can you help me with this?",
        korean: "이거 좀 도와줄 수 있어?",
        response: { english: "Sure, what's up?", korean: "응, 무슨 일이야?" },
      },
      {
        english: "Can you pass the salt?",
        korean: "소금 좀 건네줄래?",
        response: { english: "Here you go.", korean: "여기." },
      },
      {
        english: "Can you speak more slowly?",
        korean: "좀 더 천천히 말해줄 수 있어요?",
        response: { english: "Sorry, of course.", korean: "죄송해요, 그럴게요." },
      },
      {
        english: "Can you do me a favor?",
        korean: "부탁 하나 들어줄래?",
        response: { english: "Depends on what it is.", korean: "뭔지에 따라 다르지." },
      },
    ],
  },
  {
    id: 9,
    pattern: "Do you mind ~ing",
    meaning: "~하는 거 괜찮을까요?",
    description: "정중하게 부탁하거나 양해를 구할 때 사용해요.",
    category: "request",
    examples: [
      {
        english: "Do you mind opening the window?",
        korean: "창문 좀 열어주실래요?",
        response: { english: "Not at all.", korean: "전혀요." },
      },
      {
        english: "Do you mind waiting a moment?",
        korean: "잠깐 기다려 주실래요?",
        response: { english: "No problem.", korean: "문제없어요." },
      },
      {
        english: "Do you mind if I sit here?",
        korean: "여기 앉아도 될까요?",
        response: { english: "Go right ahead.", korean: "그럼요, 앉으세요." },
      },
      {
        english: "Do you mind turning down the music?",
        korean: "음악 좀 줄여주실래요?",
        response: { english: "Sorry, sure thing.", korean: "죄송해요, 그럴게요." },
      },
    ],
  },
  {
    id: 10,
    pattern: "I'm not sure if",
    meaning: "~인지 잘 모르겠어",
    description: "확신이 없거나 결정을 못 내렸을 때 부드럽게 말하는 표현이에요.",
    category: "opinion",
    examples: [
      {
        english: "I'm not sure if it works.",
        korean: "그게 되는지 잘 모르겠어.",
        response: { english: "Let's give it a try.", korean: "한번 해보자." },
      },
      {
        english: "I'm not sure if I can make it.",
        korean: "갈 수 있을지 잘 모르겠어.",
        response: { english: "Let me know soon.", korean: "빨리 알려줘." },
      },
      {
        english: "I'm not sure if she likes me.",
        korean: "그녀가 날 좋아하는지 잘 모르겠어.",
        response: { english: "Just ask her!", korean: "그냥 물어봐!" },
      },
      {
        english: "I'm not sure if this is right.",
        korean: "이게 맞는지 잘 모르겠어.",
        response: { english: "Trust your instincts.", korean: "직감을 믿어." },
      },
    ],
  },
  {
    id: 11,
    pattern: "I don't think",
    meaning: "~인 것 같지 않아",
    description: "본인의 부정적 의견을 부드럽게 표현할 때 써요.",
    category: "opinion",
    examples: [
      {
        english: "I don't think that's true.",
        korean: "그게 사실인 것 같지 않아.",
        response: { english: "Why do you say that?", korean: "왜 그렇게 생각해?" },
      },
      {
        english: "I don't think we've met.",
        korean: "우리 만난 적 있는 것 같지 않은데요.",
        response: { english: "I'm Sarah, nice to meet you.", korean: "저는 사라예요, 반가워요." },
      },
      {
        english: "I don't think it's a good idea.",
        korean: "그건 좋은 생각 같지 않아.",
        response: { english: "What do you suggest then?", korean: "그럼 뭘 제안할래?" },
      },
      {
        english: "I don't think he heard you.",
        korean: "그가 네 말을 못 들은 것 같아.",
        response: { english: "I'll say it again.", korean: "다시 말할게." },
      },
    ],
  },
  {
    id: 12,
    pattern: "I think you should",
    meaning: "~하는 게 좋을 것 같아",
    description: "상대방에게 조심스럽게 조언이나 제안을 할 때 써요.",
    category: "opinion",
    examples: [
      {
        english: "I think you should try it.",
        korean: "한번 해보는 게 좋을 것 같아.",
        response: { english: "Maybe you're right.", korean: "네 말이 맞을지도." },
      },
      {
        english: "I think you should rest.",
        korean: "좀 쉬는 게 좋을 것 같아.",
        response: { english: "Yeah, I'm exhausted.", korean: "응, 너무 피곤해." },
      },
      {
        english: "I think you should apologize.",
        korean: "사과하는 게 좋을 것 같아.",
        response: { english: "I know, I will.", korean: "알아, 그럴게." },
      },
      {
        english: "I think you should see a doctor.",
        korean: "병원에 가보는 게 좋을 것 같아.",
        response: { english: "I'll make an appointment tomorrow.", korean: "내일 예약 잡을게." },
      },
    ],
  },
  {
    id: 13,
    pattern: "It feels like",
    meaning: "~처럼 느껴져",
    description: "감각이나 분위기를 빗대어 묘사할 때 자주 써요.",
    category: "feeling",
    examples: [
      {
        english: "It feels like summer already.",
        korean: "벌써 여름 같이 느껴져.",
        response: { english: "I know, it's so warm.", korean: "그러게, 너무 따뜻해." },
      },
      {
        english: "It feels like forever.",
        korean: "영원처럼 느껴져.",
        response: { english: "Has it really been that long?", korean: "그렇게 오래됐어?" },
      },
      {
        english: "It feels like home.",
        korean: "집처럼 편안해.",
        response: { english: "I'm glad you like it.", korean: "마음에 든다니 다행이야." },
      },
      {
        english: "It feels like Monday.",
        korean: "월요일 같아.",
        response: { english: "Ugh, don't remind me.", korean: "윽, 떠올리게 하지 마." },
      },
    ],
  },
  {
    id: 14,
    pattern: "It looks like",
    meaning: "~인 것 같아",
    description: "겉으로 드러난 모습으로 짐작해서 말할 때 써요.",
    category: "opinion",
    examples: [
      {
        english: "It looks like rain.",
        korean: "비가 올 것 같아.",
        response: { english: "I'll grab an umbrella.", korean: "우산 챙길게." },
      },
      {
        english: "It looks like fun.",
        korean: "재밌어 보여.",
        response: { english: "You should join us!", korean: "같이 하자!" },
      },
      {
        english: "It looks like a long day.",
        korean: "긴 하루가 될 것 같아.",
        response: { english: "Hang in there.", korean: "힘내." },
      },
      {
        english: "It looks like it'll work.",
        korean: "될 것 같아.",
        response: { english: "Fingers crossed!", korean: "행운을 빌어!" },
      },
    ],
  },
  {
    id: 15,
    pattern: "It sounds like",
    meaning: "~처럼 들려/좋은 생각이야",
    description: "들은 내용을 토대로 동의하거나 판단할 때 자주 써요.",
    category: "opinion",
    examples: [
      {
        english: "It sounds like a plan.",
        korean: "좋은 생각이야.",
        response: { english: "Great, let's do it.", korean: "좋아, 그렇게 하자." },
      },
      {
        english: "It sounds like a good idea.",
        korean: "좋은 아이디어인 것 같아.",
        response: { english: "I thought so too.", korean: "나도 그렇게 생각했어." },
      },
      {
        english: "It sounds like trouble.",
        korean: "문제 될 것 같아.",
        response: { english: "Maybe we should avoid it.", korean: "피하는 게 좋겠다." },
      },
      {
        english: "It sounds like fun.",
        korean: "재미있을 것 같아.",
        response: { english: "I'm in!", korean: "나도 같이할게!" },
      },
    ],
  },
  {
    id: 16,
    pattern: "There is / There are",
    meaning: "~이 있어",
    description: "어떤 사물이나 상황의 존재를 알려줄 때 써요.",
    category: "explanation",
    examples: [
      {
        english: "There is a problem.",
        korean: "문제가 있어.",
        response: { english: "What's wrong?", korean: "뭐가 잘못됐어?" },
      },
      {
        english: "There are too many people.",
        korean: "사람이 너무 많아.",
        response: { english: "Let's come back later.", korean: "나중에 다시 오자." },
      },
      {
        english: "There is something I need to tell you.",
        korean: "너한테 할 말이 있어.",
        response: { english: "I'm listening.", korean: "듣고 있어." },
      },
      {
        english: "There are better options out there.",
        korean: "더 나은 선택지들이 있어.",
        response: { english: "Like what?", korean: "어떤 거?" },
      },
    ],
  },
  {
    id: 17,
    pattern: "I'd like to",
    meaning: "~하고 싶어요",
    description: "정중하게 의사나 희망을 전달할 때 사용해요.",
    category: "intent",
    examples: [
      {
        english: "I'd like to order now.",
        korean: "지금 주문할게요.",
        response: { english: "Sure, what would you like?", korean: "네, 뭘 드릴까요?" },
      },
      {
        english: "I'd like to make a reservation.",
        korean: "예약하고 싶어요.",
        response: { english: "For when?", korean: "언제로요?" },
      },
      {
        english: "I'd like to know more.",
        korean: "더 알고 싶어요.",
        response: { english: "I'd be happy to explain.", korean: "기꺼이 설명해드릴게요." },
      },
      {
        english: "I'd like to thank you.",
        korean: "감사 인사 드리고 싶어요.",
        response: { english: "That's very kind of you.", korean: "정말 친절하시네요." },
      },
    ],
  },
  {
    id: 18,
    pattern: "I need you to",
    meaning: "네가 ~해 줬으면 해",
    description: "부드럽지만 분명하게 요구할 때 써요.",
    category: "request",
    examples: [
      {
        english: "I need you to wait.",
        korean: "네가 기다려 줬으면 해.",
        response: { english: "How long?", korean: "얼마나?" },
      },
      {
        english: "I need you to listen carefully.",
        korean: "잘 들어줬으면 해.",
        response: { english: "I'm all ears.", korean: "다 듣고 있어." },
      },
      {
        english: "I need you to be honest.",
        korean: "솔직히 말해줬으면 해.",
        response: { english: "Okay, I'll be straight with you.", korean: "알겠어, 솔직히 말할게." },
      },
      {
        english: "I need you to focus.",
        korean: "집중해 줬으면 해.",
        response: { english: "Got it.", korean: "알겠어." },
      },
    ],
  },
  {
    id: 19,
    pattern: "I just wanted to",
    meaning: "그냥 ~하고 싶었어",
    description: "마음을 부드럽게 꺼내거나 가벼운 안부를 전할 때 써요.",
    category: "intent",
    examples: [
      {
        english: "I just wanted to say thank you.",
        korean: "그냥 고맙다고 말하고 싶었어.",
        response: { english: "You're very welcome.", korean: "천만에." },
      },
      {
        english: "I just wanted to check in.",
        korean: "그냥 안부 묻고 싶었어.",
        response: { english: "That's so sweet of you.", korean: "정말 다정하다." },
      },
      {
        english: "I just wanted to apologize.",
        korean: "그냥 사과하고 싶었어.",
        response: { english: "It's okay, really.", korean: "괜찮아, 정말로." },
      },
      {
        english: "I just wanted to see you.",
        korean: "그냥 너를 보고 싶었어.",
        response: { english: "I'm glad you came.", korean: "와줘서 기뻐." },
      },
    ],
  },
  {
    id: 20,
    pattern: "I was wondering if",
    meaning: "혹시 ~해 줄 수 있나 해서요",
    description: "정중하고 조심스럽게 요청하거나 묻고 싶을 때 사용해요.",
    category: "request",
    examples: [
      {
        english: "I was wondering if you could help me.",
        korean: "혹시 도와주실 수 있을까 해서요.",
        response: { english: "Of course, what do you need?", korean: "물론이죠, 뭐가 필요하세요?" },
      },
      {
        english: "I was wondering if you're free tonight.",
        korean: "혹시 오늘 밤 시간 되시는지 해서요.",
        response: { english: "I am, why?", korean: "네, 왜요?" },
      },
      {
        english: "I was wondering if you'd like to join us.",
        korean: "혹시 같이 하실래요?",
        response: { english: "I'd love to.", korean: "좋아요." },
      },
      {
        english: "I was wondering if you got my email.",
        korean: "제 이메일 받으셨는지 해서요.",
        response: { english: "Yes, I'll reply soon.", korean: "네, 곧 답장할게요." },
      },
    ],
  },
  {
    id: 21,
    pattern: "The thing is",
    meaning: "실은/문제는 ~라는 거야",
    description: "본론을 꺼내거나 핵심 사정을 설명할 때 써요.",
    category: "explanation",
    examples: [
      {
        english: "The thing is, I'm busy today.",
        korean: "실은, 오늘 좀 바빠.",
        response: { english: "That's too bad.", korean: "안타깝네." },
      },
      {
        english: "The thing is, I don't have the money.",
        korean: "문제는 돈이 없다는 거야.",
        response: { english: "I can lend you some.", korean: "내가 좀 빌려줄게." },
      },
      {
        english: "The thing is, I forgot her name.",
        korean: "실은, 그녀 이름을 까먹었어.",
        response: { english: "Just ask her again.", korean: "그냥 다시 물어봐." },
      },
      {
        english: "The thing is, I'm not really sure.",
        korean: "실은 잘 모르겠어.",
        response: { english: "Take your time.", korean: "천천히 생각해." },
      },
    ],
  },
  {
    id: 22,
    pattern: "As far as I know",
    meaning: "내가 아는 한",
    description: "본인의 지식 범위 내에서 말할 때, 책임감 있게 말하는 표현이에요.",
    category: "opinion",
    examples: [
      {
        english: "As far as I know, he already left.",
        korean: "내가 아는 한 그는 이미 떠났어.",
        response: { english: "When was that?", korean: "언제였어?" },
      },
      {
        english: "As far as I know, it's free.",
        korean: "내가 아는 한 무료야.",
        response: { english: "That's great news.", korean: "좋은 소식이네." },
      },
      {
        english: "As far as I know, she's still single.",
        korean: "내가 아는 한 그녀는 아직 싱글이야.",
        response: { english: "Are you sure about that?", korean: "확실해?" },
      },
      {
        english: "As far as I know, the meeting is at three.",
        korean: "내가 아는 한 회의는 3시야.",
        response: { english: "I'll double-check.", korean: "다시 확인해 볼게." },
      },
    ],
  },
  {
    id: 23,
    pattern: "You don't have to",
    meaning: "~할 필요 없어",
    description: "상대의 부담을 덜어주거나 강요하지 않음을 알릴 때 써요.",
    category: "opinion",
    examples: [
      {
        english: "You don't have to worry.",
        korean: "걱정할 필요 없어.",
        response: { english: "Easier said than done.", korean: "말은 쉽지." },
      },
      {
        english: "You don't have to come if you're busy.",
        korean: "바쁘면 올 필요 없어.",
        response: { english: "Are you sure?", korean: "확실해?" },
      },
      {
        english: "You don't have to apologize.",
        korean: "사과할 필요 없어.",
        response: { english: "But I want to.", korean: "그래도 하고 싶어." },
      },
      {
        english: "You don't have to do it alone.",
        korean: "혼자 할 필요 없어.",
        response: { english: "Thanks, I appreciate it.", korean: "고마워, 정말로." },
      },
    ],
  },
  {
    id: 24,
    pattern: "You might want to",
    meaning: "~하는 게 좋을지도 몰라",
    description: "강하지 않게, 살며시 권하거나 조언할 때 써요.",
    category: "opinion",
    examples: [
      {
        english: "You might want to check again.",
        korean: "다시 확인하는 게 좋을지도 몰라.",
        response: { english: "Good idea.", korean: "좋은 생각이야." },
      },
      {
        english: "You might want to take a break.",
        korean: "잠깐 쉬는 게 좋을지도 몰라.",
        response: { english: "Yeah, I really need it.", korean: "응, 정말 필요해." },
      },
      {
        english: "You might want to bring a jacket.",
        korean: "재킷 챙기는 게 좋을지도 몰라.",
        response: { english: "Is it cold outside?", korean: "밖이 추워?" },
      },
      {
        english: "You might want to call ahead.",
        korean: "미리 전화하는 게 좋을지도 몰라.",
        response: { english: "I'll do that.", korean: "그럴게." },
      },
    ],
  },
  {
    id: 25,
    pattern: "It depends on",
    meaning: "~에 따라 달라",
    description: "조건에 따라 결과가 바뀐다는 의미로 자주 써요.",
    category: "explanation",
    examples: [
      {
        english: "It depends on the situation.",
        korean: "상황에 따라 달라.",
        response: { english: "That makes sense.", korean: "이해돼." },
      },
      {
        english: "It depends on the weather.",
        korean: "날씨에 따라 달라.",
        response: { english: "Let's check the forecast.", korean: "예보 확인해 보자." },
      },
      {
        english: "It depends on you.",
        korean: "너에게 달렸어.",
        response: { english: "No pressure, then.", korean: "부담 없네." },
      },
      {
        english: "It depends on the price.",
        korean: "가격에 따라 달라.",
        response: { english: "I'll give you a deal.", korean: "할인해 줄게." },
      },
    ],
  },
  {
    id: 26,
    pattern: "I'll let you know",
    meaning: "알려줄게",
    description: "결과나 상황을 나중에 전달하겠다는 약속을 표현해요.",
    category: "intent",
    examples: [
      {
        english: "I'll let you know later.",
        korean: "나중에 알려줄게.",
        response: { english: "Sounds good.", korean: "좋아." },
      },
      {
        english: "I'll let you know when I get there.",
        korean: "도착하면 알려줄게.",
        response: { english: "Drive safe.", korean: "안전 운전해." },
      },
      {
        english: "I'll let you know what happens.",
        korean: "어떻게 되는지 알려줄게.",
        response: { english: "I'll be waiting.", korean: "기다릴게." },
      },
      {
        english: "I'll let you know my decision.",
        korean: "내 결정을 알려줄게.",
        response: { english: "Take all the time you need.", korean: "필요한 만큼 시간 가져." },
      },
    ],
  },
  {
    id: 27,
    pattern: "I didn't mean to",
    meaning: "그럴 의도는 아니었어",
    description: "고의가 아니었음을 해명하며 사과할 때 자연스럽게 써요.",
    category: "explanation",
    examples: [
      {
        english: "I didn't mean to hurt you.",
        korean: "널 아프게 할 의도는 아니었어.",
        response: { english: "I know, it's okay.", korean: "알아, 괜찮아." },
      },
      {
        english: "I didn't mean to be late.",
        korean: "늦으려던 건 아니었어.",
        response: { english: "It happens.", korean: "그럴 수 있지." },
      },
      {
        english: "I didn't mean to interrupt.",
        korean: "방해하려던 건 아니었어.",
        response: { english: "No worries, what's up?", korean: "괜찮아, 무슨 일이야?" },
      },
      {
        english: "I didn't mean to upset you.",
        korean: "널 화나게 할 의도는 아니었어.",
        response: { english: "I'm not upset, just surprised.", korean: "화난 게 아니라 놀란 거야." },
      },
    ],
  },
  {
    id: 28,
    pattern: "I can't wait to",
    meaning: "~하는 게 너무 기대돼",
    description: "어떤 일을 빨리 하고 싶다는 설렘을 표현할 때 써요.",
    category: "feeling",
    examples: [
      {
        english: "I can't wait to see you.",
        korean: "널 보는 게 너무 기대돼.",
        response: { english: "Me too!", korean: "나도!" },
      },
      {
        english: "I can't wait to try it.",
        korean: "시도해 보는 게 너무 기대돼.",
        response: { english: "I think you'll love it.", korean: "좋아할 것 같아." },
      },
      {
        english: "I can't wait to go home.",
        korean: "집에 가는 게 너무 기대돼.",
        response: { english: "Long day, huh?", korean: "긴 하루였구나?" },
      },
      {
        english: "I can't wait for the weekend.",
        korean: "주말이 너무 기대돼.",
        response: { english: "Any plans?", korean: "무슨 계획 있어?" },
      },
    ],
  },
  {
    id: 29,
    pattern: "That's why",
    meaning: "그래서 그런 거야",
    description: "원인을 들어 결과나 상황을 자연스럽게 설명해요.",
    category: "explanation",
    examples: [
      {
        english: "That's why I left early.",
        korean: "그래서 일찍 떠난 거야.",
        response: { english: "Now it makes sense.", korean: "이제 이해되네." },
      },
      {
        english: "That's why I called.",
        korean: "그래서 전화한 거야.",
        response: { english: "Got it, thanks.", korean: "알겠어, 고마워." },
      },
      {
        english: "That's why I'm so tired.",
        korean: "그래서 너무 피곤한 거야.",
        response: { english: "Get some rest.", korean: "좀 쉬어." },
      },
      {
        english: "That's why she's upset.",
        korean: "그래서 그녀가 속상한 거야.",
        response: { english: "I should apologize.", korean: "사과해야겠다." },
      },
    ],
  },
  {
    id: 30,
    pattern: "That's what I mean",
    meaning: "내 말이 바로 그거야",
    description: "상대가 본인의 의도를 정확히 짚어줬을 때 동의하는 표현이에요.",
    category: "opinion",
    examples: [
      {
        english: "That's what I mean.",
        korean: "내 말이 바로 그거야.",
        response: { english: "So we agree, then.", korean: "그럼 동의하는 거지." },
      },
      {
        english: "That's exactly what I mean.",
        korean: "내 말이 정확히 그거야.",
        response: { english: "Glad you understand.", korean: "이해해서 다행이야." },
      },
      {
        english: "That's what I'm trying to say.",
        korean: "그게 내가 말하려던 거야.",
        response: { english: "Now I get it.", korean: "이제 알겠어." },
      },
      {
        english: "That's what I meant.",
        korean: "내가 말한 게 그거였어.",
        response: { english: "Sorry I misunderstood.", korean: "오해해서 미안." },
      },
    ],
  },
];

export const categoryLabels: Record<Pattern["category"], string> = {
  intent: "의지·의도",
  request: "부탁·요청",
  opinion: "의견·판단",
  feeling: "감정·느낌",
  explanation: "설명·해명",
};

export function getPattern(id: number): Pattern | undefined {
  return patterns.find((p) => p.id === id);
}
