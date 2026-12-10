import Section from '@/components/Section';
import { useEffect } from 'react';

function AdminClasses() {

    useEffect(()=> (
        async function fetchAllClass(params) {
            
        }
    ),[])
    
  return (
    <Section>
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Classes Overview
        </h1>
        <p className="text-sm text-slate-500 mb-2">
          List of Class In The System.
        </p>
      </div>
      

      <div className="mt-5"></div>
    </Section>
  );
}

export default AdminClasses;
