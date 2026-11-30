// 학습용 조건문 규칙입니다. 질병을 진단하거나 확률을 계산하지 않습니다.
const SYMPTOMS = [
  {id:'dizzy',icon:'◌',label:'어지러워요',departments:['내과','이비인후과']},
  {id:'throat',icon:'♧',label:'목이 아파요',departments:['이비인후과']},
  {id:'nose',icon:'♧',label:'콧물이 나요',departments:['이비인후과']},
  {id:'cough',icon:'≋',label:'기침이 나요',departments:['내과','이비인후과']},
  {id:'wrist',icon:'⌁',label:'손목·팔목이 욱신거려요',departments:['정형외과']},
  {id:'nausea',icon:'≈',label:'속이 울렁거려요',departments:['내과','이비인후과']},
  {id:'ear',icon:'◖',label:'귀가 먹먹해요',departments:['이비인후과']},
  {id:'eye',icon:'◉',label:'눈이 불편해요',departments:['안과']},
  {id:'skin',icon:'❋',label:'피부가 가렵거나 발진이 나요',departments:['피부과']},
  {id:'headache',icon:'◍',label:'두통·손발 저림이 반복돼요',departments:['신경과'],guidance:'반복되는 두통이나 손발 저림의 원인을 신경과에서 상담해 보세요. 갑작스러운 마비·말 어눌함·매우 심한 두통은 일반 진료를 기다리지 마세요.'},
  {id:'spine',icon:'⌇',label:'목·허리가 아프고 팔다리가 저려요',departments:['신경외과'],guidance:'목·허리 통증과 팔다리 저림을 함께 평가받을 수 있는 신경외과에 상담해 보세요. 문답 결과가 수술이 필요하다는 뜻은 아니에요.'},
  {id:'persistentPain',icon:'⌁',label:'통증이 오래가거나 반복돼요',departments:['마취통증의학과'],guidance:'계속되거나 반복되는 통증은 원인과 조절 방법을 마취통증의학과에서 상담할 수 있어요. 통증 부위에 따라 다른 진료과의 평가가 필요할 수 있어요.'},
  {id:'rehabilitation',icon:'↗',label:'다친 뒤 움직임 회복이 어려워요',departments:['재활의학과'],guidance:'부상·질환 이후의 움직임과 일상 기능 회복을 재활의학과에서 상담해 보세요. 필요한 치료나 운동은 진료 후 결정해 주세요.'},
  {id:'child',icon:'♧',label:'열·기침·배앓이가 있어요',departments:['소아청소년과'],guidance:'소아청소년과에서 현재 증상을 상담해 보세요. 방문 전 본인의 나이에 맞는 진료가 가능한지 병원에 확인해 주세요.'},
  {id:'urinary',icon:'◡',label:'소변을 볼 때 불편해요',departments:['비뇨의학과'],guidance:'소변을 볼 때의 통증이나 잦은 소변 등 배뇨 불편을 비뇨의학과에서 상담해 보세요. 증상만으로 원인을 확정할 수는 없어요.'},
  {id:'mental',icon:'♡',label:'불안·우울·잠들기 어려움이 있어요',departments:['정신건강의학과'],guidance:'불안·우울감이나 수면의 어려움을 정신건강의학과에서 상담할 수 있어요. 기간이 짧더라도 힘들다면 도움을 요청해도 괜찮아요.'},
  {id:'general',icon:'＋',label:'피곤하거나 어느 과로 갈지 모르겠어요',departments:['가정의학과'],guidance:'여러 불편감이 겹치거나 진료과 선택이 어렵다면 가정의학과에서 전반적인 상태를 상담해 보세요. 필요하면 다른 진료과로 안내받을 수 있어요.'}
];
const YESNO = [{label:'예',value:'yes'},{label:'아니요',value:'no'},{label:'잘 모르겠어요',value:'unknown'}];
const QUESTION_SETS = {
  headache:[{id:'headDanger',text:'갑자기 시작된 매우 심한 두통, 머리를 다친 뒤 심해지는 두통·구토, 의식 변화나 갑작스러운 마비가 있나요?',emergency:true,uncertainUrgent:true,department:'신경과'},
    {id:'headRepeat',text:'두통이나 손발 저림이 반복되거나 일상생활을 방해하나요?'},
    {id:'headChange',text:'이전과 다른 양상의 두통이나 저림이 생겼나요?',urgent:true,department:'신경과',urgentMessage:'새롭게 달라진 두통이나 저림은 빠른 평가가 필요해요. 오늘 의료진에게 증상을 알려 주세요.'}],
  spine:[{id:'spineDanger',text:'목·허리 통증과 함께 소변·대변 조절이 새로 어렵거나, 회음부 감각이 둔해지거나, 팔다리 힘이 갑자기 떨어졌나요?',emergency:true,uncertainUrgent:true,department:'신경외과'},
    {id:'spineSpread',text:'목·허리에서 팔이나 다리로 통증·저림이 이어지나요?'},
    {id:'spineRepeat',text:'통증이나 저림이 지속되거나 움직일 때 불편한가요?'}],
  persistentPain:[{id:'painDanger',text:'통증과 함께 갑작스러운 마비·의식 변화가 있거나, 허리 통증과 함께 소변·대변 조절이 새로 어려워졌나요?',emergency:true,uncertainUrgent:true,department:'마취통증의학과'},
    {id:'painWorse',text:'통증이 갑자기 심해지거나 열이 나면서 몸 상태가 많이 나빠졌나요?',urgent:true,department:'마취통증의학과',urgentMessage:'갑자기 심해진 통증이나 발열을 동반한 상태는 원인 확인이 우선이에요. 오늘 바로 의료진의 평가를 받아 주세요.'},
    {id:'painRepeat',text:'통증이 반복돼 잠이나 일상생활에 지장이 있나요?'}],
  rehabilitation:[{id:'rehabDanger',text:'최근 갑자기 팔다리에 힘이 빠지거나 말이 어눌해지거나, 허리 통증과 함께 소변·대변 조절이 어려워졌나요?',emergency:true,uncertainUrgent:true,department:'재활의학과'},
    {id:'rehabRecovery',text:'부상이나 질환을 겪은 뒤 움직임·보행·일상 기능 회복이 어려운가요?'},
    {id:'rehabStiff',text:'관절이 뻣뻣하거나 근력이 약해져 일상 동작이 불편한가요?'}],
  child:[{id:'childDanger',text:'지금 숨쉬기 힘들거나 의식이 흐릿한가요? 입술이 파래지거나 경련, 눌러도 사라지지 않는 발진이 있나요?',emergency:true,uncertainUrgent:true,department:'소아청소년과'},
    {id:'childUrgent',text:'물을 잘 마시지 못하고 소변이 줄었거나, 열이 5일 이상 계속되나요?',urgent:true,uncertainUrgent:true,department:'소아청소년과',urgentMessage:'물을 마시기 어렵고 소변이 줄거나 열이 오래 지속되면 빠른 평가가 필요해요. 오늘 바로 의료진에게 현재 증상을 알려 주세요.'},
    {id:'childSymptoms',text:'열·기침·배앓이 등 평소와 다른 증상이 있나요?'}],
  urinary:[{id:'urineDanger',text:'소변이 전혀 안 나오면서 아랫배가 심하게 아프거나, 고환에 갑작스러운 심한 통증이 있나요?',emergency:true,uncertainUrgent:true,department:'비뇨의학과'},
    {id:'urineUrgent',text:'소변에 피가 보이거나, 열·오한과 함께 옆구리·등이 아픈가요?',urgent:true,uncertainUrgent:true,department:'비뇨의학과',urgentMessage:'혈뇨나 발열·오한을 동반한 배뇨 불편은 오늘 의료진에게 알려 빠른 평가를 받아 주세요.'},
    {id:'urineSymptoms',text:'소변을 볼 때 따갑거나 자주 마렵거나 잔뇨감이 있나요?'}],
  mental:[{id:'mentalDanger',text:'지금 자신이나 다른 사람을 다치게 할 위험이 있거나 혼자서는 안전을 지키기 어렵나요?',context:'즉각적인 위험이 있다면 혼자 있지 말고 주변 사람에게 바로 도움을 요청하세요.',emergency:true,uncertainEmergency:true,department:'정신건강의학과'},
    {id:'mentalDaily',text:'불안·우울감이나 수면 문제로 학교·직장·일상생활이 힘든가요?'},
    {id:'mentalRepeat',text:'이런 어려움이 반복되거나 상담을 받아보고 싶나요?'}],
  general:[{id:'generalFatigue',text:'피곤함이나 몸의 불편감이 계속되거나 반복되나요?'},
    {id:'generalMultiple',text:'여러 증상이 겹치거나 어느 진료과로 가야 할지 결정하기 어렵나요?'}],
  skin:[{id:'skinDanger',text:'피부 증상과 함께 입술·혀·목이 갑자기 붓거나 숨쉬기 어렵고 쓰러질 것 같나요?',context:'심한 알레르기 반응의 위험 신호가 있는지 먼저 확인해요.',emergency:true,uncertainUrgent:true,department:'피부과'},
    {id:'skinSevere',text:'발진이 빠르게 퍼지면서 물집이 생기거나 피부가 벗겨지나요? 입안·눈 주변에 통증이나 헐어 있는 곳이 함께 있나요?',context:'특히 새 약을 복용한 뒤 나타난 심한 피부 변화는 즉시 평가가 필요해요.',emergency:true,uncertainUrgent:true,department:'피부과'},
    {id:'skinUrgent',text:'피부가 아프고 뜨겁게 부었거나, 열이 나면서 발진이 빠르게 퍼지나요?',urgent:true,uncertainUrgent:true,department:'피부과'},
    {id:'skinKind',text:'어떤 피부 불편감에 가장 가까운가요?',options:[{label:'가려움·두드러기·붉은 발진이 있어요',value:'rash'},{label:'건조하고 각질이 생겨요',value:'dry'},{label:'여드름처럼 오돌토돌 올라와요',value:'spots'},{label:'잘 모르겠어요',value:'unknown'}]},
    {id:'skinRepeat',text:'피부 증상이 계속되거나 반복돼 일상생활이 불편한가요?'}],
  eye:[{id:'eyeDanger',text:'갑자기 잘 보이지 않거나 시야가 가려지나요? 눈을 다치거나 화학물질이 들어갔나요? 눈이 빨갛고 심한 두통·메스꺼움이 있나요?',context:'갑작스러운 시력 저하·시야를 가리는 커튼 같은 그림자·눈의 외상은 즉시 진료가 필요해요.',emergency:true,uncertainUrgent:true},
    {id:'eyeUrgent',text:'눈 통증·심한 충혈·눈부심이 있거나, 번쩍이는 빛·떠다니는 점이 새로 생겼나요? 렌즈 착용 중 눈이 빨개졌나요?',urgent:true,uncertainUrgent:true,department:'안과'},
    {id:'eyeItch',text:'눈이 가렵거나 충혈·눈곱·눈물이 있나요?'},
    {id:'eyeDry',text:'눈이 건조하거나 모래가 들어간 듯 뻑뻑한가요?'}],
  dizzy:[{id:'feeling',text:'어떤 어지러움에 더 가까운가요?',options:[{label:'주변이 빙글빙글 돌아요',value:'spin'},{label:'눈앞이 캄캄하거나 일어날 때 어지러워요',value:'faint'},{label:'잘 모르겠어요',value:'unknown'}]},
    {id:'earSign',text:answers=>answers.feeling==='spin'?'고개를 움직일 때 심해지거나 귀가 먹먹한가요?':'일어날 때 심해지거나 최근 식사·수분 섭취가 부족했나요?'},
    {id:'duration',text:'어지러움이 반복되거나 일상생활을 방해하나요?'}],
  throat:[{id:'swallow',text:'음식을 삼킬 때 목 안이 아프거나 목소리가 변했나요?'},{id:'fever',text:'열이나 오한이 있나요?'},{id:'cold',text:'콧물이나 기침도 함께 있나요?'}],
  nose:[{id:'allergy',text:'맑은 콧물과 재채기, 눈이나 코의 가려움이 있나요?'},{id:'fever',text:'열이나 몸살도 함께 있나요?'},{id:'face',text:'코막힘이나 얼굴 주변의 통증도 있나요?'}],
  cough:[{id:'duration',text:'기침이 3주 이상 이어지고 있나요?'},{id:'fever',text:'열이나 몸살, 가래가 함께 있나요?'},{id:'noseSign',text:'콧물이 목 뒤로 넘어가거나 목이 간질거리나요?'}],
  wrist:[{id:'injury',text:'최근 넘어지거나 손목을 부딪히거나 삔 적이 있나요?'},{id:'motion',text:'손목을 움직이거나 오래 사용할 때 더 아픈가요?'},{id:'swelling',text:'붓거나 저리거나 물건을 잡기 어려운가요?'}],
  nausea:[{id:'stomach',text:'배가 아프거나 설사가 함께 있나요?'},{id:'spin',text:'주변이 빙글빙글 돌거나 귀 증상이 함께 있나요?'},{id:'food',text:'식사 후 심해지거나 속쓰림이 있나요?'}],
  ear:[{id:'suddenHearing',text:'한쪽 귀의 청력이 갑자기 뚜렷하게 떨어졌나요?',urgent:true},{id:'cold',text:'감기나 코막힘이 있거나 최근 비행기를 탔나요?'},{id:'pain',text:'귀가 아프거나 이명·어지러움이 있나요?'}]
};
const KEYWORD_RULES = [
  {id:'extraFever',label:'열·오한',pattern:/열|오한/,text:'체온을 재 보았을 때 38도 이상인가요?'},
  {id:'extraVomit',label:'구토',pattern:/구토|토했|토해|토하|토할|토가|토를|토함|게워/,text:'하루에 몇 번 정도 토했나요?',options:[{label:'토하지 않았거나 1~2번이에요',value:'few'},{label:'3번 이상이거나 물도 마시기 어려워요',value:'many'},{label:'잘 모르겠어요',value:'unknown'}]},
  {id:'extraHead',label:'두통·머리',pattern:/두통|머리/,text:'머리를 부딪힌 뒤 두통·구토가 심해지거나, 갑자기 매우 심한 두통이 생겼나요?',emergency:true},
  {id:'extraBreath',label:'숨·호흡',pattern:/숨|호흡/,text:'지금 숨쉬기가 많이 힘들거나 말하기 어려울 정도인가요?',emergency:true},
  {id:'extraNumb',label:'저림',pattern:/저림|저려|저린/,text:'저린 부위가 계속 넓어지나요?'},
  {id:'extraChest',label:'가슴·의식',pattern:/가슴|흉통|의식|실신|기절/,text:'지금 가슴 통증이 있거나, 의식을 잃을 것 같거나 의식이 흐려지나요?',emergency:true}
];
const DANGER_QUESTION={id:'danger',text:'지금 다음 위험 신호 중 하나라도 있나요?',context:'심한 호흡곤란, 가슴 통증, 의식 저하·실신 직전, 갑작스러운 한쪽 마비나 말이 어눌해지는 증상',emergency:true,options:[{label:'위험 신호가 있어요',value:'yes'},{label:'없어요',value:'no'},{label:'잘 모르겠어요',value:'unknown'}]};
function getKeywordRules(text){return KEYWORD_RULES.filter(rule=>rule.pattern.test(text));}
function recommend(symptom,answers){
  const relevant=(QUESTION_SETS[symptom]||[]).map(q=>answers[q.id]);
  if(!relevant.some(a=>a && a!=='unknown'))return {department:null,cause:'정보가 조금 부족해요. 다시 답하거나 가까운 병원에서 의료진과 상담해 주세요.'};
  let department='내과',cause='여러 원인에 의한 증상일 수 있어요.';
  const selected=SYMPTOMS.find(s=>s.id===symptom);
  if(selected?.guidance){department=selected.departments[0];cause=selected.guidance;}
  if(symptom==='dizzy'){
    if(answers.feeling==='spin'){department='이비인후과';cause='귀 속 평형기관의 문제일 수 있어요. 자세 변화와 관련된다면 이석증 등도 확인이 필요해요.';}
    else {cause='혈압 변화나 탈수, 빈혈 등과 관련된 증상일 수 있어요.';}
  }
  if(symptom==='throat'){department='이비인후과';cause='인후염이나 편도염 등 목 안의 염증일 수 있어요.';}
  if(symptom==='nose'){department='이비인후과';cause=answers.allergy==='yes'?'알레르기 비염 등 코 점막의 자극과 관련된 증상일 수 있어요.':'감기나 비염 등과 관련된 증상일 수 있어요.';}
  if(symptom==='cough'){department=answers.duration!=='yes'&&answers.noseSign==='yes'?'이비인후과':'내과';cause=department==='이비인후과'?'콧물이 목 뒤로 넘어가거나 상기도 자극에 의한 기침일 수 있어요.':'감기나 기관지 염증 등 여러 원인에 의한 기침일 수 있어요.';}
  if(symptom==='wrist'){department='정형외과';cause=answers.injury==='yes'?'염좌나 골절 등 손상과 관련된 증상일 수 있어요.':'반복적인 사용에 따른 힘줄이나 관절의 문제일 수 있어요.';}
  if(symptom==='nausea'){department=answers.spin==='yes'&&answers.stomach!=='yes'?'이비인후과':'내과';cause=department==='이비인후과'?'귀 속 평형기관의 문제와 관련된 메스꺼움일 수 있어요.':'위장염이나 소화불량 등과 관련된 증상일 수 있어요.';}
  if(symptom==='ear'){department='이비인후과';cause='귀의 압력 조절 문제나 염증 등과 관련된 증상일 수 있어요.';}
  if(symptom==='eye'){department='안과';cause=answers.eyeItch==='yes'?'가려움·충혈·눈곱은 여러 눈 질환에서 나타날 수 있어요. 안과에서 원인을 확인해 주세요.':answers.eyeDry==='yes'?'건조함이나 이물감의 원인을 안과에서 확인해 보세요.':'눈의 불편감은 문답만으로 원인을 구분하기 어려워요. 안과에서 상담해 주세요.';}
  if(symptom==='skin'){department='피부과';cause=answers.skinKind==='rash'?'가려움·두드러기·붉은 발진은 원인이 다양해요. 피부과에서 증상과 발생 시점을 상담해 보세요.':answers.skinKind==='dry'?'건조함·각질이 생기는 원인을 피부과에서 확인해 보세요.':answers.skinKind==='spots'?'여드름처럼 보이는 피부 변화도 원인이 다를 수 있어요. 피부과에서 확인해 보세요.':'피부 변화는 문답만으로 원인을 구분하기 어려워요. 피부과에서 상담해 주세요.';}
  // 추가 답변도 추천에 반영합니다. 손목·귀처럼 특정 부위 증상은 유지해요.
  if(['cough','nausea'].includes(symptom)&&(answers.extraFever==='yes'||answers.extraVomit==='many')){department='내과';cause='발열이나 반복되는 구토를 동반하는 전신·소화기 문제일 수 있어요.';}
  const notices=[];
  if(symptom==='skin'&&answers.skinRepeat==='yes')notices.push('증상이 계속되거나 반복된다면 발생 시점과 변화, 사용한 화장품·복용한 약을 진료 시 알려 주세요.');
  if(answers.extraFever==='yes')notices.push('측정된 발열이 있다는 점을 진료 시 알려 주세요.');
  if(answers.extraVomit==='many')notices.push('구토가 반복되거나 물을 마시기 어렵다면 오늘 바로 의료진의 평가를 받으세요.');
  if(answers.extraNumb==='yes')notices.push('저림이 넓어지는 증상은 빠른 진료가 필요해요. 갑작스러운 한쪽 마비·말 어눌함이 동반되면 119에 도움을 요청하세요.');
  return {department,cause,notices};
}
function koreaTime(date=new Date()){
  const parts=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(date);
  const p=Object.fromEntries(parts.map(x=>[x.type,x.value]));
  return {day:new Date(Date.UTC(+p.year,+p.month-1,+p.day)).getUTCDay(),minute:+p.hour*60 + +p.minute,label:`${p.year}.${p.month}.${p.day} ${p.hour}:${p.minute} (한국 시간)`};
}
function minutes(time){const [h,m]=time.split(':').map(Number);return h*60+m;}
function hospitalStatus(h,time=koreaTime(),holiday=false){
  const range=holiday?h.holiday:h.hours[time.day];
  if(range===false)return {type:'closed',label:holiday?'공휴일 휴무':'오늘 휴무',detail:'시간표 기준 휴무예요.'};
  if(!range||(!holiday&&h.conflictDays?.includes(time.day)))return {type:'unknown',label:'시간 확인 필요',detail:'정보가 없거나 출처가 달라요. 전화로 확인해 주세요.'};
  const start=minutes(range[0]),end=minutes(range[1]);
  if(time.minute<start)return {type:'closed',label:'진료 전',detail:`오늘 ${range[0]} 진료 시작 예정`};
  if(time.minute>=end)return {type:'closed',label:'진료 종료',detail:`오늘 ${range[1]} 종료 · 다음 진료는 전화 문의`};
  if(time.day>=1&&time.day<=5&&!holiday&&h.lunch&&time.minute>=minutes(h.lunch[0])&&time.minute<minutes(h.lunch[1]))return {type:'lunch',label:'점심시간',detail:`${h.lunch[1]} 오후 진료 시작 예정`};
  return {type:'open',label:'시간표상 진료 중',detail:`오늘 ${range[1]}까지${h.lunch?'':' · 점심시간 미확인'}`};
}
function distanceKm(a,b){const r=Math.PI/180,dlat=(b.lat-a.lat)*r,dlng=(b.lng-a.lng)*r;const v=Math.sin(dlat/2)**2+Math.cos(a.lat*r)*Math.cos(b.lat*r)*Math.sin(dlng/2)**2;return 6371*2*Math.atan2(Math.sqrt(v),Math.sqrt(1-v));}
