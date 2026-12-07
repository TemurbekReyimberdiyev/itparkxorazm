import { useRef, useState } from 'react';
import { Send, CheckCircle2, User, Phone, BookOpen, MessageSquare } from 'lucide-react';

const GOOGLE_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbwEIPB9EtLTHMQAy25d6oYySiiXyDfZl6Lt8XoyKDrPnqz3n99KYzlEkXWRK4uEU7pVyw/exec';

function extractUzPhoneDigits(value) {
  let digits = value.replace(/\D/g, '');
  if (digits.length > 9 && digits.startsWith('998')) {
    digits = digits.slice(3);
  }
  return digits.slice(0, 9);
}

function formatUzPhone(digits) {
  if (!digits) return '';
  if (digits.length <= 2) return `(${digits}`;
  if (digits.length <= 5) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 7) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 5)}-${digits.slice(5)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 5)}-${digits.slice(5, 7)}-${digits.slice(7, 9)}`;
}

export default function ContactForm({ language, selectedCourseId, onCourseChange, translations }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const nameInputRef = useRef(null);
  const phoneInputRef = useRef(null);
  const isSubmittingRef = useRef(false);

  const course = selectedCourseId || '';
  const setCourse = onCourseChange;

  const t = translations[language].contact;

  const coursesList = [
    { id: 'comp_lit', uz: 'Kompyuter Savodxonligi', ru: 'Компьютерная грамотность' },
    { id: 'foundation', uz: 'Foundation', ru: 'Foundation' },
    { id: 'frontend', uz: 'Frontend dasturlash', ru: 'Frontend разработка' },
    { id: 'backend', uz: 'Backend dasturlash', ru: 'Backend разработка' },
    { id: 'video_edit', uz: 'Video montaj', ru: 'Видеомонтаж' },
    { id: 'mobilography', uz: 'Mobilografiya', ru: 'Мобилография' },
    { id: 'design', uz: 'Grafik dizayn', ru: 'Графический дизайн' },
    { id: 'it_math', uz: 'IT Matematika', ru: 'IT Математика' },
    { id: 'it_english_ielts', uz: 'IT English + IELTS', ru: 'IT English + IELTS' },
    { id: 'it_english_kids', uz: 'IT English (kids)', ru: 'IT English (kids)' },
    { id: 'comp_lit_kids', uz: 'Kompyuter savodxonligi (kids)', ru: 'Компьютерная грамотность (kids)' },
    { id: 'robototexnika', uz: 'Robototexnika', ru: 'Робототехника' },
    { id: '3d', uz: '3D modelash', ru: '3D моделирование' },
    { id: 'foreign_languages', uz: 'Chet tillari', ru: 'Иностранные языки' },
    { id: 'smm', uz: 'SMM va Targetologiya', ru: 'SMM и Таргетинг' }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isSubmittingRef.current) return;
    setError('');

    if (!name.trim()) {
      setError(language === 'uz' ? 'Iltimos, ismingizni kiriting' : 'Пожалуйста, введите ваше имя');
      nameInputRef.current?.focus();
      return;
    }

    if (!phone.trim() || phone.length < 9) {
      setError(language === 'uz' ? 'Iltimos, telefon raqamingizni to\'liq kiriting' : 'Пожалуйста, введите корректный номер телефона');
      phoneInputRef.current?.focus();
      return;
    }

    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      setError(
        language === 'uz'
          ? 'Internet aloqasi yo\'q. Iltimos, ulanishni tekshirib qayta urinib ko\'ring.'
          : 'Нет подключения к интернету. Проверьте сеть и попробуйте снова.'
      );
      return;
    }

    isSubmittingRef.current = true;

    const selectedCourseObj = coursesList.find(c => c.id === course);
    const courseName = selectedCourseObj ? `${selectedCourseObj.uz} (${selectedCourseObj.ru})` : course;

    const formData = new URLSearchParams();
    formData.append('name', name.trim());
    formData.append('phone', `+998 ${phone}`);
    formData.append('course', courseName);
    formData.append('message', message.trim());
    formData.append('timestamp', new Date().toLocaleString());

    // Fire request with keepalive so Google Apps Script receives it even if the user leaves immediately
    fetch(GOOGLE_SCRIPT_URL, {
      method: 'POST',
      mode: 'no-cors',
      keepalive: true,
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: formData.toString()
    }).catch((err) => {
      console.error('Form background submit error:', err);
    });

    // Show instant confirmation without waiting for Google Apps Script cold-start
    setSuccess(true);
    setName('');
    setPhone('');
    setCourse('');
    setMessage('');
    isSubmittingRef.current = false;
  };

  return (
    <section id="contact" className="py-20 bg-slate-50/50 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Form Box */}
        <div className="relative bg-[#F0F2F5] border border-slate-200/80 rounded-3xl p-8 sm:p-12 shadow-xl overflow-hidden">
          
          {/* Decorative glows inside card */}
          <div className="absolute -top-24 -left-24 w-48 h-48 bg-itpark/10 rounded-full blur-2xl pointer-events-none" />
          <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-itpark/15 rounded-full blur-2xl pointer-events-none" />

          {!success ? (
            <>
              {/* Form Title */}
              <div className="text-center max-w-2xl mx-auto mb-10 relative z-10">
                <h2 id="contact-form-title" className="text-2xl sm:text-3xl font-bold text-slate-900">{t.title}</h2>
                <p className="text-slate-600 text-sm mt-3 leading-relaxed">
                  {t.subtext}
                </p>
              </div>

              {/* Form Body */}
              <form
                onSubmit={handleSubmit}
                aria-labelledby="contact-form-title"
                className="space-y-6 relative z-10"
              >
                
                {error && (
                  <div role="alert" className="p-4 bg-rose-500/10 border border-rose-500/20 text-rose-600 text-sm font-semibold rounded-xl">
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  
                  {/* Name Input */}
                  <div className="space-y-2">
                    <label htmlFor="contact-name" className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center space-x-1">
                      <User className="w-3.5 h-3.5 text-itpark-dark" />
                      <span>{t.labelName}</span>
                    </label>
                    <input
                      ref={nameInputRef}
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      enterKeyHint="next"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (error) setError('');
                      }}
                      placeholder={language === 'uz' ? 'Masalan: Abdulloh' : 'Например: Абдуллоҳ'}
                      className="w-full bg-white border border-slate-200 focus:border-itpark/60 focus:ring-1 focus:ring-itpark/30 rounded-xl px-4 py-3.5 text-base text-slate-800 placeholder-slate-400 outline-none transition-all"
                    />
                  </div>

                  {/* Phone Input */}
                  <div className="space-y-2">
                    <label htmlFor="contact-phone" className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center space-x-1">
                      <Phone className="w-3.5 h-3.5 text-itpark-dark" />
                      <span>{t.labelPhone}</span>
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <span className="text-base text-slate-400 font-bold">+998</span>
                      </div>
                      <input
                        ref={phoneInputRef}
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        inputMode="numeric"
                        autoComplete="tel-national"
                        enterKeyHint="next"
                        value={formatUzPhone(phone)}
                        onChange={(e) => {
                          setPhone(extractUzPhoneDigits(e.target.value));
                          if (error) setError('');
                        }}
                        placeholder="(99) 053-11-99"
                        className="w-full bg-white border border-slate-200 focus:border-itpark/60 focus:ring-1 focus:ring-itpark/30 rounded-xl pl-[4.5rem] pr-4 py-3.5 text-base text-slate-800 placeholder-slate-400 outline-none transition-all"
                      />
                    </div>
                  </div>

                </div>

                {/* Course Selection */}
                <div className="space-y-2">
                  <label htmlFor="contact-course" className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center space-x-1">
                    <BookOpen className="w-3.5 h-3.5 text-itpark-dark" />
                    <span>{t.labelCourse}</span>
                  </label>
                  <select
                    id="contact-course"
                    name="course"
                    value={course}
                    onChange={(e) => setCourse(e.target.value)}
                    className="w-full bg-white border border-slate-200 focus:border-itpark/60 focus:ring-1 focus:ring-itpark/30 rounded-xl px-4 py-3.5 text-base text-slate-800 outline-none transition-all appearance-none cursor-pointer"
                  >
                    <option value="" className="text-slate-400">
                      {language === 'uz' ? 'Kursni tanlang' : 'Выберите курс'}
                    </option>
                    {coursesList.map((c) => (
                      <option key={c.id} value={c.id} className="text-slate-800 bg-white">
                        {language === 'uz' ? c.uz : c.ru}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Message Input */}
                <div className="space-y-2">
                  <label htmlFor="contact-message" className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center space-x-1">
                    <MessageSquare className="w-3.5 h-3.5 text-itpark-dark" />
                    <span>{t.labelMessage}</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={language === 'uz' ? 'Savollaringiz bo\'lsa yozing...' : 'Если есть вопросы, напишите...'}
                    rows={4}
                    className="w-full bg-white border border-slate-200 focus:border-itpark/60 focus:ring-1 focus:ring-itpark/30 rounded-xl px-4 py-3.5 text-base text-slate-800 placeholder-slate-400 outline-none transition-all resize-none"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full bg-itpark hover:bg-itpark-dark text-white font-bold py-4 rounded-xl shadow-lg shadow-itpark/10 hover:shadow-itpark/30 transform hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center space-x-2 cursor-pointer"
                >
                  <span>{t.btnSubmit}</span>
                  <Send className="w-4 h-4" />
                </button>

                <p className="text-[0.625rem] text-slate-500 text-center leading-relaxed mt-4">
                  {language === 'uz' 
                    ? "Tugmani bosish orqali Siz oferta shartlariga va shaxsiy ma'lumotlarni qayta ishlashga rozilik berasiz."
                    : "Нажимая на кнопку, Вы соглашаетесь с условиями оферты и обработкой персональных данных."}
                </p>

              </form>
            </>
          ) : (
            // Success view
            <div role="status" className="text-center py-10 space-y-6 relative z-10 animate-fade-in">
              <div className="w-20 h-20 bg-itpark/10 border border-itpark/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-10 h-10 text-itpark-dark" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">{t.successTitle}</h2>
              <p className="text-slate-650 text-slate-600 text-sm max-w-md mx-auto leading-relaxed">
                {t.successSub}
              </p>
              <button
                type="button"
                onClick={() => setSuccess(false)}
                className="bg-white border border-slate-200 hover:border-slate-350 hover:bg-slate-100 text-slate-700 font-semibold px-6 py-3 rounded-xl transition-all cursor-pointer"
              >
                {language === 'uz' ? 'Yangi so\'rov yuborish' : 'Отправить новый запрос'}
              </button>
            </div>
          )}

        </div>

      </div>
    </section>
  );
}
