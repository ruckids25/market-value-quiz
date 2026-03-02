import { useState, useRef, useEffect, useCallback } from "react";

const C = {
  bg:"#F5F2EC", ink:"#1C1C1C", navy:"#1A3A5C",
  teal:"#0B8A85", gold:"#B8860B", red:"#B83232",
  muted:"#8A8A8A", card:"#FFFFFF", line:"#E2DDD5",
  soft:"#F0EDE6",
};

/* ── Sections ─────────────────────────────────────────────────────────────── */
const SECTIONS = [
  {
    id:"skill", shortLabel:"ทักษะ", color:C.navy, icon:"⚙️",
    label:"ประเมินคุณค่าทักษะของคุณ",
    intro:"ทักษะและประสบการณ์ที่สั่งสมมา มีคุณค่าแค่ไหนในสายตาของ \"บริษัทอื่น\"? ไม่ใช่แค่บริษัทที่คุณทำอยู่ตอนนี้",
    questions:[
      { id:"q1", text:"ถ้าคุณลาออกพรุ่งนี้ ทักษะที่มีอยู่ตอนนี้ จะหางานที่เงินเดือนเท่าเดิมหรือดีกว่าได้ไหม?",
        options:[{score:1,label:"ยากมาก น่าจะต้องลดเงินเดือน"},{score:3,label:"พอทำได้ แต่ต้องใช้เวลานาน"},{score:7,label:"ได้แน่ๆ มีตัวเลือกหลายที่"},{score:10,label:"ได้ง่ายมาก บริษัทดีๆ น่าจะแย่งกัน"}]},
      { id:"q2", text:"ทักษะหลักของคุณ จะยัง \"ใช้งานได้\" ในอีก 5 ปีข้างหน้าไหม?",
        options:[{score:1,label:"กำลังจะถูก AI หรือ Automation แทน"},{score:4,label:"ไม่แน่ใจ เสี่ยงอยู่พอสมควร"},{score:7,label:"ยังอยู่ได้ แต่ต้องอัปเดตตลอด"},{score:10,label:"ยิ่งหายาก ยิ่งต้องการมากขึ้นเรื่อยๆ"}]},
      { id:"q3", text:"ประสบการณ์ที่สั่งสมมา บริษัท \"อื่น\" จะให้คุณค่ามันแค่ไหน?",
        options:[{score:1,label:"ใช้ได้แค่ในบริษัทนี้ที่เดียว"},{score:4,label:"พอใช้ได้บ้าง แต่ไม่โดดเด่น"},{score:7,label:"บริษัทส่วนใหญ่น่าจะมองว่ามีคุณค่า"},{score:10,label:"หายากมาก ทุกบริษัทอยากได้"}]},
      { id:"q4", text:"ประสบการณ์ของคุณ \"เป็นที่ต้องการ\" ในตลาดแรงงานตอนนี้มากแค่ไหน?",
        options:[{score:1,label:"ไม่ค่อยมีใครสนใจ ตลาดเงียบ"},{score:4,label:"มีบ้าง แต่คู่แข่งก็เยอะ"},{score:7,label:"Headhunter ติดต่อมาบ้าง"},{score:10,label:"ถูกทาบทามบ่อยมาก แทบทุกเดือน"}]},
    ],
  },
  {
    id:"human", shortLabel:"คอนเนคชั่น", color:C.teal, icon:"🤝",
    label:"ประเมินคุณค่าคอนเนคชั่นของคุณ",
    intro:"คนรู้จักเยอะ ≠ คอนเนคชั่นมีคุณค่า สิ่งที่นับคือคนที่ \"ยินดีช่วยจริงๆ\" เพราะเป็นคุณ ไม่ใช่เพราะต้องการผลประโยชน์ตอบแทน",
    questions:[
      { id:"q5", text:"ถ้าลาออกวันนี้ มีคนในองค์กรที่จะช่วยเหลือคุณจริงๆ เพราะเป็น \"คุณ\" กี่คน?",
        options:[{score:1,label:"แทบไม่มีเลย ทุกคนก็แยกย้ายกัน"},{score:4,label:"มี 1-2 คน แต่ไม่มั่นใจว่าจริงใจแค่ไหน"},{score:7,label:"มีหลายคนที่พึ่งได้จริงๆ"},{score:10,label:"มีมากมาย ทั้ง peer และ senior ที่เชื่อใจได้"}]},
      { id:"q6", text:"นอกบริษัท มีคน \"ในวงการ\" ที่รู้จักคุณและยินดีช่วยถ้าต้องการมากแค่ไหน?",
        options:[{score:1,label:"แทบไม่รู้จักใครนอกบริษัทเลย"},{score:4,label:"รู้จักบ้าง แต่ไม่สนิทพอจะขอความช่วยเหลือ"},{score:7,label:"มีคนที่โทรหาได้และเขาจะช่วย"},{score:10,label:"เครือข่ายกว้างมาก มีคนในทุกองค์กรที่อยากร่วมงาน"}]},
    ],
  },
  {
    id:"industry", shortLabel:"สายงาน", color:C.gold, icon:"📈",
    label:"ประเมินคุณค่าของสายงานคุณ",
    intro:"เงินเดือนของคุณมาจากกำไรของอุตสาหกรรมที่คุณอยู่ ไม่ว่าทักษะจะดีแค่ไหน ถ้าสายงานกำไรต่ำหรือกำลังตาย มูลค่าตลาดก็ถูกกดอยู่ดี",
    questions:[
      { id:"q7", text:"อุตสาหกรรมที่คุณอยู่ มี \"กำไรต่อพนักงาน\" สูงแค่ไหนเมื่อเทียบกับอุตสาหกรรมอื่น?",
        options:[{score:1,label:"ต่ำมาก กำไรบางมาก margin น้อย"},{score:4,label:"พอไปได้ ไม่ได้โดดเด่น"},{score:7,label:"ค่อนข้างสูง บริษัทดีๆ ทำกำไรได้ดี"},{score:10,label:"สูงมาก เงินเดือนในสายนี้สูงกว่าที่อื่นชัดเจน"}]},
      { id:"q8", text:"อุตสาหกรรมของคุณ กำลังเติบโตหรือหดตัว?",
        options:[{score:1,label:"กำลังตาย บริษัทปิดตัวและลดคนเพิ่มขึ้น"},{score:4,label:"ทรงตัว ไม่เติบโต ไม่หดตัว"},{score:7,label:"เติบโตดี มีการจ้างงานเพิ่มขึ้น"},{score:10,label:"บูมมาก เงินทุนและโอกาสงานมาแรง"}]},
      { id:"q9", lifecycle:true, text:"ในช่วง 2-3 ปีที่ผ่านมา จำนวนคนที่เข้ามาทำงานสายนี้เป็นอย่างไร?",
        options:[{score:2,label:"น้อยมาก ใครๆ ก็ยังไม่รู้จักสายนี้"},{score:8,label:"คนแห่เข้ามาเยอะขึ้นมาก เห็นได้ชัด"},{score:5,label:"เข้ามาเยอะมากจนล้นตลาด คู่แข่งสูง"},{score:1,label:"คนเริ่มออกมากกว่าเข้า ตำแหน่งลดลง"}]},
      { id:"q10", lifecycle:true, text:"ตำแหน่งงานสายของคุณ เมื่อเทียบ 3 ปีที่แล้ว มีประกาศรับสมัครมากขึ้นหรือน้อยลง?",
        options:[{score:2,label:"น้อยมาก ตำแหน่งนี้หายากมากในตลาด"},{score:8,label:"มากขึ้นเยอะ บริษัทใหม่ๆ เปิดรับตลอด"},{score:5,label:"มากขึ้น แต่เงินเดือนเริ่มไม่ขยับตาม"},{score:1,label:"น้อยลงชัดเจน หรือมีแต่เงินเดือนต่ำลง"}]},
      { id:"q11", text:"ภาพรวม มูลค่าตลาดของคุณในช่วง 1-2 ปีที่ผ่านมาเป็นอย่างไร?",
        options:[{score:1,label:"รู้สึกถดถอย ไม่ได้พัฒนาอะไรเพิ่ม"},{score:4,label:"ทรงตัว ไม่เพิ่มไม่ลด"},{score:7,label:"เพิ่มขึ้นชัดเจน มีทักษะและคอนเนคชั่นใหม่"},{score:10,label:"เติบโตเร็วมาก ทุกด้านดีขึ้นเห็นได้ชัด"}]},
    ],
  },
];

const ALL_Q = SECTIONS.flatMap(s => s.questions.map(q => ({...q, sectionId:s.id, sectionColor:s.color})));


/* ── Chess pieces (9 ตัว — ไม่ซ้อนทับ) ──────────────────────────────────── */
/*
  Tier: H = ≥65, M = 40–64, L = <40   (sk = ทักษะ, hu = คอนเนคชั่น, ind = สายงาน)

  หลักการจัดกลุ่ม:
  ┌────────────────┬──────────────────────────────────────────────────┐
  │ ตัวหมาก        │ Profile                                          │
  ├────────────────┼──────────────────────────────────────────────────┤
  │ ① ควีน         │ H-H-H  ← ทั้ง 3 แข็ง                           │
  │ ② เรือ          │ H-H-M, H-H-L  ← sk+hu แข็ง, ind ไม่สุด         │
  │ ③ ม้า           │ H-x-H (hu=M หรือ L)  ← sk+ind แข็ง, hu อ่อน    │
  │ ④ คิง           │ x-H-H (sk=M หรือ L)  ← hu+ind แข็ง, sk อ่อน   │
  │ ⑤ บิชอป        │ H-M-M, H-L-M, H-M-L, H-L-L  ← sk เด่น ที่เหลือไม่แข็ง │
  │ ⑥ เบี้ยเลื่อนยศ │ M/L-H-M/L  ← hu เด่น แต่ไม่ถึง king           │
  │                │ + M/L-M/L-H  ← ind เด่น ทุกคนยังพัฒนา          │
  │                │ + M-M-M  ← ทุกด้านกลาง กำลังเติบโต             │
  │ ⑦ เรือติดแหง็ก  │ H-L-L  ← sk เยี่ยมเดี่ยวๆ แต่คน+สายงานต่ำมาก  │
  │ ⑧ เบี้ยแนวรับ   │ M-M-L, M-L-M, L-M-M, L-M-L, M-L-L, L-L-M     │
  │                │    ← บางด้าน Mid แต่ไม่มีด้านใดเด่นเลย         │
  │ ⑨ ตัวเบี้ย      │ L-L-L  ← ทุกด้านต่ำ                           │
  └────────────────┴──────────────────────────────────────────────────┘

  ความต่างที่ชัดระหว่าง ⑤ บิชอป vs ⑦ เรือติดแหง็ก:
    บิชอป      = sk:H + ที่เหลือ M หรือต่ำกว่า  → "เก่งลึก รอคนมาหา"
    เรือติดแหง็ก = sk:H + hu:L + ind:L         → "เก่งมาก แต่โดดเดี่ยวในสายงานที่ตาย"

  ความต่างที่ชัดระหว่าง ⑥ เบี้ยเลื่อนยศ vs ⑧ เบี้ยแนวรับ:
    เบี้ยเลื่อนยศ = มีอย่างน้อย 1 ด้านที่กำลังโดดเด่น (ind:H หรือ hu:H หรือ avg กำลังขึ้น)
    เบี้ยแนวรับ   = กลางๆ หลายด้าน ไม่มีด้านใดดึงขึ้น → แค่ยืนหยัดอยู่
*/

const CHESS_PIECES = {
  queen:     { piece:"♛", name:"ควีน",             color:"#B8860B",
    title:"ตัวเลือกอันดับหนึ่ง",
    desc:"เก่งรอบด้าน ทักษะสูง คอนเนคชั่นแน่น และอยู่ในสายงานขาขึ้นสุดๆ มีแต่คนแย่งตัวและเลือกงานได้ตามใจชอบ",
    action:"ใช้อำนาจต่อรองนี้ให้เต็มที่ — ตั้งราคาตัวเองให้สมค่าและเลือกงานที่ท้าทายที่สุด" },

  rook:      { piece:"♜", name:"เรือ",              color:"#1A3A5C",
    title:"เสาหลักของวงการ",
    desc:"ทักษะแข็งและคอนเนคชั่นกว้างขวาง เป็นคนที่บริษัทต้องรักษาไว้ สายงานยังไม่ใช่ขาขึ้นเต็มที่ แต่ฐานแน่นมากพอที่จะต่อรองได้",
    action:"ลงทุนกับสายงาน — เลือกอุตสาหกรรมที่กำลังเติบโต ทักษะและคอนเนคชั่นที่มีอยู่จะทำให้เปลี่ยนสายงานได้เร็วกว่าคนอื่นมาก" },

  knight:    { piece:"♞", name:"ม้า",               color:"#0B8A85",
    title:"ตัวพลิกเกม",
    desc:"ทักษะพิเศษ + อยู่ในสายงานที่มีอนาคต เคลื่อนไหวเร็วและข้ามสายงานได้ง่าย แต่คอนเนคชั่นยังไม่กว้างพอที่จะใช้ประโยชน์ได้เต็มที่",
    action:"สร้างคอนเนคชั่นอย่างจริงจัง — ทักษะที่คุณมีกับสายงานที่อยู่คือคู่ที่หายากมาก คนรู้จักคุณน้อยเกินไปเท่านั้น" },

  king:      { piece:"♚", name:"คิง",               color:"#8B5A00",
    title:"ผู้มากบารมี",
    desc:"คอนเนคชั่นระดับสูงและอยู่ในสายงานที่แข็งแกร่ง เปิดประตูให้ตัวเองได้ตลอด แต่ทักษะเฉพาะทางยังไม่แน่นพอที่จะขยับโดยไม่พึ่งเครือข่าย",
    action:"เสริมทักษะเฉพาะทางที่ทำให้คุณยืนด้วยตัวเองได้ — เครือข่ายที่มีอยู่จะช่วยเร่งการเรียนรู้ได้เร็วมาก" },

  bishop:    { piece:"♝", name:"บิชอป",             color:"#6B4C9A",
    title:"ผู้เชี่ยวชาญเฉพาะทาง",
    desc:"ทักษะลึกมากและโดดเด่นในมุมของตัวเอง ใครต้องการความเชี่ยวชาญนี้ต้องมาหาคุณเท่านั้น แต่ยังขาดทั้งคนและสายงานที่จะขยายอิทธิพลออกไป",
    action:"ย้ายทักษะที่มีไปสู่อุตสาหกรรมที่จ่ายแพงกว่า และเริ่มสร้างชื่อเสียงในวงการให้คนรู้จักมากขึ้น — ความเชี่ยวชาญไม่มีค่าถ้าไม่มีใครรู้จัก" },

  rising:    { piece:"♟", name:"เบี้ยที่กำลังจะเลื่อนยศ", color:"#1A7A4A",
    title:"ดาวรุ่งพุ่งแรง",
    desc:"มีอย่างน้อย 1 ด้านที่กำลังโดดเด่นขึ้นชัดเจน ไม่ว่าจะเป็นสายงานที่กำลังเติบโตแรง คอนเนคชั่นที่กว้างขึ้น หรือทักษะที่พัฒนาเร็ว เป็นกลุ่มที่น่าจับตามองที่สุดในอนาคต 2–3 ปี",
    action:"เร่งต่อยอดด้านที่กำลังโดดเด่นนั้นให้แข็งแกร่งโดยเร็ว แล้วค่อยดึงด้านที่เหลือขึ้นตาม — ตอนนี้กระแสอยู่ฝั่งคุณ" },

  stuckRook: { piece:"♜", name:"เรือที่ติดแหง็ก",   color:"#B83232",
    title:"เก่งมาก แต่โดดเดี่ยวในที่ผิด",
    desc:"ทักษะยอดเยี่ยม แต่ทั้งคอนเนคชั่นและสายงานต่ำมาก ความเก่งถูกกักขังไว้ในที่ที่ไม่เห็นค่า — ต่างจากบิชอปตรงที่นี่คือสัญญาณอันตราย ไม่ใช่แค่รอคนมาหา",
    action:"ออกจากสภาพแวดล้อมเดิมโดยด่วน — ทักษะที่มีจะได้ใช้เต็มที่ก็ต่อเมื่ออยู่ในสายงานและเครือข่ายที่ถูกต้อง" },

  defensive: { piece:"♟", name:"เบี้ยในแนวรับ",     color:"#8A8A8A",
    title:"คนทำงานประคองตัว",
    desc:"หลายด้านอยู่ในระดับกลาง ไม่มีด้านใดดึงขึ้นหรือดึงลง อยู่ได้สบายแต่ไม่มีแรงส่งที่จะพาไปข้างหน้า ต่างจากเบี้ยเลื่อนยศตรงที่ยังไม่มีด้านใดที่กำลังพุ่ง",
    action:"เลือก 1 ด้านที่จะลงทุนก่อน — การพัฒนาด้านใดด้านหนึ่งให้แข็งแกร่งจะดึงมูลค่าโดยรวมขึ้นได้มากกว่าการพัฒนาทุกด้านพร้อมกัน" },

  pawn:      { piece:"♙", name:"ตัวเบี้ย",          color:"#B83232",
    title:"ไร้ทางเลือก — แต่ยังแก้ได้",
    desc:"ทุกด้านต่ำในตอนนี้ เป็นกลุ่มที่เปราะบางที่สุดและเสี่ยงโดนให้ออกคนแรก แต่นี่คือจุดเริ่มต้นที่ทุกคนเคยผ่านมา ไม่ใช่จุดสิ้นสุด",
    action:"เลือก 1 ทักษะที่ตลาดต้องการแล้วลงทุนกับมันอย่างจริงจัง 6 เดือน สถานการณ์จะเปลี่ยนได้เสมอถ้าเริ่มจากจุดที่ถูกต้อง" },
};

// Profile → piece key (ครอบคลุมทุก 27 combinations, ไม่มี overlap)
const PROFILE_MAP = {
  // ① ควีน: ทั้ง 3 H
  "H-H-H": "queen",

  // ② เรือ: sk+hu = H, ind ไม่ถึง H
  "H-H-M": "rook", "H-H-L": "rook",

  // ③ ม้า: sk+ind = H, hu < H
  "H-M-H": "knight", "H-L-H": "knight",

  // ④ คิง: hu+ind = H, sk < H
  "M-H-H": "king", "L-H-H": "king",

  // ⑤ บิชอป: sk = H, hu < H, ind < H (แต่ไม่ใช่ H-L-L)
  "H-M-M": "bishop", "H-M-L": "bishop", "H-L-M": "bishop",

  // ⑦ เรือติดแหง็ก: sk = H, hu = L, ind = L (โดดเดี่ยวสุด)
  "H-L-L": "stuckRook",

  // ⑥ เบี้ยเลื่อนยศ: มีจุดที่กำลังพุ่ง (hu=H แต่ไม่ถึง king / ind=H แต่ไม่ถึง knight / M-M-M)
  "M-H-M": "rising", "M-H-L": "rising",
  "L-H-M": "rising", "L-H-L": "rising",
  "M-M-H": "rising", "L-M-H": "rising", "M-L-H": "rising",
  "L-L-H": "rising",
  "M-M-M": "rising",

  // ⑧ เบี้ยแนวรับ: กลางๆ หลายด้าน ไม่มีจุดพุ่ง
  "M-M-L": "defensive", "M-L-M": "defensive",
  "L-M-M": "defensive", "L-M-L": "defensive",
  "M-L-L": "defensive",

  // ⑨ ตัวเบี้ย: ต่ำทุกด้าน
  "L-L-M": "pawn", "L-L-L": "pawn",
};

function getChessPiece(sk, hu, ind) {
  const tier = (v) => v >= 65 ? "H" : v >= 40 ? "M" : "L";
  const profile = `${tier(sk)}-${tier(hu)}-${tier(ind)}`;
  const key = PROFILE_MAP[profile] || "defensive";
  return { ...CHESS_PIECES[key], profile, key };
}

/* ── Lifecycle ────────────────────────────────────────────────────────────── */
function detectLifecycle(a) {
  const q9=a["q9"], q10=a["q10"];
  if(!q9||!q10) return null;
  if(q9===1||q10===1) return "dying";
  if(q9===5||q10===5) return "mainstream";
  if(q9===8||q10===8) return "trending";
  return "niche";
}
const LC = {
  niche:      {label:"งานเฉพาะกลุ่ม", emoji:"🔬", badge:"① เฉพาะกลุ่ม", color:C.navy,
    desc:"คนทำน้อย ยังไม่เป็นที่รู้จักกว้างขวาง เก้าอี้น้อยแต่คู่แข่งต่ำมาก",
    action:"รีบสร้างชื่อให้เร็วที่สุด ตอนนี้คือเวลาทองที่จะกลายเป็นผู้เชี่ยวชาญก่อนคนอื่นจะเข้ามา"},
  trending:   {label:"งานกำลังมา",     emoji:"🚀", badge:"② กำลังมา",    color:C.teal,
    desc:"คนแห่เข้ามาเพราะเห็นโอกาส เก้าอี้เพิ่มขึ้นพร้อมๆ กับคู่แข่ง",
    action:"สร้างความแตกต่างที่ชัดเจนและเร็ว ทำงานที่โชว์ผลงานให้คนในวงการเห็นได้ก่อนตลาดอิ่มตัว"},
  mainstream: {label:"งานทั่วไป",       emoji:"⚖️", badge:"③ ทั่วไป",     color:C.gold,
    desc:"ใครๆ ก็ทำได้ ตลาดอิ่มตัวแล้ว ราคาแรงงานถูกกดดัน",
    action:"หาความเชี่ยวชาญเฉพาะทางที่แยกตัวออกจากมวลชน หรือ pivot ไปสายงานที่ยังเติบโต"},
  dying:      {label:"งานกำลังหายไป", emoji:"⚠️", badge:"④ กำลังหาย",  color:C.red,
    desc:"เก้าอี้ลดลงทุกปี เทคโนโลยีหรือตลาดเข้ามาแทน ยิ่งรอนานยิ่งเสียเปรียบ",
    action:"วางแผน reskill หรือเปลี่ยนสายงานอย่างจริงจัง ทักษะบางส่วนยังโอนย้ายได้มากกว่าที่คิด"},
};

/* ── Score calc ───────────────────────────────────────────────────────────── */
function calcSection(sid, ans) {
  const s = SECTIONS.find(x=>x.id===sid);
  const raw = s.questions.reduce((t,q)=>t+(ans[q.id]||0),0);
  const max = s.questions.reduce((t,q)=>t+Math.max(...q.options.map(o=>o.score)),0);
  return Math.round((raw/max)*100);
}

/* ── 3D Isometric Cube component ─────────────────────────────────────────── */
function IsoCube({ sk=70, hu=70, ind=70, size=260 }) {
  const ref = useRef(null);
  useEffect(()=>{
    const cv=ref.current; if(!cv) return;
    const ctx=cv.getContext("2d");
    const W=cv.width, H=cv.height;
    ctx.clearRect(0,0,W,H);
    const cx=W/2+8, cy=H/2+18, M=Math.min(W,H)*0.34;
    const sx=sk/100, hx=hu/100, ix=ind/100;
    const iso=(gx,gy,gz)=>({
      x: cx+(gx-gy)*Math.cos(Math.PI/6)*M,
      y: cy+(gx+gy)*Math.sin(Math.PI/6)*M - gz*M
    });
    const g=iso;

    // ghost wireframe
    ctx.setLineDash([4,5]); ctx.strokeStyle="rgba(0,0,0,0.1)"; ctx.lineWidth=1;
    [[g(0,0,0),g(1,0,0)],[g(0,0,0),g(0,1,0)],[g(0,0,0),g(0,0,1)],
     [g(1,0,0),g(1,1,0)],[g(1,0,0),g(1,0,1)],[g(0,1,0),g(1,1,0)],
     [g(0,1,0),g(0,1,1)],[g(0,0,1),g(1,0,1)],[g(0,0,1),g(0,1,1)],
     [g(1,1,0),g(1,1,1)],[g(1,0,1),g(1,1,1)],[g(0,1,1),g(1,1,1)]
    ].forEach(([a,b])=>{ ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.stroke(); });
    ctx.setLineDash([]);

    // filled faces
    const face=(pts,fill,stroke,lw=1.5)=>{
      ctx.beginPath(); ctx.moveTo(pts[0].x,pts[0].y);
      pts.slice(1).forEach(p=>ctx.lineTo(p.x,p.y));
      ctx.closePath(); ctx.fillStyle=fill; ctx.fill();
      ctx.strokeStyle=stroke; ctx.lineWidth=lw; ctx.stroke();
    };
    face([iso(0,0,0),iso(sx,0,0),iso(sx,hx,0),iso(0,hx,0)],
      "rgba(26,58,92,0.06)","rgba(26,58,92,0.2)");
    face([iso(0,0,0),iso(sx,0,0),iso(sx,0,ix),iso(0,0,ix)],
      "rgba(26,58,92,0.18)","rgba(26,58,92,0.42)",2);
    face([iso(0,0,0),iso(0,hx,0),iso(0,hx,ix),iso(0,0,ix)],
      "rgba(11,138,133,0.18)","rgba(11,138,133,0.42)",2);
    face([iso(0,0,ix),iso(sx,0,ix),iso(sx,hx,ix),iso(0,hx,ix)],
      "rgba(184,134,11,0.25)","rgba(184,134,11,0.55)",2);

    // axis arrows
    const arrow=(from,to,col,lbl,ox,oy)=>{
      ctx.beginPath(); ctx.moveTo(from.x,from.y); ctx.lineTo(to.x,to.y);
      ctx.strokeStyle=col; ctx.lineWidth=2; ctx.stroke();
      // arrowhead
      const ang=Math.atan2(to.y-from.y,to.x-from.x);
      ctx.beginPath();
      ctx.moveTo(to.x,to.y);
      ctx.lineTo(to.x-9*Math.cos(ang-0.4),to.y-9*Math.sin(ang-0.4));
      ctx.lineTo(to.x-9*Math.cos(ang+0.4),to.y-9*Math.sin(ang+0.4));
      ctx.closePath(); ctx.fillStyle=col; ctx.fill();
      ctx.font="bold 10px 'Trebuchet MS',sans-serif"; ctx.fillStyle=col;
      ctx.textAlign="center"; ctx.fillText(lbl,to.x+ox,to.y+oy);
    };
    arrow(g(0,0,0),g(1.28,0,0),   C.navy,"คุณค่าทักษะ",    0,12);
    arrow(g(0,0,0),g(0,1.28,0),   C.teal,"คุณค่าคอนเนคชั่น",0,12);
    arrow(g(0,0,0),g(0,0,1.22),   C.gold,"คุณค่าสายงาน",   0,-6);
  },[sk,hu,ind,size]);
  return <canvas ref={ref} width={size} height={size} style={{display:"block",margin:"0 auto"}}/>;
}

/* ── Score bar ────────────────────────────────────────────────────────────── */
function Bar({ label, score, color }) {
  return (
    <div style={{marginBottom:12}}>
      <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
        <span style={{fontSize:11.5,fontWeight:700,color,fontFamily:"'Trebuchet MS',sans-serif"}}>{label}</span>
        <span style={{fontSize:12,fontWeight:700,color}}>{score}<span style={{fontSize:9,color:C.muted}}>/100</span></span>
      </div>
      <div style={{background:"#E8E3D8",borderRadius:3,height:6,overflow:"hidden"}}>
        <div style={{width:`${score}%`,height:"100%",background:color,borderRadius:3,transition:"width 1s cubic-bezier(.22,1,.36,1)"}}/>
      </div>
    </div>
  );
}

/* ── Share card canvas ────────────────────────────────────────────────────── */
function useShareCard(sk, hu, ind, tot, chess, lc) {
  const shareRef = useRef(null);

  const drawCard = useCallback(()=>{
    const cv = shareRef.current; if(!cv) return;
    const ctx = cv.getContext("2d");
    const W=cv.width, H=cv.height;

    // bg
    ctx.fillStyle="#F5F2EC"; ctx.fillRect(0,0,W,H);
    ctx.fillStyle=C.navy; ctx.fillRect(0,0,W,80);

    // header text
    ctx.fillStyle="#fff"; ctx.font="bold 22px 'Trebuchet MS',sans-serif";
    ctx.textAlign="center"; ctx.fillText("มูลค่าตลาดของฉัน",W/2,30);
    ctx.font="12px Calibri,sans-serif"; ctx.fillStyle="rgba(255,255,255,0.7)";
    ctx.fillText("จากแบบทดสอบ วิธีคิดของคนค่าตัวแพง",W/2,52);
    ctx.fillStyle="rgba(255,255,255,0.3)";
    ctx.font="bold 11px 'Trebuchet MS',sans-serif";
    ctx.fillText("คะแนนรวม",W/2,68);

    // big score
    ctx.fillStyle=C.gold; ctx.font="bold 64px Georgia,serif";
    ctx.fillText(tot,W/2,160);
    ctx.fillStyle=C.muted; ctx.font="12px Calibri,sans-serif";
    ctx.fillText("/ 100",W/2,180);

    // chess piece
    ctx.fillStyle=chess.color; ctx.font="bold 52px serif";
    ctx.fillText(chess.piece,W/2,250);
    ctx.fillStyle=chess.color; ctx.font="bold 16px 'Trebuchet MS',sans-serif";
    ctx.fillText(chess.name,W/2,278);
    ctx.fillStyle=C.ink; ctx.font="12px Calibri,sans-serif";
    ctx.fillText(chess.title,W/2,298);

    // bars
    const drawBar=(label,score,color,y)=>{
      ctx.textAlign="left"; ctx.fillStyle=color;
      ctx.font="bold 11px 'Trebuchet MS',sans-serif";
      ctx.fillText(label,40,y);
      ctx.textAlign="right"; ctx.fillText(`${score}/100`,W-40,y);
      ctx.fillStyle="#E8E3D8"; ctx.fillRect(40,y+6,W-80,8);
      ctx.fillStyle=color; ctx.fillRect(40,y+6,(W-80)*(score/100),8);
    };
    drawBar("⚙️ คุณค่าทักษะ",       sk, C.navy, 325);
    drawBar("🤝 คุณค่าคอนเนคชั่น", hu, C.teal, 355);
    drawBar("📈 คุณค่าสายงาน",      ind,C.gold, 385);

    // lifecycle
    if(lc){
      const lcInfo=LC[lc];
      ctx.fillStyle=lcInfo.color; ctx.fillRect(40,415,W-80,1);
      ctx.textAlign="center"; ctx.fillStyle=lcInfo.color;
      ctx.font="bold 13px 'Trebuchet MS',sans-serif";
      ctx.fillText(`วัฏจักรสายงาน: ${lcInfo.emoji} ${lcInfo.label}`,W/2,438);
    }

    // footer
    ctx.fillStyle=C.muted; ctx.font="10px Calibri,sans-serif";
    ctx.textAlign="center"; ctx.fillText("วิธีคิดของคนค่าตัวแพง · คิตาโนะ ยุยหงะ",W/2,H-16);
  },[sk,hu,ind,tot,chess,lc]);

  const download = ()=>{
    drawCard();
    const cv=shareRef.current; if(!cv) return;
    const a=document.createElement("a");
    a.download="market-value-result.png";
    a.href=cv.toDataURL("image/png");
    a.click();
  };

  return { shareRef, drawCard, download };
}

/* ═══════════════════════════════════════════════════════════════════════════ */
export default function App() {
  const [step,setStep]=useState("intro");
  const [cur,setCur]=useState(0);
  const [ans,setAns]=useState({});
  const [sel,setSel]=useState(null);
  const [busy,setBusy]=useState(false);

  const q=ALL_Q[cur];
  const pct=(cur/ALL_Q.length)*100;
  const sec=SECTIONS.find(s=>s.id===q?.sectionId);

  const pick=(score)=>{
    if(busy)return; setSel(score); setBusy(true);
    setTimeout(()=>{
      const na={...ans,[q.id]:score};
      setAns(na);
      if(cur<ALL_Q.length-1){setCur(cur+1);setSel(null);setBusy(false);}
      else{setStep("result");setBusy(false);}
    },380);
  };

  const sk=calcSection("skill",ans);
  const hu=calcSection("human",ans);
  const ind=calcSection("industry",ans);
  const tot=Math.round((sk+hu+ind)/3);
  const chess=getChessPiece(sk,hu,ind);
  const lc=detectLifecycle(ans);
  const lcInfo=lc?LC[lc]:null;

  const weakest=[
    {key:"skill",val:sk,label:"คุณค่าทักษะ"},
    {key:"human",val:hu,label:"คุณค่าคอนเนคชั่น"},
    {key:"industry",val:ind,label:"คุณค่าสายงาน"},
  ].sort((a,b)=>a.val-b.val)[0];
  const strongest=[
    {key:"skill",val:sk,label:"คุณค่าทักษะ"},
    {key:"human",val:hu,label:"คุณค่าคอนเนคชั่น"},
    {key:"industry",val:ind,label:"คุณค่าสายงาน"},
  ].sort((a,b)=>b.val-a.val)[0];
  const weakestAdvice={
    skill:"ลงทุนกับทักษะที่บริษัทอื่นจ่ายเงินให้ — รับ project ข้ามสายงาน เรียนเพิ่มในด้านที่ตลาดต้องการ",
    human:"ใช้เวลากับคนในวงการสัปดาห์ละ 1 ครั้ง — ทั้งภายในและนอกองค์กร ลงทุนกับคอนเนคชั่นที่แท้จริง",
    industry:"พิจารณาย้ายไปอุตสาหกรรมที่มีอนาคต — ทักษะเดิมมักโอนย้ายได้มากกว่าที่คิด",
  }[weakest.key];

  const {shareRef,drawCard,download}=useShareCard(sk,hu,ind,tot,chess,lc);
  useEffect(()=>{ if(step==="result") setTimeout(drawCard,300); },[step,drawCard]);

  /* ── INTRO ────────────────────────────────────────────────────────────── */
  if(step==="intro") return (
    <div style={st.root}>
    <div style={{maxWidth:500,margin:"0 auto"}}>

      <div style={st.badge}>
        <span>📖</span>
        <span>จากหนังสือ <strong>วิธีคิดของคนค่าตัวแพง</strong> · คิตาโนะ ยุยหงะ</span>
      </div>

      {/* Hero */}
      <div style={st.hero}>
        <div style={st.eyebrow}>แบบทดสอบประเมินตัวเอง</div>
        <h1 style={st.h1}>
          คุณรู้ไหมว่า<br/>
          <span style={{color:"#CADCFC"}}>ตัวเองมีค่า</span><br/>
          <span style={{color:"#F0C96A"}}>แค่ไหนในตลาด?</span>
        </h1>
        <p style={{fontSize:14,color:"rgba(255,255,255,0.9)",lineHeight:1.7,margin:0}}>
          ถ้าคุณคือสินค้า คิดว่าตัวเองมีราคาเท่าไหร่?<br/>
          <span style={{color:"rgba(255,255,255,0.7)",fontSize:13}}>
            Quiz ที่จะให้คุณเห็น 'มูลค่าที่แท้จริงของตัวเอง'
          </span>
        </p>
      </div>

      {/* Concept card */}
      <div style={st.card}>
        <div style={st.cardTitle}>💡 สมการในการวัดคุณค่า</div>
        <p style={st.p}>
          จากหนังสือ <em>วิธีคิดของคนค่าตัวแพง</em> — คิตาโนะ ยุยหงะ บอกว่า <strong>'เงินเดือน'</strong> ที่คุณได้รับสะท้อนสิ่งที่เรียกว่า "คุณค่าทักษะ" ณ เวลานั้น แต่มูลค่าที่แท้จริงของคุณมีมากกว่านั้น มาจาก <strong>3 ปัจจัยที่คูณกัน</strong> จะออกมาเป็นทรง <strong>"กล่อง 3 มิติ"</strong>
        </p>

        {/* Formula */}
        <div style={st.formula}>
          {[
            {icon:"⚙️",label:"คุณค่าทักษะ",color:C.navy},
            {icon:"✕",label:"",color:C.muted,op:true},
            {icon:"🤝",label:"คุณค่าคอนเนคชั่น",color:C.teal},
            {icon:"✕",label:"",color:C.muted,op:true},
            {icon:"📈",label:"คุณค่าสายงาน",color:C.gold},
            {icon:"=",label:"",color:C.muted,op:true},
            {icon:"📦",label:"มูลค่าตลาด",color:C.ink},
          ].map((item,i)=>(
            <div key={i} style={{textAlign:"center"}}>
              {!item.op&&<div style={{fontSize:18,marginBottom:3}}>{item.icon}</div>}
              <div style={{fontSize:item.op?15:9.5,fontWeight:item.op?400:700,color:item.color,
                fontFamily:item.op?"Georgia,serif":"'Trebuchet MS',sans-serif"}}>
                {item.op?item.icon:item.label}
              </div>
            </div>
          ))}
        </div>

        {/* Cube illustration */}
        <div style={{background:C.bg,borderRadius:12,padding:"16px 8px 8px",marginTop:14}}>
          <IsoCube sk={70} hu={60} ind={80} size={240}/>
          <p style={{fontSize:10.5,color:C.muted,textAlign:"center",margin:"4px 0 0",
            fontStyle:"italic"}}>
            ยิ่งแต่ละแกนยาว = กล่องยิ่งใหญ่ = มูลค่าตลาดยิ่งสูง
          </p>
        </div>
      </div>

      {/* 3 sections */}
      <div style={{marginBottom:14}}>
        <div style={st.smallHeader}>Quiz ประเมินทั้ง 3 ด้าน</div>
        {SECTIONS.map(s=>(
          <div key={s.id} style={st.secRow(s.color)}>
            <div style={st.secIcon(s.color)}>{s.icon}</div>
            <div style={{flex:1}}>
              <div style={{fontSize:13,fontWeight:700,color:s.color,
                fontFamily:"'Trebuchet MS',sans-serif",marginBottom:3}}>{s.label}</div>
              <div style={{fontSize:11.5,color:"#5A5A5A",lineHeight:1.55}}>{s.intro}</div>
            </div>
            <div style={{fontSize:10,color:C.muted,whiteSpace:"nowrap",paddingTop:2}}>{s.questions.length} ข้อ</div>
          </div>
        ))}
      </div>

      {/* Chess pieces preview 3x3 */}
      <div style={st.card}>
        <div style={st.cardTitle}>♟ จะได้รู้ว่าตัวเองเป็นตัวหมากไหนในตลาดแรงงาน</div>
        <div style={{
          display:"grid", gridTemplateColumns:"repeat(3,1fr)",
          gap:8, marginTop:4
        }}>
          {Object.values(CHESS_PIECES).map((item, i) => (
            <div key={i} style={{
              borderRadius:11,
              border:`1.5px solid ${item.color}28`,
              background:`${item.color}09`,
              padding:"12px 10px 10px",
              textAlign:"center",
              display:"flex", flexDirection:"column", alignItems:"center", gap:4,
            }}>
              <div style={{fontSize:28, lineHeight:1, color:item.color}}>{item.piece}</div>
              <div style={{
                fontSize:11, fontWeight:700, color:item.color,
                fontFamily:"'Trebuchet MS',sans-serif", lineHeight:1.25,
              }}>{item.name}</div>
              <div style={{
                fontSize:9.5, color:"#6A6A6A", lineHeight:1.45,
                fontFamily:"Calibri,sans-serif",
              }}>{item.title}</div>
            </div>
          ))}
        </div>
        <p style={{fontSize:11,color:C.muted,textAlign:"center",margin:"12px 0 0",fontStyle:"italic"}}>
          ผลลัพธ์ขึ้นอยู่กับคะแนนทักษะ · คอนเนคชั่น · สายงาน ของคุณ
        </p>
      </div>

      <button style={st.startBtn} onClick={()=>setStep("quiz")}>
        เริ่มประเมินมูลค่าของฉัน →
      </button>
      <p style={{textAlign:"center",fontSize:11,color:C.muted,marginTop:10}}>
        {ALL_Q.length} คำถาม · ประมาณ 3–5 นาที · ไม่มีคำตอบผิดถูก
      </p>
    </div>
    </div>
  );

  /* ── QUIZ ─────────────────────────────────────────────────────────────── */
  if(step==="quiz"){
    const qi=sec?.questions.findIndex(x=>x.id===q.id)??0;
    return (
      <div style={st.root}>
      <div style={{maxWidth:500,margin:"0 auto"}}>
        <div style={{marginBottom:18}}>
          <div style={{height:4,background:C.line,borderRadius:3,overflow:"hidden",marginBottom:5}}>
            <div style={{width:`${pct}%`,height:"100%",background:q.sectionColor,
              borderRadius:3,transition:"width 0.4s ease"}}/>
          </div>
          <div style={{display:"flex",justifyContent:"space-between"}}>
            <span style={{fontSize:10,color:C.muted}}>{sec?.icon} {sec?.shortLabel} ({qi+1}/{sec?.questions.length})</span>
            <span style={{fontSize:10,color:C.muted}}>{cur+1}/{ALL_Q.length}</span>
          </div>
        </div>

        {q.lifecycle&&(
          <div style={{background:`${C.gold}12`,border:`1px solid ${C.gold}35`,
            borderRadius:10,padding:"11px 14px",marginBottom:12}}>
            <div style={{fontSize:11,fontWeight:700,color:C.gold,
              fontFamily:"'Trebuchet MS',sans-serif",marginBottom:2}}>
              🔄 ส่วน: วัฏจักรสายงาน
            </div>
            <p style={{fontSize:11,color:"#5A5A5A",lineHeight:1.5,margin:0}}>
              คำถามต่อไปนี้ช่วยบอกว่าสายงานของคุณอยู่ช่วงไหน —
              <strong> เฉพาะกลุ่ม / กำลังมา / ทั่วไป / กำลังหายไป</strong>
            </p>
          </div>
        )}

        <div style={{background:"#fff",borderRadius:16,padding:"24px 22px 20px",
          boxShadow:"0 2px 20px rgba(0,0,0,0.06)"}}>
          <div style={{display:"inline-block",fontSize:9.5,fontWeight:700,color:"#fff",
            background:q.sectionColor,padding:"3px 10px",borderRadius:20,marginBottom:10,
            fontFamily:"'Trebuchet MS',sans-serif"}}>
            {sec?.icon} {q.lifecycle?"วัฏจักรสายงาน":sec?.shortLabel}
          </div>
          <div style={{fontSize:10,color:C.muted,marginBottom:5,fontFamily:"'Trebuchet MS',sans-serif"}}>
            คำถามที่ {cur+1}
          </div>
          <p style={{fontSize:15,lineHeight:1.65,color:C.ink,margin:"0 0 18px",
            fontFamily:"Georgia,serif"}}>{q.text}</p>
          <div style={{display:"flex",flexDirection:"column",gap:8}}>
            {q.options.map((opt,i)=>{
              const on=sel===opt.score;
              return(
                <button key={i} onClick={()=>pick(opt.score)}
                  style={{display:"flex",alignItems:"center",gap:11,padding:"11px 13px",
                    border:`1.5px solid ${on?q.sectionColor:C.line}`,
                    borderRadius:10,cursor:"pointer",background:on?q.sectionColor:"#fff",
                    color:on?"#fff":C.ink,transition:"all 0.18s",textAlign:"left",
                    transform:on?"scale(0.98)":"scale(1)"}}>
                  <span style={{minWidth:24,height:24,borderRadius:"50%",display:"flex",
                    alignItems:"center",justifyContent:"center",fontSize:10,fontWeight:700,
                    background:on?"rgba(255,255,255,0.22)":C.line,
                    color:on?"#fff":C.muted,flexShrink:0,
                    fontFamily:"'Trebuchet MS',sans-serif"}}>
                    {String.fromCharCode(65+i)}
                  </span>
                  <span style={{fontSize:13.5,lineHeight:1.45}}>{opt.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div style={{display:"flex",gap:5,justifyContent:"center",marginTop:16}}>
          {ALL_Q.map((_,i)=>(
            <div key={i} style={{width:i===cur?14:5,height:5,borderRadius:3,
              background:i<cur?C.teal:i===cur?q.sectionColor:C.line,transition:"all 0.3s"}}/>
          ))}
        </div>
      </div>
      </div>
    );
  }

  /* ── RESULT ───────────────────────────────────────────────────────────── */
  return (
    <div style={st.root}>
    <div style={{maxWidth:480,margin:"0 auto"}}>

      {/* Hero score */}
      <div style={{background:C.navy,borderRadius:16,padding:"30px 24px 26px",
        textAlign:"center",marginBottom:12}}>
        <div style={{fontSize:9.5,fontWeight:700,letterSpacing:"0.15em",
          color:"rgba(255,255,255,0.5)",textTransform:"uppercase",
          fontFamily:"'Trebuchet MS',sans-serif",marginBottom:3}}>
          มูลค่าตลาดของคุณ
        </div>
        <div style={{fontSize:64,fontFamily:"Georgia,serif",fontWeight:700,
          color:"#fff",lineHeight:1,margin:"0 0 2px"}}>{tot}</div>
        <div style={{fontSize:11,color:"rgba(255,255,255,0.5)",marginBottom:10}}>คะแนนรวม / 100</div>
        <div style={{display:"flex",justifyContent:"center",gap:16,fontSize:11,
          color:"rgba(255,255,255,0.65)",fontFamily:"'Trebuchet MS',sans-serif"}}>
          <span style={{color:C.navy==="#1A3A5C"?"#CADCFC":C.navy}}>⚙️ ทักษะ {sk}</span>
          <span style={{color:"#7ECECA"}}>🤝 คอนเนคชั่น {hu}</span>
          <span style={{color:"#F0C96A"}}>📈 สายงาน {ind}</span>
        </div>
      </div>

      <div style={{display:"flex",flexDirection:"column",gap:12}}>

        {/* Chess piece card */}
        <div style={{...st.rCard,borderTop:`4px solid ${chess.color}`}}>
          <div style={{textAlign:"center",padding:"8px 0 4px"}}>
            <div style={{fontSize:64,lineHeight:1,marginBottom:6,color:chess.color}}>
              {chess.piece}
            </div>
            <div style={{fontSize:11,fontWeight:700,color:C.muted,letterSpacing:"0.1em",
              textTransform:"uppercase",fontFamily:"'Trebuchet MS',sans-serif",marginBottom:4}}>
              คุณคือ
            </div>
            <div style={{fontSize:26,fontWeight:700,color:chess.color,
              fontFamily:"Georgia,serif",marginBottom:4}}>
              {chess.name}
            </div>
            <div style={{display:"inline-block",background:`${chess.color}15`,
              border:`1px solid ${chess.color}30`,borderRadius:20,
              padding:"3px 12px",fontSize:11,fontWeight:700,color:chess.color,
              fontFamily:"'Trebuchet MS',sans-serif",marginBottom:14}}>
              {chess.title}
            </div>
            <p style={{fontSize:13.5,color:"#3D3D3D",lineHeight:1.7,
              margin:"0 0 14px",textAlign:"left"}}>
              {chess.desc}
            </p>
            <div style={{height:1,background:C.line,margin:"0 0 12px"}}/>
            <div style={{textAlign:"left",background:`${chess.color}08`,
              borderRadius:10,padding:"12px 14px",border:`1px solid ${chess.color}20`}}>
              <div style={{fontSize:10,fontWeight:700,color:chess.color,
                textTransform:"uppercase",letterSpacing:"0.08em",
                fontFamily:"'Trebuchet MS',sans-serif",marginBottom:5}}>
                สิ่งที่ควรทำต่อ
              </div>
              <p style={{fontSize:13,color:C.ink,lineHeight:1.65,margin:0}}>{chess.action}</p>
            </div>
          </div>
        </div>

        {/* All chess pieces reference — driven directly from CHESS_PIECES */}
        <div style={st.rCard}>
          <div style={st.rTitle}>♟ ระดับหมากรุกในตลาดแรงงาน</div>
          <div style={{display:"flex",flexDirection:"column",gap:6}}>
            {Object.entries(CHESS_PIECES).map(([key, item])=>{
              const isMe = key === chess.key;
              return(
                <div key={key} style={{display:"flex",alignItems:"center",gap:10,
                  padding:"8px 10px",borderRadius:8,
                  background:isMe?`${item.color}12`:"transparent",
                  border:isMe?`1.5px solid ${item.color}40`:`1px solid ${C.line}`,
                  transition:"all 0.2s"}}>
                  <span style={{fontSize:20,color:item.color,minWidth:26,textAlign:"center"}}>
                    {item.piece}
                  </span>
                  <div style={{flex:1}}>
                    <div style={{fontSize:12,fontWeight:700,color:item.color,
                      fontFamily:"'Trebuchet MS',sans-serif",display:"flex",alignItems:"center",gap:6,flexWrap:"wrap"}}>
                      {item.name}
                      {isMe&&(
                        <span style={{fontSize:9,background:item.color,color:"#fff",
                          borderRadius:10,padding:"1px 7px",
                          fontFamily:"'Trebuchet MS',sans-serif",fontWeight:700}}>
                          ◀ คุณอยู่ที่นี่
                        </span>
                      )}
                    </div>
                    <div style={{fontSize:10.5,color:C.muted}}>{item.title}</div>
                  </div>
                  {/* mini tier hint */}
                  {isMe&&(
                    <div style={{fontSize:9,color:item.color,fontFamily:"'Trebuchet MS',sans-serif",
                      fontWeight:700,background:`${item.color}10`,borderRadius:6,
                      padding:"2px 6px",whiteSpace:"nowrap"}}>
                      {chess.profile}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          {/* Legend */}
          <div style={{display:"flex",gap:12,marginTop:12,paddingTop:10,
            borderTop:`1px solid ${C.line}`,justifyContent:"center"}}>
            {[["H","High ≥65",C.navy],["M","Mid 40–64",C.teal],["L","Low <40",C.muted]].map(([t,l,col])=>(
              <div key={t} style={{display:"flex",alignItems:"center",gap:4,fontSize:10,color:col}}>
                <span style={{fontWeight:700,background:`${col}18`,border:`1px solid ${col}30`,
                  borderRadius:4,padding:"1px 5px",fontFamily:"'Trebuchet MS',sans-serif"}}>{t}</span>
                <span style={{color:C.muted}}>{l}</span>
              </div>
            ))}
          </div>
          <p style={{fontSize:10,color:C.muted,textAlign:"center",margin:"6px 0 0",fontStyle:"italic"}}>
            Profile ของคุณ: ทักษะ-คอนเนคชั่น-สายงาน = {chess.profile}
          </p>
        </div>

        {/* Score breakdown */}
        <div style={st.rCard}>
          <div style={st.rTitle}>📊 คะแนนแยกรายด้าน</div>
          <Bar label="⚙️  คุณค่าทักษะ"        score={sk}  color={C.navy}/>
          <Bar label="🤝  คุณค่าคอนเนคชั่น"  score={hu}  color={C.teal}/>
          <Bar label="📈  คุณค่าสายงาน"       score={ind} color={C.gold}/>
          <div style={{height:1,background:C.line,margin:"12px 0"}}/>
          <div style={{display:"flex",gap:9}}>
            {[
              {tag:"✅ จุดแข็ง",dim:strongest,col:strongest.key==="skill"?C.navy:strongest.key==="human"?C.teal:C.gold},
              {tag:"⚡ ต้องพัฒนา",dim:weakest,col:C.red},
            ].map(({tag,dim,col},i)=>(
              <div key={i} style={{flex:1,background:`${col}10`,border:`1px solid ${col}25`,
                borderRadius:8,padding:"9px 11px"}}>
                <div style={{fontSize:9,fontWeight:700,color:C.muted,marginBottom:2}}>{tag}</div>
                <div style={{fontSize:12,fontWeight:700,color:col,
                  fontFamily:"'Trebuchet MS',sans-serif"}}>
                  {dim.label} ({dim.val}/100)
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Cube viz */}
        <div style={st.rCard}>
          <div style={st.rTitle}>📦 กล่องมูลค่าของคุณ</div>
          <IsoCube sk={sk} hu={hu} ind={ind} size={280}/>
          <p style={{fontSize:10.5,color:C.muted,textAlign:"center",marginTop:4,
            fontStyle:"italic"}}>
            ยิ่งกล่องใหญ่ = เงินเดือนที่คาดหวังได้สูงกว่า
          </p>
        </div>

        {/* Lifecycle */}
        {lcInfo&&(
          <div style={{...st.rCard,borderLeft:`4px solid ${lcInfo.color}`}}>
            <div style={{...st.rTitle,color:lcInfo.color}}>🔄 วัฏจักรสายงานของคุณ</div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:6,marginBottom:12}}>
              {Object.entries(LC).map(([key,info])=>{
                const active=lc===key;
                return(
                  <div key={key} style={{border:`1.5px solid ${active?info.color:info.color+"28"}`,
                    borderRadius:9,padding:"8px 5px",textAlign:"center",
                    background:active?info.color:`${info.color}0E`,
                    transform:active?"scale(1.04)":"scale(1)",transition:"all 0.3s"}}>
                    <div style={{fontSize:14,marginBottom:2}}>{info.emoji}</div>
                    <div style={{fontSize:9,fontWeight:700,lineHeight:1.3,
                      color:active?"#fff":info.color,
                      fontFamily:"'Trebuchet MS',sans-serif"}}>{info.badge}</div>
                  </div>
                );
              })}
            </div>
            <div style={{background:`${lcInfo.color}10`,border:`1px solid ${lcInfo.color}25`,
              borderRadius:10,padding:"13px 14px"}}>
              <div style={{fontSize:13,fontWeight:700,color:lcInfo.color,
                fontFamily:"'Trebuchet MS',sans-serif",marginBottom:5}}>
                {lcInfo.emoji} {lcInfo.label}
              </div>
              <p style={{fontSize:12.5,color:C.ink,lineHeight:1.65,margin:"0 0 9px"}}>{lcInfo.desc}</p>
              <div style={{height:1,background:`${lcInfo.color}25`,margin:"8px 0"}}/>
              <div style={{fontSize:9.5,fontWeight:700,color:C.muted,textTransform:"uppercase",
                letterSpacing:"0.08em",fontFamily:"'Trebuchet MS',sans-serif",marginBottom:4}}>
                สิ่งที่ควรทำต่อ
              </div>
              <p style={{fontSize:12.5,color:"#3D3D3D",lineHeight:1.65,margin:0}}>{lcInfo.action}</p>
            </div>
          </div>
        )}

        {/* Action */}
        <div style={{...st.rCard,borderLeft:`4px solid ${C.red}`}}>
          <div style={{...st.rTitle,color:C.red}}>⚡ จุดที่ต้องลงทุนก่อน</div>
          <div style={{fontSize:12.5,fontWeight:700,color:C.ink,marginBottom:7}}>
            {weakest.label} — คะแนนต่ำที่สุด ({weakest.val}/100)
          </div>
          <p style={{fontSize:13,color:"#3D3D3D",lineHeight:1.65,margin:0}}>{weakestAdvice}</p>
        </div>

        {/* Quote */}
        <div style={{background:C.bg,borderRadius:12,padding:"16px 18px",
          borderLeft:`4px solid ${C.navy}`}}>
          <p style={{fontSize:13,lineHeight:1.7,color:C.ink,fontFamily:"Georgia,serif",
            fontStyle:"italic",margin:"0 0 7px"}}>
            "ปัจจัยที่ส่งผลต่อมูลค่าตลาดมากที่สุดคือ <strong>คุณค่าของสายงาน</strong> — เลือกอุตสาหกรรมที่กำลังเติบโตให้ถูกตั้งแต่ต้น"
          </p>
          <div style={{fontSize:10.5,color:C.muted}}>— คิตาโนะ ยุยหงะ · วิธีคิดของคนค่าตัวแพง</div>
        </div>

        {/* Share / Retake buttons */}
        <canvas ref={shareRef} width={460} height={470}
          style={{display:"none"}}/>

        <button style={{...st.shareBtn}} onClick={download}>
          📥 บันทึกผลลัพธ์เป็นรูปภาพ
        </button>
        <button style={st.retakeBtn}
          onClick={()=>{setStep("intro");setCur(0);setAns({});setSel(null);}}>
          ทำใหม่อีกครั้ง
        </button>
      </div>
    </div>
    </div>
  );
}

const st = {
  root:{minHeight:"100vh",background:C.bg,fontFamily:"Calibri,'Segoe UI',sans-serif",
    color:C.ink,padding:"22px 15px 52px",boxSizing:"border-box"},
  badge:{display:"flex",alignItems:"center",gap:7,background:"#fff",
    border:`1px solid ${C.line}`,borderRadius:30,padding:"6px 14px",
    fontSize:11.5,color:"#3D3D3D",marginBottom:14,width:"fit-content",
    boxShadow:"0 1px 6px rgba(0,0,0,0.05)"},
  hero:{background:C.navy,borderRadius:16,padding:"28px 26px 24px",marginBottom:13},
  eyebrow:{fontSize:9.5,fontWeight:700,letterSpacing:"0.15em",
    color:"rgba(255,255,255,0.5)",textTransform:"uppercase",
    fontFamily:"'Trebuchet MS',sans-serif",marginBottom:7},
  h1:{fontSize:32,fontFamily:"Georgia,serif",fontWeight:700,lineHeight:1.2,
    color:"#fff",margin:"0 0 11px"},
  card:{background:"#fff",borderRadius:14,padding:"18px 20px",marginBottom:13,
    boxShadow:"0 2px 16px rgba(0,0,0,0.05)"},
  cardTitle:{fontSize:12,fontWeight:700,color:C.ink,
    fontFamily:"'Trebuchet MS',sans-serif",marginBottom:9},
  p:{fontSize:13,color:"#3D3D3D",lineHeight:1.65,margin:"0 0 9px"},
  formula:{display:"flex",alignItems:"center",justifyContent:"space-around",
    background:C.bg,borderRadius:10,padding:"13px 6px",marginTop:11},
  smallHeader:{fontSize:10.5,fontWeight:700,color:C.muted,letterSpacing:"0.1em",
    textTransform:"uppercase",fontFamily:"'Trebuchet MS',sans-serif",marginBottom:9},
  secRow:(col)=>({display:"flex",gap:11,alignItems:"flex-start",background:"#fff",
    borderRadius:12,padding:"13px 15px",marginBottom:8,borderLeft:`3px solid ${col}`,
    boxShadow:"0 1px 8px rgba(0,0,0,0.04)"}),
  secIcon:(col)=>({fontSize:18,minWidth:30,textAlign:"center",background:`${col}12`,
    borderRadius:7,padding:"5px 0",lineHeight:1}),
  startBtn:{width:"100%",padding:"14px",background:C.navy,color:"#fff",border:"none",
    borderRadius:12,fontSize:15,fontWeight:700,fontFamily:"'Trebuchet MS',sans-serif",
    cursor:"pointer",letterSpacing:"0.02em",boxShadow:`0 4px 20px ${C.navy}40`},
  rCard:{background:"#fff",borderRadius:14,padding:"18px 18px 15px",
    boxShadow:"0 2px 16px rgba(0,0,0,0.05)"},
  rTitle:{fontSize:12,fontWeight:700,color:C.ink,fontFamily:"'Trebuchet MS',sans-serif",
    margin:"0 0 14px",letterSpacing:"0.03em"},
  shareBtn:{width:"100%",padding:"14px",background:C.navy,color:"#fff",
    border:"none",borderRadius:12,fontSize:14,fontWeight:700,
    fontFamily:"'Trebuchet MS',sans-serif",cursor:"pointer",
    boxShadow:`0 3px 14px ${C.navy}35`},
  retakeBtn:{width:"100%",padding:"12px",background:"transparent",
    border:`1.5px solid ${C.navy}`,color:C.navy,borderRadius:12,
    fontSize:13,fontWeight:700,fontFamily:"'Trebuchet MS',sans-serif",cursor:"pointer"},
};
