import React, { useEffect, useState } from 'react'
import axios  from 'axios';
import { useNavigate, useParams } from "react-router-dom";

export default function NpmUserEdit() {
    const navigate = useNavigate();
    const npm_api = "https://68d33fcdcc7017eec5465b8d.mockapi.io/K22cntt1_NguyenPhiManh_2210900040/users/";

    const { id } = useParams(); 
    
    const [form, setForm] = useState({
        fullname: "",
        username: "",
        password: "",
        status: "",
    });

    useEffect(()=>{
         axios
      .get(npm_api+`${id}`)
      .then((res) => {
        // Ở thực tế, API backend của bạn sẽ trả về đủ dữ liệu
        setForm({
          fullname: res.data.fullname || "",
          username: res.data.username || "",
          password: res.data.password || "",
          status: res.data.status || 0,
        });
      })
      .catch((err) => {
        console.error("Lỗi khi load user:", err);
      });
    },[id])

    const handleChange = (e)=>{
         setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    }

    const handleSubmit = (e)=>{
        e.preventDefault();

        axios
        .put(npm_api + `${id}`, form)
        .then((res) => {
            alert("Cập nhật user thành công!");
            console.log("User vừa thêm:", res.data);
            navigate("/users"); 
        })
        .catch((err) => {
            console.error("Lỗi khi thêm user:", err);
        });
    }
    
  return (
    <div>
        <h2>Sửa mới user</h2>
        <form onSubmit={handleSubmit}>
            <div>
                Fullname:
                <input
                name="fullname"
                value={form.fullname}
                onChange={handleChange}
                />
            </div>
            <div>
                UserName:
                <input
                name="username"
                value={form.username}
                onChange={handleChange}
                />
            </div>
            <div>
                Password:
                <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                />
            </div>
            <div>
                Status:
                <input
                name="status"
                value={form.status}
                onChange={handleChange}
                />
            </div>
            <button type="submit">Cập nhật User</button>
            </form>
    </div>
  )
}