import { useState, useEffect } from 'react';
import ReactPaginate from 'react-paginate';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { getMethod, postMethodPayload, deleteMethod } from '../../services/request';
import { Modal, Button } from 'react-bootstrap';

const size = 10;

const AdminNamHoc = () => {
    const [items, setItems] = useState([]);
    const [pageCount, setPageCount] = useState(0);
    const [labelBtn, setLabelBtn] = useState("Thêm năm học");
    const [showModal, setShowModal] = useState(false);
    const [formData, setFormData] = useState({
        idnamhoc: '',
        ten: '',
        hocky: ''
    });
    const [url, setUrl] = useState('');

    useEffect(() => {
        const getNamHoc = async () => {
            const response = await getMethod(`/api/nam-hoc/all/find-all?&size=${size}&sort=id,desc&page=0`);
            const result = await response.json();
            setItems(result.content);
            setPageCount(result.totalPages);
            setUrl(`/api/nam-hoc/all/find-all?&size=${size}&sort=id,desc&page=`);
        };
        getNamHoc();
    }, []);

    const handlePageClick = async (data) => {
        const currentPage = data.selected;
        const response = await getMethod(url + currentPage);
        const result = await response.json();
        setItems(result.content);
        setPageCount(result.totalPages);
    };

    function clearData() {
        setFormData({
            idnamhoc: '',
            ten: '',
            hocky: ''
        });
        setLabelBtn("Thêm năm học");
    }

    function setData(namHoc) {
        setFormData({
            idnamhoc: namHoc.id,
            ten: namHoc.tenNamHoc,
            hocky: namHoc.hocKy
        });
        setLabelBtn("Cập nhật năm học");
        setShowModal(true); // Mở modal khi chỉnh sửa
    }

    async function handleAddNamHoc(event) {
        event.preventDefault();
        const payload = {
            id: formData.idnamhoc,
            tenNamHoc: formData.ten,
            hocKy: formData.hocky
        };

        const res = await postMethodPayload('/api/nam-hoc/admin/add-update', payload);
        const result = await res.json();
        if (res.status === 417) {
            toast.error(result.defaultMessage);
        }
        if (res.status < 300) {
            toast.success("Thành công!");
            reloadPage();
            handleClose(); // Đóng modal sau khi thêm hoặc cập nhật thành công
        }
    }

    async function deleteNamHoc(id) {
        const con = window.confirm("Bạn chắc chắn muốn xóa năm học này?");
        if (!con) return;

        const response = await deleteMethod(`/api/nam-hoc/admin/delete?id=${id}`);
        if (response.status < 300) {
            toast.success("Xóa thành công!");
            reloadPage();
        }
        if (response.status === 417) {
            const result = await response.json();
            toast.warning(result.defaultMessage);
        }
    }

    async function reloadPage() {
        const response = await getMethod(url + 0);
        const result = await response.json();
        setItems(result.content);
        setPageCount(result.totalPages);
    }

    const handleClose = () => {
        setShowModal(false);
        clearData();
    };

    return (
        <>
            <div className="headerpageadmin d-flex justify-content-between align-items-center p-3 bg-light border">
                <strong className="text-left"><i className='fa fa-users'></i> Quản Lý Năm Học</strong>
                <div className="search-wrapper d-flex align-items-center">
                    <button onClick={() => setShowModal(true)} className="btn btn-primary ms-2"><i className='fa fa-plus'></i></button>
                </div>
            </div>
            <div className="tablediv">
                <div className="headertable">
                    <span className="lbtable">Danh sách năm học</span>
                </div>
                <div className="divcontenttable">
                    <table id="example" className="table table-bordered">
                        <thead>
                            <tr>
                                <th>Tên năm học</th>
                                <th>Học kỳ</th>
                                <th>Chức năng</th>
                            </tr>
                        </thead>
                        <tbody>
                            {items.map((item) => {
                                return (
                                    <tr key={item.id}>
                                        <td>{item.tenNamHoc}</td>
                                        <td>{item.hocKy}</td>
                                        <td className="sticky-col">
                                            <button onClick={() => setData(item)} className="edit-btn"><i className='fa fa-edit'></i></button>
                                            <button onClick={() => deleteNamHoc(item.id)} className="delete-btn"><i className='fa fa-trash'></i></button>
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

            {/* Modal Form */}
            <Modal show={showModal} onHide={handleClose}>
                <Modal.Header closeButton>
                    <Modal.Title className="w-100 text-center">{labelBtn}</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <form onSubmit={handleAddNamHoc}>
                        <input name="idnamhoc" id="idnamhoc" type="hidden" value={formData.idnamhoc} />
                        <div className="mb-3">
                            <label htmlFor="ten" className="form-label">Tên năm học</label>
                            <input
                                type="text"
                                className="form-control"
                                id="ten"
                                value={formData.ten}
                                onChange={(e) => setFormData({ ...formData, ten: e.target.value })}
                            />
                        </div>

                        <div className="mb-3">
                            <label htmlFor="hocky" className="form-label">Học kỳ</label>
                            <input
                                type="text"
                                className="form-control"
                                id="hocky"
                                value={formData.hocky}
                                onChange={(e) => setFormData({ ...formData, hocky: e.target.value })}
                            />
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'center' }}>
                            <Button type="submit" className="btn btn-primary" style={{ width: '50%' }}>
                                {labelBtn}
                            </Button>
                        </div>
                    </form>
                </Modal.Body>
            </Modal>

        </>
    );
};

export default AdminNamHoc;
