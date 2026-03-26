import { useCallback, useEffect, useState } from "react";
import { useConnection } from "../../context/connected_context";
import { useNavigate } from "react-router-dom";

interface Props {
  teamData: any;
}

const TeamStructure = ({ teamData }: Props) => {
  const navigate = useNavigate();
  const goToDashboard = () => {
    navigate("/dashboard");
  };

  const [path, setPath] = useState([{ id: teamData.perpId, node: teamData }]);
  const [currentNode, setCurrentNode] = useState<any>({});
  const [currentLevel, setCurrentLevel] = useState<number>(0);
  // const currentNode = path[path.length - 1].node;

  const handleSelectUser = (child: any) => {
    if (child.direct == 0) return;
    setPath([...path, { id: child.perpId, node: child }]);
  };

  const handleBreadcrumbClick = (index: number) => {
    setCurrentLevel(index);
    setPath(path.slice(0, index + 1));
  };

  useEffect(() => {
    if (teamData) {
      setPath([{ id: teamData.perpId, node: teamData }]);
    }
  }, [teamData]);

  useEffect(() => {
    setCurrentNode(path[path.length - 1].node);
  }, [path]);

  return (
    <div className="w-full bg-[#18191D] rounded-xl p-[13px] sm:p-6 text-[#FCFCFD]">
      <div className="w-full flex justify-between items-center p-2 pl-0">
        <div className="flex gap-2 sm:gap-4 items-center">
          <button onClick={goToDashboard}>
            <img src="/images/back.svg" alt="back" />
          </button>
          <span className="w-[16px] h-[32px] bg-[#B1E5FC] rounded-md"></span>
          <p className="text-[18px] sm:text-[20px] font-semibold">
            Your Team <br className="sm:hidden" />
            Structure
          </p>
        </div>
        <p className="text-[#74A1E2] text-[14px] font-semibold">Level {currentLevel + 1}</p>
      </div>

      <div className="flex flex-col gap-[15px] mt-[17px]">
        <nav className="text-sm mb-4">
          Root <span className="mx-2 text-gray-400">•</span>
          {path.map((p, i) => (
            <span key={p.id}>
              <button
                onClick={() => handleBreadcrumbClick(i)}
                className="text-blue-600 hover:underline"
              >
                <span
                  className={`${
                    i < path.length - 1 ? "text-[#FCFCFC]" : "text-[#676767]"
                  }`}
                >{`Level ${i + 1}`}</span>
              </button>
              {i < path.length - 1 && (
                <span className="mx-2 text-gray-400">•</span>
              )}
            </span>
          ))}
        </nav>

        {/* current Referral Status */}
        <div className="flex p-4 justify-between border border-[#30343F] bg-[#0C0C0C] rounded-xl">
          <div className="flex flex-col gap-4 sm:gap-2">
            <p className="text-[20px] font-bold">{currentNode.perpId}</p>
            <div className="flex gap-[14px] sm:gap-[25px] text-[17px] font-poppins">
              <p>
                Direct:{" "}
                <span className="text-[#83BF6E]">{currentNode.direct}</span>
              </p>
              <p>
                Team: <span className="text-[#FFCB78]">{currentNode.team}</span>
              </p>
            </div>
          </div>
          <div className="flex flex-col justify-between items-end">
            <p className="w-[85px] sm:w-[95px] h-[36px] rounded-lg bg-[#282D39] flex items-center justify-center text-[18px] font-semibold">
              ${(currentNode.investment / 1000).toFixed(1)}k
            </p>
            <p className="text-[15px] font-medium font-poppins">Investment</p>
          </div>
        </div>
      </div>

      {/* current direct referrals */}
      <div className="w-full flex flex-col gap-4 mt-5 md:mt-8">
        <p className="text-[18px]">Direct Referrals ({currentNode.direct})</p>

        {/* sub direct referrals */}
        {currentNode.children && currentNode.children.length > 0 ? (
          <div className="flex flex-col gap-[10px] sm:gap-3">
            {currentNode.children.map((child: any, index: number) => (
              <div
                onClick={() => handleSelectUser(child)}
                className="w-full flex flex-row justify-between rounded-lg border border-[#30343F] p-3 sm:px-[25px] sm:py-[22px]"
              >
                <div className="flex gap-[11px] items-center">
                  <div className="flex w-[38px] h-[38px] sm:w-[48px] sm:h-[48px] items-center justify-center rounded-[50%] bg-[#272B30] text-[11px] font-bold sm:text-[15px]">
                    {index + 1}
                  </div>
                  <div className="flex flex-col gap-3 sm:gap-2">
                    <p className="text-[16px] sm:text-[20px] font-bold">
                      {child.perpId}
                    </p>
                    <div className="flex gap-[11px] sm:gap-[25px] text-[14px] sm:text-[17px] font-poppins text-[#8C92A3]">
                      <p>
                        Direct:{" "}
                        <span className="text-[#83BF6E]">{child.direct}</span>
                      </p>
                      <p>
                        Team:{" "}
                        <span className="text-[#FFCB78]">{child.team}</span>
                      </p>
                    </div>
                  </div>
                </div>
                <div className="flex gap-[13px] items-start">
                  <div className="flex flex-col items-end gap-2">
                    <div className="flex flex-col sm:gap-2 items-end">
                      <p className="w-[85px] sm:w-[95px] h-[36px] rounded-lg bg-[#579BB81C] text-[#5D8CA7] flex items-center justify-center text-[18px] font-semibold">
                        ${(child.investment / 1000).toFixed(1)}k
                      </p>
                      <p className="text-[15px] font-medium font-poppins">
                        Investment
                      </p>
                    </div>
                  </div>
                  <img
                    src="/images/referral/next.svg"
                    alt="next"
                    className={`w-[32px] hidden sm:block ${
                      child.direct == 0 ? "sm:hidden" : ""
                    }`}
                  />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-[#aaa] ml-2">No referrals</p>
        )}
        {/* end sub direct referrals */}
      </div>
    </div>
  );
};

export default TeamStructure;
