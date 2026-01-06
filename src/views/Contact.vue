<template>
    <!-- CONTACT HERO SECTION -->
    <section class="bg-orange-100">
        <div class="max-w-7xl mx-auto px-6 py-24 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <!-- Left -->
            <div>
                <h1 class="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
                    Get in <span class="text-orange-500">Touch</span>
                </h1>
                <p class="mt-6 text-lg text-gray-700">
                    Have a question or want to start a project? Our team is ready to help
                    your brand grow. Fill out the form and we’ll get back to you quickly.
                </p>
            </div>

            <!-- Right -->
            <div class="flex justify-center">
                <div
                    class="w-full max-w-md h-80 bg-[url('/contact.jpg')] bg-cover bg-center rounded-2xl shadow-lg flex items-center justify-center">
                    <!-- <span class="text-gray-800 font-medium">Illustration / Image</span> -->
                </div>
            </div>
        </div>
    </section>

    <!-- CONTACT FORM -->
    <section class="bg-white">
        <div class="max-w-3xl mx-auto px-6 py-20">
            <h2 class="text-3xl font-bold text-gray-900 mb-8 text-center">Send Us a Message</h2>

            <form class="grid grid-cols-1 gap-6">
                <div>
                    <label class="block text-gray-700 font-medium mb-2" for="name">Name</label>
                    <input type="text" id="name" placeholder="Your name"
                        class="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-orange-400 focus:outline-none" />
                </div>

                <div>
                    <label class="block text-gray-700 font-medium mb-2" for="email">Email</label>
                    <input type="email" id="email" placeholder="Your email"
                        class="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-orange-400 focus:outline-none" />
                </div>

                <div>
                    <label class="block text-gray-700 font-medium mb-2" for="message">Message</label>
                    <textarea id="message" placeholder="Your message" rows="5"
                        class="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-orange-400 focus:outline-none"></textarea>
                </div>

                <button type="submit"
                    class="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold transition">
                    Send Message
                </button>
            </form>
        </div>
    </section>

    <!-- MAP & CONTACT INFO -->
    <section class="bg-orange-50">
        <div class="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 md:grid-cols-2 gap-12">
            <!-- Map Placeholder -->
            <div class="w-full h-80 bg-orange-300 rounded-2xl flex items-center justify-center">
                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d255282.3586908131!2d36.6825783570878!3d-1.3028602772359434!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f1172d84d49a7%3A0xf7cf0254b297924c!2sNairobi!5e0!3m2!1sen!2ske!4v1767694836782!5m2!1sen!2ske"
                    width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy"
                    referrerpolicy="no-referrer-when-downgrade"></iframe>
                <!-- <span class="text-gray-800 font-medium">Map Placeholder</span> -->
            </div>

            <!-- Contact Info -->
            <div class="flex flex-col justify-center gap-6">
                <div>
                    <h3 class="text-xl font-semibold text-gray-900 mb-2">Email</h3>
                    <p class="text-gray-700">contact@newmanmarketing.com</p>
                </div>

                <div>
                    <h3 class="text-xl font-semibold text-gray-900 mb-2">Phone</h3>
                    <p class="text-gray-700">+254 700 000 000</p>
                </div>

                <div>
                    <h3 class="text-xl font-semibold text-gray-900 mb-2">Address</h3>
                    <p class="text-gray-700">123 Marketing Ave, Nairobi, Kenya</p>
                </div>
            </div>
        </div>
    </section>
</template>

<script setup>
</script>
