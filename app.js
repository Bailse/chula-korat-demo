const STORAGE_KEY = 'chula_korat_prahut_demo_v2';

const SAMPLE_IMAGES = {
  pinkMilk: './assets/clue-pink-milk.jpg',
  koratCat: './assets/clue-korat-cat.jpg',
};

function createInitialData() {
  return {
    campers: [
      {
        camperCode: 'CK69-101',
        username: 'camper101',
        password: '1234',
        fullName: 'นางสาวพิมพ์ชนก สุขสวัสดิ์ (น้องพราว)',
        school: 'โรงเรียนสุรนารีวิทยา',
        grade: 'ชั้น ม.5',
        group: 'กลุ่ม 1 — ประตูชุมพล',
        colorName: 'สีชมพูจุฬาฯ',
        colorHex: '#f43f7a',
      },
      {
        camperCode: 'CK69-102',
        username: 'camper102',
        password: '1234',
        fullName: 'นายธนภัทร วัฒนากุล (น้องต้นน้ำ)',
        school: 'โรงเรียนราชสีมาวิทยาลัย',
        grade: 'ชั้น ม.6',
        group: 'กลุ่ม 2 — ผ้าไหมปักธงชัย',
        colorName: 'สีฟ้าสดใส',
        colorHex: '#0ea5e9',
      },
      {
        camperCode: 'CK69-103',
        username: 'camper103',
        password: '1234',
        fullName: 'นางสาวณัฐณิชา ศรีนคร (น้องข้าวฟ่าง)',
        school: 'โรงเรียนบุญวัฒนา',
        grade: 'ชั้น ม.4',
        group: 'กลุ่ม 3 — เขาใหญ่',
        colorName: 'สีเหลืองซันไชน์',
        colorHex: '#f59e0b',
      },
    ],
    staffUsers: [
      {
        username: 'staff_101',
        password: '1234',
        mentorName: 'พี่ภูมิ — นายภูมิภัทร รัตนากร',
        faculty: 'คณะวิศวกรรมศาสตร์ ชั้นปีที่ 3',
        codename: 'พี่รหัสสายเกียร์ #01',
        quotaNote: 'User ที่ 1/2 ของพี่ภูมิ (รับน้อง 2 คน • แยก 1 User ต่อน้อง)',
        assignedCamperCode: 'CK69-101',
        isRevealed: false,
      },
      {
        username: 'staff_102',
        password: '1234',
        mentorName: 'พี่ภูมิ — นายภูมิภัทร รัตนากร',
        faculty: 'คณะวิศวกรรมศาสตร์ ชั้นปีที่ 3',
        codename: 'พี่รหัสสายเกียร์ #02',
        quotaNote: 'User ที่ 2/2 ของพี่ภูมิ (รับน้อง 2 คน • แยก 1 User ต่อน้อง)',
        assignedCamperCode: 'CK69-102',
        isRevealed: false,
      },
      {
        username: 'staff_103',
        password: '1234',
        mentorName: 'พี่มิ้นท์ — นางสาวมนัสนันท์ ใจดี',
        faculty: 'คณะแพทยศาสตร์ ชั้นปีที่ 2',
        codename: 'พี่รหัสสายเสื้อกาวน์ #03',
        quotaNote: 'User ที่ 1/1 ของพี่มิ้นท์ (รับน้อง 1 คน • 1 User ต่อน้อง)',
        assignedCamperCode: 'CK69-103',
        isRevealed: true,
      },
    ],
    hints: [
      {
        id: 'h-101-1',
        camperCode: 'CK69-101',
        text: 'คำใบ้แรกมาแล้ว! พี่จบมาจากโรงเรียนในตัวเมืองโคราชใกล้ลานย่าโมเลย เวลาเรียนที่จุฬาฯ ชอบซื้อ "นมชมพูเย็น" วางคู่กับสมุดเลคเชอร์ตามรูปนี้ทุกบ่าย!',
        imageData: SAMPLE_IMAGES.pinkMilk,
        updatedAt: '10 ธ.ค. 69 • 09:15 น.',
      },
      {
        id: 'h-101-2',
        camperCode: 'CK69-101',
        text: 'คำใบ้ที่ 2: คณะของพี่อยู่ติดหอประชุมจุฬาฯ ในค่ายนี้พี่ใส่เสื้อสตาฟฝ่ายสวัสดิการ ลองมองหาพี่ที่พกกระติกน้ำสีชมพูดูนะ!',
        imageData: '',
        updatedAt: '10 ธ.ค. 69 • 11:40 น.',
      },
      {
        id: 'h-102-1',
        camperCode: 'CK69-102',
        text: 'สวัสดีครับน้องต้นน้ำ! พี่เป็นศิษย์เก่าราชสีมาวิทยาลัยเหมือนกัน ชอบเล่นบาสหลังเลิกเรียน และนั่งรถไฟกลับโคราชบ่อยมาก',
        imageData: '',
        updatedAt: '10 ธ.ค. 69 • 10:00 น.',
      },
      {
        id: 'h-103-1',
        camperCode: 'CK69-103',
        text: 'พี่เรียนอยู่ฝั่งโรงพยาบาลจุฬาฯ พกกระเป๋าผ้าสีชมพูพาสเทลและชอบแวะเล่นกับแมวสีสวาทแถวสวนในมหาลัย ดูรูปคำใบ้นี้ได้เลย!',
        imageData: SAMPLE_IMAGES.koratCat,
        updatedAt: '10 ธ.ค. 69 • 13:20 น.',
      },
    ],
  };
}

let memoryStore = null;

function loadStore() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (_) {}
  if (!memoryStore) memoryStore = createInitialData();
  saveStore(memoryStore);
  return memoryStore;
}

function saveStore(data) {
  memoryStore = data;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (_) {}
}

function formatNowThai() {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  return `วันนี้ • ${hh}:${mm} น.`;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const state = {
  loginRole: 'camper',
  currentUser: null,
  unlockedCamperCode: null,
  draftImageData: '',
};

const $ = (id) => document.getElementById(id);

function setLoginRole(role) {
  state.loginRole = role;
  const isCamper = role === 'camper';
  $('tab-role-camper').className = isCamper ? 'role-tab active-camper' : 'role-tab';
  $('tab-role-staff').className = !isCamper ? 'role-tab active-staff' : 'role-tab';
  $('login-username').placeholder = isCamper ? 'เช่น camper101' : 'เช่น staff_101';
  $('login-error').classList.add('hidden');
  renderDemoAccounts();
}

function renderDemoAccounts() {
  const store = loadStore();
  const isCamper = state.loginRole === 'camper';

  $('demo-panel-title').textContent = isCamper
    ? 'บัญชีตัวอย่าง: ลูกค่าย (น้องค่าย)'
    : 'บัญชีตัวอย่าง: พี่ค่าย (แยก 1 User ต่อน้อง 1 คน)';
  $('demo-panel-desc').textContent = isCamper
    ? 'เลือกบัญชีลูกค่ายเพื่อทดสอบการกรอกรหัสประจำตัวและเปิดอ่านคำใบ้'
    : 'พี่ค่ายที่รับน้องหลายคนจะแยก 1 User ต่อน้อง 1 คนตามจำนวนที่ตกลง';

  if (isCamper) {
    $('demo-accounts-container').innerHTML = store.campers
      .map(
        (c) => `
        <div class="demo-item">
          <div>
            <div style="display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap;">
              <strong style="font-size: 1rem;">${escapeHtml(c.fullName)}</strong>
              <span class="badge badge-pink">รหัส ${escapeHtml(c.camperCode)}</span>
            </div>
            <div style="font-size: 0.88rem; color: var(--text-muted); margin-top: 0.2rem;">
              Username: <strong>${escapeHtml(c.username)}</strong> • ${escapeHtml(c.school)} (${escapeHtml(c.grade)})
            </div>
          </div>
          <button type="button" class="btn btn-soft-pink btn-sm" data-quick-role="camper" data-quick-user="${escapeHtml(c.username)}">
            เข้าใช้งานทันที
          </button>
        </div>`
      )
      .join('');
  } else {
    $('demo-accounts-container').innerHTML = store.staffUsers
      .map((s) => {
        const camper = store.campers.find((c) => c.camperCode === s.assignedCamperCode);
        return `
        <div class="demo-item">
          <div>
            <div style="display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap;">
              <strong style="font-size: 1rem;">${escapeHtml(s.mentorName)}</strong>
              <span class="badge badge-amber">ดูแล ${escapeHtml(s.assignedCamperCode)}</span>
            </div>
            <div style="font-size: 0.88rem; color: var(--text-secondary); margin-top: 0.2rem;">
              Username: <strong>${escapeHtml(s.username)}</strong> → น้องรหัส: ${camper ? escapeHtml(camper.fullName) : ''}
            </div>
            <div style="font-size: 0.82rem; color: var(--text-muted); margin-top: 0.1rem;">
              ${escapeHtml(s.quotaNote)}
            </div>
          </div>
          <button type="button" class="btn btn-soft-pink btn-sm" data-quick-role="staff" data-quick-user="${escapeHtml(s.username)}">
            เข้าใช้งานทันที
          </button>
        </div>`;
      })
      .join('');
  }
}

function renderFourTilesHtml(camper) {
  return `
    <div class="profile-tile">
      <div class="profile-tile-label">โรงเรียน (รร.)</div>
      <div class="profile-tile-value">${escapeHtml(camper.school)}</div>
    </div>
    <div class="profile-tile">
      <div class="profile-tile-label">ชั้นปี</div>
      <div class="profile-tile-value">${escapeHtml(camper.grade)}</div>
    </div>
    <div class="profile-tile">
      <div class="profile-tile-label">กลุ่ม</div>
      <div class="profile-tile-value">${escapeHtml(camper.group)}</div>
    </div>
    <div class="profile-tile">
      <div class="profile-tile-label">สีประจำกลุ่ม</div>
      <div class="profile-tile-value">
        <span class="color-swatch" style="background-color: ${escapeHtml(camper.colorHex)};"></span>
        <span>${escapeHtml(camper.colorName)}</span>
      </div>
    </div>
  `;
}

function renderCamperView() {
  const store = loadStore();
  const camperUser = store.campers.find((c) => c.username === state.currentUser.data.username);
  $('camper-welcome-title').textContent = `สวัสดี! บัญชีผู้ใช้งาน ${camperUser.username}`;
  $('btn-autofill-own-code').textContent = `ใช้รหัสของฉัน (${camperUser.camperCode})`;

  if (!state.unlockedCamperCode) {
    $('camper-result-panel').classList.add('hidden');
    return;
  }

  const camper = store.campers.find((c) => c.camperCode === state.unlockedCamperCode);
  const mentor = store.staffUsers.find((s) => s.assignedCamperCode === camper.camperCode);
  const hints = store.hints.filter((h) => h.camperCode === camper.camperCode);

  $('camper-result-panel').classList.remove('hidden');
  $('profile-code-badge').textContent = `รหัสประจำตัวลูกค่าย: ${camper.camperCode}`;
  $('profile-camper-name').textContent = camper.fullName;
  $('camper-profile-tiles').innerHTML = renderFourTilesHtml(camper);

  const banner = $('camper-prahut-banner');
  if (mentor && mentor.isRevealed) {
    banner.className = 'card card-tinted-mint';
    banner.innerHTML = `
      <span class="badge badge-mint" style="margin-bottom: 0.65rem;">เปิดเฉลยสายรหัสแล้ว!</span>
      <h3 class="section-heading">${escapeHtml(mentor.mentorName)}</h3>
      <p class="section-sub" style="color: var(--mint-text); font-weight: 600;">${escapeHtml(mentor.faculty)}</p>
      <p class="section-sub">ยินดีต้อนรับน้องรหัสเข้าสู่สายรหัสค่าย Chula Korat อย่างเป็นทางการนะ!</p>
    `;
  } else {
    banner.className = 'card card-tinted-amber';
    banner.innerHTML = `
      <span class="badge badge-amber" style="margin-bottom: 0.65rem;">กำลังอยู่ในช่วงทายคำใบ้</span>
      <h3 class="section-heading">${mentor ? escapeHtml(mentor.codename) : 'พี่รหัสปริศนา'}</h3>
      <p class="section-sub">ตัวจริงของพี่รหัสยังถูกซ่อนไว้ ลองอ่านคำใบ้ด้านล่างเพื่อตามหาพี่รหัสของคุณในวันเฉลยสายรหัส!</p>
    `;
  }

  if (hints.length === 0) {
    $('camper-hints-list').innerHTML = `
      <div class="card" style="text-align: center; color: var(--text-muted);">
        พี่รหัสกำลังเตรียมเขียนคำใบ้แรกให้คุณอยู่ รอติดตามเร็วๆ นี้นะ!
      </div>`;
  } else {
    $('camper-hints-list').innerHTML = hints
      .map(
        (h, idx) => `
        <article class="hint-card">
          <div class="hint-card-top">
            <span class="badge badge-pink">คำใบ้ที่ #${idx + 1}</span>
            <span style="font-size: 0.85rem; color: var(--text-muted);">${escapeHtml(h.updatedAt)}</span>
          </div>
          ${h.text ? `<p class="hint-body-text">${escapeHtml(h.text)}</p>` : ''}
          ${
            h.imageData
              ? `<div class="hint-photo-frame">
                   <img src="${escapeHtml(h.imageData)}" alt="รูปประกอบคำใบ้ที่ ${idx + 1}" class="hint-photo" data-zoom-src="${escapeHtml(h.imageData)}" />
                 </div>`
              : ''
          }
        </article>`
      )
      .join('');
  }
}

function renderStaffView() {
  const store = loadStore();
  const staff = store.staffUsers.find((s) => s.username === state.currentUser.data.username);
  const camper = store.campers.find((c) => c.camperCode === staff.assignedCamperCode);
  const hints = store.hints.filter((h) => h.camperCode === staff.assignedCamperCode);

  $('staff-quota-badge').textContent = staff.quotaNote;
  $('staff-welcome-title').textContent = `${staff.mentorName} (${staff.username})`;
  $('staff-pair-desc').textContent = `ดูแลน้องรหัส: ${camper.fullName} • รหัสประจำตัว ${camper.camperCode}`;
  $('staff-assigned-camper-tiles').innerHTML = renderFourTilesHtml(camper);

  const revealBtn = $('btn-toggle-reveal');
  if (staff.isRevealed) {
    revealBtn.textContent = 'เปิดเฉลยพี่รหัสแล้ว (กดเพื่อซ่อน)';
    revealBtn.className = 'btn btn-primary btn-sm';
  } else {
    revealBtn.textContent = 'ยังซ่อนชื่อพี่รหัสอยู่ (กดเพื่อเปิดเฉลย)';
    revealBtn.className = 'btn btn-secondary btn-sm';
  }

  $('staff-hints-count-desc').textContent = `มีทั้งหมด ${hints.length} คำใบ้ (น้องรหัสจะเปิดอ่านได้แบบ Read-only เมื่อกรอกรหัส ${camper.camperCode})`;

  if (hints.length === 0) {
    $('staff-hints-list').innerHTML = `
      <div class="card" style="text-align: center; color: var(--text-muted);">
        ยังไม่มีคำใบ้สำหรับน้องคนนี้ เขียนคำใบ้ข้อแรกจากกล่องด้านบนได้เลย!
      </div>`;
  } else {
    $('staff-hints-list').innerHTML = hints
      .map(
        (h, idx) => `
        <article class="hint-card">
          <div class="hint-card-top">
            <div style="display: flex; align-items: center; gap: 0.65rem; flex-wrap: wrap;">
              <span class="badge badge-pink">คำใบ้ที่ #${idx + 1}</span>
              <span style="font-size: 0.85rem; color: var(--text-muted);">${escapeHtml(h.updatedAt)}</span>
            </div>
            <div style="display: flex; gap: 0.5rem;">
              <button type="button" class="btn btn-secondary btn-sm" data-edit-hint="${escapeHtml(h.id)}">แก้ไข</button>
              <button type="button" class="btn btn-danger btn-sm" data-delete-hint="${escapeHtml(h.id)}">ลบ</button>
            </div>
          </div>
          ${h.text ? `<p class="hint-body-text">${escapeHtml(h.text)}</p>` : ''}
          ${
            h.imageData
              ? `<div class="hint-photo-frame">
                   <img src="${escapeHtml(h.imageData)}" alt="รูปประกอบคำใบ้ที่ ${idx + 1}" class="hint-photo" data-zoom-src="${escapeHtml(h.imageData)}" />
                 </div>`
              : ''
          }
        </article>`
      )
      .join('');
  }
}

function renderApp() {
  renderDemoAccounts();

  if (!state.currentUser) {
    $('view-login').classList.remove('hidden');
    $('view-camper').classList.add('hidden');
    $('view-staff').classList.add('hidden');
    $('session-badge').classList.add('hidden');
    $('btn-logout').classList.add('hidden');
    return;
  }

  $('view-login').classList.add('hidden');
  $('session-badge').classList.remove('hidden');
  $('btn-logout').classList.remove('hidden');

  if (state.currentUser.role === 'camper') {
    $('session-badge').textContent = `ลูกค่าย: ${state.currentUser.data.username}`;
    $('session-badge').className = 'badge badge-pink';
    $('view-camper').classList.remove('hidden');
    $('view-staff').classList.add('hidden');
    renderCamperView();
  } else {
    $('session-badge').textContent = `พี่ค่าย: ${state.currentUser.data.username}`;
    $('session-badge').className = 'badge badge-amber';
    $('view-staff').classList.remove('hidden');
    $('view-camper').classList.add('hidden');
    renderStaffView();
  }
}

function performLogin(role, username, password) {
  const store = loadStore();
  const cleanUser = username.trim().toLowerCase();

  if (role === 'camper') {
    const found = store.campers.find(
      (c) => c.username.toLowerCase() === cleanUser && c.password === password
    );
    if (!found) {
      $('login-error').textContent = 'ชื่อผู้ใช้งานหรือรหัสผ่านลูกค่ายไม่ถูกต้อง (รหัสผ่านตัวอย่างคือ 1234)';
      $('login-error').classList.remove('hidden');
      return;
    }
    state.currentUser = { role: 'camper', data: found };
    state.unlockedCamperCode = null;
    $('input-camper-code').value = '';
    $('camper-lookup-error').classList.add('hidden');
  } else {
    const found = store.staffUsers.find(
      (s) => s.username.toLowerCase() === cleanUser && s.password === password
    );
    if (!found) {
      $('login-error').textContent = 'ชื่อผู้ใช้งานหรือรหัสผ่านพี่ค่ายไม่ถูกต้อง (รหัสผ่านตัวอย่างคือ 1234)';
      $('login-error').classList.remove('hidden');
      return;
    }
    state.currentUser = { role: 'staff', data: found };
    resetHintForm();
  }

  $('login-error').classList.add('hidden');
  renderApp();
}

function setDraftImage(dataUrl) {
  state.draftImageData = dataUrl || '';
  if (state.draftImageData) {
    $('hint-image-preview').src = state.draftImageData;
    $('hint-image-preview-wrap').classList.remove('hidden');
  } else {
    $('hint-image-preview').src = '';
    $('hint-image-preview-wrap').classList.add('hidden');
    $('hint-image-input').value = '';
  }
}

function resetHintForm() {
  $('editing-hint-id').value = '';
  $('hint-text-input').value = '';
  setDraftImage('');
  $('hint-form-title').textContent = 'เขียนคำใบ้ใหม่ให้น้องรหัส';
  $('btn-save-hint').textContent = '+ บันทึกคำใบ้';
  $('btn-cancel-edit').classList.add('hidden');
  $('hint-form-error').classList.add('hidden');
}

function handleFileSelect(file) {
  if (!file || !file.type.startsWith('image/')) return;
  const reader = new FileReader();
  reader.onload = (ev) => {
    const img = new Image();
    img.onload = () => {
      const maxW = 720;
      let { width, height } = img;
      if (width > maxW) {
        height = Math.round((height * maxW) / width);
        width = maxW;
      }
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      canvas.getContext('2d').drawImage(img, 0, 0, width, height);
      setDraftImage(canvas.toDataURL('image/jpeg', 0.82));
    };
    img.src = ev.target.result;
  };
  reader.readAsDataURL(file);
}

$('tab-role-camper').addEventListener('click', () => setLoginRole('camper'));
$('tab-role-staff').addEventListener('click', () => setLoginRole('staff'));

$('login-form').addEventListener('submit', (e) => {
  e.preventDefault();
  performLogin(state.loginRole, $('login-username').value, $('login-password').value);
});

$('btn-logout').addEventListener('click', () => {
  state.currentUser = null;
  state.unlockedCamperCode = null;
  resetHintForm();
  renderApp();
});

$('btn-reset-demo').addEventListener('click', (e) => {
  const btn = e.currentTarget;
  if (btn.getAttribute('data-confirm') !== '1') {
    btn.setAttribute('data-confirm', '1');
    btn.textContent = 'คลิกซ้ำเพื่อยืนยันรีเซ็ต';
    setTimeout(() => {
      btn.removeAttribute('data-confirm');
      btn.textContent = 'รีเซ็ตข้อมูลตัวอย่าง';
    }, 3000);
    return;
  }
  btn.removeAttribute('data-confirm');
  btn.textContent = 'รีเซ็ตข้อมูลตัวอย่าง';
  saveStore(createInitialData());
  state.currentUser = null;
  state.unlockedCamperCode = null;
  resetHintForm();
  renderApp();
});

$('btn-autofill-own-code').addEventListener('click', () => {
  if (state.currentUser && state.currentUser.role === 'camper') {
    $('input-camper-code').value = state.currentUser.data.camperCode;
    $('camper-lookup-form').requestSubmit();
  }
});

$('camper-lookup-form').addEventListener('submit', (e) => {
  e.preventDefault();
  if (!state.currentUser || state.currentUser.role !== 'camper') return;
  const entered = $('input-camper-code').value.trim().toUpperCase();
  const ownCode = state.currentUser.data.camperCode.toUpperCase();

  if (!entered) {
    $('camper-lookup-error').textContent = 'กรุณากรอกรหัสประจำตัวลูกค่ายของคุณ';
    $('camper-lookup-error').classList.remove('hidden');
    return;
  }
  if (entered !== ownCode) {
    $('camper-lookup-error').textContent = `รหัส "${entered}" ไม่ตรงกับบัญชีของคุณ (รหัสประจำตัวของคุณคือ ${ownCode})`;
    $('camper-lookup-error').classList.remove('hidden');
    state.unlockedCamperCode = null;
    renderCamperView();
    return;
  }

  $('camper-lookup-error').classList.add('hidden');
  state.unlockedCamperCode = state.currentUser.data.camperCode;
  renderCamperView();
});

$('btn-toggle-reveal').addEventListener('click', () => {
  if (!state.currentUser || state.currentUser.role !== 'staff') return;
  const store = loadStore();
  const staff = store.staffUsers.find((s) => s.username === state.currentUser.data.username);
  if (staff) {
    staff.isRevealed = !staff.isRevealed;
    saveStore(store);
    renderStaffView();
  }
});

$('btn-switch-camper-preview').addEventListener('click', () => {
  if (!state.currentUser || state.currentUser.role !== 'staff') return;
  const store = loadStore();
  const staff = store.staffUsers.find((s) => s.username === state.currentUser.data.username);
  const camper = store.campers.find((c) => c.camperCode === staff.assignedCamperCode);
  if (camper) {
    performLogin('camper', camper.username, camper.password);
  }
});

$('upload-dropzone').addEventListener('click', () => $('hint-image-input').click());
$('upload-dropzone').addEventListener('dragover', (e) => e.preventDefault());
$('upload-dropzone').addEventListener('drop', (e) => {
  e.preventDefault();
  if (e.dataTransfer.files && e.dataTransfer.files[0]) {
    handleFileSelect(e.dataTransfer.files[0]);
  }
});
$('hint-image-input').addEventListener('change', (e) => {
  if (e.target.files && e.target.files[0]) {
    handleFileSelect(e.target.files[0]);
  }
});

$('btn-sample-img-1').addEventListener('click', () => setDraftImage(SAMPLE_IMAGES.pinkMilk));
$('btn-sample-img-2').addEventListener('click', () => setDraftImage(SAMPLE_IMAGES.koratCat));
$('btn-remove-attached-img').addEventListener('click', () => setDraftImage(''));
$('btn-cancel-edit').addEventListener('click', resetHintForm);

$('hint-crud-form').addEventListener('submit', (e) => {
  e.preventDefault();
  if (!state.currentUser || state.currentUser.role !== 'staff') return;

  const text = $('hint-text-input').value.trim();
  const imageData = state.draftImageData;

  if (!text && !imageData) {
    $('hint-form-error').textContent = 'กรุณาพิมพ์ข้อความคำใบ้ หรือแนบรูปภาพอย่างน้อย 1 อย่าง';
    $('hint-form-error').classList.remove('hidden');
    return;
  }

  const store = loadStore();
  const staff = store.staffUsers.find((s) => s.username === state.currentUser.data.username);
  const editId = $('editing-hint-id').value;

  if (editId) {
    const target = store.hints.find((h) => h.id === editId && h.camperCode === staff.assignedCamperCode);
    if (target) {
      target.text = text;
      target.imageData = imageData;
      target.updatedAt = `${formatNowThai()} (แก้ไขแล้ว)`;
    }
  } else {
    store.hints.push({
      id: `h-${Date.now()}`,
      camperCode: staff.assignedCamperCode,
      text,
      imageData,
      updatedAt: formatNowThai(),
    });
  }

  saveStore(store);
  resetHintForm();
  renderStaffView();
});

document.addEventListener('click', (e) => {
  const quickBtn = e.target.closest('[data-quick-user]');
  if (quickBtn) {
    const role = quickBtn.getAttribute('data-quick-role');
    const user = quickBtn.getAttribute('data-quick-user');
    setLoginRole(role);
    $('login-username').value = user;
    $('login-password').value = '1234';
    performLogin(role, user, '1234');
    return;
  }

  const editBtn = e.target.closest('[data-edit-hint]');
  if (editBtn) {
    const hintId = editBtn.getAttribute('data-edit-hint');
    const store = loadStore();
    const found = store.hints.find((h) => h.id === hintId);
    if (found) {
      $('editing-hint-id').value = found.id;
      $('hint-text-input').value = found.text;
      setDraftImage(found.imageData);
      $('hint-form-title').textContent = 'แก้ไขคำใบ้เดิม';
      $('btn-save-hint').textContent = 'บันทึกการแก้ไข';
      $('btn-cancel-edit').classList.remove('hidden');
      $('hint-form-error').classList.add('hidden');
      $('hint-text-input').scrollIntoView({ behavior: 'smooth', block: 'center' });
      $('hint-text-input').focus();
    }
    return;
  }

  const delBtn = e.target.closest('[data-delete-hint]');
  if (delBtn) {
    const hintId = delBtn.getAttribute('data-delete-hint');
    if (delBtn.getAttribute('data-confirming') !== 'true') {
      delBtn.setAttribute('data-confirming', 'true');
      delBtn.textContent = 'ยืนยันลบ?';
      setTimeout(() => {
        if (delBtn.isConnected) {
          delBtn.removeAttribute('data-confirming');
          delBtn.textContent = 'ลบ';
        }
      }, 3000);
      return;
    }
    const store = loadStore();
    store.hints = store.hints.filter((h) => h.id !== hintId);
    saveStore(store);
    if ($('editing-hint-id').value === hintId) resetHintForm();
    renderStaffView();
    return;
  }

  const zoomImg = e.target.closest('[data-zoom-src]');
  if (zoomImg) {
    $('lightbox-img').src = zoomImg.getAttribute('data-zoom-src');
    $('image-lightbox').classList.remove('hidden');
  }
});

$('btn-close-lightbox').addEventListener('click', () => $('image-lightbox').classList.add('hidden'));
$('image-lightbox').addEventListener('click', (e) => {
  if (e.target === $('image-lightbox')) $('image-lightbox').classList.add('hidden');
});

setLoginRole('camper');
renderApp();
