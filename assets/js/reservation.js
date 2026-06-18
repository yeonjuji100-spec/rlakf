// Lab Reservation Logic
function toggleSlot(element) {
    if (element.classList.contains('booked')) return;
    
    element.classList.toggle('selected');
    
    // Toggle text
    if (element.classList.contains('selected')) {
        element.textContent = '선택됨';
    } else {
        element.textContent = '예약 가능';
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const btnReserveLab = document.getElementById('btn-reserve-lab');
    if(btnReserveLab) {
        btnReserveLab.addEventListener('click', () => {
            const selectedSlots = document.querySelectorAll('.slot.selected');
            if (selectedSlots.length === 0) {
                alert('예약할 시간대를 선택해주세요.');
                return;
            }
            
            alert(`${selectedSlots.length}개의 시간대 예약이 완료되었습니다.`);
            
            // Change selected to booked
            selectedSlots.forEach(slot => {
                slot.classList.remove('selected');
                slot.classList.remove('available');
                slot.classList.add('booked');
                slot.textContent = '예약 완료';
                slot.removeAttribute('onclick');
            });
        });
    }
});

// Equipment QR Modal Logic
function openQrModal(equipName) {
    document.getElementById('modal-equip-name').textContent = equipName;
    document.getElementById('qr-modal').classList.add('active');
}

function closeQrModal() {
    document.getElementById('qr-modal').classList.remove('active');
}
