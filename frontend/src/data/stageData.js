// Stage-specific precautions, recommendations, and doctor listings
// for the Alzheimer's Detection Application

export const stageData = {
  "Non Dementia": {
    label: "Non Dementia",
    colorTheme: {
      badge: "from-emerald-500 to-teal-400",
      border: "border-emerald-500/30",
      glow: "rgba(16,185,129,0.15)",
      icon: "🟢",
      text: "text-emerald-400",
      bg: "bg-emerald-900/20",
    },
    precautions: [
      {
        icon: "🧠",
        title: "Stay Mentally Active",
        desc: "Engage in puzzles, reading, learning new skills, or playing musical instruments to keep your brain sharp.",
      },
      {
        icon: "🏃",
        title: "Regular Physical Exercise",
        desc: "Aim for at least 150 minutes of moderate aerobic activity per week — walking, swimming, or yoga are great choices.",
      },
      {
        icon: "🥗",
        title: "Maintain a Healthy Diet",
        desc: "Follow a Mediterranean or MIND diet rich in leafy greens, nuts, fish, and whole grains to protect brain health.",
      },
      {
        icon: "😴",
        title: "Prioritize Good Sleep",
        desc: "Get 7–9 hours of quality sleep each night. Poor sleep is linked to increased risk of cognitive decline.",
      },
      {
        icon: "🤝",
        title: "Stay Socially Connected",
        desc: "Maintain regular social interactions with friends and family to keep the mind engaged and reduce isolation.",
      },
      {
        icon: "🩺",
        title: "Routine Neurological Check-ups",
        desc: "Schedule yearly neurological assessments to monitor brain health and catch any early changes promptly.",
      },
    ],
    doctors: [
      {
        name: "Dr. Sudhir Kumar",
        specialization: "Senior Neurologist",
        hospital: "Apollo Hospitals, Hyderabad",
        phone: "+91-40-2360-7777",
        email: "neurology@apollohyd.com",
        experience: "25+ years",
        bookingUrl: "https://www.practo.com/hyderabad/doctor/sudhir-kumar-neurologist",
      },
      {
        name: "Dr. Praveen Gupta",
        specialization: "Neurology & Memory Specialist",
        hospital: "Fortis Flt. Lt. Rajan Dhall Hospital, Delhi",
        phone: "+91-11-4277-6222",
        email: "neurology@fortisdelhi.com",
        experience: "20+ years",
        bookingUrl: "https://www.practo.com/delhi/doctor/praveen-gupta-neurologist",
      },
      {
        name: "Dr. Srihari Sharma",
        specialization: "Consultant Neurologist",
        hospital: "NIMHANS, Bangalore",
        phone: "+91-80-2699-5000",
        email: "outpatient@nimhans.ac.in",
        experience: "18+ years",
        bookingUrl: "https://www.practo.com/bangalore/doctor/srihari-sharma-neurologist",
      },
      {
        name: "Dr. Shyam Sunder",
        specialization: "Neurologist & Sleep Specialist",
        hospital: "Max Super Specialty Hospital, Delhi",
        phone: "+91-11-2651-5050",
        email: "brain.care@maxhealthcare.com",
        experience: "22+ years",
        bookingUrl: "https://www.practo.com/delhi/doctor/shyam-sunder-neurologist",
      },
    ],
  },

  "Very Mild Dementia": {
    label: "Very Mild Dementia",
    colorTheme: {
      badge: "from-yellow-500 to-amber-400",
      border: "border-yellow-500/30",
      glow: "rgba(234,179,8,0.15)",
      icon: "🟡",
      text: "text-yellow-400",
      bg: "bg-yellow-900/20",
    },
    precautions: [
      {
        icon: "📝",
        title: "Use Memory Aids Daily",
        desc: "Write notes, use calendars, pill organizers, and phone reminders to compensate for minor memory lapses.",
      },
      {
        icon: "🧠",
        title: "Cognitive Training",
        desc: "Participate in structured cognitive exercises, memory games, and mental challenges with a therapy professional.",
      },
      {
        icon: "🏃",
        title: "Daily Physical Activity",
        desc: "Regular exercise improves blood flow to the brain, slows decline, and boosts mood. Walk 30 mins every day.",
      },
      {
        icon: "💊",
        title: "Medication & Supplement Review",
        desc: "Consult your doctor about medications, B12, Vitamin D, and Omega-3 supplements that may support brain health.",
      },
      {
        icon: "🧘",
        title: "Manage Stress & Depression",
        desc: "Stress accelerates cognitive decline. Practice mindfulness, meditation, and seek counseling if feeling overwhelmed.",
      },
      {
        icon: "🏠",
        title: "Home Safety Modifications",
        desc: "Add labels, remove tripping hazards, and ensure the home environment is safe and easy to navigate.",
      },
      {
        icon: "👨‍👩‍👧",
        title: "Caregiver Support",
        desc: "Involve a trusted family member in appointments and daily routines for added safety and emotional support.",
      },
    ],
    doctors: [
      {
        name: "Dr. Nilufar Sattar",
        specialization: "Geriatric Neurologist",
        hospital: "AIIMS New Delhi, Neurology Dept.",
        phone: "+91-11-2659-3308",
        email: "neurology@aiims.edu",
        experience: "20+ years",
        bookingUrl: "https://www.practo.com/delhi/doctor/nilufar-sattar-neurologist",
      },
      {
        name: "Dr. Anita Mahadevan",
        specialization: "Neuropathologist & Memory Clinic",
        hospital: "NIMHANS, Bangalore",
        phone: "+91-80-2699-5000",
        email: "memoryclinic@nimhans.ac.in",
        experience: "24+ years",
        bookingUrl: "https://www.practo.com/bangalore/doctor/anita-mahadevan-neurologist",
      },
      {
        name: "Dr. Ravi Mohan Sharma",
        specialization: "Dementia & Alzheimer's Specialist",
        hospital: "Medanta The Medicity, Gurugram",
        phone: "+91-124-441-1441",
        email: "brain@medanta.org",
        experience: "19+ years",
        bookingUrl: "https://www.practo.com/gurgaon/doctor/ravi-mohan-sharma-neurologist",
      },
      {
        name: "Dr. V. V. Pillai",
        specialization: "Cognitive Neurologist",
        hospital: "Kokilaben Dhirubhai Ambani Hospital, Mumbai",
        phone: "+91-22-3099-9999",
        email: "neurology@kokilabenhospital.com",
        experience: "17+ years",
        bookingUrl: "https://www.practo.com/mumbai/doctor/v-v-pillai-neurologist",
      },
    ],
  },

  "Mild Dementia": {
    label: "Mild Dementia",
    colorTheme: {
      badge: "from-orange-500 to-amber-500",
      border: "border-orange-500/30",
      glow: "rgba(249,115,22,0.15)",
      icon: "🟠",
      text: "text-orange-400",
      bg: "bg-orange-900/20",
    },
    precautions: [
      {
        icon: "💊",
        title: "Consult About Medications",
        desc: "Medications like Donepezil or Rivastigmine may be prescribed. Never self-medicate; see a neurologist promptly.",
      },
      {
        icon: "👨‍⚕️",
        title: "Establish a Care Team",
        desc: "Build a care team including a neurologist, geriatric specialist, and counselor for comprehensive management.",
      },
      {
        icon: "📅",
        title: "Structure Daily Routines",
        desc: "Predictable, structured routines reduce confusion and anxiety. Keep daily schedules consistent and simple.",
      },
      {
        icon: "🔒",
        title: "Ensure Home Safety",
        desc: "Install door alarms, stove auto-shutoffs, and medical alert devices. Secure sharp objects and medications.",
      },
      {
        icon: "🗺️",
        title: "Limit Unsupervised Travel",
        desc: "The patient should not drive or travel alone. Arrange trusted accompaniment for all outings.",
      },
      {
        icon: "🧘",
        title: "Emotional & Psychological Support",
        desc: "Support groups, life review therapy, and music therapy have been shown to improve quality of life significantly.",
      },
      {
        icon: "🗂️",
        title: "Legal & Financial Planning",
        desc: "As cognition declines, plan ahead with a trusted family member — power of attorney, healthcare directives, etc.",
      },
      {
        icon: "🏥",
        title: "Regular Medical Reviews",
        desc: "Schedule neurologist visits every 3–6 months to track progression and adjust treatment plans accordingly.",
      },
    ],
    doctors: [
      {
        name: "Dr. Vinay Goyal",
        specialization: "Professor of Neurology & Alzheimer's Specialist",
        hospital: "AIIMS New Delhi",
        phone: "+91-11-2659-3308",
        email: "vinaygoyal@aiims.edu",
        experience: "28+ years",
        bookingUrl: "https://www.practo.com/delhi/doctor/vinay-goyal-neurologist",
      },
      {
        name: "Dr. Uday B. Muthane",
        specialization: "Geriatric Neurologist & Dementia Expert",
        hospital: "St. John's Medical College Hospital, Bangalore",
        phone: "+91-80-2206-5000",
        email: "neurology@stjohns.in",
        experience: "30+ years",
        bookingUrl: "https://www.practo.com/bangalore/doctor/uday-b-muthane-neurologist",
      },
      {
        name: "Dr. Meenakshi Sharma",
        specialization: "Geriatric Psychiatrist & Memory Disorder",
        hospital: "PGI Chandigarh",
        phone: "+91-172-275-5555",
        email: "psych@pgimer.edu.in",
        experience: "22+ years",
        bookingUrl: "https://www.practo.com/chandigarh/doctor/meenakshi-sharma-psychiatrist",
      },
      {
        name: "Dr. A. K. Das",
        specialization: "Neurologist – Dementia & Movement Disorders",
        hospital: "IPGME&R, Kolkata",
        phone: "+91-33-2241-3780",
        email: "neurology@ipgmer.gov.in",
        experience: "21+ years",
        bookingUrl: "https://www.practo.com/kolkata/doctor/a-k-das-neurologist",
      },
      {
        name: "Dr. Mona Shah",
        specialization: "Neurogeriatric Specialist",
        hospital: "Breach Candy Hospital, Mumbai",
        phone: "+91-22-2367-8888",
        email: "neurology@breachcandyhospital.org",
        experience: "16+ years",
        bookingUrl: "https://www.practo.com/mumbai/doctor/mona-shah-neurologist",
      },
    ],
  },

  "Moderate Dementia": {
    label: "Moderate Dementia",
    colorTheme: {
      badge: "from-red-600 to-rose-500",
      border: "border-red-500/30",
      glow: "rgba(239,68,68,0.15)",
      icon: "🔴",
      text: "text-red-400",
      bg: "bg-red-900/20",
    },
    precautions: [
      {
        icon: "🏥",
        title: "Immediate Medical Attention Required",
        desc: "Moderate dementia requires urgent specialist evaluation. Please consult a neurologist as soon as possible.",
      },
      {
        icon: "💊",
        title: "Medication Monitoring",
        desc: "Prescription medications (Memantine, Donepezil) must be strictly managed by a caregiver under medical supervision.",
      },
      {
        icon: "👩‍⚕️",
        title: "Full-Time Supervised Care",
        desc: "The patient should not be left alone. Arrange full-time caregiving — a professional carer or trained family member.",
      },
      {
        icon: "🍽️",
        title: "Nutrition & Hydration Support",
        desc: "Patients may forget to eat or drink. Caregivers must ensure 3 balanced meals and adequate hydration daily.",
      },
      {
        icon: "🛁",
        title: "Assisted Daily Living Activities",
        desc: "Assist with bathing, dressing, grooming, and toileting. Maintain dignity and patience throughout.",
      },
      {
        icon: "🚪",
        title: "Prevent Wandering & Falls",
        desc: "Install door sensors, motion alarms, bed rails, and non-slip mats. Use GPS tracking devices if needed.",
      },
      {
        icon: "💬",
        title: "Simplified Communication",
        desc: "Use short, simple sentences. Avoid arguments. Validate emotions rather than correcting memory errors.",
      },
      {
        icon: "🧡",
        title: "Caregiver Self-Care",
        desc: "Caregiving is emotionally taxing. Caregivers must seek respite care, join support groups, and take breaks.",
      },
      {
        icon: "🌙",
        title: "Sleep & Behavioral Management",
        desc: "Sundowning (evening agitation) is common. Maintain a calm nighttime routine with dim lighting and soft music.",
      },
    ],
    doctors: [
      {
        name: "Dr. Padma Srivastava",
        specialization: "Chief of Neurology & Advanced Dementia Care",
        hospital: "AIIMS New Delhi",
        phone: "+91-11-2659-3308",
        email: "headneurology@aiims.edu",
        experience: "32+ years",
        bookingUrl: "https://www.practo.com/delhi/doctor/padma-srivastava-neurologist",
      },
      {
        name: "Dr. A. V. Srinivasan",
        specialization: "Senior Neurologist & Dementia Specialist",
        hospital: "Institute of Neurology, Madras Medical College",
        phone: "+91-44-2530-5000",
        email: "neurology@mmc.tn.gov.in",
        experience: "35+ years",
        bookingUrl: "https://www.practo.com/chennai/doctor/a-v-srinivasan-neurologist",
      },
      {
        name: "Dr. Shantanu Kulkarni",
        specialization: "Neuropsychiatrist & Advanced Dementia Care",
        hospital: "KEM Hospital, Mumbai",
        phone: "+91-22-2410-7000",
        email: "psychiatry@kemhospital.com",
        experience: "27+ years",
        bookingUrl: "https://www.practo.com/mumbai/doctor/shantanu-kulkarni-neurologist",
      },
      {
        name: "Dr. B. S. Singhal",
        specialization: "Neurologist – Cognitive & Memory Disorders",
        hospital: "Jaslok Hospital, Mumbai",
        phone: "+91-22-6657-3333",
        email: "neurology@jaslokhospital.net",
        experience: "38+ years",
        bookingUrl: "https://www.practo.com/mumbai/doctor/b-s-singhal-neurologist",
      },
      {
        name: "Dr. Roopa Rajan",
        specialization: "Geriatric Neurologist",
        hospital: "Amrita Institute of Medical Sciences, Kochi",
        phone: "+91-484-280-1234",
        email: "neurology@amrita.edu",
        experience: "20+ years",
        bookingUrl: "https://www.practo.com/kochi/doctor/roopa-rajan-neurologist",
      },
    ],
  },
};

// Fallback for unknown stages
export const getStageData = (stage) => {
  return stageData[stage] || stageData["Non Dementia"];
};
