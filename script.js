let students = [];
let editIndex = -1;

function addSubject(subject = {}) {
  const subjectsDiv = document.getElementById('subjects');
  const subjectBlock = document.createElement('div');
  subjectBlock.className = 'subject-block';
  subjectBlock.innerHTML = `
    <label>Subject Name:
      <input type="text" name="subject_name" value="${subject.name || ''}" required>
    </label>
    <label>Classes Attended:
      <input type="number" name="classes_present" min="0" value="${subject.classes_present || ''}" required>
    </label>
    <label>Classes Held:
      <input type="number" name="classes_total" min="0" value="${subject.classes_total || ''}" required>
    </label>
    <label>1st Internal Marks:
      <input type="number" name="internal1" min="0" max="50" value="${subject.internal1 || ''}">
    </label>
    <label>2nd Internal Marks:
      <input type="number" name="internal2" min="0" max="50" value="${subject.internal2 || ''}">
    </label>
    <label>Lab Marks:
      <input type="number" name="lab" min="0" max="50" value="${subject.lab || ''}">
    </label>
    <label>Average:
      <input type="number" name="average" value="${subject.average || ''}" readonly>
    </label>
    <button type="button" onclick="this.parentElement.remove()">Remove Subject</button>
    <hr>
  `;
  // Auto-calculate average
  const avgInput = subjectBlock.querySelector('input[name="average"]');
  ['internal1', 'internal2', 'lab'].forEach(field => {
    subjectBlock.querySelector(`input[name="${field}"]`).addEventListener('input', () => {
      const i1 = +subjectBlock.querySelector('input[name="internal1"]').value || 0;
      const i2 = +subjectBlock.querySelector('input[name="internal2"]').value || 0;
      const lab = +subjectBlock.querySelector('input[name="lab"]').value || 0;
      avgInput.value = ((i1 + i2 + lab) / 3).toFixed(2);
    });
  });
  subjectsDiv.appendChild(subjectBlock);
}

document.getElementById('addSubjectButton').onclick = function() {
  addSubject();
};

document.getElementById('studentForm').onsubmit = function(e) {
  e.preventDefault();
  const form = e.target;
  const name = form.name.value;
  const usn = form.usn.value;
  const className = form.className.value;
  const division = form.division.value;

  const subjects = [];
  document.querySelectorAll('.subject-block').forEach(subjectDiv => {
    const subj = {
      name: subjectDiv.querySelector('input[name="subject_name"]').value,
      classes_present: +subjectDiv.querySelector('input[name="classes_present"]').value,
      classes_total: +subjectDiv.querySelector('input[name="classes_total"]').value,
      attendance_percent: function() {
        return this.classes_total
          ? ((this.classes_present / this.classes_total) * 100).toFixed(2)
          : "0.00";
      },
      internal1: +subjectDiv.querySelector('input[name="internal1"]').value,
      internal2: +subjectDiv.querySelector('input[name="internal2"]').value,
      lab: +subjectDiv.querySelector('input[name="lab"]').value,
      average: +subjectDiv.querySelector('input[name="average"]').value
    };
    subjects.push(subj);
  });

  if (editIndex > -1) {
    students[editIndex] = { name, usn, className, division, subjects };
    editIndex = -1;
    document.getElementById('saveButton').textContent = "Add Student";
  } else {
    students.push({ name, usn, className, division, subjects });
  }
  renderStudents();
  form.reset();
  document.getElementById('subjects').innerHTML = '';
};

function renderStudents() {
  const tbody = document.querySelector('#studentsTable tbody');
  tbody.innerHTML = '';
  students.forEach((student, idx) => {
    student.subjects.forEach((subject, sIdx) => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${student.name}</td>
        <td>${student.usn}</td>
        <td>${student.className}</td>
        <td>${student.division}</td>
        <td>${subject.name}</td>
        <td>${subject.classes_present}</td>
        <td>${subject.classes_total}</td>
        <td>${subject.attendance_percent()}%</td>
        <td>${subject.internal1}</td>
        <td>${subject.internal2}</td>
        <td>${subject.lab}</td>
        <td>${subject.average}</td>
        <td>
          ${sIdx === 0 ? `
            <button onclick="editStudent(${idx})">Edit</button>
            <button onclick="deleteStudent(${idx})">Delete</button>
          ` : ''}
        </td>
      `;
      tbody.appendChild(tr);
    });
  });
}

window.editStudent = function(idx) {
  const student = students[idx];
  document.getElementById('name').value = student.name;
  document.getElementById('usn').value = student.usn;
  document.getElementById('className').value = student.className;
  document.getElementById('division').value = student.division;
  document.getElementById('subjects').innerHTML = '';
  student.subjects.forEach(subj => addSubject(subj));
  editIndex = idx;
  document.getElementById('saveButton').textContent = "Save Student";
};

window.deleteStudent = function(idx) {
  if (confirm('Are you sure you want to delete this student?')) {
    students.splice(idx, 1);
    renderStudents();
  }
};





