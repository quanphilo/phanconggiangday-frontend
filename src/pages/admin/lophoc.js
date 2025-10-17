import { useState, useEffect } from 'react';
import ReactPaginate from 'react-paginate';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { getMethod, postMethodPayload, deleteMethod } from '../../services/request';
import { Modal, Button } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css'; // Import Bootstrap CSS
import { FaPlus, FaEdit, FaTrash } from 'react-icons/fa'; // Import các biểu tượng từ react-icons

const size = 10;

const AdminLopHoc = () => {
    const [items, setItems] = useState([]);
    const [nganh, setNganh] = useState([]);
    const [khoaHoc, setKhoaHoc] = useState([]);
    const [labelBtn, setLabelBtn] = useState("Thêm lớp học");
    const [pageCount, setPageCount] = useState(0);
    const [showModal, setShowModal] = useState(false);
    const [formData, setFormData] = useState({
        idlophoc: '',
        maLop: '',
        tenLop: '',
        soSinhVienHienTai: '',
        nganh: '',
        khoaHoc: ''
    });
    const [url, setUrl] = useState('');

    useEffect(() => {
        const getLop = async () => {
            try {
                const response = await getMethod(`/api/lophoc/all/findAll-page?size=${size}&page=0`);
                if (!response.ok) throw new Error('Failed to fetch lớp học');
                const result = await response.json();
                setItems(result.content);
                setPageCount(result.totalPages);
                setUrl(`/api/lophoc/all/findAll-page?size=${size}&page=`);
            } catch (error) {
                console.error(error);
                toast.error("Không thể tải dữ liệu lớp học.");
            }
        };

        const getNganh = async () => {
            try {
                const response = await getMethod('/api/nganh/all/find-all');
                if (!response.ok) throw new Error('Failed to fetch ngành');
                const result = await response.json();
                setNganh(result);
            } catch (error) {
                console.error(error);
                toast.error("Không thể tải dữ liệu ngành.");
            }
        };

        const getKhoaHoc = async () => {
            try {
                const response = await getMethod('/api/khoa-hoc/all/find-all-list');
                if (!response.ok) throw new Error('Failed to fetch khóa học');
                const result = await response.json();
                setKhoaHoc(result);
            } catch (error) {
                console.error(error);
                toast.error("Không thể tải dữ liệu khóa học.");
            }
        };

        getLop();
        getNganh();
        getKhoaHoc();
    }, []);

    const handlePageClick = async (data) => {
        const currentPage = data.selected;
        try {
            const response = await getMethod(`${url}${currentPage}`);
            if (!response.ok) throw new Error('Failed to fetch lớp học');
            const result = await response.json();
            setItems(result.content);
            setPageCount(result.totalPages);
        } catch (error) {
            console.error(error);
            toast.error("Không thể tải dữ liệu lớp học.");
        }
    };

    const clearData = () => {
        setFormData({
            idlophoc: '',
            maLop: '',
            tenLop: '',
            soSinhVienHienTai: '',
            nganh: '',
            khoaHoc: ''
        });

    };

    const setData = (item) => {
        setFormData({
            idlophoc: item.id,
            maLop: item.maLop,
            tenLop: item.tenLop,
            soSinhVienHienTai: item.soSinhVienHienTai,
            nganh: item.nganh.id,
            khoaHoc: item.khoaHoc.id
        });
        setLabelBtn("Cập nhật lớp học");
        setShowModal(true); // Mở modal khi cần chỉnh sửa
    };

    const handleAddLopHoc = async (event) => {
        event.preventDefault();
        const payload = {
            id: formData.idlophoc,
            maLop: formData.maLop,
            tenLop: formData.tenLop,
            soSinhVienHienTai: formData.soSinhVienHienTai,
            nganh: { id: formData.nganh },
            khoaHoc: { id: formData.khoaHoc }
        };

        try {
            const res = await postMethodPayload('/api/lophoc/admin/add', payload);
            const result = await res.json();
            if (res.status === 417) {
                toast.error(result.defaultMessage);
                return;
            }
            if (res.status < 300) {
                toast.success("Thêm/ cập nhật thành công!");
                reloadPage();
                handleClose(); // Đóng modal sau khi thêm thành công
            } else {
                toast.error("Thất bại! Vui lòng thử lại.");
            }
        } catch (error) {
            console.error(error);
            toast.error("Đã xảy ra lỗi. Vui lòng thử lại sau.");
        }
    };

    const deleteLopHoc = async (id) => {
        const con = window.confirm("Bạn chắc chắn muốn xóa lớp học này?");
        if (!con) return;

        try {
            const response = await deleteMethod(`/api/lophoc/admin/delete?id=${id}`);
            if (response.status < 300) {
                toast.success("Xóa thành công!");
                reloadPage();
            }
            if (response.status === 417) {
                const result = await response.json();
                toast.warning(result.defaultMessage);
            }
        } catch (error) {
            console.error(error);
            toast.error("Đã xảy ra lỗi. Vui lòng thử lại sau.");
        }
    };

    const reloadPage = async () => {
        try {
            const response = await getMethod(`/api/lophoc/all/findAll-page?size=${size}&page=0`);
            if (!response.ok) throw new Error('Failed to fetch lớp học');
            const result = await response.json();
            setItems(result.content);
            setPageCount(result.totalPages);
            setUrl(`/api/lophoc/all/findAll-page?size=${size}&page=`);
        } catch (error) {
            console.error(error);
            toast.error("Không thể tải lại dữ liệu lớp học.");
        }
    };

    const handleClose = () => {
        setShowModal(false);
        clearData();
    };

    return (
        <>
            <ToastContainer />
            <div className="headerpageadmin d-flex justify-content-between align-items-center p-3 bg-light border">
                <strong className="text-center"><i className='fa fa-users'></i> Quản Lý Lớp Học</strong>
                <button 
                    onClick={() => { 
                        console.log("Nút Thêm lớp học được nhấn"); 
                        clearData(); 
                        setShowModal(true); 
                    }} 
                    className="btn btn-primary ms-2"
                >
                    <FaPlus /> 
                </button>
            </div>

            <div className="tablediv">
                <div className="headertable">
                    <span className="lbtable">Danh sách lớp học</span>
                </div>
                <div className="divcontenttable">
                    <table className="table table-bordered">
                        <thead>
                            <tr>
                                <th>Mã lớp</th>
                                <th>Tên lớp</th>
                                <th>Số sinh viên hiện tại</th>
                                <th>Ngành</th>
                                <th>Khóa học</th>
                                <th>Chức năng</th>
                            </tr>
                        </thead>
                        <tbody>
                            {items.map(item => (
                                <tr key={item.id}>
                                    <td>{item.maLop}</td>
                                    <td>{item.tenLop}</td>
                                    <td>{item.soSinhVienHienTai}</td>
                                    <td>{item.nganh.tenNganh}</td>
                                    <td>{item.khoaHoc.tenKhoaHoc}</td>
                                    <td className="sticky-col">
                                        <button onClick={() => setData(item)} className="edit-btn btn btn-warning btn-sm me-2">
                                            <FaEdit />
                                        </button>
                                        <button onClick={() => deleteLopHoc(item.id)} className="delete-btn btn btn-danger btn-sm">
                                            <FaTrash />
                                        </button>
                                    </td>
                                </tr>
                            ))}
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

            {/* Modal Form */}
            <Modal show={showModal} onHide={handleClose} backdrop="static" keyboard={false}>
                <Modal.Header closeButton>
                    <Modal.Title className="w-100 text-center">{labelBtn}</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <form onSubmit={handleAddLopHoc} autoComplete="off">
                        <input name="idlophoc" type="hidden" value={formData.idlophoc} />

                        <div className="form-group mb-3">
                            <label className="lb-form">Mã lớp</label>
                            <input
                                name="maLop"
                                className="form-control"
                                value={formData.maLop}
                                onChange={(e) => setFormData({ ...formData, maLop: e.target.value })}
                                placeholder="Nhập mã lớp"
                                required
                            />
                        </div>

                        <div className="form-group mb-3">
                            <label className="lb-form">Tên lớp</label>
                            <input
                                name="tenLop"
                                className="form-control"
                                value={formData.tenLop}
                                onChange={(e) => setFormData({ ...formData, tenLop: e.target.value })}
                                placeholder="Nhập tên lớp"
                                required
                            />
                        </div>

                        <div className="form-group mb-3">
                            <label className="lb-form">Số sinh viên hiện tại</label>
                            <input
                                name="soSinhVienHienTai"
                                type="number"
                                className="form-control"
                                value={formData.soSinhVienHienTai}
                                onChange={(e) => setFormData({ ...formData, soSinhVienHienTai: e.target.value })}
                                placeholder="Nhập số sinh viên"
                                required
                            />
                        </div>

                        <div className="form-group mb-3">
                            <label className="lb-form">Ngành</label>
                            <select
                                name="nganh"
                                className="form-control"
                                value={formData.nganh}
                                onChange={(e) => setFormData({ ...formData, nganh: e.target.value })}
                                required
                            >
                                <option value="">Chọn ngành</option>
                                {nganh.map(ng => (
                                    <option key={ng.id} value={ng.id}>{ng.tenNganh}</option>
                                ))}
                            </select>
                        </div>

                        <div className="form-group mb-4">
                            <label className="lb-form">Khóa học</label>
                            <select
                                name="khoaHoc"
                                className="form-control"
                                value={formData.khoaHoc}
                                onChange={(e) => setFormData({ ...formData, khoaHoc: e.target.value })}
                                required
                            >
                                <option value="">Chọn khóa học</option>
                                {khoaHoc.map(kh => (
                                    <option key={kh.id} value={kh.id}>{kh.tenKhoaHoc}</option>
                                ))}
                            </select>
                        </div>

                        <div className="d-flex justify-content-center">
                            <Button type="submit" variant="primary" className="w-50">
                                {labelBtn}
                            </Button>
                        </div>
                    </form>
                </Modal.Body>
            </Modal>
        </>
    );
};

export default AdminLopHoc;
