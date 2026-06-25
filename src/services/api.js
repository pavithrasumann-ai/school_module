import * as mock from '../data/mockData'

// Initialize LocalStorage with mock data if not already set
function initStorage() {
  if (!localStorage.getItem('school_students')) {
    localStorage.setItem('school_students', JSON.stringify(mock.students))
  }
  if (!localStorage.getItem('school_buses')) {
    localStorage.setItem('school_buses', JSON.stringify(mock.buses))
  }
  const storedNotifs = localStorage.getItem('school_notifications')
  if (!storedNotifs || JSON.parse(storedNotifs).length < 10) {
    localStorage.setItem('school_notifications', JSON.stringify(mock.notifications))
  }
}
initStorage()

export const api = {
  // Students
  getStudents: () => {
    return JSON.parse(localStorage.getItem('school_students'))
  },
  saveStudents: (data) => {
    localStorage.setItem('school_students', JSON.stringify(data))
  },
  addStudent: (student) => {
    const list = api.getStudents()
    const newStudent = {
      ...student,
      id: student.id || `S00${list.length + 1}`,
      status: student.status || 'Active',
    }
    list.push(newStudent)
    api.saveStudents(list)
    return newStudent
  },
  updateStudent: (updated) => {
    const list = api.getStudents()
    const index = list.findIndex(s => s.id === updated.id)
    if (index !== -1) {
      list[index] = { ...list[index], ...updated }
      api.saveStudents(list)
      return true
    }
    return false
  },
  deleteStudent: (id) => {
    const list = api.getStudents()
    const filtered = list.filter(s => s.id !== id)
    api.saveStudents(filtered)
    return true
  },

  // Buses
  getBuses: () => {
    return JSON.parse(localStorage.getItem('school_buses'))
  },
  updateBus: (updated) => {
    const list = api.getBuses()
    const index = list.findIndex(b => b.busNo === updated.busNo)
    if (index !== -1) {
      list[index] = { ...list[index], ...updated }
      localStorage.setItem('school_buses', JSON.stringify(list))
      return true
    }
    return false
  },

  // Notifications
  getNotifications: () => {
    return JSON.parse(localStorage.getItem('school_notifications'))
  },
  addNotification: (title, description, type = 'alert') => {
    const list = api.getNotifications()
    const newNotif = {
      id: Date.now(),
      title,
      description,
      type,
      time: 'Just now',
      read: false
    }
    list.unshift(newNotif)
    localStorage.setItem('school_notifications', JSON.stringify(list))
    return newNotif
  },
  markAllNotificationsRead: () => {
    const list = api.getNotifications().map(n => ({ ...n, read: true }))
    localStorage.setItem('school_notifications', JSON.stringify(list))
  }
}
