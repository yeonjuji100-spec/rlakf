import { db } from "./firebaseApp.js";
import { collection, addDoc, getDocs, query, orderBy, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

document.addEventListener('DOMContentLoaded', () => {
    const feedGrid = document.getElementById('feed-grid');
    const writeModal = document.getElementById('write-modal');
    const btnWriteTip = document.getElementById('btn-write-tip');
    const btnCloseModal = document.getElementById('close-write-modal');
    const btnCancel = document.getElementById('btn-cancel-write');
    const btnSubmit = document.getElementById('btn-submit-post');

    // UI Logic: Open/Close Modal
    function openModal() {
        writeModal.classList.add('active');
    }

    function closeModal() {
        writeModal.classList.remove('active');
        document.getElementById('post-content').value = '';
        document.getElementById('post-tags').value = '';
        document.getElementById('post-rating').value = '5';
    }

    if(btnWriteTip) btnWriteTip.addEventListener('click', openModal);
    if(btnCloseModal) btnCloseModal.addEventListener('click', closeModal);
    if(btnCancel) btnCancel.addEventListener('click', closeModal);

    // Format time ago
    function timeAgo(date) {
        if (!date) return "방금 전";
        const seconds = Math.floor((new Date() - date) / 1000);
        let interval = seconds / 31536000;
        if (interval > 1) return Math.floor(interval) + "년 전";
        interval = seconds / 2592000;
        if (interval > 1) return Math.floor(interval) + "달 전";
        interval = seconds / 86400;
        if (interval > 1) return Math.floor(interval) + "일 전";
        interval = seconds / 3600;
        if (interval > 1) return Math.floor(interval) + "시간 전";
        interval = seconds / 60;
        if (interval > 1) return Math.floor(interval) + "분 전";
        return "방금 전";
    }

    // Generate Stars HTML
    function getStarsHtml(rating) {
        let html = '';
        for (let i = 1; i <= 5; i++) {
            if (i <= rating) {
                html += '<i class="fa-solid fa-star"></i>';
            } else {
                html += '<i class="fa-regular fa-star"></i>';
            }
        }
        return html;
    }

    // Local fallback logic
    let useLocalFallback = false;

    // Load Posts from Firestore or LocalStorage
    async function loadPosts() {
        if(!feedGrid) return;
        
        try {
            if (useLocalFallback) throw new Error("Fallback mode");

            const q = query(collection(db, "tips"), orderBy("createdAt", "desc"));
            const querySnapshot = await getDocs(q);
            
            feedGrid.innerHTML = ''; // Clear loading
            
            if (querySnapshot.empty) {
                feedGrid.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 3rem; color: var(--text-sub);">아직 작성된 꿀팁이 없습니다. 첫 번째 꿀팁을 남겨주세요!</div>';
                return;
            }

            querySnapshot.forEach((doc) => {
                const data = doc.data();
                const createdAt = data.createdAt ? data.createdAt.toDate() : new Date();
                renderCard(data, createdAt);
            });
        } catch (error) {
            console.warn("Firestore error, falling back to LocalStorage: ", error);
            useLocalFallback = true;
            
            // Load from LocalStorage
            feedGrid.innerHTML = '';
            const localTips = JSON.parse(localStorage.getItem('dmu_tips') || '[]');
            
            if (localTips.length === 0) {
                feedGrid.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 3rem; color: var(--text-sub);">아직 작성된 꿀팁이 없습니다. 첫 번째 꿀팁을 남겨주세요!</div>';
                return;
            }

            localTips.sort((a, b) => b.createdAt - a.createdAt).forEach(data => {
                renderCard(data, new Date(data.createdAt));
            });
        }
    }

    function renderCard(data, createdAt) {
        // Parse tags string into an array, e.g. "추천, 장학금" -> ["#추천", "#장학금"]
        let tagsHtml = '';
        if(data.tags && data.tags.trim() !== '') {
            const tagArray = data.tags.split(',').map(t => t.trim()).filter(t => t);
            tagArray.forEach(t => {
                let tagText = t.startsWith('#') ? t : '#' + t;
                tagsHtml += `<span class="tag">${tagText}</span>`;
            });
        }

        // Default colors for avatar based on author name
        const avatarColors = ['#8e44ad', '#27ae60', '#e74c3c', '#2980b9', '#f39c12'];
        const colorIndex = data.author ? data.author.charCodeAt(0) % avatarColors.length : 0;
        const bgColor = avatarColors[colorIndex];
        const initial = data.author ? data.author.substring(0, 1) : '익';

        const cardHtml = `
            <div class="feed-card card">
                <div class="feed-header">
                    <div class="feed-user">
                        <div class="user-avatar" style="background-color: ${bgColor}; color: white;">${initial}</div>
                        <div>
                            <h4>${data.author || '익명'}</h4>
                            <span class="time">${timeAgo(createdAt)}</span>
                        </div>
                    </div>
                    <div class="rating">
                        ${getStarsHtml(parseInt(data.rating) || 5)}
                    </div>
                </div>
                <div class="feed-body">
                    <p class="feed-text">${data.content}</p>
                    <div class="feed-tags">
                        ${tagsHtml}
                    </div>
                </div>
                <div class="feed-footer">
                    <button><i class="fa-regular fa-heart"></i> ${Math.floor(Math.random() * 50)}</button>
                    <button><i class="fa-regular fa-comment"></i> ${Math.floor(Math.random() * 10)}</button>
                    <button><i class="fa-solid fa-share-nodes"></i></button>
                </div>
            </div>
        `;
        feedGrid.insertAdjacentHTML('beforeend', cardHtml);
    }

    // Save Post to Firestore or LocalStorage
    if(btnSubmit) {
        btnSubmit.addEventListener('click', async () => {
            const content = document.getElementById('post-content').value;
            const tags = document.getElementById('post-tags').value;
            const rating = document.getElementById('post-rating').value;

            if (!content.trim()) {
                alert('내용을 입력해주세요!');
                return;
            }

            btnSubmit.disabled = true;
            btnSubmit.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> 등록 중...';

            try {
                if (useLocalFallback) throw new Error("Fallback mode");
                
                await addDoc(collection(db, "tips"), {
                    author: "연주님", // Default logged-in user
                    content: content,
                    tags: tags,
                    rating: parseInt(rating),
                    createdAt: serverTimestamp()
                });

            } catch (error) {
                console.warn("Firestore error, saving to LocalStorage: ", error);
                useLocalFallback = true;
                
                const localTips = JSON.parse(localStorage.getItem('dmu_tips') || '[]');
                localTips.push({
                    author: "연주님",
                    content: content,
                    tags: tags,
                    rating: parseInt(rating),
                    createdAt: new Date().getTime()
                });
                localStorage.setItem('dmu_tips', JSON.stringify(localTips));
            } finally {
                closeModal();
                loadPosts(); // Reload the feed
                btnSubmit.disabled = false;
                btnSubmit.innerHTML = '등록하기';
            }
        });
    }

    // Initial Load
    loadPosts();
});
