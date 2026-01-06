<template>
    <section class="bg-white">
        <div class="max-w-7xl mx-auto px-6 py-20">
            <div class="text-center mb-16">
                <h2 class="text-3xl md:text-4xl font-bold text-gray-900">
                    Ongoing Projects
                </h2>
                <p class="mt-4 text-gray-600 max-w-2xl mx-auto">
                    Projects currently in progress that we are actively delivering.
                </p>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                <div v-for="project in ongoingProjects" :key="project.id"
                    class="p-6 border rounded-xl hover:shadow-lg transition">
                    <div class="h-40 bg-orange-100 rounded-md mb-4 flex items-center justify-center">
                        <div class="h-40 rounded-md mb-4 overflow-hidden">
                            <img :src="project.image" alt="Project Image" class="w-full h-full object-cover" />
                        </div>
                    </div>
                    <h3 class="text-xl font-semibold text-gray-900 mb-2">
                        {{ project.title }}
                    </h3>
                    <p class="text-gray-600 mb-2">{{ project.description }}</p>
                </div>
            </div>
        </div>
    </section>
</template>

<script setup>
import { ref, computed } from 'vue'

const projects = ref([
    { id: 1, title: 'E-commerce Optimization', description: 'Increased sales conversions by 35% for an online store.', type: 'ongoing', image: '/ecommerce.jpg' },
    { id: 2, title: 'Email Campaign Series', description: 'Automated email campaigns with 20% higher open rates.', type: 'ongoing', image: '/email.jpg' }
])

const ongoingProjects = computed(() => projects.value.filter(p => p.type === 'ongoing'))
</script>
