import type { FilterCategory, JobListing } from "@/types/job";
import Avatar from "./Avatar";
import Badge from "./Badge";
import TagList from "./TagList";

type CardProps = {
  job: JobListing;
  onAddFilter?: (category: FilterCategory, value: string) => void;
};

const Card = ({ job, onAddFilter }: CardProps) => {
  return (
    <div
      className={`relative flex flex-col w-[90%] pt-10 pb-6 px-6 shadow-2xl bg-white rounded-lg
        md:flex-row md:items-center md:pt-8 md:pb-8 md:mb-6 md:w-full md:max-w-6xl
        ${job.featured && "border-l-4 border-primary-green"} `}
    >
      <div className="absolute -top-8 left-6 md:static md:mr-6">
        <Avatar src={job.logo} alt={job.company} size={64} />
      </div>
      <div className="flex-1 md:flex md:items-center md:justify-between">
        <div className="md:flex-1">
          <div className="relative flex w-full items-center">
            <p className="pr-4 text-body text-primary-green font-bold font-spartan">
              {job.company}
            </p>
            {job.new && <Badge className="bg-primary-green mr-2 font-spartan">NEW!</Badge>}
            {job.featured && <Badge className="bg-black font-spartan">FEATURED</Badge>}
          </div>
          <p className="relative flex text-body font-bold font-spartan pt-2 md:pt-1 md:text-lg">
            {job.position}
          </p>
          <div className="relative flex w-full items-center pt-2 text-body text-neutral-gray-400 font-spartan md:pt-1">
            <span>{job.postedAt}</span>
            <span className="mx-2">•</span>
            <span>{job.contract}</span>
            <span className="mx-2">•</span>
            <span>{job.location}</span>
          </div>
        </div>
        <div className="md:flex md:items-center">
          <hr className="mt-2 border-t border-t-neutral-gray-400 md:hidden" />
          <TagList
            role={job.role}
            level={job.level}
            languages={job.languages}
            tools={job.tools}
            onAddFilter={onAddFilter}
          />
        </div>
      </div>
    </div>
  );
};

export default Card;
