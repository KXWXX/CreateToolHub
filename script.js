document.addEventListener('DOMContentLoaded', () => {

    // --- Authentication (Login/Signup) Logic using localStorage ---
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');

    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const messageDiv = document.getElementById('message');
            const users = JSON.parse(localStorage.getItem('users')) || [];
            const user = users.find(u => u.email === email && u.password === password);
            if (user) {
                messageDiv.textContent = 'เข้าสู่ระบบสำเร็จ!';
                messageDiv.style.color = 'green';
                localStorage.setItem('currentUser', user.username);
                window.location.href = 'index.html';
            } else {
                messageDiv.textContent = 'อีเมลหรือรหัสผ่านไม่ถูกต้อง';
                messageDiv.style.color = 'red';
            }
        });
    }

    if (signupForm) {
        signupForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const username = document.getElementById('username').value;
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const messageDiv = document.getElementById('message');
            const users = JSON.parse(localStorage.getItem('users')) || [];
            const userExists = users.some(u => u.email === email || u.username === username);
            if (userExists) {
                messageDiv.textContent = 'อีเมลหรือชื่อผู้ใช้นี้มีคนใช้แล้ว';
                messageDiv.style.color = 'red';
            } else {
                users.push({ username, email, password });
                localStorage.setItem('users', JSON.stringify(users));
                messageDiv.textContent = 'สมัครสมาชิกสำเร็จ! กำลังไปหน้าเข้าสู่ระบบ...';
                messageDiv.style.color = 'green';
                setTimeout(() => {
                    window.location.href = 'login.html';
                }, 1500);
            }
        });
    }

    // --- Header UI Logic ---
    const loggedOutSection = document.getElementById('logged-out-section');
    const loggedInSection = document.getElementById('logged-in-section');
    const usernameDisplay = document.getElementById('username-display');
    const signoutDropdown = document.getElementById('signout-dropdown');
    const signoutBtn = document.getElementById('signout-btn');
    const storedUsername = localStorage.getItem('currentUser');

    if (storedUsername) {
        if (loggedOutSection && loggedInSection) {
            loggedOutSection.classList.add('hidden');
            loggedInSection.classList.remove('hidden');
        }
        if (usernameDisplay) {
            usernameDisplay.textContent = `${storedUsername}`;
            usernameDisplay.addEventListener('click', () => {
                if (signoutDropdown) {
                    signoutDropdown.classList.toggle('hidden');
                }
            });
        }
        if (signoutBtn) {
            signoutBtn.addEventListener('click', () => {
                localStorage.removeItem('currentUser');
                window.location.reload();
            });
        }
    } else {
        if (loggedOutSection && loggedInSection) {
            loggedOutSection.classList.remove('hidden');
            loggedInSection.classList.add('hidden');
        }
    }

    // --- Active Link Logic ---
    const currentPath = window.location.pathname;
    const navLinks = document.querySelectorAll('.nav a');
    navLinks.forEach(link => {
        if (link.pathname === currentPath) {
            link.classList.add('active');
        }
    });

    // --- Category Page & Topic Page Logic ---
    const programContainer = document.getElementById('program-container');
    const topicTitle = document.getElementById('topic-title');
    const commentForm = document.getElementById('comment-form');
    const commentList = document.getElementById('comment-list');

    const programsData = {
        video: {
            title: "ตัดต่อวิดีโอ",
            programs: [
                { 
                    name: "Adobe Premiere Pro", 
                    desc: "ข้อดี: ฟีเจอร์ครบถ้วน, เชื่อมต่อกับโปรแกรมอื่นได้ดี<br>ข้อเสีย: ราคาแพง, ใช้ทรัพยากรเครื่องสูง",
                    logoUrl: "images/premiere_pro.png" // **เปลี่ยนเป็น URL รูปภาพจริงของคุณ**
                },
                { 
                    name: "DaVinci Resolve", 
                    desc: "ข้อดี: เวอร์ชั่นฟรีฟีเจอร์ครบ, ระบบ Color Grading ดีที่สุด<br>ข้อเสีย: เรียนรู้ยาก, ใช้ทรัพยากรเครื่องสูงมาก",
                    logoUrl: "images/davinci_resolve.png" // **เปลี่ยนเป็น URL รูปภาพจริงของคุณ**
                },
            ]
        },
        photo: {
            title: "ตัดต่อรูป",
            programs: [
                { 
                    name: "Adobe Photoshop", 
                    desc: "ข้อดี: เครื่องมือครบ, เป็นมาตรฐานอุตสาหกรรม<br>ข้อเสีย: ราคาแพง, ซับซ้อน",
                    logoUrl: "images/photoshop.png" // **เปลี่ยนเป็น URL รูปภาพจริงของคุณ**
                },
                { 
                    name: "GIMP", 
                    desc: "ข้อดี: ฟรี, Open-source<br>ข้อเสีย: อินเทอร์เฟซไม่ทันสมัย, ไม่รองรับไฟล์ PSD",
                    logoUrl: "images/gimp.png" // **เปลี่ยนเป็น URL รูปภาพจริงของคุณ**
                },
            ]
        },
        game: {
            title: "ทำเกม",
            programs: [
                { name: "Unity", desc: "ข้อดี: รองรับหลายแพลตฟอร์ม, ชุมชนใหญ่<br>ข้อเสีย: ค่าใช้จ่ายสูงในบางกรณี, ซับซ้อน", logoUrl: "images/unity.png" },
                { name: "Unreal Engine", desc: "ข้อดี: กราฟิกสวยงาม, ฟีเจอร์ทรงพลัง<br>ข้อเสีย: เหมาะสำหรับเกมขนาดใหญ่, เรียนรู้ยาก", logoUrl: "images/unreal_engine.png" },
            ]
        },
        web: {
            title: "ทำเว็บไซต์",
            programs: [
                { name: "VS Code", desc: "ข้อดี: ฟรี, ปรับแต่งได้สูง, มีส่วนเสริมเยอะ<br>ข้อเสีย: อาจต้องตั้งค่าเยอะ", logoUrl: "images/vscode.png" },
                { name: "Figma", desc: "ข้อดี: ใช้งานร่วมกันได้ดี, ออกแบบ UI/UX ได้ง่าย<br>ข้อเสีย: เน้นการออกแบบ ไม่ใช่การเขียนโค้ด", logoUrl: "images/figma.png" },
            ]
        },
        '3d': {
            title: "ทำ 3D",
            programs: [
                { name: "Blender", desc: "ข้อดี: ฟรี, ฟีเจอร์ครบทั้ง Modeling, Sculpting, Animation<br>ข้อเสีย: อินเทอร์เฟซซับซ้อน", logoUrl: "images/blender.png" },
                { name: "Autodesk Maya", desc: "ข้อดี: เป็นมาตรฐานในวงการภาพยนตร์และแอนิเมชัน<br>ข้อเสีย: ราคาแพงมาก", logoUrl: "images/maya.png" },
            ]
        },
        logo: {
            title: "ทำโลโก้",
            programs: [
                { name: "Adobe Illustrator", desc: "ข้อดี: สร้างไฟล์ Vector, เครื่องมือครบ<br>ข้อเสีย: มีค่าใช้จ่าย, เรียนรู้ยาก", logoUrl: "images/illustrator.png" },
                { name: "Canva", desc: "ข้อดี: ใช้งานง่าย, มี Template ให้เลือกเยอะ<br>ข้อเสีย: จำกัดการปรับแต่ง, เหมาะสำหรับมือใหม่", logoUrl: "images/canva.png" },
            ]
        }
    };
    
    const topicsData = {
        video: "พูดคุยเรื่องตัดต่อวิดีโอ",
        photo: "พูดคุยเรื่องตัดต่อรูป",
        game: "พูดคุยเรื่องทำเกม",
        web: "พูดคุยเรื่องทำเว็บไซต์",
        '3d': "พูดคุยเรื่องทำ 3D",
        logo: "พูดคุยเรื่องทำโลโก้"
    };

    const renderPrograms = (category) => {
        if (category && programsData[category]) {
            const data = programsData[category];
            // ตรวจสอบว่าเป็นหน้า category.html หรือไม่
            if (document.getElementById('category-title')) {
                document.getElementById('category-title').textContent = data.title;
            }
            // ถ้าเป็นหน้า topic.html ให้แสดงหัวข้อตาม category
            if (document.getElementById('topic-title')) {
                document.getElementById('topic-title').textContent = topicsData[category] || 'ไม่พบหัวข้อ';
            }

            if (programContainer) {
                programContainer.innerHTML = '';
                data.programs.forEach(program => {
                    const programCard = document.createElement('div');
                    programCard.className = 'program-card';
                    programCard.innerHTML = `
                        <div class="program-header">
                            <img src="${program.logoUrl}" alt="${program.name} Logo" class="program-logo">
                            <div class="program-info">
                                <h2>${program.name}</h2>
                            </div>
                        </div>
                        <div class="program-content">
                            <p>${program.desc}</p>
                        </div>
                    `;
                    programContainer.appendChild(programCard);
                });
            }
        } else {
            if (document.getElementById('category-title')) {
                document.getElementById('category-title').textContent = "ไม่พบหมวดหมู่";
            }
            if (programContainer) {
                programContainer.innerHTML = '<p>ไม่พบข้อมูลโปรแกรมสำหรับหมวดหมู่นี้</p>';
            }
        }
    };

    // ... (ส่วนโค้ดด้านล่างของ script.js เช่น saveComment, fetchComments, event listeners) ...

    const saveComment = (category, comment, parentId = null) => {
        const storedUsername = localStorage.getItem('currentUser');
        if (!storedUsername) {
            alert('กรุณาเข้าสู่ระบบก่อนแสดงความคิดเห็น');
            return;
        }

        const comments = JSON.parse(localStorage.getItem('comments')) || [];
        const newComment = {
            id: Date.now(),
            category: category,
            username: storedUsername,
            comment: comment,
            timestamp: new Date().toISOString(),
            parentId: parentId,
            replies: []
        };
        
        if (parentId) {
            const parentComment = findCommentById(comments, parentId);
            if (parentComment) {
                parentComment.replies.push(newComment);
            }
        } else {
            comments.push(newComment);
        }
        
        localStorage.setItem('comments', JSON.stringify(comments));
        return newComment;
    };

    const findCommentById = (comments, id) => {
        for (const comment of comments) {
            if (comment.id == id) {
                return comment;
            }
            if (comment.replies && comment.replies.length > 0) {
                const foundReply = findCommentById(comment.replies, id);
                if (foundReply) return foundReply;
            }
        }
        return null;
    };

    const renderComment = (comment, parentElement) => {
        const commentDiv = document.createElement('div');
        commentDiv.className = 'comment-item';
        commentDiv.innerHTML = `
            <p class="comment-author"><strong>${comment.username}</strong></p>
            <p class="comment-text">${comment.comment}</p>
            <div class="comment-actions">
                <button class="reply-btn" data-comment-id="${comment.id}">ตอบกลับ</button>
            </div>
            <div id="reply-form-${comment.id}" class="reply-form">
                <form class="reply-form-content">
                    <textarea placeholder="ตอบกลับ..." rows="2" required></textarea>
                    <button type="submit" class="btn btn-submit-comment" style="padding: 8px 15px; font-size: 0.9rem;">ส่ง</button>
                </form>
            </div>
        `;
        parentElement.appendChild(commentDiv);

        if (comment.replies && comment.replies.length > 0) {
            const repliesList = document.createElement('div');
            repliesList.className = 'replies-list';
            comment.replies.forEach(reply => renderComment(reply, repliesList));
            commentDiv.appendChild(repliesList);
        }
    };

    const fetchComments = (category) => {
        const comments = JSON.parse(localStorage.getItem('comments')) || [];
        const filteredComments = comments.filter(c => c.category === category && c.parentId === null);
        if (commentList) {
            commentList.innerHTML = '';
            filteredComments.forEach(comment => renderComment(comment, commentList));
        }
    };

    // --- Event Listeners for Comments and Replies ---
    if (window.location.pathname.endsWith('topic.html')) {
        const urlParams = new URLSearchParams(window.location.search);
        const categoryKey = urlParams.get('cat');

        if (topicTitle) {
            topicTitle.textContent = topicsData[categoryKey] || 'ไม่พบหัวข้อ';
        }

        fetchComments(categoryKey);

        if (commentForm) {
            commentForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const commentText = document.getElementById('comment-text').value;
                if (commentText.trim() !== '' && categoryKey) {
                    saveComment(categoryKey, commentText);
                    document.getElementById('comment-text').value = '';
                    fetchComments(categoryKey);
                }
            });
        }

        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('reply-btn')) {
                const commentId = e.target.getAttribute('data-comment-id');
                const replyForm = document.getElementById(`reply-form-${commentId}`);
                replyForm.style.display = 'block';
            }
        });

        document.addEventListener('submit', (e) => {
            if (e.target.classList.contains('reply-form-content')) {
                e.preventDefault();
                const parentForm = e.target.closest('.reply-form');
                const parentId = parentForm.id.split('-')[2];
                const replyText = e.target.querySelector('textarea').value;
                const urlParams = new URLSearchParams(window.location.search);
                const categoryKey = urlParams.get('cat');
                
                if (replyText.trim() !== '' && categoryKey) {
                    saveComment(categoryKey, replyText, parentId);
                    e.target.reset();
                    parentForm.style.display = 'none';
                    fetchComments(categoryKey);
                }
            }
        });
    }

    // --- Check if on category page
    if (window.location.pathname.endsWith('category.html')) {
        const urlParams = new URLSearchParams(window.location.search);
        const categoryKey = urlParams.get('cat');
        renderPrograms(categoryKey);
    }
});