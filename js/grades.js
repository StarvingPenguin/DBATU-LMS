document.addEventListener('DOMContentLoaded', () => {
    
    let gradesData = {};
    let completionTrackers = { 'Sem 4': 0, 'Sem 3': 0, 'Sem 5': 0 };
    const userEmail = localStorage.getItem("userEmail");

    async function loadGrades() {
        if (!userEmail) return;
        const { data, error } = await _supabase.from('grades').select('*').eq('email', userEmail);
        if (error) { console.error("Error loading grades:", error); return; }
        
        // Grouping logic conceptually mapping DB rows to semester keys natively
        gradesData = data.reduce((acc, curr) => {
            const sem = curr.semester || 'Sem 4';
            if (!acc[sem]) acc[sem] = [];
            acc[sem].push(curr);
            return acc;
        }, {});

        // Simple calculation logic for completion percentages logically mapping
        Object.keys(gradesData).forEach(sem => {
            completionTrackers[sem] = Math.min(100, Math.floor(gradesData[sem].length * 16.6)); // Sample mapping
        });

        updateDashboard();
    }
    loadGrades();

    let marksChartInstance = null;

    // Interface extraction targets
    const semesterFilter = document.getElementById('semesterFilter');
    const gradesBody = document.getElementById('gradesBody');
    const completionCircle = document.getElementById('completionCircle');
    const completionValue = document.getElementById('completionValue');
    
    const chartContext = document.getElementById('marksChart');
    let ctx = null;
    if (chartContext) {
        ctx = chartContext.getContext('2d');
    }

    // Logically render physical DOM iterations traversing dataset payloads natively
    function renderTable(data) {
        gradesBody.innerHTML = '';
        if (!data || data.length === 0) {
            gradesBody.innerHTML = `<tr><td colspan="6" style="text-align:center; padding: 3rem; color: #94a3b8;">No evaluated marks are available across this semester matrix.</td></tr>`;
            return;
        }

        data.forEach(item => {
            const tr = document.createElement('tr');
            
            // Map variable structural visual logic conditionally
            let gradeClass = 'grade-A';
            if (item.grade === 'B') gradeClass = 'grade-B';
            else if (item.grade === 'C') gradeClass = 'grade-C';
            else if (item.grade === 'F') gradeClass = 'grade-F';

            tr.innerHTML = `
                <td class="subject-cell">${item.subject}</td>
                <td>${item.assignment}</td>
                <td>${item.internal}</td>
                <td>${item.quiz}</td>
                <td style="font-weight: 600; color: #475569;">${item.total}</td>
                <td><span class="grade-badge ${gradeClass}">${item.grade}</span></td>
            `;
            gradesBody.appendChild(tr);
        });
    }

    // Chart.js Object Instantiation Routine enforcing static parameters mapped inherently safely
    function renderChart(data) {
        if (!ctx) return;
        
        const labels = data ? data.map(item => item.subject) : [];
        const totals = data ? data.map(item => item.total) : [];

        if (marksChartInstance) {
            marksChartInstance.destroy();
        }

        marksChartInstance = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Total Accumulated Average Points',
                    data: totals,
                    backgroundColor: '#1a2a4a', 
                    borderRadius: 4,
                    barPercentage: 0.6
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100,
                        grid: {
                            display: true,
                            color: '#f1f5f9'
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        }
                    }
                },
                plugins: {
                    legend: {
                        display: true,
                        position: 'top'
                    },
                    tooltip: {
                        backgroundColor: '#1a2a4a',
                        padding: 12,
                        cornerRadius: 8,
                        titleFont: { family: 'Poppins', size: 14 },
                        bodyFont: { family: 'Inter', size: 13 }
                    }
                }
            }
        });
    }

    // Dynamically altering mathematically parsed CSS logic visually tricking circle flows seamlessly natively.
    function updateProgress(percentage) {
        completionValue.textContent = percentage + '%';
        // Enforce DBATU Gold explicitly inline rewriting stylesheet natively structurally dynamically
        completionCircle.style.background = `conic-gradient(#f5a623 ${percentage}%, #e2e8f0 0 100%)`;
    }

    // Reconcile and push master variable data structurally rendering dynamically
    function updateDashboard() {
        const selectedSem = semesterFilter.value;
        const currentData = gradesData[selectedSem] || [];
        const completion = completionTrackers[selectedSem] || 0;

        renderTable(currentData);
        if (currentData.length > 0) {
            renderChart(currentData);
        } else {
            renderChart([]);
        }
        updateProgress(completion);
    }

    // Initialize root engine states logic securely gracefully triggering initial paints sequentially
    if (semesterFilter) {
        semesterFilter.value = 'Sem 4'; 
        semesterFilter.addEventListener('change', updateDashboard);
        updateDashboard(); 
    }
});
