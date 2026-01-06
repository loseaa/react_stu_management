import React, { useEffect, useState } from "react";
import { addStu as addStuApi, getStuList } from "../../request";
import { useNavigate, useParams } from "react-router";
import { updateStu as updateStuApi } from "../../request";
import { useSelector, useDispatch } from "react-redux";
import { addStu, updateStu, setStuList } from "../../store/stuListSlice";

const Index = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { id } = useParams();
  const stuList = useSelector((state) => state.student.stuList);

  const [formData, setFormData] = useState({
    name: "",
    age: "",
    phone: "",
    education: "",
    introduction: "",
  });

  useEffect(() => {
    if (id && stuList.length > 0) {
      const stu = stuList.find((s) => s.id === id);
      if (stu) {
        setFormData(stu);
      }
    } else if (id && stuList.length === 0) {
      getStuList().then((res) => {
        dispatch(setStuList(res.data));
      });
    }
  }, [id, stuList, dispatch]);

  return (
    <>
      <div className="ml-[20px] mt-[10px] text-[30px] font-bold text-[#333]">
        <h2>{id ? "编辑用户" : "添加用户"}</h2>
      </div>
      <div className="w-full max-w-xs mx-auto mt-10">
        <form className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4">
          <div className="mb-4">
            <label
              className="block text-gray-700 text-sm font-bold mb-2"
              htmlFor="username"
            >
              姓名
            </label>
            <input
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              id="username"
              type="text"
              placeholder="请输入姓名"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
            />
          </div>
          <div className="mb-4">
            <label
              className="block text-gray-700 text-sm font-bold mb-2"
              htmlFor="age"
            >
              年龄
            </label>
            <input
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              id="age"
              value={formData.age}
              onChange={(e) =>
                setFormData({ ...formData, age: e.target.value })
              }
              type="number"
              placeholder="请输入年龄"
            />
          </div>
          <div className="mb-4">
            <label
              className="block text-gray-700 text-sm font-bold mb-2"
              htmlFor="phone"
            >
              联系方式
            </label>
            <input
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              id="phone"
              type="text"
              placeholder="请输入联系方式"
              value={formData.phone}
              onChange={(e) =>
                setFormData({ ...formData, phone: e.target.value })
              }
            />
          </div>
          <div className="mb-4">
            <label
              className="block text-gray-700 text-sm font-bold mb-2"
              htmlFor="education"
            >
              学历
            </label>
            <input
              value={formData.education}
              onChange={(e) =>
                setFormData({ ...formData, education: e.target.value })
              }
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              id="education"
              type="text"
              placeholder="请输入学历"
            />
          </div>
          <div className="mb-6">
            <label
              className="block text-gray-700 text-sm font-bold mb-2"
              htmlFor="introduction"
            >
              简介
            </label>
            <textarea
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 mb-3 leading-tight focus:outline-none focus:shadow-outline"
              id="introduction"
              value={formData.introduction}
              onChange={(e) =>
                setFormData({ ...formData, introduction: e.target.value })
              }
              type="submit"
            />
          </div>
          <div className="flex items-center justify-between">
            <button
              className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
              type="button"
              onClick={() => {
                if (id) {
                  updateStuApi(id, formData).then(() => {
                    dispatch(updateStu(formData));
                    navigate("/home");
                  });
                } else {
                  addStuApi(formData).then((res) => {
                    dispatch(addStu(res.data));
                    navigate("/home");
                  });
                }
              }}
            >
              提交
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default Index;
