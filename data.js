const studentsData = [
  { id: 1, name: "JERIT GEORGE", role: "Class Representative & Dev", linkedin: "https://www.linkedin.com/in/jerit-tomy" },
  { id: 2, name: "NEHA VINOD", role: "Class Representative", linkedin: "https://www.linkedin.com/in/sneha-maria" },
  { id: 3, name: "ARJUN S KUMAR", role: "Technical Lead", linkedin: "https://www.linkedin.com/in/alan-joseph" },
  { id: 4, name: "ALEENA BINOY", role: "Web Developer", linkedin: "https://www.linkedin.com/in/abhijith-ks" },
  { id: 5, name: "AARUSH MANOJ", role: "UI/UX Designer", linkedin: "https://www.linkedin.com/in/riya-elizabeth" },
  { id: 6, name: "ABINANDHU T R", role: "Event Coordinator", linkedin: "https://www.linkedin.com/in/tony-mathew" },
  { id: 7, name: "AKSA ELIZABATH BINU", role: "Content Writer", linkedin: "https://www.linkedin.com/in/anjali-raj" },
  { id: 8, name: "JOEL JOSE", role: "Media Head", linkedin: "https://www.linkedin.com/in/joyal-joji" },
  { id: 9, name: "ALAN ROBIN", role: "Student Coordinator", linkedin: "https://www.linkedin.com/in/sandra-santhosh" },
  { id: 10, name: "AMRUTHA RATHEESH", role: "Design Lead", linkedin: "https://www.linkedin.com/in/basil-varghese" },
  { id: 11, name: "ANGEL ROSE SHABU", role: "Student", linkedin: "https://www.linkedin.com/in/devika-nair" },
  { id: 12, name: "ANON JOSEPH", role: "Student", linkedin: "https://www.linkedin.com/in/ashwin-rajesh" },
  { id: 13, name: "ARUNIMA BABU, role: "Student", linkedin: "https://www.linkedin.com/in/merin-thomas" },
  { id: 14, name: "ASHA BENNY", role: "Student", linkedin: "https://www.linkedin.com/in/joel-kurian" },
  { id: 15, name: "ASWIN SUDHAKARAN", role: "Student", linkedin: "https://www.linkedin.com/in/gopika-m-kumar" },
  { id: 16, name: "ATHIRA ANIL", role: "Student", linkedin: "https://www.linkedin.com/in/christy-shaji" },
  { id: 17, name: "ATHIRA DAS", role: "Student", linkedin: "https://www.linkedin.com/in/kavya-s-nair" },
  { id: 18, name: "BEN GEORGE SABU", role: "Student", linkedin: "https://www.linkedin.com/in/muhammed-riaz" },
  { id: 19, name: "BINITHA WILSON", role: "Student", linkedin: "https://www.linkedin.com/in/neha-rajesh" },
  { id: 20, name: "CIS MARIA VARGHESE", role: "Student", linkedin: "https://www.linkedin.com/in/sidharth-s-pillai" },
  { id: 21, name: "DEENA SONY", role: "Student", linkedin: "https://www.linkedin.com/in/ajith-kumar" },
  { id: 22, name: "DELLA ANN JHOSHY", role: "Student", linkedin: "https://www.linkedin.com/in/anakha-s-prasad" },
  { id: 23, name: "DELNA BINOY", role: "Student", linkedin: "https://www.linkedin.com/in/arjun-va" },
  { id: 24, name: "DEVARSH S", role: "Student", linkedin: "https://www.linkedin.com/in/divya-das" },
  { id: 25, name: "DEVADATH SIJU", role: "Student", linkedin: "https://www.linkedin.com/in/edwin-saji" },
  { id: 26, name: "DHANYA LATHESH", role: "Student", linkedin: "https://www.linkedin.com/in/fathima-ns" },
  { id: 27, name: "DHANYA V", role: "Student", linkedin: "https://www.linkedin.com/in/gautham-krishna" },
  { id: 28, name: "ELAINE MARIA GEORGE", role: "Student", linkedin: "https://www.linkedin.com/in/harikrishnan-m" },
  { id: 29, name: "FEBI SUSAN SAJAN", role: "Student", linkedin: "https://www.linkedin.com/in/irene-mary" },
  { id: 30, name: "HARANI S", role: "Student", linkedin: "https://www.linkedin.com/in/jibin-biju" },
  { id: 31, name: "IRIS DAIN", role: "Student", linkedin: "https://www.linkedin.com/in/kiran-jacob" },
  { id: 32, name: "JENISHA M", role: "Student", linkedin: "https://www.linkedin.com/in/laya-sebastian" },
  { id: 33, name: "JIBIN BENNY", role: "Student", linkedin: "https://www.linkedin.com/in/midhun-manoj" },
  { id: 34, name: "JISNA BINOY.", role: "Student", linkedin: "https://www.linkedin.com/in/navaneeth-r" },
  { id: 35, name: "JOSEPH ALEN SAJEEV", role: "Student", linkedin: "https://www.linkedin.com/in/parvathy-p" },
  { id: 36, name: "KARTHIKA JAYAN", role: "Student", linkedin: "https://www.linkedin.com/in/rahul-raj" },
  { id: 37, name: "KEERTHANA HARIKUMAR", role: "Student", linkedin: "https://www.linkedin.com/in/reshma-ramesh" },
  { id: 38, name: "MATHEWS BASIL", role: "Student", linkedin: "https://www.linkedin.com/in/sachin-dev" },
  { id: 39, name: "MIBIN SIBY", role: "Student", linkedin: "https://www.linkedin.com/in/shilpa-saji" },
  { id: 40, name: "MOHAMED NUHAN", role: "Student", linkedin: "https://www.linkedin.com/in/toby-scaria" },
  { id: 41, name: "MUHAMMED NEBIL", role: "Student", linkedin: "https://www.linkedin.com/in/varsha-vinod" },
  { id: 42, name: "NADIA JALEEL", role: "Student", linkedin: "https://www.linkedin.com/in/vishnu-prasad" },
  { id: 43, name: "NAVYA M", role: "Student", linkedin: "https://www.linkedin.com/in/abhirami-s" },
  { id: 44, name: "NEHA", role: "Student", linkedin: "https://www.linkedin.com/in/akhil-k-aji" },
  { id: 45, name: "RIYA ROSE MANOJ", role: "Student", linkedin: "https://www.linkedin.com/in/anandhu-krishnan" },
  { id: 46, name: "SEBASTIAN GEORGE PG", role: "Student", linkedin: "https://www.linkedin.com/in/aswathy-mohan" },
  { id: 47, name: "SHARON SABU", role: "Student", linkedin: "https://www.linkedin.com/in/bibin-xavier" },
  { id: 48, name: "SHERIN THOMAS", role: "Student", linkedin: "https://www.linkedin.com/in/deepak-s" },
  { id: 49, name: "SIVANANDHITHA ARUN", role: "Student", linkedin: "https://www.linkedin.com/in/febin-jose" },
  { id: 50, name: "SREELAKSHMI S NAIR", role: "Student", linkedin: "https://www.linkedin.com/in/ganga-s-nair" },
  { id: 51, name: "SWATHIKA S NARAYAN", role: "Student", linkedin: "https://www.linkedin.com/in/jithin-mathew" },
  { id: 52, name: "SRAVYALAKSHMY SUNIL", role: "Student", linkedin: "https://www.linkedin.com/in/meenakshi-ks" },
  { id: 53, name: "STEEV TOM BIJU", role: "Student", linkedin: "https://www.linkedin.com/in/nikhil-shaji" },
  { id: 54, name: "SUBHALEKSHMI P", role: "Student", linkedin: "https://www.linkedin.com/in/pooja-suresh" },
  { id: 55, name: "TERES ANNA ANTONY", role: "Student", linkedin: "https://www.linkedin.com/in/ranjith-r" },
  { id: 56, name: "VIVEK JOBY", role: "Student", linkedin: "https://www.linkedin.com/in/saritha-v" },
  { id: 57, name: "Y DANY EMMANUEL", role: "Student", linkedin: "https://www.linkedin.com/in/thomas-k-george" },
  { id: 58, name: "ANEETA JUSTINE", role: "Student", linkedin: "https://www.linkedin.com/in/vikas-p" },

];

const facultyData = [
  {
    name: "Dr. Mendus Jacob",
    role: "Director & Academic Advisor",
    qualification: "M.Sc., Ph.D. in Computer Science",
    specialization: "AI & Machine Learning, Software Engineering",
    desc: "Former Director of School of Applicable Mathematics, MG University. Leading the BCA department with over 30 years of academic excellence."
  },
  {
    name: "Prof. AMRUTH K JOHN",
    role: "BCA Head of Department (HOD)",
    qualification: "MCA, M.Phil in Computer Applications",
    specialization: "Data Structures, Database Management Systems",
    desc: "Dedicated HOD managing student activities, academic scheduling, and curriculum advancements at Marian College Kuttikkanam."
  },
  {
    name: "Prof. LUMY JOSEPH",
    role: "Assistant Professor",
    qualification: "MCA, UGC-NET",
    specialization: "Web Technologies, Cloud Computing",
    desc: "Specialist in modern web architectures and cloud application deployments. Mentoring student innovation projects."
  },
  {
    name: "Prof. BENYMOL JOSE",
    role: "Assistant Professor & Placement Coordinator",
    qualification: "MCA",
    specialization: "Java Programming, Python Programming",
    desc: "Oversees placement training and corporate relation strategies for BCA students, bridging the gap between campus and industry."
  },
  {
    name: "Prof.SANTO CHERIAN",
    role: "Assistant Professor",
    qualification: "M.Sc. Computer Science",
    specialization: "Computer Networks, Cyber Security",
    desc: "Instructs on network engineering, system security audits, and network infrastructures. In charge of the computing lab."
  },
 {
    name: "DR.JUBY GEORGE",
    role: "Assistant Professor",
    qualification: "M.Sc. Computer Science",
    specialization: "Computer Networks, Cyber Security",
    desc: "Instructs on network engineering, system security audits, and network infrastructures. In charge of the computing lab."
  },
 {
    name: "MR.JYOTHISH VR ",
    role: "Assistant Professor",
    qualification: "M.Sc. Computer Science",
    specialization: "Computer Networks, Cyber Security",
    desc: "Instructs on network engineering, system security audits, and network infrastructures. In charge of the computing lab."
  },
 {
    name: "PROF.ASWATHI S NAIR",
    role: "Assistant Professor",
    qualification: "M.Sc. Computer Science",
    specialization: "Computer Networks, Cyber Security",
    desc: "Instructs on network engineering, system security audits, and network infrastructures. In charge of the computing lab."
  },




];

const galleryData = [
  {
    id: 1,
    type: "image",
    category: "campus",
    url: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=1200&auto=format&fit=crop",
    title: "Marian College Main Block",
    desc: "The historic stone structure of Marian College Kuttikkanam amidst the misty hills."
  },
  {
    id: 2,
    type: "image",
    category: "campus",
    url: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=1200&auto=format&fit=crop",
    title: "Marian Campus Courtyard",
    desc: "A beautiful green environment that fosters interactive learning and student discussion."
  },
  {
    id: 3,
    type: "image",
    category: "events",
    url: "https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=1200&auto=format&fit=crop",
    title: "Zenetrix Induction Day",
    desc: "Welcoming the BCA 2025-2029 batch with inspirational talks and department orientation."
  },
  {
    id: 4,
    type: "image",
    category: "classroom",
    url: "https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=1200&auto=format&fit=crop",
    title: "Computer Lab Session",
    desc: "BCA students working on hands-on programming labs, writing algorithms and testing code."
  },
  {
    id: 5,
    type: "image",
    category: "events",
    url: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?q=80&w=1200&auto=format&fit=crop",
    title: "Tech Fest 'Zenith'",
    desc: "Students presenting project ideas and participating in national-level hackathons."
  },
  {
    id: 6,
    type: "image",
    category: "trips",
    url: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=1200&auto=format&fit=crop",
    title: "Class Trip to Munnar Hills",
    desc: "BCA students enjoying a weekend tour to the beautiful tea hills of Munnar, Kerala."
  },
  {
    id: 7,
    type: "video",
    category: "events",
    url: "https://assets.mixkit.co/videos/preview/mixkit-software-developer-working-on-his-code-42284-large.mp4",
    title: "BCA Code Hackathon Video",
    desc: "A brief recap of the 24-hour non-stop code development hackathon held at Marian College."
  },
  {
    id: 8,
    type: "video",
    category: "campus",
    url: "https://assets.mixkit.co/videos/preview/mixkit-drone-shot-of-scenery-in-kerala-india-34224-large.mp4",
    title: "Kuttikkanam Misty Hills Drone View",
    desc: "Aerial view capturing the breathtaking campus environment of Marian College Kuttikkanam."
  }
];

const certificatesData = [
  {
    id: 1,
    title: "AWS Cloud Practitioner Certified",
    recipient: "Jerit Tomy & 12 Student Peers",
    type: "student",
    issuer: "Amazon Web Services (AWS)",
    date: "Feb 2026",
    badge: "https://images.unsplash.com/photo-1618477388954-7852f32655ec?q=80&w=200&auto=format&fit=crop"
  },
  {
    id: 2,
    title: "Red Hat Certified System Administrator (RHCSA)",
    recipient: "Alan Joseph & 8 Student Peers",
    type: "student",
    issuer: "Red Hat Academy",
    date: "Nov 2025",
    badge: "https://images.unsplash.com/photo-1607799279861-4dd421887fb3?q=80&w=200&auto=format&fit=crop"
  },
  {
    id: 3,
    title: "Elite Gold NPTEL - Python for Data Science",
    recipient: "Sneha Maria George & 15 Student Peers",
    type: "student",
    issuer: "SWAYAM NPTEL / IIT Madras",
    date: "Dec 2025",
    badge: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=200&auto=format&fit=crop"
  },
  {
    id: 4,
    title: "Google Cloud Platform Fundamentals Certification",
    recipient: "Prof. Winny Sebastian",
    type: "faculty",
    issuer: "Google Cloud Academy",
    date: "Aug 2025",
    badge: "https://images.unsplash.com/photo-1573164713988-8665fc963095?q=80&w=200&auto=format&fit=crop"
  },
  {
    id: 5,
    title: "Best BCA Department Award (South India Region)",
    recipient: "Marian College BCA Department",
    type: "faculty",
    issuer: "Computer Society of India (CSI)",
    date: "Jan 2026",
    badge: "https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=200&auto=format&fit=crop"
  }
];
