export type Locale = "en" | "ar"

export const translations = {
  en: {
    nav: {
      home: "Home",
      tips: "Awareness Tips",
      threats: "Threats",
      resources: "Resources",
      quiz: "Quiz",
      about: "About",
    },
    hero: {
      headline: "Stay Safe in the Digital World",
      description:
        "Learn how to protect yourself from cyber threats. Our platform provides essential knowledge and practical tips to keep your digital life secure.",
      cta: "Learn How to Stay Safe",
    },
    tips: {
      title: "Security Awareness Tips",
      subtitle: "Essential practices to protect yourself online",
      items: [
        {
          title: "Use Strong Passwords",
          description:
            "Create unique passwords with at least 12 characters including uppercase, lowercase, numbers, and symbols. Example: 'K9#mP2$xL@nQ' instead of 'password123'. Use a different password for each account and consider using a password manager like Bitwarden or LastPass.",
        },
        {
          title: "Enable Two-Factor Authentication",
          description:
            "Add an extra layer of security by requiring a second verification step. Even if someone steals your password, they cannot access your account without the second factor. Use authenticator apps (Google Authenticator, Microsoft Authenticator) instead of SMS when possible.",
        },
        {
          title: "Keep Software Updated",
          description:
            "Regularly update your operating system, browsers, and applications. Security updates patch vulnerabilities that hackers exploit. Enable automatic updates when available. Outdated software is one of the most common entry points for cyberattacks.",
        },
        {
          title: "Be Cautious with Emails",
          description:
            "Before clicking any link, hover over it to see the actual URL. Check if the sender's email matches the official domain. Be suspicious of urgent requests, spelling errors, and generic greetings. When in doubt, contact the organization directly through their official website.",
        },
        {
          title: "Use Secure Networks",
          description:
            "Avoid accessing bank accounts or entering passwords on public Wi-Fi. If you must use public networks, always connect through a VPN (Virtual Private Network) to encrypt your data. At home, ensure your Wi-Fi is password-protected with WPA3 encryption.",
        },
        {
          title: "Back Up Your Data",
          description:
            "Follow the 3-2-1 backup rule: keep 3 copies of your data, on 2 different types of storage, with 1 copy offsite (cloud). Regular backups protect you from ransomware attacks, hardware failures, and accidental deletion. Test your backups periodically to ensure they work.",
        },
      ],
    },
    threats: {
      title: "Common Cyber Threats",
      subtitle: "Understanding the dangers you may face online",
      items: [
        {
          title: "Phishing Attacks",
          description:
            "Fraudulent attempts to steal sensitive information by impersonating trusted entities. Examples include: fake bank emails asking you to 'verify your account', messages claiming 'You won a prize! Click here', or emails pretending to be from tech support requesting your password. Always verify the sender's email address and never click suspicious links.",
        },
        {
          title: "Malware & Viruses",
          description:
            "Malicious software designed to damage your device or steal your data. This includes viruses that corrupt files, ransomware that locks your data until you pay, spyware that monitors your activities, and trojans disguised as legitimate software. Always download software from official sources only.",
        },
        {
          title: "Weak Passwords",
          description:
            "Simple or reused passwords are easy targets for hackers. Avoid passwords like '123456', 'password', or your birthdate. A strong password should be at least 12 characters with uppercase, lowercase, numbers, and symbols. Use a unique password for each account and consider using a password manager.",
        },
        {
          title: "Social Engineering",
          description:
            "Psychological manipulation to trick you into revealing confidential information. Attackers may pretend to be IT support, a colleague, or authority figure. They create urgency or fear to pressure you into acting quickly. Always verify identities through official channels before sharing any sensitive information.",
        },
      ],
    },
    resources: {
      title: "Helpful Resources",
      subtitle: "Guides and tools to enhance your security",
      items: [
        {
          title: "NIST Cybersecurity Framework",
          description: "Comprehensive guidelines for managing and reducing cybersecurity risk.",
          link: "https://www.nist.gov/cyberframework",
        },
        {
          title: "OWASP Top 10",
          description: "The most critical web application security risks and how to prevent them.",
          link: "https://owasp.org/www-project-top-ten/",
        },
        {
          title: "Have I Been Pwned",
          description: "Check if your email or phone has been compromised in a data breach.",
          link: "https://haveibeenpwned.com/",
        },
        {
          title: "StaySafeOnline",
          description: "Resources from the National Cyber Security Alliance for staying safe online.",
          link: "https://staysafeonline.org/",
        },
        {
          title: "Password Strength Checker",
          description: "Test how strong your passwords are and get tips for improvement.",
          link: "https://www.security.org/how-secure-is-my-password/",
        },
        {
          title: "Cyber Awareness Training",
          description: "Free cybersecurity awareness training modules from SANS Institute.",
          link: "https://www.sans.org/security-awareness-training/",
        },
      ],
    },
    about: {
      title: "About This Project",
      subtitle: "A graduation project dedicated to spreading security awareness",
      description:
        "This Security Awareness Platform was developed as a Bachelor's graduation project at the University of Al-Qadisiyah. The goal is to educate users about cybersecurity threats and best practices for staying safe in the digital world.",
      projectGoalLabel: "Project Goal",
      projectGoalValue:
        "The project aims to create a website that presents organized content about basic cybersecurity concepts, focusing on educating users on how to recognize and avoid common threats.",
      systemTypeLabel: "System Type",
      systemTypeValue: "Static Awareness Website",
      technologiesLabel: "Technologies Used",
      technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "shadcn/ui"],
      projectLabel: "Project",
      projectValue: "Security Awareness Platform",
      universityLabel: "University",
      universityValue: "University of Al-Qadisiyah",
      collegeLabel: "College",
      collegeValue: "College of Computer Science and Information Technology",
      studentsLabel: "Students",
      students: ["Entesar Mujahid", "Zainab Abduljalil"],
      supervisorLabel: "Supervisor",
      supervisorValue: "Asst. Prof. Rana Juma'a Sreeh",
      yearLabel: "Year",
      yearValue: "2025 / 2026",
    },
    quiz: {
      title: "Security Awareness Quiz",
      subtitle: "Test your knowledge and see how well you can protect yourself online",
      startButton: "Start Quiz",
      nextButton: "Next Question",
      previousButton: "Previous",
      submitButton: "Submit Quiz",
      restartButton: "Try Again",
      questionOf: "Question {current} of {total}",
      score: "Your Score",
      scoreMessage: {
        excellent: "Excellent! You have strong security awareness. Keep up the great work!",
        good: "Good job! You have solid knowledge but there's room for improvement.",
        average: "Not bad, but you should review our security tips to improve your awareness.",
        poor: "You need to learn more about cybersecurity. Please review our tips and threats sections.",
      },
      correctAnswer: "Correct!",
      wrongAnswer: "Incorrect",
      theCorrectAnswer: "The correct answer is:",
      questions: [
        {
          question: "What is phishing?",
          options: [
            "A type of fishing sport",
            "A fraudulent attempt to obtain sensitive information by disguising as a trustworthy entity",
            "A computer virus that deletes files",
            "A secure method of online banking"
          ],
          correctIndex: 1,
          explanation: "Phishing is a cyber attack where criminals pretend to be legitimate organizations to trick you into revealing sensitive information like passwords or credit card numbers."
        },
        {
          question: "Which of the following is a strong password?",
          options: [
            "password123",
            "12345678",
            "K9#mP2$xL@nQ",
            "MyName2024"
          ],
          correctIndex: 2,
          explanation: "A strong password contains at least 12 characters with a mix of uppercase, lowercase, numbers, and special symbols."
        },
        {
          question: "What should you do if you receive an email from your bank asking you to verify your account by clicking a link?",
          options: [
            "Click the link immediately to secure your account",
            "Reply with your account details",
            "Ignore it and contact your bank directly through their official website or phone number",
            "Forward it to your friends"
          ],
          correctIndex: 2,
          explanation: "Never click links in suspicious emails. Always contact your bank directly through official channels to verify any requests."
        },
        {
          question: "What is two-factor authentication (2FA)?",
          options: [
            "Using two different passwords",
            "An extra layer of security that requires a second verification step beyond your password",
            "Logging in twice to the same account",
            "Using two different browsers"
          ],
          correctIndex: 1,
          explanation: "Two-factor authentication adds an extra security layer by requiring something you know (password) and something you have (phone/token)."
        },
        {
          question: "What is malware?",
          options: [
            "Hardware that protects your computer",
            "A type of antivirus software",
            "Malicious software designed to harm or exploit devices",
            "A secure file format"
          ],
          correctIndex: 2,
          explanation: "Malware includes viruses, ransomware, spyware, and trojans designed to damage your device or steal your data."
        },
        {
          question: "Which of these is the safest practice when using public Wi-Fi?",
          options: [
            "Access your bank account to save time",
            "Connect to any available network without password",
            "Use a VPN and avoid accessing sensitive accounts",
            "Share your hotspot with strangers"
          ],
          correctIndex: 2,
          explanation: "Public Wi-Fi is not secure. Always use a VPN and avoid accessing sensitive information when connected to public networks."
        },
        {
          question: "What should you do before downloading software?",
          options: [
            "Download from any website that appears first in search results",
            "Only download from official sources and verify the publisher",
            "Disable your antivirus to speed up download",
            "Click on pop-up ads offering free software"
          ],
          correctIndex: 1,
          explanation: "Always download software from official websites or trusted app stores to avoid malware."
        },
        {
          question: "What is social engineering?",
          options: [
            "A type of computer programming",
            "Building social media websites",
            "Psychological manipulation to trick people into revealing confidential information",
            "A networking protocol"
          ],
          correctIndex: 2,
          explanation: "Social engineering exploits human psychology rather than technical vulnerabilities to gain access to systems or information."
        },
        {
          question: "How often should you update your software and operating system?",
          options: [
            "Never, updates slow down your computer",
            "Only when you buy a new computer",
            "Regularly, as soon as updates are available",
            "Once a year is enough"
          ],
          correctIndex: 2,
          explanation: "Regular updates patch security vulnerabilities. Enable automatic updates to stay protected."
        },
        {
          question: "What is the 3-2-1 backup rule?",
          options: [
            "Delete 3 files, keep 2, restore 1",
            "3 copies of data, on 2 different storage types, with 1 copy offsite",
            "Backup every 3 months, 2 weeks, 1 day",
            "Use 3 passwords, 2 emails, 1 phone number"
          ],
          correctIndex: 1,
          explanation: "The 3-2-1 rule ensures your data survives various disaster scenarios by having multiple copies in different locations."
        },
        {
          question: "Which of the following is a sign of a phishing email?",
          options: [
            "The email comes from an official company domain",
            "Urgent language, spelling errors, and suspicious links",
            "A personalized greeting with your full name",
            "Clear contact information and company logo"
          ],
          correctIndex: 1,
          explanation: "Phishing emails often create urgency, contain errors, and have suspicious links that don't match the claimed sender."
        },
        {
          question: "What should you do with old passwords?",
          options: [
            "Reuse them for new accounts to remember them easily",
            "Write them on sticky notes near your computer",
            "Change them regularly and never reuse them",
            "Share them with trusted friends for safekeeping"
          ],
          correctIndex: 2,
          explanation: "Passwords should be unique for each account and changed regularly. Use a password manager to keep track of them."
        },
        {
          question: "What is ransomware?",
          options: [
            "Software that helps you organize files",
            "Malware that encrypts your files and demands payment to unlock them",
            "A type of antivirus program",
            "A backup software"
          ],
          correctIndex: 1,
          explanation: "Ransomware locks your files and demands payment. Regular backups are your best protection against ransomware."
        },
        {
          question: "Which is the safest way to verify a website's security?",
          options: [
            "Check if the website looks professional",
            "Look for HTTPS and a padlock icon in the address bar",
            "Trust any website recommended by friends",
            "Check if it loads quickly"
          ],
          correctIndex: 1,
          explanation: "HTTPS and the padlock icon indicate the connection is encrypted. However, also verify the domain name is correct."
        },
        {
          question: "What should you do if you suspect your account has been hacked?",
          options: [
            "Wait and see if the problem resolves itself",
            "Change your password immediately and enable 2FA",
            "Delete your account permanently",
            "Tell everyone on social media"
          ],
          correctIndex: 1,
          explanation: "Immediately change your password, enable 2FA, and check for unauthorized activity. Report the breach if necessary."
        }
      ],
    },
    footer: {
      copyright: "Security Awareness Platform. All rights reserved.",
      quickLinks: "Quick Links",
      contact: "Contact",
      contactEmail: "info@security-awareness.edu",
      builtWith: "Built as a graduation project at University of Al-Qadisiyah",
    },
  },
  ar: {
    nav: {
      home: "الرئيسية",
      tips: "نصائح التوعية",
      threats: "التهديدات",
      resources: "المصادر",
      quiz: "الاختبار",
      about: "حول المشروع",
    },
    hero: {
      headline: "ابقَ آمنًا في العالم الرقمي",
      description:
        "تعلّم كيف تحمي نفسك من التهديدات الإلكترونية. توفر منصتنا المعرفة الأساسية والنصائح العملية للحفاظ على حياتك الرقمية آمنة.",
      cta: "تعلّم كيف تبقى آمنًا",
    },
    tips: {
      title: "نصائح التوعية الأمنية",
      subtitle: "ممارسات أساسية لحماية نفسك عبر الإنترنت",
      items: [
        {
          title: "استخدم كلمات مرور قوية",
          description:
            "أنشئ كلمات مرور فريدة بـ 12 حرفًا على الأقل تشمل أحرفًا كبيرة وصغيرة وأرقامًا ورموزًا. مثال: 'K9#mP2$xL@nQ' بدلاً من 'password123'. استخدم كلمة مرور مختلفة لكل حساب واستعن بمدير كلمات مرور مثل Bitwarden أو LastPass.",
        },
        {
          title: "فعّل المصادقة الثنائية",
          description:
            "أضف طبقة أمان إضافية تتطلب خطوة تحقق ثانية. حتى لو سُرقت كلمة مرورك، لن يتمكن أحد من الوصول لحسابك بدون العامل الثاني. استخدم تطبيقات المصادقة (Google Authenticator أو Microsoft Authenticator) بدلاً من الرسائل النصية.",
        },
        {
          title: "حدّث البرامج باستمرار",
          description:
            "حدّث نظام التشغيل والمتصفحات والتطبيقات بانتظام. التحديثات الأمنية تسد الثغرات التي يستغلها المخترقون. فعّل التحديثات التلقائية عند توفرها. البرامج القديمة من أكثر نقاط الدخول شيوعًا للهجمات.",
        },
        {
          title: "كن حذرًا مع البريد الإلكتروني",
          description:
            "قبل النقر على أي رابط، مرر الماوس عليه لرؤية العنوان الفعلي. تحقق من تطابق بريد المرسل مع النطاق الرسمي. احذر من الطلبات العاجلة والأخطاء الإملائية والتحيات العامة. عند الشك، تواصل مع المؤس��ة مباشرة عبر موقعها الرسمي.",
        },
        {
          title: "استخدم شبكات آمنة",
          description:
            "تجنب الوصول للحسابات البنكية أو إدخال كلمات المرور على شبكات Wi-Fi العامة. إذا اضطررت لاستخدام الشبكات العامة، اتصل دائمًا عبر VPN لتشفير بياناتك. في المنزل، تأكد من حماية شبكتك بكلمة مرور مع تشفير WPA3.",
        },
        {
          title: "انسخ بياناتك احتياطيًا",
          description:
            "اتبع قاعدة 3-2-1: احتفظ بـ 3 نسخ من بياناتك، على نوعين مختلفين من التخزين، مع نسخة واحدة خارج الموقع (سحابية). النسخ الاحتياطي المنتظم يحميك من هجمات الفدية وأعطال الأجهزة والحذف العرضي.",
        },
      ],
    },
    threats: {
      title: "التهديدات الإلكترونية الشائعة",
      subtitle: "فهم المخاطر التي قد تواجهها عبر الإنترنت",
      items: [
        {
          title: "هجمات التصيد الاحتيالي",
          description:
            "محاولات احتيالية لسرقة معلوماتك عن طريق انتحال هوية جهات موثوقة. من الأمثلة: رسائل بريد مزيفة من البنك تطلب 'تحديث بياناتك'، رسائل تدعي 'لقد فزت بجائزة! انقر هنا'، أو رسائل تتظاهر بأنها من الدعم الفني وتطلب كلمة مرورك. تحقق دائمًا من عنوان المرسل ولا تنقر على روابط مشبوهة.",
        },
        {
          title: "البرمجيات الخبيثة والفيروسات",
          description:
            "برامج ضارة مصممة لإتلاف جهازك أو سرقة بياناتك. تشمل: الفيروسات التي تفسد الملفات، برامج الفدية التي تقفل بياناتك حتى تدفع، برامج التجسس التي تراقب نشاطاتك، وأحصنة طروادة المتنكرة كبرامج شرعية. حمّل البرامج من المصادر الرسمية فقط.",
        },
        {
          title: "كلمات المرور الضعيفة",
          description:
            "كلمات المرور البسيطة أو المعاد استخدامها هدف سهل للمخترقين. تجنب كلمات مثل '123456' أو 'password' أو تاريخ ميلادك. يجب أن تكون كلمة المرور القوية 12 حرفًا على الأقل مع أحرف كبيرة وصغيرة وأرقام ورموز. استخدم كلمة مرور فريدة لكل حساب.",
        },
        {
          title: "الهندسة الاجتماعية",
          description:
            "التلاعب النفسي لخداعك للكشف عن معلومات سرية. قد يتظاهر المهاجمون بأنهم دعم تقني أو زميل عمل أو شخصية ذات سلطة. يخلقون شعورًا بالإلحاح أو الخوف للضغط عليك للتصرف بسرعة. تحقق دائمًا من الهويات عبر القنوات الرسمية قبل مشاركة أي معلومات حساسة.",
        },
      ],
    },
    resources: {
      title: "مصادر مفيدة",
      subtitle: "أدلة وأدوات لتعزيز أمانك",
      items: [
        {
          title: "إطار عمل NIST للأمن السيبراني",
          description: "إرشادات شاملة لإدارة وتقليل مخاطر الأمن السيبراني.",
          link: "https://www.nist.gov/cyberframework",
        },
        {
          title: "OWASP أهم 10 مخاطر",
          description: "أهم مخاطر أمان تطبيقات الويب وكيفية الوقاية منها.",
          link: "https://owasp.org/www-project-top-ten/",
        },
        {
          title: "هل تم اختراقي؟",
          description: "تحقق مما إذا كان بريدك الإلكتروني أو هاتفك قد تعرض للاختراق.",
          link: "https://haveibeenpwned.com/",
        },
        {
          title: "ابقَ آمنًا على الإنترنت",
          description: "موارد من التحالف الوطني للأمن السيبراني للبقاء آمنًا عبر الإنترنت.",
          link: "https://staysafeonline.org/",
        },
        {
          title: "فحص قوة كلمة المرور",
          description: "اختبر مدى قوة كلمات المرور الخاصة بك واحصل على نصائح للتحسين.",
          link: "https://www.security.org/how-secure-is-my-password/",
        },
        {
          title: "تدريب التوعية السيبرانية",
          description: "وحدات تدريب مجانية للتوعية بالأمن السيبراني من معهد SANS.",
          link: "https://www.sans.org/security-awareness-training/",
        },
      ],
    },
    about: {
      title: "حول هذا المشروع",
      subtitle: "مشروع تخرج مخصص لنشر التوعية الأمنية",
      description:
        "تم تطوير منصة التوعية الأمنية هذه كمشروع تخرج لمرحلة البكالوريوس في جامعة القادسية. الهدف هو تثقيف المستخدمين حول تهديدات الأمن السيبراني وأفضل الممارسات للبقاء آمنين في العالم الرقمي.",
      projectGoalLabel: "هدف المشروع",
      projectGoalValue:
        "يهدف المشروع إلى إنشاء موقع يعرض محتوى منظمًا حول مفاهيم الأمن السيبراني الأساسية، مع التركيز على توعية المستخدمين بكيفية التعرف على التهديدات الشائعة وتجنبها",
      systemTypeLabel: "نوع النظام",
      systemTypeValue: "موقع توعوي ثابت",
      technologiesLabel: "التقنيات المستخدمة",
      technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "shadcn/ui"],
      projectLabel: "المشروع",
      projectValue: "منصة التوعية الأمنية",
      universityLabel: "الجامعة",
      universityValue: "جامعة القادسية",
      collegeLabel: "الكلية",
      collegeValue: "كلية علوم الحاسوب وتكنولوجيا المعلومات",
      studentsLabel: "الطلاب",
      students: ["انتصار مجاهد", "زينب عبد الجليل"],
      supervisorLabel: "المشرف",
      supervisorValue: "ا.م رنا جمعة سريح",
      yearLabel: "السنة",
      yearValue: "٢٠٢٥ / ٢٠٢٦",
    },
quiz: {
      title: "اختبار التوعية الأمنية",
      subtitle: "اختبر معلوماتك واكتشف مدى قدرتك على حماية نفسك عبر الإنترنت",
      startButton: "ابدأ الاختبار",
      nextButton: "السؤال التالي",
      previousButton: "السابق",
      submitButton: "إرسال الإجابات",
      restartButton: "حاول مرة أخرى",
      questionOf: "السؤال {current} من {total}",
      score: "نتيجتك",
      scoreMessage: {
        excellent: "ممتاز! لديك وعي أمني قوي. استمر في العمل الرائع!",
        good: "عمل جيد! لديك معرفة جيدة ولكن هناك مجال للتحسين.",
        average: "ليس سيئًا، لكن يجب مراجعة نصائحنا الأمنية لتحسين وعيك.",
        poor: "تحتاج إلى تعلم المزيد عن الأمن السيبراني. يرجى مراجعة أقسام النصائح والتهديدات.",
      },
      correctAnswer: "صحيح!",
      wrongAnswer: "خطأ",
      theCorrectAnswer: "الإجابة الصحيحة هي:",
      questions: [
        {
          question: "ما هو التصيد الاحتيالي (Phishing)؟",
          options: [
            "نوع من رياضة صيد السمك",
            "محاولة احتيالية للحصول على معلومات حساسة من خلال التنكر ككيان موثوق",
            "فيروس كمبيوتر يحذف الملفات",
            "طريقة آمنة للخدمات المصرفية عبر الإنترنت"
          ],
          correctIndex: 1,
          explanation: "التصيد الاحتيالي هو هجوم إلكتروني يتظاهر فيه المجرمون بأنهم مؤسسات شرعية لخداعك للكشف عن معلومات حساسة."
        },
        {
          question: "أي من التالي يعتبر كلمة مرور قوية؟",
          options: [
            "password123",
            "12345678",
            "K9#mP2$xL@nQ",
            "MyName2024"
          ],
          correctIndex: 2,
          explanation: "كلمة المرور القوية تحتوي على 12 حرفًا على الأقل مع مزيج من الأحرف الكبيرة والصغيرة والأرقام والرموز."
        },
        {
          question: "ماذا يجب أن تفعل إذا تلقيت بريدًا إلكترونيًا من البنك يطلب التحقق من حسابك بالنقر على رابط؟",
          options: [
            "انقر على الرابط فورًا لتأمين حسابك",
            "رد بتفاصيل حسابك",
            "تجاهله واتصل بالبنك مباشرة عبر موقعه الرسمي أو رقم هاتفه",
            "أرسله إلى أصدقائك"
          ],
          correctIndex: 2,
          explanation: "لا تنقر أبدًا على الروابط في رسائل البريد المشبوهة. اتصل دائمًا بالبنك مباشرة عبر القنوات الرسمية."
        },
        {
          question: "ما هي المصادقة الثنائية (2FA)؟",
          options: [
            "استخدام كلمتي مرور مختلفتين",
            "طبقة أمان إضافية تتطلب خطوة تحقق ثانية بعد كلمة المرور",
            "تسجيل الدخول مرتين لنفس الحساب",
            "استخدام متصفحين مختلفين"
          ],
          correctIndex: 1,
          explanation: "المصادقة الثنائية تضيف طبقة أمان إضافية تتطلب شيئًا تعرفه (كلمة المرور) وشيئًا تملكه (هاتف/رمز)."
        },
        {
          question: "ما هي البرمجيات الخبيثة (Malware)؟",
          options: [
            "أجهزة تحمي حاسوبك",
            "نوع من برامج مكافحة الفيروسات",
            "برامج ضارة مصممة لإيذاء أو استغلال الأجهزة",
            "تنسيق ملفات آمن"
          ],
          correctIndex: 2,
          explanation: "البرمجيات الخبيثة تشمل الفيروسات وبرامج الفدية وبرامج التجسس المصممة لإتلاف جهازك أو سرقة بياناتك."
        },
        {
          question: "أي من هذه الممارسات الأكثر أمانًا عند استخدام شبكة Wi-Fi عامة؟",
          options: [
            "الوصول إلى حسابك البنكي لتوفير الوقت",
            "الاتصال بأي شبكة متاحة بدون كلمة مرور",
            "استخدام VPN وتجنب الوصول للحسابات الحساسة",
            "مشاركة نقطة الاتصال مع الغرباء"
          ],
          correctIndex: 2,
          explanation: "شبكات Wi-Fi العامة غير آمنة. استخدم دائمًا VPN وتجنب الوصول للمعلومات الحساسة."
        },
        {
          question: "ماذا يجب أن تفعل قبل تحميل البرامج؟",
          options: [
            "التحميل من أي موقع يظهر أولاً في نتائج البحث",
            "التحميل فقط من المصادر الرسمية والتحقق من الناشر",
            "تعطيل برنامج مكافحة الفيروسات لتسريع التحميل",
            "النقر على الإعلانات المنبثقة التي تقدم برامج مجانية"
          ],
          correctIndex: 1,
          explanation: "حمّل البرامج دائمًا من المواقع الرسمية أو متاجر التطبيقات الموثوقة لتجنب البرمجيات الخبيثة."
        },
        {
          question: "ما هي الهندسة الاجتماعية؟",
          options: [
            "نوع من برمجة الكمبيوتر",
            "بناء مواقع التواصل الاجتماعي",
            "التلاعب النفسي لخداع الناس للكشف عن معلومات سرية",
            "بروتوكول شبكات"
          ],
          correctIndex: 2,
          explanation: "الهندسة الاجتماعية تستغل علم النفس البشري بدلاً من الثغرات التقنية للوصول للأنظمة أو المعلومات."
        },
        {
          question: "كم مرة يجب تحديث البرامج ونظام التشغيل؟",
          options: [
            "أبدًا، التحديثات تبطئ الكمبيوتر",
            "فقط عند شراء كمبيوتر جديد",
            "بانتظام، فور توفر التحديثات",
            "مرة واحدة في السنة كافية"
          ],
          correctIndex: 2,
          explanation: "التحديثات المنتظمة تسد الثغرات الأمنية. فعّل التحديثات التلقائية للبقاء محميًا."
        },
        {
          question: "ما هي قاعدة 3-2-1 للنسخ الاحتياطي؟",
          options: [
            "حذف 3 ملفات، الاحتفاظ بـ 2، استعادة 1",
            "3 نسخ من البيانات، على نوعين مختلفين من التخزين، مع نسخة واحدة خارج الموقع",
            "نسخ احتياطي كل 3 أشهر، أسبوعين، يوم واحد",
            "استخدام 3 كلمات مرور، بريدين، رقم هاتف واحد"
          ],
          correctIndex: 1,
          explanation: "قاعدة 3-2-1 تضمن بقاء بياناتك في سيناريوهات كوارث مختلفة من خلال وجود نسخ متعددة في مواقع مختلفة."
        },
        {
          question: "أي من التالي علامة على بريد تصيد احتيالي؟",
          options: [
            "البريد يأتي من نطاق شركة رسمي",
            "لغة عاجلة، أخطاء إملائية، وروابط مشبوهة",
            "تحية شخصية باسمك الكامل",
            "معلومات اتصال واضحة وشعار الشركة"
          ],
          correctIndex: 1,
          explanation: "رسائل التصيد غالبًا تخلق إلحاحًا، تحتوي أخطاء، ولها روابط مشبوهة لا تتطابق مع المرسل المزعوم."
        },
        {
          question: "ماذا يجب أن تفعل بكلمات المرور القديمة؟",
          options: [
            "إعادة استخدامها للحسابات الجديدة لتذكرها بسهولة",
            "كتابتها على ملاحظات لاصقة بجانب الكمبيوتر",
            "تغييرها بانتظام وعدم إعادة استخدامها أبدًا",
            "مشاركتها مع أصدقاء موثوقين للحفظ"
          ],
          correctIndex: 2,
          explanation: "يجب أن تكون كلمات المرور فريدة لكل حساب وتُغيّر بانتظام. استخدم مدير كلمات مرور لتتبعها."
        },
        {
          question: "ما هي برامج الفدية (Ransomware)؟",
          options: [
            "برنامج يساعدك في تنظيم الملفات",
            "برنامج خبيث يشفر ملفاتك ويطلب دفع فدية لفتحها",
            "نوع من برامج مكافحة الفيروسات",
            "برنامج نسخ احتياطي"
          ],
          correctIndex: 1,
          explanation: "برامج الفدية تقفل ملفاتك وتطلب الدفع. النسخ الاحتياطي المنتظم هو أفضل حماية ضدها."
        },
        {
          question: "ما هي الطريقة الأكثر أمانًا للتحقق من أمان موقع ويب؟",
          options: [
            "التحقق من أن الموقع يبدو احترافيًا",
            "البحث عن HTTPS وأيقونة القفل في شريط العنوان",
            "الوثوق بأي موقع يوصي به الأصدقاء",
            "التحقق من سرعة تحميله"
          ],
          correctIndex: 1,
          explanation: "HTTPS وأيقونة القفل تشير إلى أن الاتصال مشفر. لكن تحقق أيضًا من صحة اسم النطاق."
        },
        {
          question: "ماذا يجب أن تفعل إذا شككت بأن حسابك قد اُخترق؟",
          options: [
            "انتظر لترى إذا حُلّت المشكلة بنفسها",
            "غيّر كلمة المرور فورًا وفعّل المصادقة الثنائية",
            "احذف حسابك نهائيًا",
            "أخبر الجميع على وسائل التواصل الاجتماعي"
          ],
          correctIndex: 1,
          explanation: "غيّر كلمة المرور فورًا، فعّل المصادقة الثنائية، وتحقق من النشاط غير المصرح به. أبلغ عن الاختراق إذا لزم الأمر."
        }
      ],
    },
    footer: {
      copyright: "منصة التوعية الأمنية. جميع الحقوق محفوظة.",
      quickLinks: "روابط سريعة",
      contact: "التواصل",
      contactEmail: "info@security-awareness.edu",
      builtWith: "تم بناؤه كمشروع تخرج في جامعة القادسية",
    },
  },
} as const

export type Translations = typeof translations.en
