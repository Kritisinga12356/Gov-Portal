// backend/seed.js  (ya seedResources.js)
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import Resource from "./models/Resource.js";

dotenv.config();

const seedResources = async () => {
  try {
    await connectDB();
    await Resource.deleteMany();

    const resources = [
      {
        title: "Digital India Portal",
        type: "website",
        url: "https://www.digitalindia.gov.in/",
        description:
          "भारत सरकार का आधिकारिक डिजिटल इंडिया पोर्टल – सभी डिजिटल सेवाओं की जानकारी।",
        isActive: true,
        sourceType: "manual",
        sourceUrl: "https://www.digitalindia.gov.in/",
        latestUpdateId: 0
      },
      {
        title: "National Scholarship Portal (NSP)",
        type: "scholarship",
        url: "https://scholarships.gov.in/",
        description:
          "केंद्र और राज्य सरकार की सभी छात्रवृत्तियाँ एक ही जगह।",
        isActive: true,
        sourceType: "manual",
        sourceUrl: "https://scholarships.gov.in/",
        latestUpdateId: 0
      },
      {
        title: "PM Kisan Samman Nidhi",
        type: "scheme",
        url: "https://pmkisan.gov.in/",
        description:
          "किसानों के लिए प्रत्यक्ष लाभ ट्रांसफर योजना की जानकारी और स्टेटस।",
        isActive: true,
        sourceType: "manual",
        sourceUrl: "https://pmkisan.gov.in/",
        latestUpdateId: 0
      },
      {
        title: "PM Awas Yojana (Urban)",
        type: "scheme",
        url: "https://pmaymis.gov.in/",
        description: "शहरी गरीबों के लिए आवास योजना की जानकारी।",
        isActive: true,
        sourceType: "manual",
        sourceUrl: "https://pmaymis.gov.in/",
        latestUpdateId: 0
      },
      {
        title: "MNREGA – Job Card Portal",
        type: "scheme",
        url: "https://nrega.nic.in/",
        description:
          "मनरेगा जॉब कार्ड, भुगतान और रोजगार से जुड़ी जानकारी।",
        isActive: true,
        sourceType: "manual",
        sourceUrl: "https://nrega.nic.in/",
        latestUpdateId: 0
      },
      {
        title: "SSC – Staff Selection Commission",
        type: "job",
        url: "https://ssc.nic.in/",
        description:
          "केंद्र सरकार की भर्ती परीक्षाओं की आधिकारिक वेबसाइट।",
        isActive: true,
        sourceType: "manual",
        sourceUrl: "https://ssc.nic.in/",
        latestUpdateId: 0
      },
      {
        title: "UPSC – Union Public Service Commission",
        type: "job",
        url: "https://www.upsc.gov.in/",
        description:
          "सिविल सर्विस और अन्य UPSC परीक्षाओं की आधिकारिक साइट।",
        isActive: true,
        sourceType: "manual",
        // बाद में चाहो तो exam notifications page लगा सकते हो:
        // sourceUrl: "https://upsc.gov.in/exams-related-info/exam-notification"
        sourceUrl: "https://www.upsc.gov.in/",
        latestUpdateId: 0
      },
      {
        title: "eShram Portal",
        type: "scheme",
        url: "https://eshram.gov.in/",
        description:
          "असंगठित क्षेत्र के श्रमिकों के लिए राष्ट्रीय डेटाबेस।",
        isActive: true,
        sourceType: "manual",
        sourceUrl: "https://eshram.gov.in/",
        latestUpdateId: 0
      },
      {
        title: "DigiLocker",
        type: "website",          // pehle service tha
        url: "https://www.digilocker.gov.in/",
        description:
          "डिजिटल डॉक्यूमेंट स्टोर और verification प्लेटफॉर्म।",
        isActive: true,
        sourceType: "manual",
        sourceUrl: "https://www.digilocker.gov.in/",
        latestUpdateId: 0
      },
      {
        title: "UMANG App Portal",
        type: "website",          // pehle service tha
        url: "https://web.umang.gov.in/",
        description:
          "एक ही प्लेटफॉर्म पर केंद्र और राज्य सरकार की सेवाएँ।",
        isActive: true,
        sourceType: "manual",
        sourceUrl: "https://web.umang.gov.in/",
        latestUpdateId: 0
      },
      {
        title: "SWAYAM Online Courses",
        type: "website",          // education enum me nahi hai, isliye website
        url: "https://swayam.gov.in/",
        description: "भारत सरकार द्वारा free online courses।",
        isActive: true,
        sourceType: "manual",
        sourceUrl: "https://swayam.gov.in/",
        latestUpdateId: 0
      },
      {
        title: "National Career Service (NCS)",
        type: "job",
        url: "https://www.ncs.gov.in/",
        description:
          "सरकारी नौकरी, private jobs और career guidance।",
        isActive: true,
        sourceType: "manual",
        sourceUrl: "https://www.ncs.gov.in/",
        latestUpdateId: 0
      },
      {
        title: "Sarkari Exam.com",
        type: "website",
        url: "https://www.sarkariexam.com/",
        description:
          "Sarkari Exam.com पर latest Sarkari Result, Sarkari Naukri notifications, admit card और government jobs की जानकारी मिलती है।",
        isActive: true,
        sourceType: "manual",
        sourceUrl: "https://www.sarkariexam.com/",
        latestUpdateId: 0
      },
    ];

    await Resource.insertMany(resources);
    console.log("✅ Seed data inserted successfully.");
    process.exit(0);
  } catch (err) {
    console.error("❌ Seeding failed:", err);
    process.exit(1);
  }
};

seedResources();
