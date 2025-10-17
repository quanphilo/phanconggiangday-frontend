import { useState, useEffect } from 'react';
import ReactPaginate from 'react-paginate';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { getMethod, postMethodPayload, deleteMethod } from '../../services/request';
import { Modal, Button } from 'react-bootstrap';

var size = 10;
var url = '';

const AdminKhoaHoc = () => {
    const [items, setItems] = useState([]);
    const [pageCount, setPageCount] = useState(0);
    const [labelBtn, setLabelBtn] = useState("Thêm khóa học");
    const [type, setType] = useState("save");
    const [showModal, setShowModal] = useState(false); // Dùng để quản lý trạng thái modal
    const [formData, setFormData] = useState({ idkh: '', tenkh: '', ketthuc: false });

    useEffect(() => {
        const getKhoaHoc = async () => {
            var response = await getMethod('/api/khoa-hoc/all/find-all?&size=' + size + '&sort=maKhoaHoc,desc&page=' + 0);
            var result = await response.json();
            setItems(result.content);
            setPageCount(result.totalPages);
            url = '/api/khoa-hoc/all/find-all?&size=' + size + '&sort=maKhoaHoc,desc&page=';
        };
        getKhoaHoc();
    }, []);

    const handlePageClick = async (data) => {
        var currentPage = data.selected;
        var response = await getMethod(url + currentPage);
        var result = await response.json();
        setItems(result.content);
        setPageCount(result.totalPages);
    };

    function clearData() {
        setFormData({ idkh: '', tenkh: '', ketthuc: false });
        setLabelBtn("Thêm khóa học");
    }

    function setData(khoahoc) {
        setFormData({
            idkh: khoahoc.id,
            tenkh: khoahoc.tenKhoaHoc,
            ketthuc: khoahoc.trangThaiKhoaHoc === "DA_KET_THUC"
        });
        setLabelBtn("Cập nhật khóa học");
        setShowModal(true); // Hiển thị modal khi cần chỉnh sửa
    }

    async function handleAddKhoaHoc(event) {
        event.preventDefault();
        const payload = {
            id: formData.idkh,
            tenKhoaHoc: formData.tenkh,
            trangThaiKhoaHoc: formData.ketthuc ? 'DA_KET_THUC' : 'DANG_HOC',
        };
        const urls = '/api/khoa-hoc/admin/add';
        const res = await postMethodPayload(urls, payload);
        const result = await res.json();

        if (res.status === 417) {
            toast.error(result.defaultMessage);
        } else if (res.status < 300) {
            toast.success("Thêm thành công!");
            const response = await getMethod(url + 0);
            const updatedResult = await response.json();
            setItems(updatedResult.content);
            setPageCount(updatedResult.totalPages);
            handleClose(); // Đóng modal sau khi thêm thành công
        }
    }

    async function deleteKhoaHoc(makh) {
        const con = window.confirm("Bạn chắc chắn muốn xóa khóa học " + makh + "?");
        if (con === false) {
            return;
        }
        var response = await deleteMethod('/api/khoa-hoc/admin/delete?maKh=' + makh);
        if (response.status < 300) {
            toast.success("Xóa thành công!");
            const response = await getMethod(url + 0);
            const result = await response.json();
            setItems(result.content);
            setPageCount(result.totalPages);
        }
        if (response.status === 417) {
            var result = await response.json();
            toast.warning(result.defaultMessage);
        }
    }

    // Hàm đóng modal
    const handleClose = () => {
        setShowModal(false);
        clearData(); // Xóa dữ liệu khi đóng modal
    };

    return (
        <>
            <div className="headerpageadmin d-flex justify-content-between align-items-center p-3 bg-light border">
                <strong className="text-left"><i className='fa fa-users'></i> Quản Lý Khóa Học</strong>
                <div className="search-wrapper d-flex align-items-center">
                    <button onClick={() => { clearData(); setShowModal(true); }} className="btn btn-primary ms-2"><i className='fa fa-plus'></i></button>
                </div>
            </div>
            <div className="tablediv">
                <div className="headertable">
                    <span className="lbtable">Danh sách khóa học</span>
                </div>
                <div className="divcontenttable">
                    <table id="example" className="table table-bordered">
                        <thead>
                            <tr>
                                <th>Tên khóa học</th>
                                <th>Trạng thái</th>
                                <th>Chức năng</th>
                            </tr>
                        </thead>
                        <tbody>
                            {items.map((item) => {
                                return (
                                    <tr key={item.id}>
                                        <td>{item.tenKhoaHoc}</td>
                                        <td>{item.trangThaiKhoaHoc}</td>
                                        <td className="sticky-col">
                                            <a href='#' onClick={() => setData(item)} className="edit-btn"><i className='fa fa-edit'></i></a>
                                            <button onClick={() => deleteKhoaHoc(item.id)} className="delete-btn"><i className='fa fa-trash'></i></button>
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

            {/* Modal Thêm/Kiểm tra khóa học */}
            <Modal show={showModal} onHide={handleClose}>
                <Modal.Header closeButton>
                    <Modal.Title className="w-100 text-center">{labelBtn}</Modal.Title> {/* Căn giữa tiêu đề */}
                </Modal.Header>
                <Modal.Body>
                    <form onSubmit={handleAddKhoaHoc}>
                        <input
                            name="idkh"
                            id="idkh"
                            type="hidden"
                            value={formData.idkh}
                        />
                        <label className="lb-form">Tên khóa học</label>
                        <input
                            name="tenkh"
                            id="tenkh"
                            className="form-control"
                            style={{ marginBottom: '20px' }}
                            value={formData.tenkh}
                            onChange={(e) => setFormData({ ...formData, tenkh: e.target.value })}
                        />
                        
                        <label className="checkbox-custom">
                            Kết thúc
                            <input
                                name="ketthuc"
                                type="checkbox"
                                id="ketthuc"
                                checked={formData.ketthuc}
                                onChange={(e) => setFormData({ ...formData, ketthuc: e.target.checked })}
                            />
                            <span className="checkmark-checkbox"></span>
                        </label>
                        
                        <Button type="submit" variant="primary" style={{ width: '100%', marginTop: '15px' }}>
                            {labelBtn}
                        </Button>
                    </form>
                </Modal.Body>
            </Modal>
        </>
    );
};

export default AdminKhoaHoc;
