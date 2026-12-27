
/* ==========================================
   GRINDER'S WEEK - STUDY REPORT GENERATOR
   ========================================== */


/* 1. STUDY DATA - EDIT THIS SECTION */

const DATA = {

    dailyGoal: 9,
    weeklyGoal: 60,

    daily: {
        date: "27 December 2026",

        members: [
            { name: "Member 1", hours: 10.5 },
            { name: "Member 2", hours: 9.2 },
            { name: "Member 3", hours: 8.5 },
            { name: "Member 4", hours: 7.5 },
            { name: "Member 5", hours: 6.0 },
            { name: "Member 6", hours: 4.5 }
        ]
    },

    weekly: {
        date: "Week 1",

        /* What's its function 
           as there is no official day-wise goal
           I think it is not necessary
        */
        days: [
            { day: "Friday", hours: 8 },
            { day: "Saturday", hours: 9 },
            { day: "Sunday", hours: 7 },
            { day: "Monday", hours: 10 },
            { day: "Tuesday", hours: 8 },
            { day: "Wednesday", hours: 9 },
            { day: "Thursday", hours: 9 }
        ],

        members: [
            { name: "Member 1", hours: 65 },
            { name: "Member 2", hours: 62 },
            { name: "Member 3", hours: 58 },
            { name: "Member 4", hours: 53 },
            { name: "Member 5", hours: 45 },
            { name: "Member 6", hours: 38 }
        ]
    }
};


/* 2. CANVAS SETUP */

const canvas = document.getElementById("reportCanvas");
const ctx = canvas.getContext("2d");

const W = canvas.width;
const H = canvas.height;

const C = {
    background: "#0b1220",
    card: "#151f31",
    card2: "#1b2940",
    white: "#ffffff",
    muted: "#91a1b9",
    green: "#4ade80",
    blue: "#60a5fa",
    purple: "#c084fc",
    border: "#293951"
};


/* 3. COMMON DRAWING FUNCTIONS */

function roundedRect(x, y, w, h, r, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    ctx.fill();
}

function text(value, x, y, size = 24,
              color = C.white, weight = "normal",
              align = "left") {

    ctx.fillStyle = color;
    ctx.font = `${weight} ${size}px Arial`;
    ctx.textAlign = align;
    ctx.fillText(value, x, y);
}

function line(x1, y1, x2, y2, color = C.border) {
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
}

function formatHours(hours) {
    const totalMinutes = Math.round(hours * 60);
    const h = Math.floor(totalMinutes / 60);
    const m = totalMinutes % 60;

    return `${h}h ${m}m`;
}

function drawBackground() {
    ctx.fillStyle = C.background;
    ctx.fillRect(0, 0, W, H);

    ctx.fillStyle = "rgba(37, 99, 235, 0.08)";
    ctx.beginPath();
    ctx.arc(1450, 80, 220, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "rgba(34, 197, 94, 0.05)";
    ctx.beginPath();
    ctx.arc(100, 950, 180, 0, Math.PI * 2);
    ctx.fill();
}

function drawHeader(title, subtitle, date) {
    text("GRINDER'S WEEK", 75, 85, 27,
         C.green, "bold");

    text(title, 75, 155, 55, C.white, "bold");

    text(subtitle, 78, 195, 20, C.muted);

    roundedRect(1220, 65, 300, 55, 12, C.card2);

    text("STAT REPORT", 1370, 100, 18,
         C.green, "bold", "center");
        
    text(date, 1520, 165, 19,
         C.muted, "normal", "right");

    line(75, 225, 1525, 225);
}

function drawStatCard(x, y, w, h, 
                      title, value,
                      subtitle, accent) {

    roundedRect(x, y, w, h, 16, C.card);

    roundedRect(x, y, 7, h, 4, accent);

    text(title.toUpperCase(), x + 28, y + 38,
         17, C.muted, "bold");

    text(value, x + 28, y + 100,
         39, C.white, "bold");

    text(subtitle, x + 28, y + 135,
         16, accent);
}

function drawProgress(x, y, w, percentage, color) {
    roundedRect(x, y, w, 13, 7, C.card2);

    const amount = Math.max(
        0,
        Math.min(w, w * percentage / 100)
    );

    if (amount > 0) {
        roundedRect(x, y, amount, 13, 7, color);
    }
}

function drawFooter() {
    line(75, 930, 1525, 930);

    text("GRINDER'S WEEK",
         75, 965, 16, C.muted, "bold");

    text("STAY CONSISTENT. KEEP GRINDING.",
         1525, 965, 16, C.green,
         "bold", "right");
}


/* 4. DAILY REPORT */

function drawDailyReport() {

    const members = [...DATA.daily.members]
        .sort((a, b) => b.hours - a.hours);

    const total = members.reduce(
        (sum, member) => sum + member.hours, 0
    );

    const completed = members.filter(
        m => m.hours >= DATA.dailyGoal
    ).length;

    const average = members.length
        ? total / members.length : 0;

    const completion = members.length
        ? completed / members.length * 100 : 0;

    drawBackground();

    drawHeader(
        "DAILY REPORT",
        "Daily study performance and leaderboard",
        DATA.daily.date
    );

    drawStatCard(75, 260, 345, 165,
        "Total Study Time", formatHours(total),
        "Combined study hours", C.blue);

    drawStatCard(445, 260, 345, 165,
        "Participants", members.length.toString(),
        "Active members", C.purple);

    drawStatCard(815, 260, 345, 165,
        "Goal Achievers", `${completed}/${members.length}`,
        "Completed 9-hour goal", C.green);

    drawStatCard(1185, 260, 340, 165,
        "Average Time", formatHours(average),
        "Per member", C.blue);

    roundedRect(75, 455, 900, 445, 16, C.card);

    text("DAILY LEADERBOARD", 110, 505, 23,
         C.white, "bold");

    text("RANK", 115, 560, 15, C.muted, "bold");
    text("MEMBER", 220, 560, 15, C.muted, "bold");
    text("STUDY TIME", 520, 560, 15, C.muted, "bold");
    text("PROGRESS", 690, 560, 15, C.muted, "bold");

    line(110, 580, 940, 580);

    members.slice(0, 7).forEach((member, i) => {

        const y = 625 + i * 43;

        text(`#${i + 1}`, 120, y, 20,
             i === 0 ? C.green : C.white, "bold");

        text(member.name, 220, y, 19);

        text(formatHours(member.hours),
             520, y, 18, C.blue, "bold");

        const pct = member.hours / DATA.dailyGoal * 100;

        drawProgress(690, y - 13, 175, pct,
            member.hours >= DATA.dailyGoal
            ? C.green : C.blue);

        text(`${Math.round(pct)}%`,
             890, y, 15, C.muted);
    });

    roundedRect(1005, 455, 520, 445, 16, C.card);

    text("DAILY GOAL STATUS", 1045, 505, 23,
         C.white, "bold");

    text("9 HOURS", 1045, 570, 38,
         C.green, "bold");

    text("Required daily study goal",
         1045, 605, 17, C.muted);

    line(1045, 635, 1485, 635);

    text("MEMBER COMPLETION RATE",
         1045, 685, 16, C.muted, "bold");

    text(`${Math.round(completion)}%`,
         1045, 750, 45, C.white, "bold");

    drawProgress(1045, 780, 420, completion, C.green);

    text(`${completed} members completed their goal`,
         1045, 835, 17, C.green);

    drawFooter();
}


/* 5. WEEKLY REPORT */

function drawWeeklyReport() {

    const members = [...DATA.weekly.members]
        .sort((a, b) => b.hours - a.hours);

    const total = members.reduce(
        (sum, member) => sum + member.hours, 0
    );

    const completed = members.filter(
        m => m.hours >= DATA.weeklyGoal
    ).length;

    const average = members.length
        ? total / members.length : 0;

    const completion = members.length
        ? completed / members.length * 100 : 0;

    drawBackground();

    drawHeader(
        "WEEKLY REPORT",
        "Weekly study performance and achievements",
        DATA.weekly.date
    );

    drawStatCard(75, 260, 345, 165,
        "Total Study Time", formatHours(total),
        "Combined weekly study hours", C.blue);

    drawStatCard(445, 260, 345, 165,
        "Participants", members.length.toString(),
        "Weekly participants", C.purple);

    drawStatCard(815, 260, 345, 165,
        "Goal Achievers", `${completed}/${members.length}`,
        "Completed 60-hour goal", C.green);

    drawStatCard(1185, 260, 340, 165,
        "Average Time", formatHours(average),
        "Per member", C.blue);

    roundedRect(75, 455, 900, 445, 16, C.card);

    text("WEEKLY LEADERBOARD", 110, 505, 23,
         C.white, "bold");

    text("RANK", 115, 560, 15, C.muted, "bold");
    text("MEMBER", 220, 560, 15, C.muted, "bold");
    text("TOTAL HOURS", 520, 560, 15, C.muted, "bold");
    text("PROGRESS", 690, 560, 15, C.muted, "bold");

    line(110, 580, 940, 580);

    members.slice(0, 7).forEach((member, i) => {

        const y = 625 + i * 43;

        text(`#${i + 1}`, 120, y, 20,
             i === 0 ? C.green : C.white, "bold");

        text(member.name, 220, y, 19);

        text(formatHours(member.hours),
             520, y, 18, C.blue, "bold");

        const pct = member.hours / DATA.weeklyGoal * 100;

        drawProgress(690, y - 13, 175, pct,
            member.hours >= DATA.weeklyGoal
            ? C.green : C.blue);

        text(`${Math.round(pct)}%`,
             890, y, 15, C.muted);
    });

    roundedRect(1005, 455, 520, 445, 16, C.card);

    text("DAILY BREAKDOWN", 1045, 505, 23,
         C.white, "bold");

    const maxHours = Math.max(
        DATA.dailyGoal,
        ...DATA.weekly.days.map(d => d.hours),
        1
    );

    DATA.weekly.days.forEach((day, i) => {

        const y = 565 + i * 43;

        text(day.day, 1045, y, 17, C.muted);

        drawProgress(1170, y - 13, 210,
            day.hours / maxHours * 100,
            day.hours >= DATA.dailyGoal
            ? C.green : C.blue);

        text(formatHours(day.hours),
             1485, y, 15, C.white, "bold", "right");
    });

    drawFooter();
}


/* 6. GENERATE REPORT */

function generateReport() {

    const type = document.getElementById("reportType").value;

    const date = document.getElementById("reportDate").value.trim();

    if (type === "daily") {

        if (date) {
            DATA.daily.date = date;
        }

        drawDailyReport();

    } else {

        if (date) {
            DATA.weekly.date = date;
        }

        drawWeeklyReport();
    }
}


/* 7. DOWNLOAD PNG */

function downloadReport() {

    generateReport();

    const type = document.getElementById("reportType").value;

    const link = document.createElement("a");

    link.download = `grinders-week-${type}-report.png`;

    link.href = canvas.toDataURL("image/png");

    link.click();
}


/* 8. BUTTON EVENTS */

document.getElementById("generateBtn")
    .addEventListener("click", generateReport);

document.getElementById("downloadBtn")
    .addEventListener("click", downloadReport);

document.getElementById("reportType")
    .addEventListener("change", () => {
        document.getElementById("reportDate").value = "";
        generateReport();
    });


/* 9. INITIAL REPORT */

document.getElementById("reportDate").value =
    DATA.daily.date;

generateReport();
