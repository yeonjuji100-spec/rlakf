document.addEventListener('DOMContentLoaded', () => {
    // 1. Draw Tech Tree Lines
    const container = document.getElementById('techtree-container');
    const svg = document.getElementById('techtree-svg');
    
    // Connections array: [source_id, target_id, type]
    const connections = [
        ['node-csharp', 'node-plc', 'completed'],
        ['node-mcu', 'node-plc', 'completed'],
        ['node-plc', 'node-equip', 'recommended'],
        ['node-plc', 'node-ai', 'locked'],
        ['node-layout', 'node-equip', 'locked'],
        ['node-equip', 'node-capstone', 'locked'],
        ['node-ai', 'node-capstone', 'locked']
    ];

    function drawLines() {
        // Clear SVG
        svg.innerHTML = '';
        
        // Match SVG size to container
        svg.setAttribute('width', container.scrollWidth);
        svg.setAttribute('height', container.scrollHeight);

        const containerRect = container.getBoundingClientRect();

        connections.forEach(conn => {
            const source = document.getElementById(conn[0]);
            const target = document.getElementById(conn[1]);
            const type = conn[2];

            if(source && target) {
                const sRect = source.getBoundingClientRect();
                const tRect = target.getBoundingClientRect();

                // Calculate relative positions
                const startX = sRect.right - containerRect.left;
                const startY = sRect.top + (sRect.height / 2) - containerRect.top;
                const endX = tRect.left - containerRect.left;
                const endY = tRect.top + (tRect.height / 2) - containerRect.top;

                // Create Bezier curve
                const controlX = (startX + endX) / 2;
                const d = `M ${startX} ${startY} C ${controlX} ${startY}, ${controlX} ${endY}, ${endX} ${endY}`;

                // Create SVG Path
                const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
                path.setAttribute("d", d);
                path.setAttribute("class", `path-line path-${type}`);
                
                svg.appendChild(path);
            }
        });
    }

    // Draw lines initially
    // Need slight delay to ensure layout is complete
    setTimeout(drawLines, 100);

    // Redraw on window resize
    window.addEventListener('resize', drawLines);
});

// Modal Logic
function openEnrollModal(courseName) {
    document.getElementById('modal-course-name').textContent = courseName;
    document.getElementById('enroll-modal').classList.add('active');
}

function closeEnrollModal() {
    document.getElementById('enroll-modal').classList.remove('active');
}

function submitEnroll() {
    alert('신청이 완료되었습니다!');
    closeEnrollModal();
}

// Course Tabs Logic
function switchCourseTab(index) {
    const tabs = document.querySelectorAll('.tab-btn');
    const contents = document.querySelectorAll('.course-tab-content');
    
    tabs.forEach((tab, i) => {
        if(i === index) {
            tab.classList.add('active');
            contents[i].style.display = 'block';
        } else {
            tab.classList.remove('active');
            contents[i].style.display = 'none';
        }
    });
}
