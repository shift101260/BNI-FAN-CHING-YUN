const teamMembers = [
    {
        industry: "產物保險業",
        name: "張宏煜",
        company: "國泰世紀產物保險",
        photo: "partner1.jpg",
        phone: "0953702807",
        email: "clouen@cathay-ins.com.tw",
        address: "高雄市鳳山區光復路65號5樓",
        websiteLabel: "Facebook 社群",
        websiteUrl: "https://www.facebook.com/zhang.hong.yu.162111",
        services: "車險、商業火險、工程保險、公共意外險、僱主意外險、僱主補償險、產品責任保險。",
        honors: [
            { badge: "BNI榮譽", text: "BNI 富鼎分會8年創始會員。" },
            { badge: "行業榮譽", text: "「專做」產險的業務沒幾個，能深耕 20 年的更是少之又少；憑藉二十年實戰理賠經驗，事故發生時條款判讀精準、理賠無疑慮。" }
        ],
        cases: [
            { title: "華友聯", problem: "營造綜合保險、工地人員團體保險。", win: "" },
            { title: "士林電機", problem: "應收帳款保險。", win: "" },
        ],
        referral: {
            general: "汽、機車險。",
            ideal: "商業火險與地震險、營業中斷保險、公共意外責任險、雇主意外責任保險。",
            dream: "大型建案聯保保險。",
            bad: "計程車、外送車、連棟五間以上廠房、高污染產業工廠、資源回收廠火險、只比價不重視專業客戶。"
        },
        top3: ["營造業", "產險同業", "活動公關"]
    },
    {
        industry: "人力資源管理",
        name: "景國強",
        company: "策識永續人才管理顧問有限公司",
        photo: "partner2.jpg",
        phone: "0917261722",
        email: "2019jungle@gmail.com",
        address: "高雄市大樹區中山路三巷485",
        websiteLabel: "官方網站",
        websiteUrl: "https://new.cctmcoach.com.tw",
        services: "AI員工建置、企業數位系統、組織數位轉型、企業AI內訓、企業高階教練、人資輔導規劃、勞動法制度建立、精實生產流程改善、品質管理ISO導入、ESG報告書編寫。",
        honors: [
            { badge: "BNI榮譽", text: "BNI 富鼎分會第十七屆主席。" },
            { badge: "行業榮譽", text: "顧問教練群擁有 20 年以上人資實戰經驗，深耕高雄、服務全台中小企業。" }
        ],
        cases: [
            { title: "台船", problem: "績效優化。", win: "" },
            { title: "宏泰吊車", problem: "大量勞資糾紛。", win: "" },
            { title: "韋奕工業", problem: "二代接班。", win: "" },
            { title: "美麗線醫美診所", problem: "公司制度。", win: "" }
        ],
        referral: {
            general: "勞資糾紛處理。",
            ideal: "公司制度建立。",
            dream: "二代接班陪跑。",
            bad: "勞方的需求。"
        },
        top3: ["律師", "企業顧問", "會計師／記帳士"]
    },
    {
        industry: "外勞人力仲介業",
        name: "鄭勤",
        company: "詠成國際開發有限公司",
        photo: "partner3.jpg",
        phone: "0931989980",
        email: "pin.ha@msa.hinet.net",
        address: "高雄市苓雅區福德一路280號",
        websiteLabel: "Facebook 社群",
        websiteUrl: "https://www.facebook.com/qin.zheng2",
        services: "專營各類外籍人力引進／聘僱／管理（製造業移工、特登工廠專案移工、外籍技術人力媒合）。",
        honors: [
            { badge: "BNI榮譽", text: "BNI 富鼎分會精準高效引薦實力。" },
            { badge: "行業榮譽", text: "我們擁有超過 20 年的外籍移工引進經驗，累計服務逾 3,000 位雇主，提供專業客製化的選才服務。目前在台儲備超過 200 名優質外籍人力，憑藉高效媒合機制，家庭看護最快 2 週到位，工廠廠工 1 個月內即可解決缺工問題。此外，我們重視長期的夥伴關係，於印、越、菲皆配置正職多語客服團隊，從產線管理、家庭照護到生活適應皆主動協助排解，全方位保障雇主權益，是您最值得信賴的人力後盾。私立就業服務機構評鑑A級-許可證號2702。" }
        ],
        cases: [
            { title: "特登農地工廠｜取得特登後首批移工引進", problem: "工廠剛取得特定工廠登記，不熟悉移工名額計算與申請流程。", win: "精準核算 3K 五級制配額，順利引進 8 名產線移工解決缺工危機。" },
            { title: "金屬加工廠｜中階技術人力留才轉任", problem: "資深優秀移工即將期滿回國，產線面臨技術斷層。", win: "協助申請轉任外國技術人力，成功留住核心熟手免受年限限制。" },
            { title: "塑膠射出廠｜急單產線人力快速增補", problem: "接獲海外大單急需夜班作業員，本地招募困難。", win: "啟動國內承接與海外選工雙軌並行，1 個月內補足產線人力。" },
            { title: "食品製造業｜移工宿舍管理與雙語溝通輔導", problem: "廠內移工生活管理繁瑣，溝通落差影響生產效率。", win: "派駐專業雙語服務人員定期訪視協調，穩定現場出勤與向心力。" }
        ],
        referral: {
            general: "工業土地廠房仲介、特登工廠代辦。",
            ideal: "正在設立或新設食品廠老闆。",
            dream: "養護中心及護理之家老闆或主管。",
            bad: "不會善待外籍勞工的雇主。"
        },
        top3: ["製造業", "醫院看護", "醫療輔具業"]
    },
    {
        industry: "會計師",
        name: "許毅帆",
        company: "承毅會計師事務所",
        photo: "partner4.jpg",
        phone: "0982824349",
        email: "chenicash@gmail.com",
        address: "高雄市苓雅區正言里中正一路284號9樓之1",
        websiteLabel: "官方網站",
        websiteUrl: "https://chenicpa.com",
        services: "記帳、簽證、稅務規劃、工商登記設立變更。",
        honors: [
            { badge: "BNI榮譽", text: "BNI 富鼎分會100分會員。" },
            { badge: "行業榮譽", text: "出身四大會計師事務所，曾任勤業眾信聯合會計師事務所經理及國富浩華聯合會計師事務所合夥會計師，擁有 15 年深厚的事務所實務經驗，並榮獲第 18 屆高屏地區「傑出經理獎」獎肯定。秉持「把客戶當朋友、把同事當家人」的經營理念，所有案件皆由會計師親自規劃並嚴格覆核，搭配穩定且經驗豐富的承辦團隊，為企業提供最專業、值得信賴的財務與稅務把關。" }
        ],
        cases: [
            { title: "節稅規劃", problem: "每年協助客戶協省5,000萬以上的稅款。", win: "" },
            { title: "行政救濟", problem: "協助家族企業穩定經營權及節稅「每年」家族可省下2,000萬元。", win: "" },
            { title: "家族傳承", problem: "協助家族企業穩定經營權及節稅「每年」家族可省下2,000萬元。", win: "" },
            { title: "不動產買賣節稅規劃", problem: "協助客戶計算出售方案，建議方案與原先方案節省2,300萬(節省45%)。", win: "" },
        ],
        referral: {
            general: "新創公司設立登記、記帳報稅或年度稅務申報需求的企業。",
            ideal: "年營收 3,000 萬以上、需要銀行融資簽證或內控帳務整頓的製造業。",
            dream: "準備家族企業傳承、股權重組、併購或規劃公開發行的企業集團。",
            bad: "要求購買發票或從事不法逃漏稅操作之客戶。"
        },
        top3: ["高資產顧問", "律師/記帳士", "銀行理專/業務"]
    },
    {
        industry: "公共工程業",
        name: "金芸庭",
        company: "芊庭開發工程有限公司",
        photo: "partner5.jpg",
        phone: "0980692390",
        email: "a5834798@gmail.com",
        address: "高雄市小港區過雄街240號",
        websiteLabel: "Facebook 粉專",
        websiteUrl: "https://www.facebook.com/p/芊庭開發工程-100089333686359/",
        services: "公共工程、補照工程、廠房興建、整修工程、拆除工程、路溝工程、景觀改善工程、停車場地坪改善工程、設施維護改善及緊急搶修工程。",
        honors: [
            { badge: "BNI榮譽", text: "BNI 富鼎分會工廠法規政策產業服務鏈核心成員。" },
            { badge: "行業榮譽", text: "乙級營造，公園處開口優質廠商、資金流穩健、包商資源充沛。" }
        ],
        cases: [
            { title: "公園處", problem: "緊急搶修。", win: "112、113、114年高雄3~6行政區一年消化完2年預算。" },
            { title: "楠O電子", problem: "補照(變更用途)。", win: "1530萬B棟8-9F室內裝修工程。" },
            { title: "公園改造工程", problem: "公園改造。", win: "睡蓮池公園、崇善公園、港興公園、孔宅兒童遊戲場。" },
        ],
        referral: {
            general: "50-100萬工程。",
            ideal: "國軍案件、興建廠房。",
            dream: "3000-9000萬統包案。",
            bad: "50萬以下工程、距高雄車程2小時以上外縣市工程。"
        },
        top3: ["營造土包", "監造工程顧問", "特登農地工廠顧問"]
    },
    {
        industry: "高資產銀行金融服務業",
        name: "李佳怡",
        company: "星展銀行",
        photo: "partner6.jpg",
        phone: "0900-000-006",
        email: "partner6@example.com",
        address: "台北市信義區松智路1號2樓",
        websiteLabel: "企業金融專頁",
        websiteUrl: "https://www.google.com",
        services: "高資產客戶財富管理、企業主資產配置、家族信託與傳承規劃、企業營運周轉金與廠房購置融資專案。",
        honors: [
            { badge: "BNI榮譽", text: "BNI 富鼎分會工廠法規政策產業服務鏈成員。" },
            { badge: "行業榮譽", text: "BNI 富鼎分會工廠法規政策產業服務鏈成員。" }
        ],
        cases: [
            { title: "新會員", problem: "導生計畫階段。", win: "導生計畫階段。" },
        ],
        referral: {
            general: "導生計畫階段。",
            ideal: "導生計畫階段。",
            dream: "導生計畫階段。",
            bad: "導生計畫階段。"
        },
        top3: ["地政士", "高資產顧問", "會計師／記帳士"]
    }
];

function setSafeText(id, text) {
    const el = document.getElementById(id);
    if (el) el.innerText = text || '';
}

function renderTeamGrid() {
    const container = document.getElementById('team-grid-container');
    if (!container) return;
    container.innerHTML = teamMembers.map((member, index) => `
        <div class="team-member-card" role="button" tabindex="0" onclick="openPartnerModal(${index})">
            <img src="${member.photo}" alt="${member.industry}" class="team-member-photo" onerror="this.src='https://ui-avatars.com/api/?name=${encodeURIComponent(member.industry)}&background=0f766e&color=fff&size=120'">
            <div class="team-member-industry">${member.industry}</div>
            <div class="team-member-name">${member.name}</div>
        </div>
    `).join('');
}

function openPartnerModal(index) {
    const member = teamMembers[index];
    if (!member) return;

    const photoEl = document.getElementById('p-photo');
    if (photoEl) {
        photoEl.src = member.photo;
        photoEl.onerror = function() {
            this.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(member.industry)}&background=0f766e&color=fff&size=150`;
        };
    }
    setSafeText('p-name', member.name);
    setSafeText('p-industry', member.industry);
    setSafeText('p-company', member.company);

    const cleanPhone = (member.phone || '').replace(/[^0-9+]/g, '');
    const phoneLink = document.getElementById('p-phone-link');
    if (phoneLink) {
        phoneLink.href = `tel:${cleanPhone}`;
        phoneLink.onclick = function() {
            if (typeof copyText === 'function') copyText(member.phone, `電話 (${member.phone}) 已複製`);
        };
    }
    setSafeText('p-phone-val', member.phone || '未提供');

    const emailLink = document.getElementById('p-email-link');
    if (emailLink) {
        emailLink.href = `mailto:${member.email || ''}`;
        emailLink.onclick = function() {
            if (typeof copyText === 'function') copyText(member.email, `信箱 (${member.email}) 已複製`);
        };
    }
    const shortEmail = member.email && member.email.length > 13 ? member.email.slice(0, 11) + '...' : (member.email || '未提供');
    setSafeText('p-email-val', shortEmail);

    const webLink = document.getElementById('p-website-link');
    if (webLink) webLink.href = member.websiteUrl || '#';
    setSafeText('p-website-label', member.websiteLabel || '點擊前往');
    setSafeText('p-website-val', member.websiteLabel || '點擊前往');

    const mapLink = document.getElementById('p-map-link');
    if (mapLink) {
        if (member.address) {
            mapLink.style.display = 'flex';
            mapLink.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(member.address)}`;
            setSafeText('p-address-val', member.address);
            setSafeText('p-address-label', member.address);
        } else {
            mapLink.style.display = 'none';
        }
    }

    setSafeText('p-services', member.services);

    const honorsEl = document.getElementById('p-honors-container');
    if (honorsEl) {
        honorsEl.innerHTML = (member.honors || []).map(h => `<div><strong>${h.badge}｜</strong>${h.text}</div>`).join('');
    }

    const casesEl = document.getElementById('p-cases-container');
    if (casesEl) {
        const caseNumbers = ['案例一', '案例二', '案例三', '案例四'];
        casesEl.innerHTML = (member.cases || []).map((c, idx) => `
            <div class="case-grid-item">
                <div class="case-grid-header">
                    <span class="case-num-badge">${caseNumbers[idx] || '案例' + (idx + 1)}</span>
                    <span class="case-grid-title">${c.title}</span>
                </div>
                <div class="case-detail-row"><strong>服務項目：</strong>${c.problem}</div>
                <div class="case-detail-win"><strong>服務項目：</strong>${c.win}</div>
            </div>
        `).join('');
    }

    const ref = member.referral || {};
    setSafeText('p-ref-general', ref.general);
    setSafeText('p-ref-ideal', ref.ideal);
    setSafeText('p-ref-dream', ref.dream);
    setSafeText('p-ref-bad', ref.bad);

    const top3El = document.getElementById('p-top3-container');
    if (top3El) {
        top3El.innerHTML = (member.top3 || []).map((role, idx) => `
            <div style="background: #ffffff; border: 1.5px solid #f59e0b; border-radius: 12px; padding: 12px 14px; display: flex; align-items: center; gap: 10px;">
                <span class="case-num-badge" style="background: #d97706;">TOP ${idx + 1}</span>
                <span style="font-size: 14px; font-weight: 800; color: #0f172a;">${role}</span>
            </div>
        `).join('');
    }

    const modal = document.getElementById('partnerModal');
    if (modal) {
        modal.style.display = 'block';
        modal.scrollTop = 0;
        document.body.style.overflow = 'hidden';
    }
}

window.openPartnerModal = openPartnerModal;
renderTeamGrid();
