// Comprehensive companies database for students
const companiesDatabase = [
    // Technology Companies
    {
        name: "Google",
        industry: "technology",
        location: "mountain-view",
        description: "Global technology company specializing in search, cloud computing, and advertising technologies. Offers extensive internship and new graduate programs.",
        experienceLevels: ["internship", "entry-level", "mid-level"],
        positions: ["Software Engineer", "Product Manager", "Data Scientist", "UX Designer"],
        rating: 4.5,
        tags: ["Tech Giant", "Innovation", "Great Benefits", "Remote Options"],
        website: "https://careers.google.com",
        applicationLink: "https://careers.google.com/jobs/"
    },
    {
        name: "Microsoft",
        industry: "technology",
        location: "redmond",
        description: "Leading technology corporation developing software, services, devices and solutions. Strong focus on cloud computing and AI.",
        experienceLevels: ["internship", "entry-level", "mid-level"],
        positions: ["Software Engineer", "Cloud Architect", "AI Researcher", "Program Manager"],
        rating: 4.4,
        tags: ["Cloud Computing", "AI", "Enterprise", "Diversity"],
        website: "https://careers.microsoft.com",
        applicationLink: "https://careers.microsoft.com/us/en"
    },
    {
        name: "Apple",
        industry: "technology",
        location: "cupertino",
        description: "Multinational technology company designing, developing, and selling consumer electronics, software, and online services.",
        experienceLevels: ["internship", "entry-level", "mid-level"],
        positions: ["Software Engineer", "Hardware Engineer", "Designer", "Product Manager"],
        rating: 4.3,
        tags: ["Innovation", "Design", "Premium", "Privacy"],
        website: "https://www.apple.com/careers/",
        applicationLink: "https://www.apple.com/careers/us/"
    },
    {
        name: "Amazon",
        industry: "technology",
        location: "seattle",
        description: "Global e-commerce and cloud computing company. Offers diverse opportunities in retail, AWS, and logistics.",
        experienceLevels: ["internship", "entry-level", "mid-level", "senior"],
        positions: ["Software Engineer", "Operations Manager", "Data Engineer", "Product Manager"],
        rating: 4.1,
        tags: ["E-commerce", "AWS", "Logistics", "Scale"],
        website: "https://www.amazon.jobs",
        applicationLink: "https://www.amazon.jobs/en/teams/student-programs"
    },
    {
        name: "Meta (Facebook)",
        industry: "technology",
        location: "menlo-park",
        description: "Social media and technology company connecting people through social networking platforms and virtual reality.",
        experienceLevels: ["internship", "entry-level", "mid-level"],
        positions: ["Software Engineer", "Data Scientist", "Product Designer", "Research Scientist"],
        rating: 4.2,
        tags: ["Social Media", "VR/AR", "AI", "Remote Work"],
        website: "https://www.metacareers.com",
        applicationLink: "https://www.metacareers.com/jobs/"
    },
    {
        name: "Netflix",
        industry: "technology",
        location: "los-gatos",
        description: "Streaming entertainment service offering TV series, films, and documentaries across various genres and languages.",
        experienceLevels: ["internship", "entry-level", "mid-level"],
        positions: ["Software Engineer", "Data Scientist", "Content Analyst", "Product Manager"],
        rating: 4.0,
        tags: ["Streaming", "Entertainment", "Data Science", "Global"],
        website: "https://jobs.netflix.com",
        applicationLink: "https://jobs.netflix.com/jobs"
    },
    {
        name: "Spotify",
        industry: "technology",
        location: "new-york",
        description: "Audio streaming platform providing music, podcasts, and other digital audio content globally.",
        experienceLevels: ["internship", "entry-level", "mid-level"],
        positions: ["Software Engineer", "Data Scientist", "Product Manager", "UX Designer"],
        rating: 4.2,
        tags: ["Music", "Streaming", "Podcasts", "Global"],
        website: "https://www.spotifyjobs.com",
        applicationLink: "https://www.spotifyjobs.com/students/"
    },
    {
        name: "Tesla",
        industry: "technology",
        location: "austin",
        description: "Electric vehicle and clean energy company manufacturing electric cars, energy storage systems, and solar panels.",
        experienceLevels: ["internship", "entry-level", "mid-level"],
        positions: ["Software Engineer", "Mechanical Engineer", "Battery Engineer", "Product Manager"],
        rating: 3.8,
        tags: ["Electric Vehicles", "Clean Energy", "Innovation", "Sustainability"],
        website: "https://www.tesla.com/careers",
        applicationLink: "https://www.tesla.com/careers/search/?query=students"
    },

    // Finance Companies
    {
        name: "JPMorgan Chase",
        industry: "finance",
        location: "new-york",
        description: "Global financial services firm providing investment banking, asset management, and retail banking services.",
        experienceLevels: ["internship", "entry-level", "mid-level"],
        positions: ["Analyst", "Software Engineer", "Risk Analyst", "Investment Banking Analyst"],
        rating: 4.0,
        tags: ["Banking", "Investment", "Technology", "Global"],
        website: "https://careers.jpmorgan.com",
        applicationLink: "https://careers.jpmorgan.com/careers/students"
    },
    {
        name: "Goldman Sachs",
        industry: "finance",
        location: "new-york",
        description: "Leading global investment banking, securities, and investment management firm.",
        experienceLevels: ["internship", "entry-level"],
        positions: ["Analyst", "Software Engineer", "Operations Analyst", "Risk Analyst"],
        rating: 4.1,
        tags: ["Investment Banking", "Finance", "Prestigious", "High-Paying"],
        website: "https://www.goldmansachs.com/careers",
        applicationLink: "https://www.goldmansachs.com/careers/students/"
    },
    {
        name: "Morgan Stanley",
        industry: "finance",
        location: "new-york",
        description: "Global financial services firm providing investment banking, wealth management, and asset management services.",
        experienceLevels: ["internship", "entry-level", "mid-level"],
        positions: ["Analyst", "Software Engineer", "Wealth Management Analyst", "Risk Analyst"],
        rating: 4.0,
        tags: ["Investment Banking", "Wealth Management", "Global", "Technology"],
        website: "https://www.morganstanley.com/careers",
        applicationLink: "https://www.morganstanley.com/careers/students-and-graduates"
    },

    // Healthcare Companies
    {
        name: "Johnson & Johnson",
        industry: "healthcare",
        location: "new-brunswick",
        description: "Multinational corporation developing medical devices, pharmaceuticals, and consumer packaged goods.",
        experienceLevels: ["internship", "entry-level", "mid-level"],
        positions: ["Research Scientist", "Engineer", "Data Analyst", "Product Manager"],
        rating: 4.2,
        tags: ["Pharmaceuticals", "Medical Devices", "Research", "Healthcare"],
        website: "https://www.jnj.com/careers",
        applicationLink: "https://www.jnj.com/careers/students"
    },
    {
        name: "Pfizer",
        industry: "healthcare",
        location: "new-york",
        description: "Global pharmaceutical corporation developing and producing medicines and vaccines for various diseases.",
        experienceLevels: ["internship", "entry-level", "mid-level"],
        positions: ["Research Scientist", "Data Scientist", "Regulatory Affairs", "Quality Assurance"],
        rating: 4.0,
        tags: ["Pharmaceuticals", "Research", "Global", "Healthcare"],
        website: "https://www.pfizer.com/careers",
        applicationLink: "https://www.pfizer.com/careers/students"
    },

    // Consulting Companies
    {
        name: "McKinsey & Company",
        industry: "consulting",
        location: "new-york",
        description: "Global management consulting firm serving leading businesses, governments, and institutions.",
        experienceLevels: ["internship", "entry-level"],
        positions: ["Business Analyst", "Associate", "Data Scientist", "Research Analyst"],
        rating: 4.3,
        tags: ["Management Consulting", "Prestigious", "High-Paying", "Global"],
        website: "https://www.mckinsey.com/careers",
        applicationLink: "https://www.mckinsey.com/careers/students"
    },
    {
        name: "Boston Consulting Group",
        industry: "consulting",
        location: "boston",
        description: "Global management consulting firm providing strategic advice to businesses and organizations.",
        experienceLevels: ["internship", "entry-level"],
        positions: ["Associate", "Consultant", "Data Scientist", "Research Analyst"],
        rating: 4.2,
        tags: ["Management Consulting", "Strategy", "Prestigious", "Innovation"],
        website: "https://www.bcg.com/careers",
        applicationLink: "https://www.bcg.com/careers/students"
    },
    {
        name: "Deloitte",
        industry: "consulting",
        location: "new-york",
        description: "Global professional services network providing audit, consulting, tax, and advisory services.",
        experienceLevels: ["internship", "entry-level", "mid-level"],
        positions: ["Analyst", "Consultant", "Auditor", "Tax Associate"],
        rating: 3.9,
        tags: ["Professional Services", "Audit", "Consulting", "Global"],
        website: "https://www.deloitte.com/careers",
        applicationLink: "https://www.deloitte.com/global/en/careers/students.html"
    },

    // Education Companies
    {
        name: "Coursera",
        industry: "education",
        location: "mountain-view",
        description: "Online learning platform offering courses, specializations, and degrees from top universities and companies.",
        experienceLevels: ["internship", "entry-level", "mid-level"],
        positions: ["Software Engineer", "Product Manager", "Data Scientist", "Content Manager"],
        rating: 4.1,
        tags: ["Online Learning", "EdTech", "Remote", "Education"],
        website: "https://about.coursera.org/careers",
        applicationLink: "https://about.coursera.org/careers/jobs/"
    },
    {
        name: "Khan Academy",
        industry: "education",
        location: "mountain-view",
        description: "Non-profit educational organization providing free online courses, lessons, and practice exercises.",
        experienceLevels: ["internship", "entry-level"],
        positions: ["Software Engineer", "Content Creator", "Data Analyst", "Product Manager"],
        rating: 4.3,
        tags: ["Non-Profit", "Education", "Remote", "Social Impact"],
        website: "https://www.khanacademy.org/careers",
        applicationLink: "https://www.khanacademy.org/careers"
    },

    // Marketing Companies
    {
        name: "HubSpot",
        industry: "marketing",
        location: "cambridge",
        description: "Software company providing tools for inbound marketing, sales, and customer service.",
        experienceLevels: ["internship", "entry-level", "mid-level"],
        positions: ["Software Engineer", "Marketing Analyst", "Sales Representative", "Product Manager"],
        rating: 4.2,
        tags: ["Marketing Software", "SaaS", "Remote", "Growth"],
        website: "https://www.hubspot.com/careers",
        applicationLink: "https://www.hubspot.com/careers/students"
    },
    {
        name: "Salesforce",
        industry: "marketing",
        location: "san-francisco",
        description: "Cloud-based software company providing customer relationship management services and applications.",
        experienceLevels: ["internship", "entry-level", "mid-level"],
        positions: ["Software Engineer", "Sales Representative", "Product Manager", "Data Analyst"],
        rating: 4.1,
        tags: ["CRM", "Cloud", "SaaS", "Enterprise"],
        website: "https://www.salesforce.com/company/careers",
        applicationLink: "https://www.salesforce.com/company/careers/university-recruiting/"
    },

    // Engineering Companies
    {
        name: "SpaceX",
        industry: "engineering",
        location: "hawthorne",
        description: "Aerospace manufacturer and space transportation company developing rockets and spacecraft.",
        experienceLevels: ["internship", "entry-level", "mid-level"],
        positions: ["Aerospace Engineer", "Software Engineer", "Mechanical Engineer", "Manufacturing Engineer"],
        rating: 4.0,
        tags: ["Aerospace", "Innovation", "Engineering", "Space"],
        website: "https://www.spacex.com/careers",
        applicationLink: "https://www.spacex.com/careers/positions/"
    },
    {
        name: "Boeing",
        industry: "engineering",
        location: "chicago",
        description: "Multinational corporation designing, manufacturing, and selling airplanes, rotorcraft, rockets, and satellites.",
        experienceLevels: ["internship", "entry-level", "mid-level"],
        positions: ["Aerospace Engineer", "Software Engineer", "Mechanical Engineer", "Systems Engineer"],
        rating: 3.8,
        tags: ["Aerospace", "Defense", "Engineering", "Global"],
        website: "https://jobs.boeing.com",
        applicationLink: "https://jobs.boeing.com/content/Early-Careers/?locale=en_US"
    },

    // Remote-First Companies
    {
        name: "GitHub",
        industry: "technology",
        location: "remote",
        description: "Development platform for software collaboration, version control, and code hosting.",
        experienceLevels: ["internship", "entry-level", "mid-level"],
        positions: ["Software Engineer", "Product Manager", "Security Engineer", "Developer Advocate"],
        rating: 4.3,
        tags: ["Remote-First", "Developer Tools", "Open Source", "Microsoft"],
        website: "https://github.com/about/careers",
        applicationLink: "https://github.com/about/careers"
    },
    {
        name: "Shopify",
        industry: "technology",
        location: "remote",
        description: "E-commerce platform enabling businesses to create online stores and retail point-of-sale systems.",
        experienceLevels: ["internship", "entry-level", "mid-level"],
        positions: ["Software Engineer", "Product Manager", "Data Scientist", "UX Designer"],
        rating: 4.1,
        tags: ["Remote-First", "E-commerce", "SaaS", "Canadian"],
        website: "https://www.shopify.com/careers",
        applicationLink: "https://www.shopify.com/careers"
    },
    {
        name: "Zoom",
        industry: "technology",
        location: "remote",
        description: "Video conferencing and online meeting platform for remote collaboration and communication.",
        experienceLevels: ["internship", "entry-level", "mid-level"],
        positions: ["Software Engineer", "Product Manager", "UX Designer", "Sales Engineer"],
        rating: 3.9,
        tags: ["Remote-First", "Video Conferencing", "Communication", "Pandemic Growth"],
        website: "https://zoom.us/careers",
        applicationLink: "https://zoom.us/careers"
    }
];

// Helper functions for filtering and searching
function filterCompanies(filters) {
    let filtered = companiesDatabase;
    
    if (filters.industry) {
        filtered = filtered.filter(company => company.industry === filters.industry);
    }
    
    if (filters.location) {
        filtered = filtered.filter(company => company.location === filters.location);
    }
    
    if (filters.experienceLevel) {
        filtered = filtered.filter(company => 
            company.experienceLevels.includes(filters.experienceLevel)
        );
    }
    
    return filtered;
}

function searchCompanies(query) {
    const searchTerm = query.toLowerCase();
    
    return companiesDatabase.filter(company => {
        // Search in company name
        if (company.name.toLowerCase().includes(searchTerm)) {
            return true;
        }
        
        // Search in description
        if (company.description.toLowerCase().includes(searchTerm)) {
            return true;
        }
        
        // Search in positions
        if (company.positions.some(position => 
            position.toLowerCase().includes(searchTerm)
        )) {
            return true;
        }
        
        // Search in tags
        if (company.tags.some(tag => 
            tag.toLowerCase().includes(searchTerm)
        )) {
            return true;
        }
        
        // Search in industry
        if (company.industry.toLowerCase().includes(searchTerm)) {
            return true;
        }
        
        return false;
    });
}

function getCompaniesByKeywords(keywords) {
    const keywordArray = keywords.toLowerCase().split(' ');
    
    return companiesDatabase.filter(company => {
        const companyText = [
            company.name,
            company.description,
            company.industry,
            ...company.positions,
            ...company.tags,
            company.location
        ].join(' ').toLowerCase();
        
        return keywordArray.some(keyword => companyText.includes(keyword));
    });
}

function getRecommendations(studentProfile) {
    let recommendations = [...companiesDatabase];
    
    // Filter by field of study
    if (studentProfile.fieldOfStudy) {
        const field = studentProfile.fieldOfStudy.toLowerCase();
        recommendations = recommendations.filter(company => {
            const companyText = [
                company.description,
                ...company.positions,
                ...company.tags
            ].join(' ').toLowerCase();
            
            return companyText.includes(field) || 
                   (field.includes('computer') && company.industry === 'technology') ||
                   (field.includes('business') && ['finance', 'consulting', 'marketing'].includes(company.industry));
        });
    }
    
    // Filter by experience level
    if (studentProfile.experienceLevel) {
        recommendations = recommendations.filter(company =>
            company.experienceLevels.includes(studentProfile.experienceLevel)
        );
    }
    
    // Filter by location preference
    if (studentProfile.locationPreference) {
        recommendations = recommendations.filter(company =>
            company.location === studentProfile.locationPreference ||
            company.location === 'remote'
        );
    }
    
    // Sort by rating
    recommendations.sort((a, b) => b.rating - a.rating);
    
    return recommendations.slice(0, 10); // Top 10 recommendations
}