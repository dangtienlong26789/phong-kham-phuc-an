// Lời nói thường ngày của mẹ → bài đúng ý, và khung cảnh báo khi từ khóa có dấu hiệu nguy hiểm.
// Mẫu so trên chữ thường, không dấu. Mục đứng trước được ưu tiên hiển thị trước.
import {normalizeText} from './knowledge-core.mjs?v=32';
const bv=id=>'./bai-viet/'+id+'.html';
const w=s=>new RegExp('(?:^| )(?:'+s+')(?= |$)');
// Gõ sai hoặc viết theo giọng địa phương → chữ thường dùng. So trên chữ thường, giữ dấu.
const TYPOS=[
 ['ra máo|ra mao|raumau|ramau','ra máu'],['nhứt đầu|nhut dau|nhức đâu','nhức đầu'],['sản giựt|sãn giật|san giut','sản giật'],['co giựt|co dựt|co giut','co giật'],
 ['xổ mũi|xỗ mũi|xo mui','sổ mũi'],['nghẹc mũi|nghec mui|ngạt mũi|ngat mui','nghẹt mũi'],['chuột rúc|chuot ruc','chuột rút'],['chọt ối|chot oi','chọc ối'],
 ['khamthai|khámthai','khám thai'],['thai mấy(?= (?:ít|yếu|giảm|không))','thai máy'],
 // “đau đầu ti” là đau núm vú. Gõ không dấu “dau dau ti” có thể là đau đầu nên giữ nguyên cảnh báo.
 ['đau đầu (?:ti|vú|núm vú)|dau dau vu','đau núm vú']
].map(([from,to])=>[new RegExp('(^|\\s)(?:'+from+')(?=\\s|$|[,.?!])','g'),'$1'+to]);
export const canonical=query=>TYPOS.reduce((s,[from,to])=>s.replace(from,to),String(query??'').toLowerCase().normalize('NFC').replace(/\s+/g,' ').trim());
const POST=w('sau sinh|sau de|hau san|moi sinh|sinh xong|de xong|sinh mo xong'),MENO=w('man kinh');
const BABY=w('tre so sinh|so sinh|em be|be|tre|con|chau');
// Bé trong bụng ít cử động: "bé ít đạp", "con không đạp", "thai máy yếu"…
const MOVE='dap|may|cu dong|dong day|quay dap|nguy nguay|truon';
const LESS='it|khong|chua|giam|mat|yeu|ngung|dung|bot|khong thay|it thay|khong con';
const LOWMOVE_RE=w('(?:'+LESS+') (?:thay )?(?:thai |be |con )?(?:'+MOVE+')|(?:'+MOVE+') (?:'+LESS+')|(?:'+LESS+') (?:hon )?(?:thai may|cu dong thai)|(?:thai|be|con) (?:im|nam im)');
// Bỏ dấu thì "máy" trùng "mấy", "đạp" trùng "đáp": nếu mẹ gõ có dấu thì xét đúng chữ có dấu.
const notMoving=(q,raw)=>{
 if(!LOWMOVE_RE.test(q)||w('may bay|may hut|may tho|may do|may sieu am|dap ung|may ngay|may thang|may tuan|may gio').test(q))return false;
 const s=String(raw??q).toLowerCase().normalize('NFC');
 return !(/mấy|đáp|đắp|dừng mấy|dùng/.test(s)&&!/máy|đạp|cử động|động đậy|im|trườn/.test(s));
};
const hasAccent=s=>/[^\u0000-\u007f]/.test(s);
// Mẹ bị ngã, va đập bụng (không tính "bé bị ngã", "ngã ba").
const FALL=w('bi nga|te nga|bi te|vap nga|truot chan|truot nga|nga xe|nga cau thang|nga ngoi|te ngoi|nga dap|nga nhe|nga manh|nga sap|va dap|va bung|va vao bung|dap bung|dap vao bung|dung bung|dung vao bung|tai nan|bi xo|bi danh|chong danh|bong rau|bong nhau|rau bong|nhau bong');
const fell=(q,raw)=>{
 const s=String(raw??q).toLowerCase().normalize('NFC');
 if(w('nga ba|nga tu').test(q)||w('(?:be|tre|con) (?:moi sinh |so sinh )?(?:bi )?(?:te |nga)').test(q))return false;
 if(hasAccent(s)&&/(?:^|\s)(?:ngã|té)(?=\s|$)/.test(s))return true;
 return FALL.test(q)&&!/ngả|ngà|tê|đáp|đắp/.test(s);
};
// Mẹ bị ngứa da (bỏ dấu thì "ngứa" trùng "ngừa", "ngửa"); không tính ngứa vùng kín, mắt, mũi, họng, vết mổ, hoặc bé bị ngứa.
const itchy=(q,raw)=>{
 const s=String(raw??q).toLowerCase().normalize('NFC');
 if(!w('ngua').test(q)||(/ngừa|ngửa/.test(s)&&!/ngứa/.test(s)))return false;
 if(!/ngứa/.test(s)&&w('nam ngua|phong ngua|ngua thai|chich ngua|tiem ngua|ngan ngua|thuoc ngua thai').test(q))return false;
 if(w('vung kin|am dao|am ho|phu khoa|khi hu|huyet trang|hau mon|co be|mat bi ngua|ngua mat|ngua mui|ngua hong|ngua co hong|ngua tai|ngua rang|ngua dau|da dau|num vu|dau vu|ngua vu|vet mo|vet khau|seo').test(q))return false;
 return !w('so sinh|(?:be|tre|con|chau)(?: nha| cua)?(?: em| toi| minh)?(?: hay)?(?: bi)? (?:ngua|noi man|noi me day)').test(q);
};
// "bé 2 tuần sốt" là bé đã sinh; "tuần" chỉ là tuần thai khi câu không nói đến bé.
const CARRY=w('bau|mang thai|co thai|thai ky|thai phu|ba bau|co bau|thai');
const inBelly=q=>CARRY.test(q)||(w('tuan').test(q)&&!BABY.test(q));
// Mẹ (không phải bé) bị vàng da, vàng mắt.
const motherYellow=(q,raw)=>{
 const s=String(raw??q).toLowerCase().normalize('NFC');
 if(!w('vang da|vang mat|(?:da|mat) (?:bi |hoi )?vang').test(q)||(hasAccent(s)&&!/vàng (?:da|mắt)|(?:da|mắt) (?:bị |hơi )?vàng/.test(s)))return false;
 if(w('so sinh|(?:be|tre|con|chau)(?: nha| cua)?(?: em| toi| minh)?(?: hay)?(?: bi)?(?: hoi)? vang').test(q))return false;
 return inBelly(q)||itchy(q,raw)||w('san phu|me (?:bau |moi sinh |sau sinh |moi de |sau de )?(?:bi |thay |hay )?(?:hoi )?vang').test(q);
};
const BLEED=w('ra mau|ra huyet|chay mau|mau am dao|xuat huyet am dao|bang huyet|ra it mau|ra chut mau|mau bao|mau hong|mau nau|dich nau|dich hong');
const BLEEDNOT=w('rang|loi|mui|num vu|hau mon|ron|mau cam|tri');
const WATER=w('ri oi|ro oi|vo oi|ri nuoc|ra nuoc|chay nuoc oi|ra nuoc oi|nuoc oi ra|ri nuoc oi|ro nuoc oi|be oi|ra nuoc am dao|quan lot (?:bi |hay )?uot|uot (?:het )?quan|nuoc chay ra|chay nuoc (?:am dao|vung kin)');
const PAIN=w('dau bung|dau quan|dau bung duoi|con go|go cung bung|go bung|cung bung|go tu cung|dau de');
// Bụng cứng và hỏi dấu hiệu sắp sinh; bụng bé hoặc bụng sau sinh thì không tính.
const TIGHT=w('bung (?:bi |hay |cang |go )?cung|cang cung bung|bung cang cung');
const LABORSIGN=q=>w('sap de|sap sinh').test(q)&&w('dau hieu|trieu chung|bieu hien').test(q);
const HEAD=w('dau dau|nhuc dau|nhin mo|mo mat|phu mat|phu tay|sung mat|huyet ap cao|cao huyet ap|tang huyet ap|tien san giat|tien san chat');
// Đốm sáng trước mắt, đau thượng vị; “đốm sáng” trên siêu âm của thai thì không tính.
const PREEC=q=>w('dom sang|chop sang|thuong vi').test(q)&&!w('sieu am|tim|tam that|ruot|thai nhi|than').test(q);
const NOFOOD=w('non het|non ra het|(?:an|uong) (?:gi|vao) (?:cung|la) non');
// Một bên chân sưng, đau, nóng, đỏ: nghĩ đến huyết khối.
const LEG_SIGN='(?:(?:bi|hay|va|dau|sung|phu|nong|do|to) )*(?:sung|phu|nong do)';
const LEG=w('(?:sung|phu)(?: dau| to| nong| do)* (?:o )?(?:mot|1) (?:ben )?(?:chan|bap chan)|(?:mot|1) (?:ben )?(?:chan|bap chan) '+LEG_SIGN+'|(?:chan|bap chan) '+LEG_SIGN+'(?: dau| to| nong| do)* (?:mot|1) ben|(?:sung|phu)(?: dau)? (?:bap )?chan (?:mot|1) ben|(?:sung|phu)(?: dau)? (?:bap )?chan (?:trai|phai)|(?:bap )?chan (?:trai|phai) '+LEG_SIGN+'|bap chan '+LEG_SIGN+'|(?:sung|phu)(?: dau)? bap chan');
// “phù chân phải làm sao” là hỏi cách xử trí, không phải chân bên phải.
const oneLeg=q=>LEG.test(q.replace(/chan phai (?!(?:bi|va|dau|nong|do|to|sung|phu)(?: |$))/,'chan '))&&!w('hai chan|2 chan|hai ben|2 ben').test(q)&&!(BABY.test(q)&&!inBelly(q));
// Sản dịch hôi. Bỏ dấu thì “hôi” trùng “hơi”, “hỏi”: gõ có dấu thì phải đúng chữ “hôi”.
const foulLochia=(q,raw)=>(w('san dich').test(q)||(POST.test(q)&&w('dich|khi hu').test(q)))&&w('mui hoi|hoi tanh|hoi thoi|mui thoi|mui la|co mui kho chiu|san dich (?:bi |ra |rat )?hoi|dich hoi').test(q)
 &&(!hasAccent(raw)||/hôi|thối|mùi lạ|mùi khó chịu/.test(raw))&&!w('khong (?:co )?(?:mui )?hoi').test(q);
const FEVER=w('sot|non ra mau|non nhieu|khong giu duoc nuoc|non lien tuc|non khong ngung');
const CHEST=w('kho tho|hut hoi|dau nguc|tuc nguc|ngat|ngat xiu|xiu|co giat|bat tinh');
// "Phân bé mềm nhũn", "rốn mềm nhũn" không phải bé mềm nhũn.
const LIMPNOT=w('(?:phan|ron|thop|bung)(?: [a-z]+){0,3} mem nhun');
const BABYSICK=w('sot|bo bu|khong bu|khong chiu bu|bu kem|bu yeu|tim tai|tim moi|tim nguoi|co giat|kho tho|ngung tho|tho nhanh|tho rit|lo do|lu du|li bi|ngu li bi|kho danh thuc|mem nhun|ha than nhiet|lanh nguoi|vang da|non (?:ra )?(?:dich |mat |nuoc )?(?:mau )?(?:xanh|mat)');
const SELF_ACCENT=/tự tử|tự sát|tự hại|muốn chết|không muốn sống|chết đi|làm hại (?:mình|bản thân|bé|con|em bé)/;
const SELF=w('tu sat|muon chet|khong muon song|lam hai ban than|lam hai con|lam hai be|tu lam hai');

// Bỏ dấu thì “cơn” trùng “con”: bỏ các cụm “từng cơn”, “cơn gò”, “cơn đau” trước khi xét câu có nói đến bé không.
const babyOut=q=>{
 const s=q.replace(/(?:^| )(?:(?:tung|moi|nhieu|may) con|con (?:go|dau|ho))(?= |$)/g,' ');
 return BABY.test(s)&&!inBelly(q)&&!w('trong bung|cho con bu|cho be bu').test(q);
};
// Hỏi giá thì đưa thẳng tới trang có giá. "gia" không dấu còn nằm trong "gia đình", "đánh giá" nên chỉ nhận ở đầu hoặc cuối câu.
const PRICE=q=>w('bao nhieu tien|gia bao nhieu|chi phi|bang gia|bao gia|het bao nhieu|gia tien|bao nhieu mot lan').test(q)||/^gia (?!dinh|tang)|(?<!danh|quoc) gia$/.test(q);
const GYNTEST=w('soi co tu cung|hpv|pap|thinprep|soi dich|dich am dao|kham phu khoa|benh xa hoi|benh lay|pcr');
const INTENTS=[
 [w('thalassemia|thalassaemia|thalass|tan mau bam sinh|thieu mau di truyen|mang gen tan mau'),['tan-mau-bam-sinh-thalassemia-thai-ky','./dich-vu/sang-loc-truoc-sinh.html']],
 [w('polyp|polip|polyp co tu cung|polyp (?:buong|long) tu cung'),['polyp-co-tu-cung-va-buong-tu-cung']],
 [w('(?:mang thai|co thai|sinh con|bau|co bau)(?: con)? (?:o |sau |tren |ngoai )?(?:tuoi )?(?:35|36|37|38|39|4[0-5])(?: tuoi)?|me (?:bau )?lon tuoi|(?:35|40) tuoi (?:mang thai|co thai|sinh con|co bau)'),['mang-thai-sau-35-tuoi','tuoi-va-kha-nang-sinh-san']],
 [q=>!BABY.test(q)&&w('beo phi|thua can|(?:me )?bau beo').test(q),['thua-can-beo-phi-khi-mang-thai','tang-can-khi-mang-thai']],
 [q=>PRICE(q)&&GYNTEST.test(q),['./dich-vu/kham-phu-khoa.html','./phong-kham-phuc-an.html#bang-gia']],
 [q=>PRICE(q)&&w('sieu am|4d|5d|canh trung|nang noan|monitoring|monitor').test(q),['./phong-kham-phuc-an.html#bang-gia','./dich-vu/sieu-am-san-phu-khoa.html']],
 [q=>PRICE(q)&&w('duong huyet|tieu duong|dai thao duong|uong duong|dung nap').test(q),['./dich-vu/nghiem-phap-duong-huyet.html','./phong-kham-phuc-an.html#bang-gia']],
 [q=>PRICE(q)&&w('hiem muon|vo sinh|kich trung').test(q),['./dich-vu/tu-van-hiem-muon.html','./phong-kham-phuc-an.html#bang-gia']],
 [w('double test|triple test|double|triple|dup test|xet nghiem down|sang loc down|combined test|papp a'),['./dich-vu/sang-loc-truoc-sinh.html','nipt']],
 [w('lo tuyen|viem lo tuyen|dot co tu cung|dot lo tuyen'),['viem-lo-tuyen-co-tu-cung','./dich-vu/kham-phu-khoa.html']],
 [(q,raw)=>w('sui mao ga|mun coc sinh duc|chlamydia|benh lau|lau cau|vi khuan lau|benh xa hoi|std|sti|(?:benh )?lay (?:truyen )?qua (?:duong )?tinh duc').test(q)||/(?:^|\s)lậu(?=\s|$)/i.test(String(raw??'').normalize('NFC')),['benh-lay-qua-duong-tinh-duc','./dich-vu/kham-phu-khoa.html']],
 [w('thinprep|pap smear|xet nghiem pap'),['tam-soat-ung-thu-co-tu-cung','./dich-vu/kham-phu-khoa.html']],
 [w('kham (?:may|bao nhieu) lan|kham thai (?:may|bao nhieu) lan|lich kham thai'),['./index.html#lich-kham','./dich-vu/kham-va-theo-doi-thai.html']],
 [w('kham thai o dau|phong kham thai|kham thai o ha dong|kham thai ha dong'),['./dich-vu/kham-va-theo-doi-thai.html','./phong-kham-phuc-an.html']],
 [w('kham (?:thu 7|thu bay|chu nhat|buoi toi|cuoi tuan|ngoai gio)|(?:thu 7|thu bay|chu nhat|cuoi tuan) co kham|mo cua chu nhat'),['./phong-kham-phuc-an.html#thong-tin','./phong-kham-phuc-an.html#dat-lich']],
 [w('kham (?:lai )?sau sinh|kham hau san|tai kham sau sinh|tai kham sau mo'),['./dich-vu/cham-soc-sau-sinh.html','cham-soc-sau-sinh-thuong','cham-soc-sau-sinh-mo']],
 [w('truoc cuoi|tien hon nhan|kham truoc khi cuoi|kham suc khoe sinh san'),['kham-tien-hon-nhan','./dich-vu/tu-van-truoc-mang-thai.html']],
 [w('iui|bom tinh trung'),['bom-tinh-trung-iui','./dich-vu/tu-van-hiem-muon.html']],
 [w('kich trung|kich thich trung|kich thich buong trung|kich rung trung'),['kich-thich-rung-trung-theo-doi-nang','./dich-vu/tu-van-hiem-muon.html','hoi-chung-qua-kich-buong-trung']],
 [w('chay monitor|chay monitoring|monitoring|monitor|do tim thai'),['theo-doi-tim-thai-ctg-chuyen-da','./phong-kham-phuc-an.html#bang-gia']],
 [q=>!BABY.test(q.replace(/^(?:be|con) (?=\d+ tuan nang)/,''))&&w('thai (?:nhi )?\\d{1,2} tuan (?:thi )?(?:nang|can nang)[a-z ]*|can nang thai nhi|thai nhi nang[a-z ]*|bang can nang thai').test(q),['./bach-phan-vi.html','hieu-sieu-am','sai-so-can-nang-thai']],
 [w('mo lay thai lan (?:2|hai|3|ba)|mo de lan (?:hai|3|ba)|mo lan (?:hai|3|ba)'),['mang-thai-lai-sau-mo-lay-thai','sinh-thuong-sau-mo-lay-thai-vbac']],
 [(q,raw)=>fell(q,raw)||w('bao luc').test(q),['nga-va-dap-bung-khi-mang-thai']],
 [oneLeg,['huyet-khoi-thai-ky','phu-chan-cuoi-thai-ky']],
 [foulLochia,['san-dich-sau-sinh','sot-sau-sinh']],
 [q=>w('co kinh lai|kinh tro lai|co kinh tro lai|bao lau (?:thi )?co kinh|kinh nguyet tro lai').test(q),['kinh-nguyet-tro-lai-sau-sinh']],
 [(q,raw)=>babyOut(q)&&w('nac').test(q)&&!notMoving(q,raw),['non-tro-so-sinh']],
 [q=>babyOut(q)&&w('(?:khong|chua) (?:di )?(?:i|ia|ngoai|dai tien)|tieu chay|di ngoai long|phan long|tao bon').test(q),['phan-tre-so-sinh']],
 [q=>babyOut(q)&&w('noi man|man do|noi ban|noi me day|rom say|mun sua|noi mun').test(q),['tam-va-cham-soc-da-so-sinh']],
 [q=>babyOut(q)&&BABYSICK.test(q)&&w('non').test(q),['dau-hieu-nguy-hiem-so-sinh','non-tro-so-sinh']],
 [q=>!babyOut(q)&&w('tieu chay|di ngoai long|phan long|di ngoai phan long|ngo doc|trung thuc').test(q),['ngo-doc-thuc-pham']],
 [w('(?:chua|khong) (?:co|thay|nghe|nghe thay|nghe duoc) tim thai'),['thu-thai-hai-vach','say-thai-thai-luu-lien-tiep']],
 [w('thai luu|luu thai|mat tim thai'),['say-thai-thai-luu-lien-tiep','mang-thai-lai-sau-say-thai','ra-mau']],
 [w('vo chong gan nhau|gan gui|chuyen vo chong|chuyen ay|gan chong'),['quan-he-khi-mang-thai-va-sau-sinh']],
 [q=>w('khang sinh').test(q)&&!w('cho bu|cho con bu|dang bu').test(q)&&!babyOut(q),['thuoc']],
 [w('lam rang|nha khoa|nha si|boc rang|kham rang'),['cham-soc-rang-mieng-khi-mang-thai']],
 [w('son tieu|son dai|tieu son|dai son|tieu khong tu chu'),['tieu-khong-tu-chu-o-phu-nu']],
 [(q,raw)=>w('den nach|tham nach|nach den|nach tham|nach bi den|nach bi tham').test(q)&&!/đến nách/.test(raw),['nam-da-sam-da-thai-ky']],
 [q=>w('(?:may|bao nhieu) tuan (?:thi |la )?(?:de|sinh)|tuan (?:thu )?may (?:thi |la )?(?:de|sinh)').test(q)&&!w('mo').test(q),['thai-qua-ngay-du-sinh','khi-nao-vao-vien-sinh']],
 [PREEC,['tien-san-giat','trao-nguoc-da-day']],
 [q=>NOFOOD.test(q)&&!babyOut(q),['nghen']],
 [notMoving,['thai-may','./dem-cu-dong-thai.html']],
 [q=>!babyOut(q)&&w('nac|nac cut|nac cuc').test(q)&&!w('sau sinh|me bi nac|(?:me )?bau bi nac').test(q),['be-nac-trong-bung','thai-may']],
 [q=>MENO.test(q)&&BLEED.test(q),['ra-mau-sau-man-kinh']],
 [q=>POST.test(q)&&BLEED.test(q),['san-dich-sau-sinh']],
 [q=>POST.test(q)&&w('sot').test(q)&&!w('be|tre').test(q),['sot-sau-sinh']],
 [q=>POST.test(q)&&HEAD.test(q),['dau-dau-tang-huyet-ap-sau-sinh']],
 [q=>POST.test(q)&&w('tao bon|benh tri|bi tri|tri').test(q),['tao-bon-tri-sau-sinh']],
 [q=>POST.test(q)&&w('kinh|co kinh|kinh nguyet').test(q),['kinh-nguyet-tro-lai-sau-sinh']],
 [q=>w('chay mau cam|chay mau mui|nghet mui|viem mui|tac mui').test(q)&&!babyOut(q),['nghet-mui-viem-mui-khi-mang-thai']],
 [(q,raw)=>alertFor(raw)===ALERTS.self,['tram-cam-sau-sinh']],
 [w('de mo lan 2|mo de lan 2|mo lan 2|sinh lan 2|co seo mo|vet mo cu'),['sinh-thuong-sau-mo-lay-thai-vbac','mang-thai-lai-sau-mo-lay-thai']],
 [w('kinh nguyet khong deu|kinh khong deu|roi loan kinh nguyet'),['cham-kinh-mat-kinh-que-thu-am-tinh','rong-kinh-ra-mau-bat-thuong','buong-trung-da-nang-va-hiem-muon']],
 [q=>w('tet').test(q)&&w('an|mon|banh chung').test(q),['an-tet-khi-mang-thai']],
 [w('phu khoa|kham phu khoa'),['./dich-vu/kham-phu-khoa.html','khi-hu-ngua-am-dao']],
 [/^(?:me |ba |co |dang )?(?:bau|mang thai|co thai|co bau|thai ky)$/,['./index.html#lich-kham','thu-thai-hai-vach','an-uong']],
 [w('dap nhieu|may nhieu|be dap|con dap|thai dap|thai may|cu dong thai'),['thai-may','./dem-cu-dong-thai.html']],
 [w('vo ke hoach|lo quan he'),['tranh-thai-khan-cap']],
 [w('dat vong|vong tranh thai|que cay|cay que'),['tranh-thai-dai-han']],
 [q=>BABY.test(q)&&!inBelly(q)&&!w('ho dau hong').test(q)&&w('ho|so mui').test(q)&&!w('ho hap|ho so|ho tro|ho ga|ho ham|thai').test(q),['tho-kho-khe-tho-nhanh-so-sinh']],
 [w('san dich|hau san ra mau'),['san-dich-sau-sinh']],
 [q=>!inBelly(q)&&(w('khoc dem|quay khoc|khoc da de|colic|rung lac (?:be|con|em be)').test(q)||BABY.test(q)&&w('khoc|quay dem|hay quay').test(q))&&!w('me (?:hay |cu )?(?:khoc|buon)|toi (?:hay |cu )?khoc|muon khoc').test(q)&&!w('sot|co giat|tim tai|tim moi|kho tho|bo bu|khong bu|lo do|li bi|non|vang da|lanh nguoi').test(q),['be-khoc-dem']],
 [w('trong nguoi buon|buon chan|tram cam|hay khoc|baby blues|stress|lo au'),['tram-cam-sau-sinh']],
 [w('chay mau chan rang|chay mau rang|dau rang|nho rang|tram rang|sau rang|cao rang|rang khon'),['cham-soc-rang-mieng-khi-mang-thai']],
 [q=>BLEED.test(q)&&!BLEEDNOT.test(q)&&!w('kinh|sau khoet chop|que cay|dat vong').test(q),['ra-mau','thai-ngoai-tu-cung']],
 [w('rong kinh|rong huyet|kinh keo dai|kinh nhieu'),['rong-kinh-ra-mau-bat-thuong']],
 [WATER,['ri-oi','vo-oi-non-pprom']],
 [w('dau bung kinh|thong kinh|dau kinh'),['dau-bung-kinh','lac-noi-mac-trong-co-tu-cung']],
 [w('dau de|chuyen da|sap sinh|sap de|dau hieu sinh|dau hieu de|khi nao di de|nut nhay|mau bao'),['khi-nao-vao-vien-sinh','phan-biet-be-truon-con-go']],
 [w('con go|go cung bung|go bung|cung bung|go tu cung|gan go|go nhieu|bung cung|bung cang cung|cang cung bung'),['phan-biet-be-truon-con-go','sinh-non']],
 [w('dau bung duoi|dau bung'),['dau-bung-lam-ram-khi-mang-thai','thai-ngoai-tu-cung','viem-tieu-khung']],
 [q=>w('cao huyet ap|huyet ap cao|tang huyet ap|huyet ap|tien san giat|tien san chat').test(q)&&!w('du phong|phong ngua|sang loc').test(q),['tien-san-giat','sang-loc-du-phong-tien-san-giat','dau-dau-tang-huyet-ap-sau-sinh']],
 [w('dau dau|nhuc dau|dau nua dau|nhin mo|mo mat'),['dau-dau-khi-mang-thai','tien-san-giat']],
 [q=>w('phu chan|sung chan|phu mat|phu tay|xuong mau|phu').test(q)&&!w('phu khoa|phu san|phu nu|thai phu|san phu|phu hop|phu thai|phu thuoc').test(q),['phu-chan-cuoi-thai-ky','tien-san-giat']],
 [w('sinh non|de non|doa sinh non'),['sinh-non','co-tu-cung-ngan']],
 // Bé sơ sinh
 [q=>BABY.test(q)&&!inBelly(q)&&w('bo bu|khong bu|khong chiu bu|bu kem|bu yeu|bu it|luoi bu|bu bao nhieu').test(q),['dau-hieu-nguy-hiem-so-sinh','be-bu-du']],
 [q=>BABY.test(q)&&!inBelly(q)&&w('sot|ha than nhiet|lanh nguoi').test(q),['sot-ha-than-nhiet-so-sinh','dau-hieu-nguy-hiem-so-sinh']],
 [q=>BABY.test(q)&&!inBelly(q)&&w('kho tho|tho nhanh|kho khe|tho rit|khut khit|nghet mui').test(q),['tho-kho-khe-tho-nhanh-so-sinh']],
 [q=>BABY.test(q)&&!inBelly(q)&&w('co giat|tim tai|tim moi|tim nguoi|lo do|li bi|ngu li bi|ngung tho|kho danh thuc|mem nhun').test(q)&&!LIMPNOT.test(q),['dau-hieu-nguy-hiem-so-sinh']],
 [(q,raw)=>motherYellow(q,raw)||w('gan nhiem mo|hellp|suy gan|viem gan e').test(q),['vang-da-khi-mang-thai','u-mat-thai-ky','viem-gan-b-thai-ky']],
 [(q,raw)=>w('vang da|vang mat').test(q)&&!motherYellow(q,raw),['vang-da-so-sinh']],[w('tro sua|oc sua|non tro|tro|oc'),['non-tro-so-sinh']],
 [w('ghen mat|ri mat|dau mat|do ghen'),['tre-so-sinh-nhieu-ri-mat']],[w('rung ron|cham soc ron|ve sinh ron|ron tre|ron be|ron uot'),['cham-soc-ron-tre-so-sinh']],
 [w('phan be|phan xanh|di ngoai phan|mau phan|phan su|hoa ca hoa cai'),['phan-tre-so-sinh']],[w('tam be|tam cho be|ham ta|ham|cham soc da be'),['tam-va-cham-soc-da-so-sinh']],
 // Sữa mẹ
 [w('mat sua|it sua|thieu sua|goi sua|kich sua|loi sua|sua ve cham'),['it-sua-me','vat-hut-sua-me']],
 [w('tac sua|tac tia sua|cuong sua|ap xe vu|viem vu|nut co ga|nut num vu|dau num vu|cang sua'),['cuong-sua-tac-tia-sua-viem-vu']],
 [w('hut sua|vat sua'),['vat-hut-sua-me','bao-quan-ra-dong-sua-me']],[w('tru sua|bao quan sua|ra dong sua|ham sua|cap dong sua'),['bao-quan-ra-dong-sua-me']],
 [w('cai sua'),['cai-sua-an-toan']],[q=>w('uong thuoc|thuoc').test(q)&&w('cho bu|cho con bu|dang bu').test(q),['thuoc-khi-cho-bu']],
 // Khó chịu thường gặp
 [q=>w('benh tri|bi tri|tri noi|tri ngoai|tri|tao bon|tao|kho di ngoai').test(q)&&!w('dieu tri|gia tri|vi tri|cai tri|duy tri|xu tri|di tri').test(q),['tao-bon-va-tri-khi-mang-thai','tao-bon-tri-sau-sinh']],
 [w('nghen|om nghen|buon non|non nghen|non oi|non nhieu|non oe'),['nghen']],
 [w('o nong|o chua|trao nguoc|nong ruot|day hoi|dau da day'),['trao-nguoc-da-day']],
 [w('dau lung|dau xuong mu|dau hang|dau khop hang|dau vung chau|moi lung|dau hong|dau than kinh toa|dau mong'),['dau-lung-dau-khung-chau-thai-ky']],
 [w('chuot rut|vop be'),['chuot-rut-bap-chan-khi-mang-thai']],[w('mat ngu|kho ngu|khong ngu duoc|thuc giac'),['mat-ngu-khi-mang-thai','tu-the-ngu-khi-mang-thai']],
 [w('nam ngua|nam nghieng|tu the ngu|nam ngu'),['tu-the-ngu-khi-mang-thai']],
 [w('te tay|te ban tay|dau co tay'),['hoi-chung-ong-co-tay']],
 [w('chong mat|hoa mat|choang|xay xam|tut huyet ap'),['chong-mat-choang-khi-mang-thai']],
 [w('ngat|ngat xiu|xiu'),['chong-mat-choang-khi-mang-thai']],
 [w('kho tho|hut hoi|dau nguc|tuc nguc'),['kho-tho-khi-mang-thai']],[w('hoi hop|tim dap nhanh|danh trong nguc'),['hoi-hop-tim-dap-nhanh-khi-mang-thai']],
 [(q,raw)=>itchy(q,raw)||w('u mat').test(q),['u-mat-thai-ky']],
 [w('ngua vung kin|ngua am dao|khi hu|huyet trang|dich am dao|nam am dao|nam vung kin|ra dich'),['viem-am-dao-thai-ky','khi-hu-ngua-am-dao']],
 [w('dai buot|dai rat|tieu buot|tieu rat|viem duong tiet nieu|nhiem trung tieu|dai dat|tieu dat'),['tieu-buot','nhiem-khuan-tiet-nieu-thai-ky']],
 [q=>w('sot xuat huyet|dengue').test(q),['sot-xuat-huyet-thai-ky']],
 [q=>w('sot').test(q)&&!w('sot xuat huyet|sot ruot').test(q),['cum-va-sot-thai-ky','sot-sau-sinh']],
 [w('cam cum|bi cum|cum'),['cum-va-sot-thai-ky','cam-lanh-khi-mang-thai','vaccine-cum']],[w('cam lanh|so mui|bi cam|hat hoi'),['cam-lanh-khi-mang-thai','thuoc-cam-thuoc-ho-khi-mang-thai']],
 [q=>w('ho|dau hong|viem hong|rat hong').test(q)&&!w('ho hap|ho so|ho tro|ho ham|ho ga|ho sinh|bao ho|ho hau').test(q),['ho-dau-hong-khi-mang-thai','thuoc-cam-thuoc-ho-khi-mang-thai']],
 // Sớm trong thai kỳ, xét nghiệm, siêu âm
 [w('que thu 2 vach|que thu hai vach|2 vach|hai vach|thu thai|vach mo|que thu thai'),['thu-thai-hai-vach','beta-hcg']],
 [w('cham kinh|tre kinh|mat kinh'),['cham-kinh-mat-kinh-que-thu-am-tinh','thu-thai-hai-vach']],
 [w('chua vao tu cung|thai chua vao|chua thay tui thai|chua thay phoi'),['thai-chua-ro-vi-tri']],
 [w('say thai|xay thai|thai luu|luu thai|mat tim thai|doa say'),['ra-mau','say-thai-thai-luu-lien-tiep','mang-thai-lai-sau-say-thai']],
 [w('tieu duong|dai thao duong|duong huyet|duong huyet cao'),['dai-thao-duong','./duong-huyet-thai-ky.html','nghiem-phap-duong-huyet']],
 [w('uong duong|test duong|thu duong|dung nap duong|dung nap glucose'),['nghiem-phap-duong-huyet']],
 [w('may tuan sieu am|khi nao sieu am|lich sieu am|moc sieu am|lich kham|lich kham thai|moc kham|bao lau kham|khi nao kham thai|may tuan kham|kham thai'),['./index.html#lich-kham','sieu-am-hinh-thai']],
 [w('sieu am 4d|sieu am 5d|4d|5d'),['sieu-am-2d-3d-4d-5d']],
 [q=>!babyOut(q)&&!w('thai (?:cham |khong )?tang can|sau sinh|cho con bu|cho be bu').test(q)&&w('tang (?:bao nhieu|may|qua nhieu|nhieu|nhanh|it|cham|khong du) (?:can|ky|ki|kg)|tang can|len can|can nang (?:me|ba) bau|(?:me|ba) bau (?:nang )?bao nhieu (?:can|ky|kg)|sut can|giam can|thua can|beo phi|bmi').test(q),['tang-can-khi-mang-thai']],
 [q=>w('thai (?:nhi )?(?:qua |hoi )?(?:to|lon qua)|(?:be|con) (?:trong bung )?(?:qua |hoi )to|(?:be|con) to qua|thai (?:4|4 ?5|5) ?(?:kg|ky|ki|can)|thai 4000|(?:sinh|de|do) (?:con|be) to').test(q)&&!w('to hon tuoi').test(q),['thai-to','sai-so-can-nang-thai']],
 [w('can nang thai|thai nang bao nhieu|bach phan vi|can nang be trong bung|chieu dai xuong dui'),['./bach-phan-vi.html','hieu-sieu-am','sai-so-can-nang-thai']],
 [w('thai nho|be nho|thai nhe can|suy dinh duong'),['thai-nho']],
 [w('tinh tuoi thai|tuoi thai|ngay du sinh|du kien sinh|tinh ngay sinh|bau bao nhieu tuan'),['./index.html#thai-ky']],
 [w('can oi|it oi|nhieu oi|du oi|thieu oi|da oi|nuoc oi'),['thieu-oi-da-oi']],
 [w('nhau quan co|trang hoa quan co|day ron quan|quan co|trang hoa'),['day-ron-quan-co']],
 [w('nhau tien dao|rau tien dao|nhau bam thap|rau bam thap'),['rau-bam-thap-rau-tien-dao']],[w('nhau cai rang luoc|rau cai rang luoc'),['rau-cai-rang-luoc']],
 [w('ngoi mong|ngoi nguoc|thai nguoc|be nguoc|chua quay dau|quay dau'),['ngoi-mong','ngoi-ngang']],
 [w('qua ngay|qua ngay du sinh|chua sinh|chua de'),['thai-qua-ngay-du-sinh','khoi-phat-chuyen-da']],
 [w('kich de|giuc sinh|kich sinh|khoi phat chuyen da'),['khoi-phat-chuyen-da']],[q=>w('de mo|mo de|sinh mo|mo lay thai').test(q)&&!POST.test(q)&&!w('vet mo|sau mo|lan 2|lai').test(q),['mo-lay-thai-chu-dong-cap-cuu','danh-gia-sinh-thuong-hay-mo']],
 [w('de khong dau|sinh khong dau|gay te|mang cung'),['giam-dau-chuyen-da-ngoai-mang-cung']],
 [w('vet mo|sau mo de|sau sinh mo|sau de mo'),['cham-soc-sau-sinh-mo']],[w('khau tang sinh mon|vet khau|rach tang sinh mon'),['dau-vet-khau-tang-sinh-mon']],
 [w('do di sinh|gio do|di de mang gi|di sinh mang gi|do di de|chuan bi do'),['chuan-bi-do-di-sinh-ha-noi','./chuan-bi-sinh.html']],
 [w('bang gia|gia sieu am|gia kham|gia xet nghiem|gia dich vu|chi phi kham|kham bao nhieu tien|sieu am bao nhieu tien|kham het bao nhieu'),['./phong-kham-phuc-an.html#bang-gia']],
 [w('chi phi sinh|chi phi de|gia de|gia sinh|vien phi|bao nhieu tien'),['chi-phi-di-sinh-ha-noi']],
 // Ăn uống, sinh hoạt
 [w('an dua|dua thom|trai thom|rau ngot|du du|rau ram|ngai cuu|kieng gi|kieng cu|khong nen an|kieng an'),['kieng-khem-dan-gian','thuc-pham-an-toan']],
 [w('nuoc dua'),['nuoc-dua-thai-ky']],
 [w('dua muoi|kim chi|ca muoi|nem chua'),['do-len-men-thai-ky']],[w('ca phe|cafe|cafein|tra xanh|nuoc tang luc'),['ca-phe-tra-caffeine-thai-ky']],
 [w('ruou|bia|hut thuoc|thuoc la'),['thuc-pham-an-toan','kieng-khem-dan-gian']],
 [w('sushi|gan dong vat|do song|sua tuoi|trung song|long lon'),['thuc-pham-an-toan']],
 [q=>w('nen an gi|an gi|thuc don').test(q)&&!w('cho bu|cho con bu|tieu duong|tet').test(q)&&!POST.test(q),['an-uong','thuc-pham-an-toan']],
 [w('nhuom toc|uon toc|duoi toc|lam toc'),['nhuom-toc-uon-toc-thai-ky']],[w('lam mong|son mong'),['lam-mong-tay-thai-ky']],
 [w('mun|noi mun'),['mun-trung-ca-thai-ky']],[w('nam da|sam da|tan nhang'),['nam-da-sam-da-thai-ky']],
 [w('quan he|sinh hoat vo chong|chuyen ay|lam tinh'),['quan-he-khi-mang-thai-va-sau-sinh']],
 [w('tap the duc|yoga|di bo|tap gym|di boi|the duc'),['van-dong']],
 [w('di may bay|bay'),['di-may-bay-khi-mang-thai']],[w('di o to|di xe may|di xa|di xe'),['di-o-to-thai-ky']],
 [w('uong sat|vien sat|bo sung sat'),['sat','lich-uong-vi-chat']],[w('vitamin tong hop|thuoc bo|thuoc bau|uong canxi luc nao|gio uong'),['lich-uong-vi-chat']],
 [q=>w('tiem phong|tiem chung|chich ngua|tiem gi').test(q)&&!BABY.test(q)&&!w('truoc').test(q),['lich-tiem-thai-ky','lich-tiem-truoc-mang-thai']],
 [w('panadol|paracetamol|hapacol|efferalgan|uong thuoc|thuoc cam'),['thuoc','thuoc-cam-thuoc-ho-khi-mang-thai','dau-dau-khi-mang-thai']],
 // Tránh thai, phụ khoa, hiếm muộn
 [w('thuoc khan cap|tranh thai khan cap|rach bao|tuot bao|quen dung bao'),['tranh-thai-khan-cap']],
 [w('mai khong co thai|mai chua co thai|kho co con|kho co thai|vo sinh|hiem muon|mai khong co bau|lau co con|cho con'),['khi-nao-kham-hiem-muon','kham-hiem-muon-can-xet-nghiem-gi']],
 [w('ngay rung trung|canh trung|rung trung|ngay de thu thai|de co thai'),['xac-dinh-ngay-rung-trung','que-thu-rung-trung']],
 [w('chuan bi mang thai|muon co con|muon co bau|chuan bi co bau|truoc khi mang thai|tha bau'),['chuan-bi-mang-thai']],
 [w('noi hach vu|cuc o vu|cuc cung o vu|u vu|hach o vu|khoi o vu|cuc o nguc'),['phat-hien-khoi-o-vu']],
 // Phòng khám
 [w('ho so sinh|lam ho so|ho so de|ho so di sinh|ho so di de|dang ky sinh|dang ky de'),['./dich-vu/lam-ho-so-sinh.html','chuan-bi-do-di-sinh-ha-noi']],
 [w('gia nipt|goi nipt|chi phi nipt|nipt bao nhieu tien'),['./dich-vu/sang-loc-truoc-sinh.html','nipt']],
 [w('gia kham|dia chi|gio mo cua|gio kham|dat lich|dat hen|lien he|so dien thoai|phong kham|bac si long|o dau|gio lam viec'),['./phong-kham-phuc-an.html','./phong-kham-phuc-an.html#dat-lich']]
];
const STARTS=[0,4,9,14,18,24,28,33,36,38];
export function pinnedUrls(input){
 const query=canonical(input);
 const q=normalizeText(query);if(!q)return [];
 const out=[];
 for(const [test,ids] of INTENTS)if(typeof test==='function'?test(q,query):test.test(q))for(const id of ids){const u=id.startsWith('./')?id:bv(id);if(!out.includes(u))out.push(u);}
 const m=q.match(/^(?:me |ba |co )?(?:bau|thai|mang thai|co thai|co bau|em be|tuan|tuan thai|thai ky)? ?(?:duoc |tuan )?(\d{1,2})(?: tuan(?: tuoi)?)?$/);
 if(m&&/[a-z]/.test(q)&&+m[1]<=42)out.unshift('./index.html?week='+STARTS.filter(x=>x<=+m[1]).pop()+'#thai-ky');
 return out;
}
const HOSPITAL='Đến khoa sản của bệnh viện gần nhất. Không chờ trả lời qua điện thoại hay Zalo.';
const ALERTS={
 fall:{title:'Mẹ bầu bị ngã, va đập bụng: khi nào đi ngay?',text:'Va đập vào bụng, tai nạn xe, hoặc ngã khi thai từ 20 tuần: đến khoa sản ngay, dù chưa thấy đau. Ra máu, rỉ ối, đau bụng, gò cứng hoặc bé ít đạp: đi ngay ở mọi tuổi thai. Đau dữ dội, ngất hoặc ra máu nhiều: gọi 115.',link:bv('nga-va-dap-bung-khi-mang-thai'),label:'Bị ngã phải làm gì'},
 self:{title:'Mẹ đang nghĩ đến việc làm hại mình hoặc em bé?',text:'Mẹ không có lỗi và có thể được giúp. Tìm sự giúp đỡ y tế ngay, nhờ người tin cậy ở bên cạnh. Nếu đang gặp nguy hiểm, gọi 115.',link:bv('tram-cam-sau-sinh'),label:'Đọc cách tìm hỗ trợ'},
 baby:{title:'Bé sơ sinh có dấu hiệu này: đưa đi khám ngay',text:'Bé sơ sinh sốt, lạnh bất thường, bỏ bú, hoặc lừ đừ nhưng vẫn đánh thức được: cần khám cấp cứu ngay, không chờ lịch hẹn. Tím môi, ngừng thở, khó thở rõ, co giật, mềm nhũn, khó đánh thức hoặc không đáp ứng: gọi 115.',link:bv('dau-hieu-nguy-hiem-so-sinh'),label:'Dấu hiệu nguy hiểm ở bé'},
 jaundice:{title:'Bé vàng da: khi nào đi khám ngay?',text:'Vàng da trong 24 giờ đầu, vàng tới lòng bàn tay hoặc bàn chân, bú kém, lừ đừ hoặc phân bạc màu: đi viện ngay. Mềm nhũn hoặc khó đánh thức: gọi 115. Nếu chính mẹ đang mang thai hoặc mới sinh bị vàng da, mẹ cũng cần đến bệnh viện ngay.',link:bv('vang-da-so-sinh'),label:'Đọc về vàng da'},
 liver:{title:'Mẹ bầu vàng da hoặc vàng mắt: đến bệnh viện ngay',text:'Đây có thể là dấu hiệu bệnh gan nặng khi mang thai, cần khám và xét nghiệm máu ngay. Đến bệnh viện có khoa sản và khoa cấp cứu, không chờ lịch hẹn. Mẹ mới sinh cũng vậy. Lơ mơ, lú lẫn, co giật, ngất hoặc chảy máu nhiều: gọi 115.',link:bv('vang-da-khi-mang-thai'),label:'Vì sao phải đi ngay'},
 move:{title:'Bé cử động ít hơn hoặc mất cử động: đi khám ngay',text:'Nếu mẹ đã cảm nhận thai máy mà bé cử động ít hơn, mất hoặc khác hẳn thường ngày: đến khoa sản của bệnh viện gần nhất ngay, không chờ đến hôm sau.',link:bv('thai-may'),label:'Đọc về thai máy'},
 bleed:{title:'Mẹ bầu ra máu: đi khám ngay',text:HOSPITAL+' Ra máu nhiều, đau bụng dữ dội, đau vai, choáng hoặc ngất: gọi 115.',link:bv('ra-mau'),label:'Ra máu phải làm gì'},
 postbleed:{title:'Ra máu sau sinh: khi nào đi viện ngay?',text:'Thấm đẫm từ một băng trong một giờ, cục máu lớn hơn quả trứng hoặc máu ra đột ngột nhiều: đến viện ngay. Chảy máu ồ ạt, choáng, ngất hoặc khó thở: gọi 115.',link:bv('san-dich-sau-sinh'),label:'Sản dịch thế nào là bình thường'},
 water:{title:'Nghi rỉ ối hoặc vỡ ối: đến viện ngay',text:'Đi ngay dù chưa đau bụng. '+HOSPITAL,link:bv('ri-oi'),label:'Nghi rỉ ối phải làm gì'},
 pain:{title:'Đau bụng khi mang thai: khi nào đi ngay?',text:'Đau dữ dội, đau liên tục, đau lệch một bên, kèm ra máu, choáng, hoặc có cơn gò đều khi chưa đủ 37 tuần: đến khoa sản ngay. Ngất hoặc lả người: gọi 115.',link:'./index.html#canh-bao',label:'Xem dấu hiệu cảnh báo'},
 head:{title:'Có thể là tiền sản giật: khi nào đi ngay?',text:'Đang mang thai hoặc mới sinh mà đau đầu dữ dội, nhìn mờ hoặc phù đột ngột mặt, tay: đến bệnh viện ngay. Huyết áp đo được cao hơn ngưỡng bác sĩ đã dặn cũng cần báo ngay. Co giật hoặc ngất: gọi 115.',link:bv('tien-san-giat'),label:'Nhận biết tiền sản giật'},
 fever:{title:'Sốt từ 38°C hoặc nôn không giữ được nước: đi khám ngay',text:'Mẹ bầu hoặc mẹ mới sinh sốt từ 38°C cần đi khám ngay, kể cả khi uống thuốc đã hạ sốt. Nôn nhiều không giữ được nước cũng vậy. Khó thở, lơ mơ hoặc ngất: gọi 115.',link:bv('cum-va-sot-thai-ky'),label:'Sốt khi mang thai'},
 // Mức khám trong ngày, không phải cấp cứu: khung vàng, không có nút 115.
 itch:{level:'soon',title:'Mẹ bầu bị ngứa: khi nào cần đi khám trong ngày?',text:'Ngứa nhiều ở lòng bàn tay, lòng bàn chân, ngứa tăng về đêm hoặc ngứa mà da không nổi ban: đi khám sản trong ngày để thử acid mật và men gan, vì có thể là ứ mật thai kỳ. Bé ít đạp, vàng da, vàng mắt, đau bụng dữ dội hoặc rất mệt: đến viện ngay.',link:bv('u-mat-thai-ky'),label:'Đọc về ứ mật thai kỳ'},
 // Lời hai khung dưới đây do bác sĩ duyệt ngày 25/12/2026.
 leg:{title:'Sưng đau một bên chân: đi khám ngay',text:'Một chân sưng đau, nóng hoặc đỏ có thể do cục máu đông. Đến bệnh viện khám ngay, không chờ lịch hẹn. Khó thở đột ngột, đau ngực, ho ra máu hoặc ngất: gọi 115.',link:bv('huyet-khoi-thai-ky'),label:'Đọc về huyết khối'},
 lochia:{title:'Sản dịch có mùi hôi: đến viện ngay',text:'Sản dịch hôi, sốt từ 38°C hoặc đau bụng tăng cần được khám ngay. Lơ mơ, ngất, khó thở, mệt lả hoặc chảy máu ồ ạt: gọi 115.',link:bv('san-dich-sau-sinh'),label:'Đọc về sản dịch'},
 chest:{title:'Khó thở rõ, đau ngực, ngất hoặc co giật: gọi 115',text:'Gọi cấp cứu 115 hoặc đến khoa cấp cứu ngay; nhờ người ở bên cạnh hỗ trợ.',link:'./index.html#canh-bao',label:'Xem dấu hiệu cảnh báo'}
};
export function alertFor(query){
 const raw=canonical(query),q=normalizeText(raw);if(!q)return null;
 if(SELF_ACCENT.test(raw)||(!hasAccent(raw)&&(SELF.test(q)||q==='tu tu'||w('muon tu tu').test(q))))return ALERTS.self;
 if(fell(q,raw))return ALERTS.fall;
 if(notMoving(q,raw))return ALERTS.move;
 const yellow=motherYellow(q,raw);
 if(!yellow&&BABY.test(q)&&!inBelly(q)&&!w('cho con bu|cho be bu').test(q)&&BABYSICK.test(q)&&!LIMPNOT.test(q))return w('vang da').test(q)&&!w('bo bu|sot|li bi|lo do|kho danh thuc|mem nhun').test(q)?ALERTS.jaundice:ALERTS.baby;
 if(!yellow&&w('vang da|vang mat').test(q)&&(!hasAccent(raw)||/vàng (?:da|mắt)/.test(raw)))return ALERTS.jaundice;
 if(BLEED.test(q)&&!BLEEDNOT.test(q)&&!MENO.test(q)&&!w('kinh').test(q))return POST.test(q)?ALERTS.postbleed:ALERTS.bleed;
 if(WATER.test(q)&&!w('hut|vat|sua|mat|mui|mieng|mo hoi|quan ao|nuoc tieu|nuoc dai|vet mo|vet khau|ron|tai').test(q)&&!(babyOut(q)&&!w('oi').test(q)))return ALERTS.water;
 if(CHEST.test(q)&&!w('nghet mui').test(q))return ALERTS.chest;
 if(yellow)return ALERTS.liver;
 if(oneLeg(q))return ALERTS.leg;
 if(foulLochia(q,raw))return ALERTS.lochia;
 if((HEAD.test(q)||PREEC(q))&&!w('du phong|phong ngua|sang loc').test(q))return ALERTS.head;
 if(PAIN.test(q)&&!w('kinh').test(q)&&!POST.test(q))return ALERTS.pain;
 if((TIGHT.test(q)||LABORSIGN(q))&&!POST.test(q)&&!babyOut(q))return ALERTS.pain;
 if(NOFOOD.test(q)&&!babyOut(q))return ALERTS.fever;
 if(FEVER.test(q)&&!w('sot ruot').test(q))return ALERTS.fever;
 if((itchy(q,raw)||w('u mat').test(q))&&!POST.test(q))return ALERTS.itch;
 return null;
}
export function alertNode(doc,alert){
 const soon=alert.level==='soon',c=soon?{bg:'#fff8e6',line:'#e2c27a',edge:'#b7791f',ink:'#6b4300',body:'#4a3713',main:'#8a5200'}:{bg:'#fff0f0',line:'#e3a9a9',edge:'#b3261e',ink:'#8c1d18',body:'#4d2024',main:'#b3261e'};
 const box=doc.createElement('section');box.className='search-alert';box.setAttribute('role','alert');
 box.style.cssText='background:'+c.bg+';border:1px solid '+c.line+';border-left:6px solid '+c.edge+';border-radius:14px;padding:1rem 1.1rem;margin:1rem 0;color:'+c.body;
 const h=doc.createElement('h2');h.textContent=alert.title;h.style.cssText='font-size:1.15rem;line-height:1.35;margin:0 0 .4rem;color:'+c.ink;
 const p=doc.createElement('p');p.textContent=alert.text;p.style.cssText='margin:0 0 .8rem;color:'+c.body;
 const row=doc.createElement('div');row.style.cssText='display:flex;flex-wrap:wrap;gap:.6rem';
 const link=(href,label,main)=>{const a=doc.createElement('a');a.href=href;a.textContent=label;a.style.cssText='flex:1 1 9rem;display:flex;align-items:center;justify-content:center;text-align:center;min-height:48px;padding:.4rem .9rem;border-radius:12px;font-weight:700;text-decoration:none;border:1px solid '+c.main+';'+(main?'background:'+c.main+';color:#fff':'background:#fff;color:'+c.ink);return a;};
 if(soon)row.append(link(alert.link,alert.label,true),link('./index.html#canh-bao','Xem dấu hiệu cần đi ngay',false));
 else row.append(link('tel:115','Gọi cấp cứu 115',true),link(alert.link,alert.label,false));
 box.append(h,p,row);return box;
}
