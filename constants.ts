
import { CVData } from './types';

export const INITIAL_CV_DATA: CVData = {
  name: "Sarah Jenkins",
  jobTitle: "Senior Marketing Manager",
  summary: "Dynamic Marketing Professional with over 8 years of experience in brand strategy, digital campaign management, and market analysis. Proven ability to drive revenue growth through data-driven storytelling and cross-functional leadership. Expert in scaling global brands and managing multi-million dollar budgets.",
  contact: {
    email: "sarah.jenkins@email.com",
    phone: "+1 (555) 987-6543",
    location: "Chicago, IL",
    linkedin: "linkedin.com/in/sjenkins-marketing",
    github: "github.com/sjenkins-portfolio",
    website: "sarahjenkins.me"
  },
  experiences: [
    {
      id: "1",
      company: "Global Reach Media",
      role: "Strategy Director",
      period: "2019 - Present",
      description: [
        "Led a team of 12 creative professionals to execute integrated marketing campaigns across 5 continents.",
        "Increased customer acquisition by 25% year-over-year through optimized SEO and SEM strategies.",
        "Negotiated partnerships with major industry influencers, expanding brand reach by 2 million followers."
      ]
    },
    {
      id: "2",
      company: "Starlight Boutique",
      role: "Brand Specialist",
      period: "2015 - 2019",
      description: [
        "Rebranded the flagship retail line, resulting in a 15% increase in foot traffic within the first quarter.",
        "Managed a social media presence across four platforms with a total engagement rate of 8%.",
        "Coordinated with PR agencies to secure features in top-tier fashion publications."
      ]
    }
  ],
  education: [
    {
      id: "edu1",
      institution: "Northwestern University",
      degree: "M.S. in Integrated Marketing Communications",
      period: "2013 - 2015"
    }
  ],
  projects: [
    {
      id: "p1",
      name: "The Sustainable Growth Initiative",
      description: "A non-profit campaign focused on reducing corporate carbon footprints through shared logistics.",
      link: "growth-initiative.org"
    }
  ],
  skills: [
    { id: "s1", name: "Strategic Planning", level: 95 },
    { id: "s2", name: "Digital Advertising", level: 90 },
    { id: "s3", name: "Team Leadership", level: 85 },
    { id: "s4", name: "Market Research", level: 95 },
    { id: "s5", name: "Public Relations", level: 80 }
  ],
  languages: ["English (Native)", "Spanish (Fluent)", "French (Conversational)"],
  certifications: ["Google Ads Search Certification", "HubSpot Content Marketing Certification"]
};
