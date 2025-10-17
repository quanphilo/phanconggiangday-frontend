// src/pages/admin/HomeAdmin.js
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom'; // Import useNavigate
import ReactPaginate from 'react-paginate';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { getMethod, deleteMethod } from '../../services/request';
import { FaPlus, FaEdit, FaTrash } from 'react-icons/fa'; // Import các biểu tượng từ react-icons

const HomeAdmin = () => {
    const navigate = useNavigate(); // Khởi tạo navigate

    const [items, setItems] = useState([]);
    const [pageCount, setPageCount] = useState(0);

    const token = localStorage.getItem("token");
    const size = 12;

    useEffect(() => {
        if (!token && window.location.pathname !== '/login') {
            window.location.replace('/login');
        }
    }, [token]);

    const buildUrl = (page = 0, search = '') => {
        let requestUrl = `/api/bai-viet/public/findAll-page?size=${size}&sort=id,desc&page=${page}`;
        if (search) {
            requestUrl += `&search=${search}`;
        }
        return requestUrl;
    };

    useEffect(() => {
        const getBaiViet = async () => {
            if (!token) return;
            const response = await getMethod(buildUrl(0));
            const result = await response.json();
            setItems(result.content);
            setPageCount(result.totalPages);
        };
        getBaiViet();
    }, [token]);

    const handlePageClick = async (data) => {
        const currentPage = data.selected;
        const response = await getMethod(buildUrl(currentPage));
        const result = await response.json();
        setItems(result.content);
        setPageCount(result.totalPages);
    };

    const debounce = (func, delay) => {
        let timeout;
        return function (...args) {
            clearTimeout(timeout);
            timeout = setTimeout(() => func.apply(this, args), delay);
        };
    };

    const searchBv = debounce(async () => {
        const search = document.getElementById("search").value;
        const response = await getMethod(buildUrl(0, search));
        const result = await response.json();
        setItems(result.content);
        setPageCount(result.totalPages);
    }, 500);

    const deletePost = async (id) => {
        const confirmed = window.confirm("Bạn có chắc chắn muốn xóa bài viết này?");
        if (confirmed) {
            const response = await deleteMethod(`/api/bai-viet/admin/delete?id=${id}`);
            if (response.ok) {
                setItems(items.filter(item => item.id !== id));
                toast.success("Xóa bài viết thành công!");
            } else {
                toast.error("Xóa bài viết thất bại!");
            }
        }
    };

    // Sử dụng navigate để điều hướng
    const editPost = (id) => {
        navigate(`/admin/edit-bai-viet?id=${id}`);
    };

    const viewPost = (id) => {
        navigate(`/admin/chi-tiet-tin-tuc?id=${id}`);
    };

    return (
        <>
            <ToastContainer />
            <div className="headerpageadmin d-flex justify-content-between align-items-center p-3 bg-light border">
                <strong className="text-left"><i className='fa fa-users'></i> Danh Sách Thông Báo</strong>
                <div className="search-wrapper d-flex align-items-center">
                    <div className="d-flex divngayadmin">
                        <input onKeyUp={searchBv} id="search" className="form-control" placeholder="Tìm kiếm bài viết" />
                    </div>
                    <button 
                        onClick={() => navigate('/admin/add-bai-viet')} 
                        className="btn btn-primary ms-2"
                    >
                        <FaPlus />
                    </button>
                </div>
            </div>

            {/* Hiển thị danh sách bài viết */}
            {items.length === 0 ? (
                <div className="text-center w-100">Không có bài viết nào</div>
            ) : (
                <div className="row dsbaiviet">
                    {items.map((item) => (
                        <div className="col-sm-4" key={item.id}>
                            <div className="row singlebv">
                                <div className="col-sm-5">
                                    <img src={item.anh} className="imgblogindex" alt="Bài viết" />
                                </div>
                                <div className="col-sm-7">
                                    <span 
                                        className="tieudebv" 
                                        onClick={() => viewPost(item.id)}
                                        style={{
                                            cursor: 'pointer',
                                            transition: 'color 0.3s ease',
                                        }}
                                        onMouseEnter={(e) => e.target.style.color = '#007bff'}
                                        onMouseLeave={(e) => e.target.style.color = 'initial'}
                                    >
                                        {item.tieuDe}
                                    </span>
                                    <span className="motabv">{item.moTa}</span>
                                    <span className="ngaytaobv"><i className="fa fa-calendar"></i> {item.ngayTao}</span>
                                    {/* Thêm nút Sửa và Xóa */}
                                    <div className="mt-2">
                                        <button 
                                            className="btn btn-warning btn-sm" 
                                            onClick={() => editPost(item.id)} 
                                            style={{ 
                                                cursor: 'pointer', 
                                                transition: 'background-color 0.3s ease, transform 0.2s ease' 
                                            }}
                                            onMouseEnter={(e) => e.target.style.backgroundColor = '#f0ad4e'}
                                            onMouseLeave={(e) => e.target.style.backgroundColor = '#ffc107'}
                                        >
                                            <FaEdit /> Sửa
                                        </button>
                                        <button 
                                            className="btn btn-danger btn-sm ms-2" 
                                            onClick={() => deletePost(item.id)} 
                                            style={{ 
                                                cursor: 'pointer', 
                                                transition: 'background-color 0.3s ease, transform 0.2s ease' 
                                            }}
                                            onMouseEnter={(e) => e.target.style.backgroundColor = '#d9534f'}
                                            onMouseLeave={(e) => e.target.style.backgroundColor = '#dc3545'}
                                        >
                                            <FaTrash /> Xóa
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            <ReactPaginate
                        marginPagesDisplayed={2}
                        pageCount={pageCount}
                        onPageChange={handlePageClick}
                        containerClassName="pagination justify-content-center"
                        pageClassName="page-item"
                        pageLinkClassName="page-link"
                        previousClassName="page-item"
                        previousLinkClassName="page-link"
                        nextClassName="page-item"
                        nextLinkClassName="page-link"
                        breakClassName="page-item"
                        breakLinkClassName="page-link"
                        previousLabel="Trang trước"
                        nextLabel="Trang sau"
                        activeClassName="active"
                    />
        </>
    );
};

export default HomeAdmin;
