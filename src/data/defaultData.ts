import {
  DoctorProfile,
  ConditionItem,
  ServiceItem,
  ProcedureItem,
  OrganInfo,
  BlogPost,
  VideoItem,
  TestimonialItem,
  FAQItem,
  GalleryItem,
  AppointmentRequest,
  ClinicSchedule,
  SectionConfig,
  ThemeSettings,
  SEOSettings,
  SocialLinks,
  MediaItem,
  HeroConfig,
  LiverCareConfig,
} from '../types';

export const initialDoctorProfile: DoctorProfile = {
  name: "Dr. Akash Gandotra",
  qualifications: "MBBS, MD Medicine, DM Hepatology (PGIMER)",
  designation: "Consultant — Gastroenterology & Hepatology Specialist",
  subspecialties: [
    "Clinical Hepatology & Liver Cirrhosis",
    "Fatty Liver & Metabolic Liver Disease",
    "Diagnostic & Therapeutic Endoscopy",
    "ERCP & Endoscopic Ultrasound (EUS)",
    "Inflammatory Bowel Disease & Functional GI"
  ],
  hospital: "Livasa Hospital",
  location: "Mohali (Chandigarh Tricity)",
  department: "Department of Gastroenterology, Hepatology & Digestive Sciences",
  languages: ["English", "Hindi", "Punjabi"],
  bioSummary: "Dr. Akash Gandotra is a DM Hepatology specialist from the prestigious PGIMER, Chandigarh. He provides comprehensive, evidence-informed consultation for liver diseases, complex gastrointestinal disorders, and advanced diagnostic endoscopy at Livasa Hospital, Mohali.",
  fullBio: [
    "Dr. Akash Gandotra earned his DM in Hepatology from the renowned Postgraduate Institute of Medical Education and Research (PGIMER), Chandigarh, having completed his MBBS and MD in Internal Medicine.",
    "His clinical focus spans acute and chronic liver conditions, fatty liver disease (NAFLD/MASLD), viral hepatitis, liver cirrhosis, portal hypertension, jaundice, and complex biliary-pancreatic disorders.",
    "Dr. Gandotra is committed to combining thorough diagnostic accuracy with compassionate, patient-centred care. He performs upper GI endoscopy, colonoscopy, ERCP, and endoscopic ultrasound (EUS) to deliver precise interventions and clear patient guidance."
  ],
  photos: {
    hero: "/uploads/ChatGPT_Image_Aug_10__2026__01-1789382536410-a7d16807.png",
    about: "/uploads/ChatGPT_Image_Aug_10__2026__01-1789382531204-65f957bc.png",
    cta: "https://images.unsplash.com/photo-1584467735815-f778f274e296?q=80&w=1000&auto=format&fit=crop",
    author: "/uploads/ChatGPT_Image_Aug_10__2026__01-1789382545834-efe8ac08.png",
    mobileHero: "/uploads/ChatGPT_Image_Aug_10__2026__01-1789382543256-55727c37.png"
  }
};

export const initialHeroConfig: HeroConfig = {
  eyebrow: "GASTROENTEROLOGY • HEPATOLOGY • ADVANCED ENDOSCOPY",
  mainHeadline: "Understand Your Gut. Protect Your Liver.",
  secondaryHeadline: "Precision Digestive & Hepatobiliary Care at Livasa Hospital, Mohali",
  supportingCopy: "Personalised, evidence-informed clinical evaluation for liver, digestive and biliary conditions with modern diagnostic and endoscopic approaches.",
  primaryCtaText: "Book Consultation",
  primaryCtaLink: "/appointment",
  secondaryCtaText: "Explore Clinical Care",
  secondaryCtaLink: "/services",
  backgroundImg: "/uploads/images__17_-1789382522219-facb8258.jpg",
  trustPills: [
    "DM Hepatology (PGIMER)",
    "Livasa Hospital, Mohali",
    "Advanced Endoscopy & ERCP",
    "Evidence-Informed Care"
  ]
};

export const initialConditions: ConditionItem[] = [
  {
    id: "fatty-liver",
    title: "Fatty Liver Disease (MASLD / NAFLD)",
    category: "Liver",
    shortDesc: "Excess fat accumulation in liver cells often linked to metabolic factors, requiring early staging and lifestyle guidance.",
    fullDesc: "Non-Alcoholic Fatty Liver Disease (now known as Metabolic Dysfunction-Associated Steatotic Liver Disease) can progress quietly without obvious initial symptoms. Timely clinical evaluation, FibroScan/elastography guidance, and lifestyle management prevent chronic fibrosis.",
    symptoms: ["Often asymptomatic in early stages", "Mild fatigue or sluggishness", "Right upper abdominal heaviness", "Elevated ALT / AST on routine health checks"],
    evaluationApproach: ["Liver Function Panel (LFT)", "Ultrasound Abdomen & Transient Elastography", "Metabolic Profile (Lipid / HbA1c)", "Personalised management protocol"],
    icon: "Activity",
    featured: true,
    order: 1
  },
  {
    id: "liver-cirrhosis",
    title: "Liver Cirrhosis & Portal Hypertension",
    category: "Liver",
    shortDesc: "Advanced fibrosis of the liver requiring structured management of portal hypertension and liver function support.",
    fullDesc: "Cirrhosis represents late-stage scarring of the liver tissue resulting from chronic liver disease (hepatitis, metabolic dysfunction, or alcohol-related). Comprehensive management focuses on preventing decompensation, managing ascites, and regular surveillance.",
    symptoms: ["Abdominal distension (ascites)", "Swelling of feet / legs (edema)", "Yellowish discoloration of eyes/skin", "Easy bruising or bleeding"],
    evaluationApproach: ["Clinical staging & Child-Pugh / MELD score", "Endoscopic screening for esophageal varices", "Routine ultrasound surveillance for HCC", "Dietary and medical optimization"],
    icon: "ShieldAlert",
    featured: true,
    order: 2
  },
  {
    id: "viral-hepatitis",
    title: "Viral Hepatitis (Hep B & Hep C)",
    category: "Liver",
    shortDesc: "Viral infections of the liver evaluated with viral load quantitative assays and direct-acting antiviral treatments.",
    fullDesc: "Hepatitis B and C require accurate serological and molecular assessment. Modern direct-acting antiviral therapies offer high cure rates for Hepatitis C and effective viral suppression for Hepatitis B.",
    symptoms: ["Jaundice", "Dark urine & clay-coloured stools", "Loss of appetite & nausea", "Joint pains & mild fever"],
    evaluationApproach: ["HBsAg, Anti-HCV serology", "HBV DNA / HCV RNA Viral Load PCR", "Liver stiffness quantification", "Customised antiviral regimen"],
    icon: "Microscope",
    featured: true,
    order: 3
  },
  {
    id: "jaundice-evaluation",
    title: "Jaundice & Abnormal Liver Tests",
    category: "Liver",
    shortDesc: "Systematic investigation of elevated bilirubin, transaminases, or alkaline phosphatase.",
    fullDesc: "Jaundice occurs when bilirubin levels rise due to hepatic dysfunction, biliary blockage (stones/strictures), or hemolysis. A focused medical diagnostic workup identifies the exact anatomical or metabolic etiology.",
    symptoms: ["Yellow sclera (eyes) and skin", "Intense itching (pruritus)", "Dark, tea-coloured urine", "Pale or clay-coloured stool"],
    evaluationApproach: ["Fractionated Bilirubin & LFTs", "Abdominal Ultrasound / MRCP", "Endoscopic evaluation if biliary obstruction suspected"],
    icon: "Eye",
    featured: true,
    order: 4
  },
  {
    id: "gerd-acid-reflux",
    title: "GERD & Acid Reflux",
    category: "Digestive",
    shortDesc: "Chronic backflow of gastric acid causing heartburn, regurgitation, and potential esophageal irritation.",
    fullDesc: "Gastroesophageal Reflux Disease occurs when the lower esophageal sphincter relaxes inappropriately. Accurate endoscopic visualization helps evaluate mucosal inflammation, hiatus hernia, and Barrett's esophagus.",
    symptoms: ["Heartburn after meals or lying down", "Acid regurgitation into throat", "Difficulty or discomfort swallowing", "Chronic dry cough or throat clearing"],
    evaluationApproach: ["Upper GI Endoscopy (EGD)", "Dietary & lifestyle modification planning", "Targeted anti-secretory medical therapy"],
    icon: "Flame",
    featured: true,
    order: 5
  },
  {
    id: "peptic-ulcer-disease",
    title: "Gastritis & Peptic Ulcers",
    category: "Digestive",
    shortDesc: "Erosions or sores in the lining of the stomach or duodenum, frequently related to H. pylori or NSAIDs.",
    fullDesc: "Gastric and duodenal ulcers cause localized upper abdominal burning and discomfort. High-definition endoscopy provides direct visualization, biopsy testing for Helicobacter pylori, and therapeutic intervention if required.",
    symptoms: ["Burning pain in upper stomach", "Bloating and feeling full quickly", "Nausea or vomiting", "Dark or tarry stool in severe cases"],
    evaluationApproach: ["Upper GI Endoscopy with biopsy", "Rapid Urease Test (RUT) for H. pylori", "Eradication therapy and mucosal healing"],
    icon: "FileText",
    featured: true,
    order: 6
  },
  {
    id: "ibs-digestive-disorders",
    title: "Irritable Bowel Syndrome (IBS) & Bloating",
    category: "Digestive",
    shortDesc: "Functional bowel disorder characterized by abdominal cramps, bloating, and altered bowel habits.",
    fullDesc: "IBS involves complex gut-brain interactions. Medical care focuses on systematic exclusion of organic pathology, dietary FODMAP adjustments, gut microbiome balance, and individualized motility regulators.",
    symptoms: ["Recurrent abdominal cramping relieved after bowel movement", "Alternating constipation and diarrhea", "Excessive gas and abdominal distension", "Mucus in stool without bleeding"],
    evaluationApproach: ["Comprehensive history and red-flag screening", "Stool calprotectin and routine blood tests", "Colonoscopy when clinically indicated", "Multidisciplinary dietary & lifestyle strategy"],
    icon: "Zap",
    featured: true,
    order: 7
  },
  {
    id: "ibd-crohns-colitis",
    title: "Inflammatory Bowel Disease (IBD)",
    category: "Digestive",
    shortDesc: "Chronic inflammation of the gastrointestinal tract including Ulcerative Colitis and Crohn's Disease.",
    fullDesc: "IBD requires close clinical monitoring, endoscopic mucosal assessment, and evidence-based therapeutic maintenance to achieve deep mucosal healing and prevent disease flares.",
    symptoms: ["Persistent diarrhea often with blood or mucus", "Tenesmus (urgent urge to evacuate)", "Unexplained weight loss", "Low-grade fever and fatigue"],
    evaluationApproach: ["Full Colonoscopy with ileoscopy & serial biopsies", "Fecal calprotectin monitoring", "Cross-sectional imaging (CT/MR enterography)", "Stepwise biologic & immunosuppressive therapies"],
    icon: "GitCommit",
    featured: true,
    order: 8
  },
  {
    id: "gallbladder-biliary",
    title: "Gallbladder & Biliary Disorders",
    category: "Biliary",
    shortDesc: "Evaluation of gallstones, choledocholithiasis, biliary strictures, and cholangitis.",
    fullDesc: "Biliary conditions often present as severe episodic right upper quadrant pain. Advanced therapeutic endoscopy (ERCP) allows extraction of common bile duct stones and stent placement for strictures.",
    symptoms: ["Sudden sharp pain in right upper abdomen radiating to back", "Fever with chills in cholangitis", "Jaundice associated with pain"],
    evaluationApproach: ["Ultrasound Abdomen & MRCP", "Therapeutic ERCP for bile duct clearance", "Surgical gastroenterology coordination"],
    icon: "Compass",
    featured: true,
    order: 9
  },
  {
    id: "pancreatic-disorders",
    title: "Acute & Chronic Pancreatitis",
    category: "Pancreas",
    shortDesc: "Inflammatory disorders of the pancreas affecting enzymatic digestion and endocrine function.",
    fullDesc: "Pancreatic evaluation requires high-resolution imaging and Endoscopic Ultrasound (EUS) for early parenchymal changes, pseudocysts, and ductal abnormalities.",
    symptoms: ["Severe central upper abdominal pain radiating to the back", "Worsening pain after meals", "Oily/greasy stools (steatorrhea) in chronic cases", "Unintended weight loss"],
    evaluationApproach: ["Serum Lipase / Amylase", "Contrast-enhanced CT & EUS evaluation", "Enzyme replacement and pain management plans"],
    icon: "Layers",
    featured: true,
    order: 10
  }
];

export const initialServices: ServiceItem[] = [
  {
    id: "hepatology-consultation",
    title: "Comprehensive Hepatology & Liver Care",
    subtitle: "DM Hepatology (PGIMER) Specialist Consultation",
    description: "In-depth diagnostic assessment and long-term therapeutic care for acute and chronic liver conditions, fatty liver, viral hepatitis, and cirrhosis management.",
    keyHighlights: [
      "Metabolic Fatty Liver (MASLD) Staging & Management",
      "Hepatitis B & C Antiviral Therapy",
      "Portal Hypertension & Ascites Management",
      "Post-Liver Transplant Evaluation & Care"
    ],
    category: "Hepatology",
    icon: "HeartHandshake",
    order: 1
  },
  {
    id: "gastroenterology-care",
    title: "Gastroenterology & Digestive Medicine",
    subtitle: "Upper & Lower GI Health Optimization",
    description: "Evidence-informed diagnosis of GERD, peptic ulcers, chronic dyspepsia, IBS, celiac disease, and inflammatory bowel disorders (Ulcerative Colitis & Crohn's).",
    keyHighlights: [
      "Chronic Acid Reflux & Dyspepsia Management",
      "Irritable Bowel Syndrome (IBS) Structured Protocols",
      "IBD Mucosal Healing & Biologics Monitoring",
      "Unexplained Weight Loss & Malabsorption Workup"
    ],
    category: "Gastroenterology",
    icon: "Stethoscope",
    order: 2
  },
  {
    id: "diagnostic-endoscopy",
    title: "Advanced Diagnostic Endoscopy",
    subtitle: "High-Definition Mucosal Visualization",
    description: "Painless, precise visual evaluation of the esophagus, stomach, duodenum, and colon with modern high-definition endoscopy and narrow-band imaging.",
    keyHighlights: [
      "Upper GI Endoscopy (EGD) for Acidity & Ulcers",
      "Diagnostic & Screening Colonoscopy",
      "Targeted Biopsies & Rapid Urease Testing",
      "Comfortable Sedation Protocols"
    ],
    category: "Endoscopy",
    icon: "Eye",
    order: 3
  },
  {
    id: "therapeutic-ercp-eus",
    title: "Specialized ERCP & Endoscopic Ultrasound (EUS)",
    subtitle: "Minimally Invasive Biliary & Pancreatic Procedures",
    description: "Specialized endoscopic techniques for the evaluation and therapeutic management of bile duct stones, biliary strictures, and pancreatic parenchymal imaging.",
    keyHighlights: [
      "ERCP for Common Bile Duct (CBD) Stone Extraction",
      "Biliary Stenting for Jaundice & Strictures",
      "Diagnostic Endoscopic Ultrasound (EUS)",
      "EUS-guided Fine Needle Aspiration / Biopsy (FNA/FNB)"
    ],
    category: "Specialized",
    icon: "Activity",
    order: 4
  }
];

export const initialProcedures: ProcedureItem[] = [
  {
    id: "upper-gi-endoscopy",
    title: "Upper GI Endoscopy (Gastroscopy / EGD)",
    shortDesc: "Direct optical examination of the esophagus, stomach, and initial part of the small intestine.",
    fullDesc: "An Upper GI Endoscopy uses a thin, flexible tube with a high-definition camera and light source to evaluate symptoms such as persistent heartburn, difficulty swallowing, upper abdominal pain, or unexplained bleeding. It enables precise mucosal evaluation and tissue biopsy.",
    category: "Diagnostic",
    preparation: [
      "Fasting for at least 6 to 8 hours prior to the procedure",
      "Inform the medical team of blood thinners or diabetes medications",
      "Arrange for an accompanying person if sedation is administered"
    ],
    procedureSteps: [
      "Application of a local throat numbing spray or light intravenous sedation",
      "Gentle insertion of the endoscope while monitoring vital signs",
      "Inspection of the esophageal, gastric, and duodenal lining",
      "Biopsy samples taken painlessly if clinically indicated"
    ],
    durationMinutes: "15 - 20 minutes",
    anesthesiaType: "Local throat spray or conscious sedation",
    order: 1
  },
  {
    id: "colonoscopy",
    title: "Diagnostic & Therapeutic Colonoscopy",
    shortDesc: "Complete examination of the large intestine and terminal ileum for diagnostic and preventive screening.",
    fullDesc: "Colonoscopy is the gold standard for evaluating chronic diarrhea, rectal bleeding, unexplained changes in bowel habits, and screening for colonic polyps. Polyps can often be removed during the same session (polypectomy).",
    category: "Diagnostic",
    preparation: [
      "Bowel preparation solution taken the day prior as instructed",
      "Clear liquid diet for 24 hours preceding the examination",
      "Hydration maintenance and medication adjustment guidance"
    ],
    procedureSteps: [
      "Patient placed in a comfortable left lateral position with sedation",
      "Careful advancement of the colonoscope through the entire colon to the cecum",
      "Detailed mucosal inspection on withdrawal with image documentation",
      "Polyp removal or biopsy if indicated"
    ],
    durationMinutes: "25 - 35 minutes",
    anesthesiaType: "Monitored conscious sedation",
    order: 2
  },
  {
    id: "ercp",
    title: "Endoscopic Retrograde Cholangiopancreatography (ERCP)",
    shortDesc: "Specialized technique combining endoscopy and fluoroscopy to treat biliary and pancreatic duct disorders.",
    fullDesc: "ERCP is primarily a therapeutic intervention used to relieve bile duct blockages caused by gallstones, strictures, or tumors. Under X-ray guidance, small instruments are passed through the endoscope to remove stones, perform sphincterotomy, or place stents.",
    category: "Therapeutic",
    preparation: [
      "Strict overnight fasting (8 hours)",
      "Coagulation profile (PT/INR) and renal function review prior to procedure",
      "Specific medication adjustments under clinical supervision"
    ],
    procedureSteps: [
      "Side-viewing duodenoscope advanced into the duodenum",
      "Cannulation of the major duodenal papilla / ampulla of Vater",
      "Contrast injection under fluoroscopy to map biliary anatomy",
      "Sphincterotomy, balloon extraction of stones, or stent placement"
    ],
    durationMinutes: "30 - 60 minutes",
    anesthesiaType: "Deep sedation or general anesthesia",
    order: 3
  },
  {
    id: "eus",
    title: "Endoscopic Ultrasound (EUS)",
    shortDesc: "Combines endoscopy and high-frequency ultrasound to image deep layers of the GI wall and surrounding organs.",
    fullDesc: "EUS provides detailed ultrasound images of the pancreas, bile ducts, gallbladder, liver, and mediastinal lymph nodes from within the digestive tract. It allows precise needle sampling (FNA/FNB) with minimal invasiveness.",
    category: "Advanced",
    preparation: [
      "Fasting for at least 6 to 8 hours",
      "Pre-procedure clinical and laboratory evaluation",
      "Review of prior CT / MRI imaging"
    ],
    procedureSteps: [
      "Endoscope with ultrasound transducer at the tip guided to target area",
      "High-resolution acoustic imaging of pancreatic and biliary structures",
      "Real-time ultrasound-guided fine needle aspiration if tissue confirmation is needed"
    ],
    durationMinutes: "30 - 45 minutes",
    anesthesiaType: "Conscious sedation",
    order: 4
  }
];

export const initialOrgans: OrganInfo[] = [
  {
    id: "liver",
    name: "Liver",
    latinName: "Hepar",
    role: "Central metabolic hub, bile synthesis & filtration",
    description: "The largest internal organ, responsible for processing nutrients, synthesizing vital proteins and clotting factors, producing bile for fat digestion, and breaking down toxins and metabolic byproducts.",
    commonEvaluations: ["Liver Function Tests (ALT, AST, Bilirubin)", "Transient Elastography (FibroScan)", "Ultrasound & Contrast Imaging", "Viral Serologies & Autoimmune Markers"],
    careTips: ["Maintain balanced body weight", "Limit refined sugars and processed fats", "Avoid unnecessary over-the-counter medications", "Periodic screening if risk factors are present"],
    color: "#007F80"
  },
  {
    id: "gallbladder",
    name: "Gallbladder & Biliary Ducts",
    latinName: "Vesica Biliaris",
    role: "Bile storage, concentration & transport",
    description: "A pear-shaped organ beneath the liver that stores and concentrates bile produced by hepatic cells. Bile ducts transport bile to the duodenum during meal digestion.",
    commonEvaluations: ["Abdominal Ultrasound for Calculi", "MRCP (Magnetic Resonance Cholangiopancreatography)", "Therapeutic ERCP for Duct Stones"],
    careTips: ["Adequate dietary fiber intake", "Avoid rapid drastic weight loss", "Prompt evaluation for right upper quadrant pain"],
    color: "#C6A674"
  },
  {
    id: "pancreas",
    name: "Pancreas",
    latinName: "Pancreas",
    role: "Enzyme secretion (Exocrine) & Insulin regulation (Endocrine)",
    description: "An elongated glandular organ behind the stomach producing digestive enzymes (amylase, lipase, proteases) and vital metabolic hormones including insulin and glucagon.",
    commonEvaluations: ["Serum Lipase and Amylase", "Endoscopic Ultrasound (EUS)", "Cross-sectional CT / MRI abdomen"],
    careTips: ["Avoid tobacco and heavy alcohol intake", "Manage triglyceride levels", "Early medical check for persistent central back/abdominal pain"],
    color: "#007F80"
  },
  {
    id: "stomach",
    name: "Stomach & Esophagus",
    latinName: "Gaster & Esophagus",
    role: "Food transport, acid secretion & protein breakdown",
    description: "The upper digestive corridor where swallowed food is mixed with gastric acid and digestive enzymes before being metered into the small intestine.",
    commonEvaluations: ["High-Definition Upper GI Endoscopy (EGD)", "Rapid Urease Test for H. pylori", "Biopsy for mucosal histology"],
    careTips: ["Eat smaller, regular meals", "Avoid lying down immediately after eating", "Limit excessive caffeine, spicy and oily foods"],
    color: "#081C2C"
  },
  {
    id: "intestines",
    name: "Intestines (Small & Large Colon)",
    latinName: "Intestinum Tenue & Colon",
    role: "Nutrient absorption, water balance & gut microbiome",
    description: "The small intestine absorbs vital vitamins, minerals, and caloric nutrients. The colon reabsorbs water and houses trillions of beneficial microorganisms.",
    commonEvaluations: ["Diagnostic Colonoscopy", "Stool Calprotectin & Occult Blood", "Celiac Serology (tTG IgA)"],
    careTips: ["Daily dietary hydration", "High prebiotic and soluble fiber foods", "Prompt evaluation for rectal bleeding or unexplained bowel changes"],
    color: "#007F80"
  }
];

export const initialBlogs: BlogPost[] = [
  {
    id: "understanding-fatty-liver-2026",
    slug: "understanding-fatty-liver-disease",
    title: "Understanding Fatty Liver: Why Early Detection Matters",
    excerpt: "Fatty liver disease (MASLD) often develops silently without pronounced symptoms. Learn how timely evaluation and lifestyle adjustments protect long-term liver health.",
    content: `
### What is Fatty Liver Disease?

Metabolic Dysfunction-Associated Steatotic Liver Disease (MASLD), historically known as Non-Alcoholic Fatty Liver Disease (NAFLD), occurs when excess fat accumulates in liver cells (hepatocytes). In its early stages, it is known as simple steatosis.

### Why Does It Often Go Unnoticed?

The liver has remarkable functional reserves and contains few pain-sensing nerve fibers within its internal tissue. Consequently, individuals with early-stage fatty liver rarely experience sharp pain. Mild fatigue, a sense of sluggishness, or vague right upper quadrant fullness may be the only subtle signs.

### Key Factors Associated with Fatty Liver

* **Metabolic Health:** Insulin resistance, elevated fasting blood sugar, or prediabetes.
* **Lipid Profile:** Elevated triglycerides and low HDL cholesterol.
* **Body Composition:** Increased abdominal or visceral adiposity.
* **Sedentary Habits:** Low daily physical activity levels.

### How Is It Evaluated Clinically?

1. **Liver Function Tests (LFTs):** Monitoring ALT, AST, and GGT levels.
2. **Ultrasound Abdomen:** Standard initial visual screening for echogenicity.
3. **Transient Elastography (FibroScan):** Measures controlled attenuation parameter (CAP for fat) and liver stiffness (for fibrosis staging).

### Positive Steps for Liver Protection

Lifestyle changes remain the cornerstone of managing steatotic liver disease:
* Engaging in 150 minutes of moderate aerobic activity weekly.
* Adopting a Mediterranean-style dietary pattern rich in whole grains, legumes, vegetables, and healthy fats.
* Minimizing added sugars, high-fructose corn syrups, and refined carbohydrates.
* Consulting a specialist for personalised monitoring and structured guidance.
    `,
    category: "Fatty Liver",
    author: "Dr. Akash Gandotra",
    authorRole: "DM Hepatology (PGIMER), Gastroenterologist",
    date: "August 2026",
    readTime: "5 min read",
    coverImage: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=800&auto=format&fit=crop",
    tags: ["Liver Health", "Fatty Liver", "Metabolic Health", "Prevention"],
    status: "published",
    featured: true
  },
  {
    id: "when-to-evaluate-persistent-acidity",
    slug: "when-to-evaluate-persistent-acidity",
    title: "Persistent Acidity & GERD: When Should You Consult a Specialist?",
    excerpt: "Occasional acidity is common, but recurrent reflux, nighttime heartburn, or difficulty swallowing warrant formal medical evaluation.",
    content: `
### The Difference Between Occasional Indigestion and GERD

Occasional acid reflux after a heavy or spicy meal is a frequent experience. However, when acid regurgitation occurs multiple times a week or interferes with sleep, it may indicate Gastroesophageal Reflux Disease (GERD).

### Red Flag Symptoms Warranting Prompt Assessment

* **Dysphagia:** Sensation of food sticking in the chest or painful swallowing.
* **Unintended Weight Loss:** Losing weight without active dieting.
* **Recurrent Vomiting:** Especially if accompanied by dark or coffee-ground material.
* **Anemia or Fatigue:** Low hemoglobin or persistent weakness.
* **Nocturnal Cough or Hoarseness:** Acid reaching the upper airway during sleep.

### Role of High-Definition Upper GI Endoscopy

An upper endoscopy provides direct, high-definition inspection of the esophageal lining to evaluate for:
* Reflux esophagitis (mucosal breaks and grading).
* Hiatus hernia (weakness in the diaphragmatic opening).
* Peptic strictures or narrowing.
* Barrett's esophagus (cellular changes requiring regular surveillance).

A structured consultation ensures appropriate medication dosing and dietary optimization tailored to your individual physiology.
    `,
    category: "Acidity & GERD",
    author: "Dr. Akash Gandotra",
    authorRole: "DM Hepatology (PGIMER), Gastroenterologist",
    date: "August 2026",
    readTime: "4 min read",
    coverImage: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?q=80&w=800&auto=format&fit=crop",
    tags: ["GERD", "Acidity", "Endoscopy", "Digestive Health"],
    status: "published",
    featured: true
  },
  {
    id: "demystifying-ercp-and-eus",
    slug: "demystifying-ercp-and-eus",
    title: "Demystifying Advanced Endoscopy: How ERCP and EUS Work",
    excerpt: "A clear, educational overview of how modern endoscopic ultrasound and ERCP assist in managing bile duct stones and pancreatic conditions.",
    content: `
### Bridging Diagnostic Imaging and Therapeutic Precision

Advances in flexible endoscopy allow gastroenterologists and hepatologists to evaluate and treat complex biliary and pancreatic disorders without large surgical incisions.

### Understanding ERCP (Endoscopic Retrograde Cholangiopancreatography)

ERCP combines flexible endoscopy with real-time X-ray fluoroscopy:
* A specialized side-viewing endoscope is guided to the duodenum.
* Small cannulas inject contrast medium into the biliary or pancreatic ducts.
* Common bile duct stones can be extracted using baskets or retrieval balloons.
* Stents can be placed to maintain bile flow and relieve jaundice caused by strictures.

### Understanding EUS (Endoscopic Ultrasound)

EUS places a miniature ultrasound probe at the tip of the endoscope:
* Because the probe is positioned directly inside the stomach or duodenum, it captures extraordinarily detailed images of the pancreas, gallbladder, and bile ducts without interference from abdominal gas or subcutaneous tissue.
* It allows high-precision fine-needle aspiration (FNA/FNB) for tissue diagnosis when necessary.

Both procedures are performed in dedicated suites with attentive patient monitoring and specialized clinical protocols.
    `,
    category: "Endoscopy",
    author: "Dr. Akash Gandotra",
    authorRole: "DM Hepatology (PGIMER), Gastroenterologist",
    date: "July 2026",
    readTime: "6 min read",
    coverImage: "https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=800&auto=format&fit=crop",
    tags: ["ERCP", "EUS", "Biliary Care", "Pancreas", "Advanced Endoscopy"],
    status: "published",
    featured: false
  }
];

export const initialVideos: VideoItem[] = [
  {
    id: "video-1",
    title: "Understanding Fatty Liver & Metabolic Health",
    category: "Liver Care",
    duration: "4:15",
    thumbnailUrl: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=600&auto=format&fit=crop",
    videoUrl: "https://www.youtube.com",
    description: "Dr. Akash Gandotra discusses early staging of steatotic liver disease, lifestyle interventions, and when to seek medical evaluation.",
    featured: true
  },
  {
    id: "video-2",
    title: "Demystifying Upper GI Endoscopy: What to Expect",
    category: "Procedures Explained",
    duration: "3:40",
    thumbnailUrl: "https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=600&auto=format&fit=crop",
    videoUrl: "https://www.youtube.com",
    description: "A patient-friendly explanation of endoscopy preparation, comfort measures, and the diagnostic value of direct mucosal visualization.",
    featured: true
  },
  {
    id: "video-3",
    title: "Digestive Symptoms: When Is It More Than Acidity?",
    category: "Digestive Health",
    duration: "5:10",
    thumbnailUrl: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?q=80&w=600&auto=format&fit=crop",
    videoUrl: "https://www.youtube.com",
    description: "Recognizing red flag digestive symptoms that warrant comprehensive specialist review.",
    featured: false
  }
];

export const initialTestimonials: TestimonialItem[] = [
  {
    id: "test-1",
    patientName: "Patient Consultation Note",
    conditionCare: "Fatty Liver & Metabolic Evaluation",
    review: "Dr. Akash Gandotra provided exceptional clarity regarding my fatty liver staging. His detailed explanations and step-by-step guidance on diet and liver monitoring gave me immense confidence in my health journey.",
    rating: 5,
    date: "August 2026",
    verified: true,
    featured: true
  },
  {
    id: "test-2",
    patientName: "Patient Experience",
    conditionCare: "Upper GI Endoscopy & Acidity Workup",
    review: "The endoscopy procedure at Livasa Hospital was remarkably smooth and comfortable. Dr. Gandotra took the time to review the images with me immediately afterwards, explaining the findings without unnecessary panic.",
    rating: 5,
    date: "July 2026",
    verified: true,
    featured: true
  },
  {
    id: "test-3",
    patientName: "Clinical Case Review",
    conditionCare: "Jaundice & Biliary Management",
    review: "Thorough clinical approach and deep knowledge of hepatology. We are grateful for Dr. Gandotra's swift diagnostic evaluation and reassuring bedside manner during our father's hospitalization.",
    rating: 5,
    date: "June 2026",
    verified: true,
    featured: true
  }
];

export const initialFAQs: FAQItem[] = [
  {
    id: "faq-1",
    question: "What is fatty liver disease and does it always produce symptoms?",
    answer: "Fatty liver disease (MASLD/NAFLD) is the accumulation of excess fat within liver cells. In its early stages, it frequently produces no noticeable symptoms and is often detected incidentally through routine blood tests (elevated ALT/AST) or abdominal ultrasound. Early clinical evaluation helps determine whether inflammation or fibrosis is present.",
    category: "Liver Care",
    order: 1
  },
  {
    id: "faq-2",
    question: "When should persistent acidity or indigestion be checked by a doctor?",
    answer: "You should seek medical evaluation if acidity occurs more than twice a week, does not respond to standard over-the-counter antacids, disturbs your sleep, or is accompanied by red-flag symptoms such as difficulty swallowing, unexplained weight loss, persistent vomiting, or anemia.",
    category: "General",
    order: 2
  },
  {
    id: "faq-3",
    question: "Is an Upper GI Endoscopy painful?",
    answer: "An Upper GI Endoscopy is generally well-tolerated. A local anesthetic spray numbs the back of your throat to minimize the gag reflex, and mild conscious sedation can be administered to ensure you remain relaxed and comfortable throughout the 10-15 minute procedure.",
    category: "Endoscopy & Procedures",
    order: 3
  },
  {
    id: "faq-4",
    question: "What is the difference between an Endoscopy, ERCP, and EUS?",
    answer: "A standard Upper Endoscopy visualizes the mucosal lining of the esophagus, stomach, and duodenum. ERCP (Endoscopic Retrograde Cholangiopancreatography) is a specialized therapeutic procedure using X-ray fluoroscopy to remove bile duct stones or place stents. EUS (Endoscopic Ultrasound) places an ultrasound scanner inside the digestive tract to generate high-resolution cross-sectional images of the pancreas and surrounding deep tissue.",
    category: "Endoscopy & Procedures",
    order: 4
  },
  {
    id: "faq-5",
    question: "How do I prepare for a liver or gastroenterology consultation?",
    answer: "Please bring all recent laboratory test results (especially Liver Function Tests, Complete Blood Count, and Lipid Profile), abdominal ultrasounds or CT/MRI scan discs and reports, and a complete list of your current medications and supplements.",
    category: "Appointments",
    order: 5
  },
  {
    id: "faq-6",
    question: "What are the common causes of elevated liver enzymes on routine health checks?",
    answer: "Elevated liver enzymes (such as ALT, AST, Alkaline Phosphatase, or GGT) can be caused by metabolic fatty liver, viral hepatitis (B or C), certain prescription or over-the-counter medications, alcohol consumption, autoimmune liver conditions, or gallstones. A systematic hepatology evaluation identifies the precise cause.",
    category: "Liver Care",
    order: 6
  }
];

export const initialGallery: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Advanced Endoscopy Suite",
    category: "Endoscopy Suite",
    imageUrl: "https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=800&auto=format&fit=crop",
    caption: "Modern high-definition endoscopic and fluoroscopic imaging facilities at Livasa Hospital, Mohali."
  },
  {
    id: "gal-2",
    title: "Doctor Consultation Room",
    category: "Consultation",
    imageUrl: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=800&auto=format&fit=crop",
    caption: "Quiet, dedicated clinical space for in-depth patient discussion and personalised care planning."
  },
  {
    id: "gal-3",
    title: "Livasa Hospital Facility",
    category: "Clinical Facility",
    imageUrl: "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?q=80&w=800&auto=format&fit=crop",
    caption: "State-of-the-art multi-speciality tertiary healthcare infrastructure in Mohali, Punjab."
  },
  {
    id: "gal-4",
    title: "Patient Education & Diagnostic Review",
    category: "Patient Education",
    imageUrl: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=800&auto=format&fit=crop",
    caption: "Empowering patients through clear visual explanations of digestive and liver health."
  }
];

export const initialClinicSchedule: ClinicSchedule = {
  isOpenOverride: "AUTO",
  hospitalName: "Livasa Hospital",
  opdRoom: "OPD Block, Room No. 20 — Department of Gastroenterology & Hepatology",
  address: "Sector 71, Mohali, Punjab 160071 (Chandigarh Tricity)",
  city: "Mohali, Punjab",
  phone: "+91 172 500 0000",
  whatsapp: "+91 98765 43210",
  email: "dr.akashgandotra@livasa.com",
  googleMapsUrl: "https://maps.google.com/?q=Livasa+Hospital+Mohali",
  scheduleDays: [
    { day: "Monday", isOpen: true, openTime: "09:00", closeTime: "17:00" },
    { day: "Tuesday", isOpen: true, openTime: "09:00", closeTime: "17:00" },
    { day: "Wednesday", isOpen: true, openTime: "09:00", closeTime: "17:00" },
    { day: "Thursday", isOpen: true, openTime: "09:00", closeTime: "17:00" },
    { day: "Friday", isOpen: true, openTime: "09:00", closeTime: "17:00" },
    { day: "Saturday", isOpen: true, openTime: "09:00", closeTime: "14:00" },
    { day: "Sunday", isOpen: false, openTime: "Closed", closeTime: "Closed" }
  ]
};

export const initialAppointments: AppointmentRequest[] = [
  {
    id: "apt-101",
    fullName: "Rajesh Sharma",
    mobile: "+91 98140 12345",
    email: "r.sharma@example.com",
    age: "48",
    reason: "Fatty Liver & Elevated SGOT/SGPT Review",
    preferredDate: "2026-09-02",
    preferredTime: "10:30 AM",
    patientType: "New Patient",
    message: "Recent routine ultrasound showed Grade 2 fatty liver with borderline LFTs.",
    createdAt: "2026-08-28T09:15:00Z",
    status: "CONFIRMED",
    internalNotes: "Advised to bring previous ultrasound and LFT reports."
  },
  {
    id: "apt-102",
    fullName: "Simran Kaur",
    mobile: "+91 98722 54321",
    email: "simran.k@example.com",
    age: "36",
    reason: "Chronic Acidity & Upper GI Endoscopy Inquiry",
    preferredDate: "2026-09-03",
    preferredTime: "11:30 AM",
    patientType: "New Patient",
    message: "Persistent reflux for 6 months despite antacids.",
    createdAt: "2026-08-28T14:20:00Z",
    status: "CONTACTED",
    internalNotes: "Called patient to confirm fasting guidelines."
  },
  {
    id: "apt-103",
    fullName: "Harpreet Singh",
    mobile: "+91 99880 98765",
    email: "h.singh@example.com",
    age: "55",
    reason: "Post-ERCP Follow-up Consultation",
    preferredDate: "2026-09-04",
    preferredTime: "02:00 PM",
    patientType: "Follow-up Consultation",
    message: "Stent review and routine blood work assessment.",
    createdAt: "2026-08-29T02:00:00Z",
    status: "NEW",
    internalNotes: ""
  }
];

export const initialSectionsConfig: SectionConfig[] = [
  { id: "hero", title: "Hero with 3D Liver & Doctor", enabled: true, order: 1 },
  { id: "trust-bar", title: "Trust Bar (4 Pillars)", enabled: true, order: 2 },
  { id: "about", title: "About Dr. Akash Gandotra", enabled: true, order: 3 },
  { id: "journey-story", title: "The Journey Inside (3D Anatomical Narrative)", enabled: true, order: 4 },
  { id: "conditions", title: "Conditions We Manage", enabled: true, order: 5 },
  { id: "organ-explorer", title: "Interactive Digestive System Explorer", enabled: true, order: 6 },
  { id: "liver-health", title: "Liver Health Feature Section", enabled: true, order: 7 },
  { id: "fatty-liver", title: "Fatty Liver Awareness & Metabolic Health", enabled: true, order: 8 },
  { id: "gastroenterology", title: "Gastroenterology Care & Gut Health", enabled: true, order: 9 },
  { id: "endoscopy", title: "Advanced Endoscopy Visual Pathway", enabled: true, order: 10 },
  { id: "ercp-eus", title: "ERCP & EUS Biliary/Pancreatic Feature", enabled: true, order: 11 },
  { id: "symptom-tool", title: "Digestive Symptom Education Tool", enabled: true, order: 12 },
  { id: "patient-journey", title: "Patient Journey (6-Step Timeline)", enabled: true, order: 13 },
  { id: "why-choose", title: "Why Choose This Practice", enabled: true, order: 14 },
  { id: "videos", title: "Educational Video Hub", enabled: true, order: 15 },
  { id: "blogs", title: "Latest Clinical Articles", enabled: true, order: 16 },
  { id: "testimonials", title: "Patient Experiences & Reviews", enabled: true, order: 17 },
  { id: "faqs", title: "Frequently Asked Questions", enabled: true, order: 18 },
  { id: "clinic-status", title: "Live Clinic Status & Schedule", enabled: true, order: 19 },
  { id: "final-cta", title: "Final Convergence CTA", enabled: true, order: 20 }
];

export const initialThemeSettings: ThemeSettings = {
  primaryColor: "#007F80",
  secondaryColor: "#007F80",
  accentColor: "#C6A674",
  bgColor: "#F7F5EF",
  headingFont: "Syne",
  bodyFont: "Plus Jakarta Sans",
  cardRadius: "rounded-2xl",
  buttonRadius: "rounded-full",
  glassIntensity: "medium",
  animationIntensity: "premium"
};

export const initialSEOSettings: SEOSettings = {
  siteTitle: "Dr. Akash Gandotra | Gastroenterology & Hepatology Specialist | Mohali",
  metaDescription: "DM Hepatology (PGIMER), MBBS, MD. Expert Gastroenterologist & Liver Specialist at Livasa Hospital, Mohali. Fatty liver, cirrhosis, endoscopy, ERCP, EUS & gut health.",
  defaultOGImage: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=1200&auto=format&fit=crop",
  googleAnalyticsId: "G-DEMO123456",
  canonicalBaseUrl: "https://www.tricitylivercare.com",
  keywords: [
    "Gastroenterologist in Mohali",
    "Liver Specialist Mohali",
    "Hepatologist Chandigarh Tricity",
    "Fatty Liver Doctor Mohali",
    "ERCP Specialist Livasa Hospital",
    "Endoscopy Doctor Mohali",
    "DM Hepatology PGIMER",
    "Dr Akash Gandotra"
  ]
};

export const initialSocialLinks: SocialLinks = {
  instagram: "https://instagram.com",
  facebook: "https://facebook.com",
  youtube: "https://youtube.com",
  googleBusiness: "https://google.com/maps",
  whatsappNumber: "+919876543210"
};

export const initialMediaLibrary: MediaItem[] = [
  {
    id: "med-1",
    name: "dr-akash-gandotra-portrait.jpg",
    url: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=1000&auto=format&fit=crop",
    size: "1.2 MB",
    type: "image",
    uploadedAt: "2026-08-25",
    altText: "Dr. Akash Gandotra Consultant Gastroenterologist & Hepatologist"
  },
  {
    id: "med-2",
    name: "livasa-hospital-exterior.jpg",
    url: "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?q=80&w=1000&auto=format&fit=crop",
    size: "2.1 MB",
    type: "image",
    uploadedAt: "2026-08-26",
    altText: "Livasa Hospital Mohali Exterior Facility"
  },
  {
    id: "med-3",
    name: "endoscopy-suite-hd.jpg",
    url: "https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=1000&auto=format&fit=crop",
    size: "1.8 MB",
    type: "image",
    uploadedAt: "2026-08-26",
    altText: "High Definition Endoscopy Suite"
  },
  {
    id: "med-4",
    name: "liver-health-microscope.jpg",
    url: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=1000&auto=format&fit=crop",
    size: "1.4 MB",
    type: "image",
    uploadedAt: "2026-08-27",
    altText: "Hepatology and Precision Diagnostics"
  }
];

export const initialNavigation = [
  { id: 'nav-home', label: 'Home', path: '/', enabled: true },
  { id: 'nav-about', label: 'About', path: '/about', enabled: true },
  {
    id: 'nav-procedures',
    label: 'Procedures',
    path: '/procedures',
    enabled: true,
    children: [
      { id: 'proc-endo', label: 'Diagnostic Upper GI Endoscopy', path: '/procedures/upper-gi-endoscopy', enabled: true },
      { id: 'proc-colono', label: 'Colonoscopy & Polypectomy', path: '/procedures/colonoscopy', enabled: true },
      { id: 'proc-ercp', label: 'ERCP & Bile Duct Interventions', path: '/procedures/ercp', enabled: true },
      { id: 'proc-fibro', label: 'FibroScan & Liver Elastography', path: '/procedures/fibroscan', enabled: true },
    ],
  },
  { id: 'nav-education', label: 'Patient Education', path: '/patient-education', enabled: true },
  { id: 'nav-blog', label: 'Blog', path: '/blog', enabled: true },
  { id: 'nav-contact', label: 'Contact', path: '/contact', enabled: true },
];

export const initialHeaderConfig = {
  logoText: 'AG',
  doctorName: 'Dr. Akash Gandotra',
  credentials: 'DM Hepatology • PGIMER',
  hospitalName: 'Livasa Hospital, Mohali',
  logoUrl: '/uploads/WhatsApp_Image_2026-09-14_at_1-1789382569277-1ac6122c.jpeg',
  faviconUrl: '',
  showSearch: true,
  opdButtonText: 'Livasa OPD',
  opdButtonLink: 'tel:+919876543210',
  appointmentButtonText: 'Book Appointment',
  appointmentButtonLink: '/appointment',
};

export const initialFooterConfig = {
  logoUrl: '/uploads/WhatsApp_Image_2026-09-14_at_1-1789382579828-fcdfe45c.jpeg',
  shortDescription: 'DM Hepatology specialist from PGIMER Chandigarh providing comprehensive, evidence-informed consultation for liver, digestive and biliary disorders at Livasa Hospital, Mohali.',
  copyrightText: '© 2026 Dr. Akash Gandotra. All rights reserved.',
  disclaimerText: 'Medical Disclaimer: The medical information provided on this website is for educational and guidance purposes only and is not a substitute for formal clinical consultation, diagnosis, or treatment with a qualified healthcare physician.',
  privacyPolicyText: 'Privacy Policy',
  termsText: 'Terms of Use',
  usefulLinks: [
    { label: 'About Dr. Akash Gandotra', url: '/about' },
    { label: 'Clinical Services', url: '/services' },
    { label: 'Liver Care Specialties', url: '/conditions?cat=Liver' },
    { label: 'Patient Education & FAQs', url: '/faqs' },
    { label: 'Consultation & OPD Timings', url: '/appointment' },
  ],
};

export const initialSiteSettings = {
  siteName: 'Dr. Akash Gandotra | DM Hepatology & Gastroenterology Specialist',
  doctorName: 'Dr. Akash Gandotra',
  hospitalName: 'Livasa Hospital',
  logoUrl: '/uploads/WhatsApp_Image_2026-09-14_at_1-1789382569277-1ac6122c.jpeg',
  faviconUrl: '',
  primaryPhone: '+91 98765 43210',
  secondaryPhone: '+91 172 500 0000',
  whatsappNumber: '+91 98765 43210',
  appointmentPhone: '+91 98765 43210',
  email: 'care@drakashgandotra.com',
  address: 'Livasa Hospital, Sector 71, SAS Nagar',
  city: 'Mohali, Punjab 160071 (Chandigarh Tricity)',
  opdTiming: 'Monday – Saturday: 10:00 AM – 4:00 PM',
  googleMapsUrl: 'https://maps.google.com/?q=Livasa+Hospital+Mohali',
  emergencyPhone: '1066 / Emergency OPD 24x7',
};

export const initialLiverCareConfig: LiverCareConfig = {
  hero: {
    eyebrow: 'ADVANCED LIVER CARE',
    heading: 'Comprehensive Liver Care, From Diagnosis to Recovery.',
    description: 'Specialist evaluation and evidence-based management for fatty liver, hepatitis, cirrhosis, jaundice and complex liver conditions.',
    heroImage: '',
    primaryCtaText: 'Book Consultation',
    primaryCtaLink: '/appointment',
    secondaryCtaText: 'Explore Liver Conditions',
    secondaryCtaLink: '#liver-conditions',
  },
  conditionsSection: {
    heading: 'Liver Conditions We Treat',
    subheading: 'Specialist consultation, precision diagnostics, and staged therapeutic protocols',
    conditions: [
      {
        id: 'cond-1',
        name: 'Fatty Liver Disease',
        description: 'Metabolic liver steatosis (MASLD / NAFLD) staged via FibroScan and managed through structured cardiometabolic therapy.',
        icon: 'Activity',
        enabled: true,
        order: 1,
      },
      {
        id: 'cond-2',
        name: 'Viral Hepatitis',
        description: 'Targeted direct-acting antivirals, viral load PCR monitoring, and hepatocellular carcinoma surveillance for Hep B & C.',
        icon: 'ShieldCheck',
        enabled: true,
        order: 2,
      },
      {
        id: 'cond-3',
        name: 'Liver Cirrhosis',
        description: 'Comprehensive portal hypertension management, EVL variceal banding, ascites diuretic protocols, and hepatic decompensation care.',
        icon: 'HeartPulse',
        enabled: true,
        order: 3,
      },
      {
        id: 'cond-4',
        name: 'Jaundice & Biliary Stasis',
        description: 'Systematic diagnosis of hyperbilirubinemia, MRCP imaging, and endoscopic interventions (ERCP) for ductal stones or obstruction.',
        icon: 'Sun',
        enabled: true,
        order: 4,
      },
      {
        id: 'cond-5',
        name: 'Alcohol-Related Liver Disease',
        description: 'Structured clinical stabilization, nutritional restoration, hepatic inflammation reversal, and coordinated abstinence care.',
        icon: 'Wine',
        enabled: true,
        order: 5,
      },
      {
        id: 'cond-6',
        name: 'Autoimmune Liver Disease',
        description: 'Autoantibody profiling and personalized immunosuppression for Autoimmune Hepatitis, PBC, and Primary Sclerosing Cholangitis.',
        icon: 'Shield',
        enabled: true,
        order: 6,
      },
      {
        id: 'cond-7',
        name: 'Liver Fibrosis',
        description: 'Quantitative stiffness assessment via transient elastography to detect, halt, and regress progressive connective tissue scarring.',
        icon: 'Layers',
        enabled: true,
        order: 7,
      },
      {
        id: 'cond-8',
        name: 'Abnormal Liver Function Tests',
        description: 'Methodical differential evaluation of asymptomatic elevations in transaminases (ALT, AST), alkaline phosphatase, and GGT.',
        icon: 'FileSpreadsheet',
        enabled: true,
        order: 8,
      },
    ],
  },
  symptomsSection: {
    heading: 'When Should You See a Liver Specialist?',
    description: 'Liver disease is frequently termed a "silent condition" because hepatic parenchyma lacks sensory pain receptors. Early clinical warning signs warrant comprehensive hepatology review.',
    symptoms: [
      { id: 'sym-1', text: 'Persistent fatigue & loss of stamina', detail: 'Unexplained profound lethargy not resolved by sleep or rest.', enabled: true },
      { id: 'sym-2', text: 'Yellowing of eyes or skin (Jaundice)', detail: 'Scleral icterus indicating elevated bilirubin accumulation.', enabled: true },
      { id: 'sym-3', text: 'Abdominal swelling or fullness (Ascites)', detail: 'Fluid retention in the peritoneal cavity due to portal hypertension.', enabled: true },
      { id: 'sym-4', text: 'Unexplained weight loss or muscle wasting', detail: 'Impaired hepatic synthesis of proteins and metabolic regulation.', enabled: true },
      { id: 'sym-5', text: 'Dark tea-colored urine & pale clay stools', detail: 'Excretion of conjugated bilirubin and impaired bile clearance.', enabled: true },
      { id: 'sym-6', text: 'Abnormal liver enzyme blood test results', detail: 'Incidental finding of elevated SGOT/SGPT or Alkaline Phosphatase.', enabled: true },
      { id: 'sym-7', text: 'Persistent nausea or loss of appetite', detail: 'Early systemic manifestations of reduced hepatic metabolic clearance.', enabled: true },
      { id: 'sym-8', text: 'Right upper abdominal heaviness or discomfort', detail: 'Stretching of Glisson capsule caused by hepatic enlargement.', enabled: true },
    ],
  },
  journeySection: {
    heading: 'Your Liver Care Journey',
    subheading: 'A four-pillar clinical pathway ensuring clarity, precision diagnosis, and lasting hepatic restoration.',
    steps: [
      {
        id: 'step-1',
        stepNumber: '01',
        title: 'Clinical Evaluation',
        description: 'Thorough assessment of medical history, familial tendencies, alcohol consumption, metabolic risk factors, and focused abdominal physical exam.',
        enabled: true,
      },
      {
        id: 'step-2',
        stepNumber: '02',
        title: 'Advanced Diagnostics',
        description: 'Point-of-care FibroScan elastography, high-resolution ultrasound, serological markers, and multiphasic cross-sectional imaging for staging.',
        enabled: true,
      },
      {
        id: 'step-3',
        stepNumber: '03',
        title: 'Personalised Treatment Plan',
        description: 'Targeted pharmacology, antiviral therapy, metabolic optimization, dietary micronutrient guidance, and scheduled therapeutic milestones.',
        enabled: true,
      },
      {
        id: 'step-4',
        stepNumber: '04',
        title: 'Long-Term Monitoring & Prevention',
        description: 'Systematic fibrosis regression tracking, periodic biochemical surveillance, liver cancer screening, and proactive lifestyle maintenance.',
        enabled: true,
      },
    ],
  },
  diagnosticsSection: {
    heading: 'Advanced Diagnostics for Liver Health',
    description: 'Dr. Akash Gandotra utilizes modern non-invasive diagnostic technologies to pinpoint the exact stage and cause of liver conditions.',
    items: [
      {
        id: 'diag-1',
        title: 'Liver Function Tests (LFTs)',
        description: 'Detailed assessment of hepatic synthesis (Albumin, PT/INR), cellular integrity (ALT, AST), and excretory function (Bilirubin, ALP, GGT).',
        icon: 'FileText',
        enabled: true,
      },
      {
        id: 'diag-2',
        title: 'FibroScan / Elastography',
        description: 'Painless, non-invasive ultrasound technique measuring liver stiffness in kilopascals (kPa) and fat content (CAP score) within 5 minutes.',
        icon: 'Activity',
        enabled: true,
      },
      {
        id: 'diag-3',
        title: 'High-Resolution Ultrasound',
        description: 'Real-time acoustic examination assessing liver parenchymal echogenicity, surface nodularity, portal vein flow, and splenomegaly.',
        icon: 'Radio',
        enabled: true,
      },
      {
        id: 'diag-4',
        title: 'Multiphasic CT / MRCP',
        description: 'Advanced magnetic resonance and contrast-enhanced tomography mapping biliary duct anatomy and identifying focal liver lesions.',
        icon: 'Layers',
        enabled: true,
      },
      {
        id: 'diag-5',
        title: 'Upper GI Endoscopy',
        description: 'Direct optical visualization to evaluate and band esophageal or gastric varices arising from portal hypertensive complications.',
        icon: 'Eye',
        enabled: true,
      },
      {
        id: 'diag-6',
        title: 'ERCP & EUS Procedures',
        description: 'Specialized interventions for complex bile duct stones, strictures, and fine-needle diagnostic aspiration of biliary-pancreatic tissues.',
        icon: 'Stethoscope',
        enabled: true,
      },
      {
        id: 'diag-7',
        title: 'Liver Biopsy (Selective)',
        description: 'Targeted histological tissue sampling reserved for ambiguous hepatitis, unexplained fibrosis, or atypical infiltrative diseases.',
        icon: 'Microscope',
        enabled: true,
      },
    ],
  },
  detailedConditionsSection: {
    heading: 'Common Liver Conditions',
    subheading: 'Understanding etiologies, progression patterns, and contemporary evidence-based therapeutic options.',
    conditions: [
      {
        id: 'det-1',
        title: 'Metabolic Fatty Liver Disease (MASLD / NAFLD)',
        subtitle: 'Hepatic Steatosis & Non-Alcoholic Steatohepatitis (NASH)',
        overview: 'Characterized by triglyceride accumulation in >5% of hepatocytes, strongly linked with insulin resistance, obesity, dyslipidemia, and type 2 diabetes.',
        riskFactors: ['Visceral obesity & waist circumference', 'Type 2 Diabetes Mellitus', 'Dyslipidemia (High Triglycerides)', 'Sedentary metabolic profile'],
        earlyDetection: 'Early fatty liver is completely reversible. If detected before significant fibrotic scarring occurs, lifestyle intervention and medical management can restore normal hepatic histology.',
        enabled: true,
      },
      {
        id: 'det-2',
        title: 'Viral Hepatitis (Hepatitis B & Hepatitis C)',
        subtitle: 'Chronic Hepatotropic Viral Infections',
        overview: 'Blood-borne viral pathogens that cause ongoing necroinflammation and progressive hepatocyte replacement with scar tissue over years or decades.',
        riskFactors: ['Unscreened blood transfusions or exposures', 'Unsterilized dental or surgical instruments', 'Vertical transmission (mother-to-child)', 'Shared needles or razor blades'],
        earlyDetection: 'Hepatitis C is now curable in >95% of patients with 12 weeks of oral direct-acting antivirals. Hepatitis B can be effectively suppressed to halt progression to cirrhosis.',
        enabled: true,
      },
      {
        id: 'det-3',
        title: 'Liver Cirrhosis & Portal Hypertension',
        subtitle: 'End-Stage Fibrosis with Architecture Disruption',
        overview: 'Diffuse nodular transformation that creates high vascular resistance in the portal venous bed, resulting in ascites, variceal hemorrhage, or encephalopathy.',
        riskFactors: ['Long-standing untreated chronic hepatitis', 'Heavy chronic alcohol intake', 'Advanced metabolic steatohepatitis (NASH)', 'Autoimmune or genetic copper/iron overload'],
        earlyDetection: 'Timely specialist intervention stabilizes compensated cirrhosis, prevents internal bleeding through endoscopic banding, and dramatically prolongs healthy survival.',
        enabled: true,
      },
      {
        id: 'det-4',
        title: 'Jaundice & Biliary Duct Obstruction',
        subtitle: 'Hyperbilirubinemia & Cholestasis',
        overview: 'Accumulation of yellow bile pigments in skin and mucous membranes, resulting from hemolysis, liver failure, or blockage in the extrahepatic biliary channels.',
        riskFactors: ['Gallstones slipping into common bile duct (Choledocholithiasis)', 'Biliary strictures or chronic pancreatitis', 'Severe acute viral or drug-induced hepatitis', 'Bile duct or ampullary neoplasms'],
        earlyDetection: 'Prompt diagnostic imaging and therapeutic ERCP allow immediate stone removal or stenting, eliminating pain and preventing life-threatening cholangitis.',
        enabled: true,
      },
    ],
  },
  lifestyleSection: {
    heading: 'Protect Your Liver Every Day',
    description: 'Evidence-based lifestyle practices and habits that guard hepatic cellular integrity and stimulate self-healing.',
    tips: [
      {
        id: 'life-1',
        title: 'Maintain a Healthy Weight',
        description: 'Losing 7%–10% of excess body weight actively mobilizes hepatocyte fat, reduces necroinflammation, and regresses early fibrosis.',
        icon: 'Scale',
        enabled: true,
      },
      {
        id: 'life-2',
        title: 'Limit or Eliminate Alcohol',
        description: 'Alcohol metabolites produce severe reactive oxygen species. Eliminating alcohol stops toxic hepatic strain and enables cellular regeneration.',
        icon: 'WineOff',
        enabled: true,
      },
      {
        id: 'life-3',
        title: 'Adopt a Balanced Mediterranean Diet',
        description: 'Emphasize leafy greens, berries, olive oil, legumes, and whole grains while eliminating high-fructose corn syrups and refined pastries.',
        icon: 'Utensils',
        enabled: true,
      },
      {
        id: 'life-4',
        title: 'Engage in Regular Exercise',
        description: 'Perform 150 minutes of weekly moderate aerobic exercise combined with resistance training to clear hepatic glycogen and fatty triglycerides.',
        icon: 'Flame',
        enabled: true,
      },
      {
        id: 'life-5',
        title: 'Avoid Unverified Supplements',
        description: 'Herbal cocktails and unregulated wellness powders are a leading cause of toxic drug-induced liver injury (DILI). Use only verified medications.',
        icon: 'AlertTriangle',
        enabled: true,
      },
      {
        id: 'life-6',
        title: 'Vaccination & Routine Screening',
        description: 'Complete vaccination series against Hepatitis A and B. Get annual health checkups including baseline liver enzymes and abdominal sonography.',
        icon: 'ShieldCheck',
        enabled: true,
      },
    ],
  },
  doctorSection: {
    heading: 'Specialist Hepatology Consultation',
    doctorName: 'Dr. Akash Gandotra',
    credentials: 'DM Hepatology (PGIMER) • MD Medicine • MBBS',
    hospital: 'Livasa Hospital, Mohali',
    shortCopy: 'Specialist care for complex liver disease, viral hepatitis, fatty liver, cirrhosis, jaundice, and advanced diagnostic endoscopy.',
    imageUrl: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=1000&auto=format&fit=crop',
    highlights: [
      'DM Hepatology from PGIMER Chandigarh',
      'Advanced FibroScan & Non-Invasive Staging',
      'Comprehensive Cirrhosis & Portal HTN Care',
      'Evidence-Based MASLD / Fatty Liver Reversal',
    ],
    primaryCtaText: 'Book Consultation',
    primaryCtaLink: '/appointment',
    secondaryCtaText: 'View Doctor Profile',
    secondaryCtaLink: '/about',
  },
  faqsSection: {
    heading: 'Frequently Asked Questions About Liver Health',
    subheading: 'Clear, patient-friendly answers from Dr. Akash Gandotra regarding liver disease symptoms, tests, and care.',
    items: [
      {
        id: 'faq-1',
        question: 'What are the early warning signs of liver disease?',
        answer: 'Early liver disease is frequently asymptomatic. When symptoms appear, they commonly include persistent, unexplained fatigue, mild right upper abdominal fullness, poor appetite, slight nausea, or darkening of urine. Routine health checkups with liver enzymes (LFT) often detect conditions long before symptoms develop.',
        enabled: true,
        order: 1,
      },
      {
        id: 'faq-2',
        question: 'Can fatty liver disease (MASLD / NAFLD) be completely reversed?',
        answer: 'Yes! In its early to moderate stages (simple steatosis and early non-alcoholic steatohepatitis), fatty liver disease is entirely reversible. Through structured weight management, nutritional restructuring, glycemic control, and targeted cardiometabolic therapy, fat deposits in the liver cells can be eliminated.',
        enabled: true,
        order: 2,
      },
      {
        id: 'faq-3',
        question: 'What is a FibroScan and how is it different from an ultrasound?',
        answer: 'While a standard abdominal ultrasound provides qualitative visual images of the liver shape and texture, a FibroScan (transient elastography) quantitatively measures the physical stiffness of liver tissue in kilopascals (kPa). It accurately determines the exact fibrosis stage (F0 to F4) and fat accumulation (CAP score) in just 5 painless minutes without any needles.',
        enabled: true,
        order: 3,
      },
      {
        id: 'faq-4',
        question: 'What causes elevated liver enzymes on a routine blood test?',
        answer: 'Elevated transaminases (ALT and AST) occur when liver cells experience stress, membrane damage, or inflammation. Common causes include metabolic fatty liver, alcohol consumption, viral hepatitis (Hep B or C), drug-induced liver injury from medications or supplements, and autoimmune conditions. A specialist hepatology review identifies the root cause.',
        enabled: true,
        order: 4,
      },
      {
        id: 'faq-5',
        question: 'Is liver cirrhosis treatable?',
        answer: 'While established advanced scar tissue cannot always be completely reversed, the underlying cause of cirrhosis can be halted, and complications can be prevented. Patients with compensated cirrhosis who receive proactive medical care, variceal screening with endoscopy, and nutritional support can live long, stable, and active lives.',
        enabled: true,
        order: 5,
      },
      {
        id: 'faq-6',
        question: 'When should I consult a hepatologist instead of a general physician?',
        answer: 'You should consult a DM Hepatologist if you have persistent or unexplained elevated liver enzymes, ultrasound findings of fatty liver or liver enlargement, viral hepatitis (Hepatitis B or C), jaundice, a history of heavy alcohol consumption, family history of liver disease, or symptoms such as abdominal fluid swelling.',
        enabled: true,
        order: 6,
      },
    ],
  },
  finalCta: {
    heading: 'Concerned About Your Liver Health?',
    description: 'Early evaluation can help identify liver problems before they become more serious. Schedule your consultation with Dr. Akash Gandotra at Livasa Hospital, Mohali.',
    primaryCtaText: 'Book Consultation',
    primaryCtaLink: '/appointment',
    secondaryCtaText: 'Call Clinic (+91 98765 43210)',
    secondaryCtaLink: 'tel:+919876543210',
  },
};

