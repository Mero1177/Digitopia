

        // حالة تسجيل الدخول (محاكاة)
        let isLoggedIn = false;
        let currentUsername = "مستخدم جديد";
        let userReports = JSON.parse(localStorage.getItem('userReports')) || [];
        let map = null;
        let mapMarker = null;

        // عناصر واجهة المستخدم
        const loginBtn = document.getElementById('loginBtn');
        const registerBtn = document.getElementById('registerBtn');
        const authContainer = document.getElementById('authContainer');
        const closeAuth = document.getElementById('closeAuth');
        const authSwitch = document.getElementById('authSwitch');
        const authAction = document.getElementById('authAction');
        const authTitle = document.getElementById('authTitle');
        const nidField = document.getElementById('nidField');
        const usernameField = document.getElementById('usernameField');
        const phoneField = document.getElementById('phoneField');
        const confirmPasswordField = document.getElementById('confirmPasswordField');
        const userInfo = document.getElementById('userInfo');
        const usernameDisplay = document.getElementById('usernameDisplay');
        const logoutBtn = document.getElementById('logoutBtn');
        const heroReportBtn = document.getElementById('heroReportBtn');
        const pageReportBtn = document.getElementById('pageReportBtn');
        const reportContainer = document.getElementById('reportContainer');
        const closeReport = document.getElementById('closeReport');
        const cancelReport = document.getElementById('cancelReport');
        const submitReport = document.getElementById('submitReport');
        const fileUpload = document.getElementById('fileUpload');
        const fileInput = document.getElementById('fileInput');
        const filePreview = document.getElementById('filePreview');
        const reportTypes = document.querySelectorAll('.report-type');
        const chatbotToggle = document.getElementById('chatbotToggle');
        const chatbotWindow = document.getElementById('chatbotWindow');
        const closeChatbot = document.getElementById('closeChatbot');
        const chatbotMessages = document.getElementById('chatbotMessages');
        const chatbotInput = document.getElementById('chatbotInput');
        const sendMessage = document.getElementById('sendMessage');
        const navLinks = document.querySelectorAll('.nav-link');
        const pages = document.querySelectorAll('.page');
        const homeLink = document.getElementById('homeLink');
        const accessibilityBtn = document.getElementById('accessibilityBtn');
        const accessibilityPanel = document.getElementById('accessibilityPanel');
        const fontSizeSelect = document.getElementById('fontSize');
        const highContrastToggle = document.getElementById('highContrastToggle');
        const textToSpeechToggle = document.getElementById('textToSpeechToggle');
        const navToggle = document.getElementById('navToggle');
        const navMenu = document.getElementById('navMenu');
        const securityCheckBtn = document.getElementById('securityCheckBtn');
        const securityCheckInput = document.getElementById('securityCheckInput');
        const securityCheckResult = document.getElementById('securityCheckResult');
        const pageSecurityCheckBtn = document.getElementById('pageSecurityCheckBtn');
        const pageSecurityCheckInput = document.getElementById('pageSecurityCheckInput');
        const pageSecurityCheckResult = document.getElementById('pageSecurityCheckResult');
        const notificationBell = document.getElementById('notificationBell');
        const notificationDropdown = document.getElementById('notificationDropdown');
        const detectLocation = document.getElementById('detectLocation');
        const mapContainer = document.getElementById('map');
        const reportsList = document.getElementById('reportsList');
        const trackingReportsList = document.getElementById('trackingReportsList');
        const passwordStrengthContainer = document.getElementById('passwordStrengthContainer');
        const passwordStrengthMeter = document.getElementById('passwordStrengthMeter');
        const passwordFeedback = document.getElementById('passwordFeedback');
        const togglePassword = document.getElementById('togglePassword');
        const toggleConfirmPassword = document.getElementById('toggleConfirmPassword');
        const confirmPasswordInput = document.getElementById('confirmPassword');
        const chatVoiceRecord = document.getElementById('chatVoiceRecord');
        const chatAttachment = document.getElementById('chatAttachment');
        const liveStreamContainer = document.getElementById('liveStreamContainer');
        const liveStreamVideo = document.getElementById('liveStreamVideo');
        const stopLiveStream = document.getElementById('stopLiveStream');
        const cancelLiveStream = document.getElementById('cancelLiveStream');
        const languageSelect = document.getElementById('languageSelect');
        const tourLauncher = document.getElementById('tourLauncher');
        const tourContainer = document.getElementById('tourContainer');
        const tourSkip = document.getElementById('tourSkip');
        const tourPrev = document.getElementById('tourPrev');
        const tourNext = document.getElementById('tourNext');
        const tourFinish = document.getElementById('tourFinish');
        const tourTitle = document.getElementById('tourTitle');
        const tourDescription = document.getElementById('tourDescription');
        
        // عناصر التحقق من الصحة
        const emailInput = document.getElementById('email');
        const emailError = document.getElementById('emailError');
        const passwordInput = document.getElementById('password');
        const passwordError = document.getElementById('passwordError');
        const confirmPasswordError = document.getElementById('confirmPasswordError');
        const phoneInput = document.getElementById('phone');
        const phoneError = document.getElementById('phoneError');
        const nidInput = document.getElementById('nid');
        const nidError = document.getElementById('nidError');
        const usernameInput = document.getElementById('username');
        const usernameError = document.getElementById('usernameError');
        
        let isLoginMode = true;
        let uploadedFiles = [];
        let currentPage = 'home';
        let mediaStream = null;
        let speechSynthesis = null;
        let currentLanguage = 'ar';
        let currentTourStep = 0;
        let tourHighlight = null;
    
        // خطوات الجولة التعرفية
        const tourSteps = [

            {
                
                title: "مرحباً بك في منصة أبطال الوعي",
                description: "منصة مجانية متكاملة باللغة العربية مترجمة بعدة لغات لمكافحة التنمر والتحرش والاستغلال والابتزاز الالكتروني بكافة أشكالهم. سنأخذك في جولة سريعة لتتعرف على أهم الميزات.",
                element: "",
                position: "center"
            },
            {
                title: "الإبلاغ عن الحالات",
                description: "من هنا يمكنك الإبلاغ عن أي حالة تنمر أو تحرش أو استغلال بشكل آمن وسري.",
                element: "#heroReportBtn",
                position: "top"
            },
            {
                title: "التواصل مع الإستشاري المتخصص",
                description: "تواصل مع مستشار متخصص للحصول على الدعم النفسي والنصائح اللازمة ويوجد فديوهات توعية ",
                element: ".btn-consultant",
                position: "top"
            },
            {
                title: "أرقام الطوارئ",
                description: "توفر المنصة أهم أرقام الطوارئ للاتصال المباشر في الحالات الحرجة.",
                element: ".emergency-numbers",
                position: "top"
            },
            {
                title: "فحص الروابط والملفات",
                description: "يمكنك فحص أي رابط أو ملف للتأكد من أنه آمن قبل مشاركته أو فتحه.",
                element: ".security-check",
                position: "top"
            },
            {
                title: "خيارات الوصول",
                description: " يوجد خاصية لذوي الهمم لمساعدتهم في استعمال المنصة نسعى لجعل منصتنا متاحة لل الجميع بغض النظر عن القدرات المختلفة.",
                element: "#accessibilityBtn",
                position: "top"
            },
            {
                title: "مساعد افتراضي", 
                description: "مساعدنا الافتراضي متاح على مدار الساعة للإجابة على استفساراتك.",
                element: ".chatbot-container",
                position: "left"
            }

            
        ];
        
        // تحديث واجهة المستخدم بناءً على حالة التسجيل
        function updateAuthUI() {
            if (isLoggedIn) {
                loginBtn.style.display = 'none';
                registerBtn.style.display = 'none';
                userInfo.style.display = 'flex';
                usernameDisplay.textContent = 'مرحباً، ' + currentUsername;
                loadUserReports();
            } else {
                loginBtn.style.display = 'block';
                registerBtn.style.display = 'block';
                userInfo.style.display = 'none';
                // مسح البلاغات عند تسجيل الخروج
                reportsList.innerHTML = '<div class="report-item"><p>لا توجد بلاغات سابقة</p></div>';
                trackingReportsList.innerHTML = '<div class="report-item"><p>لا توجد بلاغات سابقة</p></div>';
            }
        }
        
        // تحميل البلاغات الخاصة بالمستخدم
        function loadUserReports() {
            reportsList.innerHTML = '';
            trackingReportsList.innerHTML = '';
            
            if (userReports.length === 0) {
                reportsList.innerHTML = '<div class="report-item"><p>لا توجد بلاغات سابقة</p></div>';
                trackingReportsList.innerHTML = '<div class="report-item"><p>لا توجد بلاغات سابقة</p></div>';
                return;
            }
            
            userReports.forEach((report, index) => {
                const statusClass = getStatusClass(report.status);
                const statusText = getStatusText(report.status);
                
                const reportItem = document.createElement('div');
                reportItem.classList.add('report-item');
                reportItem.innerHTML = `
                    <span class="report-status ${statusClass}">${statusText}</span>
                    <h4>${report.type} - ${report.date}</h4>
                    <p>${report.details.substring(0, 100)}...</p>
                    <p><strong>المكان:</strong> ${report.location}</p>
                    <button class="btn btn-outline view-report-btn" data-index="${index}">عرض التفاصيل</button>
                `;
                
                reportsList.appendChild(reportItem.cloneNode(true));
                trackingReportsList.appendChild(reportItem);
            });
            
            // إضافة مستمعين للأزرار
            document.querySelectorAll('.view-report-btn').forEach(btn => {
                btn.addEventListener('click', function() {
                    const index = this.getAttribute('data-index');
                    viewReportDetails(index);
                });
            });
        }
        
        function getStatusClass(status) {
            switch(status) {
                case 'pending': return 'status-pending';
                case 'in-progress': return 'status-in-progress';
                case 'resolved': return 'status-resolved';
                default: return 'status-pending';
            }
        }
        
        function getStatusText(status) {
            switch(status) {
                case 'pending': return 'قيد المراجعة';
                case 'in-progress': return 'قيد المعالجة';
                case 'resolved': return 'تم الحل';
                default: return 'قيد المراجعة';
            }
        }
        
        function viewReportDetails(index) {
            const report = userReports[index];
            alert(`تفاصيل البلاغ:\nالنوع: ${report.type}\nالتاريخ: ${report.date}\nالحالة: ${getStatusText(report.status)}\nالمكان: ${report.location}\nالتفاصيل: ${report.details}`);
        }
        
        // التحقق من صحة البريد الإلكتروني
        function validateEmail(email) {
            const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return re.test(String(email).toLowerCase());
        }
        
        // التحقق من صحة الرقم القومي
        function validateNID(nid) {
            const re = /^[0-9]{14}$/;
            return re.test(String(nid));
        }
        
        // التحقق من صحة رقم الهاتف
        function validatePhone(phone) {
            const re = /^01[0-2,5]{1}[0-9]{8}$/;
            return re.test(String(phone));
        }
        
        // التحقق من قوة كلمة المرور
        function checkPasswordStrength(password) {
            let strength = 0;
            let feedback = '';
            
            if (password.length >= 8) strength++;
            if (/[A-Z]/.test(password)) strength++;
            if (/[0-9]/.test(password)) strength++;
            if (/[^A-Za-z0-9]/.test(password)) strength++;
            
            switch(strength) {
                case 0:
                case 1:
                    return { strength: 'weak', feedback: 'كلمة مرور ضعيفة' };
                case 2:
                case 3:
                    return { strength: 'medium', feedback: 'كلمة مرور متوسطة' };
                case 4:
                    return { strength: 'strong', feedback: 'كلمة مرور قوية' };
                default:
                    return { strength: 'weak', feedback: 'كلمة مرور ضعيفة' };
            }
        }
        
        // التحقق من صحة كلمة المرور
        function validatePassword(password) {
            return password.length >= 8;
        }
         
        // التحقق من صحة اسم المستخدم
        function validateUsername(username) {
            return username.length >= 3;
        }
        
        // محاكاة تسجيل الدخول
        function simulateLogin() {
            isLoggedIn = true;
            updateAuthUI();
            authContainer.style.display = 'none';
            showNotification('تم تسجيل الدخول بنجاح!', 'success');
        }
        
        // محاكاة تسجيل الخروج
        function simulateLogout() {
            isLoggedIn = false;
            // مسح بيانات المستخدم من localStorage
            localStorage.removeItem('userReports');
            userReports = [];
            updateAuthUI();
            showNotification('تم تسجيل الخروج بنجاح!', 'info');
        }
        
        // تغيير الصفحة
        function changePage(pageId) {
            // إخفاء جميع الصفحات
            pages.forEach(page => {
                page.classList.remove('active');
            });
            
            // إلغاء تنشيط جميع روابط التنقل
            navLinks.forEach(link => {
                link.classList.remove('active');
            });
            
            // إظهار الصفحة المطلوبة
            document.getElementById(pageId).classList.add('active');
            
            // تفعيل رابط التنقل المناسب
            const activeLink = document.querySelector(`.nav-link[data-page="${pageId}"]`);
            if (activeLink) {
                activeLink.classList.add('active');
            }
            
            // تحديث الصفحة الحالية
            currentPage = pageId;
            
            // إغلاق القائمة المتحركة إذا كانت مفتوحة
            navMenu.classList.remove('active');
        }
        
        // فحص الروابط والملفات (محاكاة)
        function checkSecurity(input) {
            return new Promise((resolve) => {
                // محاكاة عملية الفحص
                setTimeout(() => {
                    const random = Math.random();
                    if (random < 0.7) {
                        resolve({ safe: true, message: "✓ الرابط/الملف آمن ولا يحتوي على تهديدات" });
                    } else if (random < 0.9) {
                        resolve({ safe: false, message: "⚠️ تحذير: هذا الرابط/الملف قد يحتوي على محتوى مشبوه" });
                    } else {
                        resolve({ safe: false, message: "✗ خطر: تم اكتشاف تهديد محتمل في هذا الرابط/الملف" });
                    }
                }, 2000);
            });
        }
        
        // إظهار الإشعارات
        function showNotification(message, type = 'info') {
            const notificationItem = document.createElement('div');
            notificationItem.classList.add('notification-item');
            
            let icon = 'fas fa-info-circle';
            if (type === 'success') icon = 'fas fa-check-circle';
            if (type === 'error') icon = 'fas fa-exclamation-circle';
            
            notificationItem.innerHTML = `
                <i class="${icon}"></i>
                <span>${message}</span>
            `;
            
            notificationDropdown.appendChild(notificationItem);
            
            // إظهار عدد الإشعارات
            // const notificationCount = document.querySelector('.notification-count');
            // notificationCount.textContent = parseInt(notificationCount.textContent) + 1;
            
            // إخفاء الإشعار تلقائياً بعد 5 ثوان
        //     setTimeout(() => {
        //         notificationItem.remove();
        //         notificationCount.textContent = parseInt(notificationCount.textContent) - 1;
        //     }, 5000);
        }
        
        // تحديد الموقع
        function getCurrentLocation() {
            if (navigator.geolocation) {
                showNotification('جاري تحديد موقعك...', 'info');
                
                navigator.geolocation.getCurrentPosition(
                    (position) => {
                        const lat = position.coords.latitude;
                        const lng = position.coords.longitude;
                        
                        // عرض الخريطة إذا لم تكن معروضة
                        mapContainer.style.display = 'block';
                        
                        // تهيئة الخريطة إذا لم تكن مهيأة
                        if (!map) {
                            map = L.map('map').setView([lat, lng], 15);
                            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                                attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                            }).addTo(map);
                        } else {
                            map.setView([lat, lng], 15);
                        }
                        
                        // إضافة أو تحديث
                        if (mapMarker) {
                            map.setView([lat, lng], 15);
                            mapMarker.setLatLng([lat, lng]);
                        } else {
                            mapMarker = L.marker([lat, lng]).addTo(map);
                        }
                        
                        // الحصول على اسم الموقع
                        fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`)
                            .then(response => response.json())
                            .then(data => {
                                const locationName = data.display_name;
                                document.getElementById('reportLocation').value = locationName;
                                showNotification('تم تحديد موقعك بنجاح', 'success');
                            })
                            .catch(error => {
                                document.getElementById('reportLocation').value = `خط العرض: ${lat}, خط الطول: ${lng}`;
                                showNotification('تم تحديد الموقع لكن تعذر الحصول على اسم المكان', 'info');
                            });
                    },
                    (error) => {
                        showNotification('تعذر تحديد موقعك. يرجى إدخاله يدوياً.', 'error');
                    }
                );
            } else {
                showNotification('متصفحك لا يدعم خاصية تحديد الموقع', 'error');
            }
        }
        
        // تفعيل القارئ الصوتي
        function initTextToSpeech() {
            if ('speechSynthesis' in window) {
                speechSynthesis = window.speechSynthesis;
                
                // الحصول على الأصوات المتاحة باللغة العربية
                const voices = speechSynthesis.getVoices();
                let arabicVoice = voices.find(voice => voice.lang.includes('ar'));
                
                if (!arabicVoice) {
                    showNotification('لم يتم العثور على صوت عربي. سيتم استخدام الصوت الافتراضي.', 'info');
                    arabicVoice = voices[0];
                }
                
                return arabicVoice;
            } else {
                showNotification('متصفحك لا يدعم خاصية القارئ الصوتي', 'error');
                return null;
            }
        }
        
        // قراءة النص صوتياً
        function speakText(text) {
            if (!speechSynthesis) {
                const voice = initTextToSpeech();
                if (!voice) return;
            }
            
            // إيقاف أي كلام جاري
            speechSynthesis.cancel();
            
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.voice = initTextToSpeech();
            utterance.lang = 'ar-SA';
            utterance.rate = 0.9;
            utterance.pitch = 1;
            utterance.volume = 1;
            
            speechSynthesis.speak(utterance);
        }
        
        // بدء البث المباشر (محاكاة)
        function startLiveStream() {
            if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
                navigator.mediaDevices.getUserMedia({ video: true, audio: true })
                    .then(function(stream) {
                        mediaStream = stream;
                        liveStreamVideo.srcObject = stream;
                        liveStreamContainer.style.display = 'flex';
                        
                        showNotification('تم بدء البث المباشر بنجاح', 'success');
                    })
                    .catch(function(error) {
                        showNotification('تعذر الوصول إلى الكاميرا/الميكروفون: ' + error.message, 'error');
                    });
            } else {
                showNotification('متصفحك لا يدعم خاصية البث المباشر', 'error');
            }
        }
        
        // إيقاف البث المباشر
        function stopLiveStreaming() {
            if (mediaStream) {
                mediaStream.getTracks().forEach(track => track.stop());
                mediaStream = null;
            }
            liveStreamVideo.srcObject = null;
            liveStreamContainer.style.display = 'none';
            
            showNotification('تم إيقاف البث المباشر', 'info');
        }
        
        // تغيير اللغة
        function changeLanguage(lang) {
            currentLanguage = lang;
            
            // هنا يمكنك إضافة الترجمة الفعلية للعناصر
            // هذا مثال مبسط للتوضيح فقط
            if (lang === 'ar') {
                document.documentElement.dir = 'rtl';
                document.documentElement.lang = 'ar';
                // ترجمة النصوص العربية
            } else if (lang === 'en') {
                document.documentElement.dir = 'ltr';
                document.documentElement.lang = 'en';
                // ترجمة النصوص الإنجليزية
            } else if (lang === 'fr') {
                document.documentElement.dir = 'ltr';
                document.documentElement.lang = 'fr';
                // ترجمة النصوص الفرنسية
            }
            // وهكذا للغات الأخرى
            
            showNotification(`تم تغيير اللغة إلى ${languageSelect.options[languageSelect.selectedIndex].text}`, 'success');
        }
        
        // بدء الجولة التعرفية
        function startTour() {
            currentTourStep = 0;
            tourContainer.style.display = 'flex';
            showTourStep(currentTourStep);
            
            // إخفاء الشات بوت أثناء الجولة
            chatbotWindow.style.display = 'none';
        }
        
        // عرض خطوة في الجولة
        function showTourStep(stepIndex) {
            const step = tourSteps[stepIndex];
            
            // تحديث النص
            tourTitle.textContent = step.title;
            tourDescription.textContent = step.description;
            
            // تحديث تقدم الجولة
            const progressBar = document.querySelector('.tour-progress-bar');
            const progressSteps = document.querySelector('.tour-progress-steps');
            
            progressBar.style.width = `${(stepIndex / (tourSteps.length - 1)) * 100}%`;
            
            // إنشاء خطوات التقدم
            progressSteps.innerHTML = '';
            for (let i = 0; i < tourSteps.length; i++) {
                const stepDot = document.createElement('span');
                if (i <= stepIndex) {
                    stepDot.classList.add('active');
                }
                progressSteps.appendChild(stepDot);
            }
            
            // إدارة ظهور أزرار التنقل
            tourPrev.style.display = stepIndex === 0 ? 'none' : 'block';
            tourNext.style.display = stepIndex === tourSteps.length - 1 ? 'none' : 'block';
            tourFinish.style.display = stepIndex === tourSteps.length - 1 ? 'block' : 'none';
            
            // إضافة التأثير البصري على العنصر المحدد
            if (step.element && document.querySelector(step.element)) {
                const element = document.querySelector(step.element);
                const rect = element.getBoundingClientRect();
                
                // إزالة التأثير السابق إذا كان موجوداً
                if (tourHighlight) {
                    document.body.removeChild(tourHighlight);
                }
                
                // إنشاء تأثير تسليط الضوء
                tourHighlight = document.createElement('div');
                tourHighlight.classList.add('tour-highlight');
                tourHighlight.style.width = `${rect.width + 20}px`;
                tourHighlight.style.height = `${rect.height + 20}px`;
                tourHighlight.style.top = `${rect.top - 10 + window.scrollY}px`;
                tourHighlight.style.left = `${rect.left - 10}px`;
                
                document.body.appendChild(tourHighlight);
                
                // تمرير إلى العنصر إذا لزم الأمر
                if (step.position !== "center") {
                    element.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            } else if (tourHighlight) {
                // إزالة التأثير إذا لم يكن هناك عنظر مستهدف
                document.body.removeChild(tourHighlight);
                tourHighlight = null;
            }
        }
        
        // التقدم إلى الخطوة التالية في الجولة
        function nextTourStep() {
            if (currentTourStep < tourSteps.length - 1) {
                currentTourStep++;
                showTourStep(currentTourStep);
            }
        }
        
        // العودة إلى الخطوة السابقة في الجولة
        function prevTourStep() {
            if (currentTourStep > 0) {
                currentTourStep--;
                showTourStep(currentTourStep);
            }
        }
        
        // إنهاء الجولة
        function finishTour() {
            tourContainer.style.display = 'none';
            
            // إزالة تأثير التسليط
            if (tourHighlight) {
                document.body.removeChild(tourHighlight);
                tourHighlight = null;
            }
            
            // عرض الشات بوت مرة أخرى
            chatbotWindow.style.display = 'none';
            
            // عرض رسالة ترحيب
            showNotification('تهانينا! لقد اكتملت الجولة التعرفية. يمكنك الآن استكشاف المنصة بكامل ميزاتها.', 'success');
            
            // حفظ في localStorage أن المستخدم قد أكمل الجولة
            localStorage.setItem('tourCompleted', 'true');
        }
        
        // دالة لفتح الفيديو في نافذة جديدة
        function openVideo(url) {
            window.open(url, '_blank');
        }
        
        // إرسال رسالة في الشات بوت
        function sendChatMessage() {
            const message = chatbotInput.value.trim();
            if (message) {
                addMessageToChat(message, 'user');
                chatbotInput.value = '';
                
                // إظهار مؤشر الكتابة
                const typingIndicator = document.createElement('div');
                typingIndicator.classList.add('chatbot-typing');
                typingIndicator.innerHTML = '<span></span><span></span><span></span>';
                chatbotMessages.appendChild(typingIndicator);
                chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
                
                // محاكاة رد المساعد
                setTimeout(() => {
                    chatbotMessages.removeChild(typingIndicator);
                    
                    let response = "";
                    let options = [];
                    
                    if (message.includes('بلاغ') || message.includes('إبلاغ') || message.includes('أبلغ')) {
                        response = "للتقديم على بلاغ، يرجى تسجيل الدخول أولاً ثم النقر على زر 'الإبلاغ عن حالة' في الأعلى أو في الصفحة الرئيسية. هل تريد المساعدة في شيء آخر؟";
                        options = ['كيف أقدم بلاغ؟', 'أرقام الطوارئ', 'الدعم النفسي'];
                    } else if (message.includes('تنمر') || message.includes('تحرش') || message.includes('ابتزاز')) {
                        response = "أنا آسف لسماع أنك تواجه هذه المشكلة. يمكنني مساعدتك في تقديم بلاغ رسمي أو توجيهك إلى الجهات المختصة. هل تريد البدء في عملية الإبلاغ؟";
                        options = ['كيف أقدم بلاغ؟', 'أرقام الطوارئ', 'الدعم النفسي'];
                    } else if (message.includes('مساعدة') || message.includes('مساعده') || message.includes('مساعدة')) {
                        response = "يمكنني مساعدتك في: الإبلاغ عن حالات التنمر والتحرش، تقديم معلومات عن الجهات الداعمة، الإجابة على استفساراتك. ما هي المساعدة التي تحتاجها بالتحديد؟";
                        options = ['كيف أقدم بلاغ؟', 'أرقام الطوارئ', 'الدعم النفسي'];
                    } else if (message.includes('رقم') || message.includes('هاتف') || message.includes('اتصال')) {
                        response = "يمكنك الاتصال بأرقام الطوارئ الظاهرة على الموقع: الشرطة (122)، الإسعاف (123)، المركز القومي للطفولة (16000)، خط مساعدة مكافحة التنمر (16528).";
                        options = ['أرقام الطوارئ', 'كيف أقدم بلاغ؟', 'الدعم النفسي'];
                    } else if (message.includes('دعم') || message.includes('نفسي') || message.includes('الإستشاري المتخصص')) {
                        response = "نوفر خدمات الدعم النفسي من خلال مستشارين متخصصين على مدار الساعة. يمكنك طلب التحدث مع مستشار بالنقر على زر 'التحدث مع الإستشاري المتخصص' في الصفحة الرئيسية.";
                        options = ['الدعم النفسي', 'كيف أقدم بلاغ؟', 'أرقام الطوارئ'];
                    } else if (message.includes('بث') || message.includes('مباشر')) {
                        response = "خاصية البث المباشر متاحة للبلاغات العاجلة فقط. عند تقديم بلاغ عاجل، سيتم تفعيل البث المباشر تلقائياً لتوثيق الواقعة في الوقت الفعلي.";
                        options = ['كيف أقدم بلاغ؟', 'أرقام الطوارئ', 'الدعم النفسي'];
                    } else {
                        response = "أنا هنا لمساعدتك في أي استفسار يتعلق بالتنمر أو التحرش. يمكنني مساعدتك في تقديم بلاغ، أو إرشادك إلى جهات الدعم، أو الإجابة على أسئلتك. كيف يمكنني مساعدتك؟";
                        options = ['كيف أقدم بلاغ؟', 'أرقام الطوارئ', 'الدعم النفسي'];
                    }
                    
                    addMessageToChat(response, 'bot', options);
                }, 1500);
            }
        }
        
        // إضافة خيارات إلى رسالة البوت
        function addOptionsToChat(options) {
            const optionsContainer = document.createElement('div');
            optionsContainer.classList.add('chatbot-options');
            
            options.forEach(option => {
                const button = document.createElement('button');
                button.classList.add('chatbot-option');
                button.textContent = option;
                button.setAttribute('data-option', option);
                button.addEventListener('click', () => {
                    addMessageToChat(option, 'user');
                    
                    // محاكاة رد البوت على الخيار
                    setTimeout(() => {
                        let response = "";
                        if (option === 'كيف أقدم بلاغ؟') {
                            response = "للتقديم على بلاغ، يرجى تسجيل الدخول أولاً ثم النقر على زر 'الإبلاغ عن حالة' في الأعلى أو في الصفحة الرئيسية. ستجد هناك نموذجاً مفصلاً لتعبئة البيانات المطلوبة.";
                        } else if (option === 'أرقام الطوارئ') {
                            response = "أرقام الطوارئ الهامة: الشرطة (122)، الإسعاف (123)، المركز القومي للطفولة (16000)، خط مساعدة مكافحة التنمر (16528). لا تتردد في الاتصال بهم في الحالات الطارئة.";
                        } else if (option === 'الدعم النفسي') {
                            response = "نوفر خدمات الدعم النفسي من خلال مستشارين متخصصين على مدار الساعة. يمكنك طلب التحدث مع مستشار بالنقر على زر 'التحدث مع الإستشاري المتخصص' في الصفحة الرئيسية.";
                        }
                        
                        addMessageToChat(response, 'bot', ['كيف أقدم بلاغ؟', 'أرقام الطوارئ', 'الدعم النفسي']);
                    }, 500);
                });
                
                optionsContainer.appendChild(button);
            });
            
            return optionsContainer;
        }
        
        function addMessageToChat(message, sender, options = [], image = null, audio = null) {
            const messageElement = document.createElement('div');
            messageElement.classList.add('message');
            messageElement.classList.add(sender === 'user' ? 'user-message' : 'bot-message');
            
            if (image) {
                const imgElement = document.createElement('img');
                imgElement.src = image;
                imgElement.style.maxWidth = '100%';
                imgElement.style.borderRadius = '10px';
                imgElement.style.marginBottom = '10px';
                messageElement.appendChild(imgElement);
            }
            
            if (audio) {
                const audioElement = document.createElement('audio');
                audioElement.controls = true;
                audioElement.src = audio;
                audioElement.style.width = '100%';
                audioElement.style.marginBottom = '10px';
                messageElement.appendChild(audioElement);
            }
            
            if (message) {
                const messageText = document.createElement('div');
                messageText.textContent = message;
                messageElement.appendChild(messageText);
            }
            
            const messageTime = document.createElement('div');
            messageTime.classList.add('message-time');
            messageTime.textContent = new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' });
            messageElement.appendChild(messageTime);
            
            if (sender === 'bot' && options.length > 0) {
                const optionsContainer = addOptionsToChat(options);
                messageElement.appendChild(optionsContainer);
            }
            
            chatbotMessages.appendChild(messageElement);
            chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
            
            // تفعيل القارئ الصوتي إذا كان مفعلاً
            if (sender === 'bot' && message && textToSpeechToggle.checked) {
                speakText(message);
            }
        }
        
        // إدارة واجهة تسجيل الدخول
        loginBtn.addEventListener('click', () => {
            isLoginMode = true;
            updateAuthMode();
            authContainer.style.display = 'flex';
        });
        
        registerBtn.addEventListener('click', () => {
            isLoginMode = false;
            updateAuthMode();
            authContainer.style.display = 'flex';
        });
        
        closeAuth.addEventListener('click', () => {
            authContainer.style.display = 'none';
        });
        
        authSwitch.addEventListener('click', () => {
            isLoginMode = !isLoginMode;
            updateAuthMode();
        });
        
        authAction.addEventListener('click', () => {
            // التحقق من صحة البيانات
            let isValid = true;
            
            if (!validateEmail(emailInput.value)) {
                emailError.style.display = 'block';
                isValid = false;
            } else {
                emailError.style.display = 'none';
            }
            
            if (!validatePassword(passwordInput.value)) {
                passwordError.style.display = 'block';
                isValid = false;
            } else {
                passwordError.style.display = 'none';
            }
            
            if (!isLoginMode) {
                if (!validateNID(nidInput.value)) {
                    nidError.style.display = 'block';
                    isValid = false;
                } else {
                    nidError.style.display = 'none';
                }
                
                if (!validateUsername(usernameInput.value)) {
                    usernameError.style.display = 'block';
                    isValid = false;
                } else {
                    usernameError.style.display = 'none';
                }
                
                if (!validatePhone(phoneInput.value)) {
                    phoneError.style.display = 'block';
                    isValid = false;
                } else {
                    phoneError.style.display = 'none';
                }
                
                if (passwordInput.value !== confirmPasswordInput.value) {
                    confirmPasswordError.style.display = 'block';
                    isValid = false;
                } else {
                    confirmPasswordError.style.display = 'none';
                }
            }
            
            if (isValid) {
                if (isLoginMode) {
                    simulateLogin();
                } else {
                    // محاكاة إنشاء حساب
                    currentUsername = usernameInput.value;
                    simulateLogin();
                }
            }
        });
        
        logoutBtn.addEventListener('click', () => {
            simulateLogout();
        });
        
        function updateAuthMode() {
            if (isLoginMode) {
                authTitle.textContent = 'تسجيل الدخول';
                authAction.textContent = 'تسجيل الدخول';
                authSwitch.textContent = 'إنشاء حساب';
                nidField.style.display = 'none';
                usernameField.style.display = 'none';
                phoneField.style.display = 'none';
                confirmPasswordField.style.display = 'none';
                passwordStrengthContainer.style.display = 'none';
            } else {
                authTitle.textContent = 'إنشاء حساب جديد';
                authAction.textContent = 'إنشاء حساب';
                authSwitch.textContent = 'تسجيل الدخول';
                nidField.style.display = 'block';
                usernameField.style.display = 'block';
                phoneField.style.display = 'block';
                confirmPasswordField.style.display = 'block';
                passwordStrengthContainer.style.display = 'block';
            }
        }

        // إدارة نموذج الإبلاغ
        heroReportBtn.addEventListener('click', () => {
            if (!isLoggedIn) {
                showNotification('يجب تسجيل الدخول أولاً للإبلاغ عن حالة', 'error');
                authContainer.style.display = 'flex';
                return;
            }
            reportContainer.style.display = 'flex';
        });
        
        pageReportBtn.addEventListener('click', () => {
            reportContainer.style.display = 'flex';
        });
        
        closeReport.addEventListener('click', () => {
            reportContainer.style.display = 'none';
            // إخفاء الخريطة عند إغلاق النموذج
            mapContainer.style.display = 'none';
        });
        
        cancelReport.addEventListener('click', () => {
            reportContainer.style.display = 'none';
            // إخفاء الخريطة عند إلغاء النموذج
            mapContainer.style.display = 'none';
        });
        
        submitReport.addEventListener('click', () => {
            const reportType = document.getElementById('reportType').value;
            const reportDetails = document.getElementById('reportDetails').value;
            const reportLocation = document.getElementById('reportLocation').value;
            const reportDate = document.getElementById('reportDate').value;
            const reportEmergency = document.querySelector('.report-type.active').getAttribute('data-type') === 'emergency';
            
            if (!reportType || !reportDetails || !reportLocation) {
                showNotification('يرجى ملء جميع الحقول المطلوبة', 'error');
                return;
            }
            
            // إذا كان بلاغ عاجل، فتح البث المباشر
            if (reportEmergency) {
                reportContainer.style.display = 'none';
                startLiveStream();
                return;
            }
            
            // إنشاء بلاغ جديد
            const newReport = {
                type: reportType,
                details: reportDetails,
                location: reportLocation,
                date: reportDate || new Date().toLocaleDateString('ar-EG'),
                status: 'pending',
                files: uploadedFiles.map(file => file.name)
            };
            
            // إضافة البلاغ إلى القائمة
            userReports.unshift(newReport);
            
            // حفظ البلاغات في localStorage
            localStorage.setItem('userReports', JSON.stringify(userReports));
            
            showNotification('تم إرسال بلاغك بنجاح وسيتم متابعته من قبل الفريق المختص. سيتم التواصل معك قريباً.', 'success');
            reportContainer.style.display = 'none';
            
            // إعادة تحميل قائمة البلاغات
            loadUserReports();
        });
        
        // إدارة أنواع البلاغ
        reportTypes.forEach(type => {
            type.addEventListener('click', () => {
                reportTypes.forEach(t => t.classList.remove('active'));
                type.classList.add('active');
                
                if (type.getAttribute('data-type') === 'emergency') {
                    showNotification('سيتم تفعيل البث المباشر للحالات الطارئة', 'info');
                }
            });
        });
        
        // إدارة رفع الملفات
        fileUpload.addEventListener('click', () => {
            fileInput.click();
        });
        
        fileInput.addEventListener('change', () => {
            if (fileInput.files.length > 0) {
                for (let i = 0; i < fileInput.files.length; i++) {
                    const file = fileInput.files[i];
                    uploadedFiles.push(file);
                    
                    const fileItem = document.createElement('div');
                    fileItem.classList.add('file-item');
                    
                    if (file.type.startsWith('image/')) {
                        const reader = new FileReader();
                        reader.onload = function(e) {
                            fileItem.innerHTML = `
                                <img src="${e.target.result}" alt="${file.name}">
                                <div class="remove-file" data-index="${uploadedFiles.length - 1}">
                                    <i class="fas fa-times"></i>
                                </div>
                            `;
                            filePreview.appendChild(fileItem);
                            
                            // إضافة مستمع لحذف الملف
                            fileItem.querySelector('.remove-file').addEventListener('click', function(e) {
                                e.stopPropagation();
                                const index = parseInt(this.getAttribute('data-index'));
                                uploadedFiles.splice(index, 1);
                                fileItem.remove();
                            });
                        };
                        reader.readAsDataURL(file);
                    } else if (file.type.startsWith('video/')) {
                        fileItem.innerHTML = `
                            <div style="display: flex; align-items: center; justify-content: center; height: 100%; background: #f5f5f5;">
                                <i class="fas fa-video" style="font-size: 24px;"></i>
                            </div>
                            <div class="remove-file" data-index="${uploadedFiles.length - 1}">
                                <i class="fas fa-times"></i>
                            </div>
                            <div style="position: absolute; bottom: 5px; left: 5px; background: rgba(0,0,0,0.7); color: white; padding: 2px 5px; border-radius: 5px; font-size: 10px;">
                                فيديو
                            </div>
                        `;
                        filePreview.appendChild(fileItem);
                        
                        // إضافة مستمع لحذف الملف
                        fileItem.querySelector('.remove-file').addEventListener('click', function(e) {
                            e.stopPropagation();
                            const index = parseInt(this.getAttribute('data-index'));
                            uploadedFiles.splice(index, 1);
                            fileItem.remove();
                        });
                    } else {
                        fileItem.innerHTML = `
                            <div style="display: flex; align-items: center; justify-content: center; height: 100%; background: #f5f5f5;">
                                <i class="fas fa-file" style="font-size: 24px;"></i>
                            </div>
                            <div class="remove-file" data-index="${uploadedFiles.length - 1}">
                                <i class="fas fa-times"></i>
                            </div>
                            <div style="position: absolute; bottom: 5px; left: 5px; background: rgba(0,0,0,0.7); color: white; padding: 2px 5px; border-radius: 5px; font-size: 10px;">
                                ${file.name.split('.').pop()}
                            </div>
                        `;
                        filePreview.appendChild(fileItem);
                        
                        // إضافة مستمع لحذف الملف
                        fileItem.querySelector('.remove-file').addEventListener('click', function(e) {
                            e.stopPropagation();
                            const index = parseInt(this.getAttribute('data-index'));
                            uploadedFiles.splice(index, 1);
                            fileItem.remove();
                        });
                    }
                }
            }
        });
        
        // إدارة الشات بوت المحسن
        chatbotToggle.addEventListener('click', () => {
            chatbotWindow.style.display = chatbotWindow.style.display === 'flex' ? 'none' : 'flex';
        });
        
        closeChatbot.addEventListener('click', () => {
            chatbotWindow.style.display = 'none';
        });
        
        sendMessage.addEventListener('click', sendChatMessage);
        
        chatbotInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                sendChatMessage();
            }
        });
        
        // إدارة تسجيل الصوت في الشات بوت
        let mediaRecorder = null;
let currentStream = null;
let audioChunks = [];
let isRecording = false;

chatVoiceRecord.addEventListener('click', async () => {
    if (isRecording) {
        await stopRecording();
    } else {
        await startRecording();
    }
});

async function startRecording() {
    try {
        // التحقق من الدعم
        if (!navigator.mediaDevices?.getUserMedia) {
            throw new Error('المتصفح لا يدعم التسجيل الصوتي');
        }

        showNotification('جاري تفعيل تسجيل الصوت...', 'info');
        
        // إغلاق أي stream سابق
        if (currentStream) {
            currentStream.getTracks().forEach(track => track.stop());
        }

        // طلب إذن الميكروفون
        currentStream = await navigator.mediaDevices.getUserMedia({ 
            audio: {
                echoCancellation: true,
                noiseSuppression: true,
                autoGainControl: true
            }
        });

        // إعداد MediaRecorder
        mediaRecorder = new MediaRecorder(currentStream);
        audioChunks = [];

        // معالجة البيانات
        mediaRecorder.ondataavailable = (event) => {
            if (event.data.size > 0) {
                audioChunks.push(event.data);
            }
        };

        // معالجة الانتهاء
        mediaRecorder.onstop = () => {
            const audioBlob = new Blob(audioChunks, { 
                type: mediaRecorder.mimeType || 'audio/webm' 
            });
            const audioUrl = URL.createObjectURL(audioBlob);
            
            addMessageToChat('', 'user', [], null, audioUrl);
            showNotification('تم إرسال التسجيل', 'success');
            
            // تنظيف
            currentStream.getTracks().forEach(track => track.stop());
            currentStream = null;
            isRecording = false;
            chatVoiceRecord.textContent = '🎤 تسجيل صوت';
        };

        // بدء التسجيل
        mediaRecorder.start();
        isRecording = true;
        chatVoiceRecord.textContent = '⏹️ إيقاف التسجيل';
        showNotification('جاري التسجيل... انقر للإيقاف', 'info');

    } catch (error) {
        console.error('خطأ في التسجيل:', error);
        showNotification('تعذر الوصول إلى الميكروفون', 'error');
        isRecording = false;
        chatVoiceRecord.textContent = '🎤 تسجيل صوت';
    }
}

async function stopRecording() {
    if (mediaRecorder && mediaRecorder.state === 'recording') {
        mediaRecorder.stop();
    }
}
        
        // إدارة إرفاق الملفات في الشات بوت
        chatAttachment.addEventListener('click', () => {
            const input = document.createElement('input');
            input.type = 'file';
            input.onchange = (e) => {
                const file = e.target.files[0];
                if (file) {
                    addMessageToChat(`تم إرفاق الملف: ${file.name}`, 'user');
                }
            };
            input.click();
        });
        
        // إدارة التنقل بين الصفحات
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const pageId = link.getAttribute('data-page');
                changePage(pageId);
            });
        });
        
        homeLink.addEventListener('click', (e) => {
            e.preventDefault();
            changePage('home');
        });
        
        // إدارة إمكانية الوصول
        accessibilityBtn.addEventListener('click', () => {
            accessibilityPanel.style.display = accessibilityPanel.style.display === 'block' ? 'none' : 'block';
        });
        
        fontSizeSelect.addEventListener('change', () => {
            document.body.classList.remove('text-large', 'text-xlarge');
            
            if (fontSizeSelect.value === 'large') {
                document.body.classList.add('text-large');
            } else if (fontSizeSelect.value === 'xlarge') {
                document.body.classList.add('text-xlarge');
            }
        });
        
        highContrastToggle.addEventListener('change', () => {
            document.body.classList.toggle('high-contrast');
        });
        
        textToSpeechToggle.addEventListener('change', () => {
            if (textToSpeechToggle.checked) {
                initTextToSpeech();
                showNotification('تم تفعيل القارئ الصوتي', 'success');
            } else {
                if (speechSynthesis) {
                    speechSynthesis.cancel();
                }
                showNotification('تم إيقاف القارئ الصوتي', 'info');
            }
        });
        
        // إدارة القائمة المتحركة
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
        
        // إشعارات
        // notificationBell.addEventListener('click', () => {
        //     notificationDropdown.style.display = notificationDropdown.style.display === 'block' ? 'none' : 'block';
        // });
        
        // تحديد الموقع
        detectLocation.addEventListener('click', getCurrentLocation);
        
        // إدخال رقم قومي بالإنجليزية فقط
        nidInput.addEventListener('input', (e) => {
            e.target.value = e.target.value.replace(/[^0-9]/g, '');
        });
        
        // إدخال رقم هاتف بالإنجليزية فقط
        phoneInput.addEventListener('input', (e) => {
            e.target.value = e.target.value.replace(/[^0-9]/g, '');
        });
        
        // التحقق من البريد الإلكتروني أثناء الكتابة
        emailInput.addEventListener('blur', () => {
            if (!validateEmail(emailInput.value)) {
                emailError.style.display = 'block';
            } else {
                emailError.style.display = 'none';
            }
        });
        
        // التحقق من الرقم القومي أثناء الكتابة
        nidInput.addEventListener('blur', () => {
            if (!validateNID(nidInput.value)) {
                nidError.style.display = 'block';
            } else {
                nidError.style.display = 'none';
            }
        });
        
        // التحقق من رقم الهاتف أثناء الكتابة
        phoneInput.addEventListener('blur', () => {
            if (!validatePhone(phoneInput.value)) {
                phoneError.style.display = 'block';
            } else {
                phoneError.style.display = 'none';
            }
        });
        
        // التحقق من قوة كلمة المرور
        passwordInput.addEventListener('input', () => {
            if (!isLoginMode) {
                const strength = checkPasswordStrength(passwordInput.value);
                passwordStrengthMeter.className = 'strength-meter-fill ' + strength.strength;
                passwordFeedback.textContent = strength.feedback;
                passwordFeedback.style.display = 'block';
            }
        });
        
        // التحقق من تطابق كلمة المرور
        confirmPasswordInput.addEventListener('input', () => {
            if (passwordInput.value !== confirmPasswordInput.value) {
                confirmPasswordError.style.display = 'block';
            } else {
                confirmPasswordError.style.display = 'none';
            }
        });
        
        // إظهار/إخفاء كلمة المرور
        togglePassword.addEventListener('click', () => {
            if (passwordInput.type === 'password') {
                passwordInput.type = 'text';
                togglePassword.innerHTML = '<i class="fas fa-eye-slash"></i>';
            } else {
                passwordInput.type = 'password';
                togglePassword.innerHTML = '<i class="fas fa-eye"></i>';
            }
        });
        
        toggleConfirmPassword.addEventListener('click', () => {
            if (confirmPasswordInput.type === 'password') {
                confirmPasswordInput.type = 'text';
                toggleConfirmPassword.innerHTML = '<i class="fas fa-eye-slash"></i>';
            } else {
                confirmPasswordInput.type = 'password';
                toggleConfirmPassword.innerHTML = '<i class="fas fa-eye"></i>';
            }
        });
        window.addEventListener('scroll', function() {
  const element = document.querySelector('.animated-element');
  const position = element.getBoundingClientRect().top;
  const screenPosition = window.innerHeight / 1.3;
 
  if(position < screenPosition) {
    element.classList.add('appear');
  }
});
        // فحص الروابط والملفات
        securityCheckBtn.addEventListener('click', async () => {
            const input = securityCheckInput.value.trim();
            if (!input) {
                showNotification('يرجى إدخال رابط أو اسم ملف للفحص', 'error');
                return;
            }
            
            securityCheckResult.style.display = 'block';
            securityCheckResult.className = 'security-check-result';
            securityCheckResult.innerHTML = '<div class="chatbot-typing"><span></span><span></span><span></span></div>';
            
            const result = await checkSecurity(input);
            
            securityCheckResult.innerHTML = result.message;
            if (result.safe) {
                securityCheckResult.classList.add('safe');
            } else if (result.message.includes('تحذير')) {
                securityCheckResult.classList.add('warning');
            } else {
                securityCheckResult.classList.add('danger');
            }
        });
        
        pageSecurityCheckBtn.addEventListener('click', async () => {
            const input = pageSecurityCheckInput.value.trim();
            if (!input) {
                showNotification('يرجى إدخال رابط أو اسم ملف للفحص', 'error');
                return;
            }
            
            pageSecurityCheckResult.style.display = 'block';
            pageSecurityCheckResult.className = 'security-check-result';
            pageSecurityCheckResult.innerHTML = '<div class="chatbot-typing"><span></span><span></span><span></span></div>';
            
            const result = await checkSecurity(input);
            
            pageSecurityCheckResult.innerHTML = result.message;
            if (result.safe) {
                pageSecurityCheckResult.classList.add('safe');
            } else if (result.message.includes('تحذير')) {
                pageSecurityCheckResult.classList.add('warning');
            } else {
                pageSecurityCheckResult.classList.add('danger');
            }
        });
        
        // إدارة البث المباشر
        stopLiveStream.addEventListener('click', () => {
            stopLiveStreaming();
            
            // بعد إيقاف البث، تقديم البلاغ
            const reportType = document.getElementById('reportType').value;
            const reportDetails = document.getElementById('reportDetails').value;
            const reportLocation = document.getElementById('reportLocation').value;
            const reportDate = document.getElementById('reportDate').value;
            
            // إنشاء بلاغ جديد
            const newReport = {
                type: reportType,
                details: reportDetails + " (تم توثيقها عبر البث المباشر)",
                location: reportLocation,
                date: reportDate || new Date().toLocaleDateString('ar-EG'),
                status: 'in-progress',
                files: [...uploadedFiles.map(file => file.name), 'بث مباشر']
            };
            
            // إضافة البلاغ إلى القائمة
            userReports.unshift(newReport);
            
            // حفظ البلاغات في localStorage
            localStorage.setItem('userReports', JSON.stringify(userReports));
            
            showNotification('تم إرسال بلاغك العاجل بنجاح. فريق الدعم على علم بالوضع وسيتواصل معك قريباً.', 'success');
            
            // إعادة تحميل قائمة البلاغات
            loadUserReports();
        });
        
        cancelLiveStream.addEventListener('click', () => {
            stopLiveStreaming();
            reportContainer.style.display = 'flex';
        });
        
        // تغيير اللغة
        // languageSelect.addEventListener('change', () => {
        //     changeLanguage(languageSelect.value);
        // });
        
        // تفعيل الأسئلة الشائعة
        document.querySelectorAll('.faq-question').forEach(question => {
            question.addEventListener('click', () => {
                const item = question.parentElement;
                item.classList.toggle('active');
            });
        });
        
        // وظيفة البحث في الأسئلة
        const searchInput = document.querySelector('.search-box input');
        const faqItems = document.querySelectorAll('.faq-item');
        
        searchInput.addEventListener('input', () => {
            const searchTerm = searchInput.value.toLowerCase();
            
            faqItems.forEach(item => {
                const question = item.querySelector('.faq-question span').textContent.toLowerCase();
                const answer = item.querySelector('.faq-answer p').textContent.toLowerCase();
                
                if (question.includes(searchTerm) || answer.includes(searchTerm)) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
        
        // أحداث الجولة التعرفية
        tourLauncher.addEventListener('click', startTour);
        tourSkip.addEventListener('click', finishTour);
        tourPrev.addEventListener('click', prevTourStep);
        tourNext.addEventListener('click', nextTourStep);
        tourFinish.addEventListener('click', finishTour);
        
        // بدء الجولة تلقائياً للمستخدمين الجدد
        document.addEventListener('DOMContentLoaded', function() {
            // الانتظار حتى يتم تحميل الصفحة بالكامل
            setTimeout(function() {
                const tourCompleted = localStorage.getItem('tourCompleted');
                
                if (!tourCompleted && window.location.hash !== '#report') {
                    // بدء الجولة بعد 3 ثواني من تحميل الصفحة
                    setTimeout(startTour, 3000);
                }
            }, 1000);
        });
        
        // منع النقر خارجي لإغلاق النماذج
        window.addEventListener('click', (e) => {
            if (e.target === authContainer) {
                authContainer.style.display = 'none';
            }
            if (e.target === reportContainer) {
                reportContainer.style.display = 'none';
                mapContainer.style.display = 'none';
            }
            if (!e.target.closest('.accessibility-panel') && e.target !== accessibilityBtn) {
                accessibilityPanel.style.display = 'none';
            }
            if (!e.target.closest('#navMenu') && e.target !== navToggle) {
                navMenu.classList.remove('active');
            }
            if (!e.target.closest('.notification-dropdown') && e.target !== notificationBell) {
                notificationDropdown.style.display = 'none';
            }
            if (e.target === liveStreamContainer) {
                // لا تسمح بإغلاق نافذة البث المباشر بالنقر خارجها
                showNotification('يجب استخدام زر الإيقاف أو الإلغاء لإغلاق البث المباشر', 'info');
            }
            if (e.target === tourContainer || e.target.closest('.tour-overlay')) {
                finishTour();
            }
        });
        
        // التهيئة الأولية
        updateAuthUI();
        
        // إضافة تأثيرات بصرية محسنة
        document.querySelectorAll('.feature-card, .number-card').forEach(card => {
            card.addEventListener('mouseenter', () => {
                card.classList.add('glow-effect');
            });
            
            card.addEventListener('mouseleave', () => {
                card.classList.remove('glow-effect');
            });
        });
        
        // إضافة ردود مسبقة للشات بوت
        document.querySelectorAll('.chatbot-option').forEach(option => {
            option.addEventListener('click', (e) => {
                const optionText = e.target.getAttribute('data-option');
                addMessageToChat(optionText, 'user');
                
                // محاكاة رد البوت
                setTimeout(() => {
                    let response = "";
                    if (optionText === 'كيف أقدم بلاغ؟') {
                        response = "للتقديم على بلاغ، يرجى تسجيل الدخول أولاً ثم النقر على زر 'الإبلاغ عن حالة' في الأعلى أو في الصفحة الرئيسية. ستجد هناك نموذجاً مفصلاً لتعبئة البيانات المطلوبة.";
                    } else if (optionText === 'أرقام الطوارئ') {
                        response = "أرقام الطوارئ الهامة: الشرطة (122)، الإسعاف (123)، المركز القومي للطفولة (16000)، خط مساعدة مكافحة التنمر (16528). لا تتردد في الاتصال بهم في الحالات الطارئة.";
                    } else if (optionText === 'الدعم النفسي') {
                        response = "نوفر خدمات الدعم النفسي من خلال مستشارين متخصصين على مدار الساعة. يمكنك طلب التحدث مع مستشار بالنقر على زر 'التحدث مع الإستشاري المتخصص' في الصفحة الرئيسية.";
                    }
                    
                    addMessageToChat(response, 'bot', ['كيف أقدم بلاغ؟', 'أرقام الطوارئ', 'الدعم النفسي']);
                }, 500);
            });
        });

        // إضافة تأثيرات للتمرير
        function animateOnScroll() {
            const elements = document.querySelectorAll('.feature-card, .number-card');
            
            elements.forEach(element => {
                const position = element.getBoundingClientRect();
                
                if(position.top < window.innerHeight - 100) {
                    element.style.opacity = 1;
                    element.style.transform = 'translateY(0)';
                }
            });
        }

        // تهيئة عناصر للتحريك
        document.querySelectorAll('.feature-card, .number-card').forEach(element => {
            element.style.opacity = 0;
            element.style.transform = 'translateY(30px)';
            element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        });

        window.addEventListener('scroll', animateOnScroll);
        // تشغيل مرة أولى عند التحميل
        setTimeout(animateOnScroll, 100);

    