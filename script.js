
/* ==========================================
   GRINDER'S WEEK - STUDY REPORT GENERATOR
   ========================================== */


/* 1. STUDY DATA - EDIT THIS SECTION */

const DATA = {

    dailyGoal: "9h 0m",
    dailyMinimum: "8h 0m",
    weeklyGoal: "60h 0m",

    daily: {
        date: "28 December 2026",

        members: [
        { name: "Etquan", hours: "10h 50m" },
        { name: "Manvita", hours: "9h 50m" },
        { name: "Adnan", hours: "8h 30m" },
        { name: "Aamir", hours: "9h 40m"}
]
    },

    weekly: {
        date: "Week 1",

        days: [
            { day: "Friday", hours: "8h 0m" },
            { day: "Saturday", hours: "9h 0m" },
            { day: "Sunday", hours: "7h 0m" },
            { day: "Monday", hours: "10h 0m" },
            { day: "Tuesday", hours: "8h 0m" },
            { day: "Wednesday", hours: "9h 0m" },
            { day: "Thursday", hours: "9h 0m" }
        ],

        members: [
            { name: "Member 1", hours: "65h 0m" },
            { name: "Member 2", hours: "62h 0m" },
            { name: "Member 3", hours: "58h 0m" },
            { name: "Member 4", hours: "53h 0m" },
            { name: "Member 5", hours: "45h 0m" },
            { name: "Member 6", hours: "38h 0m" }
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

function parseHours(value) {
    if (typeof value === "number" && Number.isFinite(value)) {
        return Math.round(value * 60);
    }

    const text = String(value).trim().toLowerCase();

    if (!text) {
        return 0;
    }

    const hourMatch = text.match(/(\d+(?:\.\d+)?)\s*h/);
    const minuteMatch = text.match(/(\d+(?:\.\d+)?)\s*m/);

    if (hourMatch || minuteMatch) {
        const hours = hourMatch ? Number(hourMatch[1]) : 0;
        const minutes = minuteMatch ? Number(minuteMatch[1]) : 0;
        return Math.round(hours * 60 + minutes);
    }

    const decimalHours = Number(text);
    return Number.isFinite(decimalHours)
        ? Math.round(decimalHours * 60)
        : 0;
}

function formatHours(value) {
    const totalMinutes = parseHours(value);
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

    
    text(date, 1520, 165, 19,
         C.muted, "normal", "right");

    line(75, 225, 1525, 225);
}

function drawStatCard(x, y, w, h, title, value,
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

    const members = DATA.daily.members
    .filter(member => parseHours(member.hours) >= parseHours(DATA.dailyMinimum))
    .sort((a, b) => parseHours(b.hours) - parseHours(a.hours));

    drawBackground();

    drawHeader(
        "DAILY REPORT",
        "Daily study performance and leaderboard",
        DATA.daily.date
    );

    

   
    // DAILY WINNERS PODIUM
roundedRect(75, 260, 1450, 445, 16, C.card);
    text("DAILY TOP 3", 110, 310, 25,
         C.white, "bold");

    const topThree = members.slice(0, 3);

    const podiumPositions = [
       { x: 800, height: 220, color: "#facc15", place: "1ST PLACE" },
{ x: 470, height: 155, color: "#cbd5e1", place: "2ND PLACE" },
{ x: 1130, height: 115, color: "#cd7f32", place: "3RD PLACE" }
    ];

    topThree.forEach((member, i) => {

        const p = podiumPositions[i];
        const baseY = 685;
        const width = 250;

        // Member name
        text(member.name, p.x, baseY - p.height - 75,
             23, C.white, "bold", "center");

        // Study time
        text(formatHours(member.hours),
             p.x, baseY - p.height - 43,
             20, C.blue, "bold", "center");

        // Podium block
        roundedRect(
            p.x - width / 2,
            baseY - p.height,
            width,
            p.height,
            12,
            p.color
        );

        // Position label
        text(p.place, p.x, baseY - 30,
             21, "#0b1220", "bold", "center");
    });


    drawFooter();
}


/* 5. WEEKLY REPORT */

function drawWeeklyReport() {

    const members = DATA.weekly.members
    .filter(member => parseHours(member.hours) >= parseHours(DATA.weeklyGoal))
    .sort((a, b) => parseHours(b.hours) - parseHours(a.hours));

    drawBackground();

    drawHeader(
        "WEEKLY REPORT",
        "Weekly study performance and achievements",
        DATA.weekly.date
    );
    roundedRect(75, 455, 1450, 445, 16, C.card);
    text("WEEKLY GOAL ACHIEVER", 110, 505, 23,
     C.white, "bold");

text("RANK", 115, 560, 15, C.muted, "bold");
text("MEMBER", 220, 560, 15, C.muted, "bold");
text("TOTAL HOURS", 520, 560, 15, C.muted, "bold");
text("PROGRESS", 850, 560, 15, C.muted, "bold");

line(110, 580, 1480, 580);

members.slice(0, 7).forEach((member, i) => {

    const y = 625 + i * 43;

    text(`#${i + 1}`, 120, y, 20,
         i === 0 ? C.green : C.white, "bold");

    text(member.name, 220, y, 19);

    text(formatHours(member.hours),
         520, y, 18, C.blue, "bold");

    const memberMinutes = parseHours(member.hours);
    const goalMinutes = parseHours(DATA.weeklyGoal);
    const pct = memberMinutes / goalMinutes * 100;

    drawProgress(850, y - 13, 400, pct,
        memberMinutes >= goalMinutes
        ? C.green : C.blue);

    text(`${Math.round(pct)}%`,
         1300, y, 15, C.muted);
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
