
import React from 'react';
import { CVData } from '../types';
import { Mail, Phone, MapPin, LinkedIn, Github, Globe } from './Icons';

interface ResumeTemplateProps {
  data: CVData;
}

const ResumeTemplate: React.FC<ResumeTemplateProps> = ({ data }) => {
  return (
    <div 
      id="cv-printable-area"
      className="bg-white mx-auto shadow-2xl overflow-hidden print:shadow-none min-h-[1122px] max-w-[800px] border border-gray-100 flex flex-col"
      style={{ width: '100%', minHeight: '1122px' }}
    >
      {/* Three-Column Grid Body: Stacks on mobile, 5-col on desktop/print */}
      <div className="flex-grow grid grid-cols-1 md:grid-cols-5 h-full">
        {/* Left Column (Sidebar) */}
        <div className="md:col-span-1 bg-slate-900 text-white p-6 flex flex-col space-y-8 order-2 md:order-1">
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4 border-b border-slate-700 pb-2">Contact</h3>
            <ul className="space-y-4 text-xs font-light">
              {data.contact.email && (
                <li className="flex items-center gap-2">
                  <span className="text-slate-400"><Mail /></span>
                  <span className="truncate">{data.contact.email}</span>
                </li>
              )}
              {data.contact.phone && (
                <li className="flex items-center gap-2">
                  <span className="text-slate-400"><Phone /></span>
                  <span>{data.contact.phone}</span>
                </li>
              )}
              {data.contact.location && (
                <li className="flex items-center gap-2">
                  <span className="text-slate-400"><MapPin /></span>
                  <span>{data.contact.location}</span>
                </li>
              )}
              {data.contact.linkedin && (
                <li className="flex items-center gap-2">
                  <span className="text-slate-400"><LinkedIn /></span>
                  <span className="truncate">{data.contact.linkedin}</span>
                </li>
              )}
              {data.contact.github && (
                <li className="flex items-center gap-2">
                  <span className="text-slate-400"><Github /></span>
                  <span className="truncate">{data.contact.github}</span>
                </li>
              )}
              {data.contact.website && (
                <li className="flex items-center gap-2">
                  <span className="text-slate-400"><Globe /></span>
                  <span className="truncate">{data.contact.website}</span>
                </li>
              )}
            </ul>
          </div>

          {data.education.length > 0 && (
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4 border-b border-slate-700 pb-2">Education</h3>
              {data.education.map(edu => (
                <div key={edu.id} className="mb-4">
                  <p className="font-semibold text-sm leading-tight">{edu.institution}</p>
                  <p className="text-xs text-slate-300 italic">{edu.degree}</p>
                  <p className="text-xs text-slate-400">{edu.period}</p>
                </div>
              ))}
            </div>
          )}

          {data.languages.length > 0 && (
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4 border-b border-slate-700 pb-2">Languages</h3>
              <ul className="space-y-2 text-xs font-light">
                {data.languages.filter(l => l.trim()).map((lang, idx) => (
                  <li key={idx}>
                    <span>{lang}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Main/Center Column */}
        <div className="md:col-span-3 p-8 bg-white md:border-x border-gray-100 order-1 md:order-2">
          {data.summary && (
            <section className="mb-10">
              <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-slate-800 mb-4 flex items-center gap-2">
                <span className="h-[2px] w-4 bg-slate-800"></span>
                Professional Profile
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed text-justify">
                {data.summary}
              </p>
            </section>
          )}

          {data.experiences.length > 0 && (
            <section className="mb-10">
              <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-slate-800 mb-4 flex items-center gap-2">
                <span className="h-[2px] w-4 bg-slate-800"></span>
                Work History
              </h3>
              <div className="space-y-8">
                {data.experiences.map(exp => (
                  <div key={exp.id}>
                    <div className="flex justify-between items-baseline mb-1">
                      <h4 className="font-bold text-slate-800 text-base">{exp.role}</h4>
                      <span className="text-xs font-medium text-slate-500 whitespace-nowrap ml-2">{exp.period}</span>
                    </div>
                    <p className="text-sm text-slate-500 italic mb-2 font-medium">{exp.company}</p>
                    <ul className="list-disc ml-4 space-y-1">
                      {exp.description.filter(b => b.trim()).map((bullet, idx) => (
                        <li key={idx} className="text-slate-600 text-sm leading-relaxed">
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          )}

          {data.projects.length > 0 && (
            <section>
              <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-slate-800 mb-4 flex items-center gap-2">
                <span className="h-[2px] w-4 bg-slate-800"></span>
                Projects & Initiatives
              </h3>
              <div className="space-y-4">
                {data.projects.map(project => (
                  <div key={project.id}>
                    <h4 className="font-semibold text-slate-800 text-sm">{project.name}</h4>
                    <p className="text-slate-600 text-xs leading-relaxed mt-1">
                      {project.description}
                    </p>
                    {project.link && (
                      <a href={`https://${project.link}`} className="text-blue-600 text-[10px] hover:underline mt-1 block">
                        {project.link}
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Right Column (Skills & Certs) */}
        <div className="md:col-span-1 bg-slate-50 p-6 flex flex-col space-y-8 order-3">
          {data.skills.length > 0 && (
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-slate-800 mb-4 border-b border-slate-200 pb-2">Competencies</h3>
              <div className="space-y-4">
                {data.skills.map(skill => (
                  <div key={skill.id}>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-[10px] font-bold text-slate-700 uppercase tracking-tight">{skill.name}</span>
                      <span className="text-[10px] text-slate-400">{skill.level}%</span>
                    </div>
                    <div className="h-1 bg-slate-200 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-slate-800 transition-all duration-500" 
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {data.certifications.length > 0 && (
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-slate-800 mb-4 border-b border-slate-200 pb-2">Accreditations</h3>
              <ul className="space-y-4">
                {data.certifications.filter(c => c.trim()).map((cert, idx) => (
                  <li key={idx} className="text-xs text-slate-600 font-medium leading-tight">
                    {cert}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ResumeTemplate;
