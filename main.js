// كلاس الطالب
class Student {

    #name;
    #subject1;
    #subject2;
    #subject3;
    #attendance;

    constructor(name, subject1, subject2, subject3, attendance) {
        this.name = name;
        this.subject1 = subject1;
        this.subject2 = subject2;
        this.subject3 = subject3;
        this.attendance = attendance;
    }

    // التحقق من اسم الطالب
    set name(value) {
        if (!value || value.trim() === "") {
            throw new Error("من فضلك أدخلي اسم الطالب");
        }

        this.#name = value.trim();
    }

    get name() {
        return this.#name;
    }

    // التحقق من أن الدرجة رقم من 0 إلى 100
    validateNumber(value, fieldName) {
        if (value === "" || value === null || value === undefined) {
            throw new Error(`من فضلك أدخلي ${fieldName}`);
        }

        const number = Number(value);

        if (!Number.isFinite(number)) {
            throw new Error(`${fieldName} يجب أن تكون رقمًا`);
        }

        if (number < 0 || number > 100) {
            throw new Error(`${fieldName} يجب أن تكون بين 0 و100`);
        }

        return number;
    }

    set subject1(value) {
        this.#subject1 = this.validateNumber(value, "درجة المادة الأولى");
    }

    get subject1() {
        return this.#subject1;
    }

    set subject2(value) {
        this.#subject2 = this.validateNumber(value, "درجة المادة الثانية");
    }

    get subject2() {
        return this.#subject2;
    }

    set subject3(value) {
        this.#subject3 = this.validateNumber(value, "درجة المادة الثالثة");
    }

    get subject3() {
        return this.#subject3;
    }

    set attendance(value) {
        this.#attendance = this.validateNumber(value, "نسبة الحضور");
    }

    get attendance() {
        return this.#attendance;
    }

    // حساب متوسط درجات الطالب
    getAverage() {
        return (this.#subject1 + this.#subject2 + this.#subject3) / 3;
    }
}


// مصفوفة الطلاب
const studentsList = [];


// عناصر الصفحة
const studentNameInput = document.getElementById("studentName");
const subject1Input = document.getElementById("subject1");
const subject2Input = document.getElementById("subject2");
const subject3Input = document.getElementById("subject3");
const attendanceInput = document.getElementById("attendance");

const addStudentBtn = document.getElementById("addStudentBtn");
const mercyBtn = document.getElementById("mercyBtn");

const errorMessage = document.getElementById("errorMessage");
const studentsContainer = document.getElementById("studentsContainer");
const finalReport = document.getElementById("finalReport");

const totalStudentsElement = document.getElementById("totalStudents");
const passedStudentsElement = document.getElementById("passedStudents");
const generalAverageElement = document.getElementById("generalAverage");


// تحديث الإحصائيات
function updateStatistics() {

    const totalStudents = studentsList.length;

    const passedStudents = studentsList.filter(student => {
        return student.getAverage() >= 50;
    }).length;

    const totalAverage = studentsList.reduce((sum, student) => {
        return sum + student.getAverage();
    }, 0);

    const generalAverage = totalStudents > 0
        ? totalAverage / totalStudents
        : 0;

    totalStudentsElement.textContent = totalStudents;
    passedStudentsElement.textContent = passedStudents;
    generalAverageElement.textContent = generalAverage.toFixed(2);
}


// عرض الطلاب
function displayStudents() {

    studentsContainer.innerHTML = "";

    if (studentsList.length === 0) {
        const emptyMessage = document.createElement("li");

        emptyMessage.className = "list-group-item text-center text-muted";
        emptyMessage.textContent = "لا يوجد طلاب حتى الآن";

        studentsContainer.appendChild(emptyMessage);

        updateStatistics();
        return;
    }

    studentsList.forEach(student => {

        const average = student.getAverage();

        let status = "راسب";
        let statusClass = "fail";

        if (average >= 50) {
            status = "ناجح";
            statusClass = "pass";
        } else if (average >= 40) {
            status = "يحتاج إلى لجنة الرأفة";
            statusClass = "mercy";
        }

        const studentItem = document.createElement("li");
        studentItem.className = `list-group-item student-item ${statusClass}`;

        const nameElement = document.createElement("div");
        nameElement.className = "student-name";
        nameElement.textContent = student.name;

        const detailsElement = document.createElement("div");
        detailsElement.className = "student-details";

        detailsElement.textContent =
            `المادة الأولى: ${student.subject1} | ` +
            `المادة الثانية: ${student.subject2} | ` +
            `المادة الثالثة: ${student.subject3} | ` +
            `الحضور: ${student.attendance}% | ` +
            `المتوسط: ${average.toFixed(2)} | ` +
            `الحالة: ${status}`;

        studentItem.appendChild(nameElement);
        studentItem.appendChild(detailsElement);

        studentsContainer.appendChild(studentItem);
    });

    updateStatistics();
}


// تفريغ الحقول
function clearInputs() {
    studentNameInput.value = "";
    subject1Input.value = "";
    subject2Input.value = "";
    subject3Input.value = "";
    attendanceInput.value = "";
}


// إضافة طالب جديد
addStudentBtn.addEventListener("click", function () {

    errorMessage.textContent = "";
    finalReport.innerHTML = "";

    try {

        const student = new Student(
            studentNameInput.value,
            subject1Input.value,
            subject2Input.value,
            subject3Input.value,
            attendanceInput.value
        );

        studentsList.push(student);

        displayStudents();

        clearInputs();

    } catch (error) {

        errorMessage.textContent = error.message;

    }

});


// تفعيل لجنة الرأفة
mercyBtn.addEventListener("click", function () {

    finalReport.innerHTML = "";

    // استخراج الطلاب الذين متوسطهم من 40 إلى 49
    const studentsInMercy = studentsList.filter(student => {
        const average = student.getAverage();

        return average >= 40 && average <= 49;
    });

    // إضافة 5 درجات رأفة إلى متوسط كل طالب
    const updatedStudents = studentsInMercy.map(student => {

        return {
            name: student.name,
            newAverage: student.getAverage() + 5
        };

    });

    // حساب مجموع المتوسطات بعد إضافة درجات الرأفة
    const totalUpdatedAverages = updatedStudents.reduce((sum, student) => {
        return sum + student.newAverage;
    }, 0);

    // الحماية من القسمة على صفر
    const generalAverage = updatedStudents.length > 0
        ? totalUpdatedAverages / updatedStudents.length
        : 0;

    // إنشاء التقرير
    const reportTitle = document.createElement("h3");
    reportTitle.textContent = "تقرير لجنة الرأفة";

    const countParagraph = document.createElement("p");
    countParagraph.textContent =
        `عدد الطلاب المتعثرين: ${updatedStudents.length}`;

    const namesTitle = document.createElement("p");
    namesTitle.textContent = "أسماء الطلاب ودرجاتهم بعد الرأفة:";

    const namesList = document.createElement("ul");

    updatedStudents.forEach(student => {

        const listItem = document.createElement("li");

        listItem.textContent =
            `${student.name} - المتوسط الجديد: ${student.newAverage.toFixed(2)}`;

        namesList.appendChild(listItem);

    });

    const averageParagraph = document.createElement("p");
    averageParagraph.className = "report-average";

    averageParagraph.textContent =
        `المتوسط العام بعد التعديل: ${generalAverage.toFixed(2)}`;

    const reportBox = document.createElement("div");
    reportBox.className = "report-box";

    reportBox.appendChild(reportTitle);
    reportBox.appendChild(countParagraph);

    if (updatedStudents.length > 0) {

        reportBox.appendChild(namesTitle);
        reportBox.appendChild(namesList);
        reportBox.appendChild(averageParagraph);

    } else {

        const noStudentsMessage = document.createElement("p");

        noStudentsMessage.textContent =
            "لا يوجد طلاب تنطبق عليهم شروط لجنة الرأفة.";

        reportBox.appendChild(noStudentsMessage);

    }

    finalReport.appendChild(reportBox);

});


// عرض القائمة عند فتح الصفحة
displayStudents();
