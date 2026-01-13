import Image from "next/image";

export default function Profile() {
  return (
    <div className="mt-24 flex items-center gap-10 px-10 py-16">
      <div className="w-1/2 relative">
        <Image
          src="/riaz.jpg"
          alt="Riaz"
          width={1700}
          height={1900}
          className="object-cover"
          priority
        />
      </div>

      <div className="w-1/2 flex flex-col justify-center px-12">
        <h1 className="text-4xl font-bold mb-2">Mohammad Riaz</h1>
        <h2 className="text-2xl font-semibold mb-6 text-gray-700">
          Teaching Portfolio
        </h2>

        <p className="text-gray-600 leading-relaxed">
          This portfolio showcases Rajaratnam’s excellence as a teacher through
          deliverables that include a syllabus from a past course and
          Rajaratnam’s philosophy of teaching. Additionally, this portfolio
          summarizes his broad experience teaching undergraduates pursuing
          bachelors degrees, lay ministers pursuing certification, and diaconal
          students pursuing ordination. Finally, this portfolio includes a
          Letter of Recommendation and Endorsement from Dr. Randall Rosenberg
          who is an Associate Professor of Systematic Theology and who oversees
          the education and formation of seminarians and religious at Saint
          Louis University as Dean of the College of Arts and Letters.
        </p>
      </div>
    </div>
  );
}
