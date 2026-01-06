import { useEffect } from "react";
import { getStuList, delStu as delStuApi } from "../../request";
import { useNavigate } from "react-router";
import { useSelector, useDispatch } from "react-redux";
// import { setStuList } from "../../store";
import { delStu,setStuList } from "../../store/stuListSlice";

const Home = () => {
  const stuList = useSelector((state) => state.student.stuList);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  useEffect(() => {
    if (stuList.length === 0) {
      getStuList().then((res) => {
        console.log(res);
        dispatch(setStuList(res.data));
      });
    }
  }, [dispatch, stuList.length]);

  return (
    <>
      <div className="ml-[20px] mt-[20px] text-[30px] font-bold text-[#333]">
        <h1>学生列表</h1>
      </div>
      {/* 表格 */}
      <div className="px-5 py-5">
        <table className="w-full text-sm text-left text-gray-500">
          <thead className="text-xs text-gray-700 uppercase bg-gray-50">
            <tr>
              <th scope="col" className="px-6 py-3">
                姓名
              </th>
              <th scope="col" className="px-6 py-3">
                年龄
              </th>
              <th scope="col" className="px-6 py-3">
                联系方式
              </th>
              <th scope="col" className="px-6 py-3">
                操作
              </th>
            </tr>
          </thead>
          <tbody>
            {stuList.map((stu) => (
              <tr className="bg-white border-b" key={stu.id}>
                <th
                  scope="row"
                  className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap"
                >
                  {stu.name}
                </th>
                <td className="px-6 py-4">{stu.age}</td>
                <td className="px-6 py-4">{stu.phone}</td>
                <td className="px-6 py-4">
                  <a
                    href="#"
                    className="font-medium text-blue-600 hover:underline"
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(`/edit/${stu.id}`);
                    }}
                  >
                    编辑
                  </a>
                  <a
                    href="#"
                    className="ml-4 font-medium text-red-600 hover:underline"
                    onClick={(e) => {
                      e.preventDefault();
                      if (window.confirm("确定要删除该学生吗？")) {
                        delStuApi(stu.id).then(() => {
                          dispatch(delStu(stu.id));
                        });
                      }
                    }}
                  >
                    删除
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* <hr /> */}
      {/* 搜索框 */}
    </>
  );
};

export default Home;
