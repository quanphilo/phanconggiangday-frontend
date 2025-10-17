import { useState, useEffect } from 'react';
import ReactPaginate from 'react-paginate';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import $ from 'jquery'; 
import Swal from 'sweetalert2';
import { getMethod, postMethodPayload, deleteMethod } from '../../services/request';
import Select from 'react-select';

async function saveGiangVien(event) {
    event.preventDefault();
    var uls = new URL(document.URL);
    var id = uls.searchParams.get("id");
    var payload = {
        "id": id,
        "maCB": event.target.elements.maCB.value,
        "tenGV": event.target.elements.tenGV.value,
        "ngaySinh": event.target.elements.ngaySinh.value,
        "hocVi": event.target.elements.hocVi.value,
        "chucDanh": event.target.elements.chucDanh.value,
        "donViCongTac": event.target.elements.donViCongTac.value,
        "dienThoai": event.target.elements.dienThoai.value,
        "dangHopDong": event.target.elements.dangHopDong.value,
        "user": {
            "id": event.target.elements.user.value
        },
        "boMon": {
            id: event.target.elements.bomon.value
        },
    };
    
    var url = '/api/giang-vien/admin/add';
    if (id != null) {
        url = '/api/giang-vien/admin/update';
    }
    const response = await postMethodPayload(url, payload);
    if (response.status < 300) {
        Swal.fire({
            title: "Thông báo",
            text: "Thêm/cập nhật thành công!",
            preConfirm: () => {
                window.location.href = 'giang-vien';
            }
        });
    } else {
        if (response.status == 417) {
            var result = await response.json();
            toast.warning(result.defaultMessage);
        } else {
            toast.error("Thêm/ sửa giảng viên thất bại");
        }
    }
}

const AdminAddGiangVien = () => {
    const [item, setItem] = useState(null);
    const [user, setUser] = useState([]);
    const [selectUser, setSelectUser] = useState(null);
    const [boMon, setBoMon] = useState([]);
    const [selectedBoMon, setSelectedBoMon] = useState(null);

    useEffect(() => {
        const getGiangVien = async () => {
            var uls = new URL(document.URL);
            var id = uls.searchParams.get("id");
            if (id != null) {
                var response = await getMethod('/api/giang-vien/all/find-by-id?id=' + id);
                var result = await response.json();
                setItem(result);
                setSelectUser(result.user);
                setSelectedBoMon(result.boMon);
            }
        };
        getGiangVien();
        
        const getUser = async () => {
            var response = await getMethod('/api/user/admin/user-teacher');
            var result = await response.json();
            setUser(result);
        };
        getUser();
        
        const getBoMon = async () => {
            var response = await getMethod('/api/bomon/all/find-all');
            var result = await response.json();
            setBoMon(result);
        };
        getBoMon();
    }, []);

    const setUs = (option) => {
        setSelectUser(option);
    }

    return (
        <>
            <div className="col-sm-12 header-sps">
                <div className="title-add-admin" style={{ textAlign: 'center' }}>
                    <h4>Thêm/ cập nhật giảng viên</h4>
                </div>
            </div>

            <div className="col-sm-12" style={{ display: 'flex', justifyContent: 'center' }}>
                {/* Căn giữa form và thêm một số giới hạn kích thước */}
                <div className="form-add" style={{ width: '100%', maxWidth: '1200px' }}>
                    <form onSubmit={saveGiangVien} className="row" method="post">
                        {/* Cột đầu tiên */}
                        <div className="col-md-5 col-sm-12 col-12" style={{ margin: '0 auto' }}>
                            <label className="lb-form" style={{ display: 'block', textAlign: 'left', marginBottom: '5px' }}>Mã giảng viên</label>
                            <input
                                defaultValue={item?.maCB}
                                name="maCB"
                                type="text"
                                className="form-control"
                                style={{ width: '100%', marginBottom: '10px', padding: '5px' }}
                            />
                            <label className="lb-form" style={{ display: 'block', textAlign: 'left', marginBottom: '5px' }}>Tên giảng viên</label>
                            <input
                                defaultValue={item?.tenGV}
                                name="tenGV"
                                type="text"
                                className="form-control"
                                style={{ width: '100%', marginBottom: '10px', padding: '5px' }}
                            />
                            <label className="lb-form" style={{ display: 'block', textAlign: 'left', marginBottom: '5px' }}>Ngày sinh</label>
                            <input
                                defaultValue={item?.ngaySinh}
                                name="ngaySinh"
                                type="date"
                                className="form-control"
                                style={{ width: '100%', marginBottom: '10px', padding: '5px' }}
                            />
                            <label className="lb-form" style={{ display: 'block', textAlign: 'left', marginBottom: '5px' }}>Dạng hợp đồng</label>
                            <select
                                defaultValue={item?.dangHopDong}
                                name="dangHopDong"
                                className="form-control"
                                style={{ width: '100%', marginBottom: '10px', padding: '5px' }}
                            >
                                <option value='Cơ hữu'>Cơ hữu</option>
                                <option value='Mời giảng'>Mời giảng</option>
                                <option value='Thỉnh giảng'>Thỉnh giảng</option>
                            </select>
                            <label className="lb-form" style={{ display: 'block', textAlign: 'left', marginBottom: '5px' }}>Chọn tài khoản</label>
                            <Select
                                className="select-container"
                                onChange={setUs}
                                options={user}
                                value={selectUser}
                                getOptionLabel={(option) => option.email + " - Quyền: " + option.authorities.description}
                                getOptionValue={(option) => option.id}
                                closeMenuOnSelect={false}
                                name="user"
                                placeholder="Chọn tài khoản"
                                style={{ width: '100%', marginBottom: '10px' }}
                            />
                        </div>

                        {/* Cột thứ hai */}
                        <div className="col-md-5 col-sm-12 col-12" style={{ margin: '0 auto' }}>
                            <label className="lb-form" style={{ display: 'block', textAlign: 'left', marginBottom: '5px' }}>Bộ môn</label>
                            <Select
                                className="select-container"
                                onChange={setSelectedBoMon}
                                options={boMon}
                                value={selectedBoMon}
                                getOptionLabel={(option) => option.tenBoMon}
                                getOptionValue={(option) => option.id}
                                closeMenuOnSelect={false}
                                name="bomon"
                                placeholder="Chọn bộ môn"
                                style={{ width: '100%', marginBottom: '10px' }}
                            />
                            <label className="lb-form" style={{ display: 'block', textAlign: 'left', marginBottom: '5px' }}>Học vị</label>
                            <input
                                defaultValue={item?.hocVi}
                                name="hocVi"
                                type="text"
                                className="form-control"
                                style={{ width: '100%', marginBottom: '10px', padding: '5px' }}
                            />
                            <label className="lb-form" style={{ display: 'block', textAlign: 'left', marginBottom: '5px' }}>Chức danh</label>
                            <input
                                defaultValue={item?.chucDanh}
                                name="chucDanh"
                                type="text"
                                className="form-control"
                                style={{ width: '100%', marginBottom: '10px', padding: '5px' }}
                            />
                            <label className="lb-form" style={{ display: 'block', textAlign: 'left', marginBottom: '5px' }}>Đơn vị công tác</label>
                            <input
                                defaultValue={item?.donViCongTac}
                                name="donViCongTac"
                                type="text"
                                className="form-control"
                                style={{ width: '100%', marginBottom: '10px', padding: '5px' }}
                            />
                            <label className="lb-form" style={{ display: 'block', textAlign: 'left', marginBottom: '5px' }}>Điện thoại</label>
                            <input
                                defaultValue={item?.dienThoai}
                                name="dienThoai"
                                type="text"
                                className="form-control"
                                style={{ width: '100%', marginBottom: '10px', padding: '5px' }}
                            />
                            <br />
                            <br />
                            <div style={{ display: 'flex', justifyContent: 'center', position: 'relative' }}>
                                <button
                                    className="btn btn-primary"
                                    style={{ width: '80%', position: 'absolute', right: '72%' }}>
                                          Thêm/ Cập nhật
                                </button>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
}

export default AdminAddGiangVien;
