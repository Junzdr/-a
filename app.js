// =========================================================================
// GeoMaster 12 — Application Logic & Random Exam Generator
// =========================================================================

const STORAGE_KEY = 'geomaster12_progress_v2';
const EXAM_STORAGE_KEY = 'geomaster12_exam_v1';
const THEME_STORAGE_KEY = 'geomaster12_theme';
const USER_STORAGE_KEY = 'geomaster12_user_v1';
const REPORT_STORAGE_KEY = 'geomaster12_reports_v1';
const REPORT_THRESHOLD = 4;

const EXAM_FORMAT = {
    mcq: 16,   // 16 × 0.25 = 4.0đ
    tf: 4,     // 4 × 1.0  = 4.0đ (0.1 / 0.25 / 0.5 / 1.0)
    short: 4   // 4 × 0.5  = 2.0đ
};

const state = {
    currentView: 'practice', // 'practice' | 'exam' | 'mistakes' | 'analytics'
    currentTopicId: 1,
    practiceMode: 'instant', // 'exam' | 'instant'
    partFilter: 'all',       // 'all' | 'mcq' | 'tf' | 'short' | 'flagged'
    mistakeTab: 'wrong',     // 'wrong' | 'flagged'

    // Lưu câu trả lời theo key: "t{topicId}_{type}_{num}"
    answers: {},
    gradedTopics: {},
    instantGraded: {},
    mistakes: {},
    flags: {},
    notes: {},

    currentStreak: 0,
    bestStreak: 0,

    // Đồng hồ luyện tập chung
    timerSeconds: 0,
    timerRunning: false,
    timerInterval: null,

    // Modal ghi chú
    activeNoteKey: null,

    // Người dùng & thông báo đầu trang
    username: '',
    disclaimerAccepted: false,

    // Báo sai đáp án (Report) & tự động sửa khi đủ 4 lượt
    reports: {},         // { [qKey]: [{ userKey, displayName, suggestedAnswer, answerSignature, reason, createdAt }] }
    answerOverrides: {}, // { [qKey]: { answer, voteCount, totalReports, originalAnswer, updatedAt } }
    activeReport: null,

    // Trạng thái Đề thi ngẫu nhiên
    examSelectedTopics: [],
    currentExam: null,
    examHistory: [],
    examTimerInterval: null
};

// =========================================================================
// 1. LƯU TRỮ LOCALSTORAGE
// =========================================================================
function saveToLocalStorage() {
    try {
        const payload = {
            answers: state.answers,
            gradedTopics: state.gradedTopics,
            instantGraded: state.instantGraded,
            mistakes: state.mistakes,
            flags: state.flags,
            notes: state.notes,
            currentStreak: state.currentStreak,
            bestStreak: state.bestStreak,
            currentTopicId: state.currentTopicId,
            practiceMode: state.practiceMode
        };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch (e) { /* Bỏ qua nếu trình duyệt chặn storage */ }
}

function loadFromLocalStorage() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return;
        const parsed = JSON.parse(raw);
        state.answers = parsed.answers || {};
        state.gradedTopics = parsed.gradedTopics || {};
        state.instantGraded = parsed.instantGraded || {};
        state.mistakes = parsed.mistakes || {};
        state.flags = parsed.flags || {};
        state.notes = parsed.notes || {};
        state.currentStreak = parsed.currentStreak || 0;
        state.bestStreak = parsed.bestStreak || 0;
        if (parsed.currentTopicId) state.currentTopicId = parsed.currentTopicId;
        if (parsed.practiceMode) state.practiceMode = parsed.practiceMode;
    } catch (e) { /* Bỏ qua lỗi đọc storage */ }
}

function saveExamStorage() {
    try {
        localStorage.setItem(EXAM_STORAGE_KEY, JSON.stringify({
            examSelectedTopics: state.examSelectedTopics,
            currentExam: state.currentExam,
            examHistory: state.examHistory
        }));
    } catch (e) { /* ignore */ }
}

function loadExamStorage() {
    try {
        const raw = localStorage.getItem(EXAM_STORAGE_KEY);
        if (!raw) {
            state.examSelectedTopics = TOPICS_DATA.map(t => t.id);
            return;
        }
        const parsed = JSON.parse(raw);
        state.examSelectedTopics = Array.isArray(parsed.examSelectedTopics) && parsed.examSelectedTopics.length
            ? parsed.examSelectedTopics
            : TOPICS_DATA.map(t => t.id);
        state.currentExam = parsed.currentExam || null;
        state.examHistory = Array.isArray(parsed.examHistory) ? parsed.examHistory : [];
    } catch (e) {
        state.examSelectedTopics = TOPICS_DATA.map(t => t.id);
    }
}

function loadTheme() {
    try {
        const saved = localStorage.getItem(THEME_STORAGE_KEY);
        const isDark = saved === 'dark';
        document.documentElement.classList.toggle('dark', isDark);
        document.documentElement.classList.toggle('light', !isDark);
        const btn = document.getElementById('theme-btn');
        if (btn) btn.textContent = isDark ? '☀️' : '🌙';
    } catch (e) { /* ignore */ }
}

function normalizeUsernameKey(name) {
    return String(name || '').trim().replace(/\s+/g, ' ').toLowerCase();
}

function saveUserStorage() {
    try {
        localStorage.setItem(USER_STORAGE_KEY, JSON.stringify({
            username: state.username,
            disclaimerAccepted: state.disclaimerAccepted
        }));
    } catch (e) { /* ignore */ }
}

function loadUserStorage() {
    try {
        const raw = localStorage.getItem(USER_STORAGE_KEY);
        if (!raw) return;
        const parsed = JSON.parse(raw);
        state.username = typeof parsed.username === 'string' ? parsed.username.trim().replace(/\s+/g, ' ') : '';
        state.disclaimerAccepted = Boolean(parsed.disclaimerAccepted);
    } catch (e) { /* ignore */ }
}

function saveReportStorage() {
    try {
        localStorage.setItem(REPORT_STORAGE_KEY, JSON.stringify({
            reports: state.reports,
            answerOverrides: state.answerOverrides
        }));
    } catch (e) { /* ignore */ }
}

function loadReportStorage() {
    try {
        const raw = localStorage.getItem(REPORT_STORAGE_KEY);
        if (!raw) return;
        const parsed = JSON.parse(raw);
        state.reports = parsed.reports && typeof parsed.reports === 'object' ? parsed.reports : {};
        state.answerOverrides = parsed.answerOverrides && typeof parsed.answerOverrides === 'object' ? parsed.answerOverrides : {};
    } catch (e) { /* ignore */ }
}

// =========================================================================
// 1B. ĐÁP ÁN HIỆU LỰC, TÀI KHOẢN & HỆ THỐNG REPORT (TỰ SỬA KHI ĐỦ 4 LƯỢT)
// =========================================================================
function getOriginalAnswer(topicId, type, num) {
    const topic = getTopicById(topicId);
    if (!topic) return null;
    if (type === 'mcq') {
        const item = topic.mcq.find(x => x[0] === num);
        return item ? item[1] : null;
    }
    if (type === 'tf') {
        const item = topic.tf.find(x => x.num === num);
        return item ? { ...item.ans } : null;
    }
    if (type === 'short') {
        const item = topic.short.find(x => x.num === num);
        return item ? item.ans : null;
    }
    return null;
}

function getEffectiveAnswer(topicId, type, num) {
    const qKey = getQKey(topicId, type, num);
    const ov = state.answerOverrides[qKey];
    if (ov && ov.answer !== undefined && ov.answer !== null) {
        return type === 'tf' ? { ...ov.answer } : ov.answer;
    }
    return getOriginalAnswer(topicId, type, num);
}

function getAnswerSignature(type, ans) {
    if (type === 'mcq') return String(ans || '').trim().toUpperCase();
    if (type === 'tf') {
        if (!ans || typeof ans !== 'object') return '';
        return ['a', 'b', 'c', 'd'].map(k => (ans[k] ? '1' : '0')).join('');
    }
    if (type === 'short') return normalizeShortAnswer(ans);
    return String(ans || '');
}

function formatAnswerDisplay(type, ans, unit = '') {
    if (ans === null || ans === undefined || ans === '') return '—';
    if (type === 'mcq') return String(ans).toUpperCase();
    if (type === 'tf') {
        return ['a', 'b', 'c', 'd'].map(k => `${k})${ans[k] ? 'Đ' : 'S'}`).join(' ');
    }
    if (type === 'short') return unit ? `${ans} ${unit}` : String(ans);
    return String(ans);
}

function hasUserReported(qKey) {
    const uKey = normalizeUsernameKey(state.username);
    if (!uKey) return false;
    const list = state.reports[qKey];
    if (!Array.isArray(list)) return false;
    return list.some(r => r.userKey === uKey);
}

function updateHeaderUserUI() {
    const el = document.getElementById('header-username');
    if (el) el.textContent = state.username || 'Chưa đặt tên';
}

function showWelcomeModal() {
    const input = document.getElementById('welcome-username-input');
    const err = document.getElementById('welcome-username-error');
    if (input) input.value = state.username || '';
    if (err) {
        err.textContent = '';
        err.classList.add('hidden');
    }
    toggleModal('welcome-modal', true);
    setTimeout(() => { if (input) input.focus(); }, 60);
}

function validateUsername(raw) {
    const clean = String(raw || '').trim().replace(/\s+/g, ' ');
    if (clean.length < 2) return { ok: false, msg: 'Vui lòng nhập tên người dùng ít nhất 2 ký tự.' };
    if (clean.length > 30) return { ok: false, msg: 'Tên người dùng tối đa 30 ký tự.' };
    return { ok: true, value: clean };
}

function handleWelcomeSubmit(event) {
    event.preventDefault();
    const input = document.getElementById('welcome-username-input');
    const err = document.getElementById('welcome-username-error');
    const check = validateUsername(input.value);
    if (!check.ok) {
        err.textContent = check.msg;
        err.classList.remove('hidden');
        input.focus();
        return;
    }
    state.username = check.value;
    state.disclaimerAccepted = true;
    saveUserStorage();
    updateHeaderUserUI();
    toggleModal('welcome-modal', false);
    showToast(`Chào mừng ${state.username}! Chúc bạn ôn tập hiệu quả 🌱`, 'success');
}

function openUserModal() {
    const input = document.getElementById('user-modal-input');
    const err = document.getElementById('user-modal-error');
    if (input) input.value = state.username || '';
    if (err) {
        err.textContent = '';
        err.classList.add('hidden');
    }
    const uKey = normalizeUsernameKey(state.username);
    const myCount = uKey
        ? Object.values(state.reports).filter(list => Array.isArray(list) && list.some(r => r.userKey === uKey)).length
        : 0;
    const autoCount = Object.keys(state.answerOverrides).length;
    const myEl = document.getElementById('user-stat-my-reports');
    const autoEl = document.getElementById('user-stat-auto-updated');
    if (myEl) myEl.textContent = myCount;
    if (autoEl) autoEl.textContent = autoCount;
    toggleModal('user-modal', true);
}

function handleUpdateUsername(event) {
    event.preventDefault();
    const input = document.getElementById('user-modal-input');
    const err = document.getElementById('user-modal-error');
    const check = validateUsername(input.value);
    if (!check.ok) {
        err.textContent = check.msg;
        err.classList.remove('hidden');
        input.focus();
        return;
    }
    state.username = check.value;
    state.disclaimerAccepted = true;
    saveUserStorage();
    updateHeaderUserUI();
    toggleModal('user-modal', false);
    showToast(`Đã cập nhật tên người dùng: ${state.username}`, 'success');
}

function openWelcomeFromUserModal() {
    toggleModal('user-modal', false);
    showWelcomeModal();
}

function renderReportButton(topicId, type, num) {
    const qKey = getQKey(topicId, type, num);
    const count = Array.isArray(state.reports[qKey]) ? state.reports[qKey].length : 0;
    const hasOverride = Boolean(state.answerOverrides[qKey]);
    const reportedByMe = hasUserReported(qKey);

    let cls = 'text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40';
    if (hasOverride) {
        cls = 'text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60';
    } else if (reportedByMe) {
        cls = 'text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60';
    } else if (count > 0) {
        cls = 'text-rose-600 dark:text-rose-400 bg-rose-50/80 dark:bg-rose-950/30';
    }

    const badge = count > 0 ? `<span class="font-mono text-[10px] font-bold">${count}/${REPORT_THRESHOLD}</span>` : '';
    return `<button onclick="openReportModal(${topicId}, '${type}', ${num})" class="px-1.5 py-1 rounded-lg text-xs inline-flex items-center gap-1 transition no-print ${cls}" title="Report đáp án / Góp ý sửa lỗi"><span>⚑</span>${badge}</button>`;
}

function renderOverrideBadge(qKey, type, unit = '') {
    const ov = state.answerOverrides[qKey];
    if (!ov) return '';
    return `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/70" title="Tự động cập nhật sau ${ov.totalReports} lượt report (đáp án gốc: ${escapeHtml(formatAnswerDisplay(type, ov.originalAnswer, unit))})">✓ Đã sửa (${ov.voteCount}/${ov.totalReports})</span>`;
}

function recomputeReportOverride(qKey) {
    const list = state.reports[qKey];
    if (!Array.isArray(list) || list.length < REPORT_THRESHOLD) return { updated: false };

    const { topicId, type, num } = parseQKey(qKey);
    const originalAnswer = getOriginalAnswer(topicId, type, num);

    const tally = {};
    list.forEach((r, idx) => {
        const sig = r.answerSignature || getAnswerSignature(type, r.suggestedAnswer);
        if (!sig) return;
        if (!tally[sig]) {
            tally[sig] = { count: 0, lastIdx: idx, answer: r.suggestedAnswer };
        }
        tally[sig].count++;
        tally[sig].lastIdx = idx;
        tally[sig].answer = r.suggestedAnswer;
    });

    const entries = Object.values(tally);
    if (!entries.length) return { updated: false };

    entries.sort((a, b) => (b.count - a.count) || (b.lastIdx - a.lastIdx));
    const winner = entries[0];
    const prevSig = state.answerOverrides[qKey]
        ? getAnswerSignature(type, state.answerOverrides[qKey].answer)
        : getAnswerSignature(type, originalAnswer);
    const winSig = getAnswerSignature(type, winner.answer);

    state.answerOverrides[qKey] = {
        answer: type === 'tf' ? { ...winner.answer } : winner.answer,
        voteCount: winner.count,
        totalReports: list.length,
        originalAnswer: type === 'tf' ? { ...originalAnswer } : originalAnswer,
        updatedAt: Date.now()
    };

    // Đồng bộ lại trạng thái đúng/sai cho câu đã chấm (nếu người dùng đã làm)
    if (isQuestionGraded(topicId, qKey)) {
        const ev = evaluateQuestion(topicId, type, num);
        if (ev.status === 'correct' && state.mistakes[qKey]) {
            state.mistakes[qKey].mastered = true;
        } else if (ev.status === 'wrong') {
            if (!state.mistakes[qKey]) {
                state.mistakes[qKey] = { wrongCount: 1, mastered: false, lastWrongAt: Date.now() };
            } else {
                state.mistakes[qKey].mastered = false;
            }
        }
    }

    return {
        updated: true,
        changed: winSig !== prevSig,
        winnerAnswer: winner.answer,
        voteCount: winner.count,
        totalReports: list.length
    };
}

function openReportModal(topicId, type, num) {
    if (!state.username) {
        showToast('Vui lòng nhập tên người dùng trước khi report đáp án!', 'warning');
        showWelcomeModal();
        return;
    }

    const qKey = getQKey(topicId, type, num);
    const effective = getEffectiveAnswer(topicId, type, num);
    const topic = getTopicById(topicId);
    const shortItem = type === 'short' ? topic.short.find(x => x.num === num) : null;
    const unit = shortItem ? shortItem.unit : '';

    state.activeReport = {
        topicId,
        type,
        num,
        qKey,
        unit,
        selectedMcq: type === 'mcq' ? '' : null,
        selectedTf: type === 'tf' ? { ...effective } : null
    };

    const partName = type === 'mcq' ? 'Phần I' : (type === 'tf' ? 'Phần II' : 'Phần III');
    document.getElementById('report-modal-title').textContent = `Report • Chuyên đề ${topicId} (${partName} - Câu ${num})`;
    document.getElementById('report-current-user').textContent = state.username;
    document.getElementById('report-reason-input').value = '';

    renderReportModalContent();
    toggleModal('report-modal', true);
}

function selectReportMcq(letter) {
    if (!state.activeReport || state.activeReport.type !== 'mcq') return;
    state.activeReport.selectedMcq = letter;
    renderReportAnswerControl();
}

function selectReportTf(subKey, boolVal) {
    if (!state.activeReport || state.activeReport.type !== 'tf') return;
    state.activeReport.selectedTf[subKey] = boolVal;
    renderReportAnswerControl();
}

function renderReportAnswerControl() {
    const ar = state.activeReport;
    const box = document.getElementById('report-answer-control');
    if (!ar || !box) return;

    const currentEff = getEffectiveAnswer(ar.topicId, ar.type, ar.num);

    if (ar.type === 'mcq') {
        box.innerHTML = `<div class="grid grid-cols-4 gap-2">${['A', 'B', 'C', 'D'].map(opt => {
            const isSel = ar.selectedMcq === opt;
            const isCur = currentEff === opt;
            const cls = isSel
                ? 'bg-rose-600 border-rose-600 text-white shadow-sm'
                : 'bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-rose-400';
            return `<button type="button" onclick="selectReportMcq('${opt}')" class="py-2.5 rounded-xl border font-extrabold text-sm transition flex flex-col items-center justify-center ${cls}">
                <span>${opt}</span>
                ${isCur ? `<span class="text-[9px] font-medium ${isSel ? 'text-rose-100' : 'text-slate-400'}">Hiện tại</span>` : ''}
            </button>`;
        }).join('')}</div>`;
    } else if (ar.type === 'tf') {
        const tfItem = getTopicById(ar.topicId).tf.find(x => x.num === ar.num);
        box.innerHTML = `<div class="space-y-2">${['a', 'b', 'c', 'd'].map(sub => {
            const val = ar.selectedTf[sub];
            return `<div class="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700">
                <div class="text-xs text-slate-700 dark:text-slate-200 leading-snug flex-1 line-clamp-2"><strong class="text-brand-700 dark:text-brand-400 mr-1">${sub})</strong>${escapeHtml(tfItem.subs[sub])}</div>
                <div class="flex gap-1 shrink-0">
                    <button type="button" onclick="selectReportTf('${sub}', true)" class="px-2.5 py-1 rounded-lg border text-[11px] font-bold transition ${val === true ? 'bg-emerald-500 border-emerald-500 text-white' : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300'}">Đúng</button>
                    <button type="button" onclick="selectReportTf('${sub}', false)" class="px-2.5 py-1 rounded-lg border text-[11px] font-bold transition ${val === false ? 'bg-rose-500 border-rose-500 text-white' : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300'}">Sai</button>
                </div>
            </div>`;
        }).join('')}</div>`;
    } else {
        box.innerHTML = `<div class="relative">
            <input id="report-short-input" type="text" placeholder="Nhập đáp án số bạn cho là đúng..." class="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2.5 pr-16 text-sm font-semibold focus:ring-2 focus:ring-rose-500 outline-none">
            <span class="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-medium text-slate-400">${escapeHtml(ar.unit)}</span>
        </div>`;
    }
}

function renderReportModalContent() {
    const ar = state.activeReport;
    if (!ar) return;
    const { topicId, type, num, qKey, unit } = ar;
    const list = Array.isArray(state.reports[qKey]) ? state.reports[qKey] : [];
    const count = list.length;
    const orig = getOriginalAnswer(topicId, type, num);
    const eff = getEffectiveAnswer(topicId, type, num);
    const ov = state.answerOverrides[qKey];
    const already = hasUserReported(qKey);

    document.getElementById('report-progress-label').textContent = count >= REPORT_THRESHOLD
        ? `Đã đạt ${count}/${REPORT_THRESHOLD} lượt report (tự động cập nhật đang bật)`
        : `Tiến độ góp ý: ${count}/${REPORT_THRESHOLD} lượt report`;
    document.getElementById('report-progress-bar').style.width = `${Math.min(100, (count / REPORT_THRESHOLD) * 100)}%`;
    document.getElementById('report-progress-bar').className = count >= REPORT_THRESHOLD
        ? 'h-full bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full transition-all duration-300'
        : 'h-full bg-gradient-to-r from-amber-500 to-rose-500 rounded-full transition-all duration-300';

    document.getElementById('report-override-badge').classList.toggle('hidden', !ov);
    document.getElementById('report-original-ans').textContent = formatAnswerDisplay(type, orig, unit);
    document.getElementById('report-effective-ans').textContent = formatAnswerDisplay(type, eff, unit);

    const alreadyBanner = document.getElementById('report-already-banner');
    const formWrap = document.getElementById('report-form-wrap');
    const submitBtn = document.getElementById('report-submit-btn');

    if (already) {
        const myEntry = list.find(r => r.userKey === normalizeUsernameKey(state.username));
        alreadyBanner.textContent = `Tài khoản "${state.username}" đã report câu này rồi (đề xuất: ${formatAnswerDisplay(type, myEntry.suggestedAnswer, unit)}). Mỗi người dùng chỉ được report 1 lần trên mỗi câu.`;
        alreadyBanner.classList.remove('hidden');
        formWrap.classList.add('hidden');
        submitBtn.classList.add('hidden');
    } else {
        alreadyBanner.classList.add('hidden');
        formWrap.classList.remove('hidden');
        submitBtn.classList.remove('hidden');
        renderReportAnswerControl();
    }

    const tallySection = document.getElementById('report-tally-section');
    const tallyChips = document.getElementById('report-tally-chips');
    const historyList = document.getElementById('report-history-list');

    if (list.length === 0) {
        tallySection.classList.add('hidden');
    } else {
        tallySection.classList.remove('hidden');
        const counts = {};
        list.forEach(r => {
            const sig = r.answerSignature || getAnswerSignature(type, r.suggestedAnswer);
            if (!counts[sig]) counts[sig] = { label: formatAnswerDisplay(type, r.suggestedAnswer, unit), count: 0 };
            counts[sig].count++;
        });
        const sorted = Object.values(counts).sort((a, b) => b.count - a.count);
        tallyChips.innerHTML = sorted.map((item, idx) => `
            <span class="px-2.5 py-1 rounded-lg text-xs font-semibold ${idx === 0 && count >= REPORT_THRESHOLD ? 'bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700' : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200'}">
                <span class="font-mono font-bold">${escapeHtml(item.label)}</span>: ${item.count} lượt
            </span>
        `).join('');

        historyList.innerHTML = list.slice().reverse().map(r => {
            const dt = new Date(r.createdAt);
            const timeStr = `${String(dt.getDate()).padStart(2, '0')}/${String(dt.getMonth() + 1).padStart(2, '0')} ${String(dt.getHours()).padStart(2, '0')}:${String(dt.getMinutes()).padStart(2, '0')}`;
            return `
                <div class="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/70 text-xs">
                    <div class="flex items-center justify-between gap-2">
                        <span class="font-bold text-slate-800 dark:text-slate-100 truncate">${escapeHtml(r.displayName)}</span>
                        <span class="text-[10px] text-slate-400 shrink-0">${timeStr}</span>
                    </div>
                    <div class="mt-0.5 text-slate-600 dark:text-slate-300">
                        Đề xuất: <strong class="font-mono text-rose-600 dark:text-rose-400">${escapeHtml(formatAnswerDisplay(type, r.suggestedAnswer, unit))}</strong>
                        ${r.reason ? ` — <span>${escapeHtml(r.reason)}</span>` : ''}
                    </div>
                </div>
            `;
        }).join('');
    }
}

function submitReport() {
    const ar = state.activeReport;
    if (!ar) return;
    if (!state.username) {
        toggleModal('report-modal', false);
        showWelcomeModal();
        return;
    }

    const { topicId, type, num, qKey, unit } = ar;
    const uKey = normalizeUsernameKey(state.username);

    if (hasUserReported(qKey)) {
        showToast(`Bạn (${state.username}) đã report câu này rồi!`, 'warning');
        renderReportModalContent();
        return;
    }

    let suggestedAnswer = null;
    if (type === 'mcq') {
        if (!ar.selectedMcq) {
            showToast('Vui lòng chọn đáp án A, B, C hoặc D bạn cho là đúng!', 'warning');
            return;
        }
        suggestedAnswer = ar.selectedMcq;
    } else if (type === 'tf') {
        suggestedAnswer = { ...ar.selectedTf };
    } else {
        const input = document.getElementById('report-short-input');
        const val = input ? input.value.trim() : '';
        if (!val) {
            showToast('Vui lòng nhập đáp án số bạn cho là đúng!', 'warning');
            if (input) input.focus();
            return;
        }
        suggestedAnswer = val;
    }

    const reason = (document.getElementById('report-reason-input').value || '').trim();
    if (!Array.isArray(state.reports[qKey])) state.reports[qKey] = [];

    state.reports[qKey].push({
        userKey: uKey,
        displayName: state.username,
        suggestedAnswer,
        answerSignature: getAnswerSignature(type, suggestedAnswer),
        reason,
        createdAt: Date.now()
    });

    const outcome = recomputeReportOverride(qKey);
    saveReportStorage();
    saveToLocalStorage();
    refreshAllUI();
    renderReportModalContent();

    if (outcome.updated) {
        const winnerStr = formatAnswerDisplay(type, outcome.winnerAnswer, unit);
        showToast(
            `Đã đạt ${outcome.totalReports} lượt report! Đáp án câu này đã tự động sửa thành ${winnerStr} (${outcome.voteCount}/${outcome.totalReports} lượt chọn).`,
            'success'
        );
    } else {
        const count = state.reports[qKey].length;
        showToast(`Đã gửi report (${count}/${REPORT_THRESHOLD}). Cảm ơn bạn đã đóng góp!`, 'info');
    }
}

// =========================================================================
// 2. ĐỊNH DẠNG VĂN BẢN & TIỆN ÍCH CHẤM ĐIỂM
// =========================================================================
function formatRichText(raw) {
    if (!raw) return '';
    const lines = raw.split('\n');
    let out = '';
    let inTable = false;
    let tableRows = [];

    const formatInline = (txt) => escapeHtml(txt)
        .replace(/\*\*(.*?)\*\*/g, '<strong class="font-bold text-slate-900 dark:text-white">$1</strong>')
        .replace(/\*(.*?)\*/g, '<em class="italic text-slate-500 dark:text-slate-400">$1</em>');

    const flushTable = () => {
        if (!tableRows.length) return;
        const header = tableRows[0];
        const body = tableRows.slice(1);
        out += `<div class="geo-table-wrap"><table class="geo-table"><thead><tr>${
            header.map(c => `<th>${formatInline(c)}</th>`).join('')
        }</tr></thead><tbody>${
            body.map(r => `<tr>${r.map(c => `<td>${formatInline(c)}</td>`).join('')}</tr>`).join('')
        }</tbody></table></div>`;
        tableRows = [];
        inTable = false;
    };

    lines.forEach(line => {
        const trimmed = line.trim();
        if (trimmed.startsWith('|') && trimmed.endsWith('|')) {
            inTable = true;
            const cells = trimmed.slice(1, -1).split('|').map(c => c.trim());
            tableRows.push(cells);
        } else {
            if (inTable) flushTable();
            if (trimmed.startsWith('>')) {
                out += `<blockquote class="my-2 pl-3.5 pr-3 py-2 border-l-4 border-brand-500 bg-brand-50/50 dark:bg-brand-950/30 rounded-r-xl text-slate-700 dark:text-slate-200 text-sm leading-relaxed">${formatInline(trimmed.slice(1).trim())}</blockquote>`;
            } else if (trimmed) {
                out += `<p class="mb-1.5 last:mb-0 leading-relaxed">${formatInline(trimmed)}</p>`;
            }
        }
    });
    if (inTable) flushTable();
    return out;
}

function getQKey(topicId, type, num) {
    return `t${topicId}_${type}_${num}`;
}

function parseQKey(qKey) {
    const parts = qKey.split('_');
    return {
        topicId: parseInt(parts[0].substring(1), 10),
        type: parts[1],
        num: parseInt(parts[2], 10)
    };
}

function getTopicById(id) {
    return TOPICS_DATA.find(t => t.id === id);
}

function normalizeShortAnswer(val) {
    if (val === undefined || val === null) return '';
    return String(val).trim().replace(',', '.').replace(/\s+/g, '');
}

function isShortCorrect(userVal, correctVal) {
    const u = normalizeShortAnswer(userVal);
    const c = normalizeShortAnswer(correctVal);
    if (!u) return false;
    if (u === c) return true;
    const uNum = parseFloat(u);
    const cNum = parseFloat(c);
    if (!isNaN(uNum) && !isNaN(cNum)) {
        return Math.abs(uNum - cNum) < 0.001;
    }
    return false;
}

function isQuestionGraded(topicId, qKey) {
    return Boolean(state.gradedTopics[topicId] || state.instantGraded[qKey]);
}

function evaluateQuestion(topicId, type, num, answerOverride) {
    const topic = getTopicById(topicId);
    const qKey = getQKey(topicId, type, num);
    const userAns = answerOverride !== undefined ? answerOverride : state.answers[qKey];

    if (type === 'mcq') {
        if (!userAns) return { status: 'unanswered', score: 0, maxScore: 0.25 };
        const correct = getEffectiveAnswer(topicId, 'mcq', num);
        const ok = userAns === correct;
        return { status: ok ? 'correct' : 'wrong', score: ok ? 0.25 : 0, maxScore: 0.25 };
    }
    if (type === 'tf') {
        const correctAns = getEffectiveAnswer(topicId, 'tf', num);
        if (!userAns || Object.keys(userAns).length === 0) {
            return { status: 'unanswered', score: 0, maxScore: 1.0, correctSubs: 0 };
        }
        let correctSubs = 0;
        ['a', 'b', 'c', 'd'].forEach(k => {
            if (userAns[k] === correctAns[k]) correctSubs++;
        });
        const scoreMap = { 0: 0, 1: 0.1, 2: 0.25, 3: 0.5, 4: 1.0 };
        const score = scoreMap[correctSubs];
        const status = correctSubs === 4 ? 'correct' : 'wrong';
        return { status, score, maxScore: 1.0, correctSubs };
    }
    if (type === 'short') {
        if (!userAns || String(userAns).trim() === '') return { status: 'unanswered', score: 0, maxScore: 0.25 };
        const correctAns = getEffectiveAnswer(topicId, 'short', num);
        const ok = isShortCorrect(userAns, correctAns);
        return { status: ok ? 'correct' : 'wrong', score: ok ? 0.25 : 0, maxScore: 0.25 };
    }
    return { status: 'unanswered', score: 0, maxScore: 0 };
}

function recordMistakeOrSuccess(qKey, isCorrect) {
    if (isCorrect) {
        state.currentStreak++;
        if (state.currentStreak > state.bestStreak) state.bestStreak = state.currentStreak;
        if (state.mistakes[qKey]) {
            state.mistakes[qKey].mastered = true;
        }
    } else {
        state.currentStreak = 0;
        if (!state.mistakes[qKey]) {
            state.mistakes[qKey] = { wrongCount: 1, mastered: false, lastWrongAt: Date.now() };
        } else {
            state.mistakes[qKey].wrongCount++;
            state.mistakes[qKey].mastered = false;
            state.mistakes[qKey].lastWrongAt = Date.now();
        }
    }
}

function getGradeBadgeInfo(score10) {
    if (score10 >= 8.5) return { text: 'Xuất sắc 🌟', cls: 'text-xs px-2.5 py-0.5 rounded-full bg-emerald-500 text-white' };
    if (score10 >= 7.0) return { text: 'Khá giỏi 👍', cls: 'text-xs px-2.5 py-0.5 rounded-full bg-sky-500 text-white' };
    if (score10 >= 5.0) return { text: 'Đạt yêu cầu', cls: 'text-xs px-2.5 py-0.5 rounded-full bg-amber-500 text-white' };
    return { text: 'Cần ôn lại 💪', cls: 'text-xs px-2.5 py-0.5 rounded-full bg-rose-500 text-white' };
}

function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}

function formatSeconds(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = String(Math.floor(s / 60)).padStart(2, '0');
    const r = String(s % 60).padStart(2, '0');
    return `${m}:${r}`;
}

// =========================================================================
// 3. TƯƠNG TÁC LÀM BÀI CHUYÊN ĐỀ
// =========================================================================
function selectMcq(topicId, num, choice, fromDrill = false) {
    const qKey = getQKey(topicId, 'mcq', num);
    if (!fromDrill && state.gradedTopics[topicId]) return;

    state.answers[qKey] = choice;

    if (fromDrill || state.practiceMode === 'instant') {
        state.instantGraded[qKey] = true;
        const evalRes = evaluateQuestion(topicId, 'mcq', num);
        recordMistakeOrSuccess(qKey, evalRes.status === 'correct');
        if (fromDrill && evalRes.status === 'correct') {
            showToast(`Chính xác! Câu ${num} (CĐ ${topicId}) đã được đánh dấu khắc phục 🎉`, 'success');
        }
    }
    refreshAllUI();
}

function selectTf(topicId, num, subKey, boolVal, fromDrill = false) {
    const qKey = getQKey(topicId, 'tf', num);
    if (!fromDrill && state.gradedTopics[topicId]) return;

    if (!state.answers[qKey]) state.answers[qKey] = {};
    state.answers[qKey][subKey] = boolVal;

    const ansObj = state.answers[qKey];
    const isComplete = ['a', 'b', 'c', 'd'].every(k => typeof ansObj[k] === 'boolean');
    if ((fromDrill || state.practiceMode === 'instant') && isComplete) {
        state.instantGraded[qKey] = true;
        const evalRes = evaluateQuestion(topicId, 'tf', num);
        recordMistakeOrSuccess(qKey, evalRes.status === 'correct');
        if (fromDrill && evalRes.status === 'correct') {
            showToast(`Xuất sắc! Bạn đã đúng cả 4 ý Câu ${num} (CĐ ${topicId}) 🎉`, 'success');
        }
    }
    refreshAllUI();
}

function updateShortInput(topicId, num, val) {
    const qKey = getQKey(topicId, 'short', num);
    state.answers[qKey] = val;
    saveToLocalStorage();
}

function checkShortAnswer(topicId, num, fromDrill = false) {
    const qKey = getQKey(topicId, 'short', num);
    const val = state.answers[qKey];
    if (!val || String(val).trim() === '') {
        showToast('Vui lòng nhập kết quả trước khi kiểm tra!', 'warning');
        return;
    }
    state.instantGraded[qKey] = true;
    const evalRes = evaluateQuestion(topicId, 'short', num);
    recordMistakeOrSuccess(qKey, evalRes.status === 'correct');
    if (evalRes.status === 'correct') {
        showToast('Chính xác! Đáp án chuẩn xác 🎯', 'success');
    } else {
        showToast('Chưa chính xác! Xem công thức giải bên dưới nhé.', 'error');
    }
    refreshAllUI();
}

function gradeCurrentTopic() {
    const topic = getTopicById(state.currentTopicId);
    state.gradedTopics[topic.id] = true;

    let wrongCount = 0;
    const process = (type, num) => {
        const qKey = getQKey(topic.id, type, num);
        state.instantGraded[qKey] = true;
        const res = evaluateQuestion(topic.id, type, num);
        if (res.status !== 'unanswered') {
            recordMistakeOrSuccess(qKey, res.status === 'correct');
            if (res.status === 'wrong') wrongCount++;
        }
    };

    topic.mcq.forEach(([num]) => process('mcq', num));
    topic.tf.forEach(item => process('tf', item.num));
    topic.short.forEach(item => process('short', item.num));

    if (state.timerRunning) toggleTimer();
    showToast(
        wrongCount > 0
            ? `Đã chấm xong! Có ${wrongCount} câu sai được thêm vào Kho câu sai.`
            : 'Tuyệt vời! Bạn không sai câu nào đã làm trong chuyên đề này!',
        wrongCount > 0 ? 'info' : 'success'
    );
    refreshAllUI();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function confirmResetTopic() {
    openConfirmModal(
        'Làm lại chuyên đề này?',
        'Các lựa chọn hiện tại của chuyên đề này sẽ bị xóa để bạn làm lại từ đầu (Kho câu sai và Ghi chú vẫn được giữ nguyên).',
        () => {
            const topic = getTopicById(state.currentTopicId);
            delete state.gradedTopics[topic.id];
            topic.mcq.forEach(([num]) => {
                const k = getQKey(topic.id, 'mcq', num);
                delete state.answers[k];
                delete state.instantGraded[k];
            });
            topic.tf.forEach(item => {
                const k = getQKey(topic.id, 'tf', item.num);
                delete state.answers[k];
                delete state.instantGraded[k];
            });
            topic.short.forEach(item => {
                const k = getQKey(topic.id, 'short', item.num);
                delete state.answers[k];
                delete state.instantGraded[k];
            });
            showToast(`Đã làm mới Chuyên đề ${topic.id}`, 'info');
            refreshAllUI();
        }
    );
}

function toggleFlag(qKey) {
    if (state.flags[qKey]) delete state.flags[qKey];
    else state.flags[qKey] = true;
    refreshAllUI();
}

// =========================================================================
// 4. ĐỀ THI NGẪU NHIÊN (16 TRẮC NGHIỆM • 4 ĐÚNG/SAI • 4 TRẢ LỜI NGẮN)
// =========================================================================
function getExamPoolCounts() {
    const selected = TOPICS_DATA.filter(t => state.examSelectedTopics.includes(t.id));
    let mcq = 0, tf = 0, short = 0;
    selected.forEach(t => {
        mcq += t.mcq.length;
        tf += t.tf.length;
        short += t.short.length;
    });
    return { mcq, tf, short, topicCount: selected.length };
}

function renderExamTopicSelector() {
    const container = document.getElementById('exam-topic-selector');
    if (!container) return;

    container.innerHTML = TOPICS_DATA.map(t => {
        const checked = state.examSelectedTopics.includes(t.id);
        return `
            <label class="topic-chip cursor-pointer select-none">
                <input type="checkbox" value="${t.id}" ${checked ? 'checked' : ''} onchange="toggleExamTopic(${t.id}, this.checked)" class="sr-only">
                <span class="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/80 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:border-brand-400 transition">
                    <span class="font-mono font-bold">CĐ ${t.id}</span>
                    <span class="hidden sm:inline max-w-[140px] truncate font-medium">${escapeHtml(t.title)}</span>
                </span>
            </label>
        `;
    }).join('');

    updateExamPoolSummary();
}

function updateExamPoolSummary() {
    const el = document.getElementById('exam-pool-summary');
    if (!el) return;
    const { mcq, tf, short, topicCount } = getExamPoolCounts();
    el.textContent = `${topicCount}/13 CĐ • Kho: ${mcq} TN • ${tf} Đ/S • ${short} TLN`;
}

function toggleExamTopic(topicId, isChecked) {
    if (isChecked) {
        if (!state.examSelectedTopics.includes(topicId)) state.examSelectedTopics.push(topicId);
    } else {
        state.examSelectedTopics = state.examSelectedTopics.filter(id => id !== topicId);
    }
    state.examSelectedTopics.sort((a, b) => a - b);
    saveExamStorage();
    updateExamPoolSummary();
}

function toggleAllExamTopics(selectAll) {
    state.examSelectedTopics = selectAll ? TOPICS_DATA.map(t => t.id) : [];
    saveExamStorage();
    renderExamTopicSelector();
}

function requestNewExam(skipConfirm = false) {
    const counts = getExamPoolCounts();
    if (counts.mcq < EXAM_FORMAT.mcq || counts.tf < EXAM_FORMAT.tf || counts.short < EXAM_FORMAT.short) {
        showToast(
            `Không đủ câu hỏi trong các chuyên đề đã chọn! Cần tối thiểu ${EXAM_FORMAT.mcq} TN, ${EXAM_FORMAT.tf} Đ/S, ${EXAM_FORMAT.short} TLN (hiện có ${counts.mcq} / ${counts.tf} / ${counts.short}).`,
            'warning'
        );
        return;
    }

    if (!skipConfirm && state.currentExam && !state.currentExam.submitted) {
        openConfirmModal(
            'Tạo đề thi ngẫu nhiên mới?',
            'Đề thi hiện tại chưa nộp bài. Tạo đề mới sẽ thay thế đề đang làm bằng một bộ 24 câu ngẫu nhiên khác.',
            () => generateRandomExam()
        );
        return;
    }
    generateRandomExam();
}

function generateExamCode() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let code = '';
    for (let i = 0; i < 4; i++) code += chars[Math.floor(Math.random() * chars.length)];
    return code;
}

function generateRandomExam() {
    const selectedTopics = TOPICS_DATA.filter(t => state.examSelectedTopics.includes(t.id));
    const mcqPool = [];
    const tfPool = [];
    const shortPool = [];

    selectedTopics.forEach(t => {
        t.mcq.forEach(([num]) => mcqPool.push({ topicId: t.id, num, qKey: getQKey(t.id, 'mcq', num) }));
        t.tf.forEach(item => tfPool.push({ topicId: t.id, num: item.num, qKey: getQKey(t.id, 'tf', item.num) }));
        t.short.forEach(item => shortPool.push({ topicId: t.id, num: item.num, qKey: getQKey(t.id, 'short', item.num) }));
    });

    const durationSec = parseInt(document.getElementById('exam-duration-select').value, 10) || 0;

    state.currentExam = {
        code: generateExamCode(),
        createdAt: Date.now(),
        topicIds: selectedTopics.map(t => t.id),
        durationSec,
        remainingSec: durationSec,
        elapsedSec: 0,
        submitted: false,
        mcq: shuffleArray(mcqPool).slice(0, EXAM_FORMAT.mcq),
        tf: shuffleArray(tfPool).slice(0, EXAM_FORMAT.tf),
        short: shuffleArray(shortPool).slice(0, EXAM_FORMAT.short),
        answers: {} // { [qKey]: 'A'|'B'|'C'|'D' | {a,b,c,d} | string }
    };

    saveExamStorage();
    startExamTimer();
    renderExamView();
    showToast(`Đã tạo Đề #${state.currentExam.code} gồm 16 TN • 4 Đ/S • 4 TLN!`, 'success');

    const activeWrap = document.getElementById('exam-active-wrap');
    if (activeWrap) activeWrap.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function stopExamTimer() {
    if (state.examTimerInterval) {
        clearInterval(state.examTimerInterval);
        state.examTimerInterval = null;
    }
}

function startExamTimer() {
    stopExamTimer();
    if (!state.currentExam || state.currentExam.submitted) return;

    state.examTimerInterval = setInterval(() => {
        if (!state.currentExam || state.currentExam.submitted) {
            stopExamTimer();
            return;
        }
        state.currentExam.elapsedSec = (state.currentExam.elapsedSec || 0) + 1;
        if (state.currentExam.durationSec > 0) {
            state.currentExam.remainingSec = Math.max(0, state.currentExam.durationSec - state.currentExam.elapsedSec);
            updateExamTimerDisplay();
            if (state.currentExam.remainingSec <= 0) {
                stopExamTimer();
                showToast('⏰ Hết thời gian làm bài! Hệ thống tự động nộp và chấm điểm.', 'warning');
                gradeCurrentExam(true);
            }
        } else {
            updateExamTimerDisplay();
        }
        if (state.currentExam.elapsedSec % 5 === 0) {
            saveExamStorage();
        }
    }, 1000);
}

function updateExamTimerDisplay() {
    const el = document.getElementById('exam-timer-display');
    const pill = document.getElementById('exam-timer-pill');
    if (!el || !pill || !state.currentExam) return;

    if (state.currentExam.durationSec > 0) {
        const rem = state.currentExam.remainingSec;
        el.textContent = formatSeconds(rem);
        if (state.currentExam.submitted) {
            pill.className = 'flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700';
            el.className = 'font-mono text-sm font-extrabold text-slate-600 dark:text-slate-300 min-w-[48px] text-center';
        } else if (rem <= 180) {
            pill.className = 'flex items-center gap-1.5 px-3 py-2 rounded-xl bg-rose-100 dark:bg-rose-950/60 border border-rose-300 dark:border-rose-700 animate-pulse-soft';
            el.className = 'font-mono text-sm font-extrabold text-rose-600 dark:text-rose-400 min-w-[48px] text-center';
        } else if (rem <= 600) {
            pill.className = 'flex items-center gap-1.5 px-3 py-2 rounded-xl bg-amber-100 dark:bg-amber-950/50 border border-amber-300 dark:border-amber-700';
            el.className = 'font-mono text-sm font-extrabold text-amber-700 dark:text-amber-300 min-w-[48px] text-center';
        } else {
            pill.className = 'flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700';
            el.className = 'font-mono text-sm font-extrabold text-slate-800 dark:text-white min-w-[48px] text-center';
        }
    } else {
        el.textContent = formatSeconds(state.currentExam.elapsedSec || 0);
        pill.className = 'flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700';
        el.className = 'font-mono text-sm font-extrabold text-slate-800 dark:text-white min-w-[48px] text-center';
    }
}

function selectExamMcq(qKey, choice) {
    if (!state.currentExam || state.currentExam.submitted) return;
    state.currentExam.answers[qKey] = choice;
    saveExamStorage();
    renderExamView();
}

function selectExamTf(qKey, subKey, boolVal) {
    if (!state.currentExam || state.currentExam.submitted) return;
    if (!state.currentExam.answers[qKey]) state.currentExam.answers[qKey] = {};
    state.currentExam.answers[qKey][subKey] = boolVal;
    saveExamStorage();
    renderExamView();
}

function updateExamShortInput(qKey, val) {
    if (!state.currentExam || state.currentExam.submitted) return;
    state.currentExam.answers[qKey] = val;
    saveExamStorage();
    updateExamProgressOnly();
}

function computeExamScore(exam) {
    let mcqRight = 0, mcqScore = 0;
    let tfSubsRight = 0, tfScore = 0, tfFullRight = 0;
    let shortRight = 0, shortScore = 0;
    let answeredCount = 0;

    exam.mcq.forEach(ref => {
        const uAns = exam.answers[ref.qKey];
        if (uAns) answeredCount++;
        const ev = evaluateQuestion(ref.topicId, 'mcq', ref.num, uAns);
        if (ev.status === 'correct') { mcqRight++; mcqScore += 0.25; }
    });

    exam.tf.forEach(ref => {
        const uAns = exam.answers[ref.qKey];
        if (uAns && Object.keys(uAns).length > 0) answeredCount++;
        const ev = evaluateQuestion(ref.topicId, 'tf', ref.num, uAns);
        tfSubsRight += (ev.correctSubs || 0);
        tfScore += ev.score;
        if (ev.status === 'correct') tfFullRight++;
    });

    exam.short.forEach(ref => {
        const uAns = exam.answers[ref.qKey];
        if (uAns && String(uAns).trim() !== '') answeredCount++;
        const ev = evaluateQuestion(ref.topicId, 'short', ref.num, uAns);
        if (ev.status === 'correct') { shortRight++; shortScore += 0.5; }
    });

    const totalScore = mcqScore + tfScore + shortScore;
    return {
        answeredCount,
        totalQ: exam.mcq.length + exam.tf.length + exam.short.length,
        mcqRight, mcqScore,
        tfSubsRight, tfSubsTotal: exam.tf.length * 4, tfFullRight, tfScore,
        shortRight, shortScore,
        totalScore
    };
}

function updateExamProgressOnly() {
    if (!state.currentExam) return;
    const stats = computeExamScore(state.currentExam);
    const pct = stats.totalQ ? Math.round((stats.answeredCount / stats.totalQ) * 100) : 0;
    const bar = document.getElementById('exam-progress-bar');
    const txt = document.getElementById('exam-progress-text');
    if (bar) bar.style.width = `${pct}%`;
    if (txt) txt.textContent = `${stats.answeredCount}/${stats.totalQ} câu (${pct}%)`;
    renderExamNavigator(state.currentExam);
}

function gradeCurrentExam(autoSubmit = false) {
    if (!state.currentExam) return;
    if (state.currentExam.submitted) return;

    const doGrade = () => {
        const exam = state.currentExam;
        exam.submitted = true;
        stopExamTimer();

        let wrongAdded = 0;
        const syncMistake = (ref, type) => {
            const uAns = exam.answers[ref.qKey];
            const ev = evaluateQuestion(ref.topicId, type, ref.num, uAns);
            if (ev.status === 'wrong') {
                recordMistakeOrSuccess(ref.qKey, false);
                wrongAdded++;
            } else if (ev.status === 'correct') {
                recordMistakeOrSuccess(ref.qKey, true);
            }
        };

        exam.mcq.forEach(ref => syncMistake(ref, 'mcq'));
        exam.tf.forEach(ref => syncMistake(ref, 'tf'));
        exam.short.forEach(ref => syncMistake(ref, 'short'));

        const stats = computeExamScore(exam);
        state.examHistory.unshift({
            code: exam.code,
            submittedAt: Date.now(),
            score: Number(stats.totalScore.toFixed(2)),
            mcqRight: stats.mcqRight,
            tfSubsRight: stats.tfSubsRight,
            shortRight: stats.shortRight,
            elapsedSec: exam.elapsedSec || 0,
            topicCount: exam.topicIds.length
        });
        if (state.examHistory.length > 20) state.examHistory = state.examHistory.slice(0, 20);

        saveToLocalStorage();
        saveExamStorage();
        updateGlobalBadges();
        renderExamView();

        showToast(
            wrongAdded > 0
                ? `Đã chấm Đề #${exam.code}: ${stats.totalScore.toFixed(2)}/10đ (${wrongAdded} câu sai đã thêm vào Kho câu sai).`
                : `Tuyệt vời! Đề #${exam.code}: ${stats.totalScore.toFixed(2)}/10đ!`,
            wrongAdded > 0 ? 'info' : 'success'
        );
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const stats = computeExamScore(state.currentExam);
    if (!autoSubmit && stats.answeredCount < stats.totalQ) {
        const missing = stats.totalQ - stats.answeredCount;
        openConfirmModal(
            'Nộp bài ngay?',
            `Bạn còn ${missing} câu chưa trả lời. Bạn có chắc chắn muốn nộp bài và chấm điểm luôn không?`,
            doGrade
        );
        return;
    }
    doGrade();
}

function confirmRetryCurrentExam() {
    if (!state.currentExam) return;
    openConfirmModal(
        'Làm lại đề thi này?',
        'Toàn bộ đáp án bạn đã chọn trên đề hiện tại sẽ được xóa và đồng hồ đặt lại để làm lại đúng 24 câu này.',
        () => {
            state.currentExam.submitted = false;
            state.currentExam.answers = {};
            state.currentExam.elapsedSec = 0;
            state.currentExam.remainingSec = state.currentExam.durationSec;
            saveExamStorage();
            startExamTimer();
            renderExamView();
            showToast(`Đã làm mới Đề #${state.currentExam.code}`, 'info');
        }
    );
}

function scrollToExamQuestion(domId) {
    const el = document.getElementById(domId);
    if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        el.classList.add('ring-2', 'ring-brand-500');
        setTimeout(() => el.classList.remove('ring-2', 'ring-brand-500'), 1200);
    }
}

function renderExamView() {
    renderExamTopicSelector();
    renderExamHistory();

    const activeWrap = document.getElementById('exam-active-wrap');
    const exam = state.currentExam;
    if (!exam) {
        activeWrap.classList.add('hidden');
        return;
    }

    activeWrap.classList.remove('hidden');

    // Header metadata
    document.getElementById('exam-code-badge').textContent = `ĐỀ #${exam.code}`;
    const scopeText = exam.topicIds.length === TOPICS_DATA.length
        ? 'Tất cả 13 chuyên đề'
        : `${exam.topicIds.length} chuyên đề (${exam.topicIds.map(id => `CĐ${id}`).join(', ')})`;
    document.getElementById('exam-meta-text').textContent = `Phạm vi: ${scopeText} • Thang điểm: 10,00đ`;

    const statusPill = document.getElementById('exam-status-pill');
    const submitBtn = document.getElementById('btn-submit-exam');
    if (exam.submitted) {
        statusPill.textContent = 'Đã nộp & chấm điểm';
        statusPill.className = 'px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300';
        submitBtn.classList.add('hidden');
    } else {
        statusPill.textContent = 'Đang làm bài';
        statusPill.className = 'px-2.5 py-0.5 rounded-full text-xs font-semibold bg-sky-100 text-sky-700 dark:bg-sky-900/50 dark:text-sky-300';
        submitBtn.classList.remove('hidden');
    }

    updateExamTimerDisplay();

    // Progress & Result Banner
    const stats = computeExamScore(exam);
    const pct = stats.totalQ ? Math.round((stats.answeredCount / stats.totalQ) * 100) : 0;
    document.getElementById('exam-progress-bar').style.width = `${pct}%`;
    document.getElementById('exam-progress-text').textContent = `${stats.answeredCount}/${stats.totalQ} câu (${pct}%)`;

    const banner = document.getElementById('exam-result-banner');
    if (exam.submitted) {
        banner.classList.remove('hidden');
        document.getElementById('exam-res-score-10').textContent = stats.totalScore.toFixed(2);
        const badgeInfo = getGradeBadgeInfo(stats.totalScore);
        const gradeEl = document.getElementById('exam-res-grade-badge');
        gradeEl.textContent = badgeInfo.text;
        gradeEl.className = badgeInfo.cls;
        document.getElementById('exam-res-detail-text').textContent =
            `Phần I: ${stats.mcqRight}/16 (${stats.mcqScore.toFixed(2).replace('.', ',')}đ) • Phần II: ${stats.tfSubsRight}/16 ý (${stats.tfScore.toFixed(2).replace('.', ',')}đ) • Phần III: ${stats.shortRight}/4 (${stats.shortScore.toFixed(2).replace('.', ',')}đ)`;
        document.getElementById('exam-res-time-text').textContent =
            `Thời gian làm bài: ${formatSeconds(exam.elapsedSec || 0)}`;
    } else {
        banner.classList.add('hidden');
    }

    // Questions Stream
    const container = document.getElementById('exam-questions-container');
    const mcqHtml = exam.mcq.map((ref, idx) => renderExamMcqCard(ref, idx + 1, exam)).join('');
    const tfHtml = exam.tf.map((ref, idx) => renderExamTfCard(ref, idx + 1, exam)).join('');
    const shortHtml = exam.short.map((ref, idx) => renderExamShortCard(ref, idx + 1, exam)).join('');

    container.innerHTML = `
        <div class="surface-card rounded-2xl p-4 sm:p-6 part-accent-mcq">
            <div class="flex items-center justify-between mb-4 pb-3 border-b border-slate-100 dark:border-slate-800">
                <div>
                    <h3 class="font-bold text-base sm:text-lg text-slate-900 dark:text-white">Phần I. Trắc nghiệm nhiều lựa chọn</h3>
                    <p class="text-xs text-slate-500 dark:text-slate-400">16 câu • 0,25 điểm / câu (Tổng 4,0 điểm)</p>
                </div>
                <span class="text-xs font-bold px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300">16 câu</span>
            </div>
            <div class="space-y-4">${mcqHtml}</div>
        </div>

        <div class="surface-card rounded-2xl p-4 sm:p-6 part-accent-tf">
            <div class="flex items-center justify-between mb-4 pb-3 border-b border-slate-100 dark:border-slate-800">
                <div>
                    <h3 class="font-bold text-base sm:text-lg text-slate-900 dark:text-white">Phần II. Trắc nghiệm Đúng - Sai</h3>
                    <p class="text-xs text-slate-500 dark:text-slate-400">4 câu • Đúng 1 ý (0,1đ) • 2 ý (0,25đ) • 3 ý (0,5đ) • 4 ý (1,0đ) (Tổng 4,0 điểm)</p>
                </div>
                <span class="text-xs font-bold px-2.5 py-1 rounded-lg bg-sky-50 dark:bg-sky-950/50 text-sky-700 dark:text-sky-300">4 câu</span>
            </div>
            <div class="space-y-4">${tfHtml}</div>
        </div>

        <div class="surface-card rounded-2xl p-4 sm:p-6 part-accent-short">
            <div class="flex items-center justify-between mb-4 pb-3 border-b border-slate-100 dark:border-slate-800">
                <div>
                    <h3 class="font-bold text-base sm:text-lg text-slate-900 dark:text-white">Phần III. Trả lời ngắn</h3>
                    <p class="text-xs text-slate-500 dark:text-slate-400">4 câu • 0,5 điểm / câu (Tổng 2,0 điểm) • Dùng dấu phẩy hoặc chấm đều được</p>
                </div>
                <span class="text-xs font-bold px-2.5 py-1 rounded-lg bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300">4 câu</span>
            </div>
            <div class="space-y-4">${shortHtml}</div>
        </div>
    `;

    renderExamNavigator(exam);
}

function renderExamMcqCard(ref, displayNum, exam) {
    const topic = getTopicById(ref.topicId);
    const item = topic.mcq.find(x => x[0] === ref.num);
    const [, , questionText, options] = item;
    const correct = getEffectiveAnswer(ref.topicId, 'mcq', ref.num);
    const userAns = exam.answers[ref.qKey];
    const graded = exam.submitted;
    const isCorrect = userAns === correct;
    const isFlagged = Boolean(state.flags[ref.qKey]);
    const letters = ['A', 'B', 'C', 'D'];
    const domId = `excard-mcq-${displayNum}`;

    let borderCls = 'border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30';
    if (graded) {
        borderCls = isCorrect
            ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50/40 dark:bg-emerald-950/25'
            : 'border-rose-300 dark:border-rose-800 bg-rose-50/40 dark:bg-rose-950/25';
    }

    return `
        <div id="${domId}" class="question-card rounded-2xl p-4 border ${borderCls}">
            <div class="flex items-start justify-between gap-2 mb-3">
                <div class="flex-1 text-sm sm:text-[15px] text-slate-800 dark:text-slate-100 leading-relaxed">
                    <span class="inline-flex items-center gap-1.5 mr-1.5 align-middle">
                        <span class="font-extrabold text-brand-700 dark:text-brand-400">Câu ${displayNum}.</span>
                        ${graded ? `<span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200">CĐ ${ref.topicId}</span>` : ''}
                        ${renderOverrideBadge(ref.qKey, 'mcq')}
                    </span>
                    <span class="font-medium">${escapeHtml(questionText).replace(/\*\*(.*?)\*\*/g, '<strong class="font-extrabold underline decoration-rose-400">$1</strong>')}</span>
                    ${graded ? (isCorrect
                        ? `<span class="ml-2 inline-block text-xs font-bold text-emerald-600 dark:text-emerald-400">✓ Chính xác</span>`
                        : `<span class="ml-2 inline-block text-xs font-bold text-rose-600 dark:text-rose-400">✕ Đáp án đúng: ${correct}</span>`) : ''}
                </div>
                <div class="flex items-center gap-1 shrink-0 no-print">
                    ${renderReportButton(ref.topicId, 'mcq', ref.num)}
                    <button onclick="toggleFlag('${ref.qKey}')" class="p-1.5 rounded-lg text-xs hover:bg-slate-200 dark:hover:bg-slate-700 ${isFlagged ? 'text-amber-500' : 'text-slate-400'}" title="Gắn cờ ôn lại">🚩</button>
                </div>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                ${letters.map((opt, idx) => {
                    let btnCls = 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-brand-500 hover:bg-brand-50/40 dark:hover:bg-slate-800';
                    let badgeCls = 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300';
                    if (graded) {
                        if (opt === correct) {
                            btnCls = 'bg-emerald-500/15 dark:bg-emerald-500/20 border-emerald-500 text-emerald-900 dark:text-emerald-100 font-semibold';
                            badgeCls = 'bg-emerald-500 text-white';
                        } else if (opt === userAns && opt !== correct) {
                            btnCls = 'bg-rose-500/15 dark:bg-rose-500/20 border-rose-500 text-rose-900 dark:text-rose-100 font-semibold';
                            badgeCls = 'bg-rose-500 text-white';
                        } else {
                            btnCls = 'bg-white/60 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 text-slate-400';
                        }
                    } else if (userAns === opt) {
                        btnCls = 'bg-sky-500/15 dark:bg-sky-500/20 border-sky-500 text-sky-900 dark:text-sky-100 font-semibold';
                        badgeCls = 'bg-sky-500 text-white';
                    }
                    return `
                        <button ${graded ? 'disabled' : ''} onclick="selectExamMcq('${ref.qKey}', '${opt}')" class="opt-btn flex items-start gap-2.5 text-left p-2.5 rounded-xl border text-sm ${btnCls}">
                            <span class="w-6 h-6 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 ${badgeCls}">${opt}</span>
                            <span class="leading-snug">${escapeHtml(options[idx])}</span>
                        </button>
                    `;
                }).join('')}
            </div>
        </div>
    `;
}

function renderExamTfCard(ref, displayNum, exam) {
    const topic = getTopicById(ref.topicId);
    const item = topic.tf.find(x => x.num === ref.num);
    const correctAns = getEffectiveAnswer(ref.topicId, 'tf', ref.num);
    const userAns = exam.answers[ref.qKey] || {};
    const graded = exam.submitted;
    const isFlagged = Boolean(state.flags[ref.qKey]);
    const evalRes = evaluateQuestion(ref.topicId, 'tf', ref.num, userAns);
    const domId = `excard-tf-${displayNum}`;

    return `
        <div id="${domId}" class="question-card rounded-2xl p-4 sm:p-5 border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30">
            <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div class="flex flex-wrap items-center gap-2">
                    <span class="font-extrabold text-sm sm:text-base text-sky-700 dark:text-sky-400">Câu ${displayNum}</span>
                    ${graded ? `<span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200">CĐ ${ref.topicId}</span>` : ''}
                    ${renderOverrideBadge(ref.qKey, 'tf')}
                    ${graded ? `<span class="text-xs font-bold px-2.5 py-0.5 rounded-full ${evalRes.correctSubs === 4 ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300' : 'bg-amber-100 text-amber-700 dark:bg-amber-900/50 dark:text-amber-300'}">Đúng ${evalRes.correctSubs}/4 ý (${evalRes.score}đ)</span>` : ''}
                </div>
                <div class="flex items-center gap-1 no-print">
                    ${renderReportButton(ref.topicId, 'tf', ref.num)}
                    <button onclick="toggleFlag('${ref.qKey}')" class="p-1.5 rounded-lg text-xs hover:bg-slate-200 dark:hover:bg-slate-700 ${isFlagged ? 'text-amber-500' : 'text-slate-400'}" title="Gắn cờ">🚩</button>
                </div>
            </div>

            <div class="text-sm text-slate-700 dark:text-slate-200 mb-4">${formatRichText(item.text)}</div>

            <div class="space-y-2.5">
                ${['a', 'b', 'c', 'd'].map(sub => {
                    const uVal = userAns[sub];
                    const cVal = correctAns[sub];
                    const subNote = item.notes && item.notes[sub] ? item.notes[sub] : '';

                    const getBtnStyle = (isTrueBtn) => {
                        if (graded) {
                            if (cVal === isTrueBtn) return 'bg-emerald-500 border-emerald-500 text-white font-bold';
                            if (uVal === isTrueBtn && uVal !== cVal) return 'bg-rose-500 border-rose-500 text-white font-bold';
                            return 'bg-white/60 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 text-slate-400';
                        }
                        if (uVal === isTrueBtn) return 'bg-sky-500 border-sky-500 text-white font-bold';
                        return 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-brand-500';
                    };

                    return `
                        <div class="flex flex-col gap-2 bg-white dark:bg-slate-900 p-3 rounded-xl border border-slate-200 dark:border-slate-700/80">
                            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                                <div class="text-sm text-slate-800 dark:text-slate-100 leading-relaxed flex-1">
                                    <span class="font-bold text-brand-700 dark:text-brand-400 mr-1">${sub})</span>
                                    <span>${escapeHtml(item.subs[sub])}</span>
                                </div>
                                <div class="flex gap-1.5 shrink-0 self-end sm:self-center">
                                    <button ${graded ? 'disabled' : ''} onclick="selectExamTf('${ref.qKey}', '${sub}', true)" class="opt-btn px-3.5 py-1.5 rounded-lg border text-xs font-semibold ${getBtnStyle(true)}">Đúng</button>
                                    <button ${graded ? 'disabled' : ''} onclick="selectExamTf('${ref.qKey}', '${sub}', false)" class="opt-btn px-3.5 py-1.5 rounded-lg border text-xs font-semibold ${getBtnStyle(false)}">Sai</button>
                                </div>
                            </div>
                            ${graded && subNote ? `<div class="text-xs text-brand-700 dark:text-brand-300 bg-brand-50 dark:bg-brand-900/30 px-2.5 py-1.5 rounded-lg">💡 ${subNote}</div>` : ''}
                        </div>
                    `;
                }).join('')}
            </div>
        </div>
    `;
}

function renderExamShortCard(ref, displayNum, exam) {
    const topic = getTopicById(ref.topicId);
    const item = topic.short.find(x => x.num === ref.num);
    const correctAns = getEffectiveAnswer(ref.topicId, 'short', ref.num);
    const userAns = exam.answers[ref.qKey] || '';
    const graded = exam.submitted;
    const isFlagged = Boolean(state.flags[ref.qKey]);
    const isCorrect = isShortCorrect(userAns, correctAns);
    const domId = `excard-short-${displayNum}`;

    return `
        <div id="${domId}" class="question-card rounded-2xl p-4 sm:p-5 border ${
            graded
                ? (isCorrect ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50/40 dark:bg-emerald-950/30' : 'border-rose-300 dark:border-rose-800 bg-rose-50/40 dark:bg-rose-950/30')
                : 'border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30'
        }">
            <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div class="flex flex-wrap items-center gap-2">
                    <span class="font-extrabold text-sm sm:text-base text-amber-600 dark:text-amber-400">Câu ${displayNum}</span>
                    ${graded ? `<span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200">CĐ ${ref.topicId}</span>` : ''}
                    ${renderOverrideBadge(ref.qKey, 'short', item.unit)}
                    <span class="text-xs text-slate-500 dark:text-slate-400">(Đơn vị: ${item.unit})</span>
                </div>
                <div class="flex items-center gap-1 no-print">
                    ${renderReportButton(ref.topicId, 'short', ref.num)}
                    <button onclick="toggleFlag('${ref.qKey}')" class="p-1.5 rounded-lg text-xs hover:bg-slate-200 dark:hover:bg-slate-700 ${isFlagged ? 'text-amber-500' : 'text-slate-400'}" title="Gắn cờ">🚩</button>
                </div>
            </div>

            <div class="text-sm text-slate-800 dark:text-slate-100 mb-3.5">${formatRichText(item.text)}</div>

            <div class="relative max-w-sm">
                <input type="text" value="${escapeHtml(userAns)}"
                    oninput="updateExamShortInput('${ref.qKey}', this.value)"
                    ${graded ? 'disabled' : ''}
                    placeholder="Nhập đáp án số (VD: 72,3)..."
                    class="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2.5 pr-16 text-sm font-semibold focus:ring-2 focus:ring-brand-500 outline-none">
                <span class="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-medium text-slate-400">${item.unit}</span>
            </div>

            ${graded ? `
                <div class="mt-3 p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs space-y-1.5">
                    <div class="font-bold ${isCorrect ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}">
                        ${isCorrect ? '✓ Chính xác! (+0,5đ)' : `✕ Đáp án đúng: ${correctAns} (${item.unit})`}
                    </div>
                    <div class="text-slate-600 dark:text-slate-300 font-mono bg-slate-50 dark:bg-slate-800/80 px-2.5 py-1.5 rounded-lg">
                        ${state.answerOverrides[ref.qKey] ? `🔄 Đã cập nhật theo cộng đồng (gốc: ${escapeHtml(String(item.ans))} ${item.unit}). ` : ''}📐 ${item.explanation}
                    </div>
                </div>
            ` : ''}
        </div>
    `;
}

function renderExamNavigator(exam) {
    const nav = document.getElementById('exam-navigator');
    if (!nav) return;

    const makeBtn = (ref, type, idx, label) => {
        const uAns = exam.answers[ref.qKey];
        const ev = evaluateQuestion(ref.topicId, type, ref.num, uAns);
        const flagged = state.flags[ref.qKey];
        let cls = 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700';
        if (exam.submitted) {
            if (ev.status === 'correct') cls = 'bg-emerald-500 text-white font-bold';
            else if (ev.status === 'wrong') cls = 'bg-rose-500 text-white font-bold';
        } else if (ev.status !== 'unanswered') {
            cls = 'bg-sky-500 text-white font-bold';
        }
        if (flagged) cls += ' ring-2 ring-amber-400 ring-offset-1 dark:ring-offset-slate-900';
        const domId = `excard-${type}-${idx}`;
        return `<button onclick="scrollToExamQuestion('${domId}')" class="nav-qbtn h-8 rounded-lg text-xs font-mono ${cls}">${label}</button>`;
    };

    nav.innerHTML = `
        <div>
            <div class="text-[11px] font-bold text-slate-400 uppercase mb-1.5">Phần I (16 câu TN)</div>
            <div class="grid grid-cols-4 gap-1.5">${exam.mcq.map((r, i) => makeBtn(r, 'mcq', i + 1, i + 1)).join('')}</div>
        </div>
        <div>
            <div class="text-[11px] font-bold text-slate-400 uppercase mb-1.5">Phần II (4 câu Đ/S)</div>
            <div class="grid grid-cols-4 gap-1.5">${exam.tf.map((r, i) => makeBtn(r, 'tf', i + 1, `C${i + 1}`)).join('')}</div>
        </div>
        <div>
            <div class="text-[11px] font-bold text-slate-400 uppercase mb-1.5">Phần III (4 câu TLN)</div>
            <div class="grid grid-cols-4 gap-1.5">${exam.short.map((r, i) => makeBtn(r, 'short', i + 1, `C${i + 1}`)).join('')}</div>
        </div>
    `;
}

function renderExamHistory() {
    const list = document.getElementById('exam-history-list');
    const clearBtn = document.getElementById('btn-clear-exam-history');
    if (!list) return;

    if (!state.examHistory.length) {
        if (clearBtn) clearBtn.classList.add('hidden');
        list.innerHTML = `
            <div class="text-center py-6 text-sm text-slate-400 dark:text-slate-500">
                Chưa có đề thi nào được nộp. Hãy bấm <strong class="text-slate-600 dark:text-slate-300">"Tạo đề thi ngẫu nhiên"</strong> để bắt đầu!
            </div>
        `;
        return;
    }

    if (clearBtn) clearBtn.classList.remove('hidden');
    list.innerHTML = `
        <div class="overflow-x-auto">
            <table class="w-full text-sm">
                <thead>
                    <tr class="text-left text-[11px] uppercase tracking-wider text-slate-400 border-b border-slate-100 dark:border-slate-800">
                        <th class="py-2 pr-3">Mã đề</th>
                        <th class="py-2 px-3">Điểm</th>
                        <th class="py-2 px-3">Chi tiết (TN • Đ/S • TLN)</th>
                        <th class="py-2 px-3">Thời gian</th>
                        <th class="py-2 pl-3 text-right">Ngày nộp</th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-slate-100 dark:divide-slate-800">
                    ${state.examHistory.map(h => {
                        const dt = new Date(h.submittedAt);
                        const dateStr = `${String(dt.getDate()).padStart(2, '0')}/${String(dt.getMonth() + 1).padStart(2, '0')} ${String(dt.getHours()).padStart(2, '0')}:${String(dt.getMinutes()).padStart(2, '0')}`;
                        const scoreColor = h.score >= 8 ? 'text-emerald-600 dark:text-emerald-400' : (h.score >= 5 ? 'text-sky-600 dark:text-sky-400' : 'text-rose-500');
                        return `
                            <tr>
                                <td class="py-2.5 pr-3 font-mono font-bold text-xs text-slate-700 dark:text-slate-200">#${h.code}</td>
                                <td class="py-2.5 px-3 font-mono font-extrabold ${scoreColor}">${h.score.toFixed(2)}đ</td>
                                <td class="py-2.5 px-3 text-xs text-slate-600 dark:text-slate-300">
                                    ${h.mcqRight}/16 • ${h.tfSubsRight}/16 ý • ${h.shortRight}/4
                                </td>
                                <td class="py-2.5 px-3 font-mono text-xs text-slate-500">${formatSeconds(h.elapsedSec || 0)}</td>
                                <td class="py-2.5 pl-3 text-right text-xs text-slate-400">${dateStr}</td>
                            </tr>
                        `;
                    }).join('')}
                </tbody>
            </table>
        </div>
    `;
}

function clearExamHistory() {
    openConfirmModal(
        'Xóa lịch sử thi?',
        'Danh sách các lần thi thử đã nộp sẽ bị xóa khỏi trình duyệt này.',
        () => {
            state.examHistory = [];
            saveExamStorage();
            renderExamHistory();
            showToast('Đã xóa lịch sử đề thi', 'info');
        }
    );
}

// =========================================================================
// 5. RENDER GIAO DIỆN CHUNG (SIDEBAR, PRACTICE, MISTAKES, ANALYTICS)
// =========================================================================
function refreshAllUI() {
    saveToLocalStorage();
    renderSidebar();
    updateGlobalBadges();
    if (state.currentView === 'practice') renderPracticeView();
    else if (state.currentView === 'exam') renderExamView();
    else if (state.currentView === 'mistakes') renderMistakesView();
    else if (state.currentView === 'analytics') renderAnalyticsView();
}

function updateGlobalBadges() {
    const activeMistakes = Object.values(state.mistakes).filter(m => !m.mastered).length;
    ['badge-mistakes-top', 'badge-mistakes-mob'].forEach(id => {
        const el = document.getElementById(id);
        if (!el) return;
        if (activeMistakes > 0) {
            el.textContent = activeMistakes;
            el.classList.remove('hidden');
        } else {
            el.classList.add('hidden');
        }
    });

    ['practice', 'exam', 'mistakes', 'analytics'].forEach(v => {
        const desk = document.getElementById(`tab-${v}`);
        const mob = document.getElementById(`mob-tab-${v}`);
        const isAct = state.currentView === v;
        if (desk) {
            desk.className = `nav-tab px-3.5 py-1.5 rounded-lg text-sm font-semibold flex items-center gap-1.5 ${
                isAct
                    ? 'bg-white dark:bg-slate-900 text-brand-600 dark:text-brand-400 shadow-sm ring-1 ring-slate-200/70 dark:ring-slate-700/70'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`;
        }
        if (mob) {
            mob.className = `flex-1 py-1.5 rounded-lg text-[11px] font-semibold text-center transition flex items-center justify-center gap-1 ${
                isAct
                    ? 'bg-brand-50 dark:bg-brand-900/40 text-brand-700 dark:text-brand-300'
                    : 'text-slate-500 dark:text-slate-400'
            }`;
        }
    });
}

function renderSidebar() {
    const container = document.getElementById('topic-list');
    let totalQ = 0;

    container.innerHTML = TOPICS_DATA.map(t => {
        const countQ = t.mcq.length + t.tf.length + t.short.length;
        totalQ += countQ;
        let answered = 0;
        let wrong = 0;

        t.mcq.forEach(([num]) => {
            const k = getQKey(t.id, 'mcq', num);
            if (state.answers[k]) answered++;
            if (state.mistakes[k] && !state.mistakes[k].mastered) wrong++;
        });
        t.tf.forEach(item => {
            const k = getQKey(t.id, 'tf', item.num);
            if (state.answers[k] && Object.keys(state.answers[k]).length > 0) answered++;
            if (state.mistakes[k] && !state.mistakes[k].mastered) wrong++;
        });
        t.short.forEach(item => {
            const k = getQKey(t.id, 'short', item.num);
            if (state.answers[k] && String(state.answers[k]).trim() !== '') answered++;
            if (state.mistakes[k] && !state.mistakes[k].mastered) wrong++;
        });

        const pct = countQ ? Math.round((answered / countQ) * 100) : 0;
        const isActive = state.currentView === 'practice' && state.currentTopicId === t.id;
        return `
            <button onclick="selectTopic(${t.id})" class="w-full text-left p-3 rounded-xl border transition flex flex-col gap-1.5 ${
                isActive
                    ? 'bg-brand-50/90 dark:bg-brand-900/30 border-brand-400/80 dark:border-brand-700 shadow-xs'
                    : 'bg-transparent border-transparent hover:bg-slate-100/80 dark:hover:bg-slate-800/60'
            }">
                <div class="flex items-start justify-between gap-2">
                    <span class="text-[11px] font-bold ${isActive ? 'text-brand-700 dark:text-brand-300' : 'text-slate-500 dark:text-slate-400'}">Chuyên đề ${t.id}</span>
                    <div class="flex items-center gap-1">
                        ${wrong > 0 ? `<span class="px-1.5 py-0.5 rounded-md text-[10px] font-bold bg-rose-100 dark:bg-rose-900/50 text-rose-600 dark:text-rose-300">${wrong} sai</span>` : ''}
                        <span class="px-1.5 py-0.5 rounded-md text-[10px] font-mono font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">${answered}/${countQ}</span>
                    </div>
                </div>
                <div class="text-xs sm:text-[13px] font-semibold leading-snug line-clamp-2 ${isActive ? 'text-slate-900 dark:text-white' : 'text-slate-700 dark:text-slate-300'}">
                    ${t.title}
                </div>
                <div class="h-1 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div class="h-full rounded-full transition-all ${pct === 100 ? 'bg-emerald-500' : 'bg-brand-500/75'}" style="width: ${pct}%"></div>
                </div>
            </button>
        `;
    }).join('');

    document.getElementById('sidebar-summary').textContent = `Tổng ${totalQ} câu hỏi chuẩn`;
}

function renderPracticeView() {
    const topic = getTopicById(state.currentTopicId);
    document.getElementById('current-topic-badge').textContent = `Chuyên đề ${topic.id}`;
    document.getElementById('current-topic-title').textContent = topic.title;

    const examBtn = document.getElementById('mode-exam-btn');
    const instBtn = document.getElementById('mode-instant-btn');
    examBtn.className = `px-3 py-1.5 rounded-lg text-xs font-semibold transition ${state.practiceMode === 'exam' ? 'bg-white dark:bg-slate-900 text-brand-600 dark:text-brand-400 shadow-sm' : 'text-slate-500'}`;
    instBtn.className = `px-3 py-1.5 rounded-lg text-xs font-semibold transition ${state.practiceMode === 'instant' ? 'bg-white dark:bg-slate-900 text-brand-600 dark:text-brand-400 shadow-sm' : 'text-slate-500'}`;

    const isGraded = Boolean(state.gradedTopics[topic.id]);
    const statusPill = document.getElementById('topic-status-pill');
    statusPill.textContent = isGraded ? 'Đã chấm điểm' : (state.practiceMode === 'instant' ? 'Chấm tức thì' : 'Đang làm bài');
    statusPill.className = `px-2.5 py-0.5 rounded-full text-xs font-semibold ${
        isGraded ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
    }`;

    document.querySelectorAll('.filter-pill').forEach(btn => {
        const act = btn.dataset.filter === state.partFilter;
        btn.className = `filter-pill px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
            act ? 'bg-brand-600 text-white shadow-sm' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
        }`;
    });

    const totalQ = topic.mcq.length + topic.tf.length + topic.short.length;
    let answeredQ = 0;
    let earnedScore = 0, maxTotalScore = 0;
    let mcqRight = 0, tfSubsRight = 0, tfSubsTotal = topic.tf.length * 4, shortRight = 0;

    topic.mcq.forEach(([num]) => {
        const k = getQKey(topic.id, 'mcq', num);
        if (state.answers[k]) answeredQ++;
        const ev = evaluateQuestion(topic.id, 'mcq', num);
        earnedScore += ev.score; maxTotalScore += ev.maxScore;
        if (ev.status === 'correct') mcqRight++;
    });
    topic.tf.forEach(item => {
        const k = getQKey(topic.id, 'tf', item.num);
        if (state.answers[k] && Object.keys(state.answers[k]).length > 0) answeredQ++;
        const ev = evaluateQuestion(topic.id, 'tf', item.num);
        earnedScore += ev.score; maxTotalScore += ev.maxScore;
        tfSubsRight += (ev.correctSubs || 0);
    });
    topic.short.forEach(item => {
        const k = getQKey(topic.id, 'short', item.num);
        if (state.answers[k] && String(state.answers[k]).trim() !== '') answeredQ++;
        const ev = evaluateQuestion(topic.id, 'short', item.num);
        earnedScore += ev.score; maxTotalScore += ev.maxScore;
        if (ev.status === 'correct') shortRight++;
    });

    const pct = totalQ ? Math.round((answeredQ / totalQ) * 100) : 0;
    document.getElementById('topic-progress-bar').style.width = `${pct}%`;
    document.getElementById('topic-progress-text').textContent = `${answeredQ}/${totalQ} câu (${pct}%)`;

    const resBanner = document.getElementById('result-banner');
    if (isGraded) {
        resBanner.classList.remove('hidden');
        const score10 = maxTotalScore > 0 ? ((earnedScore / maxTotalScore) * 10).toFixed(2) : '0.00';
        document.getElementById('res-score-10').textContent = score10;
        document.getElementById('res-detail-text').textContent =
            `Phần I: ${mcqRight}/${topic.mcq.length} câu • Phần II: ${tfSubsRight}/${tfSubsTotal} ý • Phần III: ${shortRight}/${topic.short.length} câu`;
        const badgeInfo = getGradeBadgeInfo(parseFloat(score10));
        const badge = document.getElementById('res-grade-badge');
        badge.textContent = badgeInfo.text;
        badge.className = badgeInfo.cls;
    } else {
        resBanner.classList.add('hidden');
    }

    const qContainer = document.getElementById('questions-container');
    let html = '';

    if (state.partFilter === 'all' || state.partFilter === 'mcq' || state.partFilter === 'flagged') {
        const mcqList = topic.mcq.filter(([num]) => state.partFilter === 'flagged' ? state.flags[getQKey(topic.id, 'mcq', num)] : true);
        if (mcqList.length > 0) {
            html += `
                <div class="surface-card rounded-2xl p-4 sm:p-6 part-accent-mcq">
                    <div class="flex items-center justify-between mb-4 pb-3 border-b border-slate-100 dark:border-slate-800">
                        <div>
                            <h3 class="font-bold text-base sm:text-lg text-slate-900 dark:text-white">Phần I. Trắc nghiệm nhiều lựa chọn</h3>
                            <p class="text-xs text-slate-500 dark:text-slate-400">Chọn 1 đáp án đúng nhất (A, B, C hoặc D)</p>
                        </div>
                        <span class="text-xs font-bold px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300">${mcqList.length} câu</span>
                    </div>
                    <div class="space-y-4">
                        ${mcqList.map(item => renderMcqCard(topic.id, item, false)).join('')}
                    </div>
                </div>
            `;
        }
    }

    if (state.partFilter === 'all' || state.partFilter === 'tf' || state.partFilter === 'flagged') {
        const tfList = topic.tf.filter(item => state.partFilter === 'flagged' ? state.flags[getQKey(topic.id, 'tf', item.num)] : true);
        if (tfList.length > 0) {
            html += `
                <div class="surface-card rounded-2xl p-4 sm:p-6 part-accent-tf">
                    <div class="flex items-center justify-between mb-4 pb-3 border-b border-slate-100 dark:border-slate-800">
                        <div>
                            <h3 class="font-bold text-base sm:text-lg text-slate-900 dark:text-white">Phần II. Trắc nghiệm Đúng - Sai</h3>
                            <p class="text-xs text-slate-500 dark:text-slate-400">Chấm chuẩn Bộ GD&ĐT: Đúng 1 ý (0,1đ) • 2 ý (0,25đ) • 3 ý (0,5đ) • 4 ý (1,0đ)</p>
                        </div>
                        <span class="text-xs font-bold px-2.5 py-1 rounded-lg bg-sky-50 dark:bg-sky-950/50 text-sky-700 dark:text-sky-300">${tfList.length} câu</span>
                    </div>
                    <div class="space-y-4">
                        ${tfList.map(item => renderTfCard(topic.id, item, false)).join('')}
                    </div>
                </div>
            `;
        }
    }

    if (state.partFilter === 'all' || state.partFilter === 'short' || state.partFilter === 'flagged') {
        const shortList = topic.short.filter(item => state.partFilter === 'flagged' ? state.flags[getQKey(topic.id, 'short', item.num)] : true);
        if (shortList.length > 0) {
            html += `
                <div class="surface-card rounded-2xl p-4 sm:p-6 part-accent-short">
                    <div class="flex items-center justify-between mb-4 pb-3 border-b border-slate-100 dark:border-slate-800">
                        <div>
                            <h3 class="font-bold text-base sm:text-lg text-slate-900 dark:text-white">Phần III. Trả lời ngắn</h3>
                            <p class="text-xs text-slate-500 dark:text-slate-400">Nhập kết quả số (dùng dấu phẩy hoặc chấm đều được)</p>
                        </div>
                        <span class="text-xs font-bold px-2.5 py-1 rounded-lg bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300">${shortList.length} câu</span>
                    </div>
                    <div class="space-y-4">
                        ${shortList.map(item => renderShortCard(topic.id, item, false)).join('')}
                    </div>
                </div>
            `;
        } else if (state.partFilter === 'short' && topic.short.length === 0) {
            html += `
                <div class="surface-card rounded-2xl p-8 text-center text-slate-500">
                    Chuyên đề này hiện chưa có câu hỏi Phần III.
                </div>
            `;
        }
    }

    if (!html) {
        html = `
            <div class="surface-card rounded-2xl p-10 text-center">
                <div class="text-4xl mb-2">🚩</div>
                <p class="text-slate-600 dark:text-slate-300 font-medium">Không có câu hỏi nào phù hợp với bộ lọc này.</p>
            </div>
        `;
    }

    qContainer.innerHTML = html;
    renderNavigator(topic);
}

function renderMcqCard(topicId, item, fromDrill) {
    const [num, , questionText, options] = item;
    const correct = getEffectiveAnswer(topicId, 'mcq', num);
    const qKey = getQKey(topicId, 'mcq', num);
    const userAns = state.answers[qKey];
    const graded = fromDrill ? Boolean(state.instantGraded[qKey] && userAns) : isQuestionGraded(topicId, qKey);
    const isFlagged = Boolean(state.flags[qKey]);
    const hasNote = Boolean(state.notes[qKey]);
    const isCorrect = userAns === correct;

    let borderCls = 'border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30';
    if (graded && userAns) {
        borderCls = isCorrect
            ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50/40 dark:bg-emerald-950/25'
            : 'border-rose-300 dark:border-rose-800 bg-rose-50/40 dark:bg-rose-950/25';
    }

    const letters = ['A', 'B', 'C', 'D'];

    return `
        <div id="qcard-${qKey}" class="question-card rounded-2xl p-4 border ${borderCls}">
            <div class="flex items-start justify-between gap-2 mb-3">
                <div class="flex-1 text-sm sm:text-[15px] text-slate-800 dark:text-slate-100 leading-relaxed">
                    <span class="inline-flex items-center gap-1.5 mr-1.5 align-middle">
                        <span class="font-extrabold text-brand-700 dark:text-brand-400">Câu ${num}.</span>
                        ${fromDrill ? `<span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200">CĐ ${topicId}</span>` : ''}
                        ${renderOverrideBadge(qKey, 'mcq')}
                    </span>
                    <span class="font-medium">${escapeHtml(questionText).replace(/\*\*(.*?)\*\*/g, '<strong class="font-extrabold underline decoration-rose-400">$1</strong>')}</span>
                    ${graded && userAns ? (isCorrect
                        ? `<span class="ml-2 inline-block text-xs font-bold text-emerald-600 dark:text-emerald-400">✓ Chính xác</span>`
                        : `<span class="ml-2 inline-block text-xs font-bold text-rose-600 dark:text-rose-400">✕ Đáp án đúng: ${correct}</span>`) : ''}
                </div>
                <div class="flex items-center gap-1 shrink-0 no-print">
                    ${renderReportButton(topicId, 'mcq', num)}
                    <button onclick="openNoteModal('${qKey}', 'Ghi chú CĐ ${topicId} - Phần I Câu ${num}')" class="p-1.5 rounded-lg text-xs hover:bg-slate-200 dark:hover:bg-slate-700 ${hasNote ? 'text-brand-600 dark:text-brand-400' : 'text-slate-400'}" title="Ghi chú">${hasNote ? '📝' : '✎'}</button>
                    <button onclick="toggleFlag('${qKey}')" class="p-1.5 rounded-lg text-xs hover:bg-slate-200 dark:hover:bg-slate-700 ${isFlagged ? 'text-amber-500' : 'text-slate-400'}" title="Gắn cờ ôn lại">🚩</button>
                </div>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                ${letters.map((opt, idx) => {
                    let btnCls = 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-brand-500 hover:bg-brand-50/40 dark:hover:bg-slate-800';
                    let badgeCls = 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300';
                    if (graded) {
                        if (opt === correct) {
                            btnCls = 'bg-emerald-500/15 dark:bg-emerald-500/20 border-emerald-500 text-emerald-900 dark:text-emerald-100 font-semibold';
                            badgeCls = 'bg-emerald-500 text-white';
                        } else if (opt === userAns && opt !== correct) {
                            btnCls = 'bg-rose-500/15 dark:bg-rose-500/20 border-rose-500 text-rose-900 dark:text-rose-100 font-semibold';
                            badgeCls = 'bg-rose-500 text-white';
                        } else {
                            btnCls = 'bg-white/60 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 text-slate-400';
                        }
                    } else if (userAns === opt) {
                        btnCls = 'bg-sky-500/15 dark:bg-sky-500/20 border-sky-500 text-sky-900 dark:text-sky-100 font-semibold';
                        badgeCls = 'bg-sky-500 text-white';
                    }
                    return `
                        <button onclick="selectMcq(${topicId}, ${num}, '${opt}', ${fromDrill})" class="opt-btn flex items-start gap-2.5 text-left p-2.5 rounded-xl border text-sm ${btnCls}">
                            <span class="w-6 h-6 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 ${badgeCls}">${opt}</span>
                            <span class="leading-snug">${escapeHtml(options[idx])}</span>
                        </button>
                    `;
                }).join('')}
            </div>
            ${hasNote ? `<div class="mt-3 text-xs text-slate-600 dark:text-slate-300 bg-white/80 dark:bg-slate-900/80 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700">📌 ${escapeHtml(state.notes[qKey])}</div>` : ''}
        </div>
    `;
}

function renderTfCard(topicId, item, fromDrill) {
    const qKey = getQKey(topicId, 'tf', item.num);
    const correctAns = getEffectiveAnswer(topicId, 'tf', item.num);
    const userAns = state.answers[qKey] || {};
    const graded = fromDrill ? Boolean(state.instantGraded[qKey]) : isQuestionGraded(topicId, qKey);
    const isFlagged = Boolean(state.flags[qKey]);
    const hasNote = Boolean(state.notes[qKey]);
    const evalRes = evaluateQuestion(topicId, 'tf', item.num);

    return `
        <div id="qcard-${qKey}" class="question-card rounded-2xl p-4 sm:p-5 border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30">
            <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div class="flex flex-wrap items-center gap-2">
                    <span class="font-extrabold text-sm sm:text-base text-sky-700 dark:text-sky-400">${item.label}</span>
                    ${fromDrill ? `<span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200">CĐ ${topicId}</span>` : ''}
                    ${renderOverrideBadge(qKey, 'tf')}
                    ${graded ? `<span class="text-xs font-bold px-2.5 py-0.5 rounded-full ${evalRes.correctSubs === 4 ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300' : 'bg-amber-100 text-amber-700 dark:bg-amber-900/50 dark:text-amber-300'}">Đúng ${evalRes.correctSubs}/4 ý (${evalRes.score}đ)</span>` : ''}
                </div>
                <div class="flex items-center gap-1 no-print">
                    ${renderReportButton(topicId, 'tf', item.num)}
                    <button onclick="openNoteModal('${qKey}', 'Ghi chú CĐ ${topicId} - Phần II ${item.label}')" class="p-1.5 rounded-lg text-xs hover:bg-slate-200 dark:hover:bg-slate-700 ${hasNote ? 'text-brand-600' : 'text-slate-400'}" title="Ghi chú">${hasNote ? '📝' : '✎'}</button>
                    <button onclick="toggleFlag('${qKey}')" class="p-1.5 rounded-lg text-xs hover:bg-slate-200 dark:hover:bg-slate-700 ${isFlagged ? 'text-amber-500' : 'text-slate-400'}" title="Gắn cờ">🚩</button>
                </div>
            </div>

            <div class="text-sm text-slate-700 dark:text-slate-200 mb-4">${formatRichText(item.text)}</div>

            <div class="space-y-2.5">
                ${['a', 'b', 'c', 'd'].map(sub => {
                    const uVal = userAns[sub];
                    const cVal = correctAns[sub];
                    const subNote = item.notes && item.notes[sub] ? item.notes[sub] : '';

                    const getBtnStyle = (isTrueBtn) => {
                        if (graded) {
                            if (cVal === isTrueBtn) return 'bg-emerald-500 border-emerald-500 text-white font-bold';
                            if (uVal === isTrueBtn && uVal !== cVal) return 'bg-rose-500 border-rose-500 text-white font-bold';
                            return 'bg-white/60 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 text-slate-400';
                        }
                        if (uVal === isTrueBtn) return 'bg-sky-500 border-sky-500 text-white font-bold';
                        return 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-brand-500';
                    };

                    return `
                        <div class="flex flex-col gap-2 bg-white dark:bg-slate-900 p-3 rounded-xl border border-slate-200 dark:border-slate-700/80">
                            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                                <div class="text-sm text-slate-800 dark:text-slate-100 leading-relaxed flex-1">
                                    <span class="font-bold text-brand-700 dark:text-brand-400 mr-1">${sub})</span>
                                    <span>${escapeHtml(item.subs[sub])}</span>
                                </div>
                                <div class="flex gap-1.5 shrink-0 self-end sm:self-center">
                                    <button onclick="selectTf(${topicId}, ${item.num}, '${sub}', true, ${fromDrill})" class="opt-btn px-3.5 py-1.5 rounded-lg border text-xs font-semibold ${getBtnStyle(true)}">Đúng</button>
                                    <button onclick="selectTf(${topicId}, ${item.num}, '${sub}', false, ${fromDrill})" class="opt-btn px-3.5 py-1.5 rounded-lg border text-xs font-semibold ${getBtnStyle(false)}">Sai</button>
                                </div>
                            </div>
                            ${graded && subNote ? `<div class="text-xs text-brand-700 dark:text-brand-300 bg-brand-50 dark:bg-brand-900/30 px-2.5 py-1.5 rounded-lg">💡 ${subNote}</div>` : ''}
                        </div>
                    `;
                }).join('')}
            </div>
            ${hasNote ? `<div class="mt-3 text-xs text-slate-600 dark:text-slate-300 bg-white/80 dark:bg-slate-900/80 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700">📌 ${escapeHtml(state.notes[qKey])}</div>` : ''}
        </div>
    `;
}

function renderShortCard(topicId, item, fromDrill) {
    const qKey = getQKey(topicId, 'short', item.num);
    const correctAns = getEffectiveAnswer(topicId, 'short', item.num);
    const userAns = state.answers[qKey] || '';
    const graded = fromDrill ? Boolean(state.instantGraded[qKey]) : isQuestionGraded(topicId, qKey);
    const isFlagged = Boolean(state.flags[qKey]);
    const hasNote = Boolean(state.notes[qKey]);
    const isCorrect = isShortCorrect(userAns, correctAns);

    return `
        <div id="qcard-${qKey}" class="question-card rounded-2xl p-4 sm:p-5 border ${
            graded
                ? (isCorrect ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50/40 dark:bg-emerald-950/30' : 'border-rose-300 dark:border-rose-800 bg-rose-50/40 dark:bg-rose-950/30')
                : 'border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30'
        }">
            <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div class="flex flex-wrap items-center gap-2">
                    <span class="font-extrabold text-sm sm:text-base text-amber-600 dark:text-amber-400">Câu ${item.num}</span>
                    ${fromDrill ? `<span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200">CĐ ${topicId}</span>` : ''}
                    ${renderOverrideBadge(qKey, 'short', item.unit)}
                    <span class="text-xs text-slate-500 dark:text-slate-400">(Đơn vị: ${item.unit})</span>
                </div>
                <div class="flex items-center gap-1 no-print">
                    ${renderReportButton(topicId, 'short', item.num)}
                    <button onclick="openNoteModal('${qKey}', 'Ghi chú CĐ ${topicId} - Phần III Câu ${item.num}')" class="p-1.5 rounded-lg text-xs hover:bg-slate-200 dark:hover:bg-slate-700 ${hasNote ? 'text-brand-600' : 'text-slate-400'}" title="Ghi chú">${hasNote ? '📝' : '✎'}</button>
                    <button onclick="toggleFlag('${qKey}')" class="p-1.5 rounded-lg text-xs hover:bg-slate-200 dark:hover:bg-slate-700 ${isFlagged ? 'text-amber-500' : 'text-slate-400'}" title="Gắn cờ">🚩</button>
                </div>
            </div>

            <div class="text-sm text-slate-800 dark:text-slate-100 mb-3.5">${formatRichText(item.text)}</div>

            <div class="flex flex-col sm:flex-row gap-2">
                <div class="relative flex-1">
                    <input type="text" value="${escapeHtml(userAns)}"
                        oninput="updateShortInput(${topicId}, ${item.num}, this.value)"
                        onkeydown="if(event.key==='Enter') checkShortAnswer(${topicId}, ${item.num}, ${fromDrill})"
                        ${!fromDrill && state.gradedTopics[topicId] ? 'disabled' : ''}
                        placeholder="Nhập đáp án số (VD: 72,3)..."
                        class="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2.5 pr-16 text-sm font-semibold focus:ring-2 focus:ring-brand-500 outline-none">
                    <span class="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-medium text-slate-400">${item.unit}</span>
                </div>
                ${(fromDrill || state.practiceMode === 'instant') && !(state.gradedTopics[topicId] && !fromDrill) ? `
                    <button onclick="checkShortAnswer(${topicId}, ${item.num}, ${fromDrill})" class="px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold shadow-sm transition whitespace-nowrap">
                        Kiểm tra
                    </button>
                ` : ''}
            </div>

            ${graded ? `
                <div class="mt-3 p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs space-y-1.5">
                    <div class="font-bold ${isCorrect ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}">
                        ${isCorrect ? '✓ Chính xác!' : `✕ Đáp án đúng: ${correctAns} (${item.unit})`}
                    </div>
                    <div class="text-slate-600 dark:text-slate-300 font-mono bg-slate-50 dark:bg-slate-800/80 px-2.5 py-1.5 rounded-lg">
                        ${state.answerOverrides[qKey] ? `🔄 Đã cập nhật theo cộng đồng (gốc: ${escapeHtml(String(item.ans))} ${item.unit}). ` : ''}📐 ${item.explanation}
                    </div>
                </div>
            ` : ''}
            ${hasNote ? `<div class="mt-3 text-xs text-slate-600 dark:text-slate-300 bg-white/80 dark:bg-slate-900/80 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700">📌 ${escapeHtml(state.notes[qKey])}</div>` : ''}
        </div>
    `;
}

function renderNavigator(topic) {
    const nav = document.getElementById('question-navigator');
    const makeBtn = (type, num, label) => {
        const qKey = getQKey(topic.id, type, num);
        const graded = isQuestionGraded(topic.id, qKey);
        const evalRes = evaluateQuestion(topic.id, type, num);
        const flagged = state.flags[qKey];
        let cls = 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700';
        if (graded && evalRes.status === 'correct') cls = 'bg-emerald-500 text-white font-bold';
        else if (graded && evalRes.status === 'wrong') cls = 'bg-rose-500 text-white font-bold';
        else if (evalRes.status !== 'unanswered') cls = 'bg-sky-500 text-white font-bold';
        if (flagged) cls += ' ring-2 ring-amber-400 ring-offset-1 dark:ring-offset-slate-900';
        return `<button onclick="scrollToQuestion('${qKey}')" class="nav-qbtn h-8 rounded-lg text-xs font-mono ${cls}">${label}</button>`;
    };

    let html = '';
    if (topic.mcq.length) {
        html += `<div><div class="text-[11px] font-bold text-slate-400 uppercase mb-1.5">Phần I (ABCD)</div>
            <div class="grid grid-cols-6 gap-1.5">${topic.mcq.map(([n]) => makeBtn('mcq', n, n)).join('')}</div></div>`;
    }
    if (topic.tf.length) {
        html += `<div><div class="text-[11px] font-bold text-slate-400 uppercase mb-1.5">Phần II (Đ/S)</div>
            <div class="grid grid-cols-5 gap-1.5">${topic.tf.map(i => makeBtn('tf', i.num, `C${i.num}`)).join('')}</div></div>`;
    }
    if (topic.short.length) {
        html += `<div><div class="text-[11px] font-bold text-slate-400 uppercase mb-1.5">Phần III (Ngắn)</div>
            <div class="grid grid-cols-5 gap-1.5">${topic.short.map(i => makeBtn('short', i.num, `C${i.num}`)).join('')}</div></div>`;
    }
    nav.innerHTML = html;
}

// =========================================================================
// 6. KHO CÂU SAI & LUYỆN LẠI THÔNG MINH
// =========================================================================
function populateMistakeTopicFilter() {
    const sel = document.getElementById('mistake-topic-filter');
    sel.innerHTML = `<option value="all">Tất cả 13 chuyên đề</option>` +
        TOPICS_DATA.map(t => `<option value="${t.id}">Chuyên đề ${t.id}: ${t.title}</option>`).join('');
}

function setMistakeTab(tab) {
    state.mistakeTab = tab;
    renderMistakesView();
}

function renderMistakesView() {
    const filterTopic = document.getElementById('mistake-topic-filter').value;
    const wrongKeys = Object.keys(state.mistakes).filter(k => !state.mistakes[k].mastered);
    const flaggedKeys = Object.keys(state.flags);

    document.getElementById('count-wrong-tab').textContent = wrongKeys.length;
    document.getElementById('count-flagged-tab').textContent = flaggedKeys.length;

    document.getElementById('mtab-wrong').className = `px-4 py-2 rounded-xl text-xs font-bold transition ${state.mistakeTab === 'wrong' ? 'bg-rose-500 text-white shadow-sm' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'}`;
    document.getElementById('mtab-flagged').className = `px-4 py-2 rounded-xl text-xs font-bold transition ${state.mistakeTab === 'flagged' ? 'bg-amber-500 text-white shadow-sm' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'}`;

    let keys = state.mistakeTab === 'wrong' ? wrongKeys : flaggedKeys;
    if (filterTopic !== 'all') {
        const tid = parseInt(filterTopic, 10);
        keys = keys.filter(k => parseQKey(k).topicId === tid);
    }

    const container = document.getElementById('mistakes-list');
    if (keys.length === 0) {
        container.innerHTML = `
            <div class="surface-card rounded-2xl p-12 text-center">
                <div class="text-5xl mb-3">${state.mistakeTab === 'wrong' ? '🎉' : '🚩'}</div>
                <h3 class="text-lg font-bold text-slate-900 dark:text-white mb-1">
                    ${state.mistakeTab === 'wrong' ? 'Tuyệt vời! Chưa có câu sai nào cần ôn.' : 'Chưa có câu nào được gắn cờ.'}
                </h3>
                <p class="text-sm text-slate-500 dark:text-slate-400 mb-5">
                    ${state.mistakeTab === 'wrong' ? 'Hãy tiếp tục luyện các chuyên đề khác hoặc tạo đề thi ngẫu nhiên. Bất kỳ câu nào sai sẽ tự động xuất hiện ở đây.' : 'Bấm biểu tượng 🚩 ở bất kỳ câu hỏi nào bạn thấy khó để lưu lại ôn tập.'}
                </p>
                <button onclick="switchView('practice')" class="px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold shadow-sm transition">
                    Quay lại làm bài
                </button>
            </div>
        `;
        return;
    }

    container.innerHTML = keys.map(qKey => {
        const { topicId, type, num } = parseQKey(qKey);
        const topic = getTopicById(topicId);
        const meta = state.mistakes[qKey];
        let cardHtml = '';

        if (type === 'mcq') {
            const item = topic.mcq.find(x => x[0] === num);
            cardHtml = renderMcqCard(topicId, item, true);
        } else if (type === 'tf') {
            const item = topic.tf.find(x => x.num === num);
            cardHtml = renderTfCard(topicId, item, true);
        } else if (type === 'short') {
            const item = topic.short.find(x => x.num === num);
            cardHtml = renderShortCard(topicId, item, true);
        }

        return `
            <div class="surface-card rounded-2xl p-4 space-y-3">
                <div class="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
                    <div class="text-xs font-bold text-slate-600 dark:text-slate-300">
                        Chuyên đề ${topicId}: ${topic.title}
                        ${meta ? `<span class="ml-2 px-2 py-0.5 rounded-full bg-rose-100 dark:bg-rose-900/50 text-rose-600 dark:text-rose-300">Đã sai ${meta.wrongCount} lần</span>` : ''}
                    </div>
                    <button onclick="resetSingleQuestionForDrill('${qKey}')" class="px-3 py-1 rounded-lg bg-brand-50 dark:bg-brand-900/40 hover:bg-brand-100 text-brand-700 dark:text-brand-300 text-xs font-bold transition">
                        ↺ Ẩn đáp án & Làm lại câu này
                    </button>
                </div>
                ${cardHtml}
            </div>
        `;
    }).join('');
}

function resetSingleQuestionForDrill(qKey) {
    delete state.answers[qKey];
    delete state.instantGraded[qKey];
    renderMistakesView();
    showToast('Đã ẩn đáp án! Hãy chọn lại câu trả lời của bạn.', 'info');
}

function clearMasteredMistakes() {
    let count = 0;
    Object.keys(state.mistakes).forEach(k => {
        if (state.mistakes[k].mastered) {
            delete state.mistakes[k];
            count++;
        }
    });
    showToast(count > 0 ? `Đã dọn ${count} câu bạn đã khắc phục thành công!` : 'Chưa có câu nào mới khắc phục để dọn.', 'info');
    refreshAllUI();
}

// =========================================================================
// 7. THỐNG KÊ & PHÂN TÍCH NĂNG LỰC
// =========================================================================
function renderAnalyticsView() {
    let totalQ = 0, totalAns = 0, totalGraded = 0, totalRight = 0;
    const typeStats = { mcq: { right: 0, graded: 0 }, tf: { right: 0, graded: 0 }, short: { right: 0, graded: 0 } };
    const topicPerf = [];

    TOPICS_DATA.forEach(t => {
        const tTotal = t.mcq.length + t.tf.length + t.short.length;
        let tGraded = 0, tRight = 0;
        totalQ += tTotal;

        const processItem = (type, num) => {
            const k = getQKey(t.id, type, num);
            const ev = evaluateQuestion(t.id, type, num);
            if (ev.status !== 'unanswered') totalAns++;
            if (isQuestionGraded(t.id, k) && ev.status !== 'unanswered') {
                totalGraded++; tGraded++; typeStats[type].graded++;
                if (ev.status === 'correct') {
                    totalRight++; tRight++; typeStats[type].right++;
                }
            }
        };

        t.mcq.forEach(([n]) => processItem('mcq', n));
        t.tf.forEach(i => processItem('tf', i.num));
        t.short.forEach(i => processItem('short', i.num));

        topicPerf.push({ id: t.id, title: t.title, total: tTotal, graded: tGraded, right: tRight, acc: tGraded ? Math.round((tRight / tGraded) * 100) : null });
    });

    const activeWrong = Object.values(state.mistakes).filter(m => !m.mastered).length;
    const overallAcc = totalGraded ? Math.round((totalRight / totalGraded) * 100) : 0;

    document.getElementById('stat-total-answered').textContent = totalAns;
    document.getElementById('stat-total-questions').textContent = `trên tổng số ${totalQ} câu`;
    document.getElementById('stat-accuracy').textContent = `${overallAcc}%`;
    document.getElementById('stat-wrong-count').textContent = activeWrong;
    document.getElementById('stat-best-streak').textContent = `${state.bestStreak} 🔥`;
    document.getElementById('stat-cur-streak').textContent = state.currentStreak;

    document.getElementById('analytics-topic-bars').innerHTML = topicPerf.map(tp => {
        const barColor = tp.acc === null ? 'bg-slate-300 dark:bg-slate-700' : (tp.acc >= 80 ? 'bg-emerald-500' : tp.acc >= 50 ? 'bg-amber-500' : 'bg-rose-500');
        return `
            <div class="space-y-1">
                <div class="flex justify-between text-xs">
                    <button onclick="selectTopic(${tp.id})" class="font-semibold text-slate-700 dark:text-slate-200 hover:text-brand-600 truncate pr-2 text-left">
                        CĐ ${tp.id}: ${tp.title}
                    </button>
                    <span class="font-bold font-mono shrink-0 ${tp.acc === null ? 'text-slate-400' : 'text-slate-700 dark:text-slate-200'}">
                        ${tp.acc === null ? 'Chưa chấm' : `${tp.acc}% (${tp.right}/${tp.graded})`}
                    </span>
                </div>
                <div class="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div class="h-full ${barColor} rounded-full transition-all" style="width: ${tp.acc === null ? 0 : tp.acc}%"></div>
                </div>
            </div>
        `;
    }).join('');

    const typeLabels = { mcq: 'Phần I: Trắc nghiệm ABCD', tf: 'Phần II: Đúng - Sai (4/4 ý)', short: 'Phần III: Trả lời ngắn' };
    document.getElementById('analytics-type-bars').innerHTML = ['mcq', 'tf', 'short'].map(type => {
        const st = typeStats[type];
        const acc = st.graded ? Math.round((st.right / st.graded) * 100) : 0;
        return `
            <div>
                <div class="flex justify-between text-xs font-semibold mb-1">
                    <span>${typeLabels[type]}</span>
                    <span class="font-mono">${st.graded ? `${acc}% (${st.right}/${st.graded})` : 'Chưa làm'}</span>
                </div>
                <div class="h-2.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div class="h-full bg-brand-500 rounded-full transition-all" style="width: ${acc}%"></div>
                </div>
            </div>
        `;
    }).join('');

    const weakest = topicPerf.filter(t => t.acc !== null).sort((a, b) => a.acc - b.acc)[0];
    const adviceEl = document.getElementById('smart-advice');
    if (!weakest) {
        adviceEl.textContent = 'Hãy bắt đầu làm bài ở Chuyên đề 1, tạo đề thi ngẫu nhiên 24 câu, hoặc bật chế độ "Chấm tức thì" để hệ thống phân tích điểm mạnh và điểm yếu của bạn!';
    } else if (activeWrong > 0) {
        adviceEl.textContent = `Chuyên đề bạn cần ưu tiên nhất hiện tại là Chuyên đề ${weakest.id} (${weakest.title}) với độ chính xác ${weakest.acc}%. Ngoài ra, bạn đang có ${activeWrong} câu sai trong Kho câu sai — hãy vào tab "Luyện câu sai" để khắc phục dứt điểm nhé!`;
    } else {
        adviceEl.textContent = `Phong độ rất ấn tượng! Độ chính xác trung bình đạt ${overallAcc}% và không còn câu sai tồn đọng. Hãy thử sức với tab "Tạo đề thi" (16 TN • 4 Đ/S • 4 TLN) để rèn phản xạ phòng thi!`;
    }
}

// =========================================================================
// 8. MÁY TÍNH CÔNG THỨC ĐỊA LÍ
// =========================================================================
function updateCalcInputs() {
    const type = document.getElementById('calc-formula').value;
    const box = document.getElementById('calc-inputs');
    document.getElementById('calc-result-box').classList.add('hidden');

    const field = (id, label, ph) => `
        <div>
            <label class="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">${label}</label>
            <input id="${id}" type="text" placeholder="${ph}" class="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-brand-500">
        </div>
    `;

    if (type === 'ratio') box.innerHTML = field('c-a', 'Giá trị thành phần', 'VD: 3260') + field('c-b', 'Tổng giá trị', 'VD: 4510');
    else if (type === 'growth') box.innerHTML = field('c-a', 'Giá trị năm sau', 'VD: 14.7') + field('c-b', 'Giá trị năm trước', 'VD: 14.3');
    else if (type === 'density') box.innerHTML = field('c-a', 'Dân số (người)', 'VD: 99470000') + field('c-b', 'Diện tích (km²)', 'VD: 331212');
    else if (type === 'yield') box.innerHTML = field('c-a', 'Sản lượng (tấn)', 'VD: 6676') + field('c-b', 'Diện tích (ha)', 'VD: 1000');
    else if (type === 'temp_alt') box.innerHTML = field('c-a', 'Nhiệt độ chân núi (°C)', 'VD: 22') + field('c-b', 'Độ cao (m)', 'VD: 2500');
    else box.innerHTML = `<div class="sm:col-span-2">${field('c-expr', 'Nhập phép tính (+, -, *, /)', 'VD: (8497.2 - 5142.7) / 5142.7 * 100')}</div>`;
}

function runGeoCalc() {
    const type = document.getElementById('calc-formula').value;
    const getNum = (id) => parseFloat(String(document.getElementById(id).value).replace(',', '.'));
    let res = NaN;
    let unit = '';

    try {
        if (type === 'ratio') { res = (getNum('c-a') / getNum('c-b')) * 100; unit = '%'; }
        else if (type === 'growth') { res = ((getNum('c-a') - getNum('c-b')) / getNum('c-b')) * 100; unit = '%'; }
        else if (type === 'density') { res = getNum('c-a') / getNum('c-b'); unit = 'người/km²'; }
        else if (type === 'yield') { res = (getNum('c-a') * 10) / getNum('c-b'); unit = 'tạ/ha'; }
        else if (type === 'temp_alt') { res = getNum('c-a') - (getNum('c-b') / 100) * 0.6; unit = '°C'; }
        else {
            const expr = document.getElementById('c-expr').value.replace(/,/g, '.');
            if (!/^[0-9+\-*/().\s]+$/.test(expr)) throw new Error('Biểu thức không hợp lệ');
            res = Function('"use strict";return (' + expr + ')')();
        }

        if (isNaN(res) || !isFinite(res)) throw new Error('Vui lòng nhập đầy đủ số hợp lệ');
        document.getElementById('calc-result-val').textContent = `${res.toFixed(1).replace('.', ',')} ${unit}`;
        document.getElementById('calc-result-exact').textContent = `Giá trị chính xác: ${res.toFixed(4)}`;
        document.getElementById('calc-result-box').classList.remove('hidden');
    } catch (e) {
        showToast('Vui lòng kiểm tra lại số liệu vừa nhập!', 'error');
    }
}

// =========================================================================
// 9. ĐIỀU HƯỚNG, GHI CHÚ, ĐỒNG HỒ, XUẤT/NHẬP FILE & UI HELPERS
// =========================================================================
function switchView(view) {
    state.currentView = view;
    ['practice', 'exam', 'mistakes', 'analytics'].forEach(v => {
        const el = document.getElementById(`view-${v}`);
        if (el) el.classList.toggle('hidden', v !== view);
    });
    if (view === 'exam' && state.currentExam && !state.currentExam.submitted && !state.examTimerInterval) {
        startExamTimer();
    }
    refreshAllUI();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function selectTopic(id) {
    state.currentTopicId = id;
    state.currentView = 'practice';
    ['practice', 'exam', 'mistakes', 'analytics'].forEach(v => {
        const el = document.getElementById(`view-${v}`);
        if (el) el.classList.toggle('hidden', v !== 'practice');
    });
    toggleMobileSidebar(false);
    refreshAllUI();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function nextTopic() {
    const nextId = state.currentTopicId < TOPICS_DATA.length ? state.currentTopicId + 1 : 1;
    selectTopic(nextId);
}

function setPracticeMode(mode) {
    state.practiceMode = mode;
    showToast(mode === 'instant' ? 'Chế độ Chấm tức thì: Chọn là biết đáp án ngay!' : 'Chế độ Thi thử: Làm xong bấm Nộp bài để chấm điểm!', 'info');
    refreshAllUI();
}

function setPartFilter(filter) {
    state.partFilter = filter;
    renderPracticeView();
}

function scrollToQuestion(qKey) {
    if (state.partFilter !== 'all') {
        state.partFilter = 'all';
        renderPracticeView();
    }
    const el = document.getElementById(`qcard-${qKey}`);
    if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        el.classList.add('ring-2', 'ring-brand-500');
        setTimeout(() => el.classList.remove('ring-2', 'ring-brand-500'), 1200);
    }
}

function openNoteModal(qKey, title) {
    state.activeNoteKey = qKey;
    document.getElementById('note-modal-title').textContent = title;
    document.getElementById('note-textarea').value = state.notes[qKey] || '';
    toggleModal('note-modal', true);
}

function saveNote() {
    const val = document.getElementById('note-textarea').value.trim();
    if (val) state.notes[state.activeNoteKey] = val;
    else delete state.notes[state.activeNoteKey];
    toggleModal('note-modal', false);
    showToast('Đã lưu ghi chú!', 'success');
    refreshAllUI();
}

function toggleTimer() {
    const btn = document.getElementById('timer-toggle-btn');
    if (state.timerRunning) {
        clearInterval(state.timerInterval);
        state.timerRunning = false;
        btn.textContent = '▶';
    } else {
        state.timerRunning = true;
        btn.textContent = '⏸';
        state.timerInterval = setInterval(() => {
            state.timerSeconds++;
            document.getElementById('timer-display').textContent = formatSeconds(state.timerSeconds);
        }, 1000);
    }
}

function resetTimer() {
    if (state.timerRunning) toggleTimer();
    state.timerSeconds = 0;
    document.getElementById('timer-display').textContent = '00:00';
}

function exportProgress() {
    const data = {
        answers: state.answers,
        gradedTopics: state.gradedTopics,
        instantGraded: state.instantGraded,
        mistakes: state.mistakes,
        flags: state.flags,
        notes: state.notes,
        bestStreak: state.bestStreak,
        examHistory: state.examHistory,
        reports: state.reports,
        answerOverrides: state.answerOverrides
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `GeoMaster12_TienDo_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Đã tải xuống file tiến độ học tập!', 'success');
}

function importProgress(event) {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
        try {
            const parsed = JSON.parse(e.target.result);
            state.answers = parsed.answers || {};
            state.gradedTopics = parsed.gradedTopics || {};
            state.instantGraded = parsed.instantGraded || {};
            state.mistakes = parsed.mistakes || {};
            state.flags = parsed.flags || {};
            state.notes = parsed.notes || {};
            state.bestStreak = parsed.bestStreak || 0;
            if (Array.isArray(parsed.examHistory)) {
                state.examHistory = parsed.examHistory;
                saveExamStorage();
            }
            if (parsed.reports && typeof parsed.reports === 'object') {
                Object.keys(parsed.reports).forEach(qKey => {
                    const incoming = parsed.reports[qKey];
                    if (!Array.isArray(incoming)) return;
                    if (!Array.isArray(state.reports[qKey])) state.reports[qKey] = [];
                    const existingUsers = new Set(state.reports[qKey].map(r => r.userKey));
                    incoming.forEach(r => {
                        if (r && r.userKey && !existingUsers.has(r.userKey)) {
                            state.reports[qKey].push(r);
                            existingUsers.add(r.userKey);
                        }
                    });
                    recomputeReportOverride(qKey);
                });
                saveReportStorage();
            }
            refreshAllUI();
            showToast('Đã khôi phục tiến độ học tập thành công!', 'success');
        } catch {
            showToast('File không hợp lệ, vui lòng chọn đúng file JSON đã xuất.', 'error');
        }
    };
    reader.readAsText(file);
    event.target.value = '';
}

function toggleTheme() {
    const isDark = document.documentElement.classList.toggle('dark');
    document.documentElement.classList.toggle('light', !isDark);
    document.getElementById('theme-btn').textContent = isDark ? '☀️' : '🌙';
    try { localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light'); } catch (e) { /* ignore */ }
}

function toggleMobileSidebar(force) {
    const sb = document.getElementById('sidebar');
    const bd = document.getElementById('sidebar-backdrop');
    const open = typeof force === 'boolean' ? force : sb.classList.contains('-translate-x-full');
    sb.classList.toggle('-translate-x-full', !open);
    bd.classList.toggle('hidden', !open);
}

function toggleModal(id, show) {
    const el = document.getElementById(id);
    el.classList.toggle('hidden', !show);
    el.classList.toggle('flex', show);
}

function openConfirmModal(title, msg, onOk) {
    document.getElementById('confirm-title').textContent = title;
    document.getElementById('confirm-message').textContent = msg;
    const okBtn = document.getElementById('confirm-ok');
    const cancelBtn = document.getElementById('confirm-cancel');
    const close = () => toggleModal('confirm-modal', false);
    cancelBtn.onclick = close;
    okBtn.onclick = () => { close(); onOk(); };
    toggleModal('confirm-modal', true);
}

function showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    const colors = {
        success: 'bg-emerald-600 text-white',
        error: 'bg-rose-600 text-white',
        warning: 'bg-amber-500 text-white',
        info: 'bg-slate-800 dark:bg-slate-700 text-white'
    };
    const toast = document.createElement('div');
    toast.className = `pointer-events-auto px-4 py-3 rounded-xl shadow-lg text-sm font-medium flex items-center justify-between gap-3 animate-slide-in ${colors[type] || colors.info}`;
    toast.innerHTML = `<span>${escapeHtml(message)}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(8px)';
        toast.style.transition = 'all 0.2s';
        setTimeout(() => toast.remove(), 200);
    }, 3200);
}

function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
}

// =========================================================================
// 10. KHỞI TẠO ỨNG DỤNG
// =========================================================================
window.onload = function () {
    loadTheme();
    loadFromLocalStorage();
    loadExamStorage();
    loadUserStorage();
    loadReportStorage();
    updateHeaderUserUI();
    populateMistakeTopicFilter();
    updateCalcInputs();
    if (state.currentExam && !state.currentExam.submitted) {
        startExamTimer();
    }
    refreshAllUI();
    if (!state.username || !state.disclaimerAccepted) {
        showWelcomeModal();
    }
};
