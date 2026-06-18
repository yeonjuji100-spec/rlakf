document.addEventListener('DOMContentLoaded', () => {
    // D-Day Countdown Logic
    // Set deadline to some future date for demonstration (e.g., 5 days from now)
    const deadline = new Date();
    deadline.setDate(deadline.getDate() + 5);
    deadline.setHours(23, 59, 59, 0);

    function updateCountdown() {
        const now = new Date();
        const diff = deadline - now;

        if (diff <= 0) {
            document.getElementById('days').textContent = '00';
            document.getElementById('hours').textContent = '00';
            document.getElementById('minutes').textContent = '00';
            document.getElementById('seconds').textContent = '00';
            return;
        }

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);

        document.getElementById('days').textContent = days.toString().padStart(2, '0');
        document.getElementById('hours').textContent = hours.toString().padStart(2, '0');
        document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');
        document.getElementById('seconds').textContent = seconds.toString().padStart(2, '0');
    }

    // Initial call
    updateCountdown();
    // Update every second
    setInterval(updateCountdown, 1000);

    // Allowance Calculator Logic
    const calcCheckboxes = document.querySelectorAll('.calc-cb');
    const totalEl = document.getElementById('allowance-total');
    
    if (calcCheckboxes.length > 0 && totalEl) {
        calcCheckboxes.forEach(cb => {
            cb.addEventListener('change', () => {
                let total = 0;
                calcCheckboxes.forEach(c => {
                    if (c.checked) total += parseInt(c.value);
                });
                
                // Add simple count up animation or direct update
                totalEl.textContent = `💰 총 ${total}만 원!`;
                // Trigger neon glow flash
                totalEl.style.textShadow = '0 0 20px var(--neon-pink), 0 0 30px var(--neon-cyan)';
                totalEl.style.color = '#fff';
                setTimeout(() => {
                    totalEl.style.textShadow = '0 0 10px var(--neon-cyan)';
                    totalEl.style.color = 'var(--neon-cyan)';
                }, 300);
            });
        });
    }
});

// Course Test Section Logic
function submitTestInline() {
    const q1 = document.querySelector('input[name="q1"]:checked');
    const q2 = document.querySelector('input[name="q2"]:checked');
    
    if (!q1 || !q2) {
        alert('모든 질문에 답해주세요!');
        return;
    }

    let recommendedCourse = "";
    
    if (q1.value === 'sw' && q2.value === 'basic') {
        recommendedCourse = "C# 프로그래밍 기초반";
    } else if (q1.value === 'sw' && q2.value === 'project') {
        recommendedCourse = "머신비전 기반 AI 로봇 제어 심화반";
    } else if (q1.value === 'hw' && q2.value === 'basic') {
        recommendedCourse = "PLC 실무 기초반";
    } else if (q1.value === 'hw' && q2.value === 'project') {
        recommendedCourse = "반도체 장비 S/W 실전 프로젝트";
    }

    document.getElementById('test-questions').style.display = 'none';
    
    const resultDiv = document.getElementById('test-result');
    const resultText = document.getElementById('test-result-text');
    
    resultText.innerHTML = `연주님에게는 <br><strong style="color: var(--neon-pink); font-size: 1.4rem;">[${recommendedCourse}]</strong>을(를) 강력 추천합니다! 🎯`;
    resultDiv.style.display = 'block';
}
