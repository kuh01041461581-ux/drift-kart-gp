// ── 수비 동작 목록 ─────────────────────────────────────────────────────────
// 동작을 하나 더하려면: 아래 POSE에 자세를(필요하면), ACT에 한 줄을 더한다. field3d.js는 손대지 않아도 된다.
//
// ACT 한 줄 = {id, n:이름, s:상황 칸, pos:'IF OF P C 1B 2B SS 3B' 가운데 쓰는 자리(없으면 모두), w:가중치,
//              c:{조건}, p:자세 이름, …연출 값}
//  s(상황 칸)  gb 땅볼 처리 · of 외야 땅볼·단타 처리 · fly 뜬공 · thr 외야·중계 송구 · first 1루(베이스)에서 받기 · piv 병살 피벗
//              tag 태그 · bunt 번트 처리 · blk 포수 블로킹 · rly 중계받는 자세 · wait 투구 전 대기 · idle 플레이 중 기다리는 자세
//  c(조건)     값이 [최소,최대]면 범위, 문자열이면 '|'로 나눈 것 가운데 하나, 0/1이면 아니어야/맞아야 한다. 적지 않은 조건은 따지지 않는다.
//    dir 몸 기준 방향: front 정면 | fore 포핸드 | back 백핸드 | charge 달려듦 | dive 몸 던짐      h 공 높이(m)
//    hurry 급함 0~1(타자·주자와의 시간 차가 작을수록 1)   sk 수비력(선수 능력치)   run 달려온 속도(m/s)   dist 송구 거리(m)
//    tm 잡기까지 남은 시간(초)   dp 병살 시도   out 엔진 결과가 아웃   err 엔진 결과가 실책   one 원바운드 송구   wall 담장 앞
//  연출 값     lead 잡기 몇 초 전부터 자세를 만드나 · pk 잡고 나서 던지기 시작까지(초) · to 송구 값{sl 팔 각도 -1 위 0 보통 1·2 옆, hop 뛰며 던짐, s 시작 지점, rt 빠르기, run 달리며}
//              post 잡은 뒤 이어지는 자세 [[몇 초 뒤, 자세, 빠르기], …] · ty 받는 높이 · hop 뛰어 받는 높이 · dr 몸이 흐르는 방향
//  mir:1       다리 좌우를 바꾼 자세도 함께 쓴다(자세 이름 뒤에 ~가 붙는다). 왼손잡이는 모델이 통째로 뒤집히므로 따로 적지 않는다.
//
// 고르는 법: 상황 칸과 조건이 맞는 것만 모아 가중 무작위로 고른다. 같은 칸에서 방금 쓴 동작은 가중치를 크게 낮춘다.
// 지키는 규칙: 엔진이 정한 결과가 먼저다. 실책(err)인 타구에는 묘기를 고르지 않고, pk·to는 송구 도착 시각 계산에 그대로 들어가 아웃·세이프와 어긋나지 않는다.
//   옆으로 던지기(sl 1·2)는 2루수만 쓴다. 나머지는 field3d의 OVER()가 위에서 던지게 바꾼다. 짧은 토스는 따로 있다.
const FA=(()=>{
// 자세: [바탕 자세, 바꿀 값]. 바탕 이름으로 시작하게 짓는다(바탕 자세에 걸린 규칙을 함께 받는다)
const POSE={
field_k:['field',{ln:.86,hL:-1.75,kL:1.685,zL:.535,hR:.098,kR:1.849,zR:-.204,sLx:-1.18,sRx:-1,hd:-.42}],      // 한쪽 무릎을 낮춰 막아서는 정석
field_w:['field',{ln:1.42,zL:1.084,zR:-1.075,hL:-1.194,kL:1.258,hR:-1.203,kR:1.237,sLx:-1.52,sRx:-1.10,hy:-.05,hd:-.55}],     // 다리를 넓게 벌려 낮게
field_o:['field',{ln:1.38,tw:.18,sRx:-.30,sRz:-.62,eR:-.92,hL:-1.51,kL:1.546,hR:-.803,kR:1.595,zL:.701,zR:-1.059}],               // 글러브 한 손
field_s:['field',{ln:1.32,hL:-1.451,kL:1.359,hR:-.826,kR:1.617,sLx:-1.86,eL:-.10,sRx:-1.36,hd:-.46,zL:.664,zR:-1.058}],             // 앞으로 뻗어 짧은 바운드를 걷어 냄
field_h:['chest',{ln:.24,hL:-.62,kL:.88,hR:-.55,kR:.84,zL:.20,zR:-.22,sLx:-1.12,eL:-.95,sRx:-.98,sRz:.24,eR:-1.10,hd:-.10}], // 가슴께 큰 바운드
fhand_l:['fhand',{ln:1.44,hL:-1.447,kL:1.217,hR:.522,kR:1.082,tw:.42,sLz:.22,zL:.214,zR:-.029}],                                     // 달리던 다리 그대로
fhand_k:['fhand',{ln:1.02,hL:-1.75,kL:1.582,hR:.271,kR:1.673,zR:-.099,tw:.24,zL:.438}],                                   // 무릎을 접으며
bhand_d:['bhand',{ln:1.36,tw:-.86,hL:-1.475,kL:1.473,hR:-.516,kR:1.211,zR:-1.05,sLz:-.26,zL:.363}],                         // 깊숙이 몸을 틀어
bhand_o:['bhand',{ln:1.06,tw:-.58,hL:-1.10,kL:1.32,hR:-.62,kR:1.45,sLx:-1.36,hd:-.36}],                        // 조금 높은 바운드
chg_b:['chg',{ln:1.50,tw:.30,sLx:-.55,sLz:.34,eL:-1.05,sRx:-1.72,sRz:.02,eR:-.16,cR:.35,hd:-.46}],             // 맨손
chg_t:['chg',{ln:1.42,sRx:-1.42,sRz:.36,eR:-.55,hL:-1.30,kL:1.55,hR:.05,kR:1.60}],                             // 달려들며 두 손
slide0:['slide',{up:-.20,rx:-.34,ln:.30,hL:-1.22,kL:1.02,hR:.16,kR:.74,zL:.04,zR:-.14,sLx:-.62,sLz:.34,eL:-1.0,sRx:.42,sRz:-.42,eR:-.9,hd:.16}], // 미끄러지기 직전: 한 발로 차고 몸을 눕힌다
hslide0:['hslide',{rx:.72,up:-.30,ln:.06,hL:-.62,kL:1.05,hR:.22,kR:.42,sLx:-1.75,sLz:.18,eL:-.55,sRx:-1.62,sRz:-.18,eR:-.6,hd:-.45}], // 머리부터 몸을 던지기 직전
slide_p:['slide',{up:-.56,rx:-.10,ln:.86,tw:-.25,hL:-1.30,kL:1.75,hR:-.35,kR:2.15,zL:.30,zR:-.46,sLx:-1.35,sLz:-.10,eL:-.25,sRx:.10,sRz:-.62,eR:-.70,hd:-.30}], // 무릎으로 미끄러지며 막음
dive_b:['dive',{tw:-.45,sLx:-2.60,sLz:-.42,sRx:-.60,sRz:-.90,hL:.22,kL:.62,hR:-.16,kR:.22}],                    // 백핸드 쪽 다이빙
dive_l:['dive',{ln:-.22,sLx:-3.02,sLz:.16,eL:-.03,sRx:-1.75,eR:-.62,hL:.02,kL:.16,hR:.12,kR:.40}],              // 길게 뻗은 다이빙
pcb:['chest',{ln:.30,tw:.30,lt:-.12,hL:-.70,kL:.92,hR:-.36,kR:.80,zL:.26,zR:-.30,sLx:-1.05,sLz:.02,eL:-1.05,sRx:-.62,sRz:-.20,eR:-1.35,hd:.02}], // 투수 강습 타구
up_o:['up',{sRx:-.42,sRz:-.36,eR:-.95,tw:.12,hR:-.10}],                                                         // 한 손
up_b:['up',{tw:-.34,hy:.30,hL:-.18,kL:.34,hR:-.34,kR:.46,sLz:-.36}],                                           // 뒷걸음치며 몸을 비껴
recv_b:['recv',{ln:.06,sLx:-.72,sLz:-.42,eL:-1.42,sRx:-.66,sRz:.46,eR:-1.42,hd:-.52}],                          // 바스켓: 배 앞에서 손바닥을 위로
recv_w:['recv',{ln:.10,hL:-.34,kL:.48,hR:-.30,kR:.44,sLx:-.70,sLz:-.10,eL:-1.30,sRx:-.60,sRz:.12,eR:-1.35}],     // 힘을 뺀 받을 준비
recv_o:['recv',{ln:.24,tw:.14,sLx:-1.30,eL:-.55,sRx:-.25,sRz:-.34,eR:-.70,hL:-.72,kL:.82,hR:-.36,kR:.66}],      // 한 손을 내밀어 과녁을 만듦
under_s:['under',{sRx:-1.62,sRz:.02,eR:-1.95,sLx:-.60,eL:-1.10,hd:-.58}],                                       // 맨손으로 해를 가리고 공을 봄
under_c:['under',{sLx:-1.20,sLz:-.10,eL:-1.55,sRx:-.40,sRz:-.20,eR:-1.05}],                                     // 글러브를 먼저 들어 부름
jump_o:['jump',{lt:.10,hL:-.62,kL:1.10,hR:.16,kR:.42,sRx:.20,sRz:-1.05}],
jump_w:['jump',{ln:-.14,tw:-.30,hL:-.10,kL:.34,hR:.22,kR:.95,sRx:-.35,sRz:-1.30,eR:-.20,hd:-.42}],               // 담장을 짚고
stretch_u:['stretch',{ln:.26,hL:-.86,kL:.62,hR:.46,kR:.32,sLx:-1.52,eL:-.22}],                                   // 여유 있게 선 채
stretch_d:['stretch',{ln:.70,hL:-1.62,kL:.86,hR:1.05,kR:.46,sLx:-2.02,hd:-.46}],                                // 끝까지 뻗음
digout_k:['digout',{ln:.92,hL:-1.684,kL:1.463,hR:.271,kR:1.673,zR:-.092,sLx:-1.62,eL:-.22,hd:-.56,zL:.275}],                 // 무릎을 꿇고 걷어 올림
digout_b:['digout',{tw:-.62,lt:.10,sLz:-.24,hd:-.62}],
pivR_h:['pivR',{ln:.10,sLx:-1.36,sRx:-1.30,hL:-.42,kL:.55,hR:-.12,kR:.52}],pivR_l:['pivR',{ln:.42,hL:-.90,kL:1.05,hR:-.30,kR:1.10,sLx:-1.02,sRx:-.94}],
tagC_s:['tagC',{ln:.78,tw:.62,hL:-1.30,kL:1.30,hR:-.70,kR:1.98,zL:.56,sLx:-.92,sLz:.42,sRx:-.30,sRz:-.50}],      // 낮게 쓸어 붙임
tagC_h:['tagC',{up:0,ln:.74,tw:.20,hL:-1.05,kL:1.06,hR:-.52,kR:1.18,sLx:-.86,sRx:-.40,sRz:-.36,eR:-.90}],      // 다리를 벌리고 서서 내려 찍음
blk_r:['blk',{lt:-.10,tw:.18,sLz:-.05,zL:.66,zR:-.40}],blk_l:['blk',{lt:.10,tw:-.18,zL:.40,zR:-.66,sLz:-.42}],
knee_w:['knee',{ln:.68,hL:-.656,kL:.877,hR:-.436,kR:1.005,zL:.396,zR:-.395,hd:-.46}],
ready_h:['ready',{ln:.52,hL:-.612,kL:1.031,hR:-.621,kR:1.039,zL:.476,zR:-.48,sLx:-.66,eL:-.62,sRx:-.62,eR:-.70,hd:-.3}],
ready_s:['ready',{ln:.62,tw:.10,lt:.05,hL:-.874,kL:1.098,hR:-.486,kR:1.202,sLx:-.80,sRx:-.62,sRz:-.06,eR:-.66,hd:-.38,zL:.484,zR:-.528}],
rest_g:['rest1',{sLx:-.62,sLz:-.24,eL:-1.35,sRx:-.62,sRz:.30,eR:-1.52,cR:1,ln:.06,hd:.06}],                       // 글러브를 주먹으로 두드림
};
const ACT=[
// ── 땅볼: 정면
{id:'g-two',n:'정면 두 손 포구',s:'gb',pos:'IF P C',w:10,c:{dir:'front'},p:'field'},
{id:'g-wide',n:'넓게 벌린 두 손 포구',s:'gb',pos:'IF',w:6,c:{dir:'front',h:[0,.45]},p:'field_w'},
{id:'g-knee',n:'한 무릎 낮춘 포구',s:'gb',pos:'IF',w:4,c:{dir:'front',hurry:[0,.45],dp:0,h:[0,.5]},p:'field_k',pk:.42},
{id:'g-one',n:'글러브 한 손 포구',s:'gb',pos:'IF P',w:4,c:{dir:'front',sk:[45,199],err:0,h:[0,.6]},p:'field_o',pk:.34},
{id:'g-short',n:'쇼트바운드 걷어 내기',s:'gb',pos:'IF P',w:5,c:{dir:'front',h:[0,.30],sk:[35,199],err:0},p:'field_s'},
{id:'g-high',n:'가슴께 큰 바운드',s:'gb',pos:'IF P',w:30,c:{dir:'front',h:[.85,3]},p:'field_h',pk:.30},
{id:'g-chop',n:'머리 높이로 튄 공 서서 받기',s:'gb',pos:'IF P C',w:300,c:{dir:'front|fore|back|charge',h:[1.30,3]},p:'up',lead:.30,pk:.42,to:{run:0,sl:0}},
{id:'g-chest',n:'옆으로 가며 가슴 높이로 받기',s:'gb',pos:'IF P C',w:80,c:{dir:'fore|back|charge',h:[.80,1.30]},p:'field_h',pk:.34,to:{run:0,sl:0}},
{id:'g-hopthr',n:'잡고 뛰며 던지기',s:'gb',pos:'IF',w:4,c:{dir:'front',hurry:[.55,1],err:0,dp:0},p:'field',pk:.30,to:{hop:.16,s:.16,rt:1.5}},
{id:'g-pcb',n:'강습 타구 잡아채기',s:'gb',pos:'P',w:9,c:{tm:[0,.75],h:[.3,2]},p:'pcb',lead:.22,pk:.46},
{id:'g-prefl',n:'투수 앞 땅볼 낮게 받기',s:'gb',pos:'P',w:6,c:{h:[0,.5]},p:'field_o',pk:.44},
{id:'g-cscoop',n:'포수 앞 두 손 처리',s:'gb',pos:'C',w:12,p:'scoop',pk:.34},
// ── 땅볼: 포핸드·백핸드
{id:'f-std',n:'포핸드',s:'gb',pos:'IF',w:10,c:{dir:'fore'},p:'fhand'},
{id:'f-run',n:'달리며 포핸드',s:'gb',pos:'IF',w:6,c:{dir:'fore',err:0},p:'fhand_l',pk:.34,to:{s:.14,rt:1.45}},
{id:'f-knee',n:'무릎 접으며 포핸드',s:'gb',pos:'IF',w:4,c:{dir:'fore',hurry:[0,.6]},p:'fhand_k',pk:.44},
{id:'f-jump',n:'포핸드 뒤 돌며 점프 송구',s:'gb',pos:'2B SS',w:4,c:{dir:'fore',hurry:[.4,1],sk:[45,199],err:0,dp:0},p:'fhand',pk:.36,to:{hop:.24,s:.18,rt:1.5}},
{id:'b-std',n:'백핸드',s:'gb',pos:'IF',w:10,c:{dir:'back'},p:'bhand'},
{id:'b-deep',n:'깊은 백핸드 뒤 버티고 던지기',s:'gb',pos:'SS 3B 2B',w:7,c:{dir:'back'},p:'bhand_d',pk:.50,to:{sl:-1}},
{id:'b-hop',n:'높은 바운드 백핸드',s:'gb',pos:'IF',w:12,c:{dir:'back',h:[.45,2]},p:'bhand_o',pk:.40},
{id:'b-jump',n:'백핸드 뒤 점프 스로',s:'gb',pos:'SS 2B',w:6,c:{dir:'back',sk:[48,199],hurry:[.3,1],err:0,dp:0},p:'bhand_d',pk:.38,to:{hop:.34,s:.16,rt:1.5}},
{id:'b-slide',n:'무릎 미끄러지며 백핸드',s:'gb',pos:'SS 3B',w:3,c:{dir:'back',sk:[52,199],h:[0,.4],err:0},p:'slide_p',pk:.56,post:[[.16,'getup',9]],drift:.7},
// ── 땅볼: 달려들기
{id:'c-glv',n:'달려들어 글러브 처리',s:'gb',pos:'IF',w:10,c:{dir:'charge'},p:'chg'},
{id:'c-two',n:'달려들어 두 손 처리',s:'gb',pos:'IF',w:7,c:{dir:'charge',hurry:[0,.7]},p:'chg_t',pk:.20,to:{run:0,sl:0,s:.14,rt:1.45}},
{id:'c-bare',n:'달려들어 맨손 처리',s:'gb',pos:'3B 2B SS',w:7,c:{dir:'charge',h:[0,.35],hurry:[.35,1],sk:[42,199],err:0},p:'chg_b',pk:.08},
{id:'c-jump',n:'달려들며 뛰어 던지기',s:'gb',pos:'SS 2B',w:4,c:{dir:'charge',sk:[50,199],err:0},p:'chg',pk:.16,to:{run:0,hop:.26,s:.20,rt:1.5}},
// ── 땅볼: 몸 던지기
{id:'d-std',n:'다이빙',s:'gb',pos:'IF',w:8,c:{dir:'dive'},p:'dive'},
{id:'d-long',n:'길게 뻗은 다이빙',s:'gb',pos:'IF',w:6,c:{dir:'dive'},p:'dive_l'},
{id:'d-back',n:'백핸드 다이빙',s:'gb',pos:'IF',w:12,c:{dir:'dive',side:'back'},p:'dive_b'},
{id:'d-slide',n:'슬라이딩 스톱',s:'gb',pos:'IF',w:6,c:{dir:'dive',sk:[40,199],h:[0,.45]},p:'slide_p',pk:.58},
// ── 외야 앞 땅볼·단타
{id:'o-two',n:'외야 두 손 포구',s:'of',pos:'OF',w:8,p:'field'},
{id:'o-knee',n:'한 무릎 꿇고 막아 잡기',s:'of',pos:'OF',w:9,c:{hurry:[0,.4]},p:'field_k'},
{id:'o-chg',n:'달려들며 떠 올리기',s:'of',pos:'OF',w:10,c:{hurry:[.4,1]},p:'chg'},
{id:'o-one',n:'옆으로 돌며 한 손 포구',s:'of',pos:'OF',w:6,p:'fhand_l',mir:1},
{id:'o-back',n:'몸을 틀어 백핸드 포구',s:'of',pos:'OF',w:5,c:{side:'back'},p:'bhand_o'},
{id:'o-shortstop',n:'내야수 뒤처리',s:'of',pos:'IF P C',w:8,p:'field_w'},{id:'o-if2',n:'내야수 한 손 처리',s:'of',pos:'IF P C',w:5,p:'fhand'},
// ── 뜬공
{id:'y-two',n:'머리 위 두 손 포구',s:'fly',pos:'OF IF P',w:10,c:{kind:'std',h:[1.5,3]},p:'up',pre:'under'},
{id:'y-one',n:'머리 위 한 손 포구',s:'fly',pos:'OF IF',w:5,c:{kind:'std',h:[1.5,3],err:0,sk:[40,199]},p:'up_o',pre:'under'},
{id:'y-sun',n:'해를 가리고 받기',s:'fly',pos:'OF IF',w:4,c:{kind:'std',h:[1.5,3],tm:[2.2,9]},p:'up',pre:'under_s'},
{id:'y-call',n:'글러브 들어 부르고 받기',s:'fly',pos:'OF IF P',w:5,c:{kind:'std',h:[1.5,3],tm:[1.8,9]},p:'up',pre:'under_c'},
{id:'y-drift',n:'비껴 서며 받기',s:'fly',pos:'OF',w:5,c:{kind:'std',h:[1.5,3]},p:'up_b',pre:'under_c'},
{id:'y-bask',n:'바스켓 캐치',s:'fly',pos:'OF IF',w:14,c:{kind:'std',h:[0,1.5],err:0},p:'recv_b'},
{id:'y-chest',n:'가슴 앞 포구',s:'fly',w:9,c:{kind:'std',h:[0,1.5]},p:'recv'},
{id:'y-shoe',n:'신발끈 높이 포구',s:'fly',pos:'OF IF',w:16,c:{kind:'std',h:[0,.75]},p:'field_s'},
{id:'y-over',n:'머리 넘어가는 공 등지고 포구',s:'fly',pos:'OF',w:10,c:{kind:'over'},p:'over'},
{id:'y-jump',n:'뛰어올라 포구',s:'fly',w:8,c:{kind:'jump'},p:'jump'},
{id:'y-jump1',n:'한 다리로 뛰어 포구',s:'fly',w:7,c:{kind:'jump',wall:0},p:'jump_o',mir:1},
{id:'y-wall',n:'담장 앞 점프',s:'fly',pos:'OF',w:60,c:{kind:'jump',wall:1},p:'jump_w'},
{id:'y-dive',n:'다이빙 캐치',s:'fly',w:8,c:{kind:'dive'},p:'dive'},
{id:'y-dive2',n:'길게 뻗은 다이빙 캐치',s:'fly',w:7,c:{kind:'dive'},p:'dive_l'},
{id:'y-diveb',n:'백핸드 다이빙 캐치',s:'fly',w:12,c:{kind:'dive',side:'back'},p:'dive_b'},
{id:'y-slide',n:'미끄러지며 포구',s:'fly',pos:'OF',w:10,c:{kind:'slide'},p:'scatch'},
{id:'y-cfoul',n:'포수 파울플라이(마스크 벗음)',s:'fly',pos:'C',w:10,c:{kind:'std'},p:'sky'},
// ── 송구(외야·중계)
{id:'t-crow',n:'크로우홉 송구',s:'thr',pos:'OF',w:12,c:{dist:[26,200]},to:{sl:-1,hop:.15,s:.04,rt:1.30,step:.62}},
{id:'t-crow2',n:'크게 뛰는 크로우홉',s:'thr',pos:'OF',w:7,c:{dist:[45,200],hurry:[.3,1]},to:{sl:-1,hop:.24,s:.03,rt:1.26,step:.80}},
{id:'t-set',n:'발 고르고 던지기',s:'thr',pos:'OF',w:5,c:{hurry:[0,.6]},to:{sl:0,s:.02,rt:1.24}},
{id:'t-quick',n:'짧고 빠른 송구',s:'thr',pos:'OF',w:5,c:{dist:[0,45],hurry:[.3,1]},to:{sl:0,s:.16,rt:1.5}},
{id:'t-relay',n:'중계 돌아서며 송구',s:'thr',pos:'IF',w:8,to:{s:.12,rt:1.45}},{id:'t-relay2',n:'중계 한 걸음 디디며 송구',s:'thr',pos:'IF',w:6,to:{sl:-1,s:.08,rt:1.40,hop:.08,step:.35}},
// ── 베이스에서 받기
{id:'r-str',n:'1루 스트레치',s:'first',w:10,c:{one:0},p:'stretch',mir:1},
{id:'r-deep',n:'끝까지 뻗은 스트레치',s:'first',w:9,c:{one:0,hurry:[.5,1]},p:'stretch_d',mir:1},
{id:'r-up',n:'선 채로 받기',s:'first',w:9,c:{one:0,hurry:[0,.45]},p:'stretch_u',mir:1},
{id:'r-dig',n:'원바운드 걷어 올리기',s:'first',w:10,c:{one:1},p:'digout'},
{id:'r-digk',n:'무릎 꿇고 원바운드 받기',s:'first',w:7,c:{one:1,hurry:[0,.8]},p:'digout_k'},
{id:'r-digb',n:'백핸드로 원바운드 받기',s:'first',w:5,c:{one:1,sk:[45,199]},p:'digout_b'},
{id:'r-high',n:'높은 송구 뛰어 받기',s:'first',w:3,c:{one:0,hurry:[0,.4],dist:[18,200]},p:'jump',ty:2.34,hop:.24,post:[[.22,'stretch_u',10]]},
// ── 병살 피벗 (v 밟는 자리, dr 몸이 흐르는 방향)
{id:'p-across',n:'베이스 가로질러 던지기',s:'piv',pos:'2B',w:8,p:'pivR',v:[.28,.10],dr:[-.15,1.55],to:{sl:1,hop:.30,s:.22,rt:1.72}},
{id:'p-back',n:'물러서며 던지기',s:'piv',pos:'2B',w:7,p:'pivR',v:[.28,.10],dr:[-1.25,.35],to:{sl:2,hop:.24,s:.22,rt:1.72}},
{id:'p-plant',n:'왼발로 밟고 버텨 던지기',s:'piv',pos:'2B',w:6,p:'pivR_l',v:[.20,.30],dr:[.55,.75],to:{sl:1,s:.20,rt:1.70}},
{id:'p-leap',n:'주자 피해 뛰어 던지기',s:'piv',pos:'2B',w:6,c:{sk:[42,199]},p:'pivR_h',v:[.20,.05],dr:[-.55,1.10],to:{sl:1,hop:.40,s:.24,rt:1.72}},
{id:'p-ssdrag',n:'유격수 발 끌며 던지기',s:'piv',pos:'SS',w:8,p:'pivR',v:[-.10,-.35],dr:[1.55,-.55],to:{hop:.22,s:.22,rt:1.72}},
{id:'p-ssleap',n:'유격수 뛰어넘으며 던지기',s:'piv',pos:'SS',w:6,p:'pivR_h',v:[-.16,-.25],dr:[1.40,-.15],to:{hop:.38,s:.24,rt:1.72}},
{id:'p-ssin',n:'유격수 안쪽으로 디디며 던지기',s:'piv',pos:'SS',w:5,p:'pivR_l',v:[-.20,.25],dr:[1.20,.55],to:{s:.20,rt:1.70}},
// ── 태그
{id:'q-std',n:'무릎 낮춘 태그',s:'tag',w:8,p:'tagC'},{id:'q-sweep',n:'쓸어 붙이는 태그',s:'tag',w:7,p:'tagC_s'},{id:'q-drop',n:'베이스 걸치고 내려 태그',s:'tag',pos:'IF P',w:7,p:'tagC_h'},
// ── 번트
{id:'n-two',n:'번트 두 손 처리',s:'bunt',w:8,p:'scoop'},{id:'n-glv',n:'번트 글러브 처리',s:'bunt',pos:'IF P',w:6,p:'chg'},{id:'n-bare',n:'번트 맨손 처리',s:'bunt',pos:'IF P C',w:7,c:{err:0,sk:[38,199]},p:'chg_b'},{id:'n-field',n:'번트 멈춰 서서 처리',s:'bunt',w:4,c:{hurry:[0,.5]},p:'field_w'},
// ── 포수 블로킹
{id:'k-std',n:'블로킹',s:'blk',w:8,c:{x:[-.25,.25]},p:'blk'},{id:'k-r',n:'오른쪽 블로킹',s:'blk',w:12,c:{x:[.10,3]},p:'blk_r'},{id:'k-l',n:'왼쪽 블로킹',s:'blk',w:12,c:{x:[-3,-.10]},p:'blk_l'},
// ── 중계받기·대기
{id:'l-up',n:'두 팔 들어 부르기',s:'rly',w:8,p:'up'},{id:'l-recv',n:'가슴 앞 과녁',s:'rly',w:7,p:'recv'},{id:'l-one',n:'글러브 내밀기',s:'rly',w:6,p:'recv_o'},
...[['knee',8],['knee_w',6],['rest1',6],['watch',6],['ready_h',4],['rest_g',3]].map(([p,w])=>({id:'w-'+p,n:'내야 대기',s:'wait',pos:'IF P',w,p})),
...[['hips',7],['knee',6],['watch',6],['rest0',6],['knee_w',5],['rest_g',3]].map(([p,w])=>({id:'wo-'+p,n:'외야 대기',s:'wait',pos:'OF',w,p})),
// 플레이 중: 공이 곧 올 수 있는 자리(near)와 먼 자리
...[['ready_h',8],['ready_s',7],['recv_w',7],['recv',5],['recv_o',4]].map(([p,w])=>({id:'i-'+p,n:'베이스에서 기다리기',s:'idle',w,c:{near:1},p})),
...[['watch',7],['rest1',6],['ready_h',6],['hips',4],['rest0',5],['knee_w',4],['rest_g',2],['ready_s',4]].map(([p,w])=>({id:'j-'+p,n:'멀리서 지켜보기',s:'idle',pos:'IF OF P C',w,c:{near:0},p})),
...[['watch',7],['rest0',6],['rest1',5],['hips',6]].map(([p,w])=>({id:'u-'+p,n:'심판·주자 기다리기',s:'idle',pos:'X',w,c:{near:0},p}))
];
const GR=k=>({'1B':'IF','2B':'IF',SS:'IF','3B':'IF',LF:'OF',CF:'OF',RF:'OF'}[k]||k),last={},cnt={};let done=0;
function init(M){if(done||!M||!M.addPose)return;done=1;const N=new Set();for(const a of ACT){if(a.mir&&a.p)N.add(a.p)}for(const k in POSE)M.addPose(k,POSE[k][0],POSE[k][1]);for(const k of N)M.addPose(k+'~',k,null,1)}
const ok=(a,s,k,g,x)=>{if(a.s!==s)return 0;if(a.pos){const L=a.L||(a.L=a.pos.split(' '));if(!L.includes(k)&&!L.includes(g))return 0}const c=a.c;if(c)for(const q in c){const v=x[q],w=c[q];if(Array.isArray(w)){if(v===undefined)continue;if(v<w[0]||v>w[1])return 0}else if(typeof w==='string'){if(v===undefined||!w.split('|').includes(v))return 0}else if(!!v!==!!w)return 0}return 1};
// 상황 칸 s, 수비 위치 k, 상황 값 x → 동작 하나. 맞는 것이 없으면 null(부르는 쪽이 기본 자세를 쓴다)
function pick(s,k,x={}){const g=GR(k),L=[];let W=0;const h=last[s]||(last[s]=[]);for(const a of ACT){if(!ok(a,s,k,g,x))continue;const w=a.w*(h[0]===a.id?.06:h[1]===a.id?.35:1);W+=w;L.push([a,w])}if(!L.length)return null;let r=Math.random()*W,a=L[L.length-1][0];for(const[q,w]of L){r-=w;if(r<=0){a=q;break}}h.unshift(a.id);h.length=Math.min(2,h.length);cnt[a.id]=(cnt[a.id]||0)+1;return a.mir&&Math.random()<.5?{...a,p:a.p+'~'}:a}
return{POSE,ACT,pick,init,cnt,reset(){for(const k in last)last[k].length=0},get n(){return ACT.length}}})();
if(typeof module!=='undefined')module.exports=FA;
