import Image from "next/image";

const Page = () => {
  return (
    <div className="grid gap-8 md:grid-cols-2 items-center">
      <div className="space-y-4">
        <h1 className="text-3xl md:text-4xl font-mono">Welcome to My Simple Site</h1>text
        <p className="text-yellow-700">
          Ye ek minimal Next.js 15 + TypeScript + Tailwind CSS website hai.
          Isme sirf Home, About, aur Contact pages hain — koi extra package nahi.
        </p>
        <div className="flex gap-6">
          <a href="/about" className="inline-flex items-center rounded-md bg-yellow-600 px-4 py-2 text-black hover:bg-blue-700">
            Learn More
          </a>
          <a href="/contact" className="inline-flex items-center rounded-md border px-4 py-2 hover:bg-">
            Contact Us
          </a>
        </div>
      </div>

      <div className="relative aspect-[30/30] w-40">
        {/* public/hero.jpg ko add karna na bhoolna */}
        <Image
          src="/hasnain.jpg"
          alt="Homepage hero image"
          fill
          className="object-cover rounded-lg shadow"
          priority
        />
      </div>
    </div>
  );
};

export default Page;