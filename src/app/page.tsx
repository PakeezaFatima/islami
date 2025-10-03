import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-teal-50 to-white text-center px-6">
      
      {/* City Banner */}
      <div className="relative w-full max-w-3xl h-64 mb-8">
        <Image
          src="/islamabad-banner.jpg" // apni image public/islamabad-banner.jpg me daalna
          alt="City Islamabad"
          fill
          className="object-cover rounded-2xl shadow-lg"
        />
      </div>

      {/* Title */}
      <h1 className="text-4xl font-extrabold text-teal-800 mb-4">
        Welcome to Islamabad
      </h1>

      {/* Subtitle */}
      <p className="text-lg text-gray-700 max-w-2xl mb-8">
        Islamabad, the capital of Pakistan, is famous for its natural beauty, 
        modern architecture, and peaceful lifestyle. 
        Surrounded by the majestic Margalla Hills, it is truly the green city of Pakistan.
      </p>

      {/* CTA Button */}
      <a
        href="#explore"
        className="px-6 py-3 bg-teal-600 text-white rounded-full shadow-md hover:bg-teal-700 transition"
      >
        Explore Islamabad
      </a>
    </main>
  );
}
