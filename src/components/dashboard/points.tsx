import { IoArrowUp } from "react-icons/io5";
import { useConnection } from "../../context/connected_context";

const ProjectPoints = () => {
  const { user } = useConnection();

  return (
    <div className="w-full flex flex-col gap-[15px] bg-[#18191D] p-6 rounded-md">
      {/* Points title */}
      <div className="flex justify-between">
        <div className="flex gap-4 items-center">
          <span className="w-[16px] h-[32px] bg-[#B1E5FC] rounded-md"></span>
          <p className="text-[16px] sm:text-[20px] font-medium">
            Project Points
          </p>
        </div>

        <div className="hidden sm:flex items-center gap-2 px-5 py-2 rounded-full border border-[#416098]">
          <p className="font-outfit text-[#416098] text-[14px] font-semibold">
            Comming soon
          </p>
          <img
            src="/images/dashboard/coming-soon.svg"
            alt="comming soon"
            className="w-[16px]"
          />
        </div>
      </div>

      {/* detailed points */}
      <div className="w-full grid grid-cols-1 md:grid-cols-4 sm:grid-cols-2 gap-4 sm:gap-0">
        {/* edgeX */}
        {user.points.map((item: any, key: number) => (
          <div
            key={key}
            className="w-full flex flex-row md:flex-col justify-between md:gap-4 p-4 sm:px-10 md:border-r max-md:border-b border-[#272B30]"
          >
            <div className="flex flex-col gap-5 md:gap-3">
              <img
                src="/images/dashboard/point.svg"
                alt="point"
                className="w-[44px]"
              />
              <div className="flex items-center gap-2 mb-2">
                <p className="text-[20px] text-[#6F767E] font-semibold">
                  {item.type}
                </p>
                <img src="/images/info.svg" alt="info" className="w-[16px]" />
              </div>
            </div>
            <div className="flex flex-col-reverse md:flex-row items-center justify-between">
              <p className="text-[30px] md:text-[40px] font-semibold ">
                {item.value}
              </p>
              <div className="bg-[#272B30] flex justify-between gap-1 px-[9px] py-[6px] items-center text-[#83BF6E] font-bold rounded-md">
                <IoArrowUp size={20} />
                <p className="text-[12px]">{item.percent}%</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProjectPoints;
