// 연락처 보기 버튼 토글
document.getElementById('contactBtn').addEventListener('click', function() {
	const info = document.getElementById('contactInfo');
	info.classList.toggle('hidden');
});

// 시간표 시간 옵션 생성 (9:00~16:30, 30분 단위)
const startSelect = document.getElementById('lectureStart');
const endSelect = document.getElementById('lectureEnd');
const timeSlots = [];
for (let h = 9; h <= 16; h++) {
	timeSlots.push(`${h}:00`);
	if (h !== 16) timeSlots.push(`${h}:30`);
}
timeSlots.forEach((t, i) => {
	const opt1 = document.createElement('option');
	opt1.value = t;
	opt1.textContent = t;
	startSelect.appendChild(opt1);
	if (i > 0) { // 종료시간은 시작시간보다 뒤여야 하므로 첫번째는 제외
		const opt2 = document.createElement('option');
		opt2.value = t;
		opt2.textContent = t;
		endSelect.appendChild(opt2);
	}
});

// 시간표 데이터
const timetableData = {
	'월': [], '화': [], '수': [], '목': [], '금': []
};

// 강의 추가 폼 처리
document.getElementById('lectureForm').addEventListener('submit', function(e) {
	e.preventDefault();
	const name = document.getElementById('lectureName').value.trim();
	const room = document.getElementById('lectureRoom').value.trim();
	const day = document.getElementById('lectureDay').value;
	const start = document.getElementById('lectureStart').value;
	const end = document.getElementById('lectureEnd').value;
	if (!name || !room || !day || !start || !end) return;
	// 시작시간 < 종료시간 체크
	if (timeSlots.indexOf(start) >= timeSlots.indexOf(end)) {
		alert('종료시간은 시작시간보다 뒤여야 합니다.');
		return;
	}
	timetableData[day].push({ name, room, start, end });
	this.reset();
	renderTimetable();
});

// 시간표 렌더링
function renderTimetable() {
	const timetable = document.getElementById('timetable');
	// 표 헤더
	let html = '<table class="timetable"><thead><tr><th>교시/시간</th>';
	['월','화','수','목','금'].forEach(d => html += `<th>${d}</th>`);
	html += '</tr></thead><tbody>';
	// 1교시~8교시, 30분 단위
	let slotIdx = 0;
	for (let period = 1; period <= 8; period++) {
		for (let half = 0; half < 2; half++) {
			if (slotIdx >= timeSlots.length) break;
			html += `<tr><td class="time">${period}교시<br>${timeSlots[slotIdx]}</td>`;
			['월','화','수','목','금'].forEach(day => {
				const lectures = timetableData[day].filter(l => {
					const sIdx = timeSlots.indexOf(l.start);
					const eIdx = timeSlots.indexOf(l.end);
					return slotIdx >= sIdx && slotIdx < eIdx;
				});
				if (lectures.length > 0) {
					html += `<td>` + lectures.map(l => `<div><strong>${l.name}</strong><br>${l.room}<br>${l.start}~${l.end}</div>`).join('<hr>') + `</td>`;
				} else {
					html += '<td></td>';
				}
			});
			html += '</tr>';
			slotIdx++;
		}
	}
	html += '</tbody></table>';
	timetable.innerHTML = html;
}

// 최초 렌더링
renderTimetable();
