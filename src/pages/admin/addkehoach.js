import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Swal from 'sweetalert2';
import Select from 'react-select';
import { getMethod, postMethodPayload } from '../../services/request';

const AdminAddKeHoach = () => {
    const [khoahoc, setKhoaHoc] = useState([]);
    const [namHoc, setnamHoc] = useState([]);
    const [hocKy, setHocKy] = useState([]);

    useEffect(() => {
        const getSelect = async () => {
            var response = await getMethod('/api/khoa-hoc/all/khoa-hoc-chua-ket-thuc');
            var result = await response.json();
            setKhoaHoc(result);
            var responseNamHoc = await getMethod('/api/nam-hoc/all/find-all-list');
            var resultNamHoc = await responseNamHoc.json();
            setnamHoc(resultNamHoc);
            var responseHocKy = await getMethod('/api/hocky/all/find-all');
            var resultHocKy = await responseHocKy.json();
            setHocKy(resultHocKy);
        };
        getSelect();
    }, []);

    async function saveKeHoach(event) {
        event.preventDefault();
        var payload = {
            "namHocId": event.target.elements.namHoc.value,
            "khoaHocId": event.target.elements.khoaHoc.value,
            "hocKyId": event.target.elements.hocKy.value,
        };

        const response = await postMethodPayload('/api/ke-hoach-mo-mon/admin/add', payload);
        if (response.status < 300) {
            Swal.fire({
                title: "Thông báo",
                text: "Thêm/cập nhật thành công!",
                preConfirm: () => {
                    window.location.href = 'ke-hoach';
                }
            });
        } else {
            if (response.status == 417) {
                var result = await response.json();
                toast.warning(result.defaultMessage);
            } else {
                toast.error("Thêm/ cập nhật kế hoạch thất bại");
            }
        }
    }

    return (
        <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '100vh' }}>
            <div className="w-100" style={{ maxWidth: '600px', marginBottom : '350px' }}>
                <div className="text-center mb-4">
                    <h4>Thêm/ cập nhật kế hoạch</h4>
                </div>
                <form onSubmit={saveKeHoach} className="row" method='post'>
                    <div className="col-md-12">
                        <label className="form-label">Khóa học</label>
                        <Select
                            className="select-container"
                            options={khoahoc}
                            getOptionLabel={(option) => option.tenKhoaHoc}
                            getOptionValue={(option) => option.id}
                            closeMenuOnSelect={false}
                            name='khoaHoc'
                            placeholder="Chọn khóa học"
                        />
                        <label className="form-label">Năm học</label>
                        <Select
                            className="select-container"
                            options={namHoc}
                            getOptionLabel={(option) => option.tenNamHoc + " - " + option.hocKy}
                            getOptionValue={(option) => option.id}
                            closeMenuOnSelect={false}
                            name='namHoc'
                            placeholder="Chọn năm học"
                        />
                        <label className="form-label">Học kỳ</label>
                        <Select
                            className="select-container"
                            options={hocKy}
                            getOptionLabel={(option) => option.tenHocKy}
                            getOptionValue={(option) => option.id}
                            closeMenuOnSelect={false}
                            name='hocKy'
                            placeholder="Chọn học kỳ"
                        />
                        <button type="submit" className="btn btn-primary w-100 mt-3">Thêm/ cập nhật</button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default AdminAddKeHoach;
