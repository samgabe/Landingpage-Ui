<template>
    <section class="bg-white">
        <div class="max-w-7xl mx-auto px-6 py-20">
            <div class="text-center mb-16">
                <h2 class="text-3xl md:text-4xl font-bold text-gray-900">
                    New Projects
                </h2>
                <p class="mt-4 text-gray-600 max-w-2xl mx-auto">
                    Our latest projects just launched. Take a look at our newest
                    campaigns and solutions.
                </p>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                <div v-for="project in newProjects" :key="project.id"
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
    { id: 1, title: 'Brand Launch Campaign', description: 'Successfully launched a new brand in the tech market.', type: 'new', image: '/tech.jpg' },
    { id: 2, title: 'SEO Overhaul', description: 'Improved search rankings and organic traffic.', type: 'new', image: '/seo.jpg' },
    { id: 3, title: 'Landing Page Optimization', description: 'Increased lead generation by 50% via targeted landing pages.', type: 'completed', image: '/landing.jpg' }
])

const newProjects = computed(() => projects.value.filter(p => p.type === 'new'))
</script>
