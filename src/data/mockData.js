export const student = {
  name: 'Pavithra S',
  class: 'Class 10A',
  section: 'A',
  rollNumber: '23',
  gpa: '8.7',
  classRank: '5',
  attendance: 96,
  attendanceImprovement: '+2% from last month',
  pendingAssignments: 2,
  completedAssignments: 18,
  upcomingExam: { subject: 'Physics', date: '10 June', daysRemaining: 3 },
  learningStreak: 12,
  englishScore: 82,
  todaysGoal: 'Complete Algebra Quiz',
  aiRecommendation: 'Practice Algebra Chapter 3',
  overallGrade: 'A+',
  motivationalMessage: "Keep up your excellent performance!",
  bloodGroup: 'O+',
  schoolName: 'Smart School Academy',
}

export const subjectPerformance = [
  { subject: 'Mathematics', score: 92 },
  { subject: 'Physics', score: 85 },
  { subject: 'Chemistry', score: 88 },
  { subject: 'English', score: 95 },
  { subject: 'Computer Science', score: 97 }
]

export const weeklyProgress = [
  { day: 'Mon', hours: 4, score: 75 },
  { day: 'Tue', hours: 5, score: 80 },
  { day: 'Wed', hours: 3, score: 78 },
  { day: 'Thu', hours: 6, score: 85 },
  { day: 'Fri', hours: 4, score: 88 },
  { day: 'Sat', hours: 7, score: 90 },
  { day: 'Sun', hours: 5, score: 92 }
]

export const monthlyAttendance = [
  { month: 'Jan', rate: 94 },
  { month: 'Feb', rate: 95 },
  { month: 'Mar', rate: 98 },
  { month: 'Apr', rate: 96 },
  { month: 'May', rate: 97 },
  { month: 'Jun', rate: 96 }
]

export const assignments = [
  { id: 1, title: 'Algebra Worksheet', subject: 'Maths', status: 'Pending', priority: 'High', dueDate: '2023-06-15' },
  { id: 2, title: 'Physics Notes', subject: 'Physics', status: 'Completed', priority: 'Medium', dueDate: '2023-06-10' }
];

export const students = [
  { id: 'S001', name: 'Sudharsanan P.', class: 'III AI&DS', busNo: 'Bus 12', status: 'Active', rollNumber: '23', parentName: 'Parthiban', phone: '+91 9876543210' },
  { id: 'S002', name: 'Pavithra', class: 'III AI&DS', busNo: 'Bus 12', status: 'Active', rollNumber: '15', parentName: 'Ramesh', phone: '+91 9876543211' },
  { id: 'S003', name: 'Arun Kumar', class: 'II CSE', busNo: 'Bus 8', status: 'Active', rollNumber: '05', parentName: 'Selvam', phone: '+91 9876543212' },
];

export const buses = [
  { busNo: 'Bus 12', driver: 'Kumar', studentsCount: 30, status: 'Active', route: 'Route A - North Sector', eta: '12 mins' },
  { busNo: 'Bus 8', driver: 'Ravi', studentsCount: 28, status: 'Active', route: 'Route B - South Sector', eta: '5 mins' },
];

export const studentTimeline = [
  { time: '07:42 AM', event: 'Bus Boarded', location: 'Home Stop', status: 'Safe' },
  { time: '08:35 AM', event: 'School Reached', location: 'Main Gate', status: 'Safe' },
  { time: '09:02 AM', event: 'Classroom Entry', location: 'Room 302', status: 'Safe' },
  { time: '04:05 PM', event: 'School Exit', location: 'Main Gate', status: 'Safe' },
  { time: '04:15 PM', event: 'Return Bus Boarded', location: 'Bus Bay 1', status: 'Safe' },
  { time: '05:02 PM', event: 'Dropped at Home Stop', location: 'Home Stop', status: 'Safe' },
];

export const exams = [
  { id: 1, subject: 'Mathematics', date: '20 Jun', type: 'Internal', priority: 'Medium', daysLeft: 14 },
  { id: 2, subject: 'Physics', date: '25 Jun', type: 'Final', priority: 'High', daysLeft: 19 },
];

export const activities = [
  { id: 1, type: 'transport', text: 'Bus 12 is arriving in 5 minutes', time: '10 mins ago' },
  { id: 2, type: 'academic', text: 'New assignment posted: Chemistry Lab', time: '1 hour ago' },
  { id: 3, type: 'submission', text: 'Physics Notes submitted successfully', time: '2 hours ago' },
];

export const notifications = [
  { id: 1, title: 'Safety Alert', description: 'Sudharsanan has boarded Bus 12', type: 'alert', time: '10 mins ago', read: false },
  { id: 2, title: 'Exam Reminder', description: 'Physics Internal starts tomorrow', type: 'exam', time: '1 hour ago', read: false },
  { id: 3, title: 'New Assignment', description: 'Chemistry Lab report due Friday', type: 'assignment', time: '2 hours ago', read: true },
];

export const achievements = [
  { id: 1, title: 'Perfect Attendance', icon: '🏆', color: 'from-amber-400 to-orange-500' },
  { id: 2, title: 'Top Performer', icon: '⭐', color: 'from-blue-400 to-indigo-600' },
  { id: 3, title: 'Streak Master', icon: '🔥', color: 'from-rose-400 to-pink-600' },
  { id: 4, title: 'AI Learner', icon: '🤖', color: 'from-emerald-400 to-teal-600' },
];

export const recommendations = [
  'Practice Algebra Chapter 3 — 45 mins',
  'Revise Physics Unit 2 — Laws of Motion',
  'Complete English Grammar Exercise 5',
];