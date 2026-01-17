/* Chart: Active Charging Port */
document.addEventListener("DOMContentLoaded", function() {
    window.tabler_chart = window.tabler_chart || {};
    if (!window.ApexCharts) return;

    const el = document.getElementById("chart-active-charging-port");
    if (!el) return;

    const series = [22, 4, 4];
    const labels = ["Active", "Inactive", "Maintenance"];

    window.tabler_chart["chart-active-charging-port"] = new ApexCharts(el, {
        chart: {
            type: "donut",
            height: 200,
            fontFamily: "inherit",
            sparkline: {
                enabled: true
            },
            animations: {
                enabled: false
            },
        },

        series,
        labels,

        colors: [
            "var(--tblr-primary)",
            "rgba(32, 107, 196, 0.4)",
            "var(--tblr-danger)"
        ],

        stroke: {
            width: 2,
            colors: ["var(--tblr-card-bg, #fff)"]
        },

        plotOptions: {
            pie: {
                donut: {
                    size: "75%",
                    labels: {
                        show: false
                    },
                },
            },
        },

        tooltip: {
            enabled: true,
            theme: "dark",
            fillSeriesColor: false,
            y: {
                formatter: function(val) {
                    return `${val} ports`;
                },
                title: {
                    formatter: (seriesName) => `${seriesName}:`,
                },
            },
            marker: {
                show: true
            },
        },

        dataLabels: {
            enabled: false
        },
        legend: {
            show: false
        },

        states: {
            hover: {
                filter: {
                    type: "darken",
                    value: 0.9
                }
            },
            active: {
                allowMultipleDataPointsSelection: false,
                filter: {
                    type: "none"
                }
            },
        },
    });

    window.tabler_chart["chart-active-charging-port"].render();
});

/* Chart: Revenue Mix */
document.addEventListener("DOMContentLoaded", function() {
    window.tabler_chart = window.tabler_chart || {};
    if (!window.ApexCharts) return;

    const el = document.getElementById("chart-revenue-mix");
    if (!el) return;

    const labels = ["Charging", "Food & Beverage", "Car Detailing"];
    const series = [55, 30, 15];

    window.tabler_chart["chart-revenue-mix"] = new ApexCharts(el, {
        chart: {
            type: "donut",
            height: 200,
            fontFamily: "inherit",
            sparkline: {
                enabled: true
            },
            toolbar: {
                show: false
            },
            animations: {
                enabled: false
            },
        },
        labels,
        series,
        colors: ["var(--tblr-primary)", "rgba(32, 107, 196, 0.7)", "rgba(32, 107, 196, 0.4)"],
        stroke: {
            width: 2,
            colors: ["var(--tblr-card-bg, #fff)"]
        },
        dataLabels: {
            enabled: false
        },
        plotOptions: {
            pie: {
                donut: {
                    size: "75%",
                    labels: {
                        show: false
                    }
                }
            }
        },
        tooltip: {
            enabled: true,
            theme: "dark",
            fillSeriesColor: false,
            y: {
                formatter: function(val) {
                    return `${val}%`;
                }
            },
            marker: {
                show: true
            },
        },
        legend: {
            show: false
        },
    });
    window.tabler_chart["chart-revenue-mix"].render();
});

/* Chart: New Accounts */
document.addEventListener("DOMContentLoaded", function() {
    if (!window.ApexCharts) return;

    const chartUserEl = document.getElementById("chart-new-accounts");
    if (!chartUserEl) return;

    chartUserEl.innerHTML = "";
    const days = 30;
    const userDays = Array.from({
        length: days
    }, (_, i) => String(i + 1).padStart(2, "0"));
    const userThisMonth = [31, 33, 38, 51, 46, 57, 54, 67, 56, 62, 47, 43, 54, 70, 59, 65, 52, 41, 36, 49, 61, 79, 69, 54, 39, 56, 74, 65, 59, 70];

    const totalNewUsers = userThisMonth.reduce((a, b) => a + b, 0);
    const totalEl = document.getElementById("total-new-accounts");
    if (totalEl) totalEl.textContent = totalNewUsers.toLocaleString("en-US");

    const userLastMonth = [69, 81, 72, 60, 44, 62, 78, 71, 65, 74, 36, 34, 45, 58, 51, 65, 60, 75, 63, 70, 55, 48, 61, 79, 66, 73, 59, 47, 41, 56];

    new ApexCharts(chartUserEl, {
        chart: {
            id: "chart-new-accounts",
            type: "line",
            height: 50,
            fontFamily: "inherit",
            sparkline: {
                enabled: true
            },
            toolbar: {
                show: false
            },
            animations: {
                enabled: false
            },
        },
        series: [{
                name: "New accounts",
                data: userThisMonth
            },
            {
                name: "New accounts last month",
                data: userLastMonth
            },
        ],
        stroke: {
            width: [2, 1],
            curve: "straight",
            lineCap: "round",
            dashArray: [0, 4]
        },
        colors: ["var(--tblr-primary)", "rgba(98,105,118,.45)"],
        markers: {
            size: 0
        },
        xaxis: {
            categories: userDays,
            tooltip: {
                enabled: false
            }
        },
        tooltip: {
            enabled: true,
            theme: "dark",
            shared: true,
            intersect: false,
            x: {
                formatter: (val) => `${val} Jan`
            },
            y: {
                formatter: (val) => Math.round(val)
            },
        },
        dataLabels: {
            enabled: false
        },
        legend: {
            show: false
        },
        grid: {
            show: false
        },
    }).render();
});

/* Chart: Total Accounts */
document.addEventListener("DOMContentLoaded", function() {
    if (!window.ApexCharts) return;

    const chartUserEl = document.getElementById("chart-total-accounts");
    if (!chartUserEl) return;

    chartUserEl.innerHTML = "";

    const totalAccounts = 3600;
    const totalEl = document.getElementById("total-accounts");
    if (totalEl) totalEl.textContent = totalAccounts.toLocaleString("en-US");

    const days = 30;
    const userDays = Array.from({
        length: days
    }, (_, i) => String(i + 1).padStart(2, "0"));

    const totalAccountsThisMonth = [2313, 2401, 1700, 3520, 3891, 3319, 2050, 2450, 2918, 5412, 2501, 1800, 2109, 2410, 2489, 1003, 1209, 1340, 2414, 2250, 4141, 3141, 3230, 3419, 3781, 2410, 2450, 3636, 1850, 3520];
    const totalAccountsLastMonth = [1300, 1631, 2250, 2491, 2798, 3200, 3817, 2313, 2890, 3109, 3520, 1024, 4011, 2450, 1749, 4719, 2313, 3145, 3636, 2501, 1700, 3891, 3144, 1123, 2450, 3101, 1900, 2050, 3131, 2420];

    new ApexCharts(chartUserEl, {
        chart: {
            id: "chart-total-accounts",
            type: "line",
            height: 50,
            fontFamily: "inherit",
            sparkline: {
                enabled: true
            },
            toolbar: {
                show: false
            },
            animations: {
                enabled: false
            },
        },
        series: [{
                name: "Total accounts",
                data: totalAccountsThisMonth
            },
            {
                name: "Total accounts last month",
                data: totalAccountsLastMonth
            },
        ],
        stroke: {
            width: [2, 1],
            curve: "straight",
            lineCap: "round",
            dashArray: [0, 4]
        },
        colors: ["var(--tblr-primary)", "rgba(98,105,118,.45)"],
        markers: {
            size: 0
        },
        xaxis: {
            categories: userDays,
            tooltip: {
                enabled: false
            }
        },
        tooltip: {
            enabled: true,
            theme: "dark",
            shared: true,
            intersect: false,
            x: {
                formatter: (val) => `${val} Jan`
            },
            y: {
                formatter: (val) => `${Math.round(val).toLocaleString("en-US")} accounts`
            },
        },
        dataLabels: {
            enabled: false
        },
        legend: {
            show: false
        },
        grid: {
            show: false
        },
    }).render();
});

/* Chart: Revenue Mini */
document.addEventListener("DOMContentLoaded", function() {
    if (!window.ApexCharts) return;

    const el = document.getElementById("chart-revenue-mini");
    if (!el) return;

    el.innerHTML = "";
    const days = 30;
    const revenueDays = Array.from({
        length: days
    }, (_, i) => String(i + 1).padStart(2, "0"));
    const revenueByDay = [1650000, 1950000, 1800000, 2050000, 1900000, 2150000, 1750000, 2000000, 2100000, 1850000, 2200000, 1950000, 1900000, 2150000, 2300000, 2050000, 1950000, 1900000, 2250000, 2400000, 2150000, 2000000, 1900000, 2100000, 2150000, 2500000, 2350000, 2250000, 2600000, 2750000];

    new ApexCharts(el, {
        chart: {
            id: "chart-revenue-mini",
            type: "area",
            height: 50,
            fontFamily: "inherit",
            sparkline: {
                enabled: true
            },
            toolbar: {
                show: false
            },
            animations: {
                enabled: false
            },
        },
        series: [{
            name: "Revenue",
            data: revenueByDay
        }],
        stroke: {
            width: 2,
            curve: "smooth",
            lineCap: "round"
        },
        colors: ["var(--chart-revenue-bg-color-0)"],
        fill: {
            type: "solid",
            opacity: 1,
            colors: ["var(--chart-revenue-bg-fill-0)"]
        },
        xaxis: {
            categories: revenueDays,
            tooltip: {
                enabled: false
            }
        },
        tooltip: {
            enabled: true,
            theme: "dark",
            shared: false,
            intersect: false,
            x: {
                formatter: (val) => `${val} Jan`
            },
            y: {
                formatter: (val) => `${Math.round(val).toLocaleString("vi-VN")} VND`
            },
        },
        dataLabels: {
            enabled: false
        },
        legend: {
            show: false
        },
        grid: {
            show: false
        },
    }).render();
});

/* Live Clock */
function updateClock() {
    const now = new Date();

    const options = {
        hour: '2-digit',
        minute: '2-digit',
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
    };

    const timeString = now.toLocaleTimeString('vi-VN', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    });
    const dateString = now.toLocaleDateString('vi-VN');

    const clockElement = document.getElementById('live-clock');
    if (clockElement) {
        clockElement.textContent = `${timeString} - ${dateString}`;
    }
}

updateClock();
setInterval(updateClock, 1000);

/* Report Generation */
document.addEventListener("DOMContentLoaded", () => {
    const btn = document.getElementById("btn-export-pdf");
    if (!btn) return;

    const LOGO_URL = "../static/img/admin-homepage-img/logo.png";
    const AI_ENDPOINT = "http://localhost:3001/api/generate-report";

    btn.addEventListener("click", async (e) => {
        e.preventDefault();

        const popup = window.open("about:blank", "_blank", "noopener,noreferrer");
        if (popup) {
            popup.document.title = "Generating report...";
            popup.document.body.innerHTML =
                "<p style='font-family:system-ui;padding:16px'>Generating PDF report…</p>";
        }

        btn.disabled = true;
        btn.classList.add("disabled");

        try {
            const {
                jsPDF
            } = window.jspdf || {};
            if (!jsPDF) throw new Error("jsPDF not found");

            const hasAutoTable = () => {
                try {
                    return typeof new jsPDF().autoTable === "function";
                } catch {
                    return false;
                }
            };
            if (!hasAutoTable()) throw new Error("jsPDF autoTable not found");

            const A4_W = 210,
                A4_H = 297;
            const MARGIN_X = 15;
            const TOP_Y = 18;

            const clean = (v) => String(v ?? "").replace(/\s+/g, " ").trim();
            const rowNotEmpty = (arr) => arr.some((v) => clean(v) !== "");
            const getReportNo = () => "RP/26-001";

            const setTimes = (doc, style = "normal") => doc.setFont("times", style);
            const text = (doc, str, x, y, opt = {}) =>
                doc.text(String(str ?? ""), x, y, opt);

            const drawHLine = (doc, x1, y, x2, lw = 0.2) => {
                doc.setDrawColor(0);
                doc.setLineWidth(lw);
                doc.line(x1, y, x2, y);
            };

            const drawFooter = (doc, reportNo) => {
                setTimes(doc, "normal");
                doc.setFontSize(9);
                text(doc, `Report No: ${reportNo}`, MARGIN_X, A4_H - 12);
            };

            const ensureSpace = (doc, y, needH, top = 24) => {
                if (y + needH <= A4_H - 18) return y;
                doc.addPage();
                return top;
            };

            const toDataURL = async (url) => {
                try {
                    const res = await fetch(url, {
                        cache: "no-cache"
                    });
                    if (!res.ok) return null;
                    const blob = await res.blob();
                    return await new Promise((resolve) => {
                        const fr = new FileReader();
                        fr.onload = () => resolve(fr.result);
                        fr.onerror = () => resolve(null);
                        fr.readAsDataURL(blob);
                    });
                } catch {
                    return null;
                }
            };

            const parseNumberLoose = (s) => {
                const t = clean(s).replace(/,/g, "");
                const m = t.match(/-?\d+(?:\.\d+)?/);
                if (!m) return null;
                const n = Number(m[0]);
                return Number.isFinite(n) ? n : null;
            };

            const parsePercent = (s) => {
                const t = clean(s);
                const m = t.match(/-?\d+(?:\.\d+)?\s*%/);
                if (!m) return null;
                return parseNumberLoose(m[0]);
            };

            const upcaseKey = (s) => clean(s).toUpperCase();

            const normalizeKey = (s) =>
                clean(String(s || ""))
                .toUpperCase()
                .replace(/\s+/g, " ")
                .replace(/[\u2019']/g, "'")
                .replace(/[^A-Z0-9 %./'-]/g, "")
                .trim();

            const slugify = (s) =>
                clean(String(s || ""))
                .toLowerCase()
                .replace(/['"]/g, "")
                .replace(/[^a-z0-9]+/g, "_")
                .replace(/^_+|_+$/g, "");

            const formatVNDateLine = () => {
                const d = new Date();
                const day = String(d.getDate()).padStart(2, "0");
                const month = String(d.getMonth() + 1).padStart(2, "0");
                const year = d.getFullYear();
                return `Hanoi, ${day}/${month}/${year}`;
            };

            const stripMarkdownAndSymbols = (input) => {
                let s = String(input ?? "");
                s = s.replace(/\r\n/g, "\n").replace(/\r/g, "\n");
                s = s.replace(/```[\s\S]*?```/g, " ");
                s = s.replace(/`([^`]+)`/g, "$1");
                s = s.replace(/\*\*(.*?)\*\*/g, "$1");
                s = s.replace(/__(.*?)__/g, "$1");
                s = s.replace(/\*(.*?)\*/g, "$1");
                s = s.replace(/_(.*?)_/g, "$1");
                s = s.replace(/^\s{0,3}#{1,6}\s+/gm, "");
                s = s.replace(/^\s*[\*\-•‣▪◦]+\s+/gm, "");
                s = s.replace(/^\s*\d+\.\s+/gm, "");
                s = s.replace(/[★☆◆◇▶►▸➤✓✔✗✘]/g, "");
                s = s
                    .split("\n")
                    .map((line) => line.replace(/\s+/g, " ").trim())
                    .join("\n");
                s = s.replace(/\n{3,}/g, "\n\n").trim();
                return s;
            };

            const capitalizeSentenceStarts = (input) => {
                let s = String(input ?? "");
                if (!s) return "";

                const paras = s
                    .split(/\n{2,}/g)
                    .map((p) => p.trim())
                    .filter(Boolean);

                const capFirstAlpha = (t) => {
                    const m = t.match(/^([^A-Za-zÀ-ỹ]*)([A-Za-zÀ-ỹ])/);
                    if (!m) return t;
                    return m[1] + m[2].toUpperCase() + t.slice(m[0].length);
                };

                const capAfterPunct = (t) =>
                    t.replace(/([.!?]\s+)([A-Za-zÀ-ỹ])/g, (_, a, b) => a + b.toUpperCase());

                const normalize = (p) => {
                    const lines = p
                        .split("\n")
                        .map((l) => l.trim())
                        .filter(Boolean);
                    const fixedLines = lines.map((l) => capAfterPunct(capFirstAlpha(l)));
                    return fixedLines.join("\n");
                };

                return paras.map(normalize).join("\n\n");
            };

            const bulletize = (input) => {
                const s = String(input ?? "").trim();
                if (!s) return "";

                const rawLines = s
                    .replace(/\r\n/g, "\n")
                    .split("\n")
                    .map((l) => l.trim())
                    .filter(Boolean);

                let items = rawLines;
                if (rawLines.length <= 1) {
                    items = s
                        .split(/(?:\.\s+|;\s+|\n{2,})/g)
                        .map((x) => x.trim())
                        .filter(Boolean);
                }

                const cleaned = items
                    .map((x) => x.replace(/^\-\s+/, "").trim())
                    .filter(Boolean);

                const capFirstAlpha = (t) => {
                    const m = t.match(/^([^A-Za-zÀ-ỹ]*)([A-Za-zÀ-ỹ])/);
                    if (!m) return t;
                    return m[1] + m[2].toUpperCase() + t.slice(m[0].length);
                };

                return cleaned.map((x) => `- ${capFirstAlpha(x)}`).join("\n");
            };

            const formatOfficeText = (input) => {
                const s1 = stripMarkdownAndSymbols(input);
                const s2 = capitalizeSentenceStarts(s1);
                const s3 = bulletize(s2);
                return s3 || "";
            };

            function getCompleted() {
                const t = document.getElementById("table-completed-tasks");
                if (!t) return [];
                return [...t.querySelectorAll("tbody tr")]
                    .map((tr) => {
                        const td = tr.querySelectorAll("td");
                        return [
                            clean(
                                td[0]?.querySelector(".font-weight-medium")?.textContent ||
                                td[0]?.textContent
                            ),
                            clean(
                                td[1]?.querySelector(".font-weight-medium")?.textContent ||
                                td[1]?.textContent
                            ),
                            clean(td[2]?.textContent),
                            clean(td[0]?.querySelector(".small")?.textContent),
                        ];
                    })
                    .filter(rowNotEmpty);
            }

            function getInProgress() {
                const cards = [...document.querySelectorAll(".card")];
                let table = null;
                for (const c of cards) {
                    const title = clean(
                        c.querySelector(".card-header .card-title")?.textContent
                    );
                    if (title.toLowerCase() === "in progress") {
                        table = c.querySelector("table");
                        break;
                    }
                }
                if (!table) return [];
                return [...table.querySelectorAll("tbody tr")]
                    .map((tr) => {
                        const td = tr.querySelectorAll("td");
                        const status = clean(
                            td[2]?.querySelector(".text-green, .text-secondary")?.textContent ||
                            td[2]?.textContent
                        );

                        return [
                            clean(
                                td[0]?.querySelector(".font-weight-medium")?.textContent ||
                                td[0]?.textContent
                            ),
                            clean(
                                td[1]?.querySelector(".font-weight-medium")?.textContent ||
                                td[1]?.textContent
                            ),
                            status,
                            clean(td[3]?.textContent),
                            clean(td[0]?.querySelector(".small")?.textContent),
                        ];
                    })
                    .filter(rowNotEmpty);
            }

            function getUpcoming() {
                const cards = [...document.querySelectorAll(".card")];
                let table = null;
                for (const c of cards) {
                    const title = clean(
                        c.querySelector(".card-header .card-title")?.textContent
                    );
                    if (title.toLowerCase() === "upcoming tasks") {
                        table = c.querySelector("table");
                        break;
                    }
                }
                if (!table) return [];
                return [...table.querySelectorAll("tbody tr")]
                    .map((tr) => {
                        const td = tr.querySelectorAll("td");
                        return [
                            clean(
                                td[0]?.querySelector(".font-weight-medium")?.textContent ||
                                td[0]?.textContent
                            ),
                            clean(
                                td[1]?.querySelector(".font-weight-medium")?.textContent ||
                                td[1]?.textContent
                            ),
                            clean(td[2]?.textContent),
                            clean(td[3]?.textContent),
                            clean(td[0]?.querySelector(".small")?.textContent),
                        ];
                    })
                    .filter(rowNotEmpty);
            }

            function extractDashboardSnapshot() {
                const TITLE_MAP = {
                    "TODAY'S SALES": "today_sales",
                    "GROWTH RATE": "growth_rate",
                    "REVENUE": "revenue",
                    "PROFIT": "profit",
                    "NEW ACCOUNTS": "new_accounts",
                    "TOTAL ACCOUNTS": "total_accounts",
                    "ACTIVE PORTS": "active_ports",
                    "REVENUE MIX": "revenue_mix",
                    "VEHICLE ARRIVALS": "vehicle_arrivals",
                    "TICKETS SOLD": "tickets_sold",
                    "FOODS & BEVERAGES ORDER": "fb_orders",
                    "CAR DETAILING SERVICES": "car_detailing_services",
                    "ENERGY CONSUMPTION": "energy_consumption_kwh",
                    "AVERAGE RATING": "avg_rating",
                    "AVG. PER SESSION": "avg_session_duration",
                    "MAINTENANCE NEEDED": "maintenance_needed",
                    "WEBSITE VISITS": "website_visits",
                    "FACEBOOK FOLLOWERS": "facebook_followers",
                    "INSTAGRAM FOLLOWERS": "instagram_followers",
                    "TIKTOK FOLLOWERS": "tiktok_followers",
                };

                const kpi = {};
                const kpiMeta = {};

                const subheaders = [...document.querySelectorAll(".subheader")];
                for (const sh of subheaders) {
                    const titleRaw = clean(sh.textContent);
                    const title = normalizeKey(titleRaw);
                    const key = TITLE_MAP[title];
                    if (!key) continue;

                    const card = sh.closest(".card");
                    if (!card) continue;

                    let valueText =
                        clean(card.querySelector(".h1,.h2,.h3")?.textContent) ||
                        clean(sh.closest(".d-flex")?.querySelector(".ms-auto")?.textContent) ||
                        "";

                    if (title === "ACTIVE PORTS") {
                        const ratio = clean(
                            sh.closest(".d-flex")?.querySelector(".ms-auto")?.textContent
                        );
                        if (ratio) valueText = ratio;
                        const m = ratio.match(/(\d+)\s*\/\s*(\d+)/);
                        if (m) {
                            const active = Number(m[1]),
                                total = Number(m[2]);
                            if (Number.isFinite(active) && Number.isFinite(total) && total > 0) {
                                kpi.active_ports_active = active;
                                kpi.active_ports_total = total;
                                kpi.active_ports_utilization_pct =
                                    Math.round((active / total) * 1000) / 10;
                            }
                        }

                        const inst = window.tabler_chart?.["chart-active-charging-port"];
                        const series = inst?.w?.config?.series;
                        const labels = inst?.w?.config?.labels;
                        if (Array.isArray(series) && Array.isArray(labels)) {
                            kpi.active_ports_breakdown = labels.map((l, i) => ({
                                label: String(l),
                                value: Number(series[i] ?? 0),
                            }));
                        }
                    }

                    if (title === "REVENUE MIX") {
                        const inst = window.tabler_chart?.["chart-revenue-mix"];
                        const series = inst?.w?.config?.series;
                        const labels = inst?.w?.config?.labels;
                        if (Array.isArray(series) && Array.isArray(labels)) {
                            kpi.revenue_mix = labels.map((l, i) => ({
                                category: String(l),
                                percent: Number(series[i] ?? 0),
                            }));
                        }
                    }

                    const changeEl = card.querySelector(".text-green, .text-red");
                    const changePct = changeEl ? parsePercent(changeEl.textContent) : null;
                    if (changePct !== null) {
                        kpiMeta[key] = kpiMeta[key] || {};
                        kpiMeta[key].change_pct = changePct;
                        kpiMeta[key].change_direction = changeEl.classList.contains("text-red") ?
                            "down" :
                            "up";
                    }

                    if (title === "PROFIT") {
                        const rows = [...card.querySelectorAll(".d-flex.align-items-center")];
                        const targetRow = rows.find((r) =>
                            clean(r.textContent).toLowerCase().includes("profit target")
                        );
                        const achRow = rows.find((r) =>
                            clean(r.textContent).toLowerCase().includes("profit achievement")
                        );

                        const targetText = clean(targetRow?.querySelector(".ms-auto")?.textContent);
                        const achText = clean(achRow?.querySelector(".ms-auto")?.textContent);

                        if (targetText) kpi.profit_target = parseNumberLoose(targetText) ?? targetText;
                        if (achText) kpi.profit_achievement_pct = parsePercent(achText) ?? achText;
                    }

                    const num = parseNumberLoose(valueText);
                    kpi[key] = num !== null ? num : valueText;
                    kpiMeta[key] = {
                        ...(kpiMeta[key] || {}),
                        title: titleRaw,
                        source: "subheader"
                    };
                }

                const statCards = [...document.querySelectorAll(".card .row.align-items-center")]
                    .map((row) => row.closest(".card"))
                    .filter(Boolean);

                const readStatCard = (card) => {
                    const label =
                        clean(card.querySelector(".subheader")?.textContent) ||
                        clean(card.querySelector(".font-weight-medium")?.textContent) ||
                        clean(card.querySelector("h3,h4,h5")?.textContent);

                    if (!label) return null;

                    let valueText =
                        clean(card.querySelector(".h1,.h2,.h3")?.textContent) ||
                        clean(card.querySelector(".ms-auto")?.textContent);

                    const tipEl =
                        card.querySelector('[data-bs-toggle="tooltip"][title]') ||
                        card.querySelector('[data-bs-toggle="tooltip"][data-bs-original-title]');

                    let tooltipHtml =
                        tipEl?.getAttribute("data-bs-original-title") ||
                        tipEl?.getAttribute("title") ||
                        "";

                    tooltipHtml = String(tooltipHtml || "").trim();

                    let tooltipText = "";
                    if (tooltipHtml) {
                        tooltipText = tooltipHtml
                            .replace(/<br\s*\/?>/gi, "\n")
                            .replace(/<\/div>/gi, "\n")
                            .replace(/<[^>]+>/g, " ")
                            .replace(/\s+/g, " ")
                            .replace(/\n\s+/g, "\n")
                            .trim();
                    }

                    return {
                        label,
                        valueText,
                        tooltipText
                    };
                };

                for (const card of statCards) {
                    const got = readStatCard(card);
                    if (!got) continue;

                    const labelNorm = normalizeKey(got.label);
                    const mappedKey = TITLE_MAP[labelNorm] || slugify(got.label);

                    if (kpi[mappedKey] !== undefined) continue;

                    const num = parseNumberLoose(got.valueText);
                    kpi[mappedKey] = num !== null ? num : clean(got.valueText);

                    kpiMeta[mappedKey] = {
                        title: got.label,
                        source: "stat_card",
                        raw_value: clean(got.valueText),
                    };

                    if (got.tooltipText) kpiMeta[mappedKey].breakdown = got.tooltipText;

                    if (labelNorm === "ENERGY CONSUMPTION") kpiMeta[mappedKey].unit = "kWh";
                    if (labelNorm === "AVG. PER SESSION") kpiMeta[mappedKey].unit = "minutes";
                    if (labelNorm === "MAINTENANCE NEEDED") kpiMeta[mappedKey].unit = "stations";
                }

                const completed = getCompleted();
                const inProgress = getInProgress();
                const upcoming = getUpcoming();

                return {
                    generatedAt: new Date().toISOString(),
                    reportNo: getReportNo(),
                    kpi,
                    kpiMeta,
                    tasks: {
                        completed,
                        inProgress,
                        upcoming
                    },
                };
            }

            async function callAIReport(snapshot) {
                const r = await fetch(AI_ENDPOINT, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        dashboard: snapshot,
                        style: "professional_plain_text",
                        language: "en",
                        no_markdown: true,
                    }),
                });

                const t = await r.text();
                if (!r.ok) throw new Error(t);

                try {
                    return JSON.parse(t);
                } catch {
                    throw new Error(t);
                }
            }

            function drawHeader(doc, reportNo, logoDataUrl) {
                const titleBaselineY = TOP_Y;
                const titleFontSize = 16;

                setTimes(doc, "bold");
                doc.setFontSize(titleFontSize);
                text(doc, "TASK REPORT", MARGIN_X, titleBaselineY);

                setTimes(doc, "normal");
                doc.setFontSize(10);
                text(doc, `Report No: ${reportNo}`, MARGIN_X, 26);

                if (logoDataUrl) {
                    try {
                        const MAX_W = 35,
                            MAX_H = 12;
                        const img = doc.getImageProperties(logoDataUrl);
                        const ratio = img.width / img.height;

                        let w = MAX_W,
                            h = w / ratio;
                        if (h > MAX_H) {
                            h = MAX_H;
                            w = h * ratio;
                        }

                        const ascent = 0.7 * titleFontSize;
                        const titleCenter = titleBaselineY - ascent + titleFontSize / 2;

                        const x = A4_W - MARGIN_X - w;
                        const y = titleCenter - h / 2;

                        doc.addImage(logoDataUrl, "PNG", x, y, w, h);
                    } catch {}
                }

                setTimes(doc, "normal");
                doc.setFontSize(10);
                text(doc, formatVNDateLine(), A4_W / 2, 34, {
                    align: "center"
                });

                setTimes(doc, "bold");
                doc.setFontSize(11);
                text(doc, "Company Information", MARGIN_X, 46);

                setTimes(doc, "normal");
                doc.setFontSize(10);

                let y = 54,
                    gap = 6;

                const label = (l, v) => {
                    setTimes(doc, "bolditalic");
                    text(doc, l, MARGIN_X, y);
                    const w = doc.getTextWidth(l);
                    drawHLine(doc, MARGIN_X, y + 0.8, MARGIN_X + w);
                    setTimes(doc, "normal");
                    text(doc, " " + v, MARGIN_X + w, y);
                    y += gap;
                };

                label("Name:", " HelloSpark Smart Charging Station Services Joint Stock Company");
                label(
                    "Address:",
                    " No. 276, Nguyen Xien Street, Thanh Xuan Ward, Hanoi City, Vietnam"
                );
                label("Phone number:", " 0986.666.888 — 0986.668.668");
                label("Email:", " info@hellospark.com.vn");
                label("Website:", " www.hellospark.com.vn");

                return y + 4;
            }

            function drawPlainSection(doc, {
                title,
                y,
                content,
                reportNo
            }) {
                const W = A4_W - 2 * MARGIN_X;
                const bodyText = formatOfficeText(content);

                const makeWrappedLines = () => {
                    if (!bodyText) return [""];
                    const lines = bodyText.split("\n").map((l) => l.trim()).filter(Boolean);
                    const all = [];
                    for (const line of lines) {
                        const wrapped = doc.splitTextToSize(line, W);
                        wrapped.forEach((x) => all.push(x));
                    }
                    return all.length ? all : [""];
                };

                setTimes(doc, "normal");
                doc.setFontSize(10);
                const wrappedLines = makeWrappedLines();
                const lineGap = 5;
                const needH = 6 + 7 + wrappedLines.length * lineGap + 6;

                y = ensureSpace(doc, y, needH, 24);

                setTimes(doc, "bold");
                doc.setFontSize(11);
                text(doc, title, MARGIN_X, y);

                y += 7;

                setTimes(doc, "normal");
                doc.setFontSize(10);

                for (const ln of wrappedLines) {
                    y = ensureSpace(doc, y, lineGap + 2, 24);
                    text(doc, ln, MARGIN_X, y);
                    y += lineGap;
                }

                y += 6;
                drawFooter(doc, reportNo);
                return y;
            }

            function drawSignatureBlock(doc, {
                y,
                reportNo
            }) {
                const pageW = A4_W - 2 * MARGIN_X;
                const colW = pageW / 2;

                y = ensureSpace(doc, y, 45, 24);
                y += 6;

                const leftCenterX = MARGIN_X + colW / 2;
                const rightCenterX = MARGIN_X + colW + colW / 2;

                setTimes(doc, "bold");
                doc.setFontSize(10);
                text(doc, "Prepared by", leftCenterX, y, {
                    align: "center"
                });
                text(doc, "Store Manager", rightCenterX, y, {
                    align: "center"
                });

                y += 34;

                drawFooter(doc, reportNo);
                return y;
            }

            function drawTitledAutoTable(doc, {
                title,
                y,
                head,
                body,
                baseTableOpt,
                reportNo
            }) {
                y = ensureSpace(doc, y, 35, 24);

                const titleY = y;
                const startY = y + 6;

                setTimes(doc, "bold");
                doc.setFontSize(11);
                text(doc, title, MARGIN_X, titleY);

                doc.autoTable({
                    ...baseTableOpt,
                    startY,
                    head: [head],
                    body: body.length ? body : [new Array(head.length).fill("")],
                    headStyles: {
                        fontStyle: "bold",
                        fillColor: [255, 255, 255],
                        textColor: 0
                    },
                    didParseCell: (data) => {
                        if (data.section === "head") {
                            data.cell.styles.textColor = 0;
                            data.cell.styles.fillColor = [255, 255, 255];
                            data.cell.styles.fontStyle = "bold";
                        }
                    },
                    didDrawPage: (data) => {
                        drawFooter(doc, reportNo);
                        if (data.pageNumber > 1) {
                            setTimes(doc, "bold");
                            doc.setFontSize(11);
                            text(doc, title, MARGIN_X, 20);
                        }
                    },
                });

                return doc.lastAutoTable.finalY + 10;
            }

            const reportNo = getReportNo();
            const logoDataUrl = await toDataURL(LOGO_URL);

            const snapshot = extractDashboardSnapshot();

            let ai = {
                summary: "",
                challenges: "",
                priorities: "",
                notes: ""
            };
            try {
                ai = await callAIReport(snapshot);
            } catch (err) {
                const msg = String(err?.message || err);
                ai.summary = `AI error: ${msg}`;
                ai.challenges = `AI error: ${msg}`;
                ai.priorities = `AI error: ${msg}`;
                ai.notes = `AI error: ${msg}`;
                console.error("AI call failed:", err);
            }

            ai.summary = formatOfficeText(ai.summary);
            ai.challenges = formatOfficeText(ai.challenges);
            ai.priorities = formatOfficeText(ai.priorities);
            ai.notes = formatOfficeText(ai.notes);

            const completed = snapshot.tasks.completed;
            const progress = snapshot.tasks.inProgress;
            const upcoming = snapshot.tasks.upcoming;

            const doc = new jsPDF({
                unit: "mm",
                format: "a4"
            });

            const baseTableOpt = {
                theme: "grid",
                styles: {
                    font: "times",
                    fontSize: 9,
                    textColor: 0,
                    lineWidth: 0.2,
                    cellPadding: 2,
                },
                margin: {
                    left: MARGIN_X,
                    right: MARGIN_X,
                    top: 26,
                    bottom: 18
                },
                tableWidth: A4_W - 2 * MARGIN_X,
            };

            let y = drawHeader(doc, reportNo, logoDataUrl);

            y = ensureSpace(doc, y, 30, 24);
            y = drawPlainSection(doc, {
                title: "Summary",
                y: y + 8,
                content: ai.summary,
                reportNo
            });

            y = drawTitledAutoTable(doc, {
                title: "I. Tasks Completed",
                y,
                head: ["Task name", "Assigned to", "Completion date", "Details"],
                body: completed,
                baseTableOpt,
                reportNo,
            });

            y = drawTitledAutoTable(doc, {
                title: "II. Tasks In Progress",
                y,
                head: ["Task name", "Assigned to", "Status", "Priority", "Details"],
                body: progress,
                baseTableOpt,
                reportNo,
            });

            y = drawTitledAutoTable(doc, {
                title: "III. Upcoming Tasks",
                y,
                head: ["Task name", "Assigned to", "Due date", "Priority", "Details"],
                body: upcoming,
                baseTableOpt,
                reportNo,
            });

            y = drawPlainSection(doc, {
                title: "IV. Challenges/Issues",
                y,
                content: ai.challenges,
                reportNo,
            });
            y = drawPlainSection(doc, {
                title: "V. Priorities",
                y,
                content: ai.priorities,
                reportNo
            });
            y = drawPlainSection(doc, {
                title: "VI. Notes or Comments",
                y,
                content: ai.notes,
                reportNo
            });

            y = drawSignatureBlock(doc, {
                y,
                reportNo
            });

            drawFooter(doc, reportNo);

            const url = URL.createObjectURL(doc.output("blob"));
            if (popup) popup.location.href = url;
            else doc.save(`${reportNo}.pdf`);
        } catch (err) {
            console.error(err);
            if (popup) {
                popup.document.body.innerHTML =
                    "<p style='font-family:system-ui;padding:16px;color:#b91c1c'>Export failed. Check console for details.</p>";
            }
        } finally {
            btn.disabled = false;
            btn.classList.remove("disabled");
        }
    });
});