<template>
    <!-- HERO SECTION -->
    <section id="hero" class="bg-orange-100">
        <div class="max-w-7xl mx-auto px-6 py-24 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <!-- Left -->
            <div>
                <h1 class="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
                    We Help Brands
                    <span class="text-orange-500">Grow Faster</span>
                </h1>

                <p class="mt-6 text-lg text-gray-700">
                    Newman Marketing Agency delivers data-driven digital marketing
                    solutions that increase visibility, generate leads, and convert
                    customers.
                </p>

                <div class="mt-8 flex gap-4">
                    <RouterLink to="/contact"
                        class="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold transition">
                        Get a Free Consultation
                    </RouterLink>

                    <RouterLink to="/projects"
                        class="border border-orange-500 text-orange-600 hover:bg-orange-50 px-6 py-3 rounded-lg font-semibold transition">
                        View Our Work
                    </RouterLink>
                </div>
            </div>

            <!-- Right -->
            <div class="flex justify-center">
                <div
                    class="w-full max-w-md h-80 bg-[url('/hero.jpg')] bg-cover bg-center rounded-2xl shadow-lg flex items-center justify-center">
                </div>
            </div>
        </div>
    </section>

    <!-- FEATURES SECTION -->
    <section id="features" class="bg-white">
        <div class="max-w-7xl mx-auto px-6 py-20">
            <div class="text-center mb-16">
                <h2 class="text-3xl md:text-4xl font-bold text-gray-900">
                    Our Core Services
                </h2>
                <p class="mt-4 text-gray-600 max-w-2xl mx-auto">
                    We provide end-to-end marketing solutions designed to help your
                    business scale efficiently.
                </p>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                <!-- Card 1 -->
                <div class="p-8 border rounded-xl hover:shadow-lg transition">
                    <h3 class="text-xl font-semibold text-gray-900 mb-3">
                        Digital Strategy
                    </h3>
                    <p class="text-gray-600">
                        We create data-driven marketing strategies aligned with your
                        business goals and target audience.
                    </p>
                </div>

                <!-- Card 2 -->
                <div class="p-8 border rounded-xl hover:shadow-lg transition">
                    <h3 class="text-xl font-semibold text-gray-900 mb-3">
                        Brand Growth
                    </h3>
                    <p class="text-gray-600">
                        Build a strong brand presence through consistent messaging,
                        design, and audience engagement.
                    </p>
                </div>

                <!-- Card 3 -->
                <div class="p-8 border rounded-xl hover:shadow-lg transition">
                    <h3 class="text-xl font-semibold text-gray-900 mb-3">
                        Performance Marketing
                    </h3>
                    <p class="text-gray-600">
                        Optimize campaigns across digital channels to maximize ROI,
                        conversions, and measurable results.
                    </p>
                </div>
            </div>
        </div>
    </section>
    <!-- TESTIMONIALS SECTION -->
    <section id="testimonials" class="bg-orange-50">
        <div class="max-w-7xl mx-auto px-6 py-20">
            <div class="text-center mb-16">
                <h2 class="text-3xl md:text-4xl font-bold text-gray-900">
                    What Our Clients Say
                </h2>
                <p class="mt-4 text-gray-600 max-w-2xl mx-auto">
                    Businesses trust Newman Marketing Agency to deliver measurable
                    growth and long-term value.
                </p>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
                <!-- Testimonial 1 -->
                <div class="bg-white p-8 rounded-xl shadow-sm">
                    <p class="text-gray-700 mb-6">
                        “Newman Marketing Agency helped us increase our online leads by
                        over 60% in just three months. Their strategy was clear and
                        results-driven.”
                    </p>

                    <div class="flex items-center gap-4">
                        <div class="h-12 w-12 rounded-full bg-orange-300 flex items-center justify-center">
                            <span class="font-semibold text-gray-800">JS</span>
                        </div>
                        <div>
                            <p class="font-semibold text-gray-900">John Smith</p>
                            <p class="text-sm text-gray-500">CEO, BrightTech</p>
                        </div>
                    </div>
                </div>

                <!-- Testimonial 2 -->
                <div class="bg-white p-8 rounded-xl shadow-sm">
                    <p class="text-gray-700 mb-6">
                        “Their branding and performance marketing completely transformed
                        how customers perceive our business. Highly professional team.”
                    </p>

                    <div class="flex items-center gap-4">
                        <div class="h-12 w-12 rounded-full bg-orange-300 flex items-center justify-center">
                            <span class="font-semibold text-gray-800">AM</span>
                        </div>
                        <div>
                            <p class="font-semibold text-gray-900">Alice Moore</p>
                            <p class="text-sm text-gray-500">Marketing Lead, NovaRetail</p>
                        </div>
                    </div>
                </div>

                <!-- Testimonial 3 -->
                <div class="bg-white p-8 rounded-xl shadow-sm">
                    <p class="text-gray-700 mb-6">
                        “We saw immediate improvements in campaign performance and customer
                        engagement. Their data-driven approach truly works.”
                    </p>

                    <div class="flex items-center gap-4">
                        <div class="h-12 w-12 rounded-full bg-orange-300 flex items-center justify-center">
                            <span class="font-semibold text-gray-800">RK</span>
                        </div>
                        <div>
                            <p class="font-semibold text-gray-900">Robert King</p>
                            <p class="text-sm text-gray-500">Founder, ScaleUp Labs</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

</template>

<script setup>
import { RouterLink } from 'vue-router'
</script>
