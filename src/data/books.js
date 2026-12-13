/* ==========================================================================
   EMERTA LIBRARY (እመርታ ቤተ መጽሐፍት) — SAMPLE BOOK CATALOG (src/data/books.js)
   ==========================================================================
   NOTICE: All 29 entries below are SAMPLE PLACEHOLDER DATA for demonstration.
   Replace them with Emerta Library's verified catalog records before launch.

   HOW STAFF CAN ADD BOOKS OR CONVERT A SPREADSHEET (Excel / Google Sheets):
   1. Prepare columns in your spreadsheet in this exact order:
      id | title | author | category | language | year | shelf | status | description
   2. Valid `category` values:
      "Fiction", "History", "Science", "Technology",
      "Education and Exam Prep", "Children", "Religion",
      "Reference", "Politics and Economics"
   3. Valid `language` values:
      "Amharic", "Afaan Oromoo", "Somali", "Tigrinya", "English"
   4. Valid `status` values:
      "available", "borrowed", "reference"
   5. Export the sheet as CSV, convert each row into a JS object `{ ... }`
      inside `export const BOOKS = [ ... ]`, and save this file.
   ========================================================================== */

export const BOOKS = [
  {
    id: "BK-001",
    title: "መደመር (Medemer)",
    author: "Dr. Abiy Ahmed",
    category: "Politics and Economics",
    language: "Amharic",
    year: 2019,
    shelf: "F1-POL-012",
    status: "available",
    description: "Foundational Ethiopian political and civic philosophy work whose book proceeds helped fund public libraries including Emerta Library.",
    cover: ""
  },
  {
    id: "BK-002",
    title: "ፍቅር እስከ መቃብር (Fiker Eske Mekabir)",
    author: "Haddis Alemayehu",
    category: "Fiction",
    language: "Amharic",
    year: 1966,
    shelf: "F1-FIC-001",
    status: "available",
    description: "Classic Amharic literary novel exploring love, justice, and social transformation in twentieth-century Ethiopia.",
    cover: ""
  },
  {
    id: "BK-003",
    title: "Oromiyaa: Seenaa fi Aadaa (Sample)",
    author: "Bariisoo Tolasaa",
    category: "History",
    language: "Afaan Oromoo",
    year: 2018,
    shelf: "F1-HIS-041",
    status: "available",
    description: "Introductory cultural and historical survey written in Qubee Afaan Oromoo for secondary and university students.",
    cover: ""
  },
  {
    id: "BK-004",
    title: "Xidda Seenaa Ba'e (Sample)",
    author: "Caalaa Abbaa Gadaa",
    category: "Fiction",
    language: "Afaan Oromoo",
    year: 2021,
    shelf: "F1-FIC-088",
    status: "borrowed",
    description: "Contemporary Afaan Oromoo fiction exploring youth resilience and community heritage in eastern Ethiopia.",
    cover: ""
  },
  {
    id: "BK-005",
    title: "A History of Modern Ethiopia (1855–1991)",
    author: "Bahru Zewde",
    category: "History",
    language: "English",
    year: 2001,
    shelf: "F2-HIS-014",
    status: "reference",
    description: "Comprehensive academic history textbook widely referenced by Dire Dawa University history and social science students.",
    cover: ""
  },
  {
    id: "BK-006",
    title: "University Physics with Modern Physics",
    author: "Hugh D. Young & Roger A. Freedman",
    category: "Science",
    language: "English",
    year: 2020,
    shelf: "F2-SCI-102",
    status: "available",
    description: "Standard undergraduate physics textbook covering mechanics, thermodynamics, electromagnetism, optics, and quantum concepts.",
    cover: ""
  },
  {
    id: "BK-007",
    title: "Clean Code: A Handbook of Agile Software Craftsmanship",
    author: "Robert C. Martin",
    category: "Technology",
    language: "English",
    year: 2008,
    shelf: "F2-TEC-019",
    status: "available",
    description: "Practical engineering guide for software students on writing readable, maintainable, well-structured code.",
    cover: ""
  },
  {
    id: "BK-008",
    title: "Grade 12 National Exam Biology & Chemistry Review (Sample)",
    author: "Dire Dawa Educators Collective",
    category: "Education and Exam Prep",
    language: "English",
    year: 2024,
    shelf: "F1-EDU-005",
    status: "available",
    description: "Structured practice questions, worked solutions, and concept summaries tailored for Ethiopian Grade 12 national exams.",
    cover: ""
  },
  {
    id: "BK-009",
    title: "የ8ኛ እና 12ኛ ክፍል የሂሳብ መለማመጃ (Sample Math Prep)",
    author: "አበበ ካሳሁን",
    category: "Education and Exam Prep",
    language: "Amharic",
    year: 2023,
    shelf: "F1-EDU-022",
    status: "available",
    description: "Step-by-step algebra, geometry, and calculus problem sets prepared for Ethiopian high school students.",
    cover: ""
  },
  {
    id: "BK-010",
    title: "ተረት ተረት የልጆች ታሪኮች (Sample Folktales)",
    author: "ሰላም ታደሰ",
    category: "Children",
    language: "Amharic",
    year: 2022,
    shelf: "F1-CHD-004",
    status: "available",
    description: "Illustrated collection of Ethiopian proverbs and gentle bedtime stories for young readers ages 6–11.",
    cover: ""
  },
  {
    id: "BK-011",
    title: "Sheekoo Daa'immanii: Leencaa fi Qamalee (Sample)",
    author: "Faaxumaa Hasan",
    category: "Children",
    language: "Afaan Oromoo",
    year: 2020,
    shelf: "F1-CHD-018",
    status: "available",
    description: "Playful animal fables in Afaan Oromoo teaching kindness, curiosity, and teamwork for early readers.",
    cover: ""
  },
  {
    id: "BK-012",
    title: "Sheekooyinka Carruurta ee Soomaalida (Sample)",
    author: "Axmed Warsame",
    category: "Children",
    language: "Somali",
    year: 2019,
    shelf: "F1-CHD-029",
    status: "available",
    description: "Traditional Somali children's stories highlighting generosity, wisdom, and respect for elders.",
    cover: ""
  },
  {
    id: "BK-013",
    title: "Taariikhda Geeska Afrika (Sample Horn History)",
    author: "Xasan Cabdullaahi",
    category: "History",
    language: "Somali",
    year: 2017,
    shelf: "F2-HIS-077",
    status: "reference",
    description: "Regional historical overview of trade routes, cities, and cultural exchange across the Horn of Africa.",
    cover: ""
  },
  {
    id: "BK-014",
    title: "መጽሐፈ ምሳሌ እና የሥነ-ምግባር ትምህርት (Sample)",
    author: "ሊቀ ጠበብት ገብረ ሕይወት",
    category: "Religion",
    language: "Amharic",
    year: 2015,
    shelf: "F2-REL-008",
    status: "reference",
    description: "Study of Ethiopian ecclesiastical literature, moral philosophy, and manuscript traditions.",
    cover: ""
  },
  {
    id: "BK-015",
    title: "መሰረታዊ ትግርኛ ሰዋስውን ጽሑፍን (Sample Tigrinya Guide)",
    author: "ተስፋይ ገብረመድህን",
    category: "Reference",
    language: "Tigrinya",
    year: 2016,
    shelf: "F2-REF-031",
    status: "available",
    description: "Comprehensive Tigrinya grammar and composition reference manual for students and language learners.",
    cover: ""
  },
  {
    id: "BK-016",
    title: "ታሪኽን ባህልን ትግርኛ (Sample Tigrinya Heritage)",
    author: "ሃይለሚካኤል ኣብርሃ",
    category: "History",
    language: "Tigrinya",
    year: 2020,
    shelf: "F2-HIS-063",
    status: "borrowed",
    description: "Historical essays on northern Ethiopian oral poetry, architecture, and community traditions.",
    cover: ""
  },
  {
    id: "BK-017",
    title: "Amharic–English–Afaan Oromoo Trilingual Dictionary (Sample)",
    author: "Ethiopian Languages Academy",
    category: "Reference",
    language: "English",
    year: 2022,
    shelf: "F1-REF-001",
    status: "reference",
    description: "Desk dictionary pairing everyday and academic vocabulary across English, Amharic, and Afaan Oromoo.",
    cover: ""
  },
  {
    id: "BK-018",
    title: "Introduction to Algorithms (CLRS)",
    author: "Thomas H. Cormen et al.",
    category: "Technology",
    language: "English",
    year: 2022,
    shelf: "F2-TEC-003",
    status: "reference",
    description: "Essential computer science reference covering data structures, graph algorithms, and complexity analysis.",
    cover: ""
  },
  {
    id: "BK-019",
    title: "Campbell Biology",
    author: "Lisa A. Urry et al.",
    category: "Science",
    language: "English",
    year: 2021,
    shelf: "F2-SCI-015",
    status: "available",
    description: "Detailed life-sciences textbook spanning cellular biology, genetics, evolution, and ecology.",
    cover: ""
  },
  {
    id: "BK-020",
    title: "Principles of Macroeconomics",
    author: "N. Gregory Mankiw",
    category: "Politics and Economics",
    language: "English",
    year: 2020,
    shelf: "F2-POL-027",
    status: "available",
    description: "Accessible introduction to national income, inflation, monetary policy, and international trade.",
    cover: ""
  },
  {
    id: "BK-021",
    title: "ኦሮማይ (Oromay)",
    author: "Bealu Girma",
    category: "Fiction",
    language: "Amharic",
    year: 1983,
    shelf: "F1-FIC-019",
    status: "borrowed",
    description: "Celebrated Amharic literary work portraying journalism, conscience, and human complexity.",
    cover: ""
  },
  {
    id: "BK-022",
    title: "Qophii Qormaata Biyyaalessaa: Saayinsii Uumamaa (Sample)",
    author: "Gammachuu Dhaabaa",
    category: "Education and Exam Prep",
    language: "Afaan Oromoo",
    year: 2023,
    shelf: "F1-EDU-045",
    status: "available",
    description: "Natural sciences exam review workbook in Afaan Oromoo with chapter tests and answer keys.",
    cover: ""
  },
  {
    id: "BK-023",
    title: "Barashada Cilmiga Kombiyuutarka (Sample CS Basics)",
    author: "Maxamed Cali",
    category: "Technology",
    language: "Somali",
    year: 2021,
    shelf: "F2-TEC-052",
    status: "available",
    description: "Beginner-friendly Somali guide to computer literacy, networking fundamentals, and web basics.",
    cover: ""
  },
  {
    id: "BK-024",
    title: "Comparative Interfaith Ethics in Ethiopia (Sample)",
    author: "Dr. Solomon Kebede",
    category: "Religion",
    language: "English",
    year: 2018,
    shelf: "F2-REL-019",
    status: "available",
    description: "Academic study of coexistence, hospitality, and shared moral traditions across Ethiopian faith communities.",
    cover: ""
  },
  {
    id: "BK-025",
    title: "Diinagdee fi Bulchiinsa Magaalaa (Sample Urban Economics)",
    author: "Lataa Mergaa",
    category: "Politics and Economics",
    language: "Afaan Oromoo",
    year: 2022,
    shelf: "F2-POL-044",
    status: "available",
    description: "Discussion of municipal planning, trade corridors, and sustainable urban growth in Ethiopia.",
    cover: ""
  },
  {
    id: "BK-026",
    title: "Chemistry: The Central Science",
    author: "Theodore L. Brown et al.",
    category: "Science",
    language: "English",
    year: 2018,
    shelf: "F2-SCI-049",
    status: "available",
    description: "Foundational chemistry reference covering atomic structure, stoichiometry, thermodynamics, and organic chemistry.",
    cover: ""
  },
  {
    id: "BK-027",
    title: "የድሬዳዋ ከተማ ታሪካዊ ቅርሶች (Sample Dire Dawa Heritage)",
    author: "ሙሉጌታ ተፈራ",
    category: "History",
    language: "Amharic",
    year: 2021,
    shelf: "F1-HIS-009",
    status: "reference",
    description: "Illustrated survey of Dire Dawa's railway heritage, historic architecture, and multicultural civic life.",
    cover: ""
  },
  {
    id: "BK-028",
    title: "Ethiopian Civil Code & Constitutional Law Compendium (Sample)",
    author: "Legal Reference Series",
    category: "Reference",
    language: "English",
    year: 2019,
    shelf: "F2-REF-012",
    status: "reference",
    description: "In-library legal reference volume for law students, researchers, and civic scholars.",
    cover: ""
  },
  {
    id: "BK-029",
    title: "Qaamuuska Af-Soomaaliga: Erayada ka' Soo Baxay Suugaanta (Sample)",
    author: "Cali Jaamac Rooble",
    category: "Reference",
    language: "Somali",
    year: 2022,
    shelf: "F1-REF-034",
    status: "available",
    description: "Somali vocabulary and literary usage guide covering classical proverbs, orthography, and modern academic terms.",
    cover: ""
  }
];
