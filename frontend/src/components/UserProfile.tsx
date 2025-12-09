import DashboardLayout from './ui/DashboardLayout';
import { 
  User, 
  Mail, 
  Phone, 
  MapPin,
  Calendar,
  Briefcase,
  Award,
  Edit,
  Shield,
  Building
} from 'lucide-react';
import { Page } from '../App';
import { UserRole } from '../App';

interface UserProfileProps {
  role: UserRole;
  onNavigate: (page: Page) => void;
  onLogout: () => void;
}

export default function UserProfile({ role, onNavigate, onLogout }: UserProfileProps) {
  // Profile data based on role
  const getProfileData = () => {
    switch (role) {
      case 'government':
        return {
          name: 'Dr. Arvind Kumar',
          designation: 'Joint Secretary',
          department: 'Ministry of Education',
          email: 'arvind.kumar@gov.in',
          phone: '+91 98765 43210',
          aadhaar: 'XXXX-XXXX-4567',
          location: 'New Delhi, India',
          joinDate: 'Jan 2015',
          experience: '9 Years',
        };
      case 'institution':
        return {
          name: 'National Institute of Technology',
          aisheCode: 'U-12345-2024',
          nirfRank: '42',
          email: 'info@nit.ac.in',
          phone: '+91 98765 12345',
          location: 'Karnataka, India',
          established: '1985',
          type: 'Government',
        };
      case 'teacher':
        return {
          name: 'Dr. Rajesh Kumar',
          designation: 'Associate Professor',
          department: 'Computer Science & Engineering',
          email: 'rajesh.kumar@nit.ac.in',
          phone: '+91 98765 67890',
          aparId: 'APAR-2024-45678',
          location: 'Karnataka, India',
          joinDate: 'Aug 2012',
          experience: '12 Years',
        };
      case 'student':
        return {
          name: 'Priya Sharma',
          studentId: 'STU-2024-12345',
          program: 'B.Tech Computer Science',
          email: 'priya.sharma@student.nit.ac.in',
          phone: '+91 98765 11111',
          aadhaar: 'XXXX-XXXX-7890',
          location: 'Karnataka, India',
          joinDate: 'Jul 2021',
          year: '3rd Year',
        };
      default:
        return null;
    }
  };

  const profileData = getProfileData();

  if (!profileData) return null;

  return (
    <DashboardLayout 
      title="User Profile" 
      role={role || 'government'}
      onNavigate={onNavigate}
      onLogout={onLogout}
    >
      <div className="p-4 sm:p-6 lg:p-8 space-y-6">
        {/* Profile Header */}
        <div className="bg-gradient-to-r from-indigo-600 to-emerald-600 rounded-xl p-8 text-white">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center">
              <User className="w-12 h-12 text-indigo-600" />
            </div>
            <div className="flex-1">
              <h2 className="text-white mb-2">{profileData.name}</h2>
              {role === 'teacher' && (
                <p className="text-indigo-100 mb-2">{profileData.designation} • {profileData.department}</p>
              )}
              {role === 'government' && (
                <p className="text-indigo-100 mb-2">{profileData.designation} • {profileData.department}</p>
              )}
              {role === 'student' && (
                <p className="text-indigo-100 mb-2">{profileData.program}</p>
              )}
              {role === 'institution' && (
                <p className="text-indigo-100 mb-2">AISHE Code: {profileData.aisheCode} • NIRF Rank: {profileData.nirfRank}</p>
              )}
              <div className="flex flex-wrap gap-4 text-indigo-100">
                <span className="flex items-center gap-1">
                  <Mail className="w-4 h-4" />
                  {profileData.email}
                </span>
                <span className="flex items-center gap-1">
                  <Phone className="w-4 h-4" />
                  {profileData.phone}
                </span>
              </div>
            </div>
            <button className="bg-white text-indigo-600 px-6 py-3 rounded-lg hover:bg-indigo-50 transition-colors flex items-center gap-2">
              <Edit className="w-4 h-4" />
              Edit Profile
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Personal Information */}
          <div className="lg:col-span-2 bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <h3 className="text-gray-900 mb-6">
              {role === 'institution' ? 'Institution Information' : 'Personal Information'}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {role !== 'institution' && (
                <div className="flex items-start gap-3">
                  <User className="w-5 h-5 text-indigo-600 mt-1" />
                  <div>
                    <div className="text-gray-600 mb-1">Full Name</div>
                    <div className="text-gray-900">{profileData.name}</div>
                  </div>
                </div>
              )}

              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-emerald-600 mt-1" />
                <div>
                  <div className="text-gray-600 mb-1">Email Address</div>
                  <div className="text-gray-900">{profileData.email}</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-purple-600 mt-1" />
                <div>
                  <div className="text-gray-600 mb-1">Phone Number</div>
                  <div className="text-gray-900">{profileData.phone}</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-blue-600 mt-1" />
                <div>
                  <div className="text-gray-600 mb-1">Location</div>
                  <div className="text-gray-900">{profileData.location}</div>
                </div>
              </div>

              {role === 'government' && (
                <div className="flex items-start gap-3">
                  <Shield className="w-5 h-5 text-orange-600 mt-1" />
                  <div>
                    <div className="text-gray-600 mb-1">Aadhaar</div>
                    <div className="text-gray-900">{profileData.aadhaar}</div>
                  </div>
                </div>
              )}

              {role === 'teacher' && (
                <div className="flex items-start gap-3">
                  <Award className="w-5 h-5 text-orange-600 mt-1" />
                  <div>
                    <div className="text-gray-600 mb-1">APAR ID</div>
                    <div className="text-gray-900">{profileData.aparId}</div>
                  </div>
                </div>
              )}

              {role === 'student' && (
                <>
                  <div className="flex items-start gap-3">
                    <Shield className="w-5 h-5 text-orange-600 mt-1" />
                    <div>
                      <div className="text-gray-600 mb-1">Aadhaar</div>
                      <div className="text-gray-900">{profileData.aadhaar}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Award className="w-5 h-5 text-indigo-600 mt-1" />
                    <div>
                      <div className="text-gray-600 mb-1">Student ID</div>
                      <div className="text-gray-900">{profileData.studentId}</div>
                    </div>
                  </div>
                </>
              )}

              {role === 'institution' && (
                <>
                  <div className="flex items-start gap-3">
                    <Building className="w-5 h-5 text-indigo-600 mt-1" />
                    <div>
                      <div className="text-gray-600 mb-1">AISHE Code</div>
                      <div className="text-gray-900">{profileData.aisheCode}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Award className="w-5 h-5 text-emerald-600 mt-1" />
                    <div>
                      <div className="text-gray-600 mb-1">NIRF Rank</div>
                      <div className="text-gray-900">{profileData.nirfRank}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-purple-600 mt-1" />
                    <div>
                      <div className="text-gray-600 mb-1">Established</div>
                      <div className="text-gray-900">{profileData.established}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Building className="w-5 h-5 text-blue-600 mt-1" />
                    <div>
                      <div className="text-gray-600 mb-1">Type</div>
                      <div className="text-gray-900">{profileData.type}</div>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Quick Stats */}
          <div className="space-y-6">
            {role !== 'institution' && (
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                <h3 className="text-gray-900 mb-4">Account Details</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-indigo-600 mt-1" />
                    <div>
                      <div className="text-gray-600 mb-1">Joined</div>
                      <div className="text-gray-900">{profileData.joinDate}</div>
                    </div>
                  </div>
                  {(role === 'teacher' || role === 'government') && (
                    <div className="flex items-start gap-3">
                      <Briefcase className="w-5 h-5 text-emerald-600 mt-1" />
                      <div>
                        <div className="text-gray-600 mb-1">Experience</div>
                        <div className="text-gray-900">{profileData.experience}</div>
                      </div>
                    </div>
                  )}
                  {role === 'student' && (
                    <div className="flex items-start gap-3">
                      <Award className="w-5 h-5 text-purple-600 mt-1" />
                      <div>
                        <div className="text-gray-600 mb-1">Current Year</div>
                        <div className="text-gray-900">{profileData.year}</div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Verification Status */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <h3 className="text-gray-900 mb-4">Verification Status</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-emerald-50 rounded-lg">
                  <span className="text-emerald-700">Email Verified</span>
                  <span className="text-emerald-600">✓</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-emerald-50 rounded-lg">
                  <span className="text-emerald-700">Phone Verified</span>
                  <span className="text-emerald-600">✓</span>
                </div>
                {(role === 'government' || role === 'student') && (
                  <div className="flex items-center justify-between p-3 bg-emerald-50 rounded-lg">
                    <span className="text-emerald-700">Aadhaar Verified</span>
                    <span className="text-emerald-600">✓</span>
                  </div>
                )}
                {role === 'institution' && (
                  <div className="flex items-center justify-between p-3 bg-emerald-50 rounded-lg">
                    <span className="text-emerald-700">AISHE Verified</span>
                    <span className="text-emerald-600">✓</span>
                  </div>
                )}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <h3 className="text-gray-900 mb-4">Quick Actions</h3>
              <div className="space-y-2">
                <button className="w-full text-left p-3 bg-indigo-50 rounded-lg hover:bg-indigo-100 transition-colors text-indigo-700">
                  Update Profile Picture
                </button>
                <button className="w-full text-left p-3 bg-emerald-50 rounded-lg hover:bg-emerald-100 transition-colors text-emerald-700">
                  Change Password
                </button>
                <button className="w-full text-left p-3 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors text-purple-700">
                  Manage Notifications
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Details */}
        {role === 'teacher' && (
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <h3 className="text-gray-900 mb-4">Professional Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-4 bg-indigo-50 rounded-lg">
                <div className="text-indigo-700 mb-1">Qualification</div>
                <div className="text-indigo-900">Ph.D. in Computer Science</div>
              </div>
              <div className="p-4 bg-emerald-50 rounded-lg">
                <div className="text-emerald-700 mb-1">Specialization</div>
                <div className="text-emerald-900">Machine Learning, AI</div>
              </div>
              <div className="p-4 bg-purple-50 rounded-lg">
                <div className="text-purple-700 mb-1">Research Papers</div>
                <div className="text-purple-900">24 Publications</div>
              </div>
            </div>
          </div>
        )}

        {role === 'student' && (
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <h3 className="text-gray-900 mb-4">Academic Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="p-4 bg-indigo-50 rounded-lg">
                <div className="text-indigo-700 mb-1">Current CGPA</div>
                <div className="text-indigo-900">8.9 / 10.0</div>
              </div>
              <div className="p-4 bg-emerald-50 rounded-lg">
                <div className="text-emerald-700 mb-1">Attendance</div>
                <div className="text-emerald-900">94.2%</div>
              </div>
              <div className="p-4 bg-purple-50 rounded-lg">
                <div className="text-purple-700 mb-1">Certifications</div>
                <div className="text-purple-900">12 Completed</div>
              </div>
              <div className="p-4 bg-blue-50 rounded-lg">
                <div className="text-blue-700 mb-1">Internships</div>
                <div className="text-blue-900">2 Completed</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
