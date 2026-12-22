<script setup>
import { computed, watch, onBeforeUnmount } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useQuasar } from 'quasar'
import { useStudentsStore } from '../stores/students'
import { PASS_GRADE } from '../constants'

const route = useRoute()
const router = useRouter()
const $q = useQuasar()
const store = useStudentsStore()

const studentId = computed(() => Number(route.params.id))
const currentIndex = computed(() =>
  store.students.findIndex((s) => s.id === studentId.value)
)
const student = computed(() =>
  currentIndex.value >= 0 ? store.students[currentIndex.value] : null
)

const prevStudent = computed(() =>
  currentIndex.value > 0 ? store.students[currentIndex.value - 1] : null
)
const nextStudent = computed(() =>
  currentIndex.value >= 0 && currentIndex.value < store.students.length - 1
    ? store.students[currentIndex.value + 1]
    : null
)

let redirectTimer = null

function clearRedirectTimer() {
  if (redirectTimer !== null) {
    clearTimeout(redirectTimer)
    redirectTimer = null
  }
}

watch(
  student,
  (found) => {
    clearRedirectTimer()
    if (!found) {
      redirectTimer = setTimeout(() => {
        router.push('/students')
      }, 3000)
    }
  },
  { immediate: true }
)

onBeforeUnmount(clearRedirectTimer)

function onBoostGrade() {
  if (!student.value) return
  if (store.boostGrade(student.value.id, 5)) {
    $q.notify({ type: 'positive', message: `Новая оценка: ${student.value.grade}` })
  }
}

function goToStudent(id) {
  router.push({ name: 'student', params: { id } })
}
</script>

<template>
  <q-page padding>
    <q-btn
      flat
      icon="arrow_back"
      label="Назад к списку"
      :to="{ name: 'students' }"
      class="q-mb-md"
    />

    <q-card v-if="student" flat bordered>
      <q-card-section>
        <div class="text-h5 q-mb-sm">{{ student.name }}</div>
        <p>ID: {{ student.id }}</p>
        <p>Оценка: {{ student.grade }}</p>
        <q-badge :color="student.grade >= PASS_GRADE ? 'positive' : 'negative'">
          {{ student.grade >= PASS_GRADE ? 'Сдал' : 'Не сдал' }}
        </q-badge>
      </q-card-section>

      <q-card-actions>
        <q-btn
          color="primary"
          icon="trending_up"
          label="Повысить оценку на 5"
          :disable="student.grade >= 100"
          @click="onBoostGrade"
        />
        <q-space />
        <q-btn
          flat
          icon="chevron_left"
          label="Предыдущий"
          :disable="!prevStudent"
          @click="prevStudent && goToStudent(prevStudent.id)"
        />
        <q-btn
          flat
          icon-right="chevron_right"
          label="Следующий"
          :disable="!nextStudent"
          @click="nextStudent && goToStudent(nextStudent.id)"
        />
      </q-card-actions>
    </q-card>

    <q-banner v-else class="bg-negative text-white">
      Студент с ID {{ route.params.id }} не найден. Перенаправление к списку через 3 секунды...
    </q-banner>
  </q-page>
</template>
