<template>
    <section class="bg-white">
        <div class="max-w-7xl mx-auto px-6 py-20">
            <!-- Page Header -->
            <div class="text-center mb-16">
                <h2 class="text-3xl md:text-4xl font-bold text-gray-900">
                    Our Projects
                </h2>
                <p class="mt-4 text-gray-600 max-w-2xl mx-auto">
                    Browse our completed, ongoing, and new projects. Each one reflects
                    our commitment to quality and results.
                </p>
            </div>

            <router-view />

            <!-- Filter Buttons -->
            <div class="flex justify-center gap-4 mb-12">
                <button @click="filterType = 'all'" :class="filterType === 'all' ? activeClass : inactiveClass">
                    All
                </button>
                <button @click="filterType = 'new'" :class="filterType === 'new' ? activeClass : inactiveClass">
                    New
                </button>
                <button @click="filterType = 'ongoing'" :class="filterType === 'ongoing' ? activeClass : inactiveClass">
                    Ongoing
                </button>
                <button @click="filterType = 'completed'"
                    :class="filterType === 'completed' ? activeClass : inactiveClass">
                    Completed
                </button>
            </div>

            <!-- Projects Grid -->
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                <div v-for="project in filteredProjects" :key="project.id"
                    class="p-6 border rounded-xl hover:shadow-lg transition">
                    <div class="h-40 rounded-md mb-4 overflow-hidden">
                        <img :src="project.image" alt="Project Image" class="w-full h-full object-cover" />
                    </div>
                    <h3 class="text-xl font-semibold text-gray-900 mb-2">
                        {{ project.title }}
                    </h3>
                    <p class="text-gray-600 mb-2">{{ project.description }}</p>
                    <p class="text-sm text-gray-500 font-medium">
                        Status: {{ project.type.toUpperCase() }}
                    </p>
                </div>
            </div>
        </div>
    </section>
</template>

<script setup>
import { ref, computed } from 'vue'

// Example projects data
const projects = ref([
    {
        id: 1,
        title: 'Brand Launch Campaign',
        description: 'Successfully launched a new brand in the tech market.',
        type: 'new',
        image: '/tech.jpg',
    },
    {
        id: 2,
        title: 'E-commerce Optimization',
        description: 'Increased sales conversions by 35% for an online store.',
        type: 'ongoing',
        image: '/ecommerce.jpg',
    },
    {
        id: 3,
        title: 'Social Media Strategy',
        description: 'Developed a full social media growth plan.',
        type: 'completed',
        image: '/social.jpg',
    },
    {
        id: 4,
        title: 'SEO Overhaul',
        description: 'Improved search rankings and organic traffic.',
        type: 'new',
        image: '/seo.jpg',
    },
    {
        id: 5,
        title: 'Email Campaign Series',
        description: 'Automated email campaigns with 20% higher open rates.',
        type: 'ongoing',
        image: '/email.jpg',
    },
    {
        id: 6,
        title: 'Landing Page Optimization',
        description: 'Increased lead generation by 50% via targeted landing pages.',
        type: 'completed',
        image: '/landing.jpg',
    },
])

const filterType = ref('all')

const filteredProjects = computed(() => {
    if (filterType.value === 'all') return projects.value
    return projects.value.filter((p) => p.type === filterType.value)
})

const activeClass =
    'bg-orange-500 text-white px-4 py-2 rounded-lg font-semibold transition'
const inactiveClass =
    'bg-gray-100 text-gray-800 px-4 py-2 rounded-lg font-medium hover:bg-orange-100 transition'
</script>
