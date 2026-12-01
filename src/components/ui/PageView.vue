<template>
  <router-view v-slot="{ Component, route }">
    <component :is="Component" :key="pageProfile(route)" />
  </router-view>
</template>

<script setup lang="ts">
// The main layout's page. A page for one profile (the setup wizard) is
// replaced by a new one when its address names another profile, instead of
// being reused for it.
import { pageProfile } from 'src/helpers/setup-wizard';
</script>
