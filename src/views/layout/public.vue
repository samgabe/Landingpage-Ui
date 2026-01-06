<template>
    <header class="bg-orange-300 font-Roboto">
        <nav class="max-w-7xl mx-auto px-4">
            <div class="flex items-center justify-between h-20">

                <!-- Logo -->
                <div class="flex items-center gap-2">
                    <GlobeAltIcon class="h-8 w-8 text-gray-800" />
                    <h1 class="font-semibold text-lg text-gray-900">
                        Newman Marketing Agency
                    </h1>
                </div>

                <!-- Desktop Navigation -->
                <ul class="hidden md:flex items-center gap-8">

                    <button @click="scrollToSection('hero')"
                        class="text-gray-800 hover:text-orange-200 px-2 py-2 rounded-md font-medium">Home</button>
                    <button @click="scrollToSection('features')"
                        class="text-gray-800 hover:text-orange-200 px-2 py-2 rounded-md font-medium">Features</button>
                    <button @click="scrollToSection('testimonials')"
                        class="text-gray-800 hover:text-orange-200 px-2 py-2 rounded-md font-medium">Testimonials</button>


                    <RouterLink to="/about"
                        class="text-gray-800 hover:text-orange-200 px-2 py-2 rounded-md font-medium">
                        About Us
                    </RouterLink>

                    <!-- Projects Dropdown -->
                    <li class="relative">
                        <button @click.stop="toggleDropdown"
                            class="text-gray-800 hover:text-orange-200 px-2 py-2 rounded-md font-medium flex items-center gap-1">
                            <router-link to="/projects">
                                Projects
                            </router-link>
                            <ChevronDownIcon class="h-4 w-4" />
                        </button>

                        <ul v-show="isOpen" class="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg border">
                            <RouterLink to="/newProjects" @click="closeDropdown"
                                class="block px-4 py-2 hover:bg-orange-100 text-gray-800">
                                New Projects
                            </RouterLink>
                            <RouterLink to="/ongoingProjects" @click="closeDropdown"
                                class="block px-4 py-2 hover:bg-orange-100 text-gray-800">
                                Ongoing Projects
                            </RouterLink>
                            <RouterLink to="/completedProjects" @click="closeDropdown"
                                class="block px-4 py-2 hover:bg-orange-100 text-gray-800">
                                Completed Projects
                            </RouterLink>
                        </ul>
                    </li>

                    <RouterLink to="/contact"
                        class="text-gray-800 hover:text-orange-200 px-2 py-2 rounded-md font-medium">
                        Contact Us
                    </RouterLink>
                </ul>

                <!-- Desktop CTA -->
                <RouterLink to="/contact"
                    class="hidden md:inline-block bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-medium transition">
                    Get Started
                </RouterLink>

                <!-- Mobile Menu Button -->
                <button @click="toggleMobileMenu" class="md:hidden">
                    <Bars3Icon class="h-8 w-8 text-gray-800" />
                </button>
            </div>

            <!-- Mobile Menu -->
            <div v-show="mobileOpen" class="md:hidden pb-4">
                <ul class="flex flex-col gap-4">
                    <RouterLink to="/" @click="closeMobile" class="text-gray-800 font-medium px-2 py-2">
                        Home
                    </RouterLink>

                    <RouterLink to="/about" @click="closeMobile" class="text-gray-800 font-medium px-2 py-2">
                        About Us
                    </RouterLink>

                    <!-- Mobile Projects -->
                    <button @click="toggleMobileProjects"
                        class="text-gray-800 font-medium px-2 py-2 flex justify-between items-center">
                        <router-link to="/projects">
                            Projects
                        </router-link>
                        <ChevronDownIcon class="h-4 w-4" />
                    </button>

                    <ul v-show="mobileProjectsOpen" class="ml-4 flex flex-col gap-2">
                        <RouterLink to="/newProjects" @click="closeMobile" class="text-gray-700 px-2 py-1">
                            New Projects
                        </RouterLink>
                        <RouterLink to="/ongoingProjects" @click="closeMobile" class="text-gray-700 px-2 py-1">
                            Ongoing Projects
                        </RouterLink>
                        <RouterLink to="/completedProjects" @click="closeMobile" class="text-gray-700 px-2 py-1">
                            Completed Projects
                        </RouterLink>
                    </ul>

                    <RouterLink to="/contact" @click="closeMobile"
                        class="bg-blue-500 text-white px-4 py-2 rounded-lg font-medium text-center">
                        Get Started
                    </RouterLink>
                </ul>
            </div>
        </nav>
    </header>

    <main>
        <router-view />
    </main>

    <button v-show="showScrollTop" @click="scrollToTop"
        class="back-to-top fixed bottom-8 right-8 bg-orange-500 hover:bg-orange-600 text-white p-3 rounded-full shadow-lg transition-transform duration-300 z-50">
        <ArrowLongUpIcon class="h-6 w-6" />
    </button>

</template>

<script setup>
import {
    GlobeAltIcon,
    ChevronDownIcon,
    Bars3Icon,
    ArrowLongUpIcon
} from '@heroicons/vue/24/solid'

import { ref, onMounted, onBeforeUnmount } from 'vue'
import { nextTick } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const isOpen = ref(false)
const mobileOpen = ref(false)
const mobileProjectsOpen = ref(false)

function toggleDropdown() {
    isOpen.value = !isOpen.value
}

const router = useRouter()
const route = useRoute()

function scrollToSection(id) {
    if (route.path !== '/') {
        // Navigate to home first, then scroll
        router.push('/').then(() => {
            // Wait for DOM to render
            nextTick(() => {
                const el = document.getElementById(id)
                if (el) el.scrollIntoView({ behavior: 'smooth' })
            })
        })
    } else {
        const el = document.getElementById(id)
        if (el) el.scrollIntoView({ behavior: 'smooth' })
    }
}

const showScrollTop = ref(false)

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' })
}

function handleScroll() {
    showScrollTop.value = window.scrollY > 50 // Show after scrolling 50px
}

onMounted(() => {
    window.addEventListener('scroll', handleScroll)
})

onBeforeUnmount(() => {
    window.removeEventListener('scroll', handleScroll)
})


function closeDropdown() {
    isOpen.value = false
}

function toggleMobileMenu() {
    mobileOpen.value = !mobileOpen.value
    isOpen.value = false
}

function toggleMobileProjects() {
    mobileProjectsOpen.value = !mobileProjectsOpen.value
}

function closeMobile() {
    mobileOpen.value = false
    mobileProjectsOpen.value = false
}

function handleClickOutside(event) {
    if (!event.target.closest('.relative')) {
        isOpen.value = false
    }
}

onMounted(() => {
    document.addEventListener('click', handleClickOutside)
})

onBeforeUnmount(() => {
    document.removeEventListener('click', handleClickOutside)
})
</script>
