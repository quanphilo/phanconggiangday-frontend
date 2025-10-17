// src/pages/admin/AdminGiangVien.js
import { useState, useEffect } from 'react';
import ReactPaginate from 'react-paginate';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Swal from 'sweetalert2';
import { getMethod, postMethodPayload, deleteMethod } from '../../services/request';
// Loại bỏ import jQuery nếu không sử dụng
// import $ from 'jquery'; 

const AdminGiangVien = () => {
    const [items, setItems] = useState([]);
    const [pageCount, setPageCount] = useState(0);
    const size = 10;
    let url = '';

    useEffect(() => {
        const getGiangVien = async () => {
            try {
                const response = await getMethod(`/api/giang-vien/all/find-all?&size=${size}&sort=maCB,desc&page=0`);
                if (!response.ok) throw new Error('Failed to fetch giảng viên');
                const result = await response.json();
                setItems(result.content);
                setPageCount(result.totalPages);
                url = `/api/giang-vien/all/find-all?&size=${size}&sort=maCB,desc&page=`;
            } catch (error) {
                console.error(error);
                toast.error("Không thể tải dữ liệu giảng viên.");
            }
        };
        getGiangVien();
    }, []);

    const handlePageClick = async (data) => {
        const currentPage = data.selected;
        try {
            const response = await getMethod(url + currentPage);
            if (!response.ok) throw new Error('Failed to fetch giảng viên');
            const result = await response.json();
            setItems(result.content);
            setPageCount(result.totalPages);
        } catch (error) {
            console.error(error);
            toast.error("Không thể tải dữ liệu giảng viên.");
        }
    };

    const searchGiangVien = async () => {
        const search = document.getElementById("search").value;
        try {
            const response = await getMethod(`/api/giang-vien/all/find-all?&size=${size}&sort=maCB,desc&search=${search}&page=0`);
            if (!response.ok) throw new Error('Failed to search giảng viên');
            const result = await response.json();
            setItems(result.content);
            setPageCount(result.totalPages);
            url = `/api/giang-vien/all/find-all?&size=${size}&sort=maCB,desc&search=${search}&page=`;
        } catch (error) {
            console.error(error);
            toast.error("Không thể tìm kiếm giảng viên.");
        }
    };

    const deleteGiangVien = async (id) => {
        const confirmed = window.confirm("Bạn chắc chắn muốn xóa giảng viên này?");
        if (!confirmed) return;

        try {
            const response = await deleteMethod(`/api/giang-vien/admin/delete?id=${id}`);
            if (response.status < 300) {
                toast.success("Xóa thành công!");
                const fetchResponse = await getMethod(url + '0');
                if (!fetchResponse.ok) throw new Error('Failed to fetch giảng viên after delete');
                const result = await fetchResponse.json();
                setItems(result.content);
                setPageCount(result.totalPages);
            } else if (response.status === 417) {
                const result = await response.json();
                toast.warning(result.defaultMessage);
            } else {
                toast.error("Xóa giảng viên thất bại!");
            }
        } catch (error) {
            console.error(error);
            toast.error("Đã xảy ra lỗi khi xóa giảng viên.");
        }
    };

    return (
        <>
            <ToastContainer />
            <div className="headerpageadmin d-flex justify-content-between align-items-center p-3 bg-light border">
                <strong className="text-left"><i className='fa fa-users'></i> Quản Lý Giảng Viên</strong>
                <div className="search-wrapper d-flex align-items-center">
                    <div className='d-flex divngayadmin'>
                        <input onKeyUp={searchGiangVien} id='search' className='form-control' placeholder='Tìm kiếm giảng viên' />
                    </div>
                    <a href='add-giang-vien' className="btn btn-primary ms-2">
                        <i className='fa fa-plus'></i>
                    </a>
                </div>
            </div>
            <div className="tablediv">
                <div className="headertable">
                    <span className="lbtable">Danh sách giảng viên</span>
                </div>
                <div className="divcontenttable">
                    <table id="example" className="table table-bordered">
                        <thead>
                            <tr>
                                <th>Mã giảng viên</th>
                                <th>Tên giảng viên</th>
                                <th>Ngày sinh</th>
                                <th>Bộ môn</th>
                                <th>Học vị</th>
                                <th>Chức danh</th>
                                <th>Đơn vị công tác</th>
                                <th>Số điện thoại</th>
                                <th>Loại hợp đồng</th>
                                <th>Loại tài khoản</th>
                                <th>Chức năng</th>
                            </tr>
                        </thead>
                        <tbody>
                            {items.map((item) => {
                                // Kiểm tra xem loại tài khoản có phải "trưởng bộ môn" hay không
                                const isHeadDepartment = item.user?.authorities.description.toLowerCase() === 'trưởng bộ môn';

                                return (
                                    <tr key={item.id} className={isHeadDepartment ? 'fw-bold text-dark bg-light' : ''}>
                                        <td>
                                            <strong>{item.maCB}</strong><br />
                                            {item.user?.email}
                                        </td>
                                        <td>{item.tenGV}</td>
                                        <td>{item.ngaySinh}</td>
                                        <td>{item.boMon?.tenBoMon}</td>
                                        <td>{item.hocVi}</td>
                                        <td>{item.chucDanh}</td>
                                        <td>{item.donViCongTac}</td>
                                        <td>{item.dienThoai}</td>
                                        <td>{item.dangHopDong}</td>
                                        <td className={isHeadDepartment ? 'fw-bold text-dark' : ''}>
                                            {item.user?.authorities.description}
                                        </td>
                                        <td className="sticky-col">
                                            <a href={`add-giang-vien?id=${item.id}`} className="edit-btn btn btn-warning btn-sm me-2">
                                                <i className='fa fa-edit'></i>
                                            </a>
                                            <button onClick={() => deleteGiangVien(item.id)} className="delete-btn btn btn-danger btn-sm">
                                                <i className='fa fa-trash'></i>
                                            </button>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>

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
                </div>
            </div>
        </>
    );
};

export default AdminGiangVien;
