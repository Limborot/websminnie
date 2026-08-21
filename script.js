const CONFIG = {
    API_URL: 'YOUR_APPS_SCRIPT_URL_HERE',
    REFRESH_INTERVAL: 5 * 60 * 1000 // 5 minutes
};

const DEMO_DATA = {
    summary: {
        cr: { total: 85697248.96, collected: 27292467.99, remaining: 58404780.97 },
        bl: { total: 37565220.83, collected: 37152575.67, remaining: 412645.16 },
        grand: { total: 123262469.80, collected: 64445043.66, remaining: 58817426.13 }
    },
    statusSummary: {
        canCollect: 12500000,
        waitingInv: 18990058.97,
        waitingPo: 30422199.16,
        waitingDocs: 9405168.00
    },
    data: [
        { category: "Backlog INET", subcategory: "ค่าที่ปรึกษา", company: "อินเทอร์เน็ตประเทศไทย", so: "MAN-SO01-25010091", inv: "MAN-INV09-25010124", qt: "QTMAN-20250100539", po: "PO03-INET260100401", servicePeriod: "01/25", description: "ค่าบริการที่ปรึกษา...", amount: 60000, vat: 4200, wht: 1800, netAmount: 62400, status: "เรียกเก็บแล้ว", collected: true, billed: true, inAging: true, note: "แพลนรับสิ้นเดือน 04/69" },
        { category: "CR INET", subcategory: "License", company: "บริษัททดสอบ", so: "SO-25010092", inv: "INV-25010125", servicePeriod: "02/25", netAmount: 1500000, status: "รอออก INV", note: "" },
        { category: "Backlog INET", subcategory: "Hardware", company: "บมจ. อินเทอร์เน็ต", so: "SO-25010093", inv: "-", servicePeriod: "01/25", netAmount: 3200000, status: "รอเอกสาร PO", note: "รอเซ็นรับ" },
        { category: "CR INET", subcategory: "Cloud Services", company: "ลูกค้า A", so: "SO-25010094", inv: "INV-25010126", servicePeriod: "03/25", netAmount: 850000, status: "รอต่อสัญญา", note: "" },
        { category: "Backlog INET", subcategory: "MA", company: "ลูกค้า B", so: "SO-25010095", inv: "INV-25010127", servicePeriod: "01/25", netAmount: 420000, status: "เรียกเก็บแล้ว", note: "" },
        { category: "CR INET", subcategory: "Professional Service", company: "ลูกค้า C", so: "SO-25010096", inv: "-", servicePeriod: "04/25", netAmount: 1200000, status: "รอออก INV", note: "" },
        { category: "Backlog INET", subcategory: "License", company: "ลูกค้า D", so: "SO-25010097", inv: "INV-25010128", servicePeriod: "02/25", netAmount: 550000, status: "รอเอกสาร PO", note: "" },
        { category: "CR INET", subcategory: "Hardware", company: "ลูกค้า E", so: "SO-25010098", inv: "-", servicePeriod: "05/25", netAmount: 4500000, status: "รอต่อสัญญา", note: "" },
        { category: "Backlog INET", subcategory: "Cloud Services", company: "ลูกค้า F", so: "SO-25010099", inv: "INV-25010129", servicePeriod: "01/25", netAmount: 300000, status: "เรียกเก็บแล้ว", note: "" },
        { category: "CR INET", subcategory: "MA", company: "ลูกค้า G", so: "SO-25010100", inv: "INV-25010130", servicePeriod: "03/25", netAmount: 980000, status: "รอออก INV", note: "" },
        { category: "Backlog INET", subcategory: "Professional Service", company: "ลูกค้า H", so: "SO-25010101", inv: "-", servicePeriod: "02/25", netAmount: 750000, status: "รอเอกสาร PO", note: "" },
        { category: "CR INET", subcategory: "License", company: "ลูกค้า I", so: "SO-25010102", inv: "-", servicePeriod: "06/25", netAmount: 2100000, status: "รอต่อสัญญา", note: "" },
        { category: "Backlog INET", subcategory: "Hardware", company: "ลูกค้า J", so: "SO-25010103", inv: "INV-25010131", servicePeriod: "01/25", netAmount: 1800000, status: "เรียกเก็บแล้ว", note: "" },
        { category: "CR INET", subcategory: "Cloud Services", company: "ลูกค้า K", so: "SO-25010104", inv: "INV-25010132", servicePeriod: "04/25", netAmount: 620000, status: "รอออก INV", note: "" },
        { category: "Backlog INET", subcategory: "MA", company: "ลูกค้า L", so: "SO-25010105", inv: "-", servicePeriod: "03/25", netAmount: 340000, status: "รอเอกสาร PO", note: "" },
        { category: "CR INET", subcategory: "Professional Service", company: "ลูกค้า M", so: "SO-25010106", inv: "-", servicePeriod: "07/25", netAmount: 1500000, status: "รอต่อสัญญา", note: "" },
        { category: "Backlog INET", subcategory: "License", company: "ลูกค้า N", so: "SO-25010107", inv: "INV-25010133", servicePeriod: "01/25", netAmount: 890000, status: "เรียกเก็บแล้ว", note: "" },
        { category: "CR INET", subcategory: "Hardware", company: "ลูกค้า O", so: "SO-25010108", inv: "INV-25010134", servicePeriod: "05/25", netAmount: 5200000, status: "รอออก INV", note: "" },
        { category: "Backlog INET", subcategory: "Cloud Services", company: "ลูกค้า P", so: "SO-25010109", inv: "-", servicePeriod: "02/25", netAmount: 410000, status: "รอเอกสาร PO", note: "" },
        { category: "CR INET", subcategory: "MA", company: "ลูกค้า Q", so: "SO-25010110", inv: "-", servicePeriod: "08/25", netAmount: 1100000, status: "รอต่อสัญญา", note: "" }
    ],
    lastUpdated: "2026-08-21T13:24:00+07:00"
};

let globalData = [];
let filteredData = [];
let charts = {};
let currentPage = 1;
const rowsPerPage = 50;
let currentSort = { column: 'netAmount', direction: 'desc' };

// Utility Functions
const formatCurrency = (num) => {
    return '฿' + (num || 0).toLocaleString('th-TH', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
};

const formatShort = (num) => {
    if (num >= 1e6) return '฿' + (num / 1e6).toFixed(1) + 'M';
    if (num >= 1e3) return '฿' + (num / 1e3).toFixed(1) + 'K';
    return '฿' + (num || 0).toFixed(0);
};

const formatDate = (isoString) => {
    const d = new Date(isoString);
    return d.toLocaleString('th-TH', { 
        year: 'numeric', month: 'short', day: 'numeric', 
        hour: '2-digit', minute: '2-digit' 
    });
};

const animateValue = (obj, start, end, duration, formatter) => {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const current = progress * (end - start) + start;
        obj.innerHTML = formatter ? formatter(current) : Math.floor(current);
        if (progress < 1) {
            window.requestAnimationFrame(step);
        } else {
            obj.innerHTML = formatter ? formatter(end) : end;
        }
    };
    window.requestAnimationFrame(step);
};

// Main Fetch
const fetchData = async () => {
    const overlay = document.getElementById('loadingOverlay');
    overlay.classList.add('active');
    
    try {
        let rawData;
        if (CONFIG.API_URL === 'YOUR_APPS_SCRIPT_URL_HERE') {
            // Use Demo Data
            rawData = DEMO_DATA;
            // Simulate network delay
            await new Promise(resolve => setTimeout(resolve, 800));
        } else {
            const res = await fetch(CONFIG.API_URL);
            if (!res.ok) throw new Error('Network response was not ok');
            rawData = await res.json();
        }

        globalData = rawData.data;
        filteredData = [...globalData];
        
        document.getElementById('lastSyncText').innerText = `อัพเดทล่าสุด: ${formatDate(rawData.lastUpdated)}`;
        
        renderKPI(rawData.summary, globalData.length);
        renderCRBLChart(rawData.summary);
        renderStatusChart(rawData.statusSummary);
        
        updateFilters();
        applyFiltersAndSort();
        
    } catch (error) {
        console.error("Error fetching data:", error);
        alert("ไม่สามารถโหลดข้อมูลได้ กรุณาลองใหม่อีกครั้ง");
    } finally {
        overlay.classList.remove('active');
    }
};

// KPI Rendering
const renderKPI = (summary, dataCount) => {
    const total = summary.grand.total;
    const collected = summary.grand.collected;
    const remaining = summary.grand.remaining;
    
    const kpiTotal = document.getElementById('kpiTotal');
    const kpiCollected = document.getElementById('kpiCollected');
    const kpiRemaining = document.getElementById('kpiRemaining');
    const kpiCount = document.getElementById('kpiCount');
    
    animateValue(kpiTotal, 0, total, 1000, formatCurrency);
    animateValue(kpiCollected, 0, collected, 1000, formatCurrency);
    animateValue(kpiRemaining, 0, remaining, 1000, formatCurrency);
    animateValue(kpiCount, 0, dataCount, 1000);
    
    document.getElementById('kpiCollectedSub').innerText = `${((collected/total)*100).toFixed(1)}% ของยอดรวม`;
    document.getElementById('kpiRemainingSub').innerText = `${((remaining/total)*100).toFixed(1)}% ของยอดรวม`;
};

// Charts configuration
Chart.defaults.color = '#9ca3af';
Chart.defaults.font.family = "'Inter', sans-serif";

const destroyChart = (id) => {
    if (charts[id]) {
        charts[id].destroy();
    }
};

const renderCRBLChart = (summary) => {
    destroyChart('crblChart');
    const ctx = document.getElementById('crblChart').getContext('2d');
    charts['crblChart'] = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['CR Remaining', 'BL Remaining'],
            datasets: [{
                data: [summary.cr.remaining, summary.bl.remaining],
                backgroundColor: ['#60a5fa', '#a78bfa'],
                borderWidth: 0,
                hoverOffset: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { position: 'bottom' },
                tooltip: {
                    callbacks: {
                        label: (ctx) => ` ${ctx.label}: ${formatShort(ctx.raw)}`
                    }
                }
            },
            cutout: '70%'
        }
    });
};

const renderStatusChart = (statusSummary) => {
    destroyChart('statusChart');
    const ctx = document.getElementById('statusChart').getContext('2d');
    charts['statusChart'] = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['เรียกเก็บแล้ว/สามารถเก็บได้', 'รอออก INV', 'รอเอกสาร PO', 'รอเอกสารอื่นๆ'],
            datasets: [{
                label: 'ยอดเงิน',
                data: [
                    statusSummary.canCollect || 0,
                    statusSummary.waitingInv || 0,
                    statusSummary.waitingPo || 0,
                    statusSummary.waitingDocs || 0
                ],
                backgroundColor: ['#34d399', '#60a5fa', '#fbbf24', '#f87171'],
                borderRadius: 4
            }]
        },
        options: {
            indexAxis: 'y',
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: {
                    callbacks: {
                        label: (ctx) => ` ${formatShort(ctx.raw)}`
                    }
                }
            },
            scales: {
                x: {
                    grid: { color: 'rgba(255,255,255,0.05)' },
                    ticks: { callback: (val) => formatShort(val) }
                },
                y: {
                    grid: { display: false }
                }
            }
        }
    });
};

const renderSubcategoryChart = (data) => {
    const agg = {};
    data.forEach(item => {
        if (!agg[item.subcategory]) agg[item.subcategory] = 0;
        agg[item.subcategory] += item.netAmount || 0;
    });
    
    const sorted = Object.entries(agg)
        .map(([k, v]) => ({ name: k, value: v }))
        .sort((a, b) => b.value - a.value)
        .slice(0, 10);
        
    destroyChart('subcategoryChart');
    const ctx = document.getElementById('subcategoryChart').getContext('2d');
    charts['subcategoryChart'] = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: sorted.map(s => s.name),
            datasets: [{
                label: 'ยอดสุทธิ',
                data: sorted.map(s => s.value),
                backgroundColor: '#60a5fa',
                borderRadius: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: {
                    callbacks: {
                        label: (ctx) => ` ${formatCurrency(ctx.raw)}`
                    }
                }
            },
            scales: {
                y: {
                    grid: { color: 'rgba(255,255,255,0.05)' },
                    ticks: { callback: (val) => formatShort(val) }
                },
                x: {
                    grid: { display: false },
                    ticks: { autoSkip: false, maxRotation: 45, minRotation: 45 }
                }
            }
        }
    });
};

const renderMonthlyChart = (data) => {
    const agg = {};
    data.forEach(item => {
        const p = item.servicePeriod || 'N/A';
        if (!agg[p]) agg[p] = 0;
        agg[p] += item.netAmount || 0;
    });
    
    const sortedPeriods = Object.keys(agg).sort((a, b) => {
        if(a === 'N/A') return 1;
        if(b === 'N/A') return -1;
        const [m1, y1] = a.split('/');
        const [m2, y2] = b.split('/');
        if(y1 !== y2) return y1 - y2;
        return m1 - m2;
    });
    
    destroyChart('monthlyChart');
    const ctx = document.getElementById('monthlyChart').getContext('2d');
    charts['monthlyChart'] = new Chart(ctx, {
        type: 'line',
        data: {
            labels: sortedPeriods,
            datasets: [{
                label: 'ยอดรวมตามรอบบริการ',
                data: sortedPeriods.map(p => agg[p]),
                borderColor: '#a78bfa',
                backgroundColor: 'rgba(167, 139, 250, 0.1)',
                borderWidth: 2,
                pointBackgroundColor: '#a78bfa',
                pointBorderColor: '#fff',
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: {
                    callbacks: {
                        label: (ctx) => ` ${formatCurrency(ctx.raw)}`
                    }
                }
            },
            scales: {
                y: {
                    grid: { color: 'rgba(255,255,255,0.05)' },
                    ticks: { callback: (val) => formatShort(val) }
                },
                x: {
                    grid: { color: 'rgba(255,255,255,0.05)' }
                }
            }
        }
    });
};

// Table and Filtering
const getStatusBadge = (status) => {
    let clz = 'badge-default';
    if (status.includes('เรียกเก็บ')) clz = 'badge-green';
    else if (status.includes('รอออก')) clz = 'badge-blue';
    else if (status.includes('รอเอกสาร')) clz = 'badge-amber';
    else if (status.includes('รอต่อสัญญา')) clz = 'badge-red';
    return `<span class="badge ${clz}">${status}</span>`;
};

const renderTable = () => {
    const tbody = document.getElementById('tableBody');
    tbody.innerHTML = '';
    
    const start = (currentPage - 1) * rowsPerPage;
    const end = start + rowsPerPage;
    const pageData = filteredData.slice(start, end);
    
    if (pageData.length === 0) {
        tbody.innerHTML = `<tr><td colspan="7" class="text-center" style="text-align:center; padding: 24px;">ไม่พบข้อมูล</td></tr>`;
        renderPagination();
        return;
    }
    
    pageData.forEach(row => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${row.category || '-'}</td>
            <td>${row.subcategory || '-'}</td>
            <td class="font-mono">${row.inv || '-'}</td>
            <td>${row.servicePeriod || '-'}</td>
            <td class="text-right font-mono">${formatCurrency(row.netAmount)}</td>
            <td>${getStatusBadge(row.status || '-')}</td>
            <td>${row.note || '-'}</td>
        `;
        tbody.appendChild(tr);
    });
    
    renderPagination();
};

const renderPagination = () => {
    const totalPages = Math.ceil(filteredData.length / rowsPerPage) || 1;
    const pagination = document.getElementById('pagination');
    
    pagination.innerHTML = `
        <span class="page-info">หน้า ${currentPage} จาก ${totalPages} (รวม ${filteredData.length} รายการ)</span>
        <button class="page-btn" id="prevPage" ${currentPage === 1 ? 'disabled' : ''}>ก่อนหน้า</button>
        <button class="page-btn" id="nextPage" ${currentPage === totalPages ? 'disabled' : ''}>ถัดไป</button>
    `;
    
    const prevBtn = document.getElementById('prevPage');
    const nextBtn = document.getElementById('nextPage');
    if (prevBtn) prevBtn.addEventListener('click', () => { if(currentPage > 1) { currentPage--; renderTable(); }});
    if (nextBtn) nextBtn.addEventListener('click', () => { if(currentPage < totalPages) { currentPage++; renderTable(); }});
};

const updateFilters = () => {
    const cats = new Set();
    const statuses = new Set();
    const periods = new Set();
    
    globalData.forEach(r => {
        if(r.category) cats.add(r.category);
        if(r.status) statuses.add(r.status);
        if(r.servicePeriod) periods.add(r.servicePeriod);
    });
    
    const populate = (id, set) => {
        const el = document.getElementById(id);
        const currentVal = el.value;
        const options = Array.from(set).sort();
        // Keep first option
        const firstOpt = el.options[0];
        el.innerHTML = '';
        el.appendChild(firstOpt);
        options.forEach(opt => {
            const option = document.createElement('option');
            option.value = opt;
            option.textContent = opt;
            el.appendChild(option);
        });
        el.value = currentVal;
    };
    
    populate('categoryFilter', cats);
    populate('statusFilter', statuses);
    populate('periodFilter', periods);
};

const applyFiltersAndSort = () => {
    const search = document.getElementById('searchInput').value.toLowerCase();
    const cat = document.getElementById('categoryFilter').value;
    const status = document.getElementById('statusFilter').value;
    const period = document.getElementById('periodFilter').value;
    
    filteredData = globalData.filter(item => {
        const matchSearch = Object.values(item).some(val => 
            String(val).toLowerCase().includes(search)
        );
        const matchCat = !cat || item.category === cat;
        const matchStatus = !status || item.status === status;
        const matchPeriod = !period || item.servicePeriod === period;
        
        return matchSearch && matchCat && matchStatus && matchPeriod;
    });
    
    // Sort
    filteredData.sort((a, b) => {
        let valA = a[currentSort.column];
        let valB = b[currentSort.column];
        
        if (typeof valA === 'string') valA = valA.toLowerCase();
        if (typeof valB === 'string') valB = valB.toLowerCase();
        
        if (valA < valB) return currentSort.direction === 'asc' ? -1 : 1;
        if (valA > valB) return currentSort.direction === 'asc' ? 1 : -1;
        return 0;
    });
    
    currentPage = 1;
    renderTable();
    
    // Also update charts based on filtered data!
    if(filteredData.length > 0) {
        renderSubcategoryChart(filteredData);
        renderMonthlyChart(filteredData);
    }
};

// Event Listeners
document.getElementById('refreshBtn').addEventListener('click', fetchData);

['searchInput', 'categoryFilter', 'statusFilter', 'periodFilter'].forEach(id => {
    document.getElementById(id).addEventListener('input', applyFiltersAndSort);
});

// Sort Headers
document.querySelectorAll('th[data-sort]').forEach(th => {
    th.addEventListener('click', () => {
        const col = th.dataset.sort;
        if (currentSort.column === col) {
            currentSort.direction = currentSort.direction === 'asc' ? 'desc' : 'asc';
        } else {
            currentSort.column = col;
            currentSort.direction = 'asc';
        }
        
        document.querySelectorAll('th').forEach(h => {
            h.classList.remove('asc', 'desc');
        });
        th.classList.add(currentSort.direction);
        
        applyFiltersAndSort();
    });
});

// Init
window.addEventListener('DOMContentLoaded', () => {
    // Set initial sort indicator
    const th = document.querySelector(`th[data-sort="${currentSort.column}"]`);
    if(th) th.classList.add(currentSort.direction);
    
    fetchData();
    setInterval(fetchData, CONFIG.REFRESH_INTERVAL);
});
