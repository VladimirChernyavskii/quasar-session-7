import { computed } from 'vue'
import { defineStore } from 'pinia'
import { useLocalStorage } from '../composables/useLocalStorage'
import { PASS_GRADE } from '../constants'

export const useStudentsStore = defineStore('students', () => {
  const students = useLocalStorage('students', [
    { id: 1, name: 'Ali', grade: 80 },
    { id: 2, name: 'Sara', grade: 90 },
    { id: 3, name: 'Omar', grade: 55 },
  ])

  const total = computed(() => students.value.length)

  const average = computed(() => {
    if (!total.value) return 0
    const sum = students.value.reduce((acc, s) => acc + s.grade, 0)
    return Math.round(sum / total.value)
  })

  const passedCount = computed(() =>
    students.value.filter((s) => s.grade >= PASS_GRADE).length
  )

  const failedCount = computed(() =>
    students.value.filter((s) => s.grade < PASS_GRADE).length
  )

  const bestStudent = computed(() => {
    if (!students.value.length) return null
    return students.value.reduce((best, s) => (s.grade > best.grade ? s : best), students.value[0])
  })

  function addStudent({ name, grade }) {
    const id = students.value.reduce((m, s) => Math.max(m, s.id), 0) + 1
    students.value.push({ id, name, grade })
  }

  function updateStudent(id, { name, grade }) {
    const student = students.value.find((s) => s.id === id)
    if (!student) return false
    student.name = name
    student.grade = grade
    return true
  }

  function boostGrade(id, delta = 5) {
    const student = students.value.find((s) => s.id === id)
    if (!student) return false
    student.grade = Math.min(100, student.grade + delta)
    return true
  }

  function removeStudent(id) {
    students.value = students.value.filter((s) => s.id !== id)
  }

  function removeStudents(ids) {
    students.value = students.value.filter((s) => !ids.includes(s.id))
  }

  return {
    students,
    total,
    average,
    averageGrade: average,
    passedCount,
    failedCount,
    bestStudent,
    addStudent,
    updateStudent,
    boostGrade,
    removeStudent,
    removeStudents,
  }
})
