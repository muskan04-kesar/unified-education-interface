import { useState } from 'react';
import { School, Users, GraduationCap, Search, Filter, Eye, Download, TrendingUp, AlertCircle } from 'lucide-react';

type ViewType = 'institutions' | 'teachers' | 'students';

interface DetailedViewsProps {
  activeView: ViewType;
}

export default function DetailedViews({ activeView }: DetailedViewsProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedState, setSelectedState] = useState('All');

  // Mock data for institutions
  const institutions = [
    {
      id: '1',
      name: 'IIT Delhi',
      aishe: 'U-0110',
      state: 'Delhi',
      type: 'Government',
      students: 12500,
      faculty: 680,
      nirfRank: 1,
      passRate: 98.5,
      accreditation: 'NAAC A++',
      status: 'Active'
    },
    {
      id: '2',
      name: 'IISc Bangalore',
      aishe: 'U-0120',
      state: 'Karnataka',
      type: 'Government',
      students: 8400,
      faculty: 520,
      nirfRank: 2,
      passRate: 97.8,
      accreditation: 'NAAC A++',
      status: 'Active'
    },
    {
      id: '3',
      name: 'IIT Bombay',
      aishe: 'U-0130',
      state: 'Maharashtra',
      type: 'Government',
      students: 11800,
      faculty: 650,
      nirfRank: 3,
      passRate: 96.2,
      accreditation: 'NAAC A++',
      status: 'Active'
    },
    {
      id: '4',
      name: 'Anna University',
      aishe: 'U-0501',
      state: 'Tamil Nadu',
      type: 'Government',
      students: 45000,
      faculty: 2100,
      nirfRank: 18,
      passRate: 89.5,
      accreditation: 'NAAC A+',
      status: 'Active'
    },
    {
      id: '5',
      name: 'Delhi University',
      aishe: 'U-0115',
      state: 'Delhi',
      type: 'Government',
      students: 132000,
      faculty: 5800,
      nirfRank: 11,
      passRate: 92.3,
      accreditation: 'NAAC A+',
      status: 'Active'
    },
  ];

  // Mock data for teachers
  const teachers = [
    {
      id: '1',
      name: 'Dr. Rajesh Kumar',
      aparId: 'APAR-2024-001',
      institution: 'IIT Delhi',
      department: 'Computer Science',
      designation: 'Professor',
      experience: 18,
      publications: 45,
      aparScore: 95,
      studentRating: 4.8,
      state: 'Delhi'
    },
    {
      id: '2',
      name: 'Dr. Priya Sharma',
      aparId: 'APAR-2024-002',
      institution: 'IISc Bangalore',
      department: 'Physics',
      designation: 'Associate Professor',
      experience: 12,
      publications: 32,
      aparScore: 92,
      studentRating: 4.7,
      state: 'Karnataka'
    },
    {
      id: '3',
      name: 'Dr. Amit Patel',
      aparId: 'APAR-2024-003',
      institution: 'IIT Bombay',
      department: 'Mechanical Engineering',
      designation: 'Professor',
      experience: 20,
      publications: 58,
      aparScore: 96,
      studentRating: 4.9,
      state: 'Maharashtra'
    },
    {
      id: '4',
      name: 'Dr. Sneha Reddy',
      aparId: 'APAR-2024-004',
      institution: 'Anna University',
      department: 'Electronics',
      designation: 'Assistant Professor',
      experience: 8,
      publications: 18,
      aparScore: 88,
      studentRating: 4.6,
      state: 'Tamil Nadu'
    },
    {
      id: '5',
      name: 'Dr. Vijay Singh',
      aparId: 'APAR-2024-005',
      institution: 'Delhi University',
      department: 'Mathematics',
      designation: 'Associate Professor',
      experience: 14,
      publications: 28,
      aparScore: 90,
      studentRating: 4.5,
      state: 'Delhi'
    },
  ];

  // Mock data for students
  const students = [
    {
      id: '1',
      name: 'Rahul Verma',
      Aadhar_No: '4561-2378-9456',
      institution: 'IIT Delhi',
      program: 'B.Tech Computer Science',
      year: '3rd Year',
      cgpa: 9.2,
      attendance: 96,
      scholarships: 2,
      state: 'Delhi',
      status: 'Active'
    },
    {
      id: '2',
      name: 'Anjali Mehta',
      Aadhar_No: '4561-2378-9485',
      institution: 'IISc Bangalore',
      program: 'M.Sc Physics',
      year: '2nd Year',
      cgpa: 8.8,
      attendance: 94,
      scholarships: 1,
      state: 'Karnataka',
      status: 'Active'
    },
    {
      id: '3',
      name: 'Karthik Reddy',
      Aadhar_No: '4561-2352-9496',
      institution: 'IIT Bombay',
      program: 'B.Tech Mechanical',
      year: '4th Year',
      cgpa: 9.0,
      attendance: 92,
      scholarships: 1,
      state: 'Maharashtra',
      status: 'Active'
    },
    {
      id: '4',
      name: 'Priya Nair',
      Aadhar_No: '5661-2378-9496',
      institution: 'Anna University',
      program: 'B.Tech Electronics',
      year: '3rd Year',
      cgpa: 8.5,
      attendance: 88,
      scholarships: 1,
      state: 'Tamil Nadu',
      status: 'Active'
    },
    {
      id: '5',
      name: 'Arjun Malhotra',
      Aadhar_No: '4561-2378-5257',
      institution: 'Delhi University',
      program: 'B.Sc Mathematics',
      year: '2nd Year',
      cgpa: 8.9,
      attendance: 95,
      scholarships: 0,
      state: 'Delhi',
      status: 'Active'
    },
  ];

  const states = ['All', 'Delhi', 'Karnataka', 'Maharashtra', 'Tamil Nadu', 'Gujarat', 'Rajasthan'];

  const filterData = (data: any[]) => {
    return data.filter(item => {
      const matchesSearch = JSON.stringify(item).toLowerCase().includes(searchQuery.toLowerCase());
      const matchesState = selectedState === 'All' || item.state === selectedState;
      return matchesSearch && matchesState;
    });
  };
  // COMMON CSV EXPORT
const exportCSV = (fileName: string, data: Record<string, any>[]) => {
  if (!data.length) return alert("No data to export!");

  const headers = Object.keys(data[0]).join(",");
  const rows = data.map(item =>
    Object.values(item)
      .map(v => `"${String(v).replace(/"/g, '""')}"`)
      .join(",")
  );

  const csv = headers + "\n" + rows.join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.setAttribute("download", `${fileName}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

// COMMON CSV IMPORT
const importCSV = (
  e: React.ChangeEvent<HTMLInputElement>,
  setter: React.Dispatch<React.SetStateAction<any[]>>
) => {
  const file = e.target.files?.[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = event => {
    const text = event.target?.result as string;
    const rows = text.split("\n").map(r => r.split(","));

    const headers = rows[0].map(h => h.replace(/"/g, ""));
    const newItems = rows.slice(1)
      .filter(r => r.length === headers.length)
      .map(r => {
        const obj: any = { id: crypto.randomUUID() };
        r.forEach((val, i) => {
          obj[headers[i]] = val.replace(/"/g, "");
        });
        return obj;
      });

    setter(prev => [...prev, ...newItems]);
    alert("CSV data imported successfully!");
  };

  reader.readAsText(file);
};


  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          {activeView === 'institutions' && <School className="w-6 h-6 text-indigo-600" />}
          {activeView === 'teachers' && <GraduationCap className="w-6 h-6 text-emerald-600" />}
          {activeView === 'students' && <Users className="w-6 h-6 text-purple-600" />}
          <h2 className="text-gray-900 capitalize">{activeView} Database</h2>
        </div>
        <div className="flex gap-3">
  {/* IMPORT CSV */}
  <label className="cursor-pointer bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors flex items-center gap-2">
    📤 Import CSV
    <input
      type="file"
      accept=".csv"
      onChange={(e) =>
        activeView === "institutions"
          ? importCSV(e, setInstitutionsData)
          : activeView === "teachers"
          ? importCSV(e, setTeachersData)
          : importCSV(e, setStudentsData)
      }
      className="hidden"
    />
  </label>

  {/* EXPORT CSV */}
  <button
    onClick={() =>
      activeView === "institutions"
        ? exportCSV("institutions-data", institutions)
        : activeView === "teachers"
        ? exportCSV("teachers-data", teachers)
        : exportCSV("students-data", students)
    }
    className="bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition-colors flex items-center gap-2"
  >
    <Download className="w-4 h-4" />
    Export CSV
  </button>
</div>

      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder={`Search ${activeView}...`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:border-transparent outline-none"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-gray-500" />
            <select
              value={selectedState}
              onChange={(e) => setSelectedState(e.target.value)}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:border-transparent outline-none"
            >
              {states.map(state => (
                <option key={state} value={state}>{state}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        {activeView === 'institutions' && (
          <>
            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
              <div className="text-gray-600 mb-1">Total Institutions</div>
              <div className="text-gray-900">{institutions.length}</div>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
              <div className="text-gray-600 mb-1">Avg NIRF Rank</div>
              <div className="text-gray-900">7.0</div>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
              <div className="text-gray-600 mb-1">Avg Pass Rate</div>
              <div className="text-gray-900">94.9%</div>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
              <div className="text-gray-600 mb-1">NAAC A++ Count</div>
              <div className="text-gray-900">3</div>
            </div>
          </>
        )}
        {activeView === 'teachers' && (
          <>
            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
              <div className="text-gray-600 mb-1">Total Teachers</div>
              <div className="text-gray-900">{teachers.length}</div>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
              <div className="text-gray-600 mb-1">Avg APAR Score</div>
              <div className="text-gray-900">92.2</div>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
              <div className="text-gray-600 mb-1">Total Publications</div>
              <div className="text-gray-900">181</div>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
              <div className="text-gray-600 mb-1">Avg Rating</div>
              <div className="text-gray-900">4.7/5.0</div>
            </div>
          </>
        )}
        {activeView === 'students' && (
          <>
            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
              <div className="text-gray-600 mb-1">Total Students</div>
              <div className="text-gray-900">{students.length}</div>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
              <div className="text-gray-600 mb-1">Avg CGPA</div>
              <div className="text-gray-900">8.88</div>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
              <div className="text-gray-600 mb-1">Avg Attendance</div>
              <div className="text-gray-900">93%</div>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
              <div className="text-gray-600 mb-1">On Scholarship</div>
              <div className="text-gray-900">60%</div>
            </div>
          </>
        )}
      </div>

      {/* Data Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          {activeView === 'institutions' && (
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-gray-700">Institution</th>
                  <th className="px-6 py-3 text-left text-gray-700">AISHE Code</th>
                  <th className="px-6 py-3 text-left text-gray-700">State</th>
                  <th className="px-6 py-3 text-left text-gray-700">Students</th>
                  <th className="px-6 py-3 text-left text-gray-700">Faculty</th>
                  <th className="px-6 py-3 text-left text-gray-700">NIRF Rank</th>
                  <th className="px-6 py-3 text-left text-gray-700">Pass Rate</th>
                  <th className="px-6 py-3 text-left text-gray-700">Accreditation</th>
                  <th className="px-6 py-3 text-left text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filterData(institutions).map((inst) => (
                  <tr key={inst.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="text-gray-900">{inst.name}</div>
                      <div className="text-gray-500">{inst.type}</div>
                    </td>
                    <td className="px-6 py-4 text-gray-700">{inst.aishe}</td>
                    <td className="px-6 py-4 text-gray-700">{inst.state}</td>
                    <td className="px-6 py-4 text-gray-700">{inst.students.toLocaleString()}</td>
                    <td className="px-6 py-4 text-gray-700">{inst.faculty.toLocaleString()}</td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-1 bg-indigo-100 text-indigo-700 rounded">
                        #{inst.nirfRank}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <TrendingUp className="w-4 h-4 text-emerald-600" />
                        <span className="text-gray-700">{inst.passRate}%</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-1 bg-emerald-100 text-emerald-700 rounded">
                        {inst.accreditation}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <button className="text-indigo-600 hover:text-indigo-700 flex items-center gap-1">
                        <Eye className="w-4 h-4" />
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {activeView === 'teachers' && (
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-gray-700">Name</th>
                  <th className="px-6 py-3 text-left text-gray-700">APAR ID</th>
                  <th className="px-6 py-3 text-left text-gray-700">Institution</th>
                  <th className="px-6 py-3 text-left text-gray-700">Department</th>
                  <th className="px-6 py-3 text-left text-gray-700">Designation</th>
                  <th className="px-6 py-3 text-left text-gray-700">Experience</th>
                  <th className="px-6 py-3 text-left text-gray-700">Publications</th>
                  <th className="px-6 py-3 text-left text-gray-700">APAR Score</th>
                  <th className="px-6 py-3 text-left text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filterData(teachers).map((teacher) => (
                  <tr key={teacher.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="text-gray-900">{teacher.name}</div>
                      <div className="text-gray-500">{teacher.state}</div>
                    </td>
                    <td className="px-6 py-4 text-gray-700">{teacher.aparId}</td>
                    <td className="px-6 py-4 text-gray-700">{teacher.institution}</td>
                    <td className="px-6 py-4 text-gray-700">{teacher.department}</td>
                    <td className="px-6 py-4 text-gray-700">{teacher.designation}</td>
                    <td className="px-6 py-4 text-gray-700">{teacher.experience} years</td>
                    <td className="px-6 py-4 text-gray-700">{teacher.publications}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-gray-200 rounded-full h-2 max-w-[60px]">
                          <div 
                            className="bg-emerald-600 h-2 rounded-full" 
                            style={{ width: `${teacher.aparScore}%` }}
                          />
                        </div>
                        <span className="text-gray-700">{teacher.aparScore}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <button className="text-indigo-600 hover:text-indigo-700 flex items-center gap-1">
                        <Eye className="w-4 h-4" />
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {activeView === 'students' && (
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-gray-700">Name</th>
                  <th className="px-6 py-3 text-left text-gray-700">Aadhar No</th>
                  <th className="px-6 py-3 text-left text-gray-700">Institution</th>
                  <th className="px-6 py-3 text-left text-gray-700">Program</th>
                  <th className="px-6 py-3 text-left text-gray-700">Year</th>
                  <th className="px-6 py-3 text-left text-gray-700">CGPA</th>
                  <th className="px-6 py-3 text-left text-gray-700">Attendance</th>
                  <th className="px-6 py-3 text-left text-gray-700">Scholarships</th>
                  <th className="px-6 py-3 text-left text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filterData(students).map((student) => (
                  <tr key={student.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="text-gray-900">{student.name}</div>
                      <div className="text-gray-500">{student.state}</div>
                    </td>
                    <td className="px-6 py-4 text-gray-700">{student.Aadhar_No}</td>
                    <td className="px-6 py-4 text-gray-700">{student.institution}</td>
                    <td className="px-6 py-4 text-gray-700">{student.program}</td>
                    <td className="px-6 py-4 text-gray-700">{student.year}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded ${
                        student.cgpa >= 9 ? 'bg-emerald-100 text-emerald-700' :
                        student.cgpa >= 8 ? 'bg-blue-100 text-blue-700' :
                        'bg-orange-100 text-orange-700'
                      }`}>
                        {student.cgpa}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        {student.attendance < 75 && <AlertCircle className="w-4 h-4 text-red-500" />}
                        <span className={student.attendance < 75 ? 'text-red-600' : 'text-gray-700'}>
                          {student.attendance}%
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-700">{student.scholarships}</td>
                    <td className="px-6 py-4">
                      <button className="text-indigo-600 hover:text-indigo-700 flex items-center gap-1">
                        <Eye className="w-4 h-4" />
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
