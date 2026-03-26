import { StatusClass, TransactionType } from "../../config/data";
import { useConnection } from "../../context/connected_context";
import { format } from "date-fns";

interface Props {
  transactions: any[];
}

const TransactionHistory = ({ transactions }: Props) => {
  return (
    <div className="w-full bg-[#18191D] rounded-xl p-[22px] max-h-[383px] overflow-y-auto">
      <div className="w-full flex gap-2 sm:gap-4 items-center">
        <span className="w-[16px] h-[32px] bg-[#B1E5FC] rounded-md"></span>
        <p className="text-[18px] sm:text-[20px] font-semibold">
          Transaction History
        </p>
      </div>

      {/* detail */}
      <div className="w-full flex flex-col gap-4 divide-y divide-[#272B30] font-poppins">
        {transactions.length > 0 ? (
          transactions.map((item: any, key: number) => (
            <div
              key={key}
              className="w-full flex flex-row justify-between pt-[15px]"
            >
              <div className="flex gap-1 sm:gap-4 items-start">
                <img
                  src={TransactionType[item.transactionType].icon}
                  alt="team bonus"
                  className=""
                />
                <div className="flex flex-col gap-1">
                  <p
                    className={`text-${
                      TransactionType[item.transactionType].text
                    } text-[16px]`}
                  >
                    {`${
                      item.symbol == 1 ? "+" : "-"
                    }$${item.amount.toLocaleString()}`}
                  </p>
                  <p className="text-[#777E90] text-[14px]">
                    {item.transactionType}
                  </p>
                </div>
              </div>
              <div className="flex flex-col items-end gap-1">
                <p className="text-[13px]">
                  {format(new Date(item.createdAt), "yyyy-MM-dd hh:mm")}
                </p>
                <p className={`badge badge-${StatusClass[item.status]}`}>
                  {item.status}
                </p>
              </div>
            </div>
          ))
        ) : (
          <p className="mt-3 text-[#B1B5C3]">No Transaction Data</p>
        )}
      </div>
    </div>
  );
};

export default TransactionHistory;
