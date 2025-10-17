import { useState, useEffect } from 'react'
import ReactPaginate from 'react-paginate';
import {toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import $ from 'jquery'; 
import Swal from 'sweetalert2'
import {getMethod,postMethodPayload, deleteMethod} from '../../services/request';
import Select from 'react-select';

async function saveHocPhan(event) {
    event.preventDefault();
    var uls = new URL(document.URL)
    var id = uls.searchParams.get("id");
    var payload = {
        "id": id,
        "maHP": event.target.elements.maHP.value,
        "tenHP": event.target.elements.tenHP.value,
        "soTinChi": event.target.elements.soTinChi.value,
        "soTietLyThuyet": event.target.elements.soTietLyThuyet.value,
        "soTietThucHanh": event.target.elements.soTietThucHanh.value,
        "tongSoTiet": event.target.elements.tongSoTiet.value,
        "heSo": event.target.elements.heSo.value,
        "boMon": {
            id:event.target.elements.bomon.value
        },
    }
    var url = '/api/hoc-phan/admin/add'
    if(id != null){
        url = '/api/hoc-phan/admin/update'
    }
    const response = await postMethodPayload(url, payload)
    if (response.status < 300) {
        Swal.fire({
            title: "Thông báo",
            text: "Thêm/cập nhật thành công!",
            preConfirm: () => {
                window.location.href = 'hoc-phan'
            }
        });
    } 
    else {
        if (response.status == 417) {
            var result = await response.json()
            toast.warning(result.defaultMessage);
        }
        else{
             toast.error("Thêm/ sửa học phần thất bại");
        }
    }
}

const AdminAddHocPhan = ()=>{
    const [hocphan, setHocPhan] = useState(null);
    const [boMon, setBoMon] = useState([]);
    const [selectedBoMon, setSelectedBoMon] = useState(null);

    useEffect(()=>{
        const getHocPhan = async() =>{
            var uls = new URL(document.URL)
            var id = uls.searchParams.get("id");
            if(id != null){
                var response = await getMethod('/api/hoc-phan/all/find-by-id?id='+id)
                var result = await response.json();
                setHocPhan(result)
                setSelectedBoMon(result.boMon)
            }
        };
        getHocPhan();
        const getBoMon = async() =>{
            var response = await getMethod('/api/bomon/all/find-all')
            var result = await response.json();
            setBoMon(result)
        };
        getBoMon();
    }, []);

    
    return (
        <>
        <div className="col-sm-12 header-sps">
            <div className="title-add-admin" style={{ textAlign: 'center' }}>
                <h4>Thêm/ cập nhật học phần</h4>
            </div>
        </div>
        <div className="col-sm-12" style={{ display: 'flex', justifyContent: 'center' }}>
            {/* Căn giữa form và thêm một số giới hạn kích thước */}
            <div className="form-add" style={{ width: '100%', maxWidth: '1200px' }}>
                <form onSubmit={saveHocPhan} className="row" method="post">
                    {/* Cột đầu tiên */}
                    <div className="col-md-5 col-sm-12 col-12" style={{ margin: '0 auto' }}>
                        <label className="lb-form" style={{ display: 'block', textAlign: 'left', marginBottom: '5px' }}>Mã học phần</label>
                        <input
                            defaultValue={hocphan?.maHP}
                            name="maHP"
                            type="text"
                            className="form-control"
                            style={{ width: '100%', marginBottom: '10px', padding: '5px' }}
                        />
                        <label className="lb-form" style={{ display: 'block', textAlign: 'left', marginBottom: '5px' }}>Tên học phần</label>
                        <input
                            defaultValue={hocphan?.tenHP}
                            name="tenHP"
                            type="text"
                            className="form-control"
                            style={{ width: '100%', marginBottom: '10px', padding: '5px' }}
                        />
                        <label className="lb-form" style={{ display: 'block', textAlign: 'left', marginBottom: '5px' }}>Số tín chỉ</label>
                        <input
                            defaultValue={hocphan?.soTinChi}
                            name="soTinChi"
                            type="text"
                            className="form-control"
                            style={{ width: '100%', marginBottom: '10px', padding: '5px' }}
                        />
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
                    </div>

                    {/* Cột thứ hai */}
                    <div className="col-md-5 col-sm-12 col-12" style={{ margin: '0 auto' }}>
                        <label className="lb-form" style={{ display: 'block', textAlign: 'left', marginBottom: '5px' }}>Số tiết lý thuyết</label>
                        <input
                            defaultValue={hocphan?.soTietLyThuyet}
                            name="soTietLyThuyet"
                            type="text"
                            className="form-control"
                            style={{ width: '100%', marginBottom: '10px', padding: '5px' }}
                        />
                        <label className="lb-form" style={{ display: 'block', textAlign: 'left', marginBottom: '5px' }}>Số tiết thực hành</label>
                        <input
                            defaultValue={hocphan?.soTietThucHanh}
                            name="soTietThucHanh"
                            type="text"
                            className="form-control"
                            style={{ width: '100%', marginBottom: '10px', padding: '5px' }}
                        />
                        <label className="lb-form" style={{ display: 'block', textAlign: 'left', marginBottom: '5px' }}>Tổng số tiết</label>
                        <input
                            defaultValue={hocphan?.tongSoTiet}
                            name="tongSoTiet"
                            type="text"
                            className="form-control"
                            style={{ width: '100%', marginBottom: '10px', padding: '5px' }}
                        />
                        <label className="lb-form" style={{ display: 'block', textAlign: 'left', marginBottom: '5px' }}>Hệ số</label>
                        <input
                            defaultValue={hocphan?.heSo}
                            name="heSo"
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

export default AdminAddHocPhan;