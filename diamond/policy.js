(()=>{'use strict';
const nav=document.getElementById('slggPlatformNav'),mobile=document.getElementById('slggMobileMenu');if(!nav||!mobile||document.getElementById('slggPolicyDialog'))return;
const supportAccount='3333-08-3526998';
const css=document.createElement('style');css.textContent=`
:root{--slgg-policy-gold:#d9bc82}html[data-theme=light]{--slgg-policy-gold:#805a21}\n.slgg-policy-links{display:grid;gap:3px;margin:10px 0 0;padding:10px 0 0;border-top:1px solid var(--e-edge)}
:is(#slggPlatformNav,#slggMobileMenu) .slgg-policy-links button{display:flex;align-items:center;justify-content:flex-start;gap:6px;min-height:40px;width:100%;padding:8px 6px;background:transparent;color:var(--e-text);border:0;border-radius:8px;font-size:12px;font-weight:600;line-height:1.4;text-align:left;white-space:nowrap;box-sizing:border-box;box-shadow:none}
:is(#slggPlatformNav,#slggMobileMenu) .slgg-policy-links button:hover{background:var(--e-field)}
:is(#slggPlatformNav,#slggMobileMenu) .slgg-policy-links button svg{width:19px;height:19px;color:var(--e-muted);flex:none}
:is(#slggPlatformNav,#slggMobileMenu) .slgg-policy-links .slgg-support{color:var(--slgg-policy-gold);background:color-mix(in srgb,var(--slgg-policy-gold) 10%,var(--e-panel));font-weight:750}
:is(#slggPlatformNav,#slggMobileMenu) .slgg-policy-links .slgg-support svg{color:inherit}
:is(#slggPlatformNav,#slggMobileMenu) .slgg-policy-links .slgg-support{letter-spacing:-.35px}
:is(#slggPlatformNav,#slggMobileMenu) .slgg-policy-links .slgg-support .sp-label{white-space:nowrap;word-break:keep-all;flex:0 0 auto;font-size:12px;letter-spacing:-.35px}
#slggPlatformNav.c-nav-collapsed .slgg-policy-links button{justify-content:center;padding:8px 0}
#slggPlatformNav.c-nav-collapsed .slgg-policy-links .sp-label{display:none!important}
@media(max-width:800px){#slggPlatformNav>.slgg-policy-links{display:none!important}}
#slggPolicyDialog{box-sizing:border-box;width:min(560px,calc(100% - 28px));max-height:85dvh;overflow:auto;margin:auto;padding:0;border:1px solid var(--e-edge,#555);border-radius:16px;background:var(--e-panel,#18191e);color:var(--e-text,#eee);text-align:left;box-shadow:0 16px 60px #0005}
#slggPolicyDialog::backdrop{background:#0009}
#slggPolicyDialog .policy-head{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:18px 20px;border-bottom:1px solid var(--e-edge)}
#slggPolicyDialog h2{font-size:19px;line-height:1.4;margin:0;color:var(--e-text)}
#slggPolicyDialog h3{font-size:15px;margin:18px 0 6px;color:var(--e-text)}
#slggPolicyDialog .policy-body{padding:16px 20px 22px;line-height:1.75;font-size:14px;overflow-wrap:anywhere}
#slggPolicyDialog p{margin:0 0 12px;color:var(--e-text)}
#slggPolicyDialog .policy-muted{color:var(--e-muted);font-size:13px}
#slggPolicyDialog button{font:inherit;cursor:pointer;background:var(--e-field);color:var(--e-text);border:1px solid var(--e-edge);border-radius:8px;padding:8px 12px;min-height:40px;box-shadow:none}
#slggPolicyDialog button:focus-visible,.slgg-policy-links button:focus-visible{outline:2px solid var(--mint);outline-offset:2px}
#slggPolicyDialog .policy-account{padding:14px;border-radius:10px;background:var(--e-field);margin:14px 0;display:grid;gap:8px}
#slggPolicyDialog .policy-bank,#slggPolicyDialog .policy-number{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}
#slggPolicyDialog .policy-bank{justify-content:flex-start;gap:8px}
#slggPolicyDialog .policy-bank-icon{display:inline-grid;place-items:center;width:28px;height:28px;background:#ffe000;color:#222;border-radius:7px;font:bold 21px/1 Arial,sans-serif;flex:none}
#slggPolicyDialog .policy-number strong{font-size:clamp(17px,4.5vw,23px);font-variant-numeric:tabular-nums;color:var(--e-text);white-space:nowrap;user-select:all}
#slggPolicyDialog .policy-copy{color:var(--slgg-policy-gold);font-weight:750}
#slggPolicyDialog .policy-status{min-height:1.5em;margin:0;color:var(--e-muted);font-size:12px}

#slggPolicyDialog:not([data-policy=support]){width:min(720px,calc(100% - 28px));max-height:85dvh;overflow:hidden}
#slggPolicyDialog:not([data-policy=support])[open]{display:flex;flex-direction:column}
#slggPolicyDialog:not([data-policy=support]) .policy-head{flex:none}
#slggPolicyDialog:not([data-policy=support]) h2{font-size:22px}
#slggPolicyDialog:not([data-policy=support]) .policy-body{overflow:auto;min-height:0;padding:20px 26px 26px;font-size:15px;line-height:1.9;word-break:keep-all;overflow-wrap:break-word;font-weight:400}
#slggPolicyDialog:not([data-policy=support]) h3{display:flex;align-items:center;gap:9px;font-size:17px;color:#c5a6ff;border-top:1px solid var(--e-edge);padding-top:17px;margin:22px 0 10px;line-height:1.5}
html[data-theme=light] #slggPolicyDialog:not([data-policy=support]) h3{color:#6542a6}
#slggPolicyDialog .policy-index{font-size:13px;font-variant-numeric:tabular-nums;flex:none}
#slggPolicyDialog .policy-section-icon{width:19px;height:19px;flex:none}
#slggPolicyDialog .policy-warning{color:#e6bd79;font-weight:700}
html[data-theme=light] #slggPolicyDialog .policy-warning{color:#805a21}
@media(max-width:600px){#slggPolicyDialog:not([data-policy=support]) .policy-body{padding:16px;font-size:14px}#slggPolicyDialog:not([data-policy=support]) h2{font-size:19px}#slggPolicyDialog:not([data-policy=support]) h3{font-size:16px}}
#slggPolicyDialog[data-policy=support] .policy-body{font-weight:400}
#slggPolicyDialog .policy-account-details{display:flex;align-items:center;gap:10px;flex:1;min-width:0;flex-wrap:wrap}
#slggPolicyDialog .policy-owner{font-size:14px;color:var(--e-muted);white-space:nowrap}
#slggPolicyDialog .policy-number{flex-wrap:nowrap}
#slggPolicyDialog .policy-copy{flex:none}
#slggPolicyDialog .policy-status:empty{display:none}
#slggPolicyDialog .policy-thanks{border-top:1px solid var(--e-edge);padding-top:14px;margin:16px 0 0;text-align:center;color:var(--slgg-policy-gold);font-weight:600}
@media(max-width:380px){#slggPolicyDialog .policy-account-details{flex-direction:column;align-items:flex-start;gap:3px}#slggPolicyDialog .policy-number strong{font-size:16px}}
#slggPolicyDialog[data-policy=privacy] h3{color:var(--slgg-policy-gold)}
#slggPolicyDialog .policy-summary{padding:14px 16px;background:var(--e-field);border-radius:10px;margin:14px 0}
#slggPolicyDialog .policy-summary p{margin:0 0 8px}
#slggPolicyDialog .policy-summary p:last-child{margin:0}
#slggPolicyDialog .policy-details{border:1px solid var(--e-edge);border-radius:10px;margin-top:20px;padding:12px 14px}
#slggPolicyDialog .policy-details summary{cursor:pointer;font-weight:700;color:var(--e-text)}
#slggPolicyDialog .policy-details[open]>div{margin-top:14px}
`;document.head.append(css);
const links=[
['support','개발자에게 커피 한 잔 후원하기','M4 8h13v7a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z M17 9h2a3 3 0 1 1 0 6h-2 M7 3v2 M12 3v2'],
['terms','슬키지지 이용약관','M5 3h10l4 4v14H5z M15 3v5h4 M8 12h8 M8 16h8'],
['privacy','개인정보처리방침','M12 3l8 4v5c0 5-4 8-8 10-4-2-8-5-8-10V7z M9 12l2 2 4-4'],
['rights','저작권 및 권리 안내','M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z M15 9a4 4 0 1 0 0 6']
];
const contact='<p>건의사항 게시판으로 문의 유형과 관련 페이지를 알려 주세요. 공개 게시판이므로 이름, 연락처, 개인정보나 권리 증빙 원본은 올리지 말아 주세요. 별도 확인이 필요하면 운영자와 전달 방법을 정해 주세요.</p>';
const pages={
support:'<p>슬키지지는 누구나 무료로 이용할 수 있는 성장 플랫폼이에요.</p><p>보내주시는 따뜻한 응원은 더 편리하고 좋은 서비스를 만들어 가는 데 큰 힘이 돼요.</p><div class="policy-account"><div class="policy-bank"><span class="policy-bank-icon" aria-hidden="true">B</span><b>카카오뱅크</b></div><div class="policy-number"><div class="policy-account-details"><strong>'+supportAccount+'</strong><span class="policy-owner">양○○</span></div><button type="button" class="policy-copy">복사</button></div><p class="policy-status" role="status"></p></div><p class="policy-muted">후원은 자유롭게 선택할 수 있어요. 후원 여부와 관계없이 모든 기능을 무료로 이용할 수 있어요. 송금 전 계좌번호와 예금주를 확인해 주세요.</p><p class="policy-thanks">슬키지지를 이용해 주셔서 감사해요!</p>',
terms:'<p class="policy-muted">적용일: 2026년 12월 18일</p><h3>서비스 이용</h3><p>슬키지지는 슬레이어 키우기 유저의 성장과 편의를 돕는 독립적인 비공식 팬사이트예요. 모든 기능은 무료로 이용할 수 있어요. 후원은 선택이며 이용 조건이 아니에요.</p><h3>계산 결과와 정보</h3><p>계산 결과는 게임 업데이트, 입력값 및 추정 방식에 따라 실제 게임 결과와 다를 수 있어요. 시뮬레이터는 가상 결과를 제공하며 게임 내 재화나 아이템을 지급하지 않아요. 중요한 성장 결정 전 게임 내 정보를 확인해 주세요.</p><h3>커뮤니티 이용</h3><p>광고, 계정·재화 거래, 사칭, 도배, 개인정보 노출, 다른 이용자에게 피해를 주는 행위는 삼가 주세요. 게시글은 운영 정책에 따라 숨김 또는 삭제될 수 있어요.</p><h3>서비스 변경 및 문의</h3><p>오류 수정, 점검, 게임 업데이트에 따라 서비스가 변경되거나 일시 중단될 수 있어요. 관련 법령에 따른 이용자의 권리를 제한하지 않아요. 오류나 의견은 건의사항 게시판으로 알려 주세요.</p>',
privacy:"<p class=\"policy-muted\">적용일: 2026년 12월 18일</p><p><strong>슬키지지는 이용자의 개인정보를 소중하게 생각해요.</strong></p><p>서비스 이용에 필요한 정보가 어떻게 사용되는지 쉽게 알려드릴게요.</p><div class=\"policy-summary\"><p>• 별도의 회원가입 없이 이용할 수 있어요.</p><p>• 계산기 입력값과 설정은 브라우저에 저장해요.</p><p>• 방문자 통계를 위해 접속 정보를 사용해요.</p><p>• 공개 게시판에는 개인정보를 올리지 말아 주세요.</p></div><h3>어떤 정보를 저장하나요?</h3><p>계산기 입력값, 성장 목표, 테마, 검색 기록 등을 저장해요. 게시판을 이용하면 작성한 글, 닉네임, 첨부 이미지 등도 저장돼요.</p><h3>정보는 어디에 사용하나요?</h3><p>편리한 서비스 제공, 방문자 통계, 게시판 운영 및 악성 이용 방지에 사용해요.</p><h3>정보는 얼마나 오래 보관하나요?</h3><p>정보의 종류에 따라 달라요. 일부 접속 기록은 자동으로 정리되며, 모집 기간이 끝난 게시글의 기록은 서버에 남을 수 있어요. 상세 보관 및 파기 기간은 확인 후 보완할 예정이에요.</p><h3>외부 서비스를 이용하나요?</h3><p>사이트 운영을 위해 GitHub, Cloudflare, Supabase, jsDelivr 등을 이용해요. 외부 서비스의 국외 처리 설정은 확인 후 보완할 예정이에요.</p><h3>내 정보를 삭제하고 싶어요.</h3><p>브라우저에 저장된 정보는 브라우저 설정에서 직접 삭제할 수 있어요. 게시판 정보의 열람·정정·삭제는 건의사항 게시판으로 문의해 주세요.</p>"+contact+'<details class="policy-details"><summary>개인정보 처리 세부사항</summary><div>'+('<p class="policy-muted">적용일: 2026년 12월 18일 · 확인된 처리 방식 안내</p><h3>브라우저에 저장하는 정보</h3><p>계산기 입력값, 성장 목표, 테마, 검색 기록, 방문자 식별용 임의 UUID와 집계 결과를 브라우저 저장소에 저장해요. 브라우저 설정에서 사이트 데이터를 삭제할 수 있어요. 삭제하면 저장한 설정이나 익명 게시글의 관리 권한이 사라질 수 있어요.</p><h3>방문자 집계와 보안</h3><p>방문자 수를 집계하기 위해 임의 UUID와 접속 시간을 Cloudflare의 집계 서버에 보내요. 요청 제한에는 IP 주소를 날짜와 조합해 해시한 값이 사용돼요. 확인된 집계 코드는 새 방문 요청 처리 시 3분이 지난 접속 기록, 이전 날짜의 방문 식별 기록, 2분 범위를 지난 요청 제한 기록을 정리해요. 날짜별 총 방문자 수는 별도로 저장해요.</p><h3>길드 모집 게시판</h3><p>서버, 길드명, 길드마스터 또는 유저 닉네임, 모집 조건, 소개, 선택한 오픈채팅 링크 등 작성한 정보를 모집글에 사용해요. 글 관리 비밀번호는 서버에서 솔트와 함께 검증값으로 변환해 저장하며, IP 기반 해시와 신고 내역을 악성 요청 방지에 사용해요. 등록 시 Cloudflare Turnstile로 자동 등록을 확인해요. 모집 기간이 끝나면 게시글 공개가 종료돼요. 서버에 저장된 기록이 즉시 삭제되는 것은 아니에요.</p><h3>건의사항 게시판</h3><p>Supabase 익명 인증 식별자, 선택한 닉네임, 글·댓글·좋아요 및 첨부 이미지를 저장해요. 글과 이미지는 공개될 수 있으니 개인 정보를 올리지 말아 주세요. 익명 인증 세션은 브라우저에 남을 수 있어요.</p><h3>외부 서비스와 보관 기간</h3><p>사이트 제공과 보안을 위해 GitHub·Cloudflare, 게시판을 위해 Supabase, 라이브러리 제공을 위해 jsDelivr를 이용해요. 외부 이미지나 링크를 이용할 때 해당 서비스에 접속 정보가 전달될 수 있어요. 게시판 및 외부 서비스의 상세 보관·파기 기간과 국외 처리 설정은 확인이 필요한 부분으로, 확인 후 안내를 보완할 예정이에요.</p><h3>열람·정정·삭제 요청</h3>'+contact)+'</div></details>',
rights:'<p>슬키지지는 슬레이어 키우기 유저의 성장과 편의를 돕기 위해 독립적으로 운영하는 비공식 팬사이트예요. 게임사의 공식 서비스가 아니며 게임사를 대리하지 않아요.</p><h3>저작물의 권리</h3><p>게임 관련 이미지, 캐릭터, 명칭 등 저작물의 권리는 GEAR2 및 각 권리자에게 있어요. 슬키지지의 계산기와 안내는 유저 편의를 위해 제공해요. 이 안내는 게임 저작물에 대한 권리자의 이용 허락을 대신하지 않아요.</p><h3>기여자와 후원</h3><p>데이터와 공략, 오류 제보를 통해 도움을 주신 분들께 감사드려요. 기존 Special Thanks to는 기여에 대한 감사 표시이며 후원 수익이나 운영 정책에 대한 동의를 뜻하지 않아요.</p><h3>권리 문의</h3><p>권리 침해가 우려되는 자료가 있다면 알려 주세요. 내용을 검토하고 필요한 수정 또는 삭제 조치를 취할게요.</p>'+contact
};
const dialog=document.createElement('dialog');dialog.id='slggPolicyDialog';dialog.setAttribute('aria-labelledby','slggPolicyTitle');dialog.innerHTML='<div class="policy-head"><h2 id="slggPolicyTitle"></h2><button type="button" aria-label="닫기">닫기</button></div><div class="policy-body"></div>';document.body.append(dialog);
const body=dialog.querySelector('.policy-body'),title=dialog.querySelector('h2'),close=dialog.querySelector('.policy-head button');
close.onclick=()=>dialog.close();let fromMobile=false;
dialog.addEventListener('close',()=>{if(fromMobile){fromMobile=false;if(matchMedia('(max-width:800px)').matches&&!mobile.open)mobile.showModal()}});
function open(key,label,viaMobile){fromMobile=viaMobile;if(mobile.open)mobile.close();title.textContent=label;dialog.dataset.policy=key;body.innerHTML=pages[key];if(key!=='support'){const paths=['M4 5h16v14H4z M8 9h8 M8 13h8','M12 3l8 4v5c0 5-4 8-8 10-4-2-8-5-8-10V7z','M4 6h16v12H4z M8 10h8','M4 4h16v12H9l-5 4z'];body.querySelectorAll('h3').forEach((h,i)=>{const n=document.createElement('span');n.className='policy-index';n.textContent=String(i+1).padStart(2,'0')+'.';n.setAttribute('aria-hidden','true');const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('class','policy-section-icon');svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('fill','none');svg.setAttribute('stroke','currentColor');svg.setAttribute('stroke-width','1.6');svg.setAttribute('aria-hidden','true');const p=document.createElementNS(svg.namespaceURI,'path');p.setAttribute('d',paths[i%paths.length]);svg.append(p);h.prepend(svg,n)});for(const p of body.querySelectorAll('p')){const phrase='공개 게시판이므로 이름, 연락처, 개인정보나 권리 증빙 원본은 올리지 말아 주세요.';if(p.textContent.includes(phrase)){const parts=p.textContent.split(phrase);const strong=document.createElement('strong');strong.className='policy-warning';strong.textContent=phrase;p.replaceChildren(parts[0],strong,parts[1])}}}dialog.showModal();body.scrollTop=0;dialog.scrollTop=0;close.focus();const copy=body.querySelector('.policy-copy');if(copy)copy.onclick=async()=>{const status=body.querySelector('.policy-status');try{await navigator.clipboard.writeText(supportAccount);status.textContent='계좌번호를 복사했어요.'}catch{status.textContent='자동 복사가 어려워요. 계좌번호를 길게 눌러 복사해 주세요.'}}}
function make(viaMobile){const group=document.createElement('section');group.className='slgg-policy-links';group.setAttribute('aria-label','후원 및 운영 안내');for(const [key,label,path] of links){const b=document.createElement('button');b.type='button';b.title=label;b.setAttribute('aria-label',label);b.dataset.policy=key;if(key==='support')b.className='slgg-support';const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('fill','none');svg.setAttribute('stroke','currentColor');svg.setAttribute('stroke-width','1.7');svg.setAttribute('stroke-linecap','round');svg.setAttribute('stroke-linejoin','round');svg.setAttribute('aria-hidden','true');const p=document.createElementNS(svg.namespaceURI,'path');p.setAttribute('d',path);svg.append(p);const labelEl=document.createElement('span');labelEl.className='sp-label';labelEl.textContent=label;b.append(svg,labelEl);b.onclick=()=>open(key,label,viaMobile);group.append(b)}return group}
nav.insertBefore(make(false),nav.querySelector('.sp-foot'));mobile.append(make(true));
})();