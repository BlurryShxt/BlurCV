
import React from 'react';
import { CVData, Experience, Education, Skill, Project } from '../types';

interface EditorProps {
  data: CVData;
  onChange: (newData: CVData) => void;
}

const Editor: React.FC<EditorProps> = ({ data, onChange }) => {
  const updateContact = (field: string, value: string) => {
    onChange({
      ...data,
      contact: { ...data.contact, [field]: value }
    });
  };

  const addItem = (field: keyof CVData, newItem: any) => {
    onChange({
      ...data,
      [field]: [...(data[field] as any[]), newItem]
    });
  };

  const removeItem = (field: keyof CVData, id: string) => {
    onChange({
      ...data,
      [field]: (data[field] as any[]).filter((item: any) => item.id !== id)
    });
  };

  const updateArrayItem = (field: keyof CVData, id: string, key: string, value: any) => {
    onChange({
      ...data,
      [field]: (data[field] as any[]).map((item: any) => 
        item.id === id ? { ...item, [key]: value } : item
      )
    });
  };

  return (
    <div className="flex flex-col h-full bg-slate-50 border-r border-gray-200 overflow-y-auto no-print">
      <div className="p-6 space-y-8 pb-20">
        <h2 className="text-lg font-bold text-slate-900 border-b pb-4">CV Content Editor</h2>
        
        {/* Personal Details */}
        <div className="space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500">Personal Details</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-bold text-slate-400">FULL NAME</label>
              <input 
                type="text" 
                value={data.name} 
                onChange={e => onChange({...data, name: e.target.value})}
                className="bg-white border border-gray-200 rounded p-2 text-sm focus:ring-2 focus:ring-slate-200 outline-none"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[10px] font-bold text-slate-400">JOB TITLE</label>
              <input 
                type="text" 
                value={data.jobTitle} 
                onChange={e => onChange({...data, jobTitle: e.target.value})}
                className="bg-white border border-gray-200 rounded p-2 text-sm focus:ring-2 focus:ring-slate-200 outline-none"
              />
            </div>
          </div>
        </div>

        {/* Professional Summary */}
        <div className="space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500">Professional Summary</h3>
          <textarea 
            rows={4}
            value={data.summary} 
            onChange={e => onChange({...data, summary: e.target.value})}
            className="w-full bg-white border border-gray-200 rounded p-3 text-sm focus:ring-2 focus:ring-slate-200 outline-none resize-none"
          />
        </div>

        {/* Experience Editor */}
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500">Experience</h3>
            <button 
              onClick={() => addItem('experiences', { id: Date.now().toString(), company: '', role: '', period: '', description: [''] })}
              className="text-[10px] bg-slate-200 hover:bg-slate-300 px-2 py-1 rounded font-bold uppercase"
            >+ Add</button>
          </div>
          {data.experiences.map((exp) => (
            <div key={exp.id} className="p-4 bg-white border border-gray-200 rounded-lg space-y-3 relative group">
              <button 
                onClick={() => removeItem('experiences', exp.id)}
                className="absolute top-2 right-2 text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
              >×</button>
              <input 
                placeholder="Organization / Company"
                className="w-full font-bold text-sm border-b border-gray-100 pb-1 outline-none"
                value={exp.company}
                onChange={e => updateArrayItem('experiences', exp.id, 'company', e.target.value)}
              />
              <input 
                placeholder="Role / Position"
                className="w-full text-sm outline-none"
                value={exp.role}
                onChange={e => updateArrayItem('experiences', exp.id, 'role', e.target.value)}
              />
              <input 
                placeholder="Period (e.g., 2020 - Present)"
                className="w-full text-xs text-slate-400 outline-none"
                value={exp.period}
                onChange={e => updateArrayItem('experiences', exp.id, 'period', e.target.value)}
              />
              <textarea 
                placeholder="Achievements & Responsibilities (one per line)"
                className="w-full text-xs text-slate-500 outline-none min-h-[80px] resize-none border-t border-gray-50 pt-2"
                value={exp.description.join('\n')}
                onChange={e => updateArrayItem('experiences', exp.id, 'description', e.target.value.split('\n'))}
              />
            </div>
          ))}
        </div>

        {/* Education Editor */}
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500">Education</h3>
            <button 
              onClick={() => addItem('education', { id: Date.now().toString(), institution: '', degree: '', period: '' })}
              className="text-[10px] bg-slate-200 hover:bg-slate-300 px-2 py-1 rounded font-bold uppercase"
            >+ Add</button>
          </div>
          {data.education.map((edu) => (
            <div key={edu.id} className="p-4 bg-white border border-gray-200 rounded-lg space-y-2 relative group">
              <button 
                onClick={() => removeItem('education', edu.id)}
                className="absolute top-2 right-2 text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
              >×</button>
              <input 
                placeholder="Institution"
                className="w-full font-bold text-sm outline-none"
                value={edu.institution}
                onChange={e => updateArrayItem('education', edu.id, 'institution', e.target.value)}
              />
              <input 
                placeholder="Degree / Certificate"
                className="w-full text-xs outline-none"
                value={edu.degree}
                onChange={e => updateArrayItem('education', edu.id, 'degree', e.target.value)}
              />
            </div>
          ))}
        </div>

        {/* Skills Editor */}
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500">Skills</h3>
            <button 
              onClick={() => addItem('skills', { id: Date.now().toString(), name: '', level: 80 })}
              className="text-[10px] bg-slate-200 hover:bg-slate-300 px-2 py-1 rounded font-bold uppercase"
            >+ Add</button>
          </div>
          <div className="grid grid-cols-1 gap-2">
            {data.skills.map((skill) => (
              <div key={skill.id} className="flex gap-2 items-center bg-white p-2 border border-gray-200 rounded relative group">
                <input 
                  placeholder="Skill"
                  className="flex-grow text-xs outline-none"
                  value={skill.name}
                  onChange={e => updateArrayItem('skills', skill.id, 'name', e.target.value)}
                />
                <input 
                  type="number"
                  min="0"
                  max="100"
                  className="w-12 text-[10px] outline-none border-l pl-2"
                  value={skill.level}
                  onChange={e => updateArrayItem('skills', skill.id, 'level', parseInt(e.target.value) || 0)}
                />
                <button 
                  onClick={() => removeItem('skills', skill.id)}
                  className="text-slate-300 hover:text-red-500 px-1"
                >×</button>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Editor */}
        <div className="space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500">Contact Details</h3>
          <div className="grid grid-cols-1 gap-3">
            {Object.entries(data.contact).map(([key, value]) => (
              <div key={key} className="flex flex-col gap-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase">{key}</label>
                <input 
                  type="text" 
                  value={value} 
                  onChange={e => updateContact(key, e.target.value)}
                  className="bg-white border border-gray-200 rounded p-2 text-xs focus:ring-2 focus:ring-slate-200 outline-none"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Editor;
