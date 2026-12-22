<script setup>
import { ref } from 'vue'

const leftDrawerOpen = ref(false)

const links = [
  { label: 'Главная', icon: 'home', to: '/', exact: true },
  { label: 'Студенты', icon: 'people', to: '/students', exact: false },
  { label: 'О проекте', icon: 'info', to: '/about', exact: false },
]
</script>

<template>
  <q-layout view="lHh Lpr lFf">
    <q-header elevated class="bg-primary text-white">
      <q-toolbar>
        <q-btn
          flat
          round
          icon="menu"
          aria-label="Меню"
          @click="leftDrawerOpen = !leftDrawerOpen"
        />
        <q-toolbar-title>Управление студентами</q-toolbar-title>
      </q-toolbar>
    </q-header>

    <q-drawer v-model="leftDrawerOpen" show-if-above bordered>
      <q-list>
        <q-item
          v-for="link in links"
          :key="link.to"
          clickable
          v-ripple
          :to="link.to"
          :exact="link.exact"
          active-class="bg-green-1 text-primary"
        >
          <q-item-section avatar>
            <q-icon :name="link.icon" />
          </q-item-section>
          <q-item-section>{{ link.label }}</q-item-section>
        </q-item>
      </q-list>
    </q-drawer>

    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>
