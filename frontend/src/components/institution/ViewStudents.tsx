import { useState } from 'react';
import { Search, Filter, Eye, Edit, Trash2, Download, Users } from 'lucide-react';

interface Student {
  id: string;
  name: string;
  rollNumber: string;
  email: string;
  phone: string;
  program: string;
  branch: string;
  year: string;
  semester: string;
  cgpa: number;
  attendance: number;
  status: 'Active' | 'Inactive';
}

export default function ViewStudents() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterProgram, setFilterProgram] = useState('All');
  const [filterYear, setFilterYear] = useState('All');

  // Mock student data
  const [students, setStudents] = useState<Student[]>([
    {
      id: '1',
      name: 'Rahul Sharma',
      rollNumber: 'CS2024001',
      email: 'rahul.sharma@institution.edu',
      phone: '9876543210',
      program: 'B.Tech',
      branch: 'Computer Science',
      year: '3rd Year',
      semester: '5',
      cgpa: 8.7,
      attendance: 92,
      status: 'Active'
    },
    {
      id: '2',
      name: 'Priya Patel',
      rollNumber: 'EC2024002',
      email: 'priya.patel@institution.edu',
      phone: '9876543211',
      program: 'B.Tech',
      branch: 'Electronics',
      year: '2nd Year',
      semester: '4',
      cgpa: 9.1,
      attendance: 95,
      status: 'Active'
    },
    {
      id: '3',
      name: 'Amit Kumar',
      rollNumber: 'ME2024003',
      email: 'amit.kumar@institution.edu',
      phone: '9876543212',
      program: 'B.Tech',
      branch: 'Mechanical',
      year: '4th Year',
      semester: '8',
      cgpa: 8.3,
      attendance: 88,
      status: 'Active'
    },
    {
      id: '4',
      name: 'Sneha Reddy',
      rollNumber: 'CS2024004',
      email: 'sneha.reddy@institution.edu',
      phone: '9876543213',
      program: 'M.Tech',
      branch: 'Computer Science',
      year: '1st Year',
      semester: '2',
      cgpa: 9.0,
      attendance: 96,
      status: 'Active'
    },
    {
      id: '5',
      name: 'Vikram Singh',
      rollNumber: 'CE2024005',
      email: 'vikram.singh@institution.edu',
      phone: '9876543214',
      program: 'B.Tech',
      branch: 'Civil',
      year: '3rd Year',
      semester: '6',
      cgpa: 7.8,
      attendance: 85,
      status: 'Active'
    },
  ]);

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this student?')) {
      setStudents(students.filter(s => s.id !== id));
    }
  };
  // EXPORT CSV FUNCTION
const handleExportCSV = () => {
  const csvHeaders =
    "Name,Roll Number,Email,Phone,Program,Branch,Year,Semester,CGPA,Attendance,Status\n";

  const csvRows = students
    .map((s) =>
      [
        s.name,
        s.rollNumber,
        s.email,
        s.phone,
        s.program,
        s.branch,
        s.year,
        s.semester,
        s.cgpa,
        s.attendance,
        s.status,
      ]
        .map((v) => `"${String(v).replace(/"/g, '""')}"`)
        .join(",")
    )
    .join("\n");

  const blob = new Blob([csvHeaders + csvRows], {
    type: "text/csv;charset=utf-8;",
  });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.setAttribute("download", "students-data.csv");
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

// IMPORT CSV FUNCTION
const handleImportCSV = (e: React.ChangeEvent<HTMLInputElement>) => {
  const file = e.target.files?.[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = (event) => {
    const text = event.target?.result as string;
    const rows = text.split("\n").slice(1); // Skip header row

    const newStudents: Student[] = rows
      .map((row) => row.split(","))
      .filter((col) => col.length >= 11)
      .map((col) => ({
        id: crypto.randomUUID(),
        name: col[0].replace(/"/g, ""),
        rollNumber: col[1].replace(/"/g, ""),
        email: col[2].replace(/"/g, ""),
        phone: col[3].replace(/"/g, ""),
        program: col[4].replace(/"/g, ""),
        branch: col[5].replace(/"/g, ""),
        year: col[6].replace(/"/g, ""),
        semester: col[7].replace(/"/g, ""),
        cgpa: parseFloat(col[8]),
        attendance: parseInt(col[9]),
        status: col[10].replace(/"/g, "") as "Active" | "Inactive",
      }));

    setStudents((prev) => [...prev, ...newStudents]);
    alert("Students imported successfully!");
  };

  reader.readAsText(file);
};


  const filteredStudents = students.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         student.rollNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         student.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesProgram = filterProgram === 'All' || student.program === filterProgram;
    const matchesYear = filterYear === 'All' || student.year === filterYear;
    return matchesSearch && matchesProgram && matchesYear;
  });

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-indigo-600" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">View Students</h2>
              <p className="text-gray-600">Manage and view all registered students</p>
            </div>
          </div>
          <div className="flex gap-3">
  {/* IMPORT CSV */}
  <label className="cursor-pointer bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors text-sm flex items-center gap-2">
    📤 Import CSV
    <input
      type="file"
      accept=".csv"
      onChange={handleImportCSV}
      className="hidden"
    />
     </label>

  {/* EXPORT CSV */}
  <button
    onClick={handleExportCSV}
    className="bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition-colors flex items-center gap-2 text-sm"
  >
    <Download className="w-4 h-4" />
    Export CSV
     </button>
    </div>

        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by name, roll number or email..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:border-transparent outline-none"
              />
            </div>
            <div className="flex items-center gap-2">
              <Filter className="w-5 h-5 text-gray-500" />
              <select
                value={filterProgram}
                onChange={(e) => setFilterProgram(e.target.value)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:border-transparent outline-none"
              >
                <option value="All">All Programs</option>
                <option value="B.Tech">B.Tech</option>
                <option value="M.Tech">M.Tech</option>
                <option value="B.Sc">B.Sc</option>
                <option value="M.Sc">M.Sc</option>
              </select>
            </div>
            <div className="flex items-center gap-2">
              <Filter className="w-5 h-5 text-gray-500" />
              <select
                value={filterYear}
                onChange={(e) => setFilterYear(e.target.value)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:border-transparent outline-none"
              >
                <option value="All">All Years</option>
                <option value="1st Year">1st Year</option>
                <option value="2nd Year">2nd Year</option>
                <option value="3rd Year">3rd Year</option>
                <option value="4th Year">4th Year</option>
              </select>
            </div>
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
            <div className="text-sm text-gray-600 mb-1">Total Students</div>
            <div className="text-2xl font-bold text-gray-900">{students.length}</div>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
            <div className="text-sm text-gray-600 mb-1">Active Students</div>
            <div className="text-2xl font-bold text-emerald-600">
              {students.filter(s => s.status === 'Active').length}
            </div>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
            <div className="text-sm text-gray-600 mb-1">Average CGPA</div>
            <div className="text-2xl font-bold text-indigo-600">
              {(students.reduce((acc, s) => acc + s.cgpa, 0) / students.length).toFixed(2)}
            </div>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
            <div className="text-sm text-gray-600 mb-1">Avg Attendance</div>
            <div className="text-2xl font-bold text-purple-600">
              {Math.round(students.reduce((acc, s) => acc + s.attendance, 0) / students.length)}%
            </div>
          </div>
        </div>

        {/* Students Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Student Details</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Contact</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Program</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Year/Sem</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">CGPA</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Attendance</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredStudents.map((student) => (
                  <tr key={student.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="font-medium text-gray-900">{student.name}</div>
                      <div className="text-sm text-gray-500">{student.rollNumber}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900">{student.email}</div>
                      <div className="text-sm text-gray-500">{student.phone}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900">{student.program}</div>
                      <div className="text-sm text-gray-500">{student.branch}</div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-700">
                      {student.year} / Sem {student.semester}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-sm ${
                        student.cgpa >= 9 ? 'bg-emerald-100 text-emerald-700' :
                        student.cgpa >= 8 ? 'bg-blue-100 text-blue-700' :
                        student.cgpa >= 7 ? 'bg-orange-100 text-orange-700' :
                        'bg-red-100 text-red-700'
                      }`}>
                        {student.cgpa.toFixed(1)}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-gray-200 rounded-full h-2 max-w-[80px]">
                          <div 
                            className={`h-2 rounded-full ${
                              student.attendance >= 90 ? 'bg-emerald-600' :
                              student.attendance >= 75 ? 'bg-blue-600' :
                              'bg-red-600'
                            }`}
                            style={{ width: `${student.attendance}%` }}
                          />
                        </div>
                        <span className="text-sm text-gray-700">{student.attendance}%</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-sm ${
                        student.status === 'Active' 
                          ? 'bg-emerald-100 text-emerald-700'
                          : 'bg-gray-100 text-gray-700'
                      }`}>
                        {student.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <button className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => handleDelete(student.id)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {filteredStudents.length === 0 && (
          <div className="bg-white rounded-xl p-12 text-center shadow-sm border border-gray-200">
            <Users className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No students found</h3>
            <p className="text-gray-600">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>
    </div>
  );
}
