export const employees = {
  keys: true,
  employeeId: "EMP002",
  userId:"UI002",
  fullName: "Manikandan . S",
  employeeImage: "/employees/manikandan.jpg",
  gender: "Male",
  dob: "2002-06-15", // Estimated based on college graduation year (2024)
  age: 24,
  maritalStatus: "Single",
  bloodGroup: "O+",
  email: "manikandan.s@duvee.com", // Formatted based on current company
  phone: "+91 9361122418",
  alternatePhone: null,
  languagesKnown: ["Tamil", "English"], // Verified Tamil via location/profile background
  totalExperience:" 2 years", // Estimated based on work history
  address: {
    current: { city: "Chennai", state: "Tamil Nadu", country: "India", pincode: "600001" },
    permanent: { city: "Chennai", state: "Tamil Nadu", country: "India", pincode: "600001" }
  },

  education: [
    { id: "edg001", degree: "B.Tech Information Technology", institution: "KSR College Of Engineering", startYear: "09-07-2020", endYear: "10-05-2024", cgpa: 7.0 }
  ],
  skills: ["React.js", "JavaScript", "Front-End Development", "Next.js", "Node.js", "TypeScript", "MongoDB", "MERN Stack", "Tailwind CSS", "Bootstrap", "Ant Design", "Angular"],

  documents: { aadharProof: "[Aadhaar Redacted]", panProof: "pan_proof.pdf", passportProof: null, uanProof: null },
  
  organizations: [
    {
      companyId: "64f3b2c1e4b0a123456789ab",
      userExperienceId: "65a12345f4b0c789101112cd",
      workStatus: "active",
      companyName: "Duvee Technologies Private Limited",
      joinDate: "2026-06-01",
      exitDate: null,
      role: "Software Engineer – MERN Stack",
      department: "Engineering",
      manager: "Sathish",
      status: "active",
      rating: null,
      reasonForLeaving: null
    },
    { 
      companyId: "64f3b2c1e4b0a123456789ac",
      userExperienceId: "65a12345f4b0c789101112ce",
      workStatus: "inactive",
      companyName: "Freelance", 
      joinDate: "2025-11-01", 
      exitDate: "2026-05-31", 
      role: "Freelance MERN Stack Developer", 
      status: "resigned", 
      rating: 4.5, 
      reasonForLeaving: "Transitioned to full-time role" 
    },
    {   
      companyId: "64f3b2c1e4b0a123456789ad",
      userExperienceId: "65a12345f4b0c789101112cf",
      workStatus: "inactive",
      companyName: "CodeRays (Junior MERN Stack Developer)", 
      joinDate: "2025-07-01", 
      exitDate: "2025-11-01", 
      role: "Junior MERN Stack Developer", 
      status: "resigned", 
      rating: 4.4, 
      reasonForLeaving: "Career Growth" 
    },
    {   
      companyId: "64f3b2c1e4b0a123456789ae",
      userExperienceId: "65a12345f4b0c789101112d0",
      workStatus: "inactive",
      companyName: "CodeRays (Internship)", 
      joinDate: "2025-05-01", 
      exitDate: "2025-06-31", 
      role: "Junior Software Engineer Intern", 
      status: "completed", 
      rating: 4.5, 
      reasonForLeaving: "Internship completion" 
    },
    {   
      companyId: "64f3b2c1e4b0a123456789af",
      userExperienceId: "65a12345f4b0c789101112d1",
      workStatus: "inactive",
      companyName: "GramoSoft", 
      joinDate: "2025-03-01", 
      exitDate: "2025-05-31", 
      role: "React & Next.js Developer Trainee", 
      status: "completed", 
      rating: 4.6, 
      reasonForLeaving: "Internship completion" 
    },
    {   
      companyId: "64f3b2c1e4b0a123456789b0",
      userExperienceId: "65a12345f4b0c789101112d2",
      workStatus: "inactive",
      companyName: "Besant Technologies (junior Frontend Developer)", 
      joinDate: "2024-08-01", 
      exitDate: "2025-01-31", 
      role: "Junior Frontend Developer", 
      status: "resigned", 
      rating: 4.3, 
      reasonForLeaving: "Contract End" 
    },
    {   
      companyId: "64f3b2c1e4b0a123456789b1",
      userExperienceId: "65a12345f4b0c789101112d3",
      workStatus: "inactive",
      companyName: "Besant Technologies (Web Designer Intern)", 
      joinDate: "2024-07-01", 
      exitDate: "2024-08-31", 
      role: "Web Designer Intern", 
      status: "terminated", 
      rating: 4.2, 
      reasonForLeaving: "Internship completion" 
    }
  ],

  achievements: [
    {
      cat_color: "bg-amber-200",
      id: 1,
      title: "Performance Excellence Award",
      bg_color: "bg-amber-50 border border-amber-300",
      company: "Duvee Technologies",
      category: "Performance",
      description: "Successfully integrated complex backend APIs with responsive Next.js frontend modules ahead of schedule.",
      date: "2026-06-20",
      rating: 5
    },
    {
      cat_color: "bg-green-200",
      id: 2,
      title: "Best Intern 2025",
      bg_color: "bg-green-100 border border-green-300",
      company: "CodeRays IT Pvt Ltd",
      category: "best",
      description: "Demonstrated exceptional problem-solving skills and clean code practices during the MERN stack trainee program.",
      date: "2025-10-15",
      rating: 5
    },
    {
      cat_color: "bg-blue-200",
      id: 3,
      title: "Project Delivery Milestone",
      bg_color: "bg-blue-50 border border-blue-300",
      company: "Freelance",
      category: "Performance",
      description: "Designed and deployed a fully responsive E-Commerce application with complete CRUD operational capabilities.",
      date: "2025-12-05",
      rating: 4.9
    },
    {
      cat_color: "bg-purple-200",
      id: 4,
      title: "Consistent Learner Badge",
      bg_color: "bg-purple-50 border border-purple-300",
      company: "GramoSoft",
      category: "Learning Journey",
      description: "Successfully completed an intensive 50-day engineering sprint focusing on TypeScript type safety and SSR optimization.",
      date: "2025-05-10",
      rating: 5
    },
    {
      cat_color: "bg-green-200",
      id: 5,
      title: "UI Innovation Winner",
      bg_color: "bg-green-100 border border-green-300",
      company: "Besant Technologies",
      category: "best",
      description: "Recognized for converting complex UI design mockups into pixel-perfect, highly responsive Tailwind layouts.",
      date: "2024-12-20",
      rating: 4.8
    }
  ],
  emergencyContact: [
    {
      id: "ec1",
      name: "Unknown",
      relation: "Family",
      phone: "+91 9876543210",
    },
  ],

  employmentType: "Full Time",
  workMode: "On-site",
  noticePeriod: "30 Days",
  overallRating: 4.5,
  createdAt: "2026-06-01T09:00:00Z",
  updatedAt: "2026-06-26T11:02:00Z"
};