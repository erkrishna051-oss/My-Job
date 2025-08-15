import React, { useState, useEffect } from "react";

const App = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: "assistant",
      content: "Hello! I'm your AI Job Search Assistant. How can I help you find your next opportunity today?",
      suggestions: [
        "Find civil engineering jobs in Melbourne",
        "Show me marketing roles in Sydney",
        "What jobs match my skills?",
        "Help me apply for jobs"
      ]
    }
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [activeTab, setActiveTab] = useState("chat");
  const [applications, setApplications] = useState([
    {
      id: 1,
      title: "Senior Frontend Developer",
      company: "TechCorp",
      location: "Sydney, NSW",
      salary: "$120,000 - $150,000",
      type: "Full-time",
      status: "Applied",
      date: "2024-01-15",
      description: "Looking for experienced React developers to join our innovative team building cutting-edge web applications.",
      requirements: ["5+ years React", "TypeScript", "Node.js", "AWS"]
    },
    {
      id: 2,
      title: "Marketing Manager",
      company: "GrowthInc",
      location: "Melbourne, VIC",
      salary: "$95,000 - $110,000",
      type: "Full-time",
      status: "Interview Scheduled",
      date: "2024-01-10",
      description: "Lead our marketing team in developing and executing digital marketing strategies for our global clients.",
      requirements: ["Digital marketing", "SEO/SEM", "Team leadership", "Analytics"]
    },
    {
      id: 3,
      title: "Data Analyst",
      company: "DataDriven",
      location: "Remote",
      salary: "$85,000 - $100,000",
      type: "Full-time",
      status: "Reviewing",
      date: "2024-01-08",
      description: "Analyze large datasets to provide insights that drive business decisions and strategy.",
      requirements: ["SQL", "Python", "Data visualization", "Statistics"]
    }
  ]);
  const [profile, setProfile] = useState({
    name: "Alex Johnson",
    email: "alex.johnson@email.com",
    phone: "(02) 1234 5678",
    location: "Sydney, NSW",
    experience: "5 years",
    skills: ["React", "JavaScript", "Node.js", "AWS", "TypeScript", "MongoDB"],
    resume: "Senior Frontend Developer with 5 years of experience building scalable web applications using React and modern JavaScript frameworks. Proven track record of delivering high-performance applications that improve user engagement and business metrics."
  });
  const [showResumeModal, setShowResumeModal] = useState(false);
  const [currentJob, setCurrentJob] = useState(null);

  const jobListings = [
    {
      id: 101,
      title: "Frontend Developer",
      company: "InnovateTech",
      location: "Sydney, NSW",
      salary: "$110,000 - $130,000",
      type: "Full-time",
      experience: "Mid-level",
      posted: "2 days ago",
      description: "Join our dynamic team to build the next generation of web applications using React and modern frameworks.",
      requirements: ["React", "TypeScript", "Redux", "Testing"],
      match: 95
    },
    {
      id: 102,
      title: "UX Designer",
      company: "DesignStudio",
      location: "Melbourne, VIC",
      salary: "$90,000 - $110,000",
      type: "Full-time",
      experience: "Senior",
      posted: "1 day ago",
      description: "Create beautiful user experiences for our suite of products, working closely with product and engineering teams.",
      requirements: ["Figma", "User research", "Prototyping", "Accessibility"],
      match: 85
    },
    {
      id: 103,
      title: "DevOps Engineer",
      company: "CloudSolutions",
      location: "Remote",
      salary: "$130,000 - $160,000",
      type: "Full-time",
      experience: "Senior",
      posted: "3 days ago",
      description: "Manage our cloud infrastructure and CI/CD pipelines to ensure our applications are reliable and scalable.",
      requirements: ["AWS", "Docker", "Kubernetes", "Terraform"],
      match: 75
    }
  ];

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage = {
      id: messages.length + 1,
      type: "user",
      content: inputMessage
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage("");

    // Simulate AI response
    setTimeout(() => {
      let assistantResponse;
      
      if (inputMessage.toLowerCase().includes("find") || inputMessage.toLowerCase().includes("show me")) {
        assistantResponse = {
          id: messages.length + 2,
          type: "assistant",
          content: "I've found several job opportunities that match your criteria. Here are the top matches:",
          jobs: jobListings.slice(0, 3)
        };
      } else if (inputMessage.toLowerCase().includes("help") || inputMessage.toLowerCase().includes("apply")) {
        assistantResponse = {
          id: messages.length + 2,
          type: "assistant",
          content: "I can help you with your job search! Here's what I can do:\n\n• Find and filter job opportunities\n• Auto-fill job applications\n• Optimize your resume and cover letter\n• Track your applications\n• Provide personalized recommendations",
          suggestions: [
            "Show me jobs in my field",
            "Help me improve my resume",
            "Find remote jobs",
            "Track my applications"
          ]
        };
      } else {
        assistantResponse = {
          id: messages.length + 2,
          type: "assistant",
          content: "I understand you're looking for job opportunities. Could you please provide more details about the type of job you're looking for, your preferred location, and experience level?",
          suggestions: [
            "Find jobs in Sydney",
            "Show me remote opportunities",
            "What jobs match my skills?",
            "Help me apply"
          ]
        };
      }

      setMessages(prev => [...prev, assistantResponse]);
    }, 1000);
  };

  const handleApply = (job) => {
    setCurrentJob(job);
    setShowResumeModal(true);
  };

  const handleConfirmApply = () => {
    const newApplication = {
      id: applications.length + 1,
      title: currentJob.title,
      company: currentJob.company,
      location: currentJob.location,
      salary: currentJob.salary,
      type: currentJob.type,
      status: "Applied",
      date: new Date().toISOString().split('T')[0],
      description: currentJob.description,
      requirements: currentJob.requirements
    };

    setApplications(prev => [newApplication, ...prev]);
    setShowResumeModal(false);
    setCurrentJob(null);

    setMessages(prev => [
      ...prev,
      {
        id: messages.length + 1,
        type: "assistant",
        content: `Great! I've successfully applied for the ${currentJob.title} position at ${currentJob.company}. Your application has been submitted and is now being tracked.`
      }
    ]);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Applied": return "bg-blue-100 text-blue-800";
      case "Interview Scheduled": return "bg-green-100 text-green-800";
      case "Reviewing": return "bg-yellow-100 text-yellow-800";
      case "Rejected": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">JobCopilot</h1>
                <p className="text-sm text-gray-500">AI-Powered Job Search Assistant</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-sm text-gray-500">
                Welcome, {profile.name.split(' ')[0]}
              </div>
              <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-medium">
                  {profile.name.split(' ').map(n => n[0]).join('')}
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Navigation Tabs */}
        <div className="flex space-x-1 bg-white rounded-lg p-1 shadow-sm mb-8">
          {[
            { id: "chat", label: "Chat Assistant", icon: "MessageCircle" },
            { id: "jobs", label: "Job Search", icon: "Search" },
            { id: "applications", label: "Applications", icon: "Briefcase" },
            { id: "profile", label: "Profile", icon: "User" }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === tab.id
                  ? "bg-blue-50 text-blue-700 shadow-sm"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {tab.icon === "MessageCircle" && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />}
                {tab.icon === "Search" && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />}
                {tab.icon === "Briefcase" && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0V6a2 2 0 012 2v6a2 2 0 01-2 2H8a2 2 0 01-2-2V8a2 2 0 012-2V6" />}
                {tab.icon === "User" && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />}
              </svg>
              {tab.label}
            </button>
          ))}
        </div>

        {/* Chat Interface */}
        {activeTab === "chat" && (
          <div className="bg-white rounded-xl shadow-sm border">
            <div className="p-6 border-b">
              <h2 className="text-lg font-semibold text-gray-900">AI Job Assistant</h2>
              <p className="text-sm text-gray-500 mt-1">Ask me anything about job searching, applications, or career advice.</p>
            </div>
            
            <div className="h-96 overflow-y-auto p-6 space-y-4">
              {messages.map((message) => (
                <div key={message.id} className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-3xl rounded-lg px-4 py-3 ${
                    message.type === 'user'
                      ? 'bg-blue-500 text-white rounded-tr-none'
                      : 'bg-gray-100 text-gray-900 rounded-tl-none'
                  }`}>
                    <p className="text-sm">{message.content}</p>
                    
                    {message.jobs && (
                      <div className="mt-3 space-y-2">
                        {message.jobs.map((job) => (
                          <div key={job.id} className="bg-white p-3 rounded border">
                            <div className="flex justify-between items-start">
                              <div>
                                <h4 className="font-medium text-gray-900">{job.title}</h4>
                                <p className="text-sm text-gray-600">{job.company} • {job.location}</p>
                                <p className="text-sm text-gray-500">{job.salary}</p>
                              </div>
                              <div className="text-right">
                                <span className="inline-block bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                                  {job.match}% Match
                                </span>
                              </div>
                            </div>
                            <button 
                              onClick={() => handleApply(job)}
                              className="mt-2 w-full bg-blue-500 text-white text-sm px-3 py-1 rounded hover:bg-blue-600 transition-colors"
                            >
                              Apply Now
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                    
                    {message.suggestions && (
                      <div className="mt-3 space-y-2">
                        {message.suggestions.map((suggestion, index) => (
                          <button
                            key={index}
                            onClick={() => setInputMessage(suggestion)}
                            className="block w-full text-left text-sm bg-white bg-opacity-20 hover:bg-opacity-30 px-3 py-2 rounded"
                          >
                            {suggestion}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
            
            <div className="p-4 border-t">
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Ask about jobs, applications, or career advice..."
                  className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <button
                  onClick={handleSendMessage}
                  className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition-colors font-medium"
                >
                  Send
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Job Search */}
        {activeTab === "jobs" && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Job Search</h2>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <input
                  type="text"
                  placeholder="Job title, company, or keywords"
                  className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <input
                  type="text"
                  placeholder="Location"
                  className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <select className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option>All Experience Levels</option>
                  <option>Entry Level</option>
                  <option>Mid Level</option>
                  <option>Senior Level</option>
                </select>
                <button className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors font-medium">
                  Search
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {jobListings.map((job) => (
                <div key={job.id} className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">{job.title}</h3>
                      <p className="text-gray-600">{job.company} • {job.location}</p>
                    </div>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      {job.match}% Match
                    </span>
                  </div>
                  
                  <p className="text-gray-700 text-sm mb-4">{job.description}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {job.requirements.map((req, index) => (
                      <span key={index} className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">
                        {req}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <div className="text-sm text-gray-500">
                      <span className="font-medium">{job.salary}</span> • {job.type} • {job.posted}
                    </div>
                    <button
                      onClick={() => handleApply(job)}
                      className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors text-sm font-medium"
                    >
                      Apply Now
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Applications */}
        {activeTab === "applications" && (
          <div className="bg-white rounded-xl shadow-sm">
            <div className="p-6 border-b">
              <h2 className="text-lg font-semibold text-gray-900">My Applications</h2>
              <p className="text-sm text-gray-500 mt-1">Track the status of all your job applications</p>
            </div>
            
            <div className="divide-y">
              {applications.map((app) => (
                <div key={app.id} className="p-6 hover:bg-gray-50 transition-colors">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900">{app.title}</h3>
                      <p className="text-gray-600">{app.company} • {app.location}</p>
                      <p className="text-gray-500 text-sm mt-1">{app.description}</p>
                      
                      <div className="flex flex-wrap gap-2 mt-3">
                        {app.requirements.map((req, index) => (
                          <span key={index} className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">
                            {req}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    <div className="text-right ml-6">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(app.status)}`}>
                        {app.status}
                      </span>
                      <p className="text-sm text-gray-500 mt-1">{app.date}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Profile */}
        {activeTab === "profile" && (
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">My Profile</h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <h3 className="text-md font-semibold text-gray-900 mb-4">Personal Information</h3>
                <div className="space-y-4">
                  {Object.entries(profile).map(([key, value]) => {
                    if (key === 'skills' || key === 'resume') return null;
                    return (
                      <div key={key}>
                        <label className="text-sm font-medium text-gray-700 capitalize">{key.replace(/([A-Z])/g, ' $1')}</label>
                        <p className="text-gray-900 mt-1">{value}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
              
              <div>
                <h3 className="text-md font-semibold text-gray-900 mb-4">Skills & Experience</h3>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700">Skills</label>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {profile.skills.map((skill, index) => (
                        <span key={index} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium text-gray-700">Resume Summary</label>
                    <p className="text-gray-900 mt-1 text-sm leading-relaxed">{profile.resume}</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-8 pt-6 border-t">
              <h3 className="text-md font-semibold text-gray-900 mb-4">AI-Powered Recommendations</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-green-50 p-4 rounded-lg">
                  <h4 className="font-medium text-green-900">Recommended Jobs</h4>
                  <p className="text-green-700 text-sm mt-1">3 new opportunities matching your skills</p>
                </div>
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h4 className="font-medium text-blue-900">Skill Gaps</h4>
                  <p className="text-blue-700 text-sm mt-1">Consider learning TypeScript and GraphQL</p>
                </div>
                <div className="bg-purple-50 p-4 rounded-lg">
                  <h4 className="font-medium text-purple-900">Application Success</h4>
                  <p className="text-purple-700 text-sm mt-1">85% match rate with recent applications</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Resume Modal */}
      {showResumeModal && currentJob && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-96 overflow-y-auto">
            <div className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Ready to Apply for {currentJob.title} at {currentJob.company}?
              </h3>
              
              <div className="bg-gray-50 p-4 rounded-lg mb-4">
                <h4 className="font-medium text-gray-900">Your Resume Summary</h4>
                <p className="text-gray-700 text-sm mt-2">{profile.resume}</p>
              </div>
              
              <div className="flex justify-end space-x-3">
                <button
                  onClick={() => setShowResumeModal(false)}
                  className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleConfirmApply}
                  className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-medium"
                >
                  Apply with AI Optimization
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;