import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import {
  faStar,
  faChevronLeft,
  faChevronRight,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const testimonials = [
  {
    name: "احمد اسامه",
    text: "خدمة ممتازة واسعار كويسه جدا بصراحة القصيري ممتاز",
    rating: 5,
  },
  {
    name: "???? ???",
    text: "????? ?????? ????? ??????. ???? ???? ????.",
    rating: 5,
  },
  {
    name: "???? ???????",
    text: "???? ????? ???????? ?? ??? ?????. ????? ??????!",
    rating: 5,
  },
];

const TestimonialsSlider = () => {
  const { t } = useTranslation();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length);
  const prev = () =>
    setCurrent(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length,
    );

  return (
    <section className="py-16 bg-white dark:bg-dark-card">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center mb-12">
          {t("testimonials.title")}
        </h2>
        <div className="relative bg-gray-50 dark:bg-dark-bg rounded-2xl p-8 text-center">
          <div className="flex justify-center gap-1 mb-4">
            {[...Array(testimonials[current].rating)].map((_, i) => (
              <FontAwesomeIcon
                key={i}
                icon={faStar}
                className="w-6 h-6 text-yellow-400"
              />
            ))}
          </div>
          <p className="text-lg mb-6 italic">"{testimonials[current].text}"</p>
          <p className="font-semibold"> {testimonials[current].name}</p>

          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="p-2 hover:bg-gray-200 dark:hover:bg-dark-border rounded-full transition-colors"
            >
              <FontAwesomeIcon
                icon={faChevronLeft}
                className="w-5 h-5 rtl:rotate-180"
              />
            </button>
            <button
              onClick={next}
              className="p-2 hover:bg-gray-200 dark:hover:bg-dark-border rounded-full transition-colors"
            >
              <FontAwesomeIcon
                icon={faChevronRight}
                className="w-5 h-5 rtl:rotate-180"
              />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSlider;
