import SectionHeading from "@/components/SectionHeading";
import content from "@/data/results.json";
import type { ResultsContent, ResultEntry } from "@/data/types";

const results: ResultsContent = content;

const Results = () => {
  return (
    <section className="relative" id="results" data-section tabIndex={-1}>
      <div className="flex flex-col justify-between gap-12">
        <div className="flex flex-col gap-4">
          <SectionHeading>Our Students&apos; Results</SectionHeading>
          <p className="text-md md:text-lg italic">{results.subheading}</p>
        </div>

        {results.categories
          .filter((category) => category.entries.length > 0)
          .map((category) => (
            <div key={category.heading} className="flex flex-col gap-4">
              <h3 className="text-xl md:text-2xl max-w-4xl">
                {category.heading}
              </h3>
              <div
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 sm:gap-x-12 lg:gap-x-16 gap-y-3"
              >
                {category.entries.map((entry, index) => (
                  <Result key={index} {...entry} />
                ))}
              </div>
            </div>
          ))}
      </div>
    </section>
  );
};

const Result = ({ name, result }: ResultEntry) => {
  return (
    <div className="flex items-baseline gap-2">
      <p className="shrink-0">{name}</p>
      {/* Dotted leader ties the label to its result across the column. */}
      <span
        aria-hidden
        className="flex-1 border-b border-dotted border-neutral-300 dark:border-neutral-700"
      />
      <p className="tabular shrink-0 font-medium text-accent-brand">{result}</p>
    </div>
  );
};

export default Results;
