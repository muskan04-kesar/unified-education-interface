import { useState } from 'react';
import InstitutionDashboardLayout from './ui/InstitutionDashboardLayout';
import KPICard from './ui/KPICard';
import AddStudent from './institution/AddStudent';
import ViewStudents from './institution/ViewStudents';
import AddTeacher from './institution/AddTeacher';
import ViewTeachers from './institution/ViewTeachers';
import { 
  Users, 
  GraduationCap, 
  Award, 
  TrendingUp,
  Bell,
  FileCheck,
  BookOpen,
  Briefcase,
  Calendar,
  Target
} from 'lucide-react';
import { Page } from '../App';
import { 
  BarChart, 
  Bar, 
  LineChart, 
  Line,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar
} from 'recharts';

interface InstitutionDashboardProps {
  onNavigate: (page: Page) => void;
  onLogout: () => void;
}

export default function InstitutionDashboard({ onNavigate, onLogout }: InstitutionDashboardProps) {
  const [currentView, setCurrentView] = useState('dashboard');

  // Mock data
  const programData = [
    { program: 'Engineering', students: 3200, passRate: 88 },
    { program: 'Science', students: 1800, passRate: 92 },
    { program: 'Commerce', students: 2400, passRate: 85 },
    { program: 'Arts', students: 1600, passRate: 90 },
    { program: 'Medicine', students: 800, passRate: 95 },
  ];

  const attendanceTrend = [
    { month: 'Jan', attendance: 88 },
    { month: 'Feb', attendance: 86 },
    { month: 'Mar', attendance: 89 },
    { month: 'Apr', attendance: 85 },
    { month: 'May', attendance: 87 },
    { month: 'Jun', attendance: 90 },
  ];

  const nirfMetrics = [
    { metric: 'Teaching', score: 85 },
    { metric: 'Research', score: 78 },
    { metric: 'Graduation', score: 90 },
    { metric: 'Outreach', score: 72 },
    { metric: 'Perception', score: 80 },
  ];

  const facultyWorkload = [
    { name: 'Dr. Sharma', dept: 'Computer Science', classes: 18, research: 5, workload: 92 },
    { name: 'Dr. Patel', dept: 'Physics', classes: 16, research: 8, workload: 95 },
    { name: 'Dr. Kumar', dept: 'Mathematics', classes: 20, research: 3, workload: 88 },
    { name: 'Dr. Singh', dept: 'Chemistry', classes: 15, research: 6, workload: 85 },
  ];

  return (
    <InstitutionDashboardLayout 
      title="Institution Dashboard" 
      onNavigate={onNavigate}
      onLogout={onLogout}
      currentView={currentView}
      onViewChange={setCurrentView}
    >
      {/* Conditional rendering based on currentView */}
      {currentView === 'student-add' && <AddStudent />}
      {currentView === 'student-view' && <ViewStudents />}
      {currentView === 'teacher-add' && <AddTeacher />}
      {currentView === 'teacher-view' && <ViewTeachers />}
      
      {/* Dashboard View */}
      {currentView === 'dashboard' && (
      <div className="p-4 sm:p-6 lg:p-8 space-y-6">
        {/* Institution Info Banner */}
        <div className="bg-gradient-to-r from-indigo-600 to-emerald-600 rounded-xl p-6 text-white">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <div className="text-indigo-100 mb-1">AISHE Code</div>
              <div>U-12345-2024</div>
            </div>
            <div>
              <div className="text-indigo-100 mb-1">Institution Name</div>
              <div>National Institute of Technology</div>
            </div>
            <div>
              <div className="text-indigo-100 mb-1">NIRF Rank 2024</div>
              <div>42</div>
            </div>
            <div>
              <div className="text-indigo-100 mb-1">Predicted NIRF Score</div>
              <div className="flex items-center gap-2">
                <span>87.5</span>
                <TrendingUp className="w-4 h-4" />
              </div>
            </div>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <KPICard
            title="Total Students"
            value="9,840"
            icon={Users}
            trend="4.2%"
            trendUp={true}
            color="indigo"
          />
          <KPICard
            title="Total Faculty"
            value="428"
            icon={GraduationCap}
            trend="2.8%"
            trendUp={true}
            color="emerald"
          />
          <KPICard
            title="Average Pass Rate"
            value="89.2%"
            icon={Award}
            trend="3.1%"
            trendUp={true}
            color="blue"
          />
          <KPICard
            title="Placement Rate"
            value="82.5%"
            icon={Briefcase}
            trend="5.7%"
            trendUp={true}
            color="purple"
          />
        </div>

        {/* Smart Alerts */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center gap-2 mb-4">
            <Bell className="w-5 h-5 text-orange-600" />
            <h3 className="text-gray-900">Smart Alerts & Reminders</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
              <div className="flex items-start gap-3">
                <Bell className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-orange-900 mb-1">Low Attendance Alert</div>
                  <div className="text-orange-700">128 students have attendance below 75%</div>
                </div>
              </div>
            </div>
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-start gap-3">
                <Calendar className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-blue-900 mb-1">NAAC Accreditation Due</div>
                  <div className="text-blue-700">Renewal required in 45 days</div>
                </div>
              </div>
            </div>
            <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-lg">
              <div className="flex items-start gap-3">
                <FileCheck className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-emerald-900 mb-1">NIRF Submission Ready</div>
                  <div className="text-emerald-700">Auto-generated report available</div>
                </div>
              </div>
            </div>
            <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
              <div className="flex items-start gap-3">
                <Target className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-purple-900 mb-1">Placement Drive</div>
                  <div className="text-purple-700">15 companies scheduled next week</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Charts Row 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Program-wise Performance */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <h3 className="text-gray-900 mb-4">Program-wise Performance</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={programData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="program" />
                <YAxis yAxisId="left" orientation="left" stroke="#6366F1" />
                <YAxis yAxisId="right" orientation="right" stroke="#10B981" />
                <Tooltip />
                <Legend />
                <Bar yAxisId="left" dataKey="students" fill="#6366F1" name="Students" />
                <Bar yAxisId="right" dataKey="passRate" fill="#10B981" name="Pass Rate %" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Attendance Trend */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <h3 className="text-gray-900 mb-4">Average Attendance Trend</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={attendanceTrend}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis domain={[80, 95]} />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="attendance" stroke="#6366F1" strokeWidth={2} name="Attendance %" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* NIRF Metrics & Faculty Management */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* NIRF Performance Radar */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-gray-900">NIRF Score Breakdown</h3>
              <button className="text-indigo-600 hover:text-indigo-700 flex items-center gap-1">
                <FileCheck className="w-4 h-4" />
                Auto-Submit
              </button>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart data={nirfMetrics}>
                <PolarGrid />
                <PolarAngleAxis dataKey="metric" />
                <PolarRadiusAxis angle={90} domain={[0, 100]} />
                <Radar name="Score" dataKey="score" stroke="#6366F1" fill="#6366F1" fillOpacity={0.6} />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
            <div className="text-center mt-4">
              <div className="text-gray-900">Predicted NIRF Score: 87.5</div>
              <div className="text-emerald-600">+2.3 from last year</div>
            </div>
          </div>

          {/* Faculty Management */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-gray-900">Faculty Workload Analysis</h3>
              <button className="text-indigo-600 hover:text-indigo-700">
                View All
              </button>
            </div>
            <div className="space-y-3">
              {facultyWorkload.map((faculty, idx) => (
                <div key={idx} className="p-4 bg-gray-50 rounded-lg">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <div className="text-gray-900">{faculty.name}</div>
                      <div className="text-gray-600">{faculty.dept}</div>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-white ${
                      faculty.workload >= 90 ? 'bg-red-500' : faculty.workload >= 85 ? 'bg-orange-500' : 'bg-emerald-500'
                    }`}>
                      {faculty.workload}%
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-gray-600">
                    <div>Classes: {faculty.classes}/week</div>
                    <div>Research: {faculty.research} papers</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Student Database & Academics Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Quick Stats */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center gap-2 mb-4">
              <BookOpen className="w-5 h-5 text-indigo-600" />
              <h3 className="text-gray-900">Academic Overview</h3>
            </div>
            <div className="space-y-3">
              <div className="p-3 bg-indigo-50 rounded-lg">
                <div className="text-indigo-700 mb-1">Active Programs</div>
                <div className="text-indigo-900">28</div>
              </div>
              <div className="p-3 bg-emerald-50 rounded-lg">
                <div className="text-emerald-700 mb-1">Research Papers (2024)</div>
                <div className="text-emerald-900">1,247</div>
              </div>
              <div className="p-3 bg-purple-50 rounded-lg">
                <div className="text-purple-700 mb-1">Patents Filed</div>
                <div className="text-purple-900">34</div>
              </div>
              <div className="p-3 bg-blue-50 rounded-lg">
                <div className="text-blue-700 mb-1">Industry Collaborations</div>
                <div className="text-blue-900">52</div>
              </div>
            </div>
          </div>

          {/* Student Demographics */}
          <div className="lg:col-span-2 bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <h3 className="text-gray-900 mb-4">Student Database Overview</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-4 bg-gradient-to-br from-indigo-50 to-indigo-100 rounded-lg">
                <Users className="w-8 h-8 text-indigo-600 mb-2" />
                <div className="text-indigo-900 mb-1">4,240</div>
                <div className="text-indigo-700">Undergraduate</div>
              </div>
              <div className="p-4 bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-lg">
                <GraduationCap className="w-8 h-8 text-emerald-600 mb-2" />
                <div className="text-emerald-900 mb-1">3,200</div>
                <div className="text-emerald-700">Postgraduate</div>
              </div>
              <div className="p-4 bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg">
                <Award className="w-8 h-8 text-purple-600 mb-2" />
                <div className="text-purple-900 mb-1">2,400</div>
                <div className="text-purple-700">PhD Scholars</div>
              </div>
              <div className="p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg">
                <TrendingUp className="w-8 h-8 text-blue-600 mb-2" />
                <div className="text-blue-900 mb-1">89.2%</div>
                <div className="text-blue-700">Retention Rate</div>
              </div>
            </div>
          </div>
        </div>

        {/* Auto NIRF/NAAC Assistant */}
        <div className="bg-gradient-to-r from-indigo-50 to-emerald-50 rounded-xl p-6 border border-indigo-200">
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-indigo-600 to-emerald-600 rounded-lg flex items-center justify-center">
                <FileCheck className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-gray-900 mb-2">Auto NIRF / NAAC Submission Assistant</h3>
                <p className="text-gray-600 mb-4">
                  AI-powered automatic data collection and report generation for NIRF and NAAC submissions. 
                  Your reports are ready for review.
                </p>
                <div className="flex gap-3">
                  <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors">
                    Review NIRF Report
                  </button>
                  <button className="bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition-colors">
                    Review NAAC Report
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      )}
    </InstitutionDashboardLayout>
  );
}