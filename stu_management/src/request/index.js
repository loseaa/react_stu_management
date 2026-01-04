import axios from "axios";
const request = axios.create({
  baseURL: "http://localhost:3000",
  timeout: 5000,
});

export function getStuList() {
  return request({
    url: "/stuList",
    method: "get",
  });
}

export function delStu(id) {
  return request({
    url: `/stuList/${id}`,
    method: "delete",
    data: {
      id,
    },
  });
}

export function addStu(data) {
  return request({
    url: "/stuList",
    method: "post",
    data,
  });
}

export function getStuDetail(id) {
  return request({
    url: `/stuList/${id}`,
    method: "get",
  });
}

export function updateStu(id, data) {
  return request({
    url: `/stuList/${id}`,
    method: "patch",
    data,
  });
}
